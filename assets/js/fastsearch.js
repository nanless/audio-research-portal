import * as params from '@params';

// registry 快照补出概念的 zh/en、aliases 与祖先链；经典 Fuse 搜索因此也能用
// 父概念名（参数高效微调）或别名（说话人日志）召回子概念论文。
function registryIndex(registry) {
  const byId = new Map();
  const records = registry && !Array.isArray(registry) && Array.isArray(registry.concepts)
    ? registry.concepts : null;
  for (const record of records || []) {
    if (record && typeof record === 'object' && typeof record.id === 'string' && record.id) {
      byId.set(record.id, record);
    }
  }
  return byId;
}

function tagAliases(concepts, byId) {
  if (!Array.isArray(concepts)) return [];
  const terms = [];
  const push = (...values) => {
    for (const value of values) {
      if (typeof value === 'string' && value.trim()) terms.push(value.trim());
    }
  };
  for (const concept of concepts) {
    if (!concept || typeof concept !== 'object' || Array.isArray(concept)) continue;
    const record = typeof concept.id === 'string' ? byId.get(concept.id) : null;
    const source = record || concept;
    push(concept.id, concept.facet, concept.label, concept.issuedLabel, source.zh, source.en);
    if (Array.isArray(source.aliases)) push(...source.aliases);
    const ancestorIds = Array.isArray(concept.ancestorIds) && concept.ancestorIds.length
      ? concept.ancestorIds
      : record && Array.isArray(record.ancestorIds) ? record.ancestorIds : [];
    for (const ancestorId of ancestorIds) {
      const ancestor = byId.get(ancestorId);
      if (!ancestor) continue;
      push(ancestorId, ancestor.zh, ancestor.en);
      if (Array.isArray(ancestor.aliases)) push(...ancestor.aliases);
    }
  }
  return terms;
}

function readTagFields(record, core) {
  if (core && typeof core.readTagFields === 'function') return core.readTagFields(record);
  // 核心脚本缺席时保留关键词搜索；这里只读取字段，不判断标签资格。
  const fields = [
    ['tagContract', 'taxonomyContract'], ['tagSchemaFingerprint', 'taxonomySchemaFingerprint'],
    ['tagConcepts', 'taxonomyConcepts'],
    ['tagCatalogSha256', 'taxonomyRegistrySha256'], ['tagPublicationStatus', 'taxonomyPublicationStatus'],
    ['tagEvidenceContract', 'taxonomyEvidenceContract'], ['tagEvidenceType', 'taxonomyEvidenceType'],
    ['tagProofSha256', 'taxonomyProofSha256'], ['tagPageSha256', 'taxonomyPageSha256'],
    ['tagClassificationContract', 'taxonomyClassificationContract'],
  ];
  const own = key => Object.prototype.hasOwnProperty.call(record, key);
  if (fields.some(pair => own(pair[0])) && fields.some(pair => own(pair[1]))) {
    throw new Error('标签字段不能混用新旧命名。');
  }
  const current = fields.some(pair => own(pair[0]));
  return Object.fromEntries(fields.filter(pair => pair[0] !== 'tagSchemaFingerprint' || own(pair[current ? 0 : 1]))
    .map(pair => [pair[0], record[pair[current ? 0 : 1]]]));
}

function safeSiteUrl(value, siteBasePath, origin) {
  try {
    if (typeof value !== 'string' || !value.trim()) return null;
    const url = new URL(value, origin);
    if (!/^https?:$/.test(url.protocol)) return null;
    if (url.origin !== origin) return null;
    if (!url.pathname.startsWith(siteBasePath)) return null;
    if (url.username || url.password) return null;
    return url.href;
  } catch (_) {
    return null;
  }
}


