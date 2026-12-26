const V='lema2-1798288460205';
const BASE=['./','index.html','gestor.html','faturamento.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(x=>new Request(x,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==V&&k.startsWith('lema2-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin){const nav=e.request.mode==='navigate';const pg=u.pathname.endsWith('/')?'index.html':u.pathname.split('/').pop();const key=nav?pg:e.request;
  const rede=fetch(nav?u.origin+u.pathname:e.request,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(x=>x.put(key,c))}return r});
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(cc=>{if(!cc)return rede.catch(()=>caches.match(pg));const lim=new Promise(ok=>setTimeout(()=>ok(cc),3000));return Promise.race([rede.then(r=>r&&r.ok?r:cc).catch(()=>cc),lim])}));return}
 if(/cdnjs|jsdelivr|fonts\.(googleapis|gstatic)/.test(u.hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>new Response('',{status:504}))));
});
