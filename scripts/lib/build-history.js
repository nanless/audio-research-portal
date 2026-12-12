'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const assert = require('node:assert/strict');

function regular(file, limit) {
  const stat = fs.lstatSync(file);
  assert(stat.isFile() && stat.size <= limit && fs.realpathSync(file) === path.resolve(file), '历史输入必须是限额内的普通文件');
  return fs.readFileSync(file);
}
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

// The independent deploy verifier supplies the trusted receipt digest.
function previousOptions(proof, pin) {
  const bytes = regular(proof, 1024*1024);
  assert.equal(hash(bytes), pin, '部署凭证摘要不符');
  const receipt = JSON.parse(bytes);
  const root = receipt.buildDir;
  assert(path.isAbsolute(root) && root === fs.realpathSync(root), '前版目录必须是规范绝对路径');
  const manifest = regular(path.join(root,'client/details/manifest.json'), 1024*1024);
  assert.equal(hash(manifest),receipt.manifestSha256,'前版清单摘要不符');
  const result = require('../verify-build').verifyDesktopDetails(root);
  assert.equal(result.sourceCommit,receipt.sourceCommit,'前版提交不符');
  assert.equal(result.snapshotId,receipt.snapshotId,'前版快照不符');
  return {previousBuildDir:root, previousSnapshotPath:path.join(root,JSON.parse(manifest).snapshot.url),
    removalNotices:receipt.removalNotices || {}};
}
function prepare(args) {
  if (!args.length) return {dir:'public',options:{}};
  const [flag,output,mode,proof,pin] = args;
  assert(flag === '--output' && path.isAbsolute(output) && !fs.existsSync(output), '请指定尚不存在的独立输出目录');
  const parent = path.dirname(output);
  assert.equal(parent,fs.realpathSync(parent));
  assert(!output.startsWith(process.cwd()+path.sep),'分阶段输出目录须在仓库外');
  assert((mode === '--bootstrap' && args.length === 3) || (mode === '--previous-proof' && args.length === 5),
    '首次构建须明确指定 --bootstrap，后续构建须提供 --previous-proof 文件及可信摘要');
  const options = mode === '--previous-proof' ? previousOptions(proof,pin) : {};
  const previous = mode === '--previous-proof' ? {proof:path.resolve(proof),pin} : null;
  return {dir:fs.mkdtempSync(path.join(parent,'.portal-stage-')),options,output,previous};
}
function inventory(root, snapshotPath) {
  const snapshot = JSON.parse(fs.readFileSync(snapshotPath));
  const rows = refs => refs.flatMap(ref=>JSON.parse(fs.readFileSync(path.join(root,ref.url))));
  return {active:new Map(rows(snapshot.catalogShards).map(row=>{
    const detail = JSON.parse(fs.readFileSync(path.join(root,row.detail.url)));
    return [row.appearanceId,{revision:row.articleRevisionId,body:detail.articleRevision.articleDescriptor.sha256}];
  })),removed:new Set(rows(snapshot.tombstoneShards).map(row=>row.appearanceId))};
}
function compare(before,after) {
  const missing = new Set([...before.removed,...before.active.keys()]);
  for (const [key,entry] of after.active) {
    missing.delete(key);
    const old = before.active.get(key);
    if (old && old.body !== entry.body) assert.notEqual(old.revision,entry.revision,'正文变化但修订号未变 '+key);
  }
  assert.deepEqual(after.removed,missing,'撤下或恢复集合不符');
}
function finish(stage) {
  if (!stage.output) return;
  const {dir,output,options} = stage;
  // Building a large site leaves a long interval between approval and cutover.
  // Recheck the original receipt and all referenced bytes before reading them again.
  const checked = stage.previous ? previousOptions(stage.previous.proof, stage.previous.pin) : {};
  assert.deepEqual(options, checked, '前版参数在构建期间变化');
  require('../verify-build').verifyBuild(dir);
  const current = JSON.parse(fs.readFileSync(path.join(dir,'client/details/manifest.json')));
  const before = options.previousBuildDir ? inventory(options.previousBuildDir,options.previousSnapshotPath)
    : {active:new Map(),removed:new Set()};
  compare(before,inventory(dir,path.join(dir,current.snapshot.url)));
  assert(!fs.existsSync(output),'输出目录已被占用');
  fs.renameSync(dir,output);
}
module.exports = {prepare,previousOptions,compare,finish};
