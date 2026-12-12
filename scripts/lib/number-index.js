'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const lookup = require('../../assets/js/paper-lookup');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

function numberFiles(records, manifest) {
  const groups = new Map(), files = new Map(), buckets = {};
  for (const row of records) {
    if (row.pageType !== 'paper') continue;
    const arxivId = lookup.idOf(row);
    if (!arxivId) continue;
    const key = lookup.bucket(lookup.identifier(arxivId));
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push({arxivId, title:row.titleZh || row.title, date:row.date, pageType:'paper', permalink:row.permalink});
  }
  for (const [key, rows] of groups) {
    const bytes = Buffer.from(JSON.stringify(rows)), sha256 = hash(bytes);
    if (bytes.length > 1048576) throw Error('编号索引分片超限 ' + key);
    files.set(key+'-'+sha256+'.json',bytes);
    buckets[key] = {sha256,bytes:bytes.length,count:rows.length};
  }
  files.set('index.json',Buffer.from(JSON.stringify({format:1,indexSha256:hash(manifest),buckets})));
  return files;
}

function verifyNumbers(root, records) {
  const manifest = fs.readFileSync(path.join(root,'client/index.json'));
  for (const [name,bytes] of numberFiles(records,manifest)) {
    const target = path.join(root,'client/numbers',name);
    if (fs.realpathSync(target) !== target || !fs.readFileSync(target).equals(bytes)) throw Error('编号索引不匹配 ' + name);
  }
  for (const row of records) {
    if (row.pageType !== 'paper' || !lookup.idOf(row)) continue;
    const url = new URL(row.permalink,'https://nanless.github.io');
    if (!url.pathname.startsWith('/audio-research-portal/posts/') ||
        !fs.existsSync(path.join(root,url.pathname.slice('/audio-research-portal/'.length),'index.html'))) throw Error('编号目标不存在 '+row.permalink);
  }
}
module.exports = {numberFiles,verifyNumbers};
