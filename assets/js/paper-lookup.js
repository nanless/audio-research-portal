(function (root) {
  'use strict';
  function identifier(value) {
    const text = String(value || '').trim().toLowerCase();
    const m = /^(?:arxiv:\s*|https:\/\/arxiv\.org\/(?:abs|pdf)\/)?((?:\d{4}\.\d{4,5}|[a-z][a-z0-9.-]*\/\d{7}))(v[1-9]\d*)?(?:\.pdf)?$/.exec(text);
    return m && {base:m[1], version:m[2] || ''};
  }
  function idOf(item) {
    const id = identifier(item.citation?.arxivId || item.arxivId);
    return id && id.base + id.version;
  }
  function matches(item, id) {
    const found = identifier(idOf(item));
    return (item.pageType || item.type) === 'paper' && found && found.base === id.base && (!id.version || id.version === found.version);
  }
  function bucket(id) { return id.base.replace(/\D/g, '').slice(0, 4); }
  async function digest(bytes) {
    const sum = await root.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(sum), n => n.toString(16).padStart(2,'0')).join('');
  }
  async function read(url, fetcher, limit, hash) {
    const res = await fetcher(url, {credentials:'same-origin', redirect:'error'});
    if (!res.ok || Number(res.headers?.get('content-length')) > limit) throw Error('编号索引不可用');
    const bytes = await res.arrayBuffer();
    if (bytes.byteLength > limit || (hash && (bytes.byteLength !== limit || await digest(bytes) !== hash))) throw Error('编号索引校验失败');
    return bytes;
  }
  async function find(query, index, fetcher = root.fetch.bind(root)) {
    const id = identifier(query);
    const main = new URL(index,root.location.href);
    if (!id || main.origin !== root.location.origin || !main.pathname.endsWith('/client/index.json')) throw Error('索引路径错误');
    const dir = new URL('numbers/',main);
    const data = await Promise.all([read(main,fetcher,131072), read(new URL('index.json',dir),fetcher,262144)]);
    const parse = bytes => JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
    const plan = parse(data[1]);
    if (plan.format !== 1 || plan.indexSha256 !== await digest(data[0])) throw Error('索引已换版');
    const key = bucket(id), part = plan.buckets[key];
    if (!part) return [];
    if (!Number.isSafeInteger(part.bytes) || part.bytes < 1 || part.bytes > 1048576 || !/^[a-f0-9]{64}$/.test(part.sha256)) throw Error('编号分片无效');
    const rows = parse(await read(new URL(key+'-'+part.sha256+'.json',dir),fetcher,part.bytes,part.sha256));
    const posts = new URL('../../posts/',dir);
    if (!Array.isArray(rows) || rows.length !== part.count || rows.some(item => {
      const dest = new URL(item.permalink,main);
      return !dest.href.startsWith(posts.href) || dest.search || dest.hash || /[%\\]/.test(item.permalink) ||
        item.pageType !== 'paper' || bucket(identifier(item.arxivId)) !== key || typeof item.title !== 'string';
    })) throw Error('编号分片内容错误');
    return rows.filter(row => matches(row,id));
  }
  const api = {identifier, idOf, matches, bucket, find};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PaperLookup = api;
})(globalThis);
