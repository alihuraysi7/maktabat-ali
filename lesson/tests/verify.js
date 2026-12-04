/* تحقق علمي من إجابات المولّدات بطرق مستقلة عن القوانين المستخدمة في الشرح:
   تحسين عددي (بحث شبكي)، محاكاة زمنية للمخزون، اشتقاق عددي، ارتباط بيرسون على الرتب، ومحرك قواعد محاسبي.
   التشغيل: node tests/verify.js  */
global.window = {}; global.localStorage = { getItem() { return null }, setItem() {} };
global.document = { createElement() { return {} }, head: { appendChild() {} } };
const dir = __dirname + '/../';
require(dir + 'engine.js'); require(dir + 'L6_figs.js'); require(dir + 'L6.js'); require(dir + 'M5.js'); require(dir + 'S4.js'); require(dir + 'A6.js');
const LX = window.LX;
const num = t => { const m = String(t).replace(/<[^>]+>/g, '').replace(/,/g, '').match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN };
const close = (a, b, rel = 0.012, abs = 0.06) => Math.abs(a - b) <= Math.max(rel * Math.abs(b), abs);

/* ---- حلّالات مستقلة ---- */
function argmin(f, lo, hi) { // بحث شبكي متدرج
  let a = lo, b = hi;
  for (let it = 0; it < 6; it++) { let best = a, bv = Infinity; const st = (b - a) / 400;
    for (let x = a; x <= b; x += st) { const v = f(x); if (v < bv) { bv = v; best = x } } a = Math.max(lo, best - st); b = best + st }
  return (a + b) / 2;
}
function invSim(D, Q, t) { const T = Q / D; const ph = ((t % T) + T) % T; return Q - D * ph } // مستوى مخزون EOQ عند لحظة t
function ropSim(D, Q, L) { // الطلبية تصل عند بداية دورة؛ مستوى المخزون لحظة وضعها
  const T = Q / D, k = Math.ceil(L / T + 1e-9) + 1, arrive = k * T, place = arrive - L;
  let lev = invSim(D, Q, place); if (Math.abs(lev - Q) < 1e-6) lev = 0; return lev }
function epqSim(p, D, Q) { let inv = 0, made = 0, mx = 0, t = 0; const dt = Q / p / 20000;
  while (made < Q) { const q = Math.min(p * dt, Q - made); made += q; inv += q - D * dt; t += dt; if (inv > mx) mx = inv } return { imax: mx, tp: t } }
const d1 = (f, x) => { const h = 1e-5; return (f(x + h) - f(x - h)) / (2 * h) };
const d2 = (f, x) => { const h = 1e-4; return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h) };
function pearson(a, b) { const n = a.length, ma = a.reduce((s, v) => s + v, 0) / n, mb = b.reduce((s, v) => s + v, 0) / n;
  let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2 } return sab / Math.sqrt(saa * sbb) }
function ranks(v) { const s = v.map((x, i) => [x, i]).sort((p, q) => q[0] - p[0]); const r = []; s.forEach((p, k) => r[p[1]] = k + 1); return r } // الأعلى = ١
const NAT = { 'أصل': 'dr', 'مصروف': 'dr', 'مسحوبات': 'dr', 'التزام': 'cr', 'حقوق ملكية': 'cr', 'إيراد': 'cr' };
function ruleEntry(fx) { const dr = {}, cr = {}; fx.forEach(([a, d]) => { const nat = NAT[LX.ACCTYPE[a]]; if (!nat) throw new Error('نوع غير معروف: ' + a);
  const side = (d > 0) === (nat === 'dr') ? dr : cr; side[a] = (side[a] || 0) + Math.abs(d) }); return { dr, cr } }
const asMap = arr => Object.fromEntries((arr || []).map(x => [x[0], x[1]]));
const same = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());

