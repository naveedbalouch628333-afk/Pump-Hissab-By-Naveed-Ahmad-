const F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('pump3').then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).pathname.slice(-4)!=='/old')e.respondWith(caches.match(e.request,{ignoreSearch:true,cacheName:'pump3'}).then(r=>r||fetch(e.request)))});