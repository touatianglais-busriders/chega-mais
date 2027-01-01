// Chega mais. Réseau d'abord, copie locale hors ligne. Les fichiers du micro (oreille-*.bin) sont gérés par ecoute.js.
// On ne touche qu'aux caches « chega- » : d'autres applis partagent la même adresse.
const C='chega-3',VX='chega-voix',F=["./", "ecoute.js", "fflate.js", "figtree-ext.woff2", "figtree.woff2", "icone-180.png", "icone-192.png", "icone-512.png", "manifest.webmanifest", "ort.js", "shrikhand.woff2"],MP3=["voix-0-0d87d2.mp3", "voix-1-b44463.mp3", "voix-2-054f16.mp3", "voix-3-4425dc.mp3", "voix-4-c625bc.mp3", "voix-5-801eb7.mp3", "voix-6-8cd831.mp3", "voix-7-e19ac3.mp3"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('chega-')&&k!==C&&k!==VX&&!k.startsWith('chega-oreille'))await caches.delete(k);
  const v=await caches.open(VX);for(const r of await v.keys())if(!MP3.includes(new URL(r.url).pathname.split('/').pop()))await v.delete(r);
  await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/oreille-\d/.test(u.pathname))return;
  if(/\.mp3$/.test(u.pathname)){e.respondWith(caches.open(VX).then(c=>c.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();e.waitUntil(c.put(e.request,k))}return r}))));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}))))});
