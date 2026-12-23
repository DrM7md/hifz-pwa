// غيّر رقم النسخة عند كل تعديل على الملفات
const V='hifz-design-9',FILES=["./", "index.html", "manifest.webmanifest", "ayah-edges.json", "mushaf.json", "hafs.ttf", "madina.woff2", "noto-400.woff2", "noto-700.woff2", "noto-latin-400.woff2", "noto-latin-700.woff2", "tulip-192.png", "tulip-512.png", "tulip-mask.png", "tulip-apple.png", "tulip-mono.png", "tulip.svg", "tile-light.webp", "tile-dark.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hifz-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
