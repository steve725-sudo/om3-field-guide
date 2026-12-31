// OM-3 Field Guide service worker.
// The app's own files always come from the network first, bypassing the browser's HTTP cache,
// and fall back to the saved copy only when offline. version.json is never cached.
const C='om3-v48';
const FILES=['./','./index.html','./data.js','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'no-store'}).then(r=>r.ok?c.put(f,r):null).catch(()=>null)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==self.location.origin){
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(u.hostname.includes('fonts.g')){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res}).catch(()=>Response.error())));return;}
 if(u.pathname.endsWith('version.json')){e.respondWith(fetch(e.request.url,{cache:'no-store'}).catch(()=>new Response('{}',{headers:{'Content-Type':'application/json'}})));return;}
 const key=u.pathname.endsWith('/')?'./index.html':e.request.url.split('?')[0];
 e.respondWith(fetch(e.request.url,{cache:'no-store'}).then(r=>{if(r.ok){const cl=r.clone();caches.open(C).then(c=>c.put(key,cl));}return r})
  .catch(()=>caches.match(key,{ignoreSearch:true}).then(r=>r||caches.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
