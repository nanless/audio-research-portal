'use strict';

const assert = require('node:assert/strict');
const { mkdtempSync, mkdirSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const test = require('node:test');
const {
  extractHead, verifyRss, verifySearchIndex, verifyPaperToolCoverage
} = require('../scripts/verify-build');

test('extractHead isolates head content', () => {
  const head = extractHead('<html lang="zh-CN"><head><title>测试</title></head><body><button>按钮</button></body></html>');
  assert.equal(head, '<title>测试</title>');
});

test('verifyRss accepts a sorted daily-only summary feed', () => {
  const xml = `<?xml version="1.0"?><rss><channel>
    <item><link>https://nanless.github.io/audio-research-portal/posts/2026-09-04/</link><pubDate>Fri, 04 Sep 2026 00:00:00 +0800</pubDate><description>摘要</description></item>
    <item><link>https://nanless.github.io/audio-research-portal/posts/2026-09-03/</link><pubDate>Thu, 03 Sep 2026 00:00:00 +0800</pubDate><description>摘要</description></item>
  </channel></rss>`;
  assert.deepEqual(verifyRss(xml, Buffer.byteLength(xml)), { itemCount: 2, bytes: Buffer.byteLength(xml) });
});

test('verifyRss rejects paper pages and embedded full content', () => {
  const xml = '<rss><channel><item><link>https://nanless.github.io/audio-research-portal/posts/a-paper/</link><pubDate>Fri, 04 Sep 2026 00:00:00 +0800</pubDate><description>x</description><content:encoded>full</content:encoded></item></channel></rss>';
  assert.throws(() => verifyRss(xml, Buffer.byteLength(xml)), /content:encoded/);
});

test('verifySearchIndex accepts structured same-site records', () => {
  const json = JSON.stringify([{
    title: 'Paper', titleZh: '论文', originalTitle: 'Paper',
    permalink: 'https://nanless.github.io/audio-research-portal/posts/paper/',
    summary: '纯文本摘要', date: '2026-09-04', pageType: 'paper', task: '语音识别',
    score: '8.0', arxivId: '2609.00001', tags: ['语音识别'], categories: ['论文速递']
  }]);
  assert.equal(verifySearchIndex(json, Buffer.byteLength(json)).itemCount, 1);
});

test('verifySearchIndex rejects off-site permalinks and HTML summaries', () => {
  const offsite = JSON.stringify([{ title: 'x', titleZh: 'x', summary: 'x', tags: [], pageType: 'paper', permalink: 'https://evil.example/x' }]);
  assert.throws(() => verifySearchIndex(offsite, Buffer.byteLength(offsite)), /URL 越界/);
  const html = JSON.stringify([{ title: 'x', titleZh: 'x', summary: '<script>x</script>', tags: [], pageType: 'paper', permalink: '/audio-research-portal/posts/x/' }]);
  assert.throws(() => verifySearchIndex(html, Buffer.byteLength(html)), /含 HTML/);
});

test('verifyPaperToolCoverage requires browser-only PDF/citation tools and safe text-only fallback', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'paper-tool-coverage-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const rich = join(root, 'rich', 'index.html');
  const fallback = join(root, 'fallback', 'index.html');
  mkdirSync(join(root, 'rich'), { recursive: true });
  mkdirSync(join(root, 'fallback'), { recursive: true });
  const selection = 'paper-tools__advanced paper-tool--pack paper-tools__copy-fallback <noscript>手动复制引用</noscript>';
  const source = value => '<script type="application/json" class="paper-tools__citation-record">' + JSON.stringify({ contract: 'paper-citation-source-v1', pageType: 'paper', ...value }) + '</script>';
  const arxivSource = source({ identityStatus: 'verified', verified: true, sourceKind: 'arxiv', arxivId: '2609.01234', url: 'https://arxiv.org/abs/2609.01234', pdfUrl: 'https://arxiv.org/pdf/2609.01234.pdf' });
  const unknownSource = source({ identityStatus: 'unknown', url: '', pdfUrl: '' });
  const localTools = arxivSource + 'paper-tool--reference-copy <a href="https://arxiv.org/abs/2609.01234">原文</a><a href="https://arxiv.org/pdf/2609.01234.pdf">PDF</a><button data-citation-format="bib">BibTeX</button><a href="/data/papers/citation.ris" download>RIS</a>';
  writeFileSync(rich, `<article class="research-workbench--paper"><section class="paper-tools">${selection} ${localTools}</section></article>`);
  writeFileSync(fallback, `<article class="research-workbench--paper"><section class="paper-tools paper-tools--selection-only">${selection} ${unknownSource}</section><a href="https://arxiv.org/pdf/2609.09999.pdf">正文引用的其他论文</a></article>`);
  assert.deepEqual(verifyPaperToolCoverage([rich, fallback]), {
    paperPages: 2, sidecarPages: 0, sourceTools: 2, richArxivTools: 1, richConferenceTools: 0, selectionOnlyFallbacks: 1
  });
  writeFileSync(rich, `<article class="research-workbench--paper"><section class="paper-tools">${selection} ${localTools}<a href="http://127.0.0.1:43128/ui">旧入口</a></section></article>`);
  assert.throws(() => verifyPaperToolCoverage([rich]), /已取消的本机助手/);
  writeFileSync(rich, `<article class="research-workbench--paper"><section class="paper-tools">${selection} ${localTools.replace('href="https://arxiv.org/pdf/2609.01234.pdf"', '')}</section></article>`);
  assert.throws(() => verifyPaperToolCoverage([rich]), /缺少对应官方来源\/PDF\/引用/);
  writeFileSync(rich, `<article class="research-workbench--paper"><section class="paper-tools">${selection} ${localTools.replace('data-citation-format="bib"', '')}</section></article>`);
  assert.throws(() => verifyPaperToolCoverage([rich]), /缺少 bib 引用下载/);
  writeFileSync(rich, `<article class="research-workbench--paper"><section class="paper-tools">${selection} ${localTools}</section></article>`);
  writeFileSync(fallback, '<article class="research-workbench--paper">missing</article>');
  assert.throws(() => verifyPaperToolCoverage([rich, fallback]), /缺少原文与引用工具/);
});

