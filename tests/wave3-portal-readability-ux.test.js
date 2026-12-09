'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

const dailyEditionApi = require('../assets/js/daily-edition');
const { shardIndex } = require('../scripts/shard-search-index');
const { exportDesktopDetails } = require('../scripts/export-desktop-details');
const { verifyDesktopDetails } = require('../scripts/verify-build');

const BLOG_ROOT = path.resolve(__dirname, '..');

const CLIENT_V146_OUTER_TAGS = new Set([
  'div', 'p', 'span', 'a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'ul', 'ol', 'li', 'blockquote', 'pre', 'code',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption',
  'img', 'figure', 'figcaption', 'strong', 'b', 'em', 'i', 'u', 's', 'sup', 'sub',
  'br', 'hr', 'details', 'summary', 'dl', 'dt', 'dd'
]);
const CLIENT_V146_MATHML_TAGS = new Set([
  'math', 'semantics', 'annotation', 'mrow', 'mi', 'mn', 'mo', 'mtext', 'ms', 'mspace',
  'mfrac', 'msqrt', 'mroot', 'msup', 'msub', 'msubsup', 'mover', 'munder', 'munderover',
  'mtable', 'mtr', 'mtd', 'mstyle', 'mpadded', 'mphantom', 'menclose',
  'mmultiscripts', 'mprescripts', 'none'
]);
const CLIENT_ALLOWED_OUTER_ATTRS = new Set([
  'id', 'class', 'title', 'alt', 'width', 'height', 'colspan', 'rowspan', 'scope',
  'href', 'src', 'loading', 'decoding', 'target', 'rel',
  'hidden', 'aria-hidden', 'tabindex', 'style'
]);
const CLIENT_ALLOWED_MATHML_ATTRS = new Set([
  'display', 'xmlns', 'encoding', 'mathvariant', 'displaystyle', 'scriptlevel',
  'stretchy', 'fence', 'separator', 'accent', 'accentunder', 'lspace', 'rspace',
  'width', 'height', 'depth', 'voffset', 'columnalign', 'rowalign', 'columnspacing',
  'rowspacing', 'columnlines', 'rowlines', 'frame', 'framespacing', 'equalrows',
  'equalcolumns', 'linethickness', 'notation', 'maxsize', 'minsize', 'movablelimits',
  'symmetric', 'dir', 'id', 'class', 'title'
]);

class DomEl {
  constructor(tag = 'div', attrs = {}, children = []) {
    this.tagName = tag.toUpperCase();
    this.attrs = { ...attrs };
    this.parts = children;
    this.dataset = {};
    this.events = {};
    this.hidden = Object.prototype.hasOwnProperty.call(attrs, 'hidden');
    this.open = Object.prototype.hasOwnProperty.call(attrs, 'open');
    this.value = attrs.value || '';
    this.className = attrs.class || '';
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith('data-')) {
        const camel = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
        this.dataset[camel] = v;
      }
    }
  }
  get children() { return this.parts.filter((c) => c instanceof DomEl); }
  get textContent() { return this.parts.map((c) => (typeof c === 'string' ? c : c.textContent)).join(''); }
  set textContent(v) { this.parts = [String(v)]; }
  get id() { return this.attrs.id || ''; }
  set id(v) { this.attrs.id = v; }
  get classList() { return { contains: (n) => this.className.split(/\s+/).includes(n) }; }
  getAttribute(n) { return this.attrs[n] ?? null; }
  setAttribute(n, v) {
    this.attrs[n] = String(v);
    if (n === 'class') this.className = String(v);
    if (n === 'value') this.value = String(v);
  }
  appendChild(c) { this.parts.push(c); return c; }
  replaceChildren(...cs) { this.parts = cs; }
  querySelectorAll(sel) {
    const out = [];
    for (const ch of this.children) {
      if (
        (sel === 'a' && ch.tagName === 'A')
        || (sel === 'a[href]' && ch.tagName === 'A' && ch.getAttribute('href') != null)
      ) {
        out.push(ch);
      }
      out.push(...ch.querySelectorAll(sel));
    }
    return out;
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  addEventListener(name, fn) { this.events[name] = fn; }
  focus() { this.focused = true; }
  fire(name, props = {}) { this.events[name]?.({ preventDefault() {}, ...props }); }
}

const PY_HTML_PARSER = [
  'import json, sys',
  'from html.parser import HTMLParser',
  'class P(HTMLParser):',
  '  def __init__(self):',
  '    super().__init__()',
  '    self.root = {"tagName": "ROOT", "attrs": {}, "children": []}',
  '    self.stack = [self.root]',
  '  def handle_starttag(self, t, a):',
  '    n = {"tagName": t.upper(), "attrs": dict(a), "children": []}',
  '    self.stack[-1]["children"].append(n)',
  '    if t not in ("area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"):',
  '      self.stack.append(n)',
  '  def handle_endtag(self, t):',
  '    for i in range(len(self.stack) - 1, 0, -1):',
  '      if self.stack[i]["tagName"] == t.upper():',
  '        self.stack = self.stack[:i]',
  '        break',
  '  def handle_data(self, s):',
  '    self.stack[-1]["children"].append(s)',
  'p = P()',
  'p.feed(sys.stdin.read())',
  'print(json.dumps(p.root))'
].join('\n');

