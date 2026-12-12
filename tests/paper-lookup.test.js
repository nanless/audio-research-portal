'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {numberFiles} = require('../scripts/lib/number-index');
const lookup = require('../assets/js/paper-lookup');
const manifest = Buffer.from('{"shards":[]}');
const rows = ['2609.03620v1','2609.03620v2','2609.03621','2612.14317'].map((arxivId,i)=>({
  arxivId:arxivId.split('v')[0],citation:{arxivId},title:'论文'+i,pageType:'paper', permalink:'/prefix/posts/'+i+'/'
}));
test('编号检索按版本与站点子目录校验，分桶不混号',async t=>{
  const files = numberFiles(rows,manifest), calls=[];
  const index = 'https://example.test/prefix/client/index.json';
  globalThis.location={href:index,origin:'https://example.test'};
  t.after(()=>{delete globalThis.location;});
  const fetch = async url=>{
    calls.push(url.href);
    const bytes = url.href===index ? manifest : files.get(url.pathname.split('/').pop());
    return new Response(bytes,{status:bytes?200:404});
  };
  const run=q=>lookup.find(q,index,fetch);
  assert.equal((await run('2609.03620')).length,2);
  assert.equal(calls.length,3);
  assert.equal((await run('https://arxiv.org/pdf/2609.03620v2.pdf'))[0].title,'论文1');
  assert.equal((await run('2612.14317'))[0].title,'论文3');
  assert.deepEqual(await run('2612.14317v1'),[]);
  assert.equal(lookup.identifier('https://foreign.test/abs/2609.03620'),null);
  const [name,bytes] = [...files.entries()][0];
  bytes[0] ^= 1;
  await assert.rejects(run('2609.03620'),/校验/);
  files.delete(name);
  await assert.rejects(run('2609.03620'),/不可用/);
  files.set('index.json',numberFiles(rows,Buffer.from('other')).get('index.json'));
  await assert.rejects(run('2609.03620'),/换版/);
  for(const [k,v] of numberFiles([{...rows[0],permalink:'https://else.test/prefix/posts/1/'}],manifest)) files.set(k,v);
  await assert.rejects(run('2609.03620'),/内容错误/);
});
