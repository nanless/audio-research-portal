'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { CONTRACT: INDEX_CONTRACT, MAX_SHARD_BYTES, SHARD_URL_PATTERN } = require('./shard-search-index');
const {
  MANIFEST_CONTRACT: DESKTOP_MANIFEST_CONTRACT,
  SNAPSHOT_CONTRACT: DESKTOP_SNAPSHOT_CONTRACT,
  DETAIL_CONTRACT: DESKTOP_DETAIL_CONTRACT,
  MAX_MANIFEST_BYTES: MAX_DESKTOP_MANIFEST_BYTES,
  MAX_SNAPSHOT_BYTES: MAX_DESKTOP_SNAPSHOT_BYTES,
  MAX_SHARD_BYTES: MAX_DESKTOP_SHARD_BYTES,
  MAX_SHARDS: MAX_DESKTOP_SHARDS,
  MAX_TOTAL_CATALOG_BYTES: MAX_DESKTOP_TOTAL_CATALOG_BYTES,
  MAX_DETAIL_BYTES: MAX_DESKTOP_DETAIL_BYTES,
  MAX_ARTICLE_BYTES: MAX_DESKTOP_ARTICLE_BYTES,
  MAX_ASSET_BYTES: MAX_DESKTOP_ASSET_BYTES,
  MAX_ARTICLE_RESOURCES: MAX_DESKTOP_ARTICLE_RESOURCES,
  MAX_BUNDLED_ARTICLE_ASSETS_BYTES: MAX_DESKTOP_BUNDLED_ASSETS_BYTES,
  SNAPSHOT_URL_PATTERN,
  CATALOG_SHARD_URL_PATTERN,
  TOMBSTONE_SHARD_URL_PATTERN,
  DETAIL_URL_PATTERN,
  ARTICLE_URL_PATTERN,
  APPEARANCE_ID_PATTERN,
  SAFE_RELATIVE_URL_PATTERN,
  ISO_TIMESTAMP_WITH_TZ_PATTERN,
  COMMIT_OID_PATTERN,
  SHA256_PATTERN,
  assertSafeArticleHtml
} = require('./export-desktop-details');
const indexProtocols = require('../assets/js/protocol-registry');
const tagCore = require('../assets/js/tag-core');
const { verifyPageNavigation } = require('./verify-page-navigation');
const { verifyEditionFeature } = require('./verify-edition-feature');
const { PUBLIC_CONTRACT: RELATED_GRAPH_CONTRACT } = require('./build-related-graph');
const { HUB_SLUGS } = require('./build-sota-hubs');
const { isStrictClientHttpsUrl } = require('./lib/research-corpus');
const {
  CONTRACT: RESOURCE_BADGES_CONTRACT,
  SCHEMA_FINGERPRINT: RESOURCE_BADGES_FINGERPRINT,
  MAX_INDEX_BYTES: MAX_RESOURCE_BADGES_BYTES,
  ALLOWED_ROOT_KEYS: RESOURCE_BADGES_ROOT_KEYS,
  ALLOWED_ENTRY_KEYS: RESOURCE_BADGES_ENTRY_KEYS
} = require('./export-resource-badges');

const SITE_ORIGIN = 'https://nanless.github.io';
const SITE_PREFIX = '/audio-research-portal/';
const MAX_RSS_BYTES = 256 * 1024;
const MAX_INDEX_BYTES = 8 * 1024 * 1024;
const MATH_FALLBACK_ZERO_SINCE = '2026-11-26';
const MAX_LEGACY_MATH_FALLBACKS = 212;
const MATH_FALLBACK_TAG_RE = /<code\b[^>]*\bclass=(?:"[^"]*\bmath-fallback\b[^"]*"|'[^']*\bmath-fallback\b[^']*'|math-fallback\b)[^>]*>/gi;

function invariant(condition, message) {
  if (!condition) throw new Error(message);
}

function readRequired(file) {
  invariant(fs.existsSync(file), `缺少构建产物：${file}`);
  return fs.readFileSync(file, 'utf8');
}

function extractHead(html) {
  const match = html.match(/<head(?:\s[^>]*)?>([\s\S]*?)<\/head>/i);
  invariant(match, '首页缺少合法的 <head>');
  return match[1];
}

function attributeValue(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return match ? (match[1] ?? match[2] ?? match[3] ?? '') : '';
}

function verifyHead(html, buildDir) {
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] || '';
  const htmlLanguage = attributeValue(htmlTag, 'lang');
  invariant(htmlLanguage.toLowerCase() === 'zh-cn', '首页 html lang 必须为 zh-CN');
  const head = extractHead(html);
  invariant(/Hugo 0\.160\.1/.test(head), '构建产物必须由固定 Hugo 0.160.1 生成');
  invariant(!/<(?:div|button|main|section|article|footer)(?:\s|>)/i.test(head), 'head 中出现 body-only 节点');
  invariant(!/rel=["']manifest["']/i.test(head), '不得继续引用无效 manifest');
  invariant(!/serviceWorker|sw\.js/i.test(head), '不得继续注册无效 service worker');
  invariant(!/gc\.zgo\.at/i.test(head), '未配置 GoatCounter 时不得加载统计脚本');
  invariant(!/MathJax|medium-zoom|cdn\.jsdelivr\.net/i.test(head), '构建产物不得加载外部 MathJax、medium-zoom 或 cdn.jsdelivr.net');
  invariant(/\/js\/site\.min\.[a-f0-9]+\.js/i.test(html), '缺少带指纹的 site.js');

  const iconLinks = (head.match(/<link\b[^>]*>/gi) || []).filter((tag) => attributeValue(tag, 'rel').includes('icon'));
  invariant(iconLinks.length >= 3, '图标引用数量异常');
  for (const tag of iconLinks) {
    const url = new URL(attributeValue(tag, 'href'), `${SITE_ORIGIN}${SITE_PREFIX}`);
    invariant(url.origin === SITE_ORIGIN, `图标不得跨域：${url.href}`);
    invariant(url.pathname.startsWith(SITE_PREFIX), `图标超出站点路径：${url.pathname}`);
    const relative = decodeURIComponent(url.pathname.slice(SITE_PREFIX.length));
    invariant(relative && !relative.includes('..'), `非法图标路径：${url.pathname}`);
    invariant(fs.existsSync(path.join(buildDir, relative)), `图标引用不存在：${relative}`);
  }
  return { iconCount: iconLinks.length, htmlLanguage };
}

function itemValue(item, tag) {
  const match = item.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  if (!match) return '';
  return match[1]
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

function verifyRss(xml, byteLength) {
  invariant(byteLength <= MAX_RSS_BYTES, `RSS 超过 ${MAX_RSS_BYTES} 字节：${byteLength}`);
  invariant(!/<content:encoded>/i.test(xml), 'RSS 不得嵌入全文 content:encoded');
  const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi), (match) => match[1]);
  invariant(items.length > 0 && items.length <= 50, `RSS item 数量必须为 1–50，实际 ${items.length}`);
  const dates = [];
  for (const item of items) {
    const link = itemValue(item, 'link');
    invariant(/\/posts\/\d{4}-\d{2}-\d{2}\/$/.test(link), `RSS 混入非每日 index：${link}`);
    const pubDate = itemValue(item, 'pubDate');
    invariant(/[+-]0800$/.test(pubDate), `RSS 日期必须使用 Asia/Shanghai：${pubDate}`);
    const parsed = Date.parse(pubDate);
    invariant(Number.isFinite(parsed), `RSS pubDate 无法解析：${pubDate}`);
    dates.push(parsed);
    invariant(itemValue(item, 'description').length <= 520, 'RSS 摘要超过长度预算');
  }
  for (let index = 1; index < dates.length; index += 1) {
    invariant(dates[index - 1] >= dates[index], 'RSS 未按日期倒序排列');
  }
  return { itemCount: items.length, bytes: byteLength };
}

const CURATED_FEED_FILES = Object.freeze([
  'high-score.xml',
  'topic-asr.xml',
  'topic-tts.xml',
  'topic-enhancement.xml',
  'topic-music.xml',
  'topic-audio-llm.xml'
]);

function verifyCuratedFeeds(buildDir, options = {}) {
  const root = path.resolve(buildDir);
  const feedsDir = path.join(root, 'feeds');
  invariant(fs.existsSync(feedsDir) && fs.statSync(feedsDir).isDirectory(), `缺少专题 RSS 目录：${feedsDir}`);
  const allowEmpty = options.allowEmpty === true;
  const stats = {};
  for (const name of CURATED_FEED_FILES) {
    const file = path.join(feedsDir, name);
    const xml = readRequired(file);
    const byteLength = fs.statSync(file).size;
    invariant(byteLength <= MAX_RSS_BYTES, `专题 RSS ${name} 超过 ${MAX_RSS_BYTES} 字节：${byteLength}`);
    invariant(/<rss\b[^>]*version="2\.0"/i.test(xml) && /<channel>/i.test(xml), `专题 RSS ${name} 缺少有效 RSS 2.0 结构`);
    invariant(!/<content:encoded>/i.test(xml), `专题 RSS ${name} 不得嵌入全文 content:encoded`);
    const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi), (match) => match[1]);
    invariant(items.length <= 50, `专题 RSS ${name} item 数量超过 50：${items.length}`);
    if (!allowEmpty) {
      invariant(items.length > 0, `专题 RSS ${name} 不能为空`);
    }
    const dates = [];
    for (const item of items) {
      const link = itemValue(item, 'link');
      invariant(/\/posts\/[^/]+\/$/.test(link) && !/\/posts\/\d{4}-\d{2}-\d{2}\/$/.test(link),
        `专题 RSS ${name} 仅允许单篇论文页链接：${link}`);
      const pubDate = itemValue(item, 'pubDate');
      invariant(/[+-]0800$/.test(pubDate), `专题 RSS ${name} 日期必须使用 Asia/Shanghai：${pubDate}`);
      const parsed = Date.parse(pubDate);
      invariant(Number.isFinite(parsed), `专题 RSS ${name} pubDate 无法解析：${pubDate}`);
      dates.push(parsed);
      const desc = itemValue(item, 'description');
      invariant(desc.length <= 520, `专题 RSS ${name} 摘要超过长度预算`);
      invariant(!/<(?:p|h[1-6]|script|img|a|math|span)\b/i.test(desc), `专题 RSS ${name} 摘要不得含 HTML`);
    }
    for (let index = 1; index < dates.length; index += 1) {
      invariant(dates[index - 1] >= dates[index], `专题 RSS ${name} 未按日期倒序排列`);
    }
    stats[name] = { itemCount: items.length, bytes: byteLength };
  }
  return stats;
}