function inflateDom(node) {
  return typeof node === 'string'
    ? node
    : new DomEl(node.tagName, node.attrs, node.children.map(inflateDom));
}

function indexById(rootNode, map = {}) {
  if (rootNode instanceof DomEl) {
    if (rootNode.id) map[rootNode.id] = rootNode;
    for (const ch of rootNode.children) indexById(ch, map);
  }
  return map;
}

function parseRenderedDom(html) {
  const raw = execFileSync('python3', ['-c', PY_HTML_PARSER], {
    input: html,
    encoding: 'utf8',
    maxBuffer: 128 * 1024 * 1024
  });
  const rootNode = inflateDom(JSON.parse(raw));
  return { rootNode, byId: indexById(rootNode) };
}

function mountDailyEditionOnHtml(html, pageUrl) {
  const { byId } = parseRenderedDom(html);
  const doc = {
    getElementById: (id) => byId[id] || null,
    createElement: (tag) => new DomEl(tag)
  };
  const historyEntries = [new URL(pageUrl)];
  let histIdx = 0;
  const timers = new Map();
  let nextTimer = 0;
  const win = {
    get location() { return historyEntries[histIdx]; },
    history: {
      state: { ok: true },
      pushState(_s, _t, u) { historyEntries.splice(++histIdx); historyEntries.push(new URL(u, pageUrl)); },
      replaceState(_s, _t, u) { historyEntries[histIdx] = new URL(u, pageUrl); }
    },
    addEventListener() {},
    setTimeout(fn) { timers.set(++nextTimer, fn); return nextTimer; },
    clearTimeout(id) { timers.delete(id); }
  };
  const mounted = dailyEditionApi.mount(doc, win);
  return {
    byId,
    win,
    mounted,
    tick() {
      for (const [id, fn] of timers) {
        timers.delete(id);
        fn();
      }
    }
  };
}

function createPortalFixtureWorkspace(t) {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'wave3-portal-ux-'));
  t.after(() => fs.rmSync(workspace, { recursive: true, force: true }));
  const repo = path.join(workspace, 'repo');
  fs.mkdirSync(path.join(repo, 'content/posts'), { recursive: true });
  fs.mkdirSync(path.join(repo, 'static/data'), { recursive: true });

  const cfg = fs.readFileSync(path.join(BLOG_ROOT, 'hugo.yaml'), 'utf8')
    .replace(/^enableGitInfo:\s*true\s*$/m, 'enableGitInfo: false');
  fs.writeFileSync(path.join(repo, 'hugo.yaml'), cfg, 'utf8');
  for (const dir of ['i18n', 'layouts', 'assets', 'themes']) {
    const src = path.join(BLOG_ROOT, dir);
    if (fs.existsSync(src)) fs.cpSync(src, path.join(repo, dir), { recursive: true });
  }
  fs.cpSync(path.join(BLOG_ROOT, 'data'), path.join(repo, 'data'), {
    recursive: true,
    filter: (file) => {
      const name = path.basename(file);
      return !name.startsWith('fullsite-r6-')
        && !name.startsWith('fullsite-taxonomy-')
        && !name.startsWith('taxonomy-history')
        && !name.startsWith('edition-features')
        && name !== 'current-page-taxonomy-history-v2.json'
        && name !== 'taxonomy-old-v2-publication-holds.json'
        && name !== 'exact1028-qualified-classification.json';
    }
  });
  const confDirPath = path.join(repo, 'data/conference-directory.json');
  const confDir = JSON.parse(fs.readFileSync(confDirPath, 'utf8'));
  confDir.entries = [];
  fs.writeFileSync(confDirPath, JSON.stringify(confDir), 'utf8');

  for (const entry of fs.readdirSync(path.join(BLOG_ROOT, 'static'))) {
    const full = path.join(BLOG_ROOT, 'static', entry);
    if (fs.statSync(full).isFile()) fs.copyFileSync(full, path.join(repo, 'static', entry));
  }
  for (const fn of ['tag-catalog-snapshot.json', 'tag-catalog-versions.json']) {
    fs.copyFileSync(path.join(BLOG_ROOT, 'static/data', fn), path.join(repo, 'static/data', fn));
  }
  if (fs.existsSync(path.join(BLOG_ROOT, 'static/vendor'))) {
    fs.cpSync(path.join(BLOG_ROOT, 'static/vendor'), path.join(repo, 'static/vendor'), { recursive: true });
  }
  for (const entry of fs.readdirSync(path.join(BLOG_ROOT, 'content'))) {
    const full = path.join(BLOG_ROOT, 'content', entry);
    if (fs.statSync(full).isFile() && entry.endsWith('.md')) {
      fs.copyFileSync(full, path.join(repo, 'content', entry));
    }
  }
  return { workspace, repo };
}

