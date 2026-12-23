// Mode offline Zaim's Manager
const CACHE='zm-v1';
const AWAL=['./',
 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.js',
 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(AWAL.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(n=>n.startsWith('zm-')&&n!==CACHE).map(n=>caches.delete(n))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const simpan=res=>{if(res.ok){const k=res.clone();caches.open(CACHE).then(c=>c.put(r,k))}return res};
  if(u.origin===location.origin)   // halaman: ambil versi terbaru, pakai simpanan kalau offline
    e.respondWith(fetch(r).then(simpan).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))));
  else if(/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(u.hostname))
    e.respondWith(caches.match(r).then(x=>x||fetch(r).then(simpan)));
});
