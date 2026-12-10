const C='easyschool-1cca470a145c486833e96bec4fd7291a',F=["./", "expo/static/js/web/index-1cca470a145c486833e96bec4fd7291a.js", "apple-touch-icon.png", "favicon.ico", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('easyschool-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r).catch(()=>caches.match(r,{ignoreSearch:true})));});