function verifySearchIndex(jsonText, byteLength) {
  invariant(byteLength <= MAX_INDEX_BYTES, `搜索索引超过 ${MAX_INDEX_BYTES} 字节：${byteLength}`);
  const items = JSON.parse(jsonText);
  invariant(Array.isArray(items) && items.length > 0, '搜索索引必须是非空数组');
  const allowedTypes = new Set(['paper', 'daily', 'conference', 'page']);
  for (const [index, item] of items.entries()) {
    invariant(typeof item.title === 'string' && item.title, `索引 ${index} 缺少 title`);
    invariant(typeof item.titleZh === 'string' && item.titleZh, `索引 ${index} 缺少 titleZh`);
    invariant(typeof item.summary === 'string' && item.summary.length <= 340, `索引 ${index} summary 非法`);
    invariant(!/<(?:p|h[1-6]|script|img|a)\b/i.test(item.summary), `索引 ${index} summary 含 HTML`);
    invariant(Array.isArray(item.tags), `索引 ${index} tags 必须为数组`);
    invariant(allowedTypes.has(item.pageType), `索引 ${index} pageType 非法：${item.pageType}`);
    const url = new URL(item.permalink, `${SITE_ORIGIN}${SITE_PREFIX}`);
    invariant(url.origin === SITE_ORIGIN && url.pathname.startsWith(SITE_PREFIX), `索引 ${index} URL 越界：${item.permalink}`);
  }
  return { itemCount: items.length, bytes: byteLength };
}

function verifySearchManifest(manifest, buildDir) {
  invariant(indexProtocols.hasValidHeader(manifest, INDEX_CONTRACT), '索引分片格式声明或结构指纹非法');
  const root = fs.realpathSync(buildDir);
  const directory = manifest.contract === INDEX_CONTRACT ? path.join(root, 'client') : root;
  invariant(Number.isSafeInteger(manifest.recordCount) && manifest.recordCount > 0 && manifest.recordCount <= 100000,
    '索引分片总记录数非法');
  invariant(Number.isSafeInteger(manifest.totalBytes) && manifest.totalBytes > 0 && manifest.totalBytes <= 64 * 1024 * 1024,
    '索引分片总字节数非法');
  invariant(Array.isArray(manifest.shards) && manifest.shards.length > 0 && manifest.shards.length <= 128,
    '索引分片数量非法');
  const urls = new Set();
  const records = new Set();
  let bytes = 0;
  let itemCount = 0;
  for (const shard of manifest.shards) {
    invariant(shard && typeof shard.url === 'string' && SHARD_URL_PATTERN.test(shard.url) && !urls.has(shard.url),
      '索引分片路径非法或重复');
    urls.add(shard.url);
    invariant(Number.isSafeInteger(shard.bytes) && shard.bytes > 0 && shard.bytes <= MAX_SHARD_BYTES,
      '索引分片大小非法');
    invariant(Number.isSafeInteger(shard.recordCount) && shard.recordCount > 0, '索引分片记录数非法');
    invariant(typeof shard.sha256 === 'string' && /^[a-f0-9]{64}$/.test(shard.sha256)
      && shard.url.endsWith(`-${shard.sha256.slice(0, 12)}.json`), '索引分片哈希非法');
    const file = path.join(directory, shard.url);
    invariant(fs.existsSync(file), `缺少构建产物：${file}`);
    const stat = fs.lstatSync(file);
    invariant(stat.isFile() && !stat.isSymbolicLink() && stat.size === shard.bytes && fs.realpathSync(file) === file,
      `索引分片字节数漂移或路径不是普通文件：${shard.url}`);
    const buffer = fs.readFileSync(file);
    invariant(buffer.length === shard.bytes, `索引分片字节数漂移：${shard.url}`);
    invariant(createHash('sha256').update(buffer).digest('hex') === shard.sha256, `索引分片 SHA 漂移：${shard.url}`);
    let shardText;
    try { shardText = new TextDecoder('utf-8', { fatal: true }).decode(buffer); }
    catch { throw new Error(`索引分片不是合法 UTF-8：${shard.url}`); }
    const stats = verifySearchIndex(shardText, buffer.length);
    invariant(stats.itemCount === shard.recordCount, `索引分片记录数漂移：${shard.url}`);
    for (const record of JSON.parse(shardText)) {
      invariant(!records.has(record.permalink), `索引分片含重复页面：${record.permalink}`);
      records.add(record.permalink);
    }
    bytes += buffer.length;
    itemCount += stats.itemCount;
  }
  invariant(itemCount === manifest.recordCount && bytes === manifest.totalBytes, '索引分片总量不闭合');
  return { itemCount, bytes, shards: manifest.shards.length, maxShardBytes: MAX_SHARD_BYTES,
    recordOrderSha256: createHash('sha256').update(JSON.stringify([...records])).digest('hex') };
}

