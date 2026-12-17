const CACHE='mineletras-v100rc3-'+new URL(self.registration.scope).pathname;
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./worlds.js','./worlds.js?v=100rc3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const r=await fetch(e.request);if(r.ok)await cache.put(e.request,r.clone()).catch(()=>{});return r}
  catch{return (await cache.match(e.request)) || (e.request.mode==='navigate' ? await cache.match('./index.html') : null) || Response.error()}
 })());
});