/* ---- التحقق ---- */
const fails = []; let checked = 0;
function expect(g, i, ok, msg) { checked++; if (!ok) fails.push(`${g}#${i}: ${msg}`) }
for (const g in LX.gens) {
  for (let i = 0; i < 300; i++) {
    const Q = LX.gens[g].make(LX.rng(i * 104729 + 11)); const v = Q.vk; if (!v) break;
    const right = Q.o.filter(o => o.ok)[0].t, a = num(right);
    const ctx = JSON.stringify(Object.assign({}, v, { f: undefined, pts: undefined })).slice(0, 120);
    switch (v.t) {
      case 'eoq': { const q = argmin(x => v.K * v.D / x + v.h * x / 2, 1, 50 * Math.sqrt(v.D)); expect(g, i, close(a, q, 0.006), `EOQ ${a} ≠ ${q.toFixed(2)} ${ctx}`); break }
      case 'tc': { const T = v.Q / v.D; let area = 0; const st = T / 2000; for (let t = 0; t < T; t += st) area += invSim(v.D, v.Q, t + st / 2) * st;
        const val = v.K * (v.D / v.Q) + v.h * area / T + v.c * v.D; expect(g, i, close(a, val, 0.002), `TC ${a} ≠ ${val} ${ctx}`); break }
      case 'tcopt': { const f = x => v.K * v.D / x + v.h * x / 2; const q = argmin(f, 1, 50 * Math.sqrt(v.D)); const val = f(q) + v.c * v.D; expect(g, i, close(a, val, 0.002), `TC* ${a} ≠ ${val} ${ctx}`); break }
      case 'tied': { const q = argmin(x => v.K * v.D / x + v.h * x / 2, 1, 50 * Math.sqrt(v.D)); const val = v.c * q / 2; expect(g, i, close(a, val, 0.006), `tied ${a} ≠ ${val}`); break }
      case 'cycle': { let val; if (v.kind === 'N') val = v.D / v.Q; else if (v.kind === 'T') { let t = 0, lev = v.Q; const dt = 1 / 365 / 200; while (lev > 0) { lev -= v.D * dt; t += dt } val = t * 365 } else { let s = 0, n = 0; for (let t = 0; t < v.Q / v.D; t += v.Q / v.D / 1000) { s += invSim(v.D, v.Q, t); n++ } val = s / n }
        expect(g, i, close(a, val, 0.012, 0.6), `cycle ${v.kind} ${a} ≠ ${val} ${ctx}`); break }
      case 'rop': { const val = ropSim(v.D, v.Q, v.L); expect(g, i, close(a, val, 0.01, 0.6), `R ${a} ≠ ${val.toFixed(2)} ${ctx}`); break }
      case 'epq': { const q = argmin(x => v.K * v.D / x + v.h * x * (v.p - v.D) / (2 * v.p), 1, 50 * Math.sqrt(v.D)); expect(g, i, close(a, q, 0.006), `EPQ ${a} ≠ ${q.toFixed(2)} ${ctx}`); break }
      case 'imax': { const s = epqSim(v.p, v.D, v.Q); expect(g, i, close(a, s.imax, 0.01), `Imax ${a} ≠ ${s.imax.toFixed(2)} ${ctx}`); break }
      case 'tp': { const s = epqSim(v.p, v.D, v.Q); expect(g, i, close(a, s.tp, 0.01), `tp ${a} ≠ ${s.tp} ${ctx}`); break }
      case 'avg': { const val = (v.f(v.x2) - v.f(v.x1)) / (v.x2 - v.x1); expect(g, i, close(a, val), `avg ${a} ≠ ${val}`); break }
      case 'd1': { const val = d1(v.f, v.x0); expect(g, i, close(a, val, 0.006, 0.006), `d/dx ${a} ≠ ${val.toFixed(4)} ${g}`); break }
      case 'd2': { const val = d2(v.f, v.x0); expect(g, i, close(a, val, 0.01, 0.05), `d²/dx² ${a} ≠ ${val.toFixed(3)}`); break }
      case 'max': { const x = argmin(t => -v.f(t), v.lo, v.hi); expect(g, i, close(a, x, 0.005, 0.2), `argmax ${a} ≠ ${x.toFixed(2)}`); break }
      case 'sp': { const rx = v.x.every(n => Number.isInteger(n) && n <= v.x.length) ? v.x : ranks(v.x), ry = v.y.every(n => Number.isInteger(n) && n <= v.y.length) ? v.y : ranks(v.y);
        const val = pearson(rx, ry); expect(g, i, close(a, val, 0.003, 0.002), `rs ${a} ≠ ${val.toFixed(3)} ${ctx}`); break }
      case 'reg': { const val = v.a + v.b * v.x; expect(g, i, close(a, val, 0.001, 0.006), `ŷ ${a} ≠ ${val}`); break }
      case 'rread': { const s = Math.abs(v.v) > 1 ? 'خاطئة' : (v.v > 0 ? 'طردية' : 'عكسية') + ' ' + (Math.abs(v.v) >= 0.7 ? 'قوية' : Math.abs(v.v) >= 0.5 ? 'متوسطة' : 'ضعيفة');
        expect(g, i, right.indexOf(s.split(' ')[0]) >= 0 && (Math.abs(v.v) > 1 || right.indexOf(s.split(' ')[1]) >= 0), `r=${v.v}: «${right}» والمتوقع ${s}`); break }
      case 'scatter': { const r = pearson(v.pts.map(p => p[0]), v.pts.map(p => p[1]));
        const okk = { pos: r >= 0.7, neg: r <= -0.7, none: Math.abs(r) < 0.45, wpos: r > 0.05 && r < 0.75 }[v.kind]; expect(g, i, okk, `scatter ${v.kind} r=${r.toFixed(2)}`); break }
      case 'je': { if (!v.fx.length) { expect(g, i, right.indexOf('لا يُسجَّل') >= 0, 'عملية غير مالية يجب ألا تُقيَّد'); break }
        const e = ruleEntry(v.fx); expect(g, i, same(e.dr, asMap(v.dr)) && same(e.cr, asMap(v.cr)), `قيد مخالف للقواعد: ${JSON.stringify(e)} vs ${JSON.stringify([v.dr, v.cr])}`);
        const sd = Object.values(e.dr).reduce((s, x) => s + x, 0), sc = Object.values(e.cr).reduce((s, x) => s + x, 0); expect(g, i, sd === sc, 'المدين ≠ الدائن'); break }
      case 'jtype': { const e = v.fx.length ? ruleEntry(v.fx) : null; const exp = !e ? 'لا يُسجَّل' : Object.keys(e.dr).length > 1 ? 'من مذكورين' : Object.keys(e.cr).length > 1 ? 'إلى مذكورين' : 'بسيط';
        expect(g, i, right.indexOf(exp) >= 0, `نوع القيد «${right}» والمتوقع ${exp}`); break }
    }
  }
}
/* أمثلة الشرح الثابتة: إعادة حسابها بطرق مستقلة */
const EX = [
  ['L6 مثال ١', argmin(x => 10 * 1000 / x + 0.5 * x / 2, 1, 2000), 200], ['L6 مثال ٢ TC', 5 * 500 / 50 + 2 * 50 / 2 + 5000, 5100], ['L6 مثال ٣', argmin(x => 7 * 10000 / x + 20 * x / 2, 1, 5000), 83.67],
  ['L6 مثال ٤ب', ropSim(500, 250, 1.25), 125], ['L6 مثال ٥ Q', argmin(x => 75 * 9600 / x + 16 * x / 2, 1, 5000), 300], ['L6 مثال ٥ R', ropSim(9600, 300, 5 / 288), 166.67],
  ['L6 مثال ٦ ب', ropSim(1200, 100, 0.5), 0], ['L6 مثال ٦ ج', ropSim(1200, 100, 1.25 / 12), 25], ['L6 مثال ٧', argmin(x => 200 * 10000 / x + 500 * x * 15000 / 50000, 1, 3000), 115.47],
  ['M5 ضرب', d1(x => (x ** 3 + x) * (2 * x + 5), 2), 137], ['M5 قسمة', d1(x => (3 * x * x + x) / (2 * x + 4), 0), 0.25], ['M5 سلسلة', d1(x => (x * x + 5 * x - 8) ** 3, 0), 960],
  ['M5 جذر', d1(x => Math.sqrt(5 * x * x + 6), 1), 5 / Math.sqrt(11)], ['M5 أسية', d1(x => Math.exp(x ** 3 + 2 * x - 1), 0), 2 / Math.E], ['M5 لوغاريتم', d1(x => Math.log(3 * x * x - 7 * x + 5), 1), -1],
  ['M5 مثال ١ C′(20)', d1(x => x * x / 5 + 200 * x + 3000, 20), 208], ['M5 مثال ١ R′(20)', d1(x => x * x / 20 + 350 * x, 20), 352],
  ['M5 مثال ٢', argmin(x => -((1000 - 5 * x) * x - (300 * x + 13000)), 0, 200), 70], ['M5 مثال ٣', argmin(x => -((80 - 0.02 * x) * x - (50 * x + 1000)), 0, 4000), 750],
  ['M5 مثال ٤', argmin(x => x * x - 6 * x + 20, 0, 10), 3], ['M5 مثال ٥', argmin(x => 90 / x + x / 40, 1, 500), 60], ['M5 مثال ٦', argmin(x => (x * x + 500 * x + 10000) / x, 1, 1000), 100],
  ['S4 مثال الطلاب', pearson([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]), 0.8], ['S4 مثال المحاضرة ١', 1 - 6 * 8 / (5 * 24), 0.6], ['S4 مثال المحاضرة ٢', +(1 - 6 * 10 / (10 * 99)).toFixed(2), 0.94], ['S4 الانحدار', 3.26 + 0.36 * 11, 7.22]];
