'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {createHash, webcrypto} = require('node:crypto');
const hash = bytes=>createHash('sha256').update(bytes).digest('hex');

function setup() {
  const scope = 'https://example.test/audio-research-portal/';
  const bins = new Map(), files = new Map();
  const caches = {
    keys:async()=>[...bins.keys()], delete:async key=>bins.delete(key),
    async open(key) {
      if (!bins.has(key)) bins.set(key,new Map());
      const bin = bins.get(key);
      return {put:async(k,v)=>bin.set(k,v),match:async k=>bin.get(k)?.clone(),delete:async k=>bin.delete(k)};
    }
  };
  const add = (path,bytes)=>{
    files.set(scope+path,bytes);
    return [path,Buffer.byteLength(bytes),hash(bytes)];
  };
  const guide = 'posts/test/';
  const detail = add('client/offline/list.json',JSON.stringify({[guide]:[add(guide,'article')]}));
  const index = add('client/index.json',JSON.stringify({shards:[]}));
  const shell = [index,add('search/','search')];
  const plan = {version:1,revision:index[2],shell,guides:{[hash(guide).slice(0,2)]:detail}};
  add('client/offline.json',JSON.stringify(plan));
  const self = {registration:{scope},navigator:{storage:{estimate:async()=>({quota:100000,usage:0})}},addEventListener(){}};
  const ctx = vm.createContext({self,crypto:webcrypto,caches,URL,Response,TextEncoder,fetch:async input=>{
    const data = files.get(input.url || String(input));
    if (data===undefined) throw Error('offline');
    return data===404 ? new Response(null,{status:404}) : new Response(data);
  }});
  vm.runInContext(fs.readFileSync('assets/js/offline-worker.js','utf8'),ctx);
  return {ctx,add,bins,guide,files,scope,plan};
}
test('离线包原子更新、切换、隔离删除，拒绝跨站和摘要漂移', async()=>{
  const {ctx,add,bins,guide,scope} = setup();
  bins.set('another-app',new Map());
  assert.throws(()=>ctx.address('../outside'));
  assert.throws(()=>ctx.address('https://example.com/a'));
  const first = await ctx.update('save',guide);
  add('search/','tampered');
  await assert.rejects(ctx.update('save'),/校验失败/);
  assert.equal((await ctx.readState()).current.key,first.key);
  add('search/','search');
  await ctx.update('save');
  assert.equal((await ctx.update('previous')).key,first.key);
  await ctx.update('delete');
  assert(!bins.has(first.key));
  assert(bins.has('another-app'));
  assert.throws(()=>ctx.address(scope+'search/'));
});
test('网络失败可读已选导读，线上 404 不回退到缓存，之后断网也不再展示', async()=>{
  const {ctx,add,guide,scope,files} = setup();
  await ctx.update('save',guide);
  const request = {url:scope+guide,mode:'navigate'};
  files.delete(request.url);
  assert.equal(await (await ctx.serve(request)).text(),'article');
  files.set(request.url,404);
  assert.equal((await ctx.serve(request)).status,404);
  files.delete(request.url);
  assert.equal((await ctx.serve(request)).status,503);
});

test('离线包超过 32 个分片仍完整，配额不足和缺片时保留旧包',async()=>{
  const {ctx,add,plan}=setup();
  const parts=Array.from({length:35},(_,i)=>add('client/search-index/part-'+i+'.json','['+i+']'));
  const index=add('client/index.json',JSON.stringify({shards:parts.map(([name,,sha256])=>({url:name.slice(7),sha256}))}));
  plan.shell=[index,plan.shell[1],...parts];
  plan.revision=index[2];
  add('client/offline.json',JSON.stringify(plan));
  const active=await ctx.update('save');
  ctx.self.navigator.storage.estimate=async()=>({quota:1,usage:1});
  await assert.rejects(ctx.update('save'),/空间不足/);
  ctx.self.navigator.storage.estimate=async()=>({quota:1e6,usage:1});
  plan.shell.pop();
  add('client/offline.json',JSON.stringify(plan));
  await assert.rejects(ctx.update('save'),/不完整/);
  assert.equal((await ctx.readState()).current.key,active.key);
});
