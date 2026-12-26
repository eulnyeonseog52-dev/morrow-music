const CACHE='morrow-local-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('morrow-local-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;event.respondWith((async()=>{const c=await caches.open(CACHE);if(req.mode==='navigate'){try{const res=await fetch(req);if(res.ok)await c.put(req,res.clone());return res}catch{return (await c.match(req))||(await c.match('./index.html'))}}const cached=await c.match(req);if(cached)return cached;const res=await fetch(req);if(res.ok)await c.put(req,res.clone());return res})())});
