const C='pump19',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:u.origin===location.origin}).then(r=>r||fetch(e.request).then(n=>{if(u.hostname.startsWith('fonts.'))c.put(e.request,n.clone());return n}))))});
