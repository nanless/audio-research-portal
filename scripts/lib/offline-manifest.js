'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const hash = bytes=>createHash('sha256').update(bytes).digest('hex');
function writeOfflineManifest(directory, snapshotId) {
  const root = fs.realpathSync(directory);
  const read = file=>{
    const target = path.join(root,file);
    if (!target.startsWith(root+path.sep) || fs.realpathSync(target)!==target) throw Error('离线路径越界');
    return fs.readFileSync(target);
  };
  const descriptor = (url,bytes=read(url.endsWith('/') ? url+'index.html' : url))=>[url,bytes.length,hash(bytes)];
  const index = read('client/index.json');
  const shell = [descriptor('search/'),descriptor('client/index.json',index)];
  function scan(dir) {
    if (!fs.existsSync(path.join(root,dir))) return;
    for (const entry of fs.readdirSync(path.join(root,dir),{withFileTypes:true})) {
      const file = dir+'/'+entry.name;
      if (entry.isDirectory()) scan(file);
      else if (entry.isFile() && /\.(js|css|woff2?|ttf|otf|json)$/.test(file)) shell.push(descriptor(file));
    }
  }
  for (const dir of ['assets','js','css','fonts','vendor','client/navigation','client/numbers']) scan(dir);
  const guides = {};
  const buckets = new Map();
  const active = new Set();
  if (snapshotId) {
    const snapshot = JSON.parse(read('client/details/snapshots/'+snapshotId+'.json'));
    for (const shard of snapshot.catalogShards) {
      const bytes = read(shard.url);
      if (hash(bytes)!==shard.sha256 || bytes.length!==shard.bytes) throw Error('导读状态分片不符');
      for (const row of JSON.parse(bytes)) if (row.publicationStatus==='active') active.add(row.appearanceId);
    }
  }
  for (const shard of JSON.parse(index).shards) {
    const url = 'client/'+shard.url;
    const bytes = read(url);
    if (hash(bytes)!==shard.sha256 || bytes.length!==shard.bytes) throw Error('离线索引分片不符');
    shell.push(descriptor(url,bytes));
    for (const row of JSON.parse(bytes)) {
      if (row.pageType!=='paper' || row.publicationStatus==='retracted') continue;
      const route = new URL(row.permalink,'https://nanless.github.io').pathname.replace(/^\/audio-research-portal\//,'');
      if (!/^posts\/[a-z0-9._-]+\/$/i.test(route)) throw Error('离线页地址不符 '+route);
      if (snapshotId && !active.has(route)) continue;
      const html = read(route+'index.html');
      const files = [descriptor(route,html)];
      for (const file of Object.values(row.clientSidecars||{})) {
        const local = file.url.replace(/^\/audio-research-portal\//,'');
        const current = descriptor(local);
        if (current[2]!==file.sha256) throw Error('离线附件摘要不符 '+local);
        files.push(current,descriptor(local.replace(/^client\//,'data/')));
      }
      const images = new Set();
      for (const m of html.toString().matchAll(/<img\b[^>]*?\ssrc=["']?\/audio-research-portal\/(images\/papers\/[\w./-]+)/gi)) images.add(m[1]);
      for (const image of images) files.push(descriptor(image));
      const key = hash(route).slice(0,2);
      if (!buckets.has(key)) buckets.set(key,{});
      buckets.get(key)[route] = files;
    }
  }
  const folder = path.join(root,'client/offline');
  fs.mkdirSync(folder,{recursive:true});
  if (fs.realpathSync(folder)!==folder) throw Error('离线清单目录越界');
  for (const [key,rows] of buckets) {
    const list = Buffer.from(JSON.stringify(rows));
    const name = 'client/offline/'+hash(list)+'.json';
    const target = path.join(root,name);
    if (fs.existsSync(target)) {
      if (!read(name).equals(list)) throw Error('离线清单已被占用');
    } else fs.writeFileSync(target,list,{flag:'wx'});
    guides[key]=descriptor(name,list);
  }
  fs.copyFileSync(path.join(__dirname,'../../assets/js/offline-worker.js'),path.join(root,'offline-worker.js'));
  fs.writeFileSync(path.join(root,'client/offline.json'),JSON.stringify({version:1,revision:hash(index),shell,guides}));
}
module.exports={writeOfflineManifest};
