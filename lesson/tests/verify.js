/* تحقق علمي من إجابات المولّدات بطرق مستقلة عن القوانين المستخدمة في الشرح:
   تحسين عددي (بحث شبكي)، محاكاة زمنية للمخزون، اشتقاق عددي، ارتباط بيرسون على الرتب، ومحرك قواعد محاسبي.
   التشغيل: node tests/verify.js  */
global.window = {}; global.localStorage = { getItem() { return null }, setItem() {} };
global.document = { createElement() { return {} }, head: { appendChild() {} } };
const dir = __dirname + '/../';
require(dir + 'engine.js'); require(dir + 'kit.js'); const fs = require('fs');
const LESSONS = fs.readdirSync(dir).filter(f => /^[LMSA]\d+\.js$/.test(f)).sort((a, b) => a[0].localeCompare(b[0]) || parseInt(a.slice(1)) - parseInt(b.slice(1)));
require(dir + 'acckit.js'); // أدوات المحاسبة المشتركة (قاموس أنواع الحسابات)
for (const f of LESSONS) { const fig = dir + f.replace('.js', '_figs.js'); if (fs.existsSync(fig)) require(fig); require(dir + f) }
const LX = window.LX;
/* أسماء المولّدات يجب ألا تتكرر بين الدروس (كلها في LX.gens) */
{ const seen = {}; for (const f of LESSONS) for (const mm of fs.readFileSync(dir + f, 'utf8').matchAll(/^G\.([A-Za-z0-9_]+)=/gm)) { if (seen[mm[1]]) { console.log('اسم مولّد مكرر: ' + mm[1] + ' في ' + seen[mm[1]] + ' و' + f); process.exitCode = 1 } seen[mm[1]] = f } }
const num = t => { const m = String(t).replace(/<[^>]+>/g, '').replace(/,/g, '').match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN };
function fracTxt(t) { const s = String(t).replace(/<\/span><span>/g, '/').replace(/<[^>]+>/g, '').replace(/−/g, '-').replace(/\s/g, ''); const m = s.match(/^(-?)(\d+)\/(\d+)$/); if (m) return [(m[1] ? -1 : 1) * +m[2], +m[3]]; const k = s.match(/^-?\d+$/); return k ? [+s, 1] : null }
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
      case 'frac': { const R = (n, d) => { if (d < 0) { n = -n; d = -d } const g = (x, y) => y ? g(y, x % y) : Math.abs(x); const k = g(n, d) || 1; return [n / k, d / k] };
        const e = v.op === '*' ? [v.a * v.c, v.b * v.d] : v.op === '/' ? [v.a * v.d, v.b * v.c] : v.op === '+' ? [v.a * v.d + v.c * v.b, v.b * v.d] : [v.a * v.d - v.c * v.b, v.b * v.d];
        const exp = R(e[0], e[1]); const got = fracTxt(right); expect(g, i, got && got[0] === exp[0] && got[1] === exp[1], `كسر ${JSON.stringify(got)} ≠ ${exp} ${ctx}`); break }
      case 'dec': { const sc = x => { const p = String(x).split('.'); return [BigInt(p[0] + (p[1] || '')), (p[1] || '').length] };
        let val; if (v.op === '*') { const A = sc(v.a), B = sc(v.b); val = Number(A[0] * B[0]) / 10 ** (A[1] + B[1]) } else if (v.op === '/') val = v.a / v.b;
        else { const A = sc(v.a), B = sc(v.b), k = Math.max(A[1], B[1]); const Ai = A[0] * 10n ** BigInt(k - A[1]), Bi = B[0] * 10n ** BigInt(k - B[1]); val = Number(v.op === '+' ? Ai + Bi : Ai - Bi) / 10 ** k }
        expect(g, i, Math.abs(a - val) < 1e-6, `عشري ${a} ≠ ${val} ${ctx}`); break }
      case 'round': { const val = Math.floor(Number(v.x) * 10 ** v.d + 0.5 + 1e-9) / 10 ** v.d; expect(g, i, Math.abs(a - val) < 1e-9, `تقريب ${right} ≠ ${val} ${ctx}`); break }
      case 'inv': { const t = fracTxt(right) || [num(right), 1]; const val = t[0] / t[1]; expect(g, i, v.k === 'mul' ? Math.abs(val * v.v - 1) < 1e-9 : Math.abs(val + v.v) < 1e-9, `نظير ${right} ${ctx}`); break }
      case 'set': { const cls = s => { if (/√|π|^e$/.test(s)) return 'ℚ̄'; const fr = fracTxt(s); const x = fr ? fr[0] / fr[1] : Number(s.replace('−', '-'));
          if (!Number.isInteger(x)) return 'ℚ'; return x < 0 ? 'ℤ' : x === 0 ? '𝕎' : 'ℕ' };
        expect(g, i, right.indexOf(cls(v.v)) >= 0, `مجموعة ${v.v}: ${right}`); break }
      case 'expr': { const val = Function('return ' + v.js)(); expect(g, i, Math.abs(a - val) < 1e-9, `تعبير ${v.js} = ${val} لا ${right}`); break }
      case 'pct': { let val, txt = String(right).replace(/<[^>]+>/g, '');
        if (v.k === 'dec') val = v.p / 100; else if (v.k === 'of') val = v.N * v.p / 100;
        else if (v.k === 'chg') val = v.P * (v.up ? 1 + v.p / 100 : 1 - v.p / 100);
        else if (v.k === 'two') val = v.P * (v.u1 ? 1 + v.p1 / 100 : 1 - v.p1 / 100) * (v.u2 ? 1 + v.p2 / 100 : 1 - v.p2 / 100);
        else if (v.k === 'orig') val = v.c * 100 / v.p; else if (v.k === 'save') val = v.n * v.P * v.p / 100;
        if (v.k === 'frac') { const t = fracTxt(right); expect(g, i, t && Math.abs(t[0] / t[1] - v.p / 100) < 1e-9 && t[1] / v.d === 1, `نسبة ككسر ${right}`); break }
        if (v.k === 'rate') { const rr = Math.abs(v.b - v.a) / v.a * 100; expect(g, i, close(a, rr, 0.002, 0.02) && txt.indexOf(v.b > v.a ? 'ارتفاع' : 'انخفاض') >= 0, `نسبة تغير ${txt} ≠ ${rr}`); break }
        expect(g, i, close(a, val, 0.0005, 0.006), `نسبة ${v.k} ${a} ≠ ${val} ${ctx}`); break }
      case 'mat': { const txt = String(right).replace(/<[^>]+>/g, ' ').replace(/−/g, '-'); const nums = (txt.match(/-?\d+(\.\d+)?/g) || []).map(Number);
        const A = v.A, det = M => M.length === 2 ? M[0][0] * M[1][1] - M[0][1] * M[1][0] : M[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(M.slice(1).map(r => r.filter((_, k) => k !== j))), 0);
        const prod = (X, Y) => X.map(r => Y[0].map((_, j) => r.reduce((s, x, k) => s + x * Y[k][j], 0)));
        let okk;
        if (v.k === 'rank') okk = txt.replace(/\s/g, '') === A.length + '×' + A[0].length;
        else if (v.k === 'el') okk = nums[0] === A[v.i - 1][v.j - 1];
        else if (v.k === 'add') okk = JSON.stringify(nums) === JSON.stringify(A.flatMap((r, i) => r.map((x, j) => x + v.c * v.B[i][j])));
        else if (v.k === 'mul') okk = JSON.stringify(nums) === JSON.stringify(prod(A, v.B).flat());
        else if (v.k === 'cond') okk = v.b === v.c ? txt.replace(/\s/g, '') === v.a + '×' + v.d : /لا يمكن/.test(txt);
        else if (v.k === 'det' || v.k === 'det3') okk = nums[0] === det(A);
        else if (v.k === 'inv') { const d = det(A); if (d === 0) okk = /لا يوجد/.test(txt); else { const inv = [nums[2] / nums[1], nums[3] / nums[1], nums[4] / nums[1], nums[5] / nums[1]];
          const I = prod(A, [[inv[0], inv[1]], [inv[2], inv[3]]]); okk = Math.abs(I[0][0] - 1) < 1e-9 && Math.abs(I[1][1] - 1) < 1e-9 && Math.abs(I[0][1]) < 1e-9 && Math.abs(I[1][0]) < 1e-9 } }
        expect(g, i, okk, `مصفوفة ${v.k}: ${txt.slice(0, 80)} ${ctx}`); break }
      case 'eq': { const txt = String(right).replace(/<[^>]+>/g, ' ').replace(/−/g, '-'); const nums = (txt.match(/-?\d+(\.\d+)?/g) || []).map(Number); let okk;
        if (v.k === 'lin') { const x = nums[0]; okk = Math.abs(v.a * x + v.b - (v.c * x + v.d)) < 1e-6 }
        else if (v.k === 'quad') { const D = v.b * v.b - 4 * v.a * v.c; if (D < 0) okk = /لا توجد/.test(txt); else { const cnt = D === 0 ? 1 : 2; okk = nums.length === cnt && nums.every(r => Math.abs(v.a * r * r + v.b * r + v.c) < 0.01 * Math.max(1, Math.abs(v.c))) } }
        else if (v.k === 'disc') { const D = v.b * v.b - 4 * v.a * v.c; okk = D > 0 ? /حلان/.test(txt) : D === 0 ? /واحد/.test(txt) : /لا توجد/.test(txt) }
        else if (v.k === 'sys') { const [x, y] = nums; okk = v.a1 * x + v.b1 * y === v.c1 && v.a2 * x + v.b2 * y === v.c2 }
        else if (v.k === 'case') { const par = v.a1 * v.b2 === v.a2 * v.b1; const prop = par && v.a1 * v.c2 === v.a2 * v.c1 && v.b1 * v.c2 === v.b2 * v.c1;
          okk = !par ? /وحيد/.test(txt) : prop ? /لا نهائي/.test(txt) : /مستحيل/.test(txt) }
        else if (v.k === 'x3') { const M = v.A.map((r, i) => r.concat([v.B[i]])); for (let c = 0; c < 3; c++) { let p = c; while (Math.abs(M[p][c]) < 1e-12) p++; [M[c], M[p]] = [M[p], M[c]];
            for (let r = 0; r < 3; r++) if (r !== c) { const k = M[r][c] / M[c][c]; for (let j = c; j < 4; j++) M[r][j] -= k * M[c][j] } }
          okk = Math.abs(nums[0] - M[0][3] / M[0][0]) < 1e-9 }
        expect(g, i, okk, `معادلة ${v.k}: ${txt.slice(0, 60)} ${ctx}`); break }
      case 'st': { const txt = String(right).replace(/<[^>]+>/g, ' ').replace(/−/g, '-'); const nums = (txt.match(/-?\d+(\.\d+)?/g) || []).map(Number); let okk;
        const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
        if (v.k === 'width') okk = nums[0] === Math.ceil((v.hi - v.lo) / v.c);
        else if (v.k === 'cum') { let c = 0; v.F.forEach((x, i) => { if (i <= v.j) c += x }); okk = nums[0] === c }
        else if (v.k === 'rel') okk = Math.abs(nums[0] - v.F[v.j] / v.F.reduce((s, x) => s + x, 0)) < 0.0006;
        else if (v.k === 'cumq') { const N = v.F.reduce((s, x) => s + x, 0); let c = 0; for (let k = 0; k < v.j; k++) c += v.F[k]; okk = nums[0] === (v.asc ? c : N - c) }
        else if (v.k === 'wmean') okk = Math.abs(nums[0] - v.x.reduce((s, x, k) => s + x * v.w[k], 0) / v.w.reduce((s, x) => s + x, 0)) < 0.006;
        else if (v.k === 'svar' || v.k === 'ssd') { const mu = avg(v.a), vr = v.a.reduce((s, x) => s + (x - mu) ** 2, 0) / (v.a.length - 1); okk = Math.abs(nums[0] - (v.k === 'svar' ? vr : Math.sqrt(vr))) < 0.006 }
        else if (v.k === 'cv') { okk = txt.trim()[0] === (v.a[1] / v.a[0] > v.b[1] / v.b[0] ? 'A' : 'B') }
        else if (v.k === 'skew2') { const c = (v.m === 'I' ? 1 : 3) * (v.x - v.o) / v.sd; okk = Math.abs(nums[0] - c) < 0.006 && (c > 0 ? /يمين/.test(txt) : /يسار/.test(txt)) }
        else if (v.k === 'gmed') okk = Math.abs(nums[0] - (v.L + (v.c1 - v.c2) / v.c3 * v.h)) < 0.006;
        else if (v.k === 'gmode') okk = Math.abs(nums[0] - (v.L + v.d1 / (v.d1 + v.d2) * v.h)) < 0.006;
        else if (v.k === 'angle') okk = Math.abs(nums[0] - v.V[v.j] * 360 / v.V.reduce((s, x) => s + x, 0)) < 0.051;
        else if (v.k === 'median') { const s2 = [...v.a].sort((p, q) => p - q), L = s2.length; const md = L % 2 ? s2[(L - 1) / 2] : (s2[L / 2 - 1] + s2[L / 2]) / 2; okk = Math.abs(nums[0] - md) < 1e-9 }
        else if (v.k === 'mean') okk = Math.abs(nums[0] - avg(v.a)) < 0.006;
        else if (v.k === 'mode') { const cnt = {}; v.a.forEach(x => cnt[x] = (cnt[x] || 0) + 1); const mx = Math.max(...Object.values(cnt)); const md = Object.keys(cnt).filter(k => cnt[k] === mx).map(Number).sort((p, q) => p - q);
          okk = mx === 1 ? /لا يوجد/.test(txt) : JSON.stringify(nums) === JSON.stringify(md) }
        else if (v.k === 'var' || v.k === 'sd') { const mu = avg(v.a), vr = v.a.reduce((s, x) => s + (x - mu) ** 2, 0) / v.a.length; okk = Math.abs(nums[0] - (v.k === 'var' ? vr : Math.sqrt(vr))) < 0.006 }
        else if (v.k === 'cov') { const mx = avg(v.x), my = avg(v.y); okk = Math.abs(nums[0] - v.x.reduce((s, x, k) => s + (x - mx) * (v.y[k] - my), 0) / v.x.length) < 0.006 }
        else if (v.k === 'skew') { const c = (v.mu - v.mo) / v.sd; okk = Math.abs(nums[0] - c) < 0.006 && (c > 0 ? /يمين/.test(txt) : c < 0 ? /يسار/.test(txt) : /متماثل/.test(txt)) }
        expect(g, i, okk, `إحصاء ${v.k}: ${txt.slice(0, 60)} ${ctx}`); break }
      case 'prob': { const txt = String(right).replace(/<\/span><span>/g, '/').replace(/<[^>]+>/g, ' ').replace(/−/g, '-'); const fr = txt.trim().match(/^(\d+)\/(\d+)$/); const val = fr ? fr[1] / fr[2] : Number((txt.match(/-?\d+(\.\d+)?/) || [NaN])[0]);
        const fact = k => k <= 1 ? 1 : k * fact(k - 1), Cn = (n, r) => fact(n) / (fact(r) * fact(n - r)); let e;
        if (v.k === 'simple') e = v.n / v.N;
        else if (v.k === 'or') { const U = new Set([...v.A, ...v.B]); e = U.size / 6 }
        else if (v.k === 'draw') { let good = 0, tot = 0; const N = v.r + v.b; for (let i1 = 0; i1 < N; i1++) for (let i2 = 0; i2 < N; i2++) { if (i1 === i2) continue; tot++; const c1 = i1 < v.r ? 'r' : 'b', c2 = i2 < v.r ? 'r' : 'b';
            if (v.kind === 'bb' ? c1 === 'b' && c2 === 'b' : v.kind === 'br' ? c1 === 'b' && c2 === 'r' : c1 !== c2) good++ } e = good / tot }
        else if (v.k === 'comb') e = Cn(v.n1, v.r1) * Cn(v.n2, v.r2);
        else if (v.k === 'ex') e = v.x.reduce((s, x, k) => s + x * v.P[k], 0);
        else if (v.k === 'bin') { let c = 0; const T = 1 << v.n; for (let mask = 0; mask < T; mask++) { let k = 0, pr = 1; for (let j = 0; j < v.n; j++) { if (mask >> j & 1) { k++; pr *= v.p } else pr *= 1 - v.p } if (k === v.x) c += pr } e = c }
        else if (v.k === 'binm') e = v.w === 'mean' ? v.n * v.p : v.w === 'var' ? v.n * v.p * (1 - v.p) : Math.sqrt(v.n * v.p * (1 - v.p));
        else if (v.k === 'norm') { const pdf = t => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI), area = (a, b) => { const N = 4000, h = (b - a) / N; let s = pdf(a) + pdf(b); for (let k = 1; k < N; k++) s += (k % 2 ? 4 : 2) * pdf(a + k * h); return s * h / 3 };
          const za = v.lo == null ? -9 : (v.lo - v.mu) / v.sd, zb = v.hi == null ? 9 : (v.hi - v.mu) / v.sd; e = area(za, zb) }
        expect(g, i, Math.abs(val - e) < (v.k === 'norm' ? 0.0003 : 0.0006), `احتمال ${v.k}: ${txt.slice(0, 40)} ≠ ${e} ${ctx}`); break }
      case 'demo': { let e; const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
        if (v.k === 'den') e = v.P / v.A; else if (v.k === 'house') e = v.P / v.H; else if (v.k === 'inc') e = (v.P2 - v.P) / v.y;
        else if (v.k === 'rate') e = v.a * 1000 / v.b; else if (v.k === 'nat') e = v.a - v.b;
        else if (v.k === 'idx') e = v.kind === 'L' ? dot(v.p1, v.q0) / dot(v.p0, v.q0) * 100 : v.kind === 'P' ? dot(v.p1, v.q1) / dot(v.p0, v.q1) * 100 : (v.p1[0] + v.p1[1]) / (v.p0[0] + v.p0[1]) * 100;
        expect(g, i, Math.abs(a - e) < 0.006, `سكاني ${v.k}: ${a} ≠ ${e} ${ctx}`); break }
      case 'hyp': { const txt = String(right).replace(/<[^>]+>/g, ' ').replace(/−/g, '-'); const zc = { 0.05: { two: 1.96, one: 1.645 }, 0.01: { two: 2.576, one: 2.326 } }; let okk;
        const stat = () => (v.xb - v.mu0) / (v.s / Math.sqrt(v.n));
        if (v.k === 'stat') okk = Math.abs(parseFloat(txt.split('=')[1]) - stat()) < 0.006 && txt.trim()[0] === (v.n > 30 ? 'z' : 't');
        else if (v.k === 'which') okk = (v.known || v.n > 30) ? txt.trim() === 'z' : txt.indexOf('t') === 0 && txt.indexOf(String(v.n - 1)) > 0;
        else if (v.k === 'crit') { const c = v.dir === 'two' ? zc[v.a].two : zc[v.a].one; const got = Math.abs(parseFloat(txt.replace('±', ''))); okk = Math.abs(got - c) < 0.006 && (v.dir === 'two' ? /±/.test(txt) : v.dir === 'left' ? /^-/.test(txt.trim()) : /^\d/.test(txt.trim())) }
        else { const z = v.k === 'dec' ? v.z : stat(); const c = v.dir === 'two' ? zc[v.a].two : zc[v.a].one; const rej = v.dir === 'two' ? Math.abs(z) > c : v.dir === 'right' ? z > c : z < -c;
          okk = (rej ? /نرفض H₀/.test(txt) && !/لا نرفض/.test(txt) : /لا نرفض/.test(txt)) && (v.k === 'dec' || Math.abs(parseFloat(txt.split('=')[1]) - z) < 0.006) }
        expect(g, i, okk, `فروض ${v.k}: ${txt.slice(0, 50)} ${ctx}`); break }
      case 'seq': { expect(g, i, String(right) === v.S[v.i + 1], `ترتيب ${right}`); break }
      case 'qprob': { let e; if (v.k === 'space') e = v.a ** v.b; else if (v.k === 'comp') e = 1 - v.p.reduce((s, x) => s + x, 0);
        else if (v.k === 'or') e = v.a + v.b - v.i; else if (v.k === 'and') { e = v.dep ? v.a * v.c : v.a * v.b; if (v.dep) expect(g, i, v.c !== v.b && v.a * v.c < v.b, `معطيات متناقضة: P(E2|E1)=${v.c} و P(E2)=${v.b}`) }
        expect(g, i, Math.abs(a - e) < 0.0006, `احتمال كمي ${v.k}: ${a} ≠ ${e}`); break }
      case 'qc': { const n = v.a.length, xb = v.a.reduce((s, x) => s + x, 0) / n, sd = Math.sqrt(v.a.reduce((s, x) => s + (x - xb) ** 2, 0) / (n - 1)); const e = xb + (v.up ? 1 : -1) * v.t2 * sd;
        expect(g, i, Math.abs(a - e) < 0.006, `حد ضبط ${a} ≠ ${e}`); break }
      case 'decide': { const txt = String(right).replace(/<[^>]+>/g, ' '); const M = v.M, cost = v.cost; const pickI = (vals, min) => { let b = 0; vals.forEach((x, k) => { if (min ? x < vals[b] : x > vals[b]) b = k }); return b };
        const reg = () => M.map((r, i) => r.map((x, j) => { const col = M.map(rr => rr[j]); return cost ? x - Math.min(...col) : Math.max(...col) - x }));
        let k;
        if (v.k === 'ev') k = pickI(M.map(r => r.reduce((s, x, j) => s + x * v.P[j], 0)), cost);
        else if (v.k === 'reg') k = pickI(reg().map(r => r.reduce((s, x, j) => s + x * v.P[j], 0)), true);
        else { const c = v.c; let vals; if (c === 'opt') vals = M.map(r => cost ? Math.min(...r) : Math.max(...r)); else if (c === 'pes') vals = M.map(r => cost ? Math.max(...r) : Math.min(...r)); else if (c === 'lap') vals = M.map(r => r.reduce((s, x) => s + x, 0)); else vals = reg().map(r => Math.max(...r));
          k = pickI(vals, c === 'sav' ? true : cost) }
        expect(g, i, txt.trim().indexOf('A' + (k + 1)) === 0, `قرار ${v.k}${v.c || ''}: ${txt.slice(0, 30)} والمتوقع A${k + 1}`); break }
      case 'lp': { let best = -Infinity; for (let x = 0; x <= 200; x++) for (let y = 0; y <= 200; y++) { if (v.A[0][0] * x + v.A[0][1] * y <= v.b[0] && v.A[1][0] * x + v.A[1][1] * y <= v.b[1]) best = Math.max(best, v.z[0] * x + v.z[1] * y) }
        const got = Number(String(right).split('=').pop()); expect(g, i, got === best, `برمجة خطية ${got} ≠ ${best} (بحث شبكي)`); break }
      case 'trans': { const S = [...v.S], D = [...v.D]; let tot = 0;
        if (v.m === 'nw') { let r = 0, c = 0; while (r < 3 && c < 3) { const q = Math.min(S[r], D[c]); tot += q * v.C[r][c]; S[r] -= q; D[c] -= q; if (S[r] === 0) r++; else c++ } }
        else { const cells = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push([v.C[r][c], r, c]); cells.sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2]);
          for (const [cc, r, c] of cells) { const q = Math.min(S[r], D[c]); if (q > 0) { tot += q * cc; S[r] -= q; D[c] -= q } } }
        expect(g, i, a === tot && S.every(x => x === 0) && D.every(x => x === 0), `نقل ${v.m}: ${a} ≠ ${tot}`); break }
      case 'acceq': { const txt = String(right).replace(/<[^>]+>/g, ' ');
        if (v.k === 'eff') { const left = t => ['أصل', 'مصروف', 'مسحوبات'].includes(LX.ACCTYPE[t]); let dL = 0, dR = 0; v.fx.forEach(([acc, d]) => { if (!LX.ACCTYPE[acc]) throw new Error('نوع غير معروف: ' + acc); if (left(acc)) dL += d; else dR += d });
          expect(g, i, dL === dR, `المعادلة اختلت ${JSON.stringify(v.fx)}`); const exp = dL > 0 ? 'يزيد' : dL < 0 ? 'ينقص' : 'لا يتغير'; expect(g, i, txt.indexOf(exp) >= 0 && (dL === 0 || num(txt) === Math.abs(dL)), `أثر ${txt} والمتوقع ${exp} ${dL}`) }
        else { const e = v.A == null ? v.L + v.E : v.L == null ? v.A - v.E : v.A - v.L; expect(g, i, a === e, `معادلة ${a} ≠ ${e}`) } break }
      case 'accside': { const nat = ['أصل', 'مصروف', 'مسحوبات'].includes(LX.ACCTYPE[v.acc]) ? 'مدين' : 'دائن'; const exp = v.inc ? nat : (nat === 'مدين' ? 'دائن' : 'مدين'); expect(g, i, String(right) === exp, `جانب ${v.acc}: ${right} ≠ ${exp}`); break }
      case 'post': { const e = ruleEntry(v.fx); const isDr = v.acc in e.dr; const other = isDr ? Object.keys(e.cr)[0] : Object.keys(e.dr)[0]; const txt = String(right);
        expect(g, i, txt.indexOf(isDr ? 'المدين' : 'الدائن') >= 0 && txt.indexOf((isDr ? 'إلى حـ/ ' : 'من حـ/ ') + other) >= 0, `ترحيل ${txt}`); break }
      case 'ledger': { const b = v.dr.reduce((s, x) => s + x, 0) - v.cr.reduce((s, x) => s + x, 0); const txt = String(right);
        expect(g, i, b === 0 ? /مقفل/.test(txt) : num(txt) === Math.abs(b) && txt.indexOf(b > 0 ? 'مدين' : 'دائن') >= 0, `رصيد ${txt} ≠ ${b}`); break }
      case 'tb': { const nat = acc => ['أصل', 'مصروف', 'مسحوبات'].includes(LX.ACCTYPE[acc]) ? 1 : -1; const net = v.v.reduce((s, [acc, x]) => s + nat(acc) * x, 0);
        expect(g, i, a === net, `ميزان: رأس المال ${a} ≠ ${net}`); break }
      case 'incin': { const t = LX.ACCTYPE[v.acc]; const exp = t === 'إيراد' || /^إيراد/.test(v.acc) ? 'يدخل: إيراد' : (t === 'مصروف' || /^مصروف/.test(v.acc)) ? 'يدخل: مصروف' : 'لا يدخل';
        expect(g, i, String(right).indexOf(exp) === 0, `قائمة الدخل ${v.acc}: ${right}`); break }
      case 'inc': { let ni = 0; v.items.forEach(([acc, x]) => { if (/^إيراد/.test(acc)) ni += x; else if (/^مصروف/.test(acc)) ni -= x }); const txt = String(right);
        expect(g, i, num(txt) === Math.abs(ni) && txt.indexOf(ni >= 0 ? 'ربح' : 'خسارة') >= 0, `صافي الدخل ${txt} ≠ ${ni}`); break }
      case 'equity': expect(g, i, a === v.cap + v.ni - v.dw, `حقوق الملكية ${a}`); break
      case 'bseq': expect(g, i, a === v.ta - v.l, `ميزانية ${a}`); break
      case 'bscls': { const A = { 'البنك': 'أصل متداول', 'المدينون': 'أصل متداول', 'أوراق القبض': 'أصل متداول', 'المهمات المكتبية': 'أصل متداول', 'التأمين المدفوع مقدماً': 'أصل متداول', 'الإيرادات المستحقة': 'أصل متداول', 'الأراضي': 'أصل غير متداول', 'المباني': 'أصل غير متداول', 'السيارات': 'أصل غير متداول', 'الآلات والمعدات': 'أصل غير متداول', 'شهرة المحل': 'أصل غير ملموس', 'براءة الاختراع': 'أصل غير ملموس', 'العلامات التجارية': 'أصل غير ملموس', 'الدائنون': 'خصم متداول', 'الرواتب المستحقة': 'خصم متداول', 'الإيرادات المحصلة مقدماً': 'خصم متداول', 'أوراق الدفع قصيرة الأجل': 'خصم متداول', 'القروض طويلة الأجل': 'خصم طويل الأجل', 'رأس المال': 'حقوق ملكية', 'الأرباح المحتجزة': 'حقوق ملكية', 'الاحتياطيات': 'حقوق ملكية' };
        expect(g, i, right === A[v.acc], `تبويب ${v.acc}: ${right}`); break }
      case 'merch': { const d = v.d, e = Math.min(d.ec, d.em), NS = d.S - d.sr - d.sd, NP = d.P + d.pe - d.pr - d.pd, COGS = d.b + NP - e, GP = NS - COGS, NI = GP - d.sell - d.adm + d.oth;
        const exp = { NS, NP, COGS, GP, NI }[v.k]; expect(g, i, a === exp, `تجارية ${v.k}: ${a} ≠ ${exp}`); break }
      case 'lcm': expect(g, i, a === Math.min(v.c, v.s), `آخر المدة ${a}`); break
      case 'mcls': { const M = { 'نقل المشتريات': 'م', 'الرسوم الجمركية': 'م', 'التأمين على البضاعة المشتراة': 'م', 'عمولة وكلاء الشراء': 'م', 'نقل المبيعات للخارج': 'ب', 'الدعاية والإعلان': 'ب', 'إيجار معارض البيع': 'ب', 'عمولة وكلاء البيع': 'ب', 'الرواتب': 'إ', 'الكهرباء والمياه': 'إ', 'الهاتف والإنترنت': 'إ', 'إيراد أوراق مالية': 'أ', 'إيراد إيجار مخازن': 'أ' }[v.acc];
        const ok = { 'م': /المشتريات/, 'ب': /بيعية/, 'إ': /إدارية/, 'أ': /أخرى/ }[M].test(right); expect(g, i, ok, `تبويب تجاري ${v.acc}: ${right}`); break }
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
  ['S4 مثال الطلاب', pearson([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]), 0.8], ['L5 مثال الشمالي الغربي', 8*800+10*400+12*200+5*300+3*700, 16400], ['L5 مثال أدنى تكلفة', 3*700+4*300+10*600+6*500+8*300, 14700], ['L5 تدنئة b', 109*6/7+80*13/7, 242], ['L3 المصنع الكيماوي UCL', 136 + 2.26 * Math.sqrt(572 / 9), 154.01], ['S4 مثال المحاضرة ١', 1 - 6 * 8 / (5 * 24), 0.6], ['S4 مثال المحاضرة ٢', +(1 - 6 * 10 / (10 * 99)).toFixed(2), 0.94], ['S4 الانحدار', 3.26 + 0.36 * 11, 7.22]];
