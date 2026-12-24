const C='nozze-dc773b2c',F=['./','manifest.webmanifest','inter.woff2','space.woff2','icon-180.png','icon-192.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nozze-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Prima la rete, per avere gli aggiornamenti; senza connessione la copia salvata
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
