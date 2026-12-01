// مكتبتي الدراسية — يعمل بدون إنترنت بعد أول فتح
const CACHE='maktabati-v3';
const FILES=["./", "acc/course.json", "acc/index.html", "bank/acc.json", "bank/math.json", "bank/quant.json", "bank/stats.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "manifest.webmanifest", "math-quiz/index.html", "math/index.html", "math/lectures/l1.js", "math/lectures/l2.js", "math/lectures/l3.js", "math/lectures/l4.js", "math/lectures/l5.js", "math/lectures/l6.js", "math/lectures/manifest.json", "quant-quiz/index.html", "quant/index.html", "stats-quiz/index.html", "stats/index.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('maktabati')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  const own=u.origin===location.origin, font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!own&&!font)return;
  // نعرض النسخة المحفوظة فوراً ونحدّثها من الشبكة في الخلفية
  e.respondWith(caches.open(CACHE).then(async c=>{
    let hit=await c.match(r,{ignoreSearch:own});
    if(!hit&&own&&u.pathname.endsWith('/'))hit=await c.match(u.pathname+'index.html');
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net;
  }));
});
