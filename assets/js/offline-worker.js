'use strict';
const base = new URL(self.registration.scope);
const prefix = 'research-offline-v1:'+base.href+':';
const stateUrl = new URL('client/offline-state',base).href;
const store = () => caches.open(prefix+'state');
const json = value => new Response(JSON.stringify(value));
async function readState() {
  const response = await (await store()).match(stateUrl);
  return response ? response.json() : {};
}
async function writeState(state) {
  await (await store()).put(stateUrl,json(state));
}
function address(path) {
  const url = new URL(path,base);
  if (url.href !== base.href+path || !/^(search\/|posts\/[\w.-]+\/|(?:assets|js|css|fonts|vendor|images\/papers|client\/(?:numbers|navigation|search-index|papers|offline)|data\/papers)\/[\w./-]+|client\/index\.json)$/.test(path)) throw Error('非公开资源');
  return url.href;
}
const download = url => fetch(url,{credentials:'omit',redirect:'error',cache:'no-store'});
async function checked([path,length,expected]) {
  const response = await download(address(path));
  if (response.status !== 200 || !Number.isSafeInteger(length) || length<1 || length>64*1024*1024) throw Error('资源缺失或超限');
  const bytes = await response.clone().arrayBuffer();
  const sha = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  if (length!==bytes.byteLength || Array.from(sha,n=>n.toString(16).padStart(2,'0')).join('')!==expected) throw Error('资源校验失败');
  return response;
}
async function guideFiles(plan,route,buckets=new Map()) {
  const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(route));
  const bucket = new Uint8Array(bytes)[0].toString(16).padStart(2,'0');
  if (!Object.hasOwn(plan.guides,bucket)) return null;
  if (!buckets.has(bucket)) buckets.set(bucket,await (await checked(plan.guides[bucket])).json());
  return buckets.get(bucket)[route] || null;
}
async function update(action,guide) {
  const state = await readState();
  if (action==='status') return state.current;
  if (action==='delete') {
    await writeState({});
    for (const key of await caches.keys()) if (key.startsWith(prefix) && key!==prefix+'state') await caches.delete(key);
    return null;
  }
  if (action==='previous') {
    if (!state.previous) throw Error('尚无上一份离线包');
    await writeState({current:state.previous,previous:state.current});
    return state.previous;
  }
  if (action!=='save') throw Error('未知操作');
  const response = await download(new URL('client/offline.json',base));
  if (!response.ok) throw Error('无法获取离线清单');
  const plan = await response.json();
  if (plan.version!==1 || !/^[a-f0-9]{64}$/.test(plan.revision)) throw Error('离线清单无效');
  const guides = new Set(state.current?.guides || []);
  if (guide) guides.add(guide);
  const files = [...plan.shell];
  const buckets = new Map();
  for (const route of guides) {
    const selected = await guideFiles(plan,route,buckets);
    if (!selected) {
      if (route===guide) throw Error('此导读已撤下或不在当前快照');
      guides.delete(route);
      continue;
    }
    files.push(...selected);
  }
  if (!files.some(([p])=>p==='search/') || !files.some(([p,,sha])=>p==='client/index.json' && sha===plan.revision)) throw Error('离线清单不完整');
  for (const route of guides) if (!files.some(([p])=>p===route)) throw Error('导读缺失');
  const estimate = await self.navigator.storage?.estimate?.();
  const bytes = files.reduce((sum,row)=>sum+row[1],0);
  if (estimate && estimate.quota-estimate.usage < bytes) throw Error('剩余空间不足');
  const key = prefix+plan.revision+':'+crypto.randomUUID();
  const cache = await caches.open(key);
  const current = {key,guides:[...guides],saved:Date.now(),bytes};
  try {
    for (let i=0;i<files.length;i+=4) {
      await Promise.all(files.slice(i,i+4).map(async file=>cache.put(address(file[0]),await checked(file))));
    }
    const index = await (await cache.match(address('client/index.json'))).json();
    const expected = new Map(files.map(([url,,sha])=>[url,sha]));
    for (const ref of index.shards) {
      if (expected.get('client/'+ref.url)!==ref.sha256) throw Error('离线索引不完整');
    }
    await writeState({current,previous:state.current});
  } catch (error) {
    await caches.delete(key);
    throw error;
  }
  if (state.previous) await caches.delete(state.previous.key).catch(()=>{});
  return current;
}
const offlineViews = new Set();
let queue = Promise.resolve();
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
  if (!event.source?.url.startsWith(base.href) || !event.ports[0]) return;
  const {action,guide} = event.data;
  queue = queue.then(()=>update(action,guide)).then(current=>event.ports[0].postMessage({current,offline:offlineViews.has(event.source.id)}),
    error=>event.ports[0].postMessage({error:error.message}));
  event.waitUntil(queue);
});
async function serve(request,clientId) {
  const url = new URL(request.url);
  const route = url.pathname.slice(base.pathname.length);
  if (route==='search/') url.search='';
  let online;
  try {
    online = await fetch(request);
  } catch (error) {
    const {current} = await readState();
    if (current) {
      const cached = await (await caches.open(current.key)).match(url.href);
      if (cached) {
        if (clientId && request.mode==='navigate') {
          if (offlineViews.size>=128) offlineViews.delete(offlineViews.values().next().value);
          offlineViews.add(clientId);
        }
        return cached;
      }
    }
    if (request.mode==='navigate') return new Response('当前离线，此页面未保存或已撤下。请返回搜索页。',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
    throw error;
  }
  if (route.startsWith('posts/') && request.mode==='navigate') {
    const state = await readState();
    const packs = [state.current,state.previous].filter(pack=>pack?.guides.includes(route));
    if (packs.length) {
      let removed = [404,410].includes(online.status);
      if (online.ok) {
        try {
          const plan = await (await download(new URL('client/offline.json',base))).json();
          removed = plan.version===1 && !(await guideFiles(plan,route));
        } catch (_) { /* The online response remains authoritative. */ }
      }
      if (removed) for (const pack of packs) await (await caches.open(pack.key)).delete(address(route));
    }
  }
  return online;
}
self.addEventListener('fetch',event=>{
  const req = event.request;
  if (req.method==='GET' && req.url.startsWith(base.href) && !req.headers.has('range')) event.respondWith(serve(req,event.resultingClientId));
});