test('reading coverage rejects obsolete actions, outside-region controls and unknown reference copying', t => {
  const root = mkdtempSync(join(tmpdir(), 'reading-coverage-boundaries-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = join(root, 'index.html');
  const markers = 'paper-tools__advanced paper-tool--pack paper-tools__copy-fallback <noscript>下载导读</noscript>';
  const record = '<script class="paper-tools__citation-record">' + JSON.stringify({
    contract: 'paper-citation-source-v1', pageType: 'paper', identityStatus: 'unknown', url: '', pdfUrl: ''
  }) + '</script>';
  const render = (inside, outside = '') => writeFileSync(file, '<article class="research-workbench--paper"><section class="paper-tools paper-tools--selection-only">' + inside + '</section>' + outside + '</article>');
  render(markers + record);
  assert.equal(verifyPaperToolCoverage([file]).selectionOnlyFallbacks, 1);
  for (const obsolete of ['复制 AI 提问', '保存到 Zotero', 'zotero.org/download/connectors', 'paper-tool--selection-copy']) {
    render(markers + record + obsolete);
    assert.throws(() => verifyPaperToolCoverage([file]), /已移除的 AI\/Zotero/);
  }
  render(record, markers);
  assert.throws(() => verifyPaperToolCoverage([file]), /缺少原文与引用工具/);
  render(markers + record + 'paper-tool--reference-copy');
  assert.throws(() => verifyPaperToolCoverage([file]), /身份待核页不得/);
});

test('empty unknown pages explain the missing guide instead of offering an empty download', t => {
  const root = mkdtempSync(join(tmpdir(), 'empty-guide-coverage-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = join(root, 'index.html');
  const source = '<script class="paper-tools__citation-record">' + JSON.stringify({
    contract: 'paper-citation-source-v1', pageType: 'paper', identityStatus: 'unknown', url: '', pdfUrl: ''
  }) + '</script>';
  const render = extra => writeFileSync(file, '<article class="research-workbench--paper"><section class="paper-tools paper-tools--selection-only" data-paper-has-guide="false">'
    + source + 'paper-tools__copy-fallback <noscript>本页暂无导读正文。</noscript>' + extra + '</section></article>');
  render('');
  assert.equal(verifyPaperToolCoverage([file]).selectionOnlyFallbacks, 1);
  render('<button class="paper-tool--pack">下载导读</button>');
  assert.throws(() => verifyPaperToolCoverage([file]), /不得提供导读下载/);
});

test('conference coverage uses its official source and ignores other arXiv links in the body', t => {
  const root = mkdtempSync(join(tmpdir(), 'conference-tool-coverage-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = join(root, 'index.html');
  const record = { contract: 'paper-citation-source-v1', pageType: 'paper', identityStatus: 'verified', verified: true,
    sourceKind: 'conference', paperId: 'conference:iclr:2026:paper:example', url: 'https://openreview.net/forum?id=example', pdfUrl: 'https://openreview.net/pdf?id=example' };
  const tools = '<section class="paper-tools">paper-tools__advanced paper-tool--pack paper-tools__copy-fallback <noscript>手动复制</noscript>'
    + '<script class="paper-tools__citation-record">' + JSON.stringify(record) + '</script>'
    + '<a href="' + record.url + '">原文</a><a href="' + record.pdfUrl + '">PDF</a>'
    + '<button data-citation-format="bib">BibTeX</button><button data-citation-format="ris">RIS</button>'
    + 'paper-tool--reference-copy</section>';
  writeFileSync(file, '<article class="research-workbench--paper">' + tools + '<a href="https://arxiv.org/pdf/2609.09999.pdf">其他论文</a></article>');
  assert.equal(verifyPaperToolCoverage([file]).richConferenceTools, 1);
  writeFileSync(file, '<article class="research-workbench--paper">' + tools.replace('data-citation-format="ris"', '') + '<button data-citation-format="ris">正文按钮</button></article>');
  assert.throws(() => verifyPaperToolCoverage([file]), /缺少 ris/);
});

test('arXiv coverage preserves exact official PDF URLs and requires a sealed version disclosure for mismatched versions', t => {
  const root = mkdtempSync(join(tmpdir(), 'arxiv-version-coverage-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = join(root, 'index.html');
  const record = { contract: 'paper-citation-source-v1', pageType: 'paper', identityStatus: 'verified', verified: true,
    sourceKind: 'arxiv', arxivId: '2605.12987v1', url: 'https://arxiv.org/abs/2605.12987v1', pdfUrl: 'https://arxiv.org/pdf/2605.12987v1' };
  const render = value => writeFileSync(file, '<article class="research-workbench--paper"><section class="paper-tools">'
    + 'paper-tools__advanced paper-tool--pack paper-tools__copy-fallback <noscript>手动复制</noscript>'
    + '<script class="paper-tools__citation-record">' + JSON.stringify(value) + '</script>'
    + '<a href="' + value.url + '">原文</a><a href="' + value.pdfUrl + '">PDF</a>'
    + '<button data-citation-format="bib">BibTeX</button><button data-citation-format="ris">RIS</button>'
    + 'paper-tool--reference-copy</section></article>');
  for (const suffix of ['', '.pdf']) {
    render({ ...record, pdfUrl: record.pdfUrl + suffix });
    assert.equal(verifyPaperToolCoverage([file]).richArxivTools, 1);
  }
  const disclosed = { ...record, pdfUrl: 'https://arxiv.org/pdf/2605.12987',
    sourceVersionWarning: '封存文本为 v1，实际 PDF 地址未指定版本。',
    pdfVersionBinding: { contract: 'sealed-arxiv-pdf-version-binding-v1', status: 'versioned-text-unversioned-pdf-url',
      paperId: 'arxiv:2605.12987', sourceId: record.arxivId, pdfRequestedUrl: 'https://arxiv.org/pdf/2605.12987',
      pdfVersion: 'unspecified', pdfVersionAuthenticated: false, pdfSha256: 'a'.repeat(64), sourceManifestSha256: 'b'.repeat(64) } };
  render(disclosed);
  assert.equal(verifyPaperToolCoverage([file]).richArxivTools, 1);
  for (const value of [
    { ...disclosed, pdfVersionBinding: undefined },
    { ...disclosed, sourceVersionWarning: '' },
    { ...disclosed, pdfVersionBinding: { ...disclosed.pdfVersionBinding, pdfVersionAuthenticated: true } },
    { ...disclosed, pdfVersionBinding: { ...disclosed.pdfVersionBinding, pdfSha256: '' } },
    { ...disclosed, pdfUrl: 'https://arxiv.org/pdf/2605.99999' },
    { ...disclosed, url: 'https://arxiv.org/abs/2605.99999v1' }
  ]) {
    render(value);
    assert.throws(() => verifyPaperToolCoverage([file]), /arXiv 工具身份不一致/);
  }
});

test('coverage rejects retired reading UI and scripts even outside the source toolbar', t => {
  const root = mkdtempSync(join(tmpdir(), 'retired-reading-ui-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = join(root, 'index.html');
  const source = JSON.stringify({ contract: 'paper-citation-source-v1', pageType: 'paper', identityStatus: 'unknown', url: '', pdfUrl: '' });
  const safe = '<article class="research-workbench--paper"><section class="paper-tools paper-tools--selection-only">paper-tools__advanced paper-tool--pack paper-tools__copy-fallback <noscript>下载导读</noscript><script class="paper-tools__citation-record">' + source + '</script></section>';
  for (const obsolete of ['<button data-reading-bookmark>收藏</button>', '<div id="reading-resume"></div>', '<script src="reading-controls.abc123.js"></script>', '<script src="reading-store.abc123.js"></script>']) {
    writeFileSync(file, safe + obsolete + '</article>');
    assert.throws(() => verifyPaperToolCoverage([file]), /浏览器阅读资料/);
  }
});

test('附件按导读地址核对，拒绝等量串页、坏声明和错版', t => {
  const {verifySidecarBindings} = require('../scripts/verify-build');
  const {legacySidecarBytes} = require('../assets/js/public-legacy-projection');
  const {loadPostFrontMatterMap} = require('../scripts/export-desktop-details');
  const fs = require('node:fs');
  const repo = fs.realpathSync(join(__dirname,'..'));
  const root = fs.realpathSync(mkdtempSync(join(tmpdir(), 'bound-sidecar-')));
  t.after(() => rmSync(root,{recursive:true,force:true}));
  const sample = [...loadPostFrontMatterMap(repo)].filter(([,fm]) => fm.arxivBase && fm.clientDeclaration && fm.arxivVersionedId && fm.declaredFiles['citation.json'].url.startsWith('/audio-research-portal/')).slice(0,2);
  assert.equal(sample.length,2);
  const sources = new Map(sample), rendered = new Map(), index = [];
  for (const [key,fm] of sample) {
    const citation = {paperKey:'arxiv:'+fm.arxivBase,arxivId:fm.arxivVersionedId};
    const files = fm.declaredFiles;
    rendered.set(key,{citation,files});
    index.push({permalink:'/audio-research-portal/'+key,citation,clientSidecars:files});
    for (const [name,ref] of Object.entries(files)) {
      const rel = ref.url.replace('/audio-research-portal/','');
      const bytes = fs.readFileSync(join(repo,'static',rel));
      mkdirSync(require('node:path').dirname(join(root,rel)),{recursive:true});
      writeFileSync(join(root,rel),bytes);
      const file = join(root,rel.replace('client/','data/'));
      mkdirSync(require('node:path').dirname(file),{recursive:true});
      writeFileSync(file,name.endsWith('json') ? legacySidecarBytes(bytes,name==='citation.json'?'citation':'context') : bytes);
    }
  }
  const verify = () => verifySidecarBindings(sources,rendered,index,root,repo);
  verify();
  const [a,b] = index;
  a.clientSidecars = b.clientSidecars;
  assert.throws(verify,/附件声明/);
  a.clientSidecars = sample[0][1].declaredFiles;
  a.citation.arxivId += 'v2';
  assert.throws(verify,/论文版本/);
  a.citation.arxivId = sample[0][1].arxivVersionedId;
  const file = join(root,a.clientSidecars['citation.bib'].url.replace('/audio-research-portal/client/','data/'));
  const canonical = file.replace('/data/papers/','/client/papers/');
  const saved = fs.readFileSync(canonical);
  writeFileSync(canonical,'corrupt');
  assert.throws(verify,/当前附件/);
  writeFileSync(canonical,saved);
  const corrupt = fs.readFileSync(file); corrupt[0] ^= 1; writeFileSync(file,corrupt);
  assert.throws(verify,/兼容附件/);
  fs.unlinkSync(file);
  assert.throws(verify,/ENOENT/);
});

test('本地图片绑定映射、尺寸与实际字节，无法解析的图不填比例', t => {
  const root = mkdtempSync(join(tmpdir(),'figure-size-'));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  const url = '/images/papers/2611.12345/figure-1-0000000000000000.svg';
  mkdirSync(join(root,'static/images/papers/2611.12345'),{recursive:true});
  mkdirSync(join(root,'data'));
  writeFileSync(join(root,'data/arxiv_image_map.json'),JSON.stringify({'https://arxiv.org/source.svg':url}));
  const file = join(root,'static',url);
  writeFileSync(file,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 35 20"></svg>');
  const read = ()=>require('../scripts/select-edition-feature').figureSizes(root);
  const {figures} = read();
  const verify = w=>require('../scripts/verify-build').verifyFigureSizes('<img src="'+url+'" width='+w+' height=20>',figures,join(root,'static'),new Set());
  verify(35);
  assert.throws(()=>verify(3),/尺寸/);
  writeFileSync(file,'bad');
  assert.throws(()=>verify(35),/摘要/);
  assert.equal(read().skipped.unknown,1);
});

test('完整标题只对 HTML 解码一次，索引中的字面实体保持原样',t=>{
  const {verifyTitles}=require('../scripts/verify-build');
  const dir=mkdtempSync(join(tmpdir(),'portal-titles-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  mkdirSync(join(dir,'posts/demo'),{recursive:true});
  const row={title:'Children&#39;s & Audio',pageType:'paper',permalink:'/audio-research-portal/posts/demo/'};
  writeFileSync(join(dir,'posts/demo/index.html'),'<title>Children&amp;#39;s &amp; Audio | 门户</title>');
  verifyTitles(dir,[row],'门户');
  assert.throws(()=>verifyTitles(dir,[{...row,title:"Children's & Audio"}],'门户'),/完整标题/);
});

test('专题按同一导读过滤，缺成员或把两个身份计作一篇都会阻断',()=>{
  const {verifyHubCounts}=require('../scripts/verify-build');
  const graph=require('../assets/js/tag-core').createRegistry(require('../data/tag-catalog-snapshot.json'),require('../data/tag-catalog-versions.json'));
  const records=['one','two'].map(slug=>({pageType:'paper',title:'重复标题',permalink:'/audio-research-portal/posts/'+slug+'/'}));
  const hub={slug:'test',totalPapers:2,members:records.map(r=>[r.permalink,['test']]),topMethods:[{id:'test',count:2}],topBenchmarksAndSettings:[]};
  const verify=()=>verifyHubCounts({hubs:{test:hub}},records,graph);
  verify();
  hub.topMethods[0].count=1;
  assert.throws(verify,/专题与论文库计数不符/);
  hub.topMethods[0].count=2;
  records.pop();
  assert.throws(verify,/专题与论文库计数不符/);
});