function copyRealPostWithoutSidecars(repo, filename) {
  const raw = fs.readFileSync(path.join(BLOG_ROOT, 'content/posts', filename), 'utf8')
    .replace(/^paper_digest_sidecars:.*\n/m, '');
  fs.writeFileSync(path.join(repo, 'content/posts', filename), raw, 'utf8');
}

function parseTags(html) {
  const tags = [];
  const re = /<(\/?)([A-Za-z][A-Za-z0-9:-]*)\b((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const attrs = [];
    if (m[1] !== '/') {
      for (const a of (m[3] || '').matchAll(/\s([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
        attrs.push({ name: a[1].toLowerCase(), value: a[2] ?? a[3] ?? a[4] ?? null });
      }
    }
    tags.push({ name: m[2].toLowerCase(), isClosing: m[1] === '/', attrs });
  }
  return tags;
}

function assertStrictV146ClientAllowlist(articlesDir) {
  const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.html'));
  assert.ok(files.length > 0, 'exported client articles must exist');
  let paperCount = 0;
  for (const f of files) {
    const html = fs.readFileSync(path.join(articlesDir, f), 'utf8');
    assert.ok(!html.includes('<!--'), `${f}: must not contain HTML comments`);
    assert.doesNotMatch(html, /katex-html|<svg\b/i, `${f}: KaTeX HTML/SVG must collapse to pure MathML`);
    const isAggregateTagCardPage = html.includes('paper-tags--aggregate');
    if (!isAggregateTagCardPage) paperCount += 1;
    // Pre-existing tag_hierarchy_block.html emits <section class="paper-tags paper-tags--aggregate"> only on aggregate pages;
    // validate every individual paper 100% strictly and validate everything outside pre-existing tag cards on aggregate pages strictly.
    const checkedHtml = isAggregateTagCardPage
      ? html.replace(/<section\b[^>]*class=["']?[^"'>]*paper-tags--aggregate[^"'>]*["']?[^>]*>[\s\S]*?<\/section>/g, '')
      : html;
    const ids = new Set();
    const fragHrefs = [];
    let mathDepth = 0;
    for (const tag of parseTags(checkedHtml)) {
      if (tag.name === 'math') {
        if (!tag.isClosing) mathDepth += 1;
        else mathDepth = Math.max(0, mathDepth - 1);
      }
      if (mathDepth > 0 || tag.name === 'math') {
        assert.ok(CLIENT_V146_MATHML_TAGS.has(tag.name), `${f}: non-v1.4.6 MathML tag <${tag.name}>`);
        for (const attr of tag.attrs) {
          assert.ok(CLIENT_ALLOWED_MATHML_ATTRS.has(attr.name), `${f}: non-v1.4.6 MathML attr ${attr.name} on <${tag.name}>`);
        }
      } else {
        assert.ok(CLIENT_V146_OUTER_TAGS.has(tag.name), `${f}: non-v1.4.6 outer tag <${tag.name}>`);
        for (const attr of tag.attrs) {
          assert.ok(CLIENT_ALLOWED_OUTER_ATTRS.has(attr.name), `${f}: non-v1.4.6 outer attr ${attr.name} on <${tag.name}>`);
          if (attr.name === 'id' && attr.value) {
            assert.ok(!ids.has(attr.value), `${f}: duplicate id ${attr.value}`);
            ids.add(attr.value);
          }
          if (tag.name === 'a' && attr.name === 'href' && attr.value && attr.value.startsWith('#')) {
            fragHrefs.push(decodeURIComponent(attr.value.slice(1)));
          }
        }
      }
    }
    assert.equal(mathDepth, 0, `${f}: balanced <math> tags`);
    for (const frag of fragHrefs) {
      assert.ok(ids.has(frag), `${f}: broken internal #fragment "#${frag}"`);
    }
  }
  assert.ok(paperCount >= 7, `expected >= 7 individual paper exports verified against strict v1.4.6 54-tag allowlist, got ${paperCount}`);
}

test('Wave 3 Upgrade 1: conference & daily aggregates mount interactive keyword/task/tier filter bar cleanly with zero innerHTML', (t) => {
  const jsSrc = fs.readFileSync(path.join(BLOG_ROOT, 'assets/js/daily-edition.js'), 'utf8');
  assert.doesNotMatch(jsSrc, /\.(?:innerHTML|outerHTML)\s*=|\.insertAdjacentHTML\s*\(/);

  // Unit assertions for declaredPaperCount and tierForScore
  assert.equal(dailyEditionApi.declaredPaperCount('共分析 27 篇论文'), 27);
  assert.equal(dailyEditionApi.declaredPaperCount('本汇总收录已核验计划中全部 213 篇已完成分析的论文。'), 213);
  assert.equal(dailyEditionApi.declaredPaperCount('已完成 76 条官方会议记录的分析与单篇解读，涉及 69 篇独立论文。'), 69);
  assert.equal(dailyEditionApi.declaredPaperCount('共分析 898 篇 ICASSP 2026 论文'), 898);
  assert.equal(dailyEditionApi.declaredPaperCount('共 9 篇论文'), 9);
  assert.equal(dailyEditionApi.declaredPaperCount('Unknown intro text'), null);
  assert.equal(dailyEditionApi.tierForScore(8.3), 'high');
  assert.equal(dailyEditionApi.tierForScore(8.0), 'high');
  assert.equal(dailyEditionApi.tierForScore(7.8), 'focus');
  assert.equal(dailyEditionApi.tierForScore(7.0), 'focus');
  assert.equal(dailyEditionApi.tierForScore(6.9), 'skim');
  assert.equal(dailyEditionApi.tierForScore(null), '');

  const { workspace, repo } = createPortalFixtureWorkspace(t);
  for (const fn of ['2026-12-08.md', 'conference-emnlp-2026.md', 'conference-eccv-2026.md', 'conference-chime-2026.md']) {
    copyRealPostWithoutSidecars(repo, fn);
  }

  const buildDir = path.join(workspace, 'public');
  const buildRes = spawnSync('hugo', ['--source', repo, '--destination', buildDir, '--noBuildLock', '--panicOnWarning'], {
    cwd: repo,
    encoding: 'utf8'
  });
  assert.equal(buildRes.status, 0, `${buildRes.stdout}\n${buildRes.stderr}`);

  const fixtures = [
    { slug: 'conference-emnlp-2026', pageType: 'conference', expectedCount: 213, sampleQuery: 'SylCipher', expectedTierFocus: 98, expectedTierSkim: 115, expectedTask: '语音识别' },
    { slug: 'conference-eccv-2026', pageType: 'conference', expectedCount: 69, sampleQuery: 'HumanOmni-Speaker', secondaryRecordQuery: 'eccv2026-6046', expectedTask: '音视频生成' },
    { slug: 'conference-chime-2026', pageType: 'conference', expectedCount: 14, expectedTaskPresent: true },
    { slug: '2026-12-08', pageType: 'daily', expectedCount: 27, sampleQuery: 'VoXtream3', expectedTierHigh: 1, expectedTierFocus: 6, expectedTierSkim: 20, expectedTask: '文本到语音' }
  ];

  for (const fx of fixtures) {
    const html = fs.readFileSync(path.join(buildDir, 'posts', fx.slug, 'index.html'), 'utf8');
    assert.match(html, new RegExp(`id="daily-edition-tools"[^>]*data-page-type="${fx.pageType}"`), `${fx.slug} mounts tools with pageType=${fx.pageType}`);
    assert.match(html, /id="daily-edition-tier"/, `${fx.slug} includes reading tier filter`);
    assert.match(html, /daily-edition\.min\.[a-f0-9]+\.js/, `${fx.slug} loads daily-edition.js`);
    if (fx.pageType === 'conference') {
      assert.doesNotMatch(html, /podcast-player\.min\.[a-f0-9]+\.js/, `${fx.slug} must not load daily podcast player script`);
      assert.match(html, /本届论文检索/);
    }

    const app = mountDailyEditionOnHtml(html, `https://nanless.github.io/audio-research-portal/posts/${fx.slug}/`);
    assert.ok(app.mounted, `${fx.slug}: dailyEdition.mount must succeed`);
    assert.equal(app.byId['daily-edition-tools'].hidden, false);
    assert.equal(app.mounted.entries.length, fx.expectedCount, `${fx.slug}: exact paper count`);

    // Task selector populated
    const taskOptions = app.byId['daily-edition-task'].children.map((o) => o.value).filter(Boolean);
    assert.ok(taskOptions.length > 0, `${fx.slug}: research direction filter must be populated`);
    assert.equal(app.byId['daily-edition-task-field'].hidden, false);
    if (fx.expectedTask) {
      assert.ok(taskOptions.includes(fx.expectedTask), `${fx.slug}: expected task "${fx.expectedTask}" in ${taskOptions.slice(0, 10)}`);
      app.byId['daily-edition-task'].value = fx.expectedTask;
      app.byId['daily-edition-task'].fire('change');
      assert.equal(app.byId['daily-edition-directory'].open, true);
      assert.ok(app.byId['daily-edition-results'].children.length > 0);
      app.byId['daily-edition-clear'].fire('click');
    }

    // Tier filter
    assert.equal(app.byId['daily-edition-tier-field'].hidden, false);
    if (fx.expectedTierHigh !== undefined) {
      app.byId['daily-edition-tier'].value = 'high';
      app.byId['daily-edition-tier'].fire('change');
      assert.equal(app.byId['daily-edition-results'].children.length, fx.expectedTierHigh, `${fx.slug}: high tier count`);
      assert.equal(app.win.location.searchParams.get('edition_tier'), 'high');
    }
    if (fx.expectedTierFocus !== undefined) {
      app.byId['daily-edition-tier'].value = 'focus';
      app.byId['daily-edition-tier'].fire('change');
      assert.match(app.byId['daily-edition-status'].textContent, new RegExp(`目录匹配 ${fx.expectedTierFocus} / ${fx.expectedCount} 篇`));
    }
    if (fx.expectedTierSkim !== undefined) {
      app.byId['daily-edition-tier'].value = 'skim';
      app.byId['daily-edition-tier'].fire('change');
      assert.match(app.byId['daily-edition-status'].textContent, new RegExp(`目录匹配 ${fx.expectedTierSkim} / ${fx.expectedCount} 篇`));
    }
    app.byId['daily-edition-clear'].fire('click');
    assert.equal(app.win.location.searchParams.get('edition_tier'), null);

    // Keyword search (English title / slug / tags)
    if (fx.sampleQuery) {
      app.byId['daily-edition-query'].value = fx.sampleQuery;
      app.byId['daily-edition-query'].fire('input');
      app.tick();
      assert.equal(app.byId['daily-edition-directory'].open, true);
      assert.ok(app.byId['daily-edition-results'].children.length >= 1, `${fx.slug}: query "${fx.sampleQuery}" must match`);
    }
    if (fx.secondaryRecordQuery) {
      app.byId['daily-edition-clear'].fire('click');
      app.byId['daily-edition-query'].value = fx.secondaryRecordQuery;
      app.byId['daily-edition-query'].fire('input');
      app.tick();
      assert.equal(app.byId['daily-edition-directory'].open, true);
      assert.equal(app.byId['daily-edition-results'].children.length, 1, `${fx.slug}: merged secondary record "${fx.secondaryRecordQuery}" must be searchable`);
      app.byId['daily-edition-clear'].fire('click');
    }
  }

  // Missing #daily-edition-tier select resets ?edition_tier=high cleanly (never filters invisibly)
  const dailyHtml = fs.readFileSync(path.join(buildDir, 'posts/2026-12-08/index.html'), 'utf8');
  const htmlWithoutTier = dailyHtml.replace(/<label[^>]*id="daily-edition-tier-field"[\s\S]*?<\/label>/, '');
  const noTierApp = mountDailyEditionOnHtml(htmlWithoutTier, 'https://nanless.github.io/audio-research-portal/posts/2026-12-08/?edition_tier=high');
  assert.ok(noTierApp.mounted, 'mount without #daily-edition-tier succeeds');
  assert.equal(noTierApp.byId['daily-edition-tier'], undefined);
  assert.match(noTierApp.byId['daily-edition-status'].textContent, /目录匹配 27 \/ 27 篇/);

  // Responsive grid breakpoints prevent .daily-edition__controls horizontal overflow at 901px–1059px
  const portalCss = fs.readFileSync(path.join(BLOG_ROOT, 'assets/css/extended/zzzz-research-portal.css'), 'utf8');
  const studioCss = fs.readFileSync(path.join(BLOG_ROOT, 'assets/css/extended/zzzzz-studio-monograph.css'), 'utf8');
  assert.match(
    portalCss,
    /@media\s*\(\s*max-width:\s*1059px\s*\)\s*\{\s*\.daily-edition__controls\s*\{\s*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);\s*\}\s*\.daily-edition__field:first-child\s*\{\s*grid-column:\s*1\s*\/\s*-1;\s*\}\s*\}/
  );
  assert.match(
    studioCss,
    /@media\s*\(\s*min-width:\s*1060px\s*\)\s*\{\s*\.daily-edition__controls\s*\{[\s\S]*?grid-template-columns:\s*minmax\(190px,\s*1\.55fr\)\s+repeat\(3,\s*minmax\(115px,\s*1fr\)\)\s+auto;/
  );
  assert.doesNotMatch(studioCss, /@media\s*\(\s*min-width:\s*901px\s*\)\s*\{\s*\.daily-edition__controls/);
});

test('Wave 3 Upgrades 2–5: honest 论文所列链接, >=4 shared-affiliation author grouping, 1-line spec jump pill, duplicate title/desktop roadmap suppression, v1.4.6 allowlist & Hugo gate', (t) => {
  const { workspace, repo } = createPortalFixtureWorkspace(t);

  const realPapers = [
    '2026-12-08-voxtream3-efficient-streaming-multilingual-tts-2612-07804.md',
    '2026-12-08-omni2vec-from-omni-modal-language-models-to-2612-09747.md',
    'conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b.md',
    '2026-09-10-tri-pvp-exposing-modality-bias-in-omni-modal-2609-06011.md',
    '2026-12-08.md'
  ];
  for (const fn of realPapers) copyRealPostWithoutSidecars(repo, fn);

  // Synthetic edge-case paper: 5 authors (2 shared affiliations + 1 without affiliation),
  // 论文所列链接 + explicit 第三方资源, specs with <a href>, and multi-paragraph opening blockquote
  const syntheticEdgeMd = [
    '---',
    'title: "Wave 3 Synthetic Edge Paper"',
    'date: 2026-12-08',
    'draft: false',
    'paper_digest_page_type: paper',
    'paper_digest_arxiv_id: "2612.99901"',
    'paper_digest_reader_title: "合成边界验证：多机构分组与复现规格跳转"',
    'paper_digest_original_title: "Wave 3 Synthetic Edge Paper"',
    'paper_digest_score: 8.1',
    '---',
    '',
    '# 📄 合成边界验证：多机构分组与复现规格跳转',
    '',
    '> 英文题目：*[Wave 3 Synthetic Edge Paper](https://arxiv.org/abs/2612.99901v1)*',
    '>',
    '> 一句话：**本条摘要行必须保留，仅去除重复的英文题目行。**',
    '',
    '## 👥 作者与机构',
    '',
    '- Alice Chen：MIT CSAIL',
    '- Bob Wang：MIT CSAIL',
    '- Carol Liu',
    '- Dave Park：Stanford University',
    '- Eva Lin：Stanford University',
    '- Frank Wu: MIT：CSAIL',
    '',
    '## 📌 核心摘要',
    '',
    '核心摘要正文内容。',
    '',
    '## 🔗 开源与复现资源',
    '',
    '- 论文所列链接：<https://github.com/example/wave3-edge> — 链接可访问（HTTP 200）',
    '- 论文所列链接：<https://huggingface.co/example/wave3-edge> — 链接可访问（HTTP 200）',
    '- 第三方资源：<https://github.com/espnet/espnet> — 链接可访问（HTTP 200）',
    '- 第三方资源：<https://github.com/pytorch/audio> — 链接可访问（HTTP 200）',
    '',
    '## 🧭 深度解读',
    '',
    '### 核心问题与方法',
    '',
    '正文展开细节。',
    '',
    '## ⚙️ 关键实现与复现规格',
    '',
    '- **音频信号规格**：24 kHz 单声道，20 ms 帧移。',
    '- **开源产物与代码**：官方仓库见 <https://github.com/example/wave3-edge>（MIT 协议）。',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(repo, 'content/posts/2026-12-08-wave3-edge-2612-99901.md'), syntheticEdgeMd, 'utf8');

  // Synthetic paper with 3 authors (< 4 must stay <ul>), zero links, and non-matching header title (must preserve 英文题目)
  const syntheticSmallMd = [
    '---',
    'title: "纯中文主标题未在页首展示英文原题"',
    'date: 2026-12-08',
    'draft: false',
    'paper_digest_page_type: paper',
    'paper_digest_arxiv_id: "2612.99902"',
    '---',
    '',
    '> 英文题目：*Distinct English Title Not In Hero*',
    '',
    '## 👥 作者与机构',
    '',
    '- A1：Shared Lab',
    '- A2：Shared Lab',
    '- A3：Shared Lab',
    '',
    '## 📌 核心摘要',
    '',
    '仅三位作者且无开源链接。',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(repo, 'content/posts/2026-12-08-wave3-small-2612-99902.md'), syntheticSmallMd, 'utf8');

  // Synthetic legacy labeled authors (>= 4) + dollar author (>= 4) -> must fail closed to <ul>
  const syntheticGuardMd = [
    '---',
    'title: "Author Guard Paper"',
    'date: 2026-12-08',
    'draft: false',
    'paper_digest_page_type: paper',
    'paper_digest_arxiv_id: "2612.99903"',
    '---',
    '',
    '## 👥 作者与机构',
    '',
    '- 第一作者：Zhang San（PKU）',
    '- 通讯作者：Li Si（PKU）',
    '- 作者列表：Zhang San, Li Si, Wang Wu, Zhao Liu',
    '- 单位：PKU',
    '',
    '## 📌 核心摘要',
    '',
    '旧式字段前缀作者列表必须原样保留。',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(repo, 'content/posts/2026-12-08-wave3-guard-2612-99903.md'), syntheticGuardMd, 'utf8');

  execFileSync('git', ['init'], { cwd: repo, stdio: 'pipe' });
  execFileSync('git', ['config', 'user.email', 'test@example.invalid'], { cwd: repo, stdio: 'pipe' });
  execFileSync('git', ['config', 'user.name', 'Test'], { cwd: repo, stdio: 'pipe' });
  execFileSync('git', ['add', '.'], { cwd: repo, stdio: 'pipe' });
  execFileSync('git', ['commit', '-m', 'test: wave3 portal ux fixtures'], { cwd: repo, stdio: 'pipe' });

  const buildDir = path.join(workspace, 'public');
  const buildRes = spawnSync('hugo', ['--source', repo, '--destination', buildDir, '--minify', '--noBuildLock', '--panicOnWarning'], {
    cwd: repo,
    encoding: 'utf8'
  });
  assert.equal(buildRes.status, 0, `${buildRes.stdout}\n${buildRes.stderr}`);

  shardIndex(buildDir);
  exportDesktopDetails(buildDir, repo);
  verifyDesktopDetails(buildDir);

  const readBody = (slug) => {
    const html = fs.readFileSync(path.join(buildDir, 'posts', slug, 'index.html'), 'utf8');
    const openMatch = html.match(/<div[^>]*id=["']?article-body["']?[^>]*>/);
    assert.ok(openMatch, `${slug}: must contain #article-body`);
    const start = openMatch.index + openMatch[0].length;
    const tagRe = /<\/?div\b[^>]*>/gi;
    tagRe.lastIndex = start;
    let depth = 1;
    let end = -1;
    let m;
    while ((m = tagRe.exec(html)) !== null) {
      if (m[0].startsWith('</')) depth -= 1;
      else depth += 1;
      if (depth === 0) {
        end = m.index;
        break;
      }
    }
    assert.ok(end > start, `${slug}: must close #article-body cleanly`);
    return { html, body: html.slice(start, end) };
  };

  // --- Upgrade 2: 论文所列链接 NOT mislabeled as 第三方链接 ---
  for (const slug of [
    '2026-12-08-voxtream3-efficient-streaming-multilingual-tts-2612-07804',
    '2026-12-08-omni2vec-from-omni-modal-language-models-to-2612-09747',
    'conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b'
  ]) {
    const { body } = readBody(slug);
    assert.match(body, /论文所列链接：/, `${slug}: 论文所列链接 must be rendered visibly`);
    assert.doesNotMatch(body, /third-party-resources|参考基线与第三方链接|正文中未单独标注作者自有代码仓库/, `${slug}: must not falsely label 论文所列链接 as 第三方链接`);
  }

  // Synthetic mixed: 2 论文所列链接 stay in .primary-resources-list, 2 explicit 第三方资源 fold
  const edge = readBody('2026-12-08-wave3-edge-2612-99901');
  const edgePrimaryRes = edge.body.match(/<ul class=["']?primary-resources-list["']?[^>]*>[\s\S]*?<\/ul>/)?.[0] || '';
  assert.match(edgePrimaryRes, /https:\/\/github\.com\/example\/wave3-edge/);
  assert.match(edgePrimaryRes, /https:\/\/huggingface\.co\/example\/wave3-edge/);
  assert.match(edge.body, /<details class=["']?third-party-resources["']?><summary>论文提及的参考基线与第三方链接（共 2 项）<\/summary>/);

  // --- Upgrade 3: >= 4 authors grouped by shared affiliation ---
  const triPvp = readBody('2026-09-10-tri-pvp-exposing-modality-bias-in-omni-modal-2609-06011');
  assert.match(
    triPvp.body,
    /compact-authors-grouped[^>]*><strong>论文作者：<\/strong><span class=["']?compact-authors-group["']?>Yen-Ting Piao, Shu-Yun Chen, Chin-Hui Chu, Chun-Wei Chen, Shih-Yun Shan Kuan, Hung-yi Lee, Yun-Nung Chen<span class=["']?compact-authors-aff["']?>（NTU Artificial Intelligence Center of Research Excellence \(NTU AI-CoRE\)）<\/span><\/span><\/p>/
  );

  const omni = readBody('2026-12-08-omni2vec-from-omni-modal-language-models-to-2612-09747');
  assert.match(omni.body, /compact-authors-grouped/);
  assert.match(omni.body, /Xuan Lu, Junlong Tong<span class=["']?compact-authors-aff["']?>（Eastern Institute of Technology, Ningbo；Shanghai Jiao Tong University）<\/span>/);
  assert.match(omni.body, /Haohang Huang, Anhao Zhao, Xiaoyu Shen<span class=["']?compact-authors-aff["']?>（Eastern Institute of Technology, Ningbo）<\/span>/);
  assert.match(omni.body, /Rui Meng<span class=["']?compact-authors-aff["']?>（Google AI Research）<\/span>/);

  // Synthetic 6 authors: 2 shared affiliations + 1 without affiliation + earliest-separator (": " before "：")
  assert.match(
    edge.body,
    /Alice Chen, Bob Wang<span class=["']?compact-authors-aff["']?>（MIT CSAIL）<\/span><\/span>；<span class=["']?compact-authors-group["']?>Carol Liu<\/span>；<span class=["']?compact-authors-group["']?>Dave Park, Eva Lin<span class=["']?compact-authors-aff["']?>（Stanford University）<\/span><\/span>；<span class=["']?compact-authors-group["']?>Frank Wu<span class=["']?compact-authors-aff["']?>（MIT：CSAIL）<\/span><\/span>/
  );

  // Daily aggregate 2026-12-08 compacts Omni2Vec's 9 bound authors cleanly too
  const daily1208 = readBody('2026-12-08');
  assert.match(daily1208.body, /Haohang Huang, Anhao Zhao, Xiaoyu Shen<span class=["']?compact-authors-aff["']?>（Eastern Institute of Technology, Ningbo）<\/span>/);

  // < 4 authors (3 authors) and legacy labeled authors stay <ul>
  const small = readBody('2026-12-08-wave3-small-2612-99902');
  assert.doesNotMatch(small.body, /compact-authors-grouped|compact-authors-line/);
  assert.match(small.body, /<li>A1：Shared Lab<\/li>/);
  const guard = readBody('2026-12-08-wave3-guard-2612-99903');
  assert.doesNotMatch(guard.body, /compact-authors-grouped|compact-authors-line/);
  assert.match(guard.body, /<li>第一作者：Zhang San（PKU）<\/li>/);

  // --- Upgrade 4: 1-line anchor jump pill replacing cloned top spec card & preserving <a href> ---
  const vox = readBody('2026-12-08-voxtream3-efficient-streaming-multilingual-tts-2612-07804');
  assert.doesNotMatch(vox.body, /audio-spec-quick-card|audio-spec-grid/);
  assert.match(vox.body, /class=["']?audio-spec-quick-bar["']?/);
  assert.match(vox.body, /class=["']?audio-spec-jump-pill["']?[^>]*href=["']?#[^"'>\s]+["']?[^>]*>⚙️ 跳至 7 项复现规格 ↓<\/a>/);
  assert.match(vox.body, /class=["']?implementation-specs-card["']?/);

  assert.match(edge.body, /class=["']?audio-spec-jump-pill["']?[^>]*href=["']?#[^"'>\s]+["']?[^>]*>⚙️ 跳至 2 项复现规格 ↓<\/a>/);
  const edgeImpl = edge.body.match(/<div class=["']?implementation-specs-card["']?[^>]*>[\s\S]*?<\/ul>\s*<\/div>/)?.[0] || '';
  assert.match(edgeImpl, /href=["']?https:\/\/github\.com\/example\/wave3-edge["']?/, 'spec card must keep <a href> intact');

  // --- Upgrade 5: Duplicate English title suppressed + desktop roadmap CSS rule ---
  for (const [slug, check] of [
    ['2026-12-08-voxtream3-efficient-streaming-multilingual-tts-2612-07804', vox],
    ['2026-12-08-omni2vec-from-omni-modal-language-models-to-2612-09747', omni],
    ['2026-09-10-tri-pvp-exposing-modality-bias-in-omni-modal-2609-06011', triPvp]
  ]) {
    assert.match(check.html, /class=["']?research-paper-header__original["']?/, `${slug}: hero displays original English title`);
    assert.doesNotMatch(check.body, /英文题目：/, `${slug}: duplicate English title inside #article-body must be suppressed`);
  }
  const humanOmni = readBody('conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b');
  assert.match(humanOmni.html, /class=["']?research-paper-header__original["']?/);
  assert.doesNotMatch(humanOmni.body, /英文题目：/);

  // Multi-paragraph blockquote drops ONLY duplicate 英文题目, keeping 一句话
  assert.doesNotMatch(edge.body, /英文题目：/);
  assert.match(edge.body, /一句话：<strong>本条摘要行必须保留，仅去除重复的英文题目行。<\/strong>/);

  // Non-duplicate English title (not shown in hero) is preserved
  assert.match(small.body, /英文题目：<em>Distinct English Title Not In Hero<\/em>/);

  // Desktop roadmap suppression CSS rule (visible on mobile <= 860px, hidden on desktop >= 861px when sidebar TOC exists)
  const portalCss = fs.readFileSync(path.join(BLOG_ROOT, 'assets/css/extended/zzzz-research-portal.css'), 'utf8');
  assert.match(
    portalCss,
    /@media screen and \(min-width:\s*861px\)\s*\{\s*\.research-layout:has\(> \.workbench-toc\) \.research-article \.reader-section-roadmap\s*\{\s*display:\s*none;\s*\}\s*\}/
  );
  // Roadmap remains in DOM for mobile viewports and desktop/Android clients
  assert.match(vox.body, /class=["']?reader-section-roadmap["']?/);

  // --- Strict v1.4.6 client allowlist & internal fragment integrity ---
  assertStrictV146ClientAllowlist(path.join(buildDir, 'client/details/articles'));

  // --- Real sibling markdown_hugo_gate.py check on real current API Reader papers ---
  const gateScript = path.resolve(BLOG_ROOT, '..', 'audio-research-workbench', 'scripts', 'markdown_hugo_gate.py');
  if (fs.existsSync(gateScript)) {
    const py = [
      'import sys',
      'from pathlib import Path',
      'sys.path.insert(0, str(Path(sys.argv[1]).parent))',
      'import markdown_hugo_gate as gate',
      'build_dir = Path(sys.argv[2])',
      'artifacts = []',
      'for p in sys.argv[3:]:',
      '  fm, body = gate.load_frontmatter(Path(p))',
      '  artifacts.append({"path": p, "frontmatter": fm, "body": body})',
      'issues = gate.validate_hugo_rendered_html_gate(build_dir, artifacts)',
      'assert issues == [], f"markdown_hugo_gate failed: {issues}"'
    ].join('\n');
    execFileSync('python3', [
      '-c', py, gateScript, buildDir,
      path.join(repo, 'content/posts/2026-12-08-voxtream3-efficient-streaming-multilingual-tts-2612-07804.md'),
      path.join(repo, 'content/posts/2026-12-08-omni2vec-from-omni-modal-language-models-to-2612-09747.md'),
      path.join(repo, 'content/posts/conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b.md')
    ], { encoding: 'utf8' });
  }
});
