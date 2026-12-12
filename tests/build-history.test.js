'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {prepare,compare,finish} = require('../scripts/lib/build-history');

test('显式历史输入不可丢失或降级，中断不创建目标', t=>{
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'history-')));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  const out = path.join(dir,'new');
  const args = ['--output',out];
  assert.throws(()=>prepare(args),/首次/);
  const receipt = path.join(dir,'input');
  assert.throws(()=>prepare([...args,'--previous-proof',receipt,'missing']),/ENOENT/);
  fs.writeFileSync(receipt,'{}');
  assert.throws(()=>prepare([...args,'--previous-proof',receipt,'bad']),/凭证摘要/);
  const stage = prepare([...args,'--bootstrap']);
  assert.throws(()=>finish(stage),/index.html/);
  assert(!fs.existsSync(out));
});
test('撤下集按导读求差，恢复移出，替换正文须换修订号',()=>{
  const before = {active:new Map([['a',{body:'a',revision:'r1'}],['b',{}]]),removed:new Set(['c','d'])};
  const after = {active:new Map([['a',{body:'a2',revision:'r2'}],['c',{}]]),removed:new Set(['b','d'])};
  compare(before,after);
  after.removed.add('c');
  assert.throws(()=>compare(before,after),/撤下/);
  after.removed.delete('c');
  after.active.get('a').revision='r1';
  assert.throws(()=>compare(before,after),/修订号/);
});

test('隔离导出三版，验证前版凭证、正文换版、撤下与恢复', t=>{
  const {createHash}=require('node:crypto');
  const hash = bytes=>createHash('sha256').update(bytes).digest('hex');
  const {exportDesktopDetails}=require('../scripts/export-desktop-details');
  const {verifyDesktopDetails,verifyTitles}=require('../scripts/verify-build');
  const {previousOptions}=require('../scripts/lib/build-history');
  const protocols=require('../assets/js/protocol-registry');
  const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'portal-history-')));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  function write(file,data) {
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,data);
  }
  const read=file=>JSON.parse(fs.readFileSync(file));
  function build(version,ids,options={}) {
    const dir=path.join(root,'v'+version);
    for (const key of ['snapshot','versions']) {
      const file='data/tag-catalog-'+key+'.json';
      for (const base of [root,dir]) write(path.join(base,file),fs.readFileSync(file));
    }
    const rows=ids.map(i=>{
      const title='Demo '+i, arxivId='2609.1000'+i;
      const permalink='/audio-research-portal/posts/demo-'+i+'/';
      const url='https://arxiv.org/abs/'+arxivId;
      write(path.join(root,'content/posts/demo-'+i+'.md'),'---\ntitle: "'+title+'"\ndate: 2026-09-29\npaper_digest_page_type: paper\npaper_digest_arxiv_id: "'+arxivId+'"\n---\nDemo');
      write(path.join(dir,'posts/demo-'+i+'/index.html'),'<title>'+title+' | Test</title><div id="article-body"><p>Revision '+(i===1?version:1)+'</p></div>');
      return {title,titleZh:title,arxivId,permalink,date:'2026-09-29',pageType:'paper',sourceKind:'arxiv',identityStatus:'verified',
        summary:'Demo',tags:[],categories:[],tagConcepts:[],tagContract:'',score:'',method:'',task:'',
        citation:{...protocols.recordHeader('paper-citation-source','paper-citation-source'),arxivId,title,authors:[],complete:false,
          pageUrl:'https://nanless.github.io'+permalink,paperKey:'arxiv:'+arxivId,verified:true,sourceKind:'arxiv',identityStatus:'verified',
          pageType:'paper',url,sourceUrl:url,pdfUrl:'https://arxiv.org/pdf/'+arxivId+'.pdf'}};
    });
    write(path.join(dir,'index.json'),JSON.stringify(rows));
    require('../scripts/shard-search-index').shardIndex(dir);
    verifyTitles(dir,rows,'Test');
    assert.throws(()=>verifyTitles(dir,rows,'Tes'),/完整标题/);
    // This synthetic fixture has no Git repository or release identity.
    const result=exportDesktopDetails(dir,root,{...options,allowDirty:true,sourceCommit:String(version).repeat(40),generatedAt:'2026-12-13T00:00:00Z'});
    verifyDesktopDetails(dir);
    const snapshot=read(path.join(dir,'client/details/snapshots/'+result.snapshotId+'.json'));
    const rowsOut=snapshot.catalogShards.flatMap(s=>read(path.join(dir,s.url)));
    const proof=path.join(root,'proof'+version);
    const receipt={buildDir:dir,sourceCommit:result.sourceCommit,snapshotId:result.snapshotId,manifestSha256:hash(fs.readFileSync(path.join(dir,'client/details/manifest.json')))};
    write(proof,JSON.stringify({...receipt,sourceCommit:'0'.repeat(40)}));
    assert.throws(()=>previousOptions(proof,hash(fs.readFileSync(proof))),/前版提交/);
    write(proof,JSON.stringify(receipt));
    const pin=hash(fs.readFileSync(proof));
    return {options:previousOptions(proof,pin),proof,pin,dir,snapshot,revision:i=>rowsOut.find(r=>r.appearanceId==='posts/demo-'+i+'/').articleRevisionId};
  }
  const a=build(1,[1,2,3]), b=build(2,[1,3],a.options), c=build(3,[1,2,3],b.options);
  assert.notEqual(a.revision(1),b.revision(1));
  assert.equal(a.revision(3),b.revision(3));
  assert.equal(b.snapshot.tombstoneCount,1);
  assert.equal(c.snapshot.tombstoneCount,0);
  // A checked directory or receipt may change while Hugo runs.
  const output=path.join(root,'new-release');
  const args=['--output',output,'--previous-proof',a.proof,a.pin];
  const first=prepare(args);
  const receipt=fs.readFileSync(a.proof);
  write(a.proof,Buffer.concat([receipt,Buffer.from(' ')]));
  assert.throws(()=>finish(first),/凭证摘要/);
  assert(!fs.existsSync(output));
  write(a.proof,receipt);
  const second=prepare(args);
  write(path.join(a.dir,a.snapshot.catalogShards[0].url),'[]');
  assert.throws(()=>finish(second),/SHA|字节/);
  assert(!fs.existsSync(output));
  assert.throws(()=>previousOptions(a.proof,a.pin),/SHA|字节/);
});
