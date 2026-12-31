// مكتبتي الدراسية — يعمل بدون إنترنت بعد أول فتح
const CACHE='maktabati-v30';
const FILES=["./", "acc/course.json", "acc/index.html", "acc-final/index.html", "bank/acc.json", "bank/fac.json", "bank/micro.json", "facilities-final/index.html", "micro-final/index.html", "micro-map/index.html", "bank/math.json", "bank/quant.json", "bank/stats.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "manifest.webmanifest", "math-quiz/index.html", "math/index.html", "math/lectures/l1.js", "math/lectures/l2.js", "math/lectures/l3.js", "math/lectures/l4.js", "math/lectures/l5.js", "math/lectures/l6.js", "math/lectures/manifest.json", "quant-final/index.html","math-final/index.html", "quant-quiz/index.html", "quant/index.html", "stats-final/index.html", "stats-quiz/index.html", "stats/index.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('maktabati')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
// صفحات التطبيق وبياناته: من الإنترنت أولاً (أحدث نسخة دائماً)، والمحفوظ فقط عند انقطاع الشبكة
// الأيقونات والخطوط: من المحفوظ أولاً لأنها لا تتغير
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  const own=u.origin===location.origin, font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!own&&!font)return;
  const key=own&&u.pathname.endsWith('/')?u.pathname+'index.html':(own?u.pathname:r);
  const stable=font||/\/icons\//.test(u.pathname);
  e.respondWith(caches.open(CACHE).then(async c=>{
    const cached=()=>c.match(key,{ignoreSearch:own});
    if(stable){const hit=await cached();if(hit)return hit}
    try{
      const res=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,rej)=>setTimeout(()=>rej('t'),6000))]);
      if(res&&(res.ok||res.type==='opaque'))c.put(key,res.clone());
      return res;
    }catch(_){return (await cached())||Response.error()}
  }));
});
