(() => {
  const root = document.querySelector('[data-offline-root]');
  const base = new URL(root.dataset.offlineRoot,location.href);
  const status = root.querySelector('[data-pack-status]');
  const buttons = root.querySelectorAll('[data-pack]');
  const route = location.pathname.slice(base.pathname.length);
  if (!('serviceWorker' in navigator) || !window.isSecureContext || base.origin!==location.origin || !location.pathname.startsWith(base.pathname)) {
    status.textContent = '当前浏览器或连接不支持保存离线包。';
    buttons.forEach(button=>button.disabled=true);
    return;
  }
  async function run(action) {
    buttons.forEach(button=>button.disabled=true);
    try {
      let registration = await navigator.serviceWorker.getRegistration(base.href);
      const worker = new URL('offline-worker.js',base).href;
      if (action==='save') {
        status.textContent = '正在下载并校验，完成前请保持页面打开。';
        await navigator.serviceWorker.register(worker,{scope:base.href});
        registration = await navigator.serviceWorker.ready;
      }
      if (!registration?.active || registration.active.scriptURL!==worker) {
        status.textContent = '尚未保存本站离线包。';
        return;
      }
      const {current,error,offline} = await new Promise(resolve=>{
        const channel = new MessageChannel();
        const timer = setTimeout(()=>resolve({error:'等待离线服务超时，请重新检查保存状态。'}),action==='save'?300000:8000);
        channel.port1.onmessage = event=>{
          clearTimeout(timer);
          channel.port1.close();
          resolve(event.data);
        };
        registration.active.postMessage({action,guide:route.startsWith('posts/') ? route : null},[channel.port2]);
      });
      if (error) throw Error(error);
      status.textContent = current ? '离线快照保存于 '+new Date(current.saved).toLocaleString('zh-CN')+'，含 '+current.guides.length+' 篇解读。离线时无法核对最新撤下状态。' : '尚未保存本站离线包。';
      if ((offline || !navigator.onLine) && current) {
        status.textContent = '正在浏览离线内容。' + status.textContent;
        root.open = true;
      }
    } catch (error) {
      status.textContent = '操作未完成。'+error.message;
    } finally { buttons.forEach(button=>button.disabled=false); }
  }
  buttons.forEach(button=>button.addEventListener('click',()=>run(button.dataset.pack)));
  run('status');
})();
