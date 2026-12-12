(function () {
  'use strict';

  var PAGE_SIZE = 30;

  function plainText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  function searchText(value) {
    return plainText(value).normalize('NFKC').toLocaleLowerCase();
  }

  // 页面标签字段只提供概念编号、分类维度和展示名称；其他名称、别名及上级关系
  // 从显示词表快照补齐，以支持相应的关键词搜索。
  function registryIndex(registry) {
    var byId = Object.create(null);
    var records = registry && !Array.isArray(registry) && Array.isArray(registry.concepts)
      ? registry.concepts : null;
    if (!records) return byId;
    records.forEach(function (record) {
      if (record && typeof record === 'object' && typeof record.id === 'string' && record.id) {
        byId[record.id] = record;
      }
    });
    return byId;
  }

  function conceptTerms(concept, byId) {
    if (!concept || typeof concept !== 'object' || Array.isArray(concept)) return [];
    var terms = [concept.id, concept.facet, concept.label, concept.issuedLabel];
    var record = typeof concept.id === 'string' && byId ? byId[concept.id] : null;
    // 父概念名（如 method.peft 的“参数高效微调”）只存在于快照，靠祖先链回查。
    var source = record || concept;
    terms.push(source.zh, source.en);
    if (Array.isArray(source.aliases)) terms = terms.concat(source.aliases);
    var ancestorIds = Array.isArray(concept.ancestorIds) && concept.ancestorIds.length
      ? concept.ancestorIds
      : record && Array.isArray(record.ancestorIds) ? record.ancestorIds : [];
    ancestorIds.forEach(function (ancestorId) {
      var ancestor = byId ? byId[ancestorId] : null;
      if (!ancestor) return;
      terms.push(ancestorId, ancestor.zh, ancestor.en);
      if (Array.isArray(ancestor.aliases)) terms = terms.concat(ancestor.aliases);
    });
    return terms;
  }

  function tagTerms(value, byId) {
    if (!Array.isArray(value)) return [];
    var index = byId || Object.create(null);
    return value.flatMap(function (concept) {
      return conceptTerms(concept, index);
    }).map(plainText).filter(Boolean);
  }

  function entryDate(value) {
    var match = plainText(value).match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    if (!match) return '';
    var parsed = new Date(match[1] + 'T00:00:00Z');
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === match[1] ? match[1] : '';
  }

  function classify(permalink, title) {
    var match = new URL(permalink).pathname.match(/\/posts\/([^/]+)\/?$/);
    if (!match) return 'other';
    var slug = match[1];
    if (/^\d{4}-\d{2}-\d{2}$/.test(slug) || /(?:论文速递|音频研究门户|音频研究日报|每日音频研究)\s+\d{4}-\d{2}-\d{2}/.test(title)) return 'daily';
    if (/^(icassp|iclr|icml)\d{4}-(summary|task-.+)$/.test(slug) || /^conference-[a-z0-9-]+-20[0-9]{2}(?:-task-.+)?$/.test(slug)) return 'conference';
    return 'paper';
  }

  function readTagFields(record) {
    var core = typeof module !== 'undefined' && module.exports
      ? require('./tag-core.js') : typeof window !== 'undefined' ? window.ResearchTags : null;
    if (core && typeof core.readTagFields === 'function') return core.readTagFields(record);
    // 核心脚本缺席时仍可搜索普通条目；这里只读取字段，不判断标签资格。
    var fields = [
      ['tagContract', 'taxonomyContract'], ['tagSchemaFingerprint','taxonomySchemaFingerprint'], ['tagConcepts', 'taxonomyConcepts'],
      ['tagCatalogSha256', 'taxonomyRegistrySha256'], ['tagPublicationStatus', 'taxonomyPublicationStatus'],
      ['tagEvidenceContract', 'taxonomyEvidenceContract'], ['tagEvidenceType', 'taxonomyEvidenceType'],
      ['tagProofSha256', 'taxonomyProofSha256'], ['tagPageSha256', 'taxonomyPageSha256'],
      ['tagClassificationContract', 'taxonomyClassificationContract'],
    ];
    var own = function (key) { return Object.prototype.hasOwnProperty.call(record, key); };
    if (fields.some(function (pair) { return own(pair[0]); })
      && fields.some(function (pair) { return own(pair[1]); })) {
      throw new Error('标签字段不能混用新旧命名。');
    }
    var current = fields.some(function (pair) { return own(pair[0]); });
    var result = {};
    fields.forEach(function (pair) { var key=pair[current ? 0 : 1]; if(pair[0]!=='tagSchemaFingerprint'||own(key)) result[pair[0]] = record[key]; });
    return result;
  }

  function normalizeEntry(item, origin, basePath, registry, versionGraph) {
    if (!item || typeof item !== 'object') return null;
    var tagFields = readTagFields(item);
    var permalink = safeSiteUrl(item.permalink, origin, basePath);
    if (!permalink) return null;
    var originalTitle = plainText(item.originalTitle || item.title);
    var title = plainText(item.titleZh || item.title) || '未命名论文';
    var summary = plainText(item.summary);
    var date = entryDate(item.date) || entryDate(permalink + ' ' + title);
    var type = ['paper', 'daily', 'conference', 'page'].includes(item.pageType)
      ? item.pageType : classify(permalink, title);
    var rawScore = item.score;
    if (rawScore === undefined || rawScore === null || rawScore === '') {
      var match = summary.match(/(?:^|[^\d.])([0-9]+(?:\.[0-9]+)?)\s*\/\s*10\b/);
      rawScore = match ? match[1] : '';
    }
    var score = rawScore !== '' && /^(?:\d+(?:\.\d+)?)$/.test(String(rawScore)) ? Number(rawScore) : -1;
    if (!Number.isFinite(score) || score < 0 || score > 10 || type !== 'paper') score = -1;
    var task = plainText(item.task);
    var method = plainText(item.method);
    var arxivId = plainText(item.arxivId);
    var tags = Array.isArray(item.tags) ? item.tags.map(plainText) : [];
    var categories = Array.isArray(item.categories) ? item.categories.map(plainText) : [];
    var tagSearchTerms = versionGraph
      ? tagTerms(versionGraph.navigationConcepts(item), versionGraph.byId)
      : tagTerms(tagFields.tagConcepts, registryIndex(registry));
    var normalized = {
      title: title, originalTitle: originalTitle, permalink: permalink, summary: summary,
      type: type, pageType: type, date: date, year: date.slice(0, 4), score: score, task: task, method: method, arxivId: arxivId,
      hasCode: item.hasCode === true, hasDemo: item.hasDemo === true,
      paperId: plainText(item.paperId), identityStatus: plainText(item.identityStatus), sourceKind: plainText(item.sourceKind),
      identityEvidenceContract: plainText(item.identityEvidenceContract), identityEvidenceType: plainText(item.identityEvidenceType),
      identityProofSha256: plainText(item.identityProofSha256), identityPageSha256: plainText(item.identityPageSha256),
      tagPublicationStatus: tagFields.tagPublicationStatus === 'withheld' ? 'withheld' : '',
      tagContract: tagFields.tagContract === undefined ? '' : tagFields.tagContract, tagConcepts: Array.isArray(tagFields.tagConcepts) ? tagFields.tagConcepts : [],
      tagCatalogSha256: plainText(tagFields.tagCatalogSha256), citation: item.citation && typeof item.citation === 'object' ? item.citation : {},
      tagEvidenceContract: plainText(tagFields.tagEvidenceContract), tagEvidenceType: plainText(tagFields.tagEvidenceType),
      tagProofSha256: plainText(tagFields.tagProofSha256), tagPageSha256: plainText(tagFields.tagPageSha256),
      primaryTaskId: plainText(item.primaryTaskId), primaryMethodId: plainText(item.primaryMethodId),
      tagClassificationContract: plainText(tagFields.tagClassificationContract),
      researchType: plainText(item.researchType), domainScope: plainText(item.domainScope),
      primaryResearchRole: item.primaryResearchRole && typeof item.primaryResearchRole === 'object' ? item.primaryResearchRole : null,
      primaryScientificTopicId: plainText(item.primaryScientificTopicId),
      methodNotApplicable: item.methodNotApplicable, methodNotApplicableReason: plainText(item.methodNotApplicableReason),
      searchText: searchText([title, originalTitle, item.title, summary, permalink, task, method, arxivId, plainText(item.paperId)]
        .concat(tags, categories, tagSearchTerms, item.primaryResearchRole && item.primaryResearchRole.label || '').join(' '))
    };
    if (Object.prototype.hasOwnProperty.call(tagFields,'tagSchemaFingerprint')) normalized.tagSchemaFingerprint=tagFields.tagSchemaFingerprint;
    return normalized;
  }

  function filterEntries(entries, state) {
    var lookup = typeof window !== 'undefined' && window.PaperLookup;
    var exact = lookup && lookup.identifier(state.query);
    var tokens = searchText(state.query).split(/\s+/).filter(Boolean);
    var minScoreVal = state.minScore && state.minScore !== 'all' ? Number(state.minScore) : NaN;
    var hasMinScore = Number.isFinite(minScoreVal);
    var sourceFilter = state.source || 'all';
    var ossFilter = state.oss || 'all';
    return entries.filter(function (entry) {
      if (state.members && (!state.members.has(entry.permalink) || entry.tagPublicationStatus === 'withheld')) return false;
      if (state.type !== 'all' && entry.type !== state.type) return false;
      if (state.year !== 'all' && entry.year !== state.year) return false;
      if (hasMinScore && !(entry.score >= minScoreVal)) return false;
      if (sourceFilter === 'arxiv' && !(entry.sourceKind === 'arxiv' || Boolean(entry.arxivId))) return false;
      if (sourceFilter === 'conference' && entry.sourceKind !== 'conference') return false;
      if (ossFilter === 'code' && !entry.hasCode) return false;
      if (ossFilter === 'demo' && !entry.hasDemo) return false;
      if (ossFilter === 'any' && !(entry.hasCode || entry.hasDemo)) return false;
      if (exact) return lookup.matches(entry,exact);
      return tokens.every(function (token) { return entry.searchText.includes(token); });
    }).sort(function (a, b) {
      var tie = a.title.localeCompare(b.title, 'zh-CN') || a.permalink.localeCompare(b.permalink);
      if (state.sort === 'title') return tie;
      if (state.sort === 'relevance') {
        function relevance(entry) {
          var title = searchText(entry.title + ' ' + entry.originalTitle), query = searchText(state.query);
          return (query && searchText(entry.arxivId) === query ? 100 : 0) + (query && title.includes(query) ? 30 : 0)
            + tokens.reduce(function (score, token) { return score + (title.includes(token) ? 10 : searchText(entry.task + ' ' + entry.method).includes(token) ? 4 : 1); }, 0);
        }
        var order = relevance(b) - relevance(a); if (order) return order;
      }
      return (state.sort === 'score' ? b.score - a.score : 0) || b.date.localeCompare(a.date) || tie;
    });
  }

  function safeSiteUrl(value, origin, siteBasePath) {
    try {
      if (typeof value !== 'string' || !value.trim() || !siteBasePath || !siteBasePath.endsWith('/')) return null;
      var url = new URL(value, origin);
      if (!/^https?:$/.test(url.protocol)) return null;
      if (url.origin !== origin) return null;
      if (!url.pathname.startsWith(siteBasePath)) return null;
      if (url.username || url.password) return null;
      return url.href;
    } catch (_error) {
      return null;
    }
  }

  function directionState(params, graph) {
    var facets = Object.create(null);
    var error = '';
    params.getAll('concept').forEach(function (id) {
      var node = graph && graph.byId[id];
      if (!node || node.status === 'deprecated') { error = '链接中的研究方向无法在当前目录确认：' + id; return; }
      if (!facets[node.facet]) facets[node.facet] = [];
      if (!facets[node.facet].includes(id)) facets[node.facet].push(id);
    });
    var domainScope = params.get('domain') || 'all', researchType = params.get('researchType') || 'all';
    if (!['all', 'unclassified', 'in-domain', 'cross-domain', 'adjacent-domain', 'out-of-domain'].includes(domainScope)) error = '链接中的研究范围无法确认。';
    if (!['all', 'unclassified', 'engineering', 'science', 'analysis', 'evaluation', 'resource', 'review', 'experience', 'position'].includes(researchType)) error = '链接中的研究类型无法确认。';
    return { facets: facets, scope: params.get('scope') === 'direct' ? 'direct' : 'subtree', domainScope: domainScope, researchType: researchType,
      role: params.get('role') === 'primary' ? 'primary' : 'any', error: error,
      requestedIds: params.getAll('concept') };
  }

  function selectedIds(state) {
    return Object.keys(state.facets || {}).flatMap(function (facet) { return state.facets[facet]; });
  }

  function cloneDirections(state) {
    var facets = Object.create(null);
    Object.keys(state.facets || {}).forEach(function (facet) { facets[facet] = state.facets[facet].slice(); });
    return { facets: facets, scope: state.scope, role: state.role, domainScope: state.domainScope || 'all', researchType: state.researchType || 'all', error: state.error || '',
      requestedIds: (state.requestedIds || []).slice() };
  }

  // Group only authenticated identities. Article-level keyword/year eligibility
  // is evaluated first, but every guide for an eligible paper remains available.
  function libraryResults(entries, groups, state, directions, graph, api) {
    var eligible = filterEntries(entries, state);
    if (directions.error) return [];
    var hasDirection = selectedIds(directions).length > 0 || (directions.domainScope && directions.domainScope !== 'all') || (directions.researchType && directions.researchType !== 'all');
    if (!api || !graph) return hasDirection ? [] : eligible;
    var ranks = new Map(eligible.map(function (entry, index) { return [entry.permalink, index]; }));
    // Build query groups from eligible guides, so a keyword/year hit in one
    // article cannot borrow classifications from another guide for that paper.
    var candidates = api.groupPapers(eligible, graph);
    var originalGroups = new Map(groups.map(function (group) { return [group.key, group]; }));
    var matched = api.query(candidates, directions, graph).map(function (group) {
      var original = originalGroups.get(group.key) || group;
      var matchingArticles = hasDirection ? group.articles.filter(function (article) {
        return api.query(api.groupPapers([article], graph), directions, graph).length > 0;
      }) : group.articles;
      var representative = matchingArticles.slice().sort(function (a, b) { return ranks.get(a.permalink) - ranks.get(b.permalink); })[0];
      if (!representative) return null;
      var guides = original.articles.slice().sort(function (a, b) {
        if (a.permalink === representative.permalink) return -1;
        if (b.permalink === representative.permalink) return 1;
        return (ranks.has(a.permalink) ? ranks.get(a.permalink) : Infinity)
          - (ranks.has(b.permalink) ? ranks.get(b.permalink) : Infinity) || b.date.localeCompare(a.date);
      });
      return Object.assign({}, representative, { guides: guides, paperGroup: group, rank: ranks.get(representative.permalink) });
    }).filter(Boolean);
    if (!hasDirection) eligible.filter(function (entry) { return entry.type !== 'paper'; }).forEach(function (entry) {
      matched.push(Object.assign({}, entry, { rank: ranks.get(entry.permalink) }));
    });
    return matched.sort(function (a, b) { return a.rank - b.rank; });
  }

  function coverageCounts(groups, core) {
    var types = core && core.researchTypeLabels || {}, scopes = core && core.domainLabels || {};
    return {
      total: groups.length,
      directions: groups.filter(function (group) { return group.conceptIds.length > 0; }).length,
      typed: groups.filter(function (group) {
        return group.classifications.some(function (classification) {
          return classification.status === 'verified'
            && Object.prototype.hasOwnProperty.call(types, classification.researchType)
            && Object.prototype.hasOwnProperty.call(scopes, classification.domainScope);
        });
      }).length
    };
  }

  var VENUE_DISPLAY_NAMES = Object.freeze({
    icassp: 'ICASSP', interspeech: 'Interspeech',
    speech_prosody: 'Speech Prosody', 'speech-prosody': 'Speech Prosody', speechprosody: 'Speech Prosody',
    waspaa: 'WASPAA', asru: 'ASRU', slt: 'SLT', ismir: 'ISMIR', dcase: 'DCASE',
    taslp: 'TASLP', ieee_acm_taslp: 'TASLP', 'ieee-acm-taslp': 'TASLP', ieeeacmtaslp: 'TASLP',
    neurips: 'NeurIPS', nips: 'NeurIPS', icml: 'ICML', iclr: 'ICLR',
    acl: 'ACL', emnlp: 'EMNLP', naacl: 'NAACL', eacl: 'EACL', aacl: 'AACL',
    lrec: 'LREC', coling: 'COLING', conll: 'CoNLL', starsem: '*SEM', tacl: 'TACL',
    aaai: 'AAAI', ijcai: 'IJCAI', aistats: 'AISTATS', uai: 'UAI',
    cvpr: 'CVPR', iccv: 'ICCV', eccv: 'ECCV', wacv: 'WACV',
    acmmm: 'ACM MM', acm_mm: 'ACM MM', 'acm-mm': 'ACM MM', mm: 'ACM MM',
    siggraph: 'SIGGRAPH', chi: 'CHI', ubicomp: 'UbiComp',
    mobicom: 'MobiCom', mobisys: 'MobiSys', sensys: 'SenSys',
    eusipco: 'EUSIPCO', chime: 'CHiME', dafx: 'DAFx', icmc: 'ICMC',
    nime: 'NIME', jep: 'JEP', odyssey: 'Odyssey', iwslt: 'IWSLT',
    smc: 'SMC', iwsds: 'IWSDS', speakable: 'Speakable', dc: 'DC',
    sigdial: 'SIGDIAL', salma: 'SALMA', mlcslm: 'MLCSLM', avsp: 'AVSP',
    impactspeech: 'ImpactSpeech',
    audio_aaai: 'Audio-AAAI', 'audio-aaai': 'Audio-AAAI', audioaaai: 'Audio-AAAI',
    sigul: 'SIGUL', nlp4musa: 'NLP4MusA', trustaudio: 'TrustAudio', wochat: 'WOCHAT',
    kdd: 'KDD', www: 'WWW', icra: 'ICRA', iros: 'IROS', corl: 'CoRL',
    jmlr: 'JMLR', tmlr: 'TMLR', spl: 'SPL'
  });

  function venueLabel(entry) {
    if (!entry || entry.type !== 'paper') return '';
    var pid = typeof entry.paperId === 'string' ? entry.paperId : '';
    var confMatch = pid.match(/^conference:([a-z0-9_-]+):(\d{4}):/i);
    if (confMatch) {
      var key = confMatch[1].toLowerCase();
      var norm = key.replace(/-/g, '_');
      var compact = norm.replace(/_/g, '');
      var name = Object.prototype.hasOwnProperty.call(VENUE_DISPLAY_NAMES, key)
        ? VENUE_DISPLAY_NAMES[key]
        : Object.prototype.hasOwnProperty.call(VENUE_DISPLAY_NAMES, norm)
          ? VENUE_DISPLAY_NAMES[norm]
          : Object.prototype.hasOwnProperty.call(VENUE_DISPLAY_NAMES, compact)
            ? VENUE_DISPLAY_NAMES[compact]
            : confMatch[1].toUpperCase();
      return name + ' ' + confMatch[2];
    }
    if (entry.citation && typeof entry.citation.venue === 'string' && entry.citation.venue.trim()) {
      return entry.citation.venue.trim();
    }
    if (entry.sourceKind === 'arxiv' || entry.arxivId) return 'arXiv';
    if (entry.sourceKind === 'conference') return '会议论文';
    return '';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      safeSiteUrl: safeSiteUrl,
      normalizeEntry: normalizeEntry,
      filterEntries: filterEntries,
      entryDate: entryDate,
      registryIndex: registryIndex,
      tagTerms: tagTerms,
      directionState: directionState,
      selectedIds: selectedIds,
      libraryResults: libraryResults,
      coverageCounts: coverageCounts,
      VENUE_DISPLAY_NAMES: VENUE_DISPLAY_NAMES,
      venueLabel: venueLabel,
    };
  }

  if (typeof document === 'undefined') return;
  var root = document.getElementById('paper-library');
  if (!root) return;

  // Native disclosure controls keep all filters keyboard accessible and usable
  // without JavaScript, while letting small screens reach the results sooner.
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    var compactPanels = window.matchMedia('(max-width: 600px)');
    function syncCompactPanels() {
      var detail = document.getElementById('library-filter-panel');
      if (detail) detail.open = !compactPanels.matches;
    }
    syncCompactPanels();
    if (compactPanels.addEventListener) compactPanels.addEventListener('change', syncCompactPanels);
  }

  var queryInput = document.getElementById('library-query');
  var typeSelect = document.getElementById('library-type');
  var yearSelect = document.getElementById('library-year');
  var sortSelect = document.getElementById('library-sort');
  var scoreSelect = document.getElementById('library-score');
  var sourceSelect = document.getElementById('library-source');
  var ossSelect = document.getElementById('library-oss');
  var exportStatus = document.getElementById('library-export-status');
  var selectedPapers = new Map();
  var countNode = document.getElementById('library-count');
  var resultsNode = document.getElementById('library-results');
  var moreButton = document.getElementById('library-more');
  var quickButtons = Array.prototype.slice.call(document.querySelectorAll('[data-query]'));
  var directionButtons = Array.prototype.slice.call(document.querySelectorAll('[data-concept]'));
  var signalQuickButtons = Array.prototype.slice.call(document.querySelectorAll('[data-quick-filter]'));
  var panel = document.getElementById('library-direction-panel');
  var treeNode = document.getElementById('library-direction-tree');
  var selectedNode = document.getElementById('library-directions');
  var coverageNode = document.getElementById('library-coverage');
  var scopeSelect = document.getElementById('library-scope');
  var roleSelect = document.getElementById('library-role');
  var domainSelect = document.getElementById('library-domain-scope');
  var researchTypeSelect = document.getElementById('library-research-type');
  var directionSearch = document.getElementById('library-direction-search');
  var draftNode = document.getElementById('library-draft-status');
  var api = window.ResearchTags;
  var graph = null;
  var registryRecords = Object.create(null);
  var groups = [];
  var directions = { facets: {}, scope: 'subtree', role: 'any', error: '', requestedIds: [] };
  var draft = cloneDirections(directions);
  var expanded = new Set();
  var nodeViews = Object.create(null);
  var facetViews = Object.create(null);
  var moreFacetView = null;
  var indexUrl, legacyIndexUrl;
  try {
    indexUrl = new URL(root.dataset.indexUrl, window.location.href);
    legacyIndexUrl = root.dataset.legacyIndexUrl ? new URL(root.dataset.legacyIndexUrl, window.location.href) : indexUrl;
  } catch (_error) {
    indexUrl = null;
  }
  var siteBasePath = legacyIndexUrl ? legacyIndexUrl.pathname.replace(/index\.json$/, '') : '';
  var allEntries = [];
  var filteredEntries = [];
  var visibleCount = PAGE_SIZE;

  function renderLoadingSkeleton() {
    if (!resultsNode) return;
    if (typeof resultsNode.setAttribute === 'function') resultsNode.setAttribute('aria-busy', 'true');
    if (typeof resultsNode.replaceChildren === 'function') resultsNode.replaceChildren();
    else resultsNode.textContent = '';
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 4; i += 1) {
      var card = document.createElement('div');
      card.className = 'library-skeleton';
      card.setAttribute('aria-hidden', 'true');
      var body = document.createElement('div');
      body.className = 'library-skeleton__body';
      var line1 = document.createElement('div');
      line1.className = 'library-skeleton__line library-skeleton__line--title';
      var line2 = document.createElement('div');
      line2.className = 'library-skeleton__line library-skeleton__line--sub';
      var line3 = document.createElement('div');
      line3.className = 'library-skeleton__line library-skeleton__line--meta';
      body.appendChild(line1);
      body.appendChild(line2);
      body.appendChild(line3);
      var score = document.createElement('div');
      score.className = 'library-skeleton__pill';
      card.appendChild(body);
      card.appendChild(score);
      frag.appendChild(card);
    }
    resultsNode.appendChild(frag);
  }

  function typeLabel(type) {
    return type === 'daily' ? '每日研究' : type === 'conference' ? '会议专题' : '论文解读';
  }

  function readState() {
    var params = new URLSearchParams(window.location.search);
    queryInput.value = params.get('q') || '';
    typeSelect.value = ['paper', 'daily', 'conference', 'all'].includes(params.get('type')) ? params.get('type') : 'paper';
    yearSelect.value = params.get('year') || 'all';
    if (!yearSelect.value) yearSelect.value = 'all';
    sortSelect.value = ['newest', 'score', 'title', 'relevance'].includes(params.get('sort')) ? params.get('sort') : 'newest';
    if (scoreSelect) scoreSelect.value = ['all', '8.5', '8.0', '7.0'].includes(params.get('minScore')) ? params.get('minScore') : 'all';
    if (sourceSelect) sourceSelect.value = ['all', 'arxiv', 'conference'].includes(params.get('source')) ? params.get('source') : 'all';
    if (ossSelect) ossSelect.value = ['all', 'code', 'demo', 'any'].includes(params.get('oss')) ? params.get('oss') : 'all';
    var page = Number(params.get('page'));
    visibleCount = Number.isInteger(page) && page > 0 ? Math.min(page * PAGE_SIZE, Math.max(PAGE_SIZE, allEntries.length)) : PAGE_SIZE;
    directions = directionState(params, graph);
    if (domainSelect) domainSelect.value = directions.domainScope;
    if (researchTypeSelect) researchTypeSelect.value = directions.researchType;
    draft = cloneDirections(directions);
    selectedIds(directions).forEach(function (id) {
      graph.path(id).forEach(function (node) { expanded.add(node.id); });
    });
  }

  function writeState(push) {
    var params = new URLSearchParams();
    for (const key of ['hub','chip']) if (scopeParams.has(key)) params.set(key,scopeParams.get(key));
    if (queryInput.value.trim()) params.set('q', queryInput.value.trim());
    if (typeSelect.value !== 'paper') params.set('type', typeSelect.value);
    if (yearSelect.value !== 'all') params.set('year', yearSelect.value);
    if (sortSelect.value !== 'newest') params.set('sort', sortSelect.value);
    if (scoreSelect && scoreSelect.value && scoreSelect.value !== 'all') params.set('minScore', scoreSelect.value);
    if (sourceSelect && sourceSelect.value && sourceSelect.value !== 'all') params.set('source', sourceSelect.value);
    if (ossSelect && ossSelect.value && ossSelect.value !== 'all') params.set('oss', ossSelect.value);
    if (visibleCount > PAGE_SIZE) params.set('page', Math.ceil(visibleCount / PAGE_SIZE));
    (directions.error ? directions.requestedIds : selectedIds(directions)).forEach(function (id) { params.append('concept', id); });
    if (directions.scope === 'direct') params.set('scope', 'direct');
    if (directions.role === 'primary') params.set('role', 'primary');
    if (directions.domainScope && directions.domainScope !== 'all') params.set('domain', directions.domainScope);
    if (directions.researchType && directions.researchType !== 'all') params.set('researchType', directions.researchType);
    var suffix = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
    var historyMethod = push && window.history.pushState ? 'pushState' : 'replaceState';
    window.history[historyMethod](null, '', suffix);
  }

  function makeResult(entry) {
    var article = document.createElement('article');
    article.className = 'library-result';
    article.setAttribute('role', 'listitem');

    var body = document.createElement('div');
    var heading = document.createElement('h2');
    var link = document.createElement('a');
    link.href = entry.permalink;
    link.textContent = entry.title;
    heading.appendChild(link);
    body.appendChild(heading);

    if (entry.originalTitle && entry.originalTitle !== entry.title) {
      var original = document.createElement('p');
      original.className = 'library-result__original-title';
      original.textContent = entry.originalTitle;
      body.appendChild(original);
    }

    if (entry.summary) {
      var summary = document.createElement('p');
      summary.textContent = entry.summary;
      body.appendChild(summary);
    }

    var meta = document.createElement('div');
    meta.className = 'library-result__meta';
    meta.textContent = [typeLabel(entry.type), entry.date, entry.task, entry.method,
      entry.arxivId ? 'arXiv ' + (entry.citation?.arxivId || entry.arxivId) : ''].filter(Boolean).join(' · ');
    body.appendChild(meta);
    var venue = venueLabel(entry);
    if (venue || entry.hasCode || entry.hasDemo) {
      var badges = document.createElement('div');
      badges.className = 'library-result__badges';
      if (venue) {
        var venueBadge = document.createElement('span');
        venueBadge.className = 'library-result__badge library-result__badge--venue';
        venueBadge.textContent = venue;
        badges.appendChild(venueBadge);
      }
      if (entry.hasCode) {
        var codeBadge = document.createElement('span');
        codeBadge.className = 'library-result__badge library-result__badge--code';
        codeBadge.textContent = '💻 开源';
        badges.appendChild(codeBadge);
      }
      if (entry.hasDemo) {
        var demoBadge = document.createElement('span');
        demoBadge.className = 'library-result__badge library-result__badge--demo';
        demoBadge.textContent = '🔊 Demo';
        badges.appendChild(demoBadge);
      }
      body.appendChild(badges);
    }
    if (api && [api.v2Contract, api.v3Contract, api.qualified1028Contract].includes(entry.tagClassificationContract) && entry.primaryResearchRole) {
      var roles = document.createElement('p'); roles.className = 'tag-note';
      roles.textContent = [api.researchTypeLabels[entry.researchType], api.domainLabels[entry.domainScope],
        api.primaryRoleLabel(entry) + '：' + entry.primaryResearchRole.label,
        entry.methodNotApplicable === true ? '研究方法不适用' : ''].filter(Boolean).join(' · ');
      body.appendChild(roles);
    }
    if (['historical-direct-taxonomy-supplement-v1', 'historical-direct-tag-supplement-v2', 'historical-source-taxonomy-supplement-v2', 'historical-source-taxonomy-supplement-v3'].includes(entry.tagEvidenceContract)) {
      var classificationNote = document.createElement('p'); classificationNote.className = 'tag-note';
      classificationNote.textContent = '研究分类已补充核验 · 导读正文未重写'; body.appendChild(classificationNote);
    } else if (['historical-source-identity-supplement-v1', 'historical-source-identity-supplement-v2'].includes(entry.identityEvidenceContract) && !entry.tagContract) {
      var identityNote = document.createElement('p'); identityNote.className = 'tag-note';
      identityNote.textContent = '论文身份已核验 · 研究方向尚待分类'; body.appendChild(identityNote);
    }
    if (entry.type === 'paper') {
      var key = paperKey(entry);
      var chooseLabel = document.createElement('label'); chooseLabel.className = 'library-export-select';
      var choose = document.createElement('input'); choose.type = 'checkbox'; choose.checked = selectedPapers.has(key);
      choose.setAttribute('aria-label', '选择导出：' + entry.title); chooseLabel.appendChild(choose);
      var chooseText = document.createElement('span'); chooseText.textContent = '加入导出清单'; chooseLabel.appendChild(chooseText); body.appendChild(chooseLabel);
      choose.addEventListener('change', function () { if (choose.checked) selectedPapers.set(key, entry); else selectedPapers.delete(key); updateExportStatus(); });
    }
    if (entry.guides && entry.guides.length > 1) {
      var guides = document.createElement('details');
      guides.className = 'library-result__guides';
      var guideSummary = document.createElement('summary');
      guideSummary.textContent = '同一已核实论文的 ' + entry.guides.length + ' 篇解读 / 版本';
      guides.appendChild(guideSummary);
      var guideList = document.createElement('ul');
      entry.guides.forEach(function (guide) {
        var item = document.createElement('li');
        var guideLink = document.createElement('a');
        guideLink.href = guide.permalink;
        guideLink.textContent = [guide.date, guide.title].filter(Boolean).join(' · ');
        item.appendChild(guideLink);
        guideList.appendChild(item);
      });
      guides.appendChild(guideList);
      body.appendChild(guides);
    }
    article.appendChild(body);

    if (entry.score >= 0) {
      var score = document.createElement('span');
      var scoreTier = entry.score >= 8.0 ? ' library-result__score--high' : entry.score >= 7.0 ? ' library-result__score--good' : '';
      score.className = 'library-result__score' + scoreTier;
      score.textContent = entry.score.toFixed(1) + '/10';
      score.setAttribute('aria-label', '本站评分 ' + score.textContent);
      article.appendChild(score);
    }
    return article;
  }

  function render() {
    if (typeof resultsNode.setAttribute === 'function') resultsNode.setAttribute('aria-busy', 'false');
    resultsNode.textContent = '';
    var visible = filteredEntries.slice(0, visibleCount);
    if (!visible.length) {
      var empty = document.createElement('div');
      empty.className = 'research-library__empty';
      empty.textContent = '没有符合条件的条目，当前条件需要同时满足。';
      var hints = [];
      if (queryInput.value.trim()) hints.push('关键词「' + queryInput.value.trim() + '」');
      if (yearSelect.value !== 'all') hints.push(yearSelect.value + ' 年');
      if (scoreSelect && scoreSelect.value && scoreSelect.value !== 'all') hints.push('评分 ≥ ' + scoreSelect.value);
      if (sourceSelect && sourceSelect.value && sourceSelect.value !== 'all') hints.push(sourceSelect.value === 'arxiv' ? 'arXiv 预印本' : '会议论文');
      if (ossSelect && ossSelect.value && ossSelect.value !== 'all') hints.push(ossSelect.value === 'code' ? '含开源代码' : ossSelect.value === 'demo' ? '含在线试听 Demo' : '含代码或试听');
      if (selectedIds(directions).length) hints.push('受控研究方向（历史未核分类不会参与匹配）');
      if (hints.length) empty.textContent += ' 当前限制：' + hints.join('、') + '。';
      if (selectedIds(directions).length) {
        var broaden = document.createElement('button');
        broaden.type = 'button'; broaden.className = 'rw-action'; broaden.textContent = '保留关键词，取消方向限制';
        broaden.addEventListener('click', function () {
          directions = { facets: {}, scope: 'subtree', role: 'any', error: '', requestedIds: [] };
          draft = cloneDirections(directions); applyFilters(false, true);
        });
        empty.appendChild(broaden);
      }
      var reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'rw-action';
      reset.textContent = '清除筛选';
      reset.addEventListener('click', function () {
        queryInput.value = '';
        typeSelect.value = 'paper';
        yearSelect.value = 'all';
        sortSelect.value = 'newest';
        if (scoreSelect) scoreSelect.value = 'all';
        if (sourceSelect) sourceSelect.value = 'all';
        if (ossSelect) ossSelect.value = 'all';
        directions = { facets: {}, scope: 'subtree', role: 'any', error: '', requestedIds: [] };
        draft = cloneDirections(directions);
        applyFilters(false, true);
        queryInput.focus();
      });
      empty.appendChild(reset);
      resultsNode.appendChild(empty);
    } else {
      var fragment = document.createDocumentFragment();
      visible.forEach(function (entry) { fragment.appendChild(makeResult(entry)); });
      resultsNode.appendChild(fragment);
    }
    updateExportStatus();
    countNode.textContent = '找到 ' + filteredEntries.length.toLocaleString('zh-CN') + ' 条，当前显示 ' + visible.length + ' 条';
    if (graph) {
      var paperCount = filteredEntries.filter(function (entry) { return entry.type === 'paper'; }).length;
      var guideCount = filteredEntries.reduce(function (sum, entry) { return sum + (entry.guides ? entry.guides.length : 0); }, 0);
      var unknownCount = filteredEntries.filter(function (entry) { return entry.paperGroup && !entry.paperGroup.identityVerified; }).length;
      countNode.textContent += '（' + paperCount + ' 条论文记录，' + guideCount + ' 篇解读；已核身份去重，' + unknownCount + ' 条身份待核单列）';
    }
    moreButton.hidden = visible.length >= filteredEntries.length;
    renderDirections();
  }

  function applyFilters(preservePage, push, restoring) {
    if (window.PaperLookup && !allEntries.length && !restoring) {
      writeState(push);
      if (previewNumber()) return;
      if (!loading) startLoad();
      return;
    }
    if (domainSelect) domainSelect.value = directions.domainScope || 'all';
    if (researchTypeSelect) researchTypeSelect.value = directions.researchType || 'all';
    var filterSummary = document.getElementById('library-filter-summary');
    if (filterSummary) {
      var appliedLabels = [];
      [[typeSelect, 'paper', '类型：'], [yearSelect, 'all', '年份：'],
        [sortSelect, 'newest', ''], [researchTypeSelect, 'all', '研究类型：'], [domainSelect, 'all', '研究范围：'],
        [scoreSelect, 'all', '评分：'], [sourceSelect, 'all', '来源：'], [ossSelect, 'all', '资源：']].forEach(function (entry) {
        var control = entry[0];
        if (control && control.value !== entry[1] && control.options && control.options[control.selectedIndex]) {
          appliedLabels.push(entry[2] + control.options[control.selectedIndex].textContent);
        }
      });
      filterSummary.textContent = '筛选与排序' + (appliedLabels.length ? ' · ' + appliedLabels.join(' · ') : '');
    }
    filteredEntries = libraryResults(allEntries, groups, resultState(), directions, graph, api);
    if (preservePage !== true) visibleCount = PAGE_SIZE;
    quickButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.query === queryInput.value.trim()));
    });
    directionButtons.forEach(function (button) { button.setAttribute('aria-pressed', String(selectedIds(directions).includes(button.dataset.concept))); });
    signalQuickButtons.forEach(function (button) {
      var key = button.dataset.quickFilter;
      var val = button.dataset.quickValue;
      var active = (key === 'minScore' && scoreSelect && scoreSelect.value === val)
        || (key === 'oss' && ossSelect && ossSelect.value === val);
      button.setAttribute('aria-pressed', String(Boolean(active)));
    });
    if (!restoring) writeState(push === true);
    render();
  }

  function paperKey(entry) {
    return entry.paperGroup && entry.paperGroup.key || 'page:' + new URL(entry.permalink).pathname;
  }
  function updateExportStatus() { if (exportStatus) exportStatus.textContent = '已选择 ' + selectedPapers.size + ' 条论文记录（跨筛选保留选择）'; }

  function populateYears() {
    var years = Array.from(new Set(allEntries.map(function (entry) { return entry.year; }).filter(Boolean))).sort().reverse();
    years.forEach(function (year) {
      var option = document.createElement('option');
      option.value = year;
      option.textContent = year;
      yearSelect.appendChild(option);
    });
  }

  function resultState() {
    return {
      members: scopedMembers,
      query: queryInput.value,
      type: typeSelect.value,
      year: yearSelect.value,
      sort: sortSelect.value,
      minScore: scoreSelect && scoreSelect.value ? scoreSelect.value : 'all',
      source: sourceSelect && sourceSelect.value ? sourceSelect.value : 'all',
      oss: ossSelect && ossSelect.value ? ossSelect.value : 'all'
    };
  }

  function updateDraft() {
    if (!draftNode) return;
    var preview = libraryResults(allEntries, groups, resultState(), draft, graph, api);
    draftNode.textContent = '待应用：' + selectedIds(draft).length + ' 个方向，预览 ' + preview.length + ' 条结果。';
    Object.keys(nodeViews).forEach(function (id) { nodeViews[id].checkbox.checked = selectedIds(draft).includes(id); });
  }

  function revealDirections() {
    if (!graph) return;
    var needle = directionSearch ? directionSearch.value.trim() : '';
    var visible = new Set();
    if (needle) graph.search(needle).forEach(function (node) {
      graph.path(node.id).forEach(function (ancestor) { visible.add(ancestor.id); });
      if (facetViews[node.facet]) facetViews[node.facet].open = true;
      if (!['task', 'method', 'setting'].includes(node.facet) && moreFacetView) moreFacetView.open = true;
    });
    Object.keys(nodeViews).forEach(function (id) {
      var view = nodeViews[id];
      view.item.hidden = !!needle && !visible.has(id);
      var open = !!needle || expanded.has(id);
      if (view.children) view.children.hidden = !open;
      if (view.toggle) view.toggle.setAttribute('aria-expanded', String(open));
    });
  }

  function renderTree() {
    if (!treeNode || (panel && !panel.open)) return;
    treeNode.textContent = '';
    nodeViews = Object.create(null);
    facetViews = Object.create(null);
    if (!graph) { treeNode.textContent = '分类目录暂时不可用，仍可检索关键词。'; return; }
    var currentGroups = filteredEntries.filter(function (entry) { return entry.paperGroup; }).map(function (entry) { return entry.paperGroup; });
    var totals = api.counts(currentGroups, graph, directions);
    var byId = Object.create(null);
    totals.concepts.forEach(function (count) { byId[count.id] = count; });
    function treeItem(id) {
      var node = graph.byId[id];
      var item = document.createElement('li');
      var row = document.createElement('div');
      row.className = 'library-direction-row';
      var children = graph.children(id).filter(function (child) { return child.status !== 'deprecated'; });
      var toggle;
      if (children.length) {
        toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'library-tree-toggle';
        toggle.textContent = '▸';
        toggle.setAttribute('aria-label', '展开或收起 ' + node.zh + ' 的下级方向');
        toggle.addEventListener('click', function () {
          if (expanded.has(id)) expanded.delete(id); else expanded.add(id);
          revealDirections();
        });
        row.appendChild(toggle);
      } else {
        var spacer = document.createElement('span');
        spacer.className = 'library-tree-spacer';
        row.appendChild(spacer);
      }
      var label = document.createElement('label');
      var checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = id;
      checkbox.checked = selectedIds(draft).includes(id);
      checkbox.addEventListener('change', function () {
        draft.error = '';
        draft.requestedIds = [];
        var ids = draft.facets[node.facet] || [];
        draft.facets[node.facet] = checkbox.checked ? Array.from(new Set(ids.concat(id))) : ids.filter(function (value) { return value !== id; });
        updateDraft();
      });
      label.appendChild(checkbox);
      var title = document.createElement('span');
      title.textContent = node.zh;
      label.appendChild(title);
      var count = byId[id] || { direct: 0, subtree: 0 };
      var counter = document.createElement('small');
      counter.textContent = count.direct + ' / ' + count.subtree;
      counter.setAttribute('aria-label', '当前结果中直接标注 ' + count.direct + '，含下级 ' + count.subtree);
      label.appendChild(counter);
      row.appendChild(label);
      item.appendChild(row);
      var list;
      if (children.length) {
        list = document.createElement('ul');
        children.forEach(function (child) { list.appendChild(treeItem(child.id)); });
        item.appendChild(list);
      }
      nodeViews[id] = { item: item, checkbox: checkbox, toggle: toggle, children: list };
      return item;
    }
    var more = document.createElement('details');
    moreFacetView = more;
    more.className = 'library-more-facets';
    var moreSummary = document.createElement('summary');
    moreSummary.textContent = '更多分面：信号、应用、研究重点、产物、科学主题、模型家族';
    more.appendChild(moreSummary);
    graph.facets.forEach(function (facet, position) {
      var section = document.createElement('details');
      section.className = 'library-facet';
      facetViews[facet.id] = section;
      section.open = !!(draft.facets[facet.id] && draft.facets[facet.id].length);
      var heading = document.createElement('summary');
      heading.textContent = facet.label;
      section.appendChild(heading);
      var list = document.createElement('ul');
      list.className = 'library-direction-list';
      (graph.rootsByFacet[facet.id] || []).filter(function (id) { return graph.byId[id].status !== 'deprecated'; })
        .forEach(function (id) { list.appendChild(treeItem(id)); });
      section.appendChild(list);
      if (position < 3) treeNode.appendChild(section);
      else { more.appendChild(section); if (section.open) more.open = true; }
    });
    treeNode.appendChild(more);
    revealDirections();
  }

  function renderDirections() {
    if (selectedNode) {
      selectedNode.textContent = '';
      if (directions.error) {
        var error = document.createElement('p');
        error.textContent = directions.error + '。请清除方向条件后重试。';
        selectedNode.appendChild(error);
      } else if (!selectedIds(directions).length) selectedNode.textContent = '未限定方向：关键词检索包含历史页面与新页面。';
      else {
        var currentGroups = filteredEntries.filter(function (entry) { return entry.paperGroup; }).map(function (entry) { return entry.paperGroup; });
        var counts = api.counts(currentGroups, graph, directions).concepts;
        selectedIds(directions).forEach(function (id) {
          var node = graph.byId[id];
          var summary = document.createElement('div');
          summary.className = 'library-current-direction';
          var path = document.createElement('strong');
          path.textContent = graph.path(id).map(function (part) { return part.zh; }).join(' › ');
          summary.appendChild(path);
          var definition = document.createElement('p');
          var source = registryRecords[id] || {};
          definition.textContent = plainText(source.definition || source.description) || '当前目录尚未收录该方向的定义。';
          summary.appendChild(definition);
          var scopeText = api.readerScopeNote ? api.readerScopeNote(source.scopeNote) : plainText(source.scopeNote);
          if (scopeText) {
            var scope = document.createElement('p'); scope.textContent = '适用范围：' + scopeText; summary.appendChild(scope);
          }
          var examples = currentGroups.filter(function (group) {
            return api.query([group], { facets: { [node.facet]: [id] }, scope: directions.scope, role: directions.role }, graph).length;
          }).slice(0, 2);
          if (examples.length) {
            var examplesNode = document.createElement('p'); examplesNode.textContent = '当前匹配示例：';
            examples.forEach(function (group, position) {
              if (position) { var separator = document.createElement('span'); separator.textContent = ' · '; examplesNode.appendChild(separator); }
              var article = group.articles[0], example = document.createElement('a');
              example.href = article.permalink; example.textContent = article.title; examplesNode.appendChild(example);
            });
            summary.appendChild(examplesNode);
          }
          var count = counts.find(function (value) { return value.id === id; }) || { direct: 0, subtree: 0 };
          var status = document.createElement('small');
          status.textContent = '当前结果：直接标注 ' + count.direct + ' 篇，含下级 ' + count.subtree + ' 篇。';
          summary.appendChild(status);
          var remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'rw-filter-chip';
          remove.textContent = '移除 ' + node.zh;
          remove.addEventListener('click', function () {
            directions.facets[node.facet] = directions.facets[node.facet].filter(function (value) { return value !== id; });
            draft = cloneDirections(directions);
            applyFilters(false, true);
          });
          summary.appendChild(remove);
          selectedNode.appendChild(summary);
        });
      }
    }
    if (coverageNode) {
      var coverage = coverageCounts(groups, api);
      coverageNode.textContent = graph ? '方向标签覆盖 ' + coverage.directions + ' / ' + coverage.total
        + '；研究类型与范围已核验 ' + coverage.typed + ' / ' + coverage.total + '（用于类型与范围筛选）。'
        : '分类目录暂时无法确认。关键词检索仍可使用；方向链接保留为空结果，避免推断历史分类。';
    }
    if (scopeSelect) scopeSelect.value = draft.scope;
    if (roleSelect) roleSelect.value = draft.role;
    renderTree();
    updateDraft();
  }

  if (panel) panel.addEventListener('toggle', function () {
    if (!panel.open) return;
    draft = cloneDirections(directions);
    renderTree();
    if (scopeSelect) scopeSelect.value = draft.scope;
    if (roleSelect) roleSelect.value = draft.role;
    updateDraft();
  });
  if (scopeSelect) scopeSelect.addEventListener('change', function () { draft.scope = scopeSelect.value; updateDraft(); });
  if (roleSelect) roleSelect.addEventListener('change', function () { draft.role = roleSelect.value; updateDraft(); });
  [domainSelect, researchTypeSelect].filter(Boolean).forEach(function (select) {
    select.addEventListener('change', function () {
      directions.domainScope = domainSelect ? domainSelect.value : 'all';
      directions.researchType = researchTypeSelect ? researchTypeSelect.value : 'all';
      draft = cloneDirections(directions); applyFilters(false, true);
    });
  });
  if (directionSearch) {
    var dirComposing = false;
    directionSearch.addEventListener('compositionstart', function () { dirComposing = true; });
    directionSearch.addEventListener('compositionend', function () { dirComposing = false; revealDirections(); });
    directionSearch.addEventListener('input', function (event) {
      if (dirComposing || (event && event.isComposing)) return;
      revealDirections();
    });
  }
  var applyButton = document.getElementById('library-direction-apply');
  if (applyButton) applyButton.addEventListener('click', function () {
    directions = cloneDirections(draft);
    if (panel) panel.open = false;
    applyFilters(false, true);
  });
  var cancelButton = document.getElementById('library-direction-cancel');
  if (cancelButton) cancelButton.addEventListener('click', function () {
    draft = cloneDirections(directions);
    if (panel) panel.open = false;
    renderDirections();
  });
  var clearButton = document.getElementById('library-direction-clear');
  if (clearButton) clearButton.addEventListener('click', function () {
    draft.facets = {}; draft.error = ''; draft.requestedIds = [];
    updateDraft();
  });
  directionButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      if (!graph || !graph.byId[button.dataset.concept]) return;
      var node = graph.byId[button.dataset.concept];
      var currentIds = selectedIds(directions);
      var toggleOff = currentIds.length === 1 && currentIds[0] === node.id;
      directions = { facets: {}, scope: 'subtree', role: 'any', domainScope: directions.domainScope || 'all', researchType: directions.researchType || 'all', error: '', requestedIds: [] };
      if (!toggleOff) directions.facets[node.facet] = [node.id];
      draft = cloneDirections(directions);
      typeSelect.value = 'paper';
      applyFilters(false, true);
    });
  });

  signalQuickButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.dataset.quickFilter;
      var val = button.dataset.quickValue;
      var control = key === 'minScore' ? scoreSelect : key === 'oss' ? ossSelect : null;
      if (!control) return;
      control.value = control.value === val ? 'all' : val;
      typeSelect.value = 'paper';
      applyFilters(false, true);
    });
  });

  var debounceTimer;
  var queryComposing = false;
  function scheduleQueryFilter() {
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(applyFilters, 120);
  }
  queryInput.addEventListener('compositionstart', function () { queryComposing = true; });
  queryInput.addEventListener('compositionend', function () { queryComposing = false; scheduleQueryFilter(); });
  queryInput.addEventListener('input', function (event) {
    if (queryComposing || (event && event.isComposing)) return;
    scheduleQueryFilter();
  });
  [typeSelect, yearSelect, sortSelect, scoreSelect, sourceSelect, ossSelect].filter(Boolean).forEach(function (control) {
    control.addEventListener('change', function () { applyFilters(false, true); });
  });
  quickButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      queryInput.value = button.dataset.query;
      applyFilters();
    });
  });
  moreButton.addEventListener('click', function () {
    visibleCount += PAGE_SIZE;
    writeState(true);
    render();
  });
  var form = document.getElementById('paper-library-filters');
  if (form) form.addEventListener('submit', function (event) { event.preventDefault(); applyFilters(); });
  window.addEventListener('popstate', function () {
    if (panel) panel.open = false;
    if (!allEntries.length) {
      if (!previewNumber()) startLoad();
      return;
    }
    readState();
    applyFilters(true, false, true);
  });

  var selectVisible = document.getElementById('library-select-visible');
  if (selectVisible) selectVisible.addEventListener('click', function () {
    filteredEntries.slice(0, visibleCount).filter(function (entry) { return entry.type === 'paper'; }).forEach(function (entry) { selectedPapers.set(paperKey(entry), entry); }); render();
  });
  var clearSelection = document.getElementById('library-selection-clear');
  if (clearSelection) clearSelection.addEventListener('click', function () { selectedPapers.clear(); render(); });
  var exportButton = document.getElementById('library-export');
  if (exportButton) exportButton.addEventListener('click', function () {
    try {
      if (!window.ResearchReadingExport) throw new Error('导出模块尚未就绪。');
      var entries = Array.from(selectedPapers.values());
      var result = window.ResearchReadingExport.build(entries, document.getElementById('library-export-format').value, { origin: window.location.origin, filter: window.location.href, tagGraph: graph });
      window.ResearchReadingExport.download(result);
      exportStatus.textContent = '已导出 ' + result.exported + ' 条' + (result.skipped ? '；跳过 ' + result.skipped + ' 条身份未核实的引用' : '') + (result.incomplete ? '；' + result.incomplete + ' 条引用仅含可得字段' : '') + '。';
    } catch (error) { exportStatus.textContent = error.message; }
  });

  function renderLoadError(error) {
    if (typeof resultsNode.setAttribute === 'function') resultsNode.setAttribute('aria-busy', 'false');
    resultsNode.replaceChildren();
    var empty = document.createElement('div');
    empty.className = 'research-library__empty';
    empty.textContent = '静态索引暂时无法载入。请使用经典搜索或归档继续浏览。';
    if (error && typeof error.message === 'string' && error.message.startsWith('论文索引校验失败：')) {
      empty.textContent += ' ' + error.message;
    }
    resultsNode.appendChild(empty);
    var retry = document.createElement('button'); retry.type = 'button'; retry.className = 'rw-action'; retry.textContent = '重新加载索引';
    retry.addEventListener('click', function () { startLoad(); }); empty.appendChild(retry);
    var fallback = document.createElement('a'); fallback.href = new URL('archives/', new URL(siteBasePath || '/', window.location.origin)).href; fallback.className = 'rw-action'; fallback.textContent = '浏览每日归档'; empty.appendChild(fallback);
    countNode.textContent = '论文索引载入失败';
    moreButton.hidden = true;
  }

  if (!indexUrl || !safeSiteUrl(indexUrl.href, window.location.origin, siteBasePath)) {
    renderLoadError();
    return;
  }

  // 快照提供名称、别名与祖先链；旧资源缺失时保留页面自带标签。
  function loadTagAssets() {
    if (api && typeof api.loadDisplayAssets === 'function') {
      return api.loadDisplayAssets(indexUrl, function (url, options) {
        return fetch(url, String(url).endsWith('/taxonomy-catalog.json') ? { credentials: 'same-origin', redirect: 'error' } : options);
      });
    }
    if (document.getElementById('tag-resource-pair')) return Promise.reject(Error('方向词表脚本未加载'));
    function readOld(filename) {
      return fetch(new URL('data/' + filename, legacyIndexUrl), filename === 'taxonomy-catalog.json'
        ? { credentials: 'same-origin', redirect: 'error' } : { credentials: 'same-origin' })
        .then(function (response) { return response && response.ok ? response.json() : null; })
        .catch(function () { return null; });
    }
    return Promise.all([readOld('taxonomy-registry.json'), readOld('taxonomy-catalog.json')])
      .then(function (values) { return { snapshot: values[0], versions: values[1] }; });
  }

  function loadIndex() {
    if (window.ResearchSearchIndex && typeof window.ResearchSearchIndex.load === 'function') {
      return window.ResearchSearchIndex.load(indexUrl, { origin: window.location.origin, basePath: siteBasePath,
        legacyIndexURL: indexUrl.href !== legacyIndexUrl.href ? legacyIndexUrl.href : undefined, onProgress: function (value) {
        if (value.phase === 'shards') countNode.textContent = '正在校验论文索引 ' + value.completed + ' / ' + value.total + ' 个分片' + (value.fromCache ? '（已验证本机缓存）' : '');
      } });
    }
    // Array-only compatibility for older clients; manifests require the shared
    // loader and its byte/SHA gates, never an unchecked fallback.
    return fetch(legacyIndexUrl, { credentials: 'same-origin', redirect: 'error' }).then(function (response) {
      if (!response || !response.ok) throw new Error('Index HTTP failure');
      return response.json();
    }).then(function (items) {
      if (!Array.isArray(items)) throw new Error('论文索引校验失败：分片加载模块不可用');
      return items;
    });
  }

  const scopeParams = new URLSearchParams(window.location.search);
  let scopedMembers = null;
  async function loadScope() {
    if (!scopeParams.has('hub') && !scopeParams.has('chip')) return null;
    const banner = document.getElementById('hub-filter');
    const status = document.getElementById('hub-status');
    if (banner) banner.hidden = false;
    try {
      const name = scopeParams.get('hub') || '';
      const chip = scopeParams.get('chip');
      const match = /^([a-z0-9-]+)\.([a-f0-9]{64})\.json$/.exec(name);
      if (!match || scopeParams.getAll('hub').length !== 1 || scopeParams.getAll('chip').length > 1) throw Error();
      const response = await fetch(new URL('client/hubs/'+name,legacyIndexUrl),{redirect:'error',credentials:'same-origin'});
      if (!response.ok) throw Error();
      const bytes = await response.arrayBuffer();
      const sha = new Uint8Array(await window.crypto.subtle.digest('SHA-256',bytes));
      if (Array.from(sha,b=>b.toString(16).padStart(2,'0')).join('') !== match[2]) throw Error();
      const rows = JSON.parse(new TextDecoder().decode(bytes));
      const members = new Set(rows.filter(row=>chip === null || row[1].includes(chip)).map(row=>new URL(row[0],window.location.origin).href));
      if (!members.size) throw Error();
      status.textContent = '当前专题 ' + match[1] + (chip ? ' · '+chip : '');
      return members;
    } catch (_) {
      if (status) status.textContent = '专题链接已失效或暂时无法读取。请返回专题重新进入。';
      return new Set();
    }
  }
  var loading = false;
  function startLoad() {
  if (loading) return; loading = true;
  countNode.textContent = '正在读取静态论文索引…';
  renderLoadingSkeleton();
  return Promise.all([
    loadIndex(),
    loadTagAssets(), loadScope(),
  ])
    .then(function (results) {
      scopedMembers = results[2];
      return { items: results[0], assets: results[1] };
    })
    .then(function (payload) {
      var items = payload.items;
      var registry = payload.assets.snapshot;
      var versions = payload.assets.versions;
      // 旧读取器只使用含概念数组的快照与已知旧目录，缺项时保持原降级范围。
      if (!registry || Array.isArray(registry) || !Array.isArray(registry.concepts)) registry = null;
      if (versions) {
        var protocols = typeof window !== 'undefined' ? window.PaperDigestProtocols : null;
        var validVersions = protocols && typeof protocols.hasValidHeader === 'function'
          ? protocols.hasValidHeader(versions, 'paper-tag-catalog-versions')
          : ['paper-tag-catalog-versions', 'paper-tag-catalog-versions-v2', 'paper-taxonomy-version-catalog-v1'].includes(versions.contract);
        if (!validVersions) versions = null;
      }
      var seen = new Set();
      if (!Array.isArray(items)) throw new Error('Index must be an array');
      if (api && registry) {
        try { graph = api.createRegistry(registry, versions); }
        catch (_error) { graph = null; }
      }
      allEntries = items.map(function (item) {
        return normalizeEntry(item, window.location.origin, siteBasePath, registry, graph);
      }).filter(function (entry) {
        if (!entry || !['paper', 'daily', 'conference'].includes(entry.type) || seen.has(entry.permalink)) return false;
        seen.add(entry.permalink);
        return true;
      });
      if (scopedMembers && (!graph || [...scopedMembers].some(url=>!seen.has(url)))) {
        scopedMembers.clear();
        const hubStatus = document.getElementById('hub-status');
        if (hubStatus) hubStatus.textContent = '专题与论文库版本不同，请从专题页重新进入。';
      }
      registryRecords = registryIndex(registry);
      groups = graph ? api.groupPapers(allEntries, graph) : [];
      while (yearSelect.options && yearSelect.options.length > 1) yearSelect.remove(1);
      populateYears();
      readState();
      applyFilters(true, false, true);
      loading = false;
    })
    .catch(function (error) { loading = false; renderLoadError(error); });
  }
  let previewGeneration = 0;
  function previewNumber() {
    const generation = ++previewGeneration;
    const requested = window.location.search;
    const lookup = window.PaperLookup;
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (!lookup || !lookup.identifier(q) || [...params.keys()].some(k => k !== 'q')) return false;
    queryInput.value = q;
    resultsNode.setAttribute('aria-busy','true');
    countNode.textContent = '正在核对论文编号…';
    resultsNode.textContent = '';
    lookup.find(q,indexUrl).then(rows => {
      if (generation !== previewGeneration || allEntries.length || queryInput.value !== q || window.location.search !== requested) return;
      resultsNode.replaceChildren();
      resultsNode.setAttribute('aria-busy','false');
      for (const row of rows) {
        const link = document.createElement('a');
        link.href = row.permalink;
        link.className = 'post-entry';
        link.textContent = row.arxivId + ' · ' + row.title;
        resultsNode.appendChild(link);
      }
      countNode.textContent = rows.length ? '按编号找到 ' + rows.length + ' 篇解读' : '没有这个编号或版本的解读。';
      moreButton.hidden = true;
    }).catch(() => { if (generation === previewGeneration && queryInput.value === q && !allEntries.length) startLoad(); });
    return true;
  }
  if (!previewNumber()) startLoad();
}());
