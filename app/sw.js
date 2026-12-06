const C='easyschool-93e5ec2f9b0a7da4fc35ffa8049aa126',F=["./", "expo/static/js/web/index-93e5ec2f9b0a7da4fc35ffa8049aa126.js", "apple-touch-icon.png", "favicon.ico", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('easyschool-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r).catch(()=>caches.match(r,{ignoreSearch:true})));});
