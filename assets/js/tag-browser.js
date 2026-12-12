(function (global, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (global && global.document) {
    var start = function () { api.mount(global.document, global.ResearchTags, global.location); };
    if (global.document.readyState === 'loading') global.document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
  }
}(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  function normalize(value) { return String(value || '').normalize('NFKC').toLocaleLowerCase().trim(); }
  function searchConcepts(graph, query) {
    var normalized = normalize(query);
    if (!normalized) return [];
    return graph.search(normalized).map(function (concept) {
      return { concept: concept, path: graph.path(concept.id).map(function (node) { return node.zh; }).join(' › ') };
    });
  }
  function conceptURL(base, id) { return base + '?concept=' + encodeURIComponent(id); }
  function toggleChildren(button, children) {
    var open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    children.hidden = !open;
    return open;
  }
  function mount(document, core, location, loaded) {
    var root = document.getElementById('tag-browser');
    var newSnapshotNode = document.getElementById('tag-catalog-data');
    var newVersionsNode = document.getElementById('tag-catalog-versions-data');
    if (root && core && !loaded && document.getElementById('tag-resource-pair')) {
      const field = document.getElementById('tag-query');
      const message = document.getElementById('tag-search-status');
      let pending = false;
      async function activate() {
        if (pending) return;
        pending = true;
        try {
          const index = new URL('../client/index.json', new URL(root.dataset.libraryUrl,location.href));
          message.textContent = '正在核对方向词表…';
          const pair = await core.loadDisplayAssets(index,fetch);
          field.removeEventListener('focus',activate);
          field.removeEventListener('input',activate);
          mount(document, core, location, pair);
        } catch (_) {
          pending = false;
          message.textContent = '方向搜索载入失败，请重新输入。仍可使用下方目录。';
        }
      }
      // The static tree and its anchors must work before the first search.
      root.querySelectorAll('.tag-facet-nav a').forEach(link => {
        link.addEventListener('click', () => {
          const facet = document.getElementById(link.hash.slice(1));
          if (facet) facet.open = true;
        });
      });
      field.addEventListener('focus',activate);
      field.addEventListener('input',activate);
      if (location.search || field.value) activate();
      return;
    }
    if (loaded) {
      newSnapshotNode = {textContent:JSON.stringify(loaded.snapshot)};
      newVersionsNode = {textContent:JSON.stringify(loaded.versions)};
    }
    var hasNewAssets = !!(newSnapshotNode || newVersionsNode);
    var oldSnapshotNode = document.getElementById('tag-snapshot-data');
    var oldVersionsNode = document.getElementById('tag-versions-data');
    var hasNeutralAssets = !!(oldSnapshotNode || oldVersionsNode);
    var snapshotNode = hasNewAssets ? newSnapshotNode : hasNeutralAssets ? oldSnapshotNode : document.getElementById('taxonomy-registry-data');
    if (!root || !core || (!hasNewAssets && !snapshotNode)) return;
    var snapshot, graph;
    try {
      if (hasNewAssets && (!newSnapshotNode || !newVersionsNode)) throw new Error('新版标签显示资源不完整。');
      snapshot = JSON.parse(snapshotNode.textContent);
      var versionsNode = hasNewAssets ? newVersionsNode : hasNeutralAssets ? oldVersionsNode : document.getElementById('taxonomy-catalog-data');
      var versions = versionsNode ? JSON.parse(versionsNode.textContent) : undefined;
      var protocols = typeof window !== 'undefined' ? window.PaperDigestProtocols : null;
      var validSnapshot = !!(snapshot && typeof snapshot === 'object' && !Array.isArray(snapshot) && (
        protocols && typeof protocols.hasValidHeader === 'function'
          ? (protocols.hasValidHeader(snapshot, 'paper-tag-catalog-snapshot') && ['paper-tag-catalog-snapshot', 'paper-tag-catalog-snapshot-v2'].includes(snapshot.contract))
          : ['paper-tag-catalog-snapshot', 'paper-tag-catalog-snapshot-v2'].includes(snapshot.contract)
      ));
      var validVersions = !!(versions && typeof versions === 'object' && !Array.isArray(versions) && (
        protocols && typeof protocols.hasValidHeader === 'function'
          ? (protocols.hasValidHeader(versions, 'paper-tag-catalog-versions') && ['paper-tag-catalog-versions', 'paper-tag-catalog-versions-v2'].includes(versions.contract))
          : ['paper-tag-catalog-versions', 'paper-tag-catalog-versions-v2'].includes(versions.contract)
      ));
      if (hasNewAssets && (!validSnapshot || !validVersions)) throw new Error('新版标签显示资源的格式不受支持。');
      graph = core.createRegistry(snapshot, versions);
    }
    catch (_error) {
      // 旧页面保留原目录；新版资源错误须说明，不能退回旧资源继续交互。
      var errorStatus = document.getElementById('tag-search-status');
      if (hasNewAssets && errorStatus) errorStatus.textContent = '标签目录载入失败，请稍后重试。';
      return;
    }
    var input = document.getElementById('tag-query');
    var results = document.getElementById('tag-search-results');
    var status = document.getElementById('tag-search-status');
    var panel = document.getElementById('tag-concept-panel');
    var facets = root.querySelector('.tag-facets');
    var base = root.dataset.libraryUrl;
    var records = Object.create(null);
    snapshot.concepts.forEach(function (record) { records[record.id] = record; });
    function element(name, className, text) {
      var node = document.createElement(name);
      if (className) node.className = className;
      if (text != null) node.textContent = text;
      return node;
    }
    function showConcept(id) {
      var concept = graph.byId[id];
      if (!concept) return;
      panel.replaceChildren();
      panel.appendChild(element('strong', '', concept.zh));
      panel.appendChild(element('p', 'tag-note', graph.path(id).map(function (node) { return node.zh; }).join(' › ')));
      if (concept.en) panel.appendChild(element('p', 'tag-note', concept.en));
      if (concept.aliases.length) panel.appendChild(element('p', 'tag-note', '别名：' + concept.aliases.join('、')));
      var record = records[id];
      ['definition', 'description', 'scope', 'scopeNote'].forEach(function (key) {
        var readable = core.readerScopeNote(record[key]);
        if (readable) panel.appendChild(element('p', 'tag-note', readable));
      });
      var children = graph.children(id);
      if (children.length) panel.appendChild(element('p', 'tag-note', '下级方向示例：' + children.map(function (child) { return child.zh; }).join('、')));
      panel.appendChild(element('p', 'tag-note', '定义和范围说明来自对应的分类表。目录用于导航。0 条表示尚无已核分类记录，不代表此方向没有研究。'));
      var link = element('a', 'rw-action', '浏览这个方向的论文 →');
      link.href = conceptURL(base, id);
      panel.appendChild(link);
      panel.hidden = false;
    }
    root.querySelectorAll('[data-expand]').forEach(function (button) {
      var children = document.getElementById(button.getAttribute('aria-controls'));
      if (!children) return;
      button.hidden = false;
      button.setAttribute('aria-expanded', loaded ? 'true' : 'false');
      children.hidden = !loaded;
      button.addEventListener('click', function () { toggleChildren(button, children); showConcept(button.dataset.expand); });
    });
    root.querySelectorAll('[data-concept-info]').forEach(function (link) {
      link.addEventListener('focus', function () { showConcept(link.dataset.conceptInfo); });
    });
    root.querySelectorAll('.tag-facet-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        var facet = document.getElementById(link.hash.slice(1));
        if (facet) facet.open = true;
        input.value = '';
        results.hidden = true;
        facets.hidden = false;
        status.textContent = '选择分类视角，逐级浏览。';
      });
    });
    var inputComposing = false;
    function runTagSearch() {
      var query = normalize(input.value);
      results.replaceChildren();
      results.hidden = !query;
      facets.hidden = Boolean(query);
      if (!query) { status.textContent = '选择分类视角，逐级浏览。'; return; }
      var matches = searchConcepts(graph, query);
      facets.hidden = matches.length > 0;
      status.textContent = '找到 ' + matches.length + ' 个方向（名称、英文与别名）';
      if (!matches.length) results.appendChild(element('p', 'tag-note', '没有匹配的方向。试试更短的词，或浏览下方分类视角。'));
      matches.forEach(function (match) {
        var link = element('a', 'tag-search-result');
        link.href = conceptURL(base, match.concept.id);
        link.appendChild(element('strong', '', match.concept.zh));
        link.appendChild(element('span', 'tag-note', (core.facetLabels[match.concept.facet] || match.concept.facet) + ' · ' + match.path));
        if (match.concept.en) link.appendChild(element('span', 'tag-note', match.concept.en));
        if (match.concept.aliases.length) link.appendChild(element('span', 'tag-note', '别名：' + match.concept.aliases.join('、')));
        link.addEventListener('focus', function () { showConcept(match.concept.id); });
        results.appendChild(link);
      });
    }
    input.addEventListener('compositionstart', function () { inputComposing = true; });
    input.addEventListener('compositionend', function () { inputComposing = false; runTagSearch(); });
    input.addEventListener('input', function (event) {
      if (inputComposing || (event && event.isComposing)) return;
      runTagSearch();
    });
    if (loaded) runTagSearch();
    var selected = new URLSearchParams(location ? location.search : '').get('concept');
    if (selected && graph.byId[selected]) showConcept(selected);
    root.classList.add('tag-browser--ready');
  }
  return { mount: mount, searchConcepts: searchConcepts, conceptURL: conceptURL, toggleChildren: toggleChildren };
}));