EX.forEach(([n, got, exp]) => { checked++; if (!close(got, exp, 0.005, 0.01)) fails.push(`${n}: ${got} ≠ ${exp}`) });
// أمثلة المحاسبة عبر محرك القواعد
[[['البنك', 500000], ['رأس المال', 500000]], [['الآلات', 45000], ['السيارات', 105000], ['البنك', -150000]], [['مصروف إيجار المبنى', 5000], ['البنك', -5000]], [['الصندوق', 10000], ['إيراد الخدمات', 10000]]]
  .forEach((fx, k) => { checked++; const e = ruleEntry(fx); const sd = Object.values(e.dr).reduce((s, x) => s + x, 0), sc = Object.values(e.cr).reduce((s, x) => s + x, 0); if (sd !== sc) fails.push('A6 مثال ' + k) });
// قاعدة المستويات: «للتعمق» لا يُخفي محتوى الدكتور (فقط إضافات توضيحية أو أشكال)
for (const id in LX.lessons) LX.lessons[id].units.forEach((u, i) => u.blocks.forEach(b => { if (b.more) { checked++; if (!(b.add || b.k === 'fig')) fails.push(`${id} الوحدة ${i + 1}: «للتعمق» يحتوي محتوى من المحاضرة`) } }));
// الخيارات: لا تكرار (حتى بعد حذف الوسوم والمسافات و*)، وخيار صحيح واحد فقط
for (const g in LX.gens) { const G = LX.gens[g]; for (let k = 0; k < 60; k++) { const Q = G.make(LX.rng(7000 + k)); if (!Q.o) continue; checked++;
  const norm = t => String(t).replace(/<[^>]+>/g, '').replace(/[\s*]/g, '').replace(/Z\*?=/g, 'Z=');
  const ks = Q.o.map(o => norm(o.t)); const dup = ks.find((x, i) => ks.indexOf(x) !== i); const oks = Q.o.filter(o => o.ok).length;
  if (dup !== undefined || oks !== 1) { fails.push(`${g}: ${dup !== undefined ? 'خيار مكرر «' + dup + '»' : 'عدد الصحيح ' + oks}`); break } } }
// «حل معي» يحتاج خطوات (parts) صالحة، وإلا ظهر السؤال بلا مكان للحل
for (const id in LX.lessons) LX.lessons[id].units.forEach((u, ui) => u.blocks.forEach(b => { if (b.k !== 'withme') return; const G = LX.gens[b.gen];
  for (let k = 0; k < 30; k++) { checked++; const Q = G.make(LX.rng(9000 + k)); const P = Q.parts && Q.parts.length ? Q.parts : (Q.o && Q.o.filter(x => x.ok).length === 1 ? [{ o: Q.o, a: 0 }] : []);
    const bad = !P.length ? 'بلا خطوات' : P.findIndex(p => p.o ? !(p.a >= 0 && p.a < p.o.length) : !isFinite(+p.v)) >= 0 ? 'خطوة غير صالحة' : '';
    if (bad) { fails.push(`${id} الوحدة ${ui + 1}: «حل معي» ${b.gen} ${bad}`); break } } }));
console.log(`فُحص ${checked} إجابة. أخطاء: ${fails.length}`); fails.slice(0, 25).forEach(f => console.log(' ✗', f));
process.exit(fails.length ? 1 : 0);
