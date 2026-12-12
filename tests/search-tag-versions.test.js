'use strict';
const protocols=require('../assets/js/protocol-registry');
const originalFlat=protocols.historicalContract('paper-tag-flat-tags','selected-preferred-labels');
const test = require('node:test');
const assert = require('node:assert/strict');
const tagApi = require('../assets/js/tag-core.js');
const library = require('../assets/js/paper-library.js');
test('keyword navigation uses current ancestors after exact issued classification validation', () => {
  const node = (id, zh, ancestorIds = []) => ({ id, zh, facet: 'method', en: id, aliases: [], ancestorIds });
  const old = { registrySha256: '1'.repeat(64), registryVersion: 'old', concepts: [node('method.a', '原先上级'), node('method.b', '新版上级'), node('method.child', '子概念', ['method.a'])] };
  const current = { ...old, registrySha256: '2'.repeat(64), registryVersion: 'current', concepts: [node('method.a', '原先上级'), node('method.b', '新版上级'), node('method.child', '子概念', ['method.b'])] };
  const graph = tagApi.createRegistry(current, { contract: 'paper-taxonomy-version-catalog-v1', currentSha256: current.registrySha256, snapshots: [old, current] });
  const raw = { title: '论文', permalink: 'https://example.test/blog/posts/paper/', pageType: 'paper',
    taxonomyContract: 'paper-taxonomy-flat-tags-compat-v1', taxonomyRegistrySha256: old.registrySha256,
    taxonomyConcepts: [{ id: 'method.child', facet: 'method', label: '子概念' }] };
  const entry = library.normalizeEntry(raw, 'https://example.test', '/blog/', current, graph);
  assert.ok(!entry.searchText.includes('原先上级'));
  assert.ok(entry.searchText.includes('新版上级'));
  assert.deepEqual(graph.resolveRecord(raw).concepts[0].ancestorIds, ['method.a']);
  assert.deepEqual(raw.taxonomyConcepts, [{ id: 'method.child', facet: 'method', label: '子概念' }]);
  const currentFields = { ...raw, tagContract: raw.taxonomyContract,
    tagCatalogSha256: raw.taxonomyRegistrySha256, tagConcepts: raw.taxonomyConcepts };
  delete currentFields.taxonomyContract;
  delete currentFields.taxonomyRegistrySha256;
  delete currentFields.taxonomyConcepts;
  const before = JSON.stringify(currentFields);
  assert.deepEqual(library.normalizeEntry(currentFields, 'https://example.test', '/blog/', current, graph), entry);
  assert.equal(JSON.stringify(currentFields), before);
  const unbound = library.normalizeEntry({ ...raw, taxonomyRegistrySha256: '3'.repeat(64) }, 'https://example.test', '/blog/', current, graph);
  assert.ok(!unbound.searchText.includes('原先上级') && !unbound.searchText.includes('新版上级'));
});
test('renamed direct labels remain searchable without importing obsolete parent memberships', () => {
  const node = (zh) => ({ id: 'task.example', zh, facet: 'task', en: '', aliases: [], ancestorIds: [] });
  const old = { registrySha256: '1'.repeat(64), concepts: [node('原分类名')] };
  const current = { registrySha256: '2'.repeat(64), concepts: [node('现目录名')] };
  const graph = tagApi.createRegistry(current, { contract: 'paper-taxonomy-version-catalog-v1', currentSha256: current.registrySha256, snapshots: [old, current] });
  const raw = { title: '论文', permalink: 'https://example.test/blog/posts/paper/', pageType: 'paper', taxonomyContract: originalFlat,
    taxonomyRegistrySha256: old.registrySha256, taxonomyConcepts: [{ id: 'task.example', facet: 'task', label: '原分类名' }] };
  const entry = library.normalizeEntry(raw, 'https://example.test', '/blog/', current, graph);
  assert.ok(entry.searchText.includes('原分类名') && entry.searchText.includes('现目录名'));
  const held = library.normalizeEntry({ ...raw, taxonomyPublicationStatus: 'withheld' }, 'https://example.test', '/blog/', current, graph);
  assert.ok(!held.searchText.includes('现目录名') && !held.searchText.includes('原分类名'));
});

test('页面声明的词表只读配套两件，不探测旧址且坏片不降级', async () => {
  const fs = require('node:fs'), crypto = require('node:crypto');
  const api = require('../assets/js/tag-core');
  const files = new Map();
  const pair = ['snapshot','versions'].map(name => {
    const bytes = fs.readFileSync(require('node:path').join(__dirname,'../data/tag-catalog-'+name+'.json'));
    const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
    const url = '/test/client/navigation/'+name+'.'+sha256+'.json';
    files.set(url,bytes);
    return {url,bytes:bytes.length,sha256,contract:JSON.parse(bytes).contract};
  });
  const requests = [];
  const read = (refs=pair) => api.loadDisplayAssets('https://example.test/test/client/index.json',async url=>{
    requests.push(url.pathname);
    const bytes = files.get(url.pathname);
    return bytes ? new Response(bytes) : new Response(null,{status:404});
  },refs);
  const result = await read();
  assert.equal(result.snapshot.registrySha256,result.versions.currentSha256);
  assert.deepEqual(requests,pair.map(x=>x.url));
  await assert.rejects(read(pair.slice(1)),/不完整/);
  files.get(pair[1].url)[2] ^= 1;
  await assert.rejects(read(),/摘要/);
  files.delete(pair[0].url);
  await assert.rejects(read(),/读取失败/);
});