// Compare the same appearance across the source, rendered toolbar and current index.
function verifySidecarBindings(sources, rendered, records, root, repo) {
  const { isDeepStrictEqual } = require('node:util');
  const { legacySidecarBytes } = require('../assets/js/public-legacy-projection');
  const indexed = new Map();
  for (const record of records) {
    if (!Object.hasOwn(record, 'clientSidecars')) continue;
    const key = new URL(record.permalink, SITE_ORIGIN).pathname.slice(SITE_PREFIX.length);
    invariant(!indexed.has(key), '重复附件页面 ' + key);
    indexed.set(key, record);
  }
  rendered = new Map(rendered);
  for (const [key, fm] of sources) {
    if (!fm.clientDeclaration || fm.draft) continue;
    const item = indexed.get(key), page = rendered.get(key);
    invariant(item && page && fm.declaredFiles, '源页、索引或网页缺少附件声明 ' + key);
    const declared = structuredClone(fm.declaredFiles);
    for (const file of Object.values(declared)) {
      file.url = file.url.replace(/^\/audio-paper-digest-blog\//, SITE_PREFIX);
    }
    invariant(isDeepStrictEqual(page.files, declared) && isDeepStrictEqual(item.clientSidecars, declared),
      '附件声明与原页面不符 ' + key);
    invariant(Object.keys(declared).sort().join(',') === 'citation.bib,citation.json,citation.ris,rethink-context.json' &&
      indexProtocols.hasValidHeader(declared['rethink-context.json'], 'paper-research-context'), '附件协议不合法 ' + key);
    const proof = item.citation;
    invariant(proof.paperKey === page.citation.paperKey && proof.arxivId === page.citation.arxivId &&
      proof.pdfUrl === page.citation.pdfUrl && proof.sourceUrl === page.citation.sourceUrl, '引用来源不一致 ' + key);
    const version = fm.arxivVersionedId === 'null' ? null : fm.arxivVersionedId;
    const expected = fm.arxivBase ? 'arxiv:' + fm.arxivBase : fm.conferencePaper;
    invariant(expected && proof.paperKey === expected &&
      (!fm.arxivBase || (proof.arxivId === (version || fm.arxivBase) &&
        (version ? version === fm.arxivBase + 'v' + fm.arxivVersion : [null,'null'].includes(fm.arxivVersion)))),
      '论文版本或身份不一致 ' + key);
    for (const [name,file] of Object.entries(declared)) {
      const rel = file.url.slice(SITE_PREFIX.length);
      invariant(file.url.startsWith(SITE_PREFIX) && /^client\/papers\/\d{4}-\d\d-\d\d\/[a-z0-9-]+\/(?:citation\.(?:json|bib|ris)|rethink-context\.json)$/.test(rel)
        && path.basename(rel) === name, '附件路径错误 ' + key);
      const original = path.join(fs.realpathSync(repo),'static',rel);
      invariant(fs.realpathSync(original) === original && fs.lstatSync(original).isFile(), '附件原件路径不合法 ' + key);
      const bytes = fs.readFileSync(original);
      invariant(createHash('sha256').update(bytes).digest('hex') === file.sha256, '附件原件摘要不符 ' + key);
      const published = path.join(root,rel);
      invariant(fs.realpathSync(published) === published && fs.readFileSync(published).equals(bytes), '当前附件不符 ' + key);
      const compat = name.endsWith('.json') ? legacySidecarBytes(bytes, name === 'citation.json' ? 'citation' : 'context') : bytes;
      invariant(fs.readFileSync(path.join(root,rel.replace(/^client\//,'data/'))).equals(compat), '兼容附件不符 ' + key);
    }
    indexed.delete(key);
    rendered.delete(key);
  }
  invariant(!indexed.size && !rendered.size, '网页或索引存在无来源附件声明');
}

function walkFiles(root) {
  const output = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) output.push(...walkFiles(full));
    else output.push(full);
  }
  return output;
}

function verifyPaperToolCoverage(files, root, rendered = new Map()) {
  let paperPages = 0;
  let sidecarPages = 0;
  let sourceTools = 0;
  let richArxivTools = 0;
  let richConferenceTools = 0;
  let selectionOnlyFallbacks = 0;
  for (const file of files.filter((item) => path.basename(item) === 'index.html')) {
    const html = fs.readFileSync(file, 'utf8');
    if (!html.includes('research-workbench--paper')) continue;
    paperPages += 1;
    invariant(!/(?:127\.0\.0\.1|localhost|\[::1\]):43128\b|data-companion-url|companionUrl|COMPANION_|pageExcerpt|npm run paper:rethink/.test(html),
      `论文页残留已取消的本机助手入口：${file}`);
    const opening = Array.from(html.matchAll(/<section\b[^>]*>/gi)).find(match => attributeValue(match[0], 'class').split(/\s+/).includes('paper-tools'));
    invariant(opening, `论文页缺少原文与引用工具区域：${file}`);
    const close = html.indexOf('</section>', opening.index);
    invariant(close > opening.index, `论文工具区域未闭合：${file}`);
    const tools = html.slice(opening.index, close + 10);
    invariant(tools.includes('paper-tools__copy-fallback')
      && tools.includes('<noscript>'), `论文页缺少原文与引用工具：${file}`);
    invariant(!/data-reading-bookmark|reading-controls|reading-resume|reading-backup|reading-store\.[a-f0-9]+|reading-controls\.[a-f0-9]+/.test(html),
      `论文页残留已取消的浏览器阅读资料功能：${file}`);
    sourceTools += 1;
    invariant(!/复制 AI 提问|保存到 Zotero|zotero\.org\/download\/connectors|paper-tool--selection-copy/.test(tools),
      `论文工具残留已移除的 AI/Zotero 入口：${file}`);
    const sourceTag = Array.from(tools.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))
      .find(match => attributeValue(match[0], 'class') === 'paper-tools__citation-record');
    invariant(sourceTag, `论文工具缺少结构化引用来源：${file}`);
    // 客户端声明必须是保留 camelCase 的原始记录；Hugo 参数 map 的嵌套键会被小写化，
    // 曾把 schemaFingerprint 变成 schemafingerprint，导致已发行客户端打不开导读。
    const sidecarTag = Array.from(tools.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))
      .find(match => attributeValue(match[0], 'class') === 'paper-tools__client-sidecars');
    if (sidecarTag) {
      const key = path.relative(root, file).split(path.sep).join("/").slice(0, -"index.html".length);
      invariant(!rendered.has(key), "重复页面附件 " + key);
      let sidecars;
      try { sidecars = JSON.parse(sidecarTag[1]); } catch (_) { throw new Error(`客户端声明不是有效 JSON：${file}`); }
      const names = ['citation.json', 'citation.bib', 'citation.ris', 'rethink-context.json'];
      invariant(sidecars && Object.keys(sidecars).sort().join(',') === [...names].sort().join(','),
        `客户端声明缺少四个已发布文件：${file}`);
      rendered.set(key, {files: sidecars, citation: JSON.parse(sourceTag[1])});
      sidecarPages += 1;
      const first = sidecars['citation.json'];
      invariant(first && typeof first === 'object' && typeof first.url === 'string',
        `客户端声明缺少 citation.json 地址：${file}`);
      const clientRoot = first.url.replace(/citation\.json$/, '');
      invariant(clientRoot.startsWith(SITE_PREFIX) && /^client\/papers\/\d{4}-\d\d-\d\d\/[a-z0-9-]+\/$/.test(clientRoot.slice(SITE_PREFIX.length)),
        `客户端声明不在站点目录下：${file}`);
      for (const name of names) {
        const record = sidecars[name];
        invariant(record && typeof record === 'object' && typeof record.url === 'string' && record.url === clientRoot + name,
          `客户端声明地址与目录不一致：${file}`);
        invariant(typeof record.sha256 === 'string' && /^[a-f0-9]{64}$/.test(record.sha256),
          `客户端声明缺少真实 SHA：${file}`);
        const asset = path.join(root, record.url.slice(SITE_PREFIX.length));
        invariant(fs.existsSync(asset), `客户端声明指向的已发布文件不存在：${file}`);
        invariant(createHash('sha256').update(fs.readFileSync(asset)).digest('hex') === record.sha256,
          `客户端声明 SHA 与实际文件不一致：${file}`);
      }
      const context = sidecars['rethink-context.json'];
      invariant(context.contract === 'paper-research-context' && typeof context.schemaFingerprint === 'string'
        && /^[a-f0-9]{64}$/.test(context.schemaFingerprint) && !('schemafingerprint' in context),
        `上下文声明必须保留 camelCase 的 schemaFingerprint：${file}`);
    }
    let source;
    try { source = JSON.parse(sourceTag[1]); } catch (_) { throw new Error(`论文引用来源不是有效 JSON：${file}`); }
    invariant(source && source.contract === 'paper-citation-source-v1' && source.pageType === 'paper', `论文引用来源契约错误：${file}`);
    const emptyUnknown = attributeValue(opening[0], 'data-paper-has-guide') === 'false'
      && (source.identityStatus !== 'verified' || !source.url);
    if (emptyUnknown) {
      invariant(tools.includes('本页暂无导读正文') && !tools.includes('paper-tool--pack'),
        `空正文且来源待核的页面不得提供导读下载：${file}`);
    } else {
      invariant(tools.includes('paper-tools__advanced') && tools.includes('paper-tool--pack'),
        `论文页缺少原文与引用工具：${file}`);
    }
    const tags = tools.match(/<(?:a|button)\b[^>]*>/gi) || [];
    const hrefs = tags.map(tag => attributeValue(tag, 'href').replace(/&amp;/g, '&'));
    if (source.identityStatus !== 'verified' || !source.url) {
      invariant(tools.includes('paper-tools--selection-only') && !tools.includes('data-citation-format=')
        && !tools.includes('paper-tool--reference-copy')
        && !hrefs.some(href => /^https:\/\/arxiv\.org\/(?:abs|pdf)\//.test(href)),
        `身份待核页不得根据正文引用生成本篇论文工具：${file}`);
      selectionOnlyFallbacks += 1;
    } else {
      invariant(source.verified === true && /^https:\/\//.test(source.url) && hrefs.includes(source.url)
        && (!source.pdfUrl || /^https:\/\//.test(source.pdfUrl) && hrefs.includes(source.pdfUrl))
        && tools.includes('paper-tool--reference-copy'),
      `已核论文页缺少对应官方来源/PDF/引用工具：${file}`);
      if (source.sourceKind === 'arxiv') {
        const binding = source.pdfVersionBinding || {};
        const baseId = String(source.arxivId || '').replace(/v[1-9][0-9]*$/, '');
        const exactPdf = source.pdfUrl === 'https://arxiv.org/pdf/' + source.arxivId
          || source.pdfUrl === 'https://arxiv.org/pdf/' + source.arxivId + '.pdf';
        const unspecifiedPdf = binding.contract === 'sealed-arxiv-pdf-version-binding-v1'
          && binding.status === 'versioned-text-unversioned-pdf-url' && binding.paperId === 'arxiv:' + baseId
          && binding.sourceId === source.arxivId && binding.pdfRequestedUrl === source.pdfUrl
          && binding.pdfVersion === 'unspecified' && binding.pdfVersionAuthenticated === false
          && /^[a-f0-9]{64}$/.test(binding.pdfSha256 || '') && /^[a-f0-9]{64}$/.test(binding.sourceManifestSha256 || '')
          && source.sourceVersionWarning && (source.pdfUrl === 'https://arxiv.org/pdf/' + baseId
            || source.pdfUrl === 'https://arxiv.org/pdf/' + baseId + '.pdf');
        invariant(/^https:\/\/arxiv\.org\/abs\/[a-z0-9./-]+$/.test(source.url)
          && source.url === 'https://arxiv.org/abs/' + source.arxivId && (exactPdf || unspecifiedPdf), `arXiv 工具身份不一致：${file}`);
        richArxivTools += 1;
      } else {
        invariant(source.sourceKind === 'conference' && /^conference:/.test(source.paperId), `会议工具身份不一致：${file}`);
        richConferenceTools += 1;
      }
      for (const format of ['bib', 'ris']) {
        invariant(tags.some(tag => attributeValue(tag, 'href').endsWith(`/citation.${format}`)
          || attributeValue(tag, 'data-citation-format') === format),
        `已核论文页缺少 ${format} 引用下载：${file}`);
      }
    }
  }
  invariant(paperPages > 0, '构建产物没有论文页');
  invariant(sourceTools === paperPages, '论文页阅读工具覆盖不完整');
  return { paperPages, sidecarPages, sourceTools, richArxivTools, richConferenceTools, selectionOnlyFallbacks };
}

function hasExactKeys(object, expectedKeys, label) {
  invariant(object && typeof object === 'object' && !Array.isArray(object), `${label} 必须为对象`);
  const actual = Object.keys(object);
  invariant(
    actual.length === expectedKeys.length && expectedKeys.every(key => Object.prototype.hasOwnProperty.call(object, key)),
    `${label} 字段集合不匹配`
  );
}

function readVerifiedBytes(root, relative, expectedBytes, expectedSha256, maxBytes, label) {
  invariant(typeof relative === 'string' && SAFE_RELATIVE_URL_PATTERN.test(relative), `${label} 路径非法：${relative}`);
  let cursor = root;
  const parts = relative.split('/');
  for (const part of parts.slice(0, -1)) {
    cursor = path.join(cursor, part);
    invariant(fs.existsSync(cursor), `缺少目录：${cursor}`);
    const dirStat = fs.lstatSync(cursor);
    invariant(dirStat.isDirectory() && !dirStat.isSymbolicLink(), `${label} 父路径不是普通目录：${relative}`);
  }
  const file = path.join(root, relative);
  invariant(fs.existsSync(file), `缺少构建产物：${file}`);
  const stat = fs.lstatSync(file);
  invariant(stat.isFile() && !stat.isSymbolicLink() && fs.realpathSync(file) === file, `${label} 不是普通文件：${relative}`);
  invariant(stat.size > 0 && stat.size <= maxBytes, `${label} 大小越界：${relative} (${stat.size})`);
  if (expectedBytes !== null) {
    invariant(stat.size === expectedBytes, `${label} 字节数漂移：${relative} (期望 ${expectedBytes}，实际 ${stat.size})`);
  }
  const buffer = fs.readFileSync(file);
  invariant(buffer.length === stat.size, `${label} 读取字节长度不一致：${relative}`);
  const actualSha = createHash('sha256').update(buffer).digest('hex');
  if (expectedSha256 !== null) {
    invariant(actualSha === expectedSha256, `${label} SHA-256 漂移：${relative}`);
  }
  return { buffer, sha256: actualSha };
}

function decodeUtf8Strict(buffer, label) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
  } catch {
    throw new Error(`${label} 不是合法 UTF-8`);
  }
}

function parseJsonStrict(buffer, label) {
  const text = decodeUtf8Strict(buffer, label);
  try {
    return { text, value: JSON.parse(text) };
  } catch {
    throw new Error(`${label} 不是合法 JSON`);
  }
}

function verifyDesktopDetails(buildDir) {
  const requested = path.resolve(buildDir);
  const rootStat = fs.lstatSync(requested);
  invariant(rootStat.isDirectory() && !rootStat.isSymbolicLink(), '构建目录必须为普通目录');
  const root = fs.realpathSync(requested);

  const detailsDir = path.join(root, 'client', 'details');
  invariant(fs.existsSync(detailsDir), `缺少桌面静态数据包目录：${detailsDir}`);
  const detailsDirStat = fs.lstatSync(detailsDir);
  invariant(detailsDirStat.isDirectory() && !detailsDirStat.isSymbolicLink(), 'client/details 必须为普通目录');

  // Verify content-addressed directory hygiene (no symlinks, every content-addressed filename matches raw SHA-256)
  const allowedSubdirs = new Set(['snapshots', 'catalog', 'tombstones', 'papers', 'articles', 'assets']);
  const diskDetailsFiles = new Set();
  for (const entry of fs.readdirSync(detailsDir, { withFileTypes: true })) {
    const entryFull = path.join(detailsDir, entry.name);
    const st = fs.lstatSync(entryFull);
    invariant(!st.isSymbolicLink(), `client/details 禁止符号链接：${entryFull}`);
    if (st.isFile()) {
      invariant(entry.name === 'manifest.json', `client/details 根目录存在未知文件：${entry.name}`);
      diskDetailsFiles.add('client/details/manifest.json');
    } else if (st.isDirectory()) {
      invariant(allowedSubdirs.has(entry.name), `client/details 存在未知子目录：${entry.name}`);
      for (const child of fs.readdirSync(entryFull, { withFileTypes: true })) {
        const childFull = path.join(entryFull, child.name);
        const cst = fs.lstatSync(childFull);
        invariant(cst.isFile() && !cst.isSymbolicLink(), `client/details/${entry.name} 仅允许普通文件：${child.name}`);
        const match = entry.name === 'assets'
          ? child.name.match(/^([a-f0-9]{64})(\.[a-z0-9]+)$/)
          : child.name.match(/^([a-f0-9]{64})(\.(?:json|html))$/);
        const expectedExt = entry.name === 'articles' ? '.html' : (entry.name === 'assets' ? match?.[2] : '.json');
        invariant(match && match[2] === expectedExt, `内容寻址文件命名非法：${entry.name}/${child.name}`);
        const raw = fs.readFileSync(childFull);
        invariant(createHash('sha256').update(raw).digest('hex') === match[1],
          `内容寻址文件实际字节与文件名 SHA 不符：${entry.name}/${child.name}`);
        diskDetailsFiles.add(`client/details/${entry.name}/${child.name}`);
      }
    } else {
      throw new Error(`client/details 含非常规文件系统对象：${entryFull}`);
    }
  }

  // 1. Verify client/details/manifest.json
  const manifestRead = readVerifiedBytes(
    root,
    'client/details/manifest.json',
    null,
    null,
    MAX_DESKTOP_MANIFEST_BYTES,
    'client/details/manifest.json'
  );
  const { text: manifestText, value: manifest } = parseJsonStrict(manifestRead.buffer, 'client/details/manifest.json');
  invariant(!manifestText.includes(manifestRead.sha256), 'manifest.json 禁止包含自身 SHA');
  invariant(indexProtocols.isCurrentHeader(manifest, DESKTOP_MANIFEST_CONTRACT),
    'manifest.json 合同声明或结构指纹未登记或已失效');
  const manifestSchema = indexProtocols.declaredSchema(
    manifest.contract, DESKTOP_MANIFEST_CONTRACT, manifest.schemaFingerprint
  );
  hasExactKeys(manifest, ['contract', 'schemaFingerprint', ...manifestSchema.fields], 'manifest.json');
  invariant(manifest.basePath === SITE_PREFIX, `manifest.basePath 非法：${manifest.basePath}`);
  invariant(COMMIT_OID_PATTERN.test(manifest.sourceCommit), `manifest.sourceCommit 非法：${manifest.sourceCommit}`);
  invariant(
    ISO_TIMESTAMP_WITH_TZ_PATTERN.test(manifest.generatedAt) && Number.isFinite(Date.parse(manifest.generatedAt)),
    `manifest.generatedAt 非法：${manifest.generatedAt}`
  );
  invariant(SHA256_PATTERN.test(manifest.snapshotId), `manifest.snapshotId 非法：${manifest.snapshotId}`);
  hasExactKeys(manifest.snapshot, manifestSchema.descriptorFields, 'manifest.snapshot');
  invariant(
    manifest.snapshot.url === `client/details/snapshots/${manifest.snapshotId}.json`
    && SNAPSHOT_URL_PATTERN.test(manifest.snapshot.url)
    && manifest.snapshot.sha256 === manifest.snapshotId
    && Number.isSafeInteger(manifest.snapshot.bytes)
    && manifest.snapshot.bytes > 0
    && manifest.snapshot.bytes <= MAX_DESKTOP_SNAPSHOT_BYTES,
    'manifest.snapshot 描述符非法或与 snapshotId 不一致'
  );

  // 2. Verify snapshot JSON
  const snapshotRead = readVerifiedBytes(
    root,
    manifest.snapshot.url,
    manifest.snapshot.bytes,
    manifest.snapshot.sha256,
    MAX_DESKTOP_SNAPSHOT_BYTES,
    manifest.snapshot.url
  );
  const { text: snapshotText, value: snapshot } = parseJsonStrict(snapshotRead.buffer, manifest.snapshot.url);
  invariant(!snapshotText.includes(manifest.snapshotId), '快照 JSON 禁止包含自身 SHA');
  invariant(indexProtocols.isCurrentHeader(snapshot, DESKTOP_SNAPSHOT_CONTRACT),
    '快照 JSON 合同声明或结构指纹未登记或已失效');
  const snapshotSchema = indexProtocols.declaredSchema(
    snapshot.contract, DESKTOP_SNAPSHOT_CONTRACT, snapshot.schemaFingerprint
  );
  hasExactKeys(snapshot, ['contract', 'schemaFingerprint', ...snapshotSchema.fields], 'snapshot');
  invariant(snapshot.sourceCommit === manifest.sourceCommit, 'manifest 与 snapshot 的 sourceCommit 不一致（混入不同提交版本）');
  invariant(
    Number.isSafeInteger(snapshot.recordCount) && snapshot.recordCount > 0
    && Number.isSafeInteger(snapshot.appearanceCount) && snapshot.appearanceCount === snapshot.recordCount
    && Number.isSafeInteger(snapshot.paperCount) && snapshot.paperCount > 0 && snapshot.paperCount <= snapshot.appearanceCount
    && Number.isSafeInteger(snapshot.tombstoneCount) && snapshot.tombstoneCount >= 0,
    'snapshot 计数非法或不闭合'
  );

  // 3. Verify tagCatalogs closure
  invariant(snapshot.tagCatalogs && typeof snapshot.tagCatalogs === 'object', 'snapshot.tagCatalogs 缺失');
  const tagSnapDesc = snapshot.tagCatalogs.snapshot;
  const tagVerDesc = snapshot.tagCatalogs.versions;
  invariant(tagSnapDesc && tagVerDesc, 'snapshot.tagCatalogs 缺少成对词表描述符');
  const tagSnapRead = readVerifiedBytes(
    root, tagSnapDesc.url, tagSnapDesc.bytes, tagSnapDesc.sha256, 16 * 1024 * 1024, 'tagCatalogs.snapshot'
  );
  const tagVerRead = readVerifiedBytes(
    root, tagVerDesc.url, tagVerDesc.bytes, tagVerDesc.sha256, 16 * 1024 * 1024, 'tagCatalogs.versions'
  );
  const { value: tagSnapVal } = parseJsonStrict(tagSnapRead.buffer, tagSnapDesc.url);
  const { value: tagVerVal } = parseJsonStrict(tagVerRead.buffer, tagVerDesc.url);
  invariant(indexProtocols.hasValidHeader(tagSnapVal, 'paper-tag-catalog-snapshot'), 'tagCatalogs.snapshot 头部非法');
  invariant(indexProtocols.hasValidHeader(tagVerVal, 'paper-tag-catalog-versions'), 'tagCatalogs.versions 头部非法');
  tagCore.createRegistry(tagSnapVal, tagVerVal);

  // 4. Verify catalogShards
  invariant(
    Array.isArray(snapshot.catalogShards) && snapshot.catalogShards.length > 0 && snapshot.catalogShards.length <= MAX_DESKTOP_SHARDS,
    'snapshot.catalogShards 数量非法'
  );
  let catalogTotalBytes = 0;
  let catalogRecordCount = 0;
  const seenCatalogShardUrls = new Set();
  const activeAppearances = new Map();

  for (const shard of snapshot.catalogShards) {
    hasExactKeys(shard, snapshotSchema.shardFields, 'catalogShard');
    const urlMatch = typeof shard.url === 'string' ? shard.url.match(CATALOG_SHARD_URL_PATTERN) : null;
    invariant(
      urlMatch && urlMatch[1] === shard.sha256 && !seenCatalogShardUrls.has(shard.url),
      `目录分片路径非法或重复：${shard.url}`
    );
    seenCatalogShardUrls.add(shard.url);
    invariant(
      Number.isSafeInteger(shard.bytes) && shard.bytes > 0 && shard.bytes <= MAX_DESKTOP_SHARD_BYTES
      && Number.isSafeInteger(shard.recordCount) && shard.recordCount > 0,
      `目录分片大小或记录数非法：${shard.url}`
    );
    const shardRead = readVerifiedBytes(root, shard.url, shard.bytes, shard.sha256, MAX_DESKTOP_SHARD_BYTES, shard.url);
    const { value: rows } = parseJsonStrict(shardRead.buffer, shard.url);
    invariant(Array.isArray(rows) && rows.length === shard.recordCount, `目录分片条数漂移：${shard.url}`);
    for (const row of rows) {
      hasExactKeys(row, snapshotSchema.catalogRecordFields, `catalogRecord(${row?.appearanceId})`);
      invariant(APPEARANCE_ID_PATTERN.test(row.appearanceId) && !activeAppearances.has(row.appearanceId),
        `目录记录 appearanceId 非法或重复：${row.appearanceId}`);
      invariant(row.pageUrl === row.appearanceId, `目录记录 pageUrl 与 appearanceId 不一致：${row.appearanceId}`);
      invariant(['paper', 'daily', 'conference'].includes(row.pageType), `目录记录 pageType 非法：${row.pageType}`);
      invariant(['active', 'retracted'].includes(row.publicationStatus), `目录记录 publicationStatus 非法：${row.publicationStatus}`);
      invariant(SHA256_PATTERN.test(row.articleRevisionId), `目录记录 articleRevisionId 非法：${row.appearanceId}`);
      activeAppearances.set(row.appearanceId, row);
    }
    catalogTotalBytes += shardRead.buffer.length;
    catalogRecordCount += rows.length;
  }
  invariant(
    catalogRecordCount === snapshot.recordCount && catalogTotalBytes <= MAX_DESKTOP_TOTAL_CATALOG_BYTES,
    '目录分片总条数或总大小不闭合'
  );

  // 5. Verify tombstoneShards and strict disjointness from active catalog
  invariant(Array.isArray(snapshot.tombstoneShards) && snapshot.tombstoneShards.length <= MAX_DESKTOP_SHARDS,
    'snapshot.tombstoneShards 非法');
  if (snapshot.tombstoneCount === 0) {
    invariant(snapshot.tombstoneShards.length === 0, 'tombstoneCount 为 0 时 tombstoneShards 必须为空数组');
  } else {
    invariant(snapshot.tombstoneShards.length > 0, 'tombstoneCount > 0 时必须存在 tombstoneShards');
  }
  let actualTombstoneCount = 0;
  const seenTombstoneShardUrls = new Set();
  const seenTombstoneAppearances = new Set();
  for (const shard of snapshot.tombstoneShards) {
    hasExactKeys(shard, snapshotSchema.shardFields, 'tombstoneShard');
    const urlMatch = typeof shard.url === 'string' ? shard.url.match(TOMBSTONE_SHARD_URL_PATTERN) : null;
    invariant(
      urlMatch && urlMatch[1] === shard.sha256 && !seenTombstoneShardUrls.has(shard.url),
      `tombstone 分片路径非法或重复：${shard.url}`
    );
    seenTombstoneShardUrls.add(shard.url);
    invariant(
      Number.isSafeInteger(shard.bytes) && shard.bytes > 0 && shard.bytes <= MAX_DESKTOP_SHARD_BYTES
      && Number.isSafeInteger(shard.recordCount) && shard.recordCount > 0,
      `tombstone 分片大小或条数非法：${shard.url}`
    );
    const shardRead = readVerifiedBytes(root, shard.url, shard.bytes, shard.sha256, MAX_DESKTOP_SHARD_BYTES, shard.url);
    const { value: tombs } = parseJsonStrict(shardRead.buffer, shard.url);
    invariant(Array.isArray(tombs) && tombs.length === shard.recordCount, `tombstone 分片条数漂移：${shard.url}`);
    for (const tomb of tombs) {
      hasExactKeys(tomb, snapshotSchema.tombstoneRecordFields, `tombstone(${tomb?.appearanceId})`);
      invariant(APPEARANCE_ID_PATTERN.test(tomb.appearanceId), `tombstone appearanceId 非法：${tomb.appearanceId}`);
      invariant(!seenTombstoneAppearances.has(tomb.appearanceId), `重复的 tombstone：${tomb.appearanceId}`);
      invariant(!activeAppearances.has(tomb.appearanceId),
        `tombstone 与当前活动目录记录相交（恢复记录未退出 tombstone）：${tomb.appearanceId}`);
      seenTombstoneAppearances.add(tomb.appearanceId);
      invariant(SHA256_PATTERN.test(tomb.previousArticleRevisionId), `tombstone previousArticleRevisionId 非法：${tomb.appearanceId}`);
      invariant(['site-removed', 'retracted', 'replaced'].includes(tomb.reason), `tombstone reason 非法：${tomb.reason}`);
      invariant(COMMIT_OID_PATTERN.test(tomb.sourceCommit), `tombstone sourceCommit 非法：${tomb.sourceCommit}`);
      invariant(
        ISO_TIMESTAMP_WITH_TZ_PATTERN.test(tomb.effectiveAt) && Number.isFinite(Date.parse(tomb.effectiveAt)),
        `tombstone effectiveAt 非法：${tomb.effectiveAt}`
      );
      if (tomb.reason === 'retracted') {
        invariant(
          typeof tomb.evidenceUrl === 'string' && /^https:\/\/[^\s<>"\\]+$/.test(tomb.evidenceUrl)
          && typeof tomb.note === 'string' && tomb.note.trim().length > 0,
          `正式撤稿 tombstone 缺少 HTTPS evidenceUrl 或说明：${tomb.appearanceId}`
        );
      }
      if (tomb.reason === 'replaced') {
        invariant(
          typeof tomb.replacementAppearanceId === 'string' && activeAppearances.has(tomb.replacementAppearanceId),
          `replaced tombstone 的替换目标不在当前活动目录中：${tomb.appearanceId}`
        );
      }
    }
    actualTombstoneCount += tombs.length;
  }
  invariant(actualTombstoneCount === snapshot.tombstoneCount, 'tombstone 总条数不闭合');

  // 6. Verify ALL detail JSONs, ALL article HTML fragments, sidecars, and bundled asset descriptors
  const detailSchema = indexProtocols.declaredSchema(
    DESKTOP_DETAIL_CONTRACT, DESKTOP_DETAIL_CONTRACT, indexProtocols.schemaFingerprint(DESKTOP_DETAIL_CONTRACT)
  );
  const verifiedDetails = new Set();
  const verifiedArticles = new Map(); // url -> { bytes, sha256 }
  const verifiedBundledFiles = new Map(); // url -> { bytes, sha256 }
  const verifiedSidecarAbstracts = new Map(); // url -> string | null
  const distinctPaperKeys = new Set();

  for (const [appearanceId, row] of activeAppearances.entries()) {
    hasExactKeys(row.detail, detailSchema.descriptorFields, `catalog.detail(${appearanceId})`);
    const detailMatch = typeof row.detail.url === 'string' ? row.detail.url.match(DETAIL_URL_PATTERN) : null;
    invariant(
      detailMatch && detailMatch[1] === row.detail.sha256
      && Number.isSafeInteger(row.detail.bytes) && row.detail.bytes > 0 && row.detail.bytes <= MAX_DESKTOP_DETAIL_BYTES,
      `详情描述符非法：${appearanceId}`
    );
    verifiedDetails.add(row.detail.url);
    const detailRead = readVerifiedBytes(
      root, row.detail.url, row.detail.bytes, row.detail.sha256, MAX_DESKTOP_DETAIL_BYTES, row.detail.url
    );
    const { value: detail } = parseJsonStrict(detailRead.buffer, row.detail.url);
    invariant(indexProtocols.isCurrentHeader(detail, DESKTOP_DETAIL_CONTRACT),
      `详情 JSON 合同声明或结构指纹未登记：${row.detail.url}`);
    hasExactKeys(detail, ['contract', 'schemaFingerprint', ...detailSchema.fields], row.detail.url);

    // Prevent cross-paper / cross-snapshot mixups
    invariant(
      detail.appearanceId === appearanceId
      && detail.paperId === row.paperId
      && detail.identityStatus === row.identityStatus
      && detail.sourceKind === row.sourceKind
      && detail.sourceVersion?.sourceVersionId === row.sourceVersionId
      && detail.appearance?.appearanceId === appearanceId
      && detail.appearance?.pageType === row.pageType
      && detail.appearance?.publicationStatus === row.publicationStatus
      && detail.articleRevision?.articleRevisionId === row.articleRevisionId
      && detail.articleRevision?.appearanceId === appearanceId
      && detail.dates?.blogPublishedAt === row.blogPublishedAt
      && detail.dates?.articleUpdatedAt === row.articleUpdatedAt,
      `目录记录与详情记录字段不一致（串稿或混版本）：${appearanceId}`
    );

    if (row.pageType === 'paper') {
      if (row.identityStatus === 'verified') {
        invariant(typeof row.paperId === 'string' && row.paperId.length > 0, `已核验论文缺少 paperId：${appearanceId}`);
        distinctPaperKeys.add(row.paperId);
      } else {
        invariant(row.paperId === null && row.sourceVersionId === null, `未核验论文不得伪造 paperId 或 sourceVersionId：${appearanceId}`);
        distinctPaperKeys.add(`unverified:${appearanceId}`);
      }
      invariant(
        Array.isArray(detail.appearance.memberAppearanceIds) && detail.appearance.memberAppearanceIds.length === 0
        && Array.isArray(detail.appearance.memberPaperIds) && detail.appearance.memberPaperIds.length === 0,
        `单篇论文页不得声明汇总成员关系：${appearanceId}`
      );
    } else {
      invariant(
        row.paperId === null && row.sourceVersionId === null && row.identityStatus === 'aggregate-page'
        && detail.titles?.originalTitle === null,
        `汇总页不得伪装为单篇论文身份：${appearanceId}`
      );
      invariant(Array.isArray(detail.appearance.memberAppearanceIds) && Array.isArray(detail.appearance.memberPaperIds),
        `汇总页成员关系必须为数组：${appearanceId}`);
      for (const memberApp of detail.appearance.memberAppearanceIds) {
        const target = activeAppearances.get(memberApp);
        invariant(target && target.pageType === 'paper', `汇总页引用了不存在或非单篇的成员页面：${appearanceId} -> ${memberApp}`);
      }
    }

    if (row.publicationStatus === 'retracted') {
      invariant(
        detail.appearance.retraction
        && typeof detail.appearance.retraction.evidenceUrl === 'string'
        && /^https:\/\/[^\s<>"\\]+$/.test(detail.appearance.retraction.evidenceUrl)
        && typeof detail.appearance.retraction.note === 'string'
        && detail.appearance.retraction.note.trim().length > 0,
        `retracted 页面缺少真实 HTTPS 撤稿证据：${appearanceId}`
      );
    }

    // Citation check
    invariant(
      detail.citation && indexProtocols.hasValidHeader(detail.citation.sourceRecord, 'paper-citation-source')
      && Array.isArray(detail.citation.missingFields) && detail.citation.fieldStatus && typeof detail.citation.fieldStatus === 'object',
      `详情 citation 结构或来源头非法：${appearanceId}`
    );
    if (!detail.citation.sourceRecord.date) {
      invariant(detail.dates.paperPublishedAt === null, `不得使用博客日期伪造缺失的论文发表日期：${appearanceId}`);
    }

    // Sidecars & abstract check
    invariant(detail.sidecars && typeof detail.sidecars.available === 'boolean' && detail.sidecars.files,
      `详情 sidecars 结构非法：${appearanceId}`);
    if (detail.sidecars.available) {
      for (const sName of ['citation.json', 'citation.bib', 'citation.ris', 'rethink-context.json']) {
        const sDesc = detail.sidecars.files[sName];
        invariant(sDesc && typeof sDesc.url === 'string' && SHA256_PATTERN.test(sDesc.sha256) && sDesc.bytes > 0,
          `详情 sidecar 描述符缺失：${appearanceId} ${sName}`);
        let cached = verifiedBundledFiles.get(sDesc.url);
        if (!cached) {
          const sRead = readVerifiedBytes(root, sDesc.url, sDesc.bytes, sDesc.sha256, 512 * 1024, sDesc.url);
          cached = { bytes: sRead.buffer.length, sha256: sRead.sha256 };
          verifiedBundledFiles.set(sDesc.url, cached);
          if (sName === 'rethink-context.json') {
            const { value: ctxVal } = parseJsonStrict(sRead.buffer, sDesc.url);
            invariant(indexProtocols.hasValidHeader(ctxVal, 'paper-research-context'), `上下文协议头非法：${sDesc.url}`);
            verifiedSidecarAbstracts.set(sDesc.url, ctxVal.abstract && ctxVal.abstract.length > 0 ? ctxVal.abstract : null);
          }
        }
        invariant(cached.bytes === sDesc.bytes && cached.sha256 === sDesc.sha256, `sidecar 缓存核对不符：${sDesc.url}`);
      }
      const expectedAbstract = verifiedSidecarAbstracts.get(detail.sidecars.files['rethink-context.json'].url) ?? null;
      invariant(detail.abstract === expectedAbstract, `详情原摘要与已核验 rethink-context.json 不一致：${appearanceId}`);
    } else {
      invariant(detail.abstract === null, `无已核验上下文 sidecar 时严禁用 AI 摘要冒充原摘要：${appearanceId}`);
    }

    // Article HTML fragment check
    const artDesc = detail.articleRevision.articleDescriptor;
    hasExactKeys(artDesc, detailSchema.descriptorFields, `articleDescriptor(${appearanceId})`);
    const artMatch = typeof artDesc.url === 'string' ? artDesc.url.match(ARTICLE_URL_PATTERN) : null;
    invariant(
      artMatch && artMatch[1] === artDesc.sha256
      && Number.isSafeInteger(artDesc.bytes) && artDesc.bytes > 0 && artDesc.bytes <= MAX_DESKTOP_ARTICLE_BYTES,
      `正文描述符非法：${appearanceId}`
    );
    let cachedArticle = verifiedArticles.get(artDesc.url);
    if (!cachedArticle) {
      const artRead = readVerifiedBytes(root, artDesc.url, artDesc.bytes, artDesc.sha256, MAX_DESKTOP_ARTICLE_BYTES, artDesc.url);
      const artHtml = decodeUtf8Strict(artRead.buffer, artDesc.url);
      assertSafeArticleHtml(artHtml, artDesc.url);
      cachedArticle = { bytes: artRead.buffer.length, sha256: artRead.sha256 };
      verifiedArticles.set(artDesc.url, cachedArticle);
    }
    invariant(cachedArticle.bytes === artDesc.bytes && cachedArticle.sha256 === artDesc.sha256,
      `正文缓存大小或 SHA 不一致：${artDesc.url}`);

    // Resources check
    invariant(Array.isArray(detail.resources) && detail.resources.length <= MAX_DESKTOP_ARTICLE_RESOURCES,
      `详情资源列表非法：${appearanceId}`);
    let bundledBytesSum = 0;
    for (const res of detail.resources) {
      invariant(
        res && typeof res.resourceId === 'string' && res.resourceId
        && typeof res.kind === 'string' && res.kind
        && typeof res.mediaType === 'string' && res.mediaType
        && typeof res.sourceUrl === 'string' && res.sourceUrl
        && typeof res.requiredForOffline === 'boolean'
        && ['bundled', 'external', 'missing'].includes(res.availability),
        `资源记录字段非法：${appearanceId}`
      );
      if (res.availability === 'bundled') {
        invariant(res.descriptor && typeof res.descriptor === 'object', `bundled 资源缺少文件描述符：${appearanceId}`);
        hasExactKeys(res.descriptor, detailSchema.descriptorFields, `resource.descriptor(${appearanceId})`);
        invariant(
          Number.isSafeInteger(res.descriptor.bytes) && res.descriptor.bytes > 0 && res.descriptor.bytes <= MAX_DESKTOP_ASSET_BYTES
          && SHA256_PATTERN.test(res.descriptor.sha256),
          `bundled 资源大小或 SHA 非法：${appearanceId}`
        );
        let cachedAsset = verifiedBundledFiles.get(res.descriptor.url);
        if (!cachedAsset) {
          const assetRead = readVerifiedBytes(
            root, res.descriptor.url, res.descriptor.bytes, res.descriptor.sha256, MAX_DESKTOP_ASSET_BYTES, res.descriptor.url
          );
          cachedAsset = { bytes: assetRead.buffer.length, sha256: assetRead.sha256 };
          verifiedBundledFiles.set(res.descriptor.url, cachedAsset);
        }
        invariant(cachedAsset.bytes === res.descriptor.bytes && cachedAsset.sha256 === res.descriptor.sha256,
          `bundled 资源与实际文件不一致：${res.descriptor.url}`);
        bundledBytesSum += res.descriptor.bytes;
      } else {
        invariant(res.descriptor === null, `external/missing 资源禁止伪造 descriptor 或 0 字节 SHA：${appearanceId}`);
      }
    }
    invariant(bundledBytesSum <= MAX_DESKTOP_BUNDLED_ASSETS_BYTES, `单篇捆绑资源总字节越界：${appearanceId}`);
  }

  invariant(snapshot.paperCount === distinctPaperKeys.size,
    `snapshot.paperCount (${snapshot.paperCount}) 与实际去重论文数 (${distinctPaperKeys.size}) 不一致`);

  // Enforce 100% exact set equality between client/details files on disk and verified reachable descriptors
  const reachableDetailsFiles = new Set([
    'client/details/manifest.json',
    manifest.snapshot.url,
    ...seenCatalogShardUrls,
    ...seenTombstoneShardUrls,
    ...verifiedDetails,
    ...verifiedArticles.keys(),
    ...[...verifiedBundledFiles.keys()].filter(rel => rel.startsWith('client/details/'))
  ]);
  for (const diskFile of diskDetailsFiles) {
    invariant(reachableDetailsFiles.has(diskFile), `client/details 存在未被当前快照引用的残留或伪造文件：${diskFile}`);
  }
  invariant(diskDetailsFiles.size === reachableDetailsFiles.size,
    `client/details 磁盘文件数 (${diskDetailsFiles.size}) 与可达引用集合 (${reachableDetailsFiles.size}) 不一致`);

  return {
    snapshotId: manifest.snapshotId,
    sourceCommit: manifest.sourceCommit,
    recordCount: snapshot.recordCount,
    paperCount: snapshot.paperCount,
    appearanceCount: snapshot.appearanceCount,
    tombstoneCount: snapshot.tombstoneCount,
    catalogShards: snapshot.catalogShards.length,
    tombstoneShards: snapshot.tombstoneShards.length,
    verifiedArticles: verifiedArticles.size,
    verifiedBundledFiles: verifiedBundledFiles.size
  };
}

const DANGEROUS_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function verifyRelatedGraph(buildDir) {
  const root = path.resolve(buildDir);
  const file = path.join(root, 'data', 'related-graph.json');
  invariant(fs.existsSync(file), `缺少构建产物：${file}`);
  const st = fs.lstatSync(file);
  invariant(st.isFile() && !st.isSymbolicLink(), 'data/related-graph.json 必须为普通文件');
  const raw = fs.readFileSync(file, 'utf8');
  let obj;
  try { obj = JSON.parse(raw); } catch (_) { throw new Error('data/related-graph.json 不是合法 JSON'); }
  invariant(obj && typeof obj === 'object' && !Array.isArray(obj), 'data/related-graph.json 必须为 JSON 对象');
  invariant(obj.contract === RELATED_GRAPH_CONTRACT, `related-graph.json 契约错误：${obj.contract}`);
  invariant(typeof obj.generatedAt === 'string' && obj.generatedAt.trim().length > 0 && Number.isFinite(Date.parse(obj.generatedAt)),
    `related-graph.json generatedAt 非法：${obj.generatedAt}`);
  invariant(obj.papers && typeof obj.papers === 'object' && !Array.isArray(obj.papers), 'related-graph.json 缺少 papers 映射');
  const keys = Object.keys(obj.papers);
  invariant(keys.length > 0, 'related-graph.json papers 映射不能为空');
  invariant(Number.isSafeInteger(obj.paperCount) && obj.paperCount === keys.length,
    `related-graph.json paperCount (${obj.paperCount}) 与实际条数 (${keys.length}) 不一致`);
  let edges = 0;
  for (const key of keys) {
    invariant(key && !DANGEROUS_OBJECT_KEYS.has(key), `related-graph.json 含非法键：${key}`);
    const list = obj.papers[key];
    invariant(Array.isArray(list) && list.length <= 3, `related-graph.json 条目数组非法：${key}`);
    for (const item of list) {
      invariant(item && typeof item === 'object' && !Array.isArray(item), `related-graph.json 边对象非法：${key}`);
      invariant(typeof item.identity === 'string' && item.identity && !DANGEROUS_OBJECT_KEYS.has(item.identity),
        `related-graph.json 缺少或含非法推荐 identity：${key}`);
      invariant(item.identity !== key, `related-graph.json 禁止自环推荐：${key}`);
      invariant(typeof item.relPermalink === 'string' && item.relPermalink.startsWith(SITE_PREFIX) && !item.relPermalink.includes('..'),
        `related-graph.json relPermalink 越界或非法：${key} -> ${item.relPermalink}`);
      invariant(Number.isSafeInteger(item.score) && item.score >= 1 && item.score <= 1000, `related-graph.json score 非法：${key}`);
      invariant(Array.isArray(item.reasons) && item.reasons.every((r) => typeof r === 'string'),
        `related-graph.json reasons 必须为字符串数组：${key}`);
      edges += 1;
    }
  }
  invariant(Number.isSafeInteger(obj.edgeCount) && obj.edgeCount === edges,
    `related-graph.json edgeCount (${obj.edgeCount}) 与实际边数 (${edges}) 不一致`);
  return { paperCount: keys.length, edgeCount: edges, bytes: st.size };
}

function verifyHubCounts(manifest,records,graph) {
  const library = require('../assets/js/paper-library');
  const core = require('../assets/js/tag-core');
  const pages = records.filter(r=>r.pageType==='paper').map(row=>
    library.normalizeEntry(row,SITE_ORIGIN,SITE_PREFIX,null,graph));
  for (const hub of Object.values(manifest.hubs)) {
    const links = [{id:null,count:hub.totalPapers},...hub.topMethods,...hub.topBenchmarksAndSettings];
    for (const link of links) {
      const members = new Set(hub.members.filter(([,ids])=>!link.id || ids.includes(link.id))
        .map(([url])=>new URL(url,SITE_ORIGIN).href));
      const eligible = library.filterEntries(pages,{members,query:'',year:'all',type:'paper'});
      invariant(eligible.length === members.size && core.groupPapers(eligible,graph).length === link.count,
        '专题与论文库计数不符 '+hub.slug+' '+(link.id || '全部'));
    }
  }
}

function verifySotaHubs(buildDir, options = {}) {
  const requireLive = options && options.requireLive === true;
  const root = path.resolve(buildDir);
  const hubsDir = path.join(root, 'hubs');
  invariant(fs.existsSync(hubsDir) && fs.statSync(hubsDir).isDirectory(), `缺少专题导航目录：${hubsDir}`);
  const indexHtml = readRequired(path.join(hubsDir, 'index.html'));
  invariant(indexHtml.includes('sota-hubs-directory'), 'hubs/index.html 缺少专题导航容器');
  if (requireLive) {
    invariant(!indexHtml.includes('sota-hubs-directory__notice'), 'hubs/index.html 处于静态降级视图而非实时聚合数据');
  }
  const hubXmls = walkFiles(hubsDir).filter((f) => path.basename(f) === 'index.xml');
  invariant(hubXmls.length === 0, `专题导航目录禁止嵌套 index.xml：${hubXmls.join(', ')}`);
  for (const slug of HUB_SLUGS) {
    const html = readRequired(path.join(hubsDir, slug, 'index.html'));
    invariant(html.includes(`sota-hub-${slug}`), `专题页 hubs/${slug}/index.html 缺少主容器`);
    if (options.hubManifest) {
      const hub = options.hubManifest.hubs[slug];
      const file = html.match(/papers\/\?hub=([a-z0-9-]+\.[a-f0-9]{64}\.json)/)?.[1];
      invariant(file && file.startsWith(slug+'.'), '专题主链接缺失 ' + slug);
      const bytes = fs.readFileSync(path.join(root,'client/hubs',file));
      invariant(createHash('sha256').update(bytes).digest('hex') === file.split('.')[1] &&
        JSON.stringify(JSON.parse(bytes)) === JSON.stringify(hub.members), '专题导读集合错误 ' + slug);
      for (const chip of [...hub.topMethods,...hub.topBenchmarksAndSettings]) {
        invariant(html.replaceAll('&amp;', '&').includes('?hub='+file+'&chip='+encodeURIComponent(chip.id)),
          '专题筛选链接缺失 '+slug+' '+chip.id);
      }
    }
    if (requireLive) {
      invariant(!html.includes('sota-hub-fallback') && html.includes('sota-hub-kpis'),
        `专题页 hubs/${slug}/index.html 缺少实时统计 KPI 或回退到了静态骨架`);
    }
  }
  const homePath = path.join(root, 'index.html');
  if (fs.existsSync(homePath)) {
    const homeHtml = fs.readFileSync(homePath, 'utf8');
    invariant(/\/hubs\/["']?[^>]*>[\s\S]*?专题导航/.test(homeHtml), '首页导航缺少“专题导航 (/hubs/)”入口');
  }
  return { hubCount: HUB_SLUGS.length, slugs: [...HUB_SLUGS], requireLive };
}

function verifyResourceBadges(buildDir) {
  const root = path.resolve(buildDir);
  const file = path.join(root, 'client', 'signals', 'resource-badges.json');
  invariant(fs.existsSync(file), `缺少构建产物：${file}`);
  const st = fs.lstatSync(file);
  invariant(st.isFile() && !st.isSymbolicLink() && st.size > 0 && st.size <= MAX_RESOURCE_BADGES_BYTES,
    `client/signals/resource-badges.json 非普通文件或大小越界：${st.size}`);
  const raw = fs.readFileSync(file, 'utf8');
  let obj;
  try { obj = JSON.parse(raw); } catch (_) { throw new Error('resource-badges.json 不是合法 JSON'); }
  invariant(indexProtocols.isCurrentHeader(obj, RESOURCE_BADGES_CONTRACT),
    'resource-badges.json 合同头或 schemaFingerprint 未通过当前协议校验');
  invariant(obj.contract === 'paper-resource-badges-index' && obj.schemaFingerprint === RESOURCE_BADGES_FINGERPRINT,
    `resource-badges.json 契约或指纹不匹配：${obj.contract}/${obj.schemaFingerprint}`);
  hasExactKeys(obj, RESOURCE_BADGES_ROOT_KEYS, 'client/signals/resource-badges.json');
  invariant(typeof obj.generatedAt === 'string' && obj.generatedAt.trim().length > 0 && Number.isFinite(Date.parse(obj.generatedAt)),
    `resource-badges.json generatedAt 非法：${obj.generatedAt}`);
  invariant(obj.papers && typeof obj.papers === 'object' && !Array.isArray(obj.papers),
    'resource-badges.json 缺少 papers 对象');
  const allowedEntrySet = new Set(RESOURCE_BADGES_ENTRY_KEYS);
  const boolFields = ['hasCode', 'hasModel', 'hasDataset', 'hasDemo', 'hasProjectPage'];
  const urlFields = ['codeUrls', 'demoUrls', 'projectUrls'];
  const keys = Object.keys(obj.papers);
  invariant(keys.length > 0, 'resource-badges.json papers 对象不能为空');
  for (const paperId of keys) {
    invariant(paperId && !DANGEROUS_OBJECT_KEYS.has(paperId), `resource-badges.json 含危险或空键：${paperId}`);
    const entry = obj.papers[paperId];
    invariant(entry && typeof entry === 'object' && !Array.isArray(entry), `resource-badges.json 条目不是对象：${paperId}`);
    for (const k of Object.keys(entry)) {
      invariant(allowedEntrySet.has(k), `resource-badges.json 条目含未声明字段：${paperId}.${k}`);
    }
    for (const bf of boolFields) {
      if (Object.prototype.hasOwnProperty.call(entry, bf)) {
        invariant(typeof entry[bf] === 'boolean', `resource-badges.json 布尔字段非法：${paperId}.${bf}`);
      }
    }
    for (const uf of urlFields) {
      if (Object.prototype.hasOwnProperty.call(entry, uf)) {
        invariant(Array.isArray(entry[uf]) && entry[uf].length <= 8, `resource-badges.json URL 列表非法或超长：${paperId}.${uf}`);
        for (const rawUrl of entry[uf]) {
          invariant(isStrictClientHttpsUrl(rawUrl),
            `resource-badges.json URL 必须为符合 RFC 2396 / Java URI 的无凭据 HTTPS：${paperId}.${uf}`);
        }
      }
    }
  }
  return { paperCount: keys.length, bytes: st.size, contract: obj.contract, schemaFingerprint: obj.schemaFingerprint };
}

function extractPostDate(html, relPath) {
  const propFirst = html.match(/<meta\b[^>]*\bproperty=["']?article:published_time["']?[^>]*\bcontent=["']?(\d{4}-\d{2}-\d{2})/i);
  if (propFirst) return propFirst[1];
  const contentFirst = html.match(/<meta\b[^>]*\bcontent=["']?(\d{4}-\d{2}-\d{2})[^"'>]*["']?[^>]*\bproperty=["']?article:published_time["']?/i);
  if (contentFirst) return contentFirst[1];
  const ldDate = html.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
  if (ldDate) return ldDate[1];
  const timeDate = html.match(/<time\b[^>]*\bdatetime=["']?(\d{4}-\d{2}-\d{2})/i);
  if (timeDate) return timeDate[1];
  const slugDate = String(relPath || '').replace(/\\/g, '/').match(/(?:^|\/)(\d{4}-\d{2}-\d{2})(?:[-/]|$)/);
  return slugDate ? slugDate[1] : '';
}

function verifyMathFallbacks(files, root, options = {}) {
  const zeroSince = typeof options.zeroSince === 'string' && options.zeroSince ? options.zeroSince : MATH_FALLBACK_ZERO_SINCE;
  const maxTotal = Number.isSafeInteger(options.maxTotal) ? options.maxTotal : MAX_LEGACY_MATH_FALLBACKS;
  let totalFallbacks = 0;
  let affectedPages = 0;
  const newPostViolations = [];
  for (const file of files.filter((item) => path.basename(item) === 'index.html')) {
    const rel = root ? path.relative(root, file).replace(/\\/g, '/') : file.replace(/\\/g, '/');
    if (rel === 'posts/index.html' || /^posts\/page\/\d+\/index\.html$/.test(rel)) continue;
    const html = fs.readFileSync(file, 'utf8');
    const matches = html.match(MATH_FALLBACK_TAG_RE);
    if (!matches || matches.length === 0) continue;
    affectedPages += 1;
    totalFallbacks += matches.length;
    const date = extractPostDate(html, rel);
    if (date && date >= zeroSince) {
      newPostViolations.push(`${rel} (${date}, ${matches.length})`);
    }
  }
  invariant(
    newPostViolations.length === 0,
    `自 ${zeroSince} 起的新页面禁止出现 KaTeX math-fallback：${newPostViolations.slice(0, 10).join(', ')}`
  );
  invariant(
    totalFallbacks <= maxTotal,
    `KaTeX math-fallback 总数 (${totalFallbacks}) 超过基线上限 (${maxTotal})`
  );
  return {
    totalFallbacks,
    affectedPages,
    maxAllowed: maxTotal,
    zeroSince,
    newPostFallbacks: 0
  };
}

function verifyPagefindReadiness(homeHtml, buildDir) {
  const root = path.resolve(buildDir);
  const pagefindBuilt = fs.existsSync(path.join(root, 'pagefind', 'pagefind.js'));
  const expectedFlag = pagefindBuilt ? '1' : '0';
  const scripts = homeHtml.match(/<script\b[^>]*>/gi) || [];
  const cmdkTag = scripts.find((tag) => /command-palette/i.test(attributeValue(tag, 'src')) || tag.includes('data-cmdk-pagefind-ready'));
  invariant(cmdkTag, '首页缺少 command-palette 脚本标签');
  const readyFlag = attributeValue(cmdkTag, 'data-cmdk-pagefind-ready');
  invariant(
    readyFlag === expectedFlag,
    `首页 data-cmdk-pagefind-ready="${readyFlag}" 与构建产物 pagefind/pagefind.js 存在状态 (${expectedFlag}) 不一致`
  );
  return { pagefindBuilt, readyFlag };
}

function verifyFigureSizes(html, figures, root, checked) {
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    const url = attributeValue(tag,'src').replace(/^\/(?:audio-research-portal|audio-paper-digest-blog)\//,'/');
    if (!Object.hasOwn(figures,url)) continue;
    const item = figures[url];
    invariant(+attributeValue(tag,'width') === item.width && +attributeValue(tag,'height') === item.height,
      '图片尺寸不符 ' + url);
    if (checked.has(url)) continue;
    const bytes = fs.readFileSync(path.join(root,url));
    invariant(createHash('sha256').update(bytes).digest('hex') === item.sha256, '图片摘要不符 ' + url);
    checked.add(url);
  }
}

function verifyTitles(root, records, siteTitle) {
  const normalize = text => text.replace(/\s+/g,' ').trim();
  const plain = text => normalize(text.replace(/&(amp|lt|gt|quot|apos|nbsp|#\d+|#x[\da-f]+);/gi, (_,key) =>
    key.startsWith('#') ? String.fromCodePoint(Number(key.slice(1).replace(/^x/,'0x'))) :
      ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '})[key]));
  for (const item of records) {
    if (!['paper','conference','daily'].includes(item.pageType)) continue;
    const url = new URL(item.permalink,SITE_ORIGIN);
    invariant(url.origin === SITE_ORIGIN && url.pathname.startsWith(SITE_PREFIX+'posts/'), '标题核验地址错误');
    const html = readRequired(path.join(root,url.pathname.slice(SITE_PREFIX.length),'index.html'));
    const actual = html.match(/<title>([^<]+)<\/title>/i)?.[1];
    invariant(actual && plain(actual) === normalize(item.title+' | '+plain(siteTitle)), '完整标题不符 '+url.pathname);
  }
}

function verifyBuild(buildDir) {
  invariant(fs.lstatSync(buildDir).isDirectory(), '构建输出必须为普通目录');
  const root = fs.realpathSync(buildDir);
  const allFiles = walkFiles(root);
  const home = readRequired(path.join(root, 'index.html'));
  const sizes = require('./select-edition-feature').figureSizes(path.join(__dirname,'..'));
  const checkedFigures = new Set();
  for (const file of allFiles.filter(file => /\.(?:html|js)$/.test(file))) {
    const text = fs.readFileSync(file, 'utf8');
    invariant(!/(?:127\.0\.0\.1|localhost|\[::1\]):43128\b|data-companion-url|companionUrl|COMPANION_|pageExcerpt|npm run paper:rethink/.test(text),
      `构建产物残留已取消的本机助手依赖：${file}`);
    if (file.endsWith('.html')) {
      const body = text.match(/<div\b[^>]*class=["']?post-content\b[^>]*>([\s\S]*?)<\/article>/i);
      if (body) verifyFigureSizes(body[1], sizes.figures, root, checkedFigures);
      invariant(!/cdn\.jsdelivr\.net|window\.MathJax|id=["']?MathJax-script["']?|medium-zoom\.min\.js/i.test(text),
        `构建 HTML 残留外部 MathJax/medium-zoom/jsdelivr CDN：${file}`);
    }
  }
  const headStats = verifyHead(home, root);
  const editionFeature = verifyEditionFeature(root, JSON.parse(readRequired(path.join(__dirname, '..', 'data', 'edition-features-auto.json'))));

  const rssFile = path.join(root, 'index.xml');
  const rssStats = verifyRss(readRequired(rssFile), fs.statSync(rssFile).size);
  const nestedFeeds = allFiles.filter((file) => path.basename(file) === 'index.xml' && file !== rssFile);
  invariant(nestedFeeds.length === 0, `禁止 section/taxonomy feed：${nestedFeeds.slice(0, 5).join(', ')}`);
  const curatedFeeds = verifyCuratedFeeds(root);

  const indexFile = path.join(root, 'index.json');
  const indexText = readRequired(indexFile);
  invariant(fs.statSync(indexFile).size <= MAX_INDEX_BYTES, '索引入口文件超过大小限制');
  const indexData = JSON.parse(indexText);
  const indexStats = Array.isArray(indexData)
    ? verifySearchIndex(indexText, fs.statSync(indexFile).size)
    : verifySearchManifest(indexData, root);
  const clientIndex = JSON.parse(readRequired(path.join(root, 'client', 'index.json')));
  invariant(clientIndex.contract === INDEX_CONTRACT && indexData.contract !== INDEX_CONTRACT,
    '新客户端索引与已发行客户端兼容入口必须分别使用对应格式');
  const clientIndexStats = verifySearchManifest(clientIndex, root);
  invariant(clientIndexStats.itemCount === indexStats.itemCount && clientIndexStats.recordOrderSha256 === indexStats.recordOrderSha256,
    '新旧索引的页面集合或顺序不一致');
  const FORBIDDEN_SCRIPT_SINK = /\.(?:innerHTML|outerHTML)\s*=|\.insertAdjacentHTML\s*\(|document\.write\s*\(|\beval\s*\(|\bnew\s+Function\b/;
  const searchScripts = walkFiles(path.join(root, 'assets', 'js')).filter((file) => /search.*\.js$/i.test(path.basename(file)));
  invariant(searchScripts.length > 0, '缺少构建后的搜索脚本');
  for (const file of searchScripts) {
    const source = fs.readFileSync(file, 'utf8');
    invariant(!FORBIDDEN_SCRIPT_SINK.test(source), `搜索脚本禁止危险 DOM/动态执行调用：${file}`);
    invariant(/textContent/.test(source), `搜索脚本必须使用 textContent：${file}`);
  }
  const libraryScripts = allFiles.filter((file) => /paper-library.*\.js$/i.test(path.basename(file)));
  invariant(libraryScripts.length > 0, '缺少构建后的论文库脚本');
  for (const file of libraryScripts) {
    const source = fs.readFileSync(file, 'utf8');
    invariant(!FORBIDDEN_SCRIPT_SINK.test(source), `论文库脚本禁止危险 DOM/动态执行调用：${file}`);
    invariant(/textContent/.test(source), `论文库脚本必须使用 textContent：${file}`);
    invariant(/\.origin/.test(source) && /\.pathname\.startsWith/.test(source), `论文库脚本缺少同源/base-path URL 门禁：${file}`);
    invariant(/\.username/.test(source) && /\.password/.test(source), `论文库脚本缺少 URL 凭据拒绝：${file}`);
  }
  const uxScripts = allFiles.filter((file) => /(?:command-palette|figure-viewer|table-workbench).*\.js$/i.test(path.basename(file)));
  invariant(uxScripts.length >= 3, `缺少构建后的交互脚本（期望至少 3 个，实际 ${uxScripts.length} 个）`);
  for (const file of uxScripts) {
    const source = fs.readFileSync(file, 'utf8');
    invariant(!FORBIDDEN_SCRIPT_SINK.test(source), `交互脚本禁止危险 DOM/动态执行调用：${file}`);
    invariant(/textContent/.test(source), `交互脚本必须使用 textContent：${file}`);
  }
  const podcastScripts = allFiles.filter((file) => /podcast-player.*\.js$/i.test(path.basename(file)));
  invariant(podcastScripts.length > 0, '缺少构建后的播客播放器脚本');
  for (const file of podcastScripts) {
    const source = fs.readFileSync(file, 'utf8');
    invariant(!FORBIDDEN_SCRIPT_SINK.test(source), `播客脚本禁止危险 DOM/动态执行调用：${file}`);
    invariant(/textContent/.test(source), `播客脚本必须使用 textContent：${file}`);
    invariant(!/cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com/i.test(source), `播客脚本不得引用外部 CDN：${file}`);
  }
  const postFiles = allFiles.filter((file) => file.startsWith(`${path.join(root, 'posts')}${path.sep}`));
  const rendered = new Map();
  const paperTools = verifyPaperToolCoverage(postFiles, root, rendered);
  const mathFallbacks = verifyMathFallbacks(postFiles, root);
  const pagefind = verifyPagefindReadiness(home, root);
  const repo = path.resolve(__dirname, '..');
  const sources = require('./export-desktop-details').loadPostFrontMatterMap(repo);
  const currentRecords = clientIndex.shards.flatMap(shard => JSON.parse(fs.readFileSync(path.join(root,'client',shard.url),'utf8')));
  verifySidecarBindings(sources, rendered, currentRecords, root, repo);
  verifyTitles(root,currentRecords,home.match(/<title>([^<]+)<\/title>/i)[1]);
  require('./lib/number-index').verifyNumbers(root,currentRecords);

  const desktopDetails = verifyDesktopDetails(root);
  const resourceBadges = verifyResourceBadges(root);
  const relatedGraph = verifyRelatedGraph(root);
  const hubManifest = require('./build-sota-hubs').buildSotaHubs(repo).manifest;
  const graph = require('../assets/js/tag-core').createRegistry(
    JSON.parse(readRequired(path.join(repo,'data/tag-catalog-snapshot.json'))),
    JSON.parse(readRequired(path.join(repo,'data/tag-catalog-versions.json'))));
  verifyHubCounts(hubManifest,currentRecords,graph);
  const sotaHubs = verifySotaHubs(root, { requireLive: true, hubManifest });
  // Ensure desktop catalog covers every non-chrome research page in client/index.json
  let expectedResearchRecords = 0;
  for (const shard of clientIndex.shards) {
    const arr = JSON.parse(fs.readFileSync(path.join(root, 'client', shard.url), 'utf8'));
    for (const item of arr) {
      if (item.pageType !== 'page') expectedResearchRecords += 1;
    }
  }
  invariant(desktopDetails.recordCount === expectedResearchRecords,
    `桌面详情目录条数 (${desktopDetails.recordCount}) 与搜索索引研究页条数 (${expectedResearchRecords}) 不一致`);

  const stats = {
    htmlLanguage: headStats.htmlLanguage,
    icons: headStats.iconCount,
    editionFeature,
    rss: rssStats,
    curatedFeeds,
    searchIndex: indexStats,
    clientSearchIndex: clientIndexStats,
    desktopDetails,
    resourceBadges,
    relatedGraph,
    sotaHubs,
    searchScripts: searchScripts.length,
    libraryScripts: libraryScripts.length,
    podcastScripts: podcastScripts.length,
    paperTools,
    mathFallbacks,
    pagefind,
    navigation: verifyPageNavigation(root)
  };
  process.stdout.write(`${JSON.stringify(stats, null, 2)}\n`);
  return stats;
}

if (require.main === module) {
  try {
    verifyBuild(process.argv[2] || 'public');
  } catch (error) {
    process.stderr.write(`verify-build: ${error.message}\n`);
    process.exitCode = 1;
  }
}

module.exports = {
  verifySidecarBindings,
  CURATED_FEED_FILES,
  MATH_FALLBACK_ZERO_SINCE,
  MAX_LEGACY_MATH_FALLBACKS,
  extractHead, verifyHead, verifyRss, verifyCuratedFeeds, verifySearchIndex,
  verifyPaperToolCoverage, verifyMathFallbacks, verifyPagefindReadiness,
  verifyTitles, verifyFigureSizes, verifyBuild, verifySearchManifest, verifyDesktopDetails,
  verifyRelatedGraph, verifyHubCounts, verifySotaHubs, verifyResourceBadges
};