EX.forEach(([n, got, exp]) => { checked++; if (!close(got, exp, 0.005, 0.01)) fails.push(`${n}: ${got} ≠ ${exp}`) });
// أمثلة المحاسبة عبر محرك القواعد
[[['البنك', 500000], ['رأس المال', 500000]], [['الآلات', 45000], ['السيارات', 105000], ['البنك', -150000]], [['مصروف إيجار المبنى', 5000], ['البنك', -5000]], [['الصندوق', 10000], ['إيراد الخدمات', 10000]]]
  .forEach((fx, k) => { checked++; const e = ruleEntry(fx); const sd = Object.values(e.dr).reduce((s, x) => s + x, 0), sc = Object.values(e.cr).reduce((s, x) => s + x, 0); if (sd !== sc) fails.push('A6 مثال ' + k) });
// قاعدة المستويات: «للتعمق» لا يُخفي محتوى الدكتور (فقط إضافات توضيحية أو أشكال)
for (const id in LX.lessons) LX.lessons[id].units.forEach((u, i) => u.blocks.forEach(b => { if (b.more) { checked++; if (!(b.add || b.k === 'fig')) fails.push(`${id} الوحدة ${i + 1}: «للتعمق» يحتوي محتوى من المحاضرة`) } }));
console.log(`فُحص ${checked} إجابة. أخطاء: ${fails.length}`); fails.slice(0, 25).forEach(f => console.log(' ✗', f));
process.exit(fails.length ? 1 : 0);