function prepare(data, registry, graph, core, base, origin) {
    const options = {
      isCaseSensitive: params.fuseOpts?.iscasesensitive ?? false,
      shouldSort: params.fuseOpts?.shouldsort ?? true,
      minMatchCharLength: params.fuseOpts?.minmatchcharlength ?? 1,
      threshold: params.fuseOpts?.threshold ?? 0.4,
      distance: params.fuseOpts?.distance ?? 1000,
      ignoreLocation: true,
      keys: params.fuseOpts?.keys ?? ['title', 'titleZh', 'originalTitle', 'summary', 'tags', 'task', 'method', 'categories', 'arxivId', 'tagAliases']
    };
    const byId = registryIndex(registry);
    const entries = data.filter((item) => item).map((item) => {
      const tagFields = readTagFields(item, core);
      const aliases = graph ? tagAliases(graph.navigationConcepts(item), byId)
        : tagAliases(tagFields.tagConcepts, byId);
      const entry = { ...item, ...tagFields };
      ['taxonomyContract', 'taxonomySchemaFingerprint', 'taxonomyConcepts', 'taxonomyRegistrySha256', 'taxonomyPublicationStatus',
        'taxonomyEvidenceContract', 'taxonomyEvidenceType', 'taxonomyProofSha256', 'taxonomyPageSha256',
        'taxonomyClassificationContract'].forEach(key => { delete entry[key]; });
      return aliases.length ? { ...entry, tagAliases: aliases } : entry;
    }).filter(item => safeSiteUrl(item.permalink, base, origin));
    return {entries, options};
}
function rank(engine, query) {
  const matches = engine.search(query);
  if (/^[a-z0-9+-]{2,8}$/i.test(query)) {
    const term = query.toLowerCase();
    const exact = [], titleHits = [], fuzzy = [];
    for (const match of matches) {
      const item = match.item;
      const titles = [item.title, item.originalTitle, item.titleZh].map(text=>String(text || '').toLowerCase());
      if (titles.includes(term) || (item.tagAliases || []).some(alias=>String(alias).toLowerCase() === term)) exact.push(match);
      else if (titles.some(text=>text.split(/[^a-z0-9+-]+/).includes(term))) titleHits.push(match);
      else fuzzy.push(match);
    }
    return exact.concat(titleHits,fuzzy);
  }
  return matches;
}
if (typeof document === 'undefined') {
  let ready, matches, active;
  self.onmessage = async ({data}) => {
    if (data.init) {
      const core = self.ResearchTags;
      ready = Promise.all([
        self.ResearchSearchIndex.load(data.url,{origin:self.location.origin,basePath:data.base}),
        core.loadDisplayAssets(data.url,fetch,data.pair)
      ]).then(([rows,{snapshot,versions}]) => {
        const graph = core.createRegistry(snapshot,versions);
        const {entries,options} = prepare(rows,snapshot,graph,core,data.base,self.location.origin);
        return new Fuse(entries,options);
      });
      return;
    }
    try {
      const engine = await ready;
      if (!data.offset) {
        active = data.generation;
        matches = rank(engine,data.query);
      }
      if (data.generation !== active) return;
      self.postMessage({...data,total:matches.length,rows:matches.slice(data.offset,data.offset+data.limit)});
    } catch (_) { self.postMessage({generation:data.generation,failed:true}); }
  };
} else {
const input = document.getElementById('searchInput');
const results = document.getElementById('searchResults');
// Use the search page directory even when a static host has not added its slash.
const pageUrl = new URL(window.location.href);
pageUrl.search = '';
pageUrl.hash = '';
if (!pageUrl.pathname.endsWith('/')) pageUrl.pathname += '/';
const legacyIndexUrl = new URL('../index.json', pageUrl);
const indexUrl = new URL('client/index.json', legacyIndexUrl);
const siteBasePath = legacyIndexUrl.pathname.replace(/index\.json$/, '');
const status = document.getElementById('search-status') || document.createElement('p');
status.id = 'search-status';
status.className = 'search-status';
status.setAttribute('role', 'status');
status.setAttribute('aria-live', 'polite');
if (!status.parentNode) results.parentNode.insertBefore(status, results);
input.setAttribute('aria-describedby', status.id);
input.value = new URLSearchParams(window.location.search).get('q') || input.value;
status.textContent = '正在载入搜索索引…';
let fuse = null;
let resultLinks = [];
let activeIndex = -1;

function clearResults() {
  results.replaceChildren();
  resultLinks = [];
  activeIndex = -1;
}

function addText(parent, tagName, className, value) {
  if (!value) return null;
  const node = document.createElement(tagName);
  if (className) node.className = className;
  node.textContent = value;
  parent.appendChild(node);
  return node;
}

function resultTitle(item) {
  return item.titleZh || item.title || item.originalTitle || '未命名论文';
}

function render(matches, append = false) {
  if (!append) clearResults();
  const fragment = document.createDocumentFragment();
  matches.forEach((match) => {
    const item = match.item || {};
    const href = safeSiteUrl(item.permalink, siteBasePath, window.location.origin);
    if (!href) return;

    const listItem = document.createElement('li');
    listItem.className = 'post-entry';
    const header = document.createElement('header');
    header.className = 'entry-header';
    addText(header, 'h2', '', resultTitle(item));
    listItem.appendChild(header);
    const originalTitle = item.originalTitle || item.title;
    if (header && originalTitle && originalTitle !== resultTitle(item)) {
      addText(listItem, 'div', 'entry-content', originalTitle);
    }
    addText(listItem, 'p', 'entry-content', String(item.summary || '').slice(0, 220));
    const score = String(item.score ?? '');
    const validScore = /^(?:\d+(?:\.\d+)?)$/.test(score) && Number(score) <= 10;
    const metaParts = [item.date, item.task, validScore && item.pageType === 'paper' ? `${score}/10` : '', item.hasCode ? '💻 开源' : '', item.hasDemo ? '🔊 Demo' : '', item.arxivId ? `arXiv ${item.arxivId}` : ''].filter(Boolean);
    addText(listItem, 'div', 'entry-footer', metaParts.join(' · '));
    const link = document.createElement('a');
    link.className = 'entry-link';
    link.href = href;
    link.setAttribute('aria-label', `打开：${resultTitle(item)}`);
    listItem.appendChild(link);
    fragment.appendChild(listItem);
    resultLinks.push(link);
  });
  results.appendChild(fragment);
}

const more = document.getElementById('search-more');
const library = document.getElementById('search-library');
const limit = Math.max(1, Number(params.fuseOpts?.limit) || 20);
let worker, workerFailed = false, localMatches;
function showPage({generation, query, offset, total, rows}) {
  if (generation !== queryGeneration || query !== input.value.trim() || (offset && offset !== resultLinks.length)) return;
  render(rows, !!offset);
  if (more) {
    more.disabled = false;
    more.hidden = resultLinks.length >= total;
  }
  status.textContent = total ? '找到 ' + total + ' 条结果，已显示 ' + resultLinks.length + ' 条。'
    : '没有找到匹配的内容。请换一个关键词，或缩短论文标题。';
  if (offset) focusResult(offset);
}
function requestPage(offset) {
  const query = input.value.trim();
  const packet = { generation: queryGeneration, query, offset, limit };
  if (worker) worker.postMessage(packet);
  else if (localMatches) showPage({...packet, total: localMatches.length, rows: localMatches.slice(offset, offset+limit)});
}
if (more) more.addEventListener('click', () => { more.disabled = true; requestPage(resultLinks.length); });
function fallback() {
  if (worker) worker.terminate();
  worker = null;
  workerFailed = true;
  search();
}
let queryGeneration = 0;
let fullEntries = null;
function search() {
  const generation = ++queryGeneration;
  const query = input.value.trim();
  const url = new URL(window.location.href);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  if (more) more.hidden = true;
  if (library) {
    const target = new URL('papers/', legacyIndexUrl);
    if (query) target.searchParams.set('q', query);
    library.href = target.href;
  }
  if (!query) {
    clearResults();
    status.textContent = '输入中文或英文标题、研究方向或 arXiv 编号开始搜索。';
    return;
  }
  const lookup = window.PaperLookup;
  const id = lookup && lookup.identifier(query);
  if (id) {
    const display = rows => {
      if (generation !== queryGeneration || input.value.trim() !== query) return;
      render(rows.map(item => ({item})));
      status.textContent = rows.length ? '按编号找到 ' + rows.length + ' 篇解读。' : '没有这个编号或版本的解读。可改用题名搜索。';
    };
    if (fullEntries) return display(fullEntries.filter(row => lookup.matches(row,id)));
    clearResults();
    status.textContent = '正在核对论文编号…';
    return lookup.find(query,indexUrl).then(display).catch(() => {
      if (generation === queryGeneration) startLoad();
    });
  }
  if (!workerFailed && !fuse && !loadingIndex && results.dataset.worker && window.Worker) {
    try {
      if (!worker) {
        const url = safeSiteUrl(results.dataset.worker, siteBasePath, window.location.origin);
        if (!url) throw Error('检索脚本不在本站');
        worker = new window.Worker(url);
        worker.onerror = fallback;
        worker.onmessage = ({data}) => {
          if (data.generation !== queryGeneration || !worker) return;
          if (data.failed) fallback(); else showPage(data);
        };
        worker.postMessage({init:true, url:indexUrl.href, base:siteBasePath, pair:window.ResearchTags.declaredPair()});
      }
      clearResults();
      status.textContent = '正在检索…';
      return requestPage(0);
    } catch (_) { return fallback(); }
  }
  if (!fuse) return startLoad();
  localMatches = rank(fuse, query);
  requestPage(0);
}

function focusResult(index) {
  if (!resultLinks.length) return;
  activeIndex = Math.max(0, Math.min(index, resultLinks.length - 1));
  resultLinks.forEach((link, position) => link.parentElement.classList.toggle('focus', position === activeIndex));
  resultLinks[activeIndex].focus();
}

function loadIndex() {
  function read() {
    if (window.ResearchSearchIndex) {
      return window.ResearchSearchIndex.load(indexUrl.href, { origin: window.location.origin, basePath: siteBasePath, legacyIndexURL: legacyIndexUrl.href,
        onProgress: progress => { if (progress.phase === 'shards') status.textContent = '正在校验搜索索引：' + progress.completed + ' / ' + progress.total + ' 份'; } });
    }
    // Older cached pages and small Hugo fixtures still use the array contract.
    return fetch(legacyIndexUrl, { credentials: 'same-origin' }).then((response) => {
      if (!response.ok) throw new Error(`Search index HTTP ${response.status}`);
      return response.json();
    });
  }
  // PaperMod queues fastsearch in the head; the page-owned loader follows it.
  if (!window.ResearchSearchIndex && document.readyState === 'interactive') {
    return new Promise((resolve, reject) => document.addEventListener('DOMContentLoaded',
      () => read().then(resolve, reject), { once: true }));
  }
  return read();
}

let loadingIndex = false;
function startLoad() {
if (loadingIndex) return;
loadingIndex = true; status.textContent = '正在载入搜索索引…';
function loadTags() {
    const core = window.ResearchTags;
    if (core && typeof core.loadDisplayAssets === 'function') {
      return core.loadDisplayAssets(indexUrl, fetch).then(assets => ({registry: assets.snapshot, catalog: assets.versions }));
    }
    if (document.getElementById('tag-resource-pair')) return Promise.reject(Error('方向词表脚本未加载'));
    // 核心脚本缺席时保持旧资源的关键词降级，不授予分类资格。
    function readOld(filename) {
      return fetch(new URL('data/' + filename, legacyIndexUrl), { credentials: 'same-origin' })
        .then(response => response && response.ok ? response.json() : null).catch(() => null);
    }
    return Promise.all([readOld('taxonomy-registry.json'), readOld('taxonomy-catalog.json')])
      .then(values => ({registry: values[0], catalog: values[1] }));
}
return Promise.all([loadIndex(),loadTags()])
  .then(([data, {registry, catalog}]) => {
    if (!Array.isArray(data)) throw new Error('Search index must be an array');
    let graph = null;
    if (window.ResearchTags && registry) {
      try { graph = window.ResearchTags.createRegistry(registry, catalog); } catch (_) {}
    }
    const { entries, options } = prepare(data, registry, graph, window.ResearchTags, siteBasePath, window.location.origin);
    fullEntries = entries;
    fuse = new Fuse(entries, options);
    loadingIndex = false;
    search();
  })
  .catch(() => {
    loadingIndex = false;
    clearResults();
    status.textContent = '搜索暂时不可用';
    addText(results, 'li', 'post-entry', '搜索索引暂时无法载入，请稍后重试。');
    const fallback = document.createElement('li');
    const link = document.createElement('a');
    link.href = new URL('archives/', legacyIndexUrl).href;
    link.textContent = '前往归档浏览';
    fallback.appendChild(link);
    results.appendChild(fallback);
    const retryItem = document.createElement('li');
    const retry = document.createElement('button'); retry.type = 'button'; retry.className = 'rw-action'; retry.textContent = '重新载入搜索索引';
    retry.addEventListener('click', startLoad); retryItem.appendChild(retry); results.appendChild(retryItem);
  });
}
if (window.PaperLookup && document.readyState === 'interactive') {
  document.addEventListener('DOMContentLoaded', () => search(), {once:true});
} else if (window.PaperLookup) search(); else startLoad();

let searchTimer = null;
let composing = false;
function scheduleSearch() {
  if (searchTimer && typeof window.clearTimeout === 'function') window.clearTimeout(searchTimer);
  if (typeof window.setTimeout === 'function') {
    searchTimer = window.setTimeout(() => { searchTimer = null; search(); }, 120);
  } else {
    search();
  }
}
input.addEventListener('compositionstart', () => { composing = true; });
input.addEventListener('compositionend', () => { composing = false; scheduleSearch(); });
input.addEventListener('input', (event) => {
  if (composing || (event && event.isComposing)) return;
  scheduleSearch();
});
input.addEventListener('search', () => {
  if (searchTimer && typeof window.clearTimeout === 'function') window.clearTimeout(searchTimer);
  search();
});
if (input.form) input.form.addEventListener('submit', (event) => { event.preventDefault(); search(); });
window.addEventListener('popstate', () => {
  input.value = new URLSearchParams(window.location.search).get('q') || '';
  search();
});
input.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown' && resultLinks.length) {
    event.preventDefault();
    focusResult(0);
  } else if (event.key === 'Escape') {
    clearResults();
    input.value = '';
    search();
  }
});

results.addEventListener('keydown', (event) => {
  if (!resultLinks.length) return;
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    focusResult(activeIndex + 1);
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (activeIndex <= 0) {
      activeIndex = -1;
      resultLinks.forEach((link) => link.parentElement.classList.remove('focus'));
      input.focus();
    } else {
      focusResult(activeIndex - 1);
    }
  } else if (event.key === 'Escape') {
    clearResults();
    input.value = '';
    search();
    input.focus();
  }
});

}
