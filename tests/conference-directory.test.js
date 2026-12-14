'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const api = require('../assets/js/conference-directory');
const root = path.resolve(__dirname, '..');
function entry(id = 'sample-2026', extra = {}) {
  return { id, venueId: id.replace(/-20\d{2}$/, ''), name: 'Sample', fullName: 'Sample Research Conference', year: 2026,
    summaryPath: '/posts/conference-sample-2026/', categoryPath: '/categories/sample-2026/',
    event: { startDate: '2026-04-29', endDate: '2026-05-03', status: 'confirmed', sourceUrl: 'https://official.example/schedule' },
    ranking: { scheme: 'CCF', grade: 'A', edition: '2026 第七版', scope: 'main-conference-full-regular-paper', sourceUrl: 'https://ccf.example/catalog' }, ...extra };
}
function state(extra = {}) { return { year: 'all', month: 'all', grade: 'all', venue: 'all', query: '', ...extra }; }
test('event dates require real calendar dates and official bindings, never publication dates', () => {
  assert.equal(api.date('2026-02-29'), '');
  assert.equal(api.date('2024-02-29'), '2024-02-29');
  const pending = api.normalizeEntry(entry('pending-2026', { date: '2026-09-30', event: { status: 'pending' } }));
  assert.equal(pending.startDate, '');
  assert.equal(api.filterEntries([pending], state({ month: '09' })).length, 0);
  assert.equal(api.filterEntries([pending], state({ month: 'unknown', year: '2026' })).length, 1);
  for (const sourceUrl of ['http://official.example', 'https://user:secret@official.example', 'javascript:alert(1)']) {
    assert.equal(api.normalizeEntry(entry('bad-2026', { event: { status: 'confirmed', startDate: '2026-04-29', sourceUrl } })).dateStatus, 'pending');
  }
  assert.equal(api.normalizeEntry(entry('tba-2026', { event: { status: 'tba', sourceUrl: 'https://official.example/' } })).dateStatus, 'tba');
  assert.equal(api.normalizeEntry(entry('not-tba-2026', { event: { status: 'tba' } })).dateStatus, 'pending');
});
test('cross-month and cross-year interval queries include one edition exactly once', () => {
  const entries = [api.normalizeEntry(entry()), api.normalizeEntry(entry('newyear-2026', { event: { status: 'confirmed', startDate: '2026-12-30', endDate: '2027-01-02', sourceUrl: 'https://official.example/' } }))];
  assert.equal(api.filterEntries(entries, state({ year: '2026', month: '04' })).length, 1);
  assert.equal(api.filterEntries(entries, state({ year: '2026', month: '05' })).length, 1);
  assert.equal(api.filterEntries(entries, state({ year: '2026', month: '06' })).length, 0);
  assert.equal(api.filterEntries(entries, state({ year: '2027', month: '01' }))[0].id, 'newyear-2026');
  assert.deepEqual(api.availableYears(entries), ['2027', '2026']);
  assert.equal(api.filterEntries(entries, state()).length, 2);
});
test('grade, scheme, catalog version and full-paper scope close together; candidate grades remain pending', () => {
  assert.equal(api.normalizeEntry(entry()).grade, 'A');
  for (const changes of [{ sourceUrl: '' }, { scope: 'workshop' }, { edition: '' }, { scheme: 'Other' }, { grade: 'pending', candidateGrade: 'A' }]) {
    const item = entry(); item.ranking = { ...item.ranking, ...changes };
    assert.equal(api.normalizeEntry(item).grade, 'pending');
  }
  const unlisted = entry(); unlisted.ranking.grade = 'unlisted'; unlisted.ranking.scope = 'not-listed';
  assert.equal(api.normalizeEntry(unlisted).grade, 'unlisted');
});
test('a conference edition is one card regardless of its reading guide links', () => {
  const catalog = { contract: api.contract, entries: [entry('sample-2026', { links: [{ path: '/posts/new/', label: '会议总览' }, { path: '/posts/old/', label: '早期精选' }] })] };
  assert.equal(api.normalizeCatalog(catalog).length, 1);
  assert.throws(() => api.normalizeCatalog({ ...catalog, entries: [entry(), entry('sample-alternate-2026', { venueId: 'sample' })] }), /同届会议/);
  assert.throws(() => api.normalizeCatalog({ contract: 'wrong', entries: [] }), /格式/);
});
function workshop(id, parentConferenceId) {
  return entry(id, { name: 'Workshop', ranking: { ...entry().ranking, grade: 'unlisted', scope: 'not-listed' },
    relationship: { kind: 'workshop', parentConferenceId, sourceUrl: 'https://official.example/workshop', checkedAt: '2026-10-01', sourceQuote: 'Official satellite workshop of the main conference.' } });
}
test('verified workshops share the parent browsing section while retaining their own grade', () => {
  const parent = entry('main-2026', { ranking: { ...entry().ranking, grade: 'B' } });
  const catalog = { contract: api.contract, entries: [workshop('workshop-2026', parent.id), parent] };
  const items = api.normalizeCatalog(catalog);
  assert.equal(items[0].grade, 'unlisted'); assert.equal(items[0].placementGrade, 'B');
  assert.equal(api.filterEntries(items, state({ grade: 'B' })).length, 2);
  assert.equal(api.filterEntries(items, state({ grade: 'unlisted' })).length, 0);
  const b = browser(catalog, '?tier=B');
  assert.equal(b.cards.filter(card => !card.hidden).length, 2);
  assert.equal(b.tierLinks.find(link => link.dataset.conferenceTierLink === 'B').label.textContent, '2');
  assert.throws(() => api.normalizeCatalog({ contract: api.contract, entries: [workshop('missing-2026', 'missing-main-2026')] }), /绑定同届/);
  assert.throws(() => api.normalizeCatalog({ contract: api.contract, entries: [workshop('self-2026', 'self-2026')] }), /绑定同届/);
  assert.throws(() => api.normalizeCatalog({ contract: api.contract, entries: [workshop('child-2026', 'parent-2025'), entry('parent-2025', { year: 2025 })] }), /绑定同届/);
  const unverified = workshop('unchecked-2026', parent.id); unverified.relationship.sourceUrl = 'http://official.example';
  assert.equal(api.normalizeCatalog({ contract: api.contract, entries: [unverified, parent] })[0].placementGrade, 'unlisted');
});
test('meeting aliases normalize safely and filters are AND across independent criteria', () => {
  const items = [api.normalizeEntry(entry('speech-2026', { name: 'Interspeech', aliases: ['国际语音会议'] })), api.normalizeEntry(entry('vision-2026', { name: 'CVPR' }))];
  assert.equal(api.filterEntries(items, state({ query: 'ＩＮＴＥＲＳＰＥＥＣＨ', grade: 'A', month: '05' }))[0].id, 'speech-2026');
  assert.equal(api.filterEntries(items, state({ query: '国际语音会议', venue: 'vision' })).length, 0);
  assert.equal(api.filterEntries(items, state({ query: '<img onerror=alert(1)>' })).length, 0);
  assert.deepEqual(api.stateFromParams(new URLSearchParams('year=2026&month=05&tier=A&venue=speech&q=国际语音会议')), state({ year: '2026', month: '05', grade: 'A', venue: 'speech', query: '国际语音会议' }));
  assert.deepEqual(api.stateFromParams(new URLSearchParams('year=1970&month=13&tier=top&venue=../')), state());
});
function browser(catalog, suffix = '', width = 1440) {
  class Node {
    constructor(tag = 'div') { this.tag = tag; this.children = []; this.handlers = {}; this.hidden = false; this.dataset = {}; this._value = ''; this.textContent = ''; }
    set value(value) { this._value = this.tag === 'select' && !this.children.some(node => node.value === value) ? '' : value; }
    get value() { return this._value; }
    set innerHTML(_) { throw Error('Unsafe HTML mutation'); }
    appendChild(node) { this.children.push(node); }
    addEventListener(event, fn) { this.handlers[event] = fn; }
    setAttribute(name, value) { this[name] = value; }
    fire(event) { this.handlers[event]?.({ type: event, preventDefault() {} }); }
    focus() { this.focused = true; }
  }
  const nodes = {};
  function add(id, tag = 'div', values = []) { const node = nodes[id] = new Node(tag); for (const value of values) { const option = new Node('option'); option.value = value; node.appendChild(option); } return node; }
  const container = add('conference-directory');
  add('conference-directory-data').textContent = JSON.stringify(catalog);
  for (const id of ['conference-count', 'conference-filter-panel', 'conference-filter-summary', 'conference-filters', 'conference-empty', 'conference-clear', 'conference-empty-clear']) add(id);
  add('conference-year', 'select', ['all']); add('conference-venue', 'select', ['all']);
  add('conference-month', 'select', ['all', 'unknown', ...Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'))]);
  add('conference-tier', 'select', ['all', 'A', 'B', 'C', 'unlisted', 'pending']); add('conference-query', 'input');
  const cards = catalog.entries.map(item => { const card = new Node(); card.dataset.conferenceId = item.id; return card; });
  const parentLinks = catalog.entries.filter(item => item.relationship?.parentConferenceId).map(item => {
    const link = new Node('a');
    const parent = catalog.entries.find(parent => parent.id === item.relationship.parentConferenceId);
    link.dataset.parentConferenceLink = parent.id;
    link.dataset.parentConferenceUrl = '/blog/conferences/?venue=' + (parent.venueId || parent.id.replace(/-20\d{2}$/, '')) + '#conference-card-' + parent.id;
    return link;
  });
  const label = new Node(); const group = new Node(); group.querySelectorAll = () => cards; group.querySelector = () => label;
  const tierLinks = ['A', 'B', 'C', 'unlisted', 'pending'].map(grade => {
    const link = new Node('a'); link.dataset.conferenceTierLink = grade;
    link.label = new Node(); link.querySelector = () => link.label; return link;
  });
  container.querySelectorAll = selector => selector === '[data-conference-id]' ? cards : selector === '[data-conference-group]' ? [group] : selector === '[data-conference-tier-link]' ? tierLinks : selector === '[data-parent-conference-link]' ? parentLinks : [];
  const listeners = {}, window = { innerWidth: width, location: new URL('https://example.test/blog/conferences/' + suffix), addEventListener(name, fn) { listeners[name] = fn; }, history: { pushes: [], replaces: [], replaceState(_s, _t, url) { this.replaces.push(url); window.location = new URL(url); }, pushState(_s, _t, url) { this.pushes.push(url); window.location = new URL(url); } } };
  const document = { readyState: 'complete', getElementById: id => nodes[id] || null, createElement: tag => new Node(tag) };
  window.document = document;
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/conference-directory.js'), 'utf8'), { window, URL, URLSearchParams });
  return { nodes, window, cards, group, label, tierLinks, parentLinks, listeners };
}
test('a filtered Workshop parent link navigates to an actual visible main meeting', () => {
  const parent = entry('main-2026'); delete parent.venueId;
  const b = browser({ contract: api.contract, entries: [parent, workshop('satellite-2026', parent.id)] }, '?venue=satellite', 320);
  assert.deepEqual(b.cards.map(card => card.hidden), [true, false]);
  const target = new URL(b.parentLinks[0].href, b.window.location);
  assert.equal(target.hash, '#conference-card-main-2026');
  const next = browser({ contract: api.contract, entries: [parent, workshop('satellite-2026', parent.id)] }, target.search);
  assert.deepEqual(next.cards.map(card => card.hidden), [false, true]);
  b.nodes['conference-clear'].fire('click');
  assert.equal(b.parentLinks[0].href, '#conference-card-main-2026');
});
test('collapsed mobile filter summary retains selected conditions and safely resets', () => {
  const b = browser({ contract: api.contract, entries: [entry()] }, '?tier=A&year=2026&month=05&venue=sample&q=%3Cimg%3E', 320);
  assert.equal(b.nodes['conference-filter-panel'].open, false);
  assert.equal(b.nodes['conference-filter-summary'].textContent, '筛选会议 · CCF A · 2026 年 · 5 月 · Sample · 查找：<img>');
  b.nodes['conference-clear'].fire('click');
  assert.equal(b.nodes['conference-filter-summary'].textContent, '筛选会议 · 全部会议');
});
test('URL initialization, zero results, clear, history navigation and counts reflect actual visible cards', () => {
  const b = browser({ contract: api.contract, entries: [entry(), entry('cvpr-2026', { name: 'CVPR' })] }, '?q=CVPR&month=05');
  assert.deepEqual(b.cards.map(card => card.hidden), [true, false]);
  assert.equal(b.nodes['conference-count'].textContent, '显示 1 / 2 届会议');
  assert.equal(b.label.textContent, '1 届');
  b.nodes['conference-query'].value = 'missing'; b.nodes['conference-query'].fire('input');
  assert.equal(b.nodes['conference-empty'].hidden, false); assert.equal(b.group.hidden, true);
  assert.match(b.window.location.search, /q=missing/);
  b.nodes['conference-empty-clear'].fire('click');
  assert.equal(b.cards.filter(card => !card.hidden).length, 2); assert.equal(b.nodes['conference-empty'].hidden, true);
  assert.equal(b.window.location.search, '');
  b.window.location = new URL('https://example.test/blog/conferences/?year=2026&venue=cvpr'); b.listeners.popstate();
  assert.deepEqual(b.cards.map(card => card.hidden), [true, false]);
  b.window.location = new URL('https://example.test/blog/conferences/?year=2030'); b.listeners.popstate();
  assert.equal(b.nodes['conference-year'].value, '2030'); assert.equal(b.nodes['conference-empty'].hidden, false);
});
test('real Hugo renders all cards and safe deep links without JavaScript; pending stays separate', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'conference-directory-'));
  try {
    fs.mkdirSync(path.join(temp, 'content/posts'), { recursive: true }); fs.mkdirSync(path.join(temp, 'data'));
    fs.writeFileSync(path.join(temp, 'hugo.yaml'), 'baseURL: "https://example.test/blog/"\nlanguageCode: zh-CN\ntheme: PaperMod\nbuildFuture: true\ndisableKinds: [home, section, taxonomy, term, RSS, sitemap, robotsTXT, "404"]\nstaticDir: []\ndataDir: ' + JSON.stringify(path.join(temp, 'data')) + '\nparams:\n  env: production\n  ShowToc: false\n');
    fs.copyFileSync(path.join(root, 'content/conferences.md'), path.join(temp, 'content/conferences.md'));
    fs.writeFileSync(path.join(temp, 'content/posts/conference-sample-2026.md'), '---\ntitle: Sample guide\ndate: 2026-09-30\n---\n\nGuide.\n');
    const entries = [entry(), entry('pending-2026', { name: 'Pending', event: { status: 'pending' }, ranking: { grade: 'pending', candidateGrade: 'A' } }), entry('tba-2026', { name: '</script><script>alert(1)</script>', event: { status: 'tba', sourceUrl: 'https://official.example/' }, ranking: {} }),
      entry('b-first-2025', { name: 'Earlier B', year: 2025, event: { status: 'confirmed', startDate: '2025-01-02', sourceUrl: 'https://official.example/' }, ranking: { ...entry().ranking, grade: 'B' } }),
      entry('a-earlier-2025', { name: 'Earlier A', year: 2025, event: { status: 'confirmed', startDate: '2025-12-01', sourceUrl: 'https://official.example/' } }),
      entry('middle-2026', { name: 'Middle A', event: { status: 'confirmed', startDate: '2026-05-10', sourceUrl: 'https://official.example/' } }),
      { ...workshop('satellite-2026', 'sample-2026'), event: { status: 'confirmed', startDate: '2026-05-20', endDate: '2026-05-20', sourceUrl: 'https://official.example/workshop' } }];
    delete entries[0].venueId; // Template fallback must match the catalog's normalized venue ID.
    fs.copyFileSync(path.join(root, 'data/paperdigest-protocols.json'), path.join(temp, 'data/paperdigest-protocols.json'));
    fs.writeFileSync(path.join(temp, 'data/conference-directory.json'), JSON.stringify({ contract: api.contract, entries }));
    // Use the fixture as the filesystem root, not the full collection's fileExists namespace.
    for (const directory of ['layouts', 'assets', 'themes']) fs.cpSync(path.join(root, directory), path.join(temp, directory), { recursive: true });
    execFileSync('hugo', ['--source', temp, '--config', path.join(temp, 'hugo.yaml'), '--contentDir', path.join(temp, 'content'), '--destination', path.join(temp, 'public'), '--minify'], { stdio: 'pipe' });
    const html = fs.readFileSync(path.join(temp, 'public/conferences/index.html'), 'utf8');
    assert.equal((html.match(/<article class="?conference-card/g) || []).length, 7);
    assert.match(html, /data-conference-group=A-2026[ >]/); assert.match(html, /data-conference-group=pending-2026-unknown/);
    assert.ok(html.indexOf('data-conference-tier=A') < html.indexOf('data-conference-tier=B'), 'tier is the first grouping dimension');
    assert.ok(html.indexOf('data-conference-group=A-2025') < html.indexOf('data-conference-group=A-2026'), 'years are ordered inside a tier');
    assert.ok(html.indexOf('data-conference-id=a-earlier-2025') < html.indexOf('data-conference-id=sample-2026'), 'chronology is ordered inside A');
    assert.ok(html.indexOf('data-conference-id=sample-2026') < html.indexOf('data-conference-id=b-first-2025'), 'an earlier B event does not move ahead of A');
    const parentCard = html.indexOf('data-conference-id=sample-2026');
    const satelliteCard = html.indexOf('data-conference-id=satellite-2026');
    assert.ok(parentCard < satelliteCard && satelliteCard < html.indexOf('data-conference-tier=B'), 'Workshop is beside its own main conference');
    assert.ok(html.indexOf('data-conference-id=middle-2026') < satelliteCard, 'Workshop sorts by its actual May 20 date, not the main meeting April 29 date');
    const filtered = api.filterEntries(api.normalizeCatalog({ contract: api.contract, entries }), state({ month: '05', venue: 'satellite' }));
    assert.deepEqual(filtered.map(item => item.id), ['satellite-2026']);
    assert.match(html, /href="?\/blog\/conferences\/\?venue=sample#conference-card-sample-2026/);
    assert.match(html, /data-parent-conference=sample-2026/);
    assert.match(html, /data-grade=unlisted>Workshop/);
    assert.match(html, /3 主会 · 1 Workshop/);
    assert.match(html, /<h4 class=conference-card__title/);
    assert.match(html, /2026-04-29/); assert.match(html, /2026-05-03/);
    assert.match(html, /举办日期：官方待定/); assert.match(html, /举办日期：待核/); assert.match(html, /评级待核/);
    assert.match(html, /href=\/blog\/posts\/conference-sample-2026\//);
    assert.ok(!html.includes('</script><script>alert(1)</script>'));
    assert.ok(!html.includes('1970'));
    assert.ok(!/<article class=conference-card[^>]*hidden/.test(html));
  } finally { fs.rmSync(temp, { recursive: true, force: true }); }
});

test('tier navigation follows filtered groups and hides empty destinations', () => {
  const bItem = entry('b-2026', { ranking: { ...entry().ranking, grade: 'B' } });
  const b = browser({ contract: api.contract, entries: [entry(), bItem] });
  const aLink = b.tierLinks.find(link => link.dataset.conferenceTierLink === 'A');
  const bLink = b.tierLinks.find(link => link.dataset.conferenceTierLink === 'B');
  assert.equal(aLink.hidden, false); assert.equal(aLink.label.textContent, '1');
  assert.equal(bLink.hidden, false); assert.equal(bLink.label.textContent, '1');
  b.nodes['conference-tier'].value = 'A'; b.nodes['conference-tier'].fire('change');
  assert.equal(aLink.hidden, false); assert.equal(bLink.hidden, true);
  b.nodes['conference-query'].value = 'no match'; b.nodes['conference-query'].fire('input');
  assert.ok(b.tierLinks.every(link => link.hidden));
  b.nodes['conference-empty-clear'].fire('click');
  assert.equal(aLink.hidden, false); assert.equal(bLink.hidden, false);
});

test('actual conference directory catalog satisfies strict schema, date, CCF ranking, parent and route invariants', () => {
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data/conference-directory.json'), 'utf8'));
  const entries = api.normalizeCatalog(catalog);
  assert.ok(entries.length >= 19, `expected at least 19 conference editions, got ${entries.length}`);
  assert.equal(entries.length, catalog.entries.length);

  const years = api.availableYears(entries);
  assert.ok(years.includes('2026'), 'availableYears must include 2026');
  assert.equal(new Set(years).size, years.length, 'availableYears must not contain duplicates');
  for (let index = 0; index < years.length; index += 1) {
    assert.match(years[index], /^20\d{2}$/, `invalid available year: ${years[index]}`);
    if (index > 0) assert.ok(years[index - 1] > years[index], 'availableYears must be sorted descending');
  }

  const validGrades = new Set(['A', 'B', 'C', 'unlisted', 'pending']);
  const validDateStatuses = new Set(['confirmed', 'tba', 'pending']);
  const seenIds = new Set();
  const seenEditions = new Set();
  const byId = new Map(entries.map(item => [item.id, item]));
  const rawById = new Map(catalog.entries.map(item => [item.id, item]));
  const isOfficialHttps = value => {
    try { const u = new URL(String(value || '').trim()); return u.protocol === 'https:' && !u.username && !u.password; }
    catch { return false; }
  };

  for (const item of entries) {
    const raw = rawById.get(item.id);
    assert.ok(raw, `missing raw entry for ${item.id}`);
    assert.match(item.id, /^[a-z0-9][a-z0-9-]*$/);
    assert.match(item.venueId, /^[a-z0-9][a-z0-9-]*$/);
    assert.ok(item.name.length > 0, `${item.id} must have a non-empty name`);
    assert.match(item.year, /^20\d{2}$/, `${item.id} must have a valid 4-digit year`);
    assert.ok(!seenIds.has(item.id), `duplicate conference id: ${item.id}`);
    seenIds.add(item.id);
    const editionKey = `${item.venueId}:${item.year}`;
    assert.ok(!seenEditions.has(editionKey), `duplicate venueId:year edition: ${editionKey}`);
    seenEditions.add(editionKey);

    assert.ok(validDateStatuses.has(item.dateStatus), `${item.id} invalid dateStatus: ${item.dateStatus}`);
    assert.ok(validGrades.has(item.grade), `${item.id} invalid grade: ${item.grade}`);
    assert.ok(validGrades.has(item.placementGrade), `${item.id} invalid placementGrade: ${item.placementGrade}`);

    if (item.dateStatus === 'confirmed') {
      assert.equal(api.date(item.startDate), item.startDate, `${item.id} confirmed startDate must be a valid calendar date`);
      assert.equal(api.date(item.endDate), item.endDate, `${item.id} confirmed endDate must be a valid calendar date`);
      assert.ok(item.startDate <= item.endDate, `${item.id} startDate must be <= endDate`);
      assert.ok(isOfficialHttps(raw.event?.sourceUrl), `${item.id} confirmed event requires official HTTPS sourceUrl`);
    } else if (item.dateStatus === 'tba') {
      assert.equal(item.startDate, '');
      assert.equal(item.endDate, '');
      assert.equal(raw.event?.status, 'tba');
      assert.ok(isOfficialHttps(raw.event?.sourceUrl), `${item.id} tba event requires official HTTPS sourceUrl`);
    } else {
      assert.equal(item.startDate, '');
      assert.equal(item.endDate, '');
      assert.notEqual(raw.event?.status, 'confirmed', `${item.id} declared event.status=confirmed must not silently degrade to pending`);
    }

    if (['A', 'B', 'C', 'unlisted'].includes(raw.ranking?.grade)) {
      assert.equal(item.grade, raw.ranking.grade, `${item.id} declared ranking.grade=${raw.ranking.grade} must not silently degrade to pending`);
    }

    if (item.parentConferenceId) {
      const parent = byId.get(item.parentConferenceId);
      assert.ok(parent, `${item.id} references missing parentConferenceId: ${item.parentConferenceId}`);
      assert.notEqual(parent.id, item.id, `${item.id} cannot reference itself as parent`);
      assert.equal(parent.year, item.year, `${item.id} parent must share the same edition year`);
      assert.equal(parent.parentConferenceId, '', `${item.id} parent cannot itself be a workshop`);
      assert.equal(item.placementGrade, parent.grade, `${item.id} placementGrade must match parent grade`);
    } else {
      assert.equal(item.placementGrade, item.grade, `${item.id} non-workshop placementGrade must equal grade`);
    }
  }

  assert.ok(entries.filter(item => item.dateStatus === 'confirmed').length >= 19, 'existing confirmed baseline must remain intact');
  assert.equal(entries.find(item => item.id === 'chime-2026').parentConferenceId, 'icassp-2026');
  assert.equal(entries.find(item => item.id === 'chime-2026').grade, 'unlisted');
  for (const [venue, months] of [['eusipco', ['08', '09']], ['interspeech', ['09', '10']]]) {
    for (const month of months) assert.equal(api.filterEntries(entries, state({ year: '2026', month, venue })).length, 1);
  }
  for (const item of catalog.entries) {
    assert.ok(item.summaryPath.startsWith('/posts/') && item.summaryPath.endsWith('/'), `summaryPath must be /posts/<slug>/: ${item.summaryPath}`);
    assert.ok(fs.existsSync(path.join(root, 'content', item.summaryPath.replace(/^\//, '').replace(/\/$/, '.md'))), item.summaryPath);
    assert.ok(item.categoryPath.startsWith('/categories/'), `categoryPath must start with /categories/: ${item.categoryPath}`);
    for (const link of (item.links || [])) {
      if (typeof link.path === 'string' && link.path.startsWith('/posts/')) {
        assert.ok(fs.existsSync(path.join(root, 'content', link.path.replace(/^\//, '').replace(/\/$/, '.md'))), link.path);
      }
    }
  }
});

test('mobile filters start collapsed and one typing focus session adds one history entry', () => {
  const b = browser({ contract: api.contract, entries: [entry()] }, '?month=05', 390);
  assert.equal(b.nodes['conference-filter-panel'].open, false);
  const query = b.nodes['conference-query'];
  for (const value of ['S', 'Sa', 'Sam']) { query.value = value; query.fire('input'); }
  assert.equal(b.window.history.pushes.length, 1);
  assert.equal(b.window.history.replaces.length, 2);
  query.fire('blur'); query.value = 'Sample'; query.fire('input');
  assert.equal(b.window.history.pushes.length, 2);
  b.nodes['conference-month'].value = '04'; b.nodes['conference-month'].fire('change');
  query.value = 'Sample Research'; query.fire('input'); assert.equal(b.window.history.pushes.length, 4);
  b.window.location = new URL('https://example.test/blog/conferences/?month=05'); b.listeners.popstate();
  assert.equal(query.value, ''); assert.equal(b.nodes['conference-month'].value, '05');
  b.window.innerWidth = 1440; b.listeners.resize(); assert.equal(b.nodes['conference-filter-panel'].open, true);
  b.window.innerWidth = 390; b.listeners.resize(); assert.equal(b.nodes['conference-filter-panel'].open, false);
});

test('homepage groups conferences by CCF A / B / C / 无评级 with workshops placed in their parent main tier', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'conference-home-tiers-'));
  try {
    fs.mkdirSync(path.join(temp, 'content/posts'), { recursive: true });
    fs.mkdirSync(path.join(temp, 'data'));
    fs.writeFileSync(path.join(temp, 'hugo.yaml'), 'baseURL: "https://example.test/blog/"\nlanguageCode: zh-CN\ntheme: PaperMod\nbuildFuture: true\ndisableKinds: [section, taxonomy, term, RSS, sitemap, robotsTXT, "404"]\nstaticDir: []\ndataDir: ' + JSON.stringify(path.join(temp, 'data')) + '\nparams:\n  env: production\n  ShowToc: false\n  homeInfoParams:\n    Title: Test\n');
    const entries = [
      entry('aaai-2026', { name: 'AAAI', ranking: { ...entry().ranking, grade: 'A' } }),
      workshop('audio-aaai-2026', 'aaai-2026'),
      entry('emnlp-2026', { name: 'EMNLP', ranking: { ...entry().ranking, grade: 'B' } }),
      workshop('salma-2026', 'emnlp-2026'),
      entry('aistats-2026', { name: 'AISTATS', ranking: { ...entry().ranking, grade: 'C' } }),
      entry('dcase-2026', { name: 'DCASE', ranking: { ...entry().ranking, grade: 'unlisted', scope: 'not-listed' } }),
      workshop('sigul-2026', 'dcase-2026')
    ];
    fs.copyFileSync(path.join(root, 'data/paperdigest-protocols.json'), path.join(temp, 'data/paperdigest-protocols.json'));
    fs.writeFileSync(path.join(temp, 'data/conference-directory.json'), JSON.stringify({ contract: api.contract, entries }));
    for (const directory of ['layouts', 'assets', 'themes']) fs.cpSync(path.join(root, directory), path.join(temp, directory), { recursive: true });
    execFileSync('hugo', ['--source', temp, '--config', path.join(temp, 'hugo.yaml'), '--contentDir', path.join(temp, 'content'), '--destination', path.join(temp, 'public'), '--minify'], { stdio: 'pipe' });
    const html = fs.readFileSync(path.join(temp, 'public/index.html'), 'utf8');
    const idxA = html.indexOf('data-conference-home-tier=A');
    const idxB = html.indexOf('data-conference-home-tier=B');
    const idxC = html.indexOf('data-conference-home-tier=C');
    const idxU = html.indexOf('data-conference-home-tier=unlisted');
    assert.ok(idxA > 0 && idxA < idxB && idxB < idxC && idxC < idxU, 'homepage tiers must be ordered CCF A < B < C < 无评级');
    const aaai = html.indexOf('data-conference-home-id=aaai-2026');
    const audioAaai = html.indexOf('data-conference-home-id=audio-aaai-2026');
    assert.ok(idxA < aaai && aaai < audioAaai && audioAaai < idxB, 'AAAI workshop must appear inside CCF A after main conference');
    const emnlp = html.indexOf('data-conference-home-id=emnlp-2026');
    const salma = html.indexOf('data-conference-home-id=salma-2026');
    assert.ok(idxB < emnlp && emnlp < salma && salma < idxC, 'EMNLP workshop must appear inside CCF B after main conference');
    const aistats = html.indexOf('data-conference-home-id=aistats-2026');
    assert.ok(idxC < aistats && aistats < idxU, 'CCF C conference must appear inside CCF C');
    const dcase = html.indexOf('data-conference-home-id=dcase-2026');
    const sigul = html.indexOf('data-conference-home-id=sigul-2026');
    assert.ok(idxU < dcase && dcase < sigul, 'Unlisted conference and its workshop must appear inside 无评级');
    assert.match(html, /无评级/);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
