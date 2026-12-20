// ملف الأسئلة المقالية PDF (المحاضرات 1–15) بنفس تنسيق المراجعة النهائية
const fs = require('fs');
const { chromium } = require('playwright');
const R = require('./render.js');
const src = fs.readFileSync(__dirname + '/build_pdf.js', 'utf8');
const CSS = src.slice(src.indexOf('const CSS = `') + 13, src.indexOf('`;', src.indexOf('const CSS = `')));
const C = JSON.parse(fs.readFileSync('/home/claude/maktabat-ali/acc/course.json', 'utf8'));
const FONT = 'file:///home/claude/work/fonts/node_modules/@fontsource/cairo/';
const OUT = process.argv[2] || '/home/claude/work/out/final-essays.pdf';
const EXTRA_STAR = ['عرّف قائمة المركز المالي.', 'اذكر مكونات (عناصر) قائمة المركز المالي.', 'اذكر معادلات قائمة الدخل في المنشأة التجارية.', 'قارن بين الخصم التجاري والخصم النقدي.', 'اذكر القوائم المالية الأساسية.', 'ما المقصود بالقوائم المالية؟'];
const strip = s => String(s).replace(/<[^>]+>/g, '');
const secs = C.essays.map(s => ({ title: s.title, items: s.items.map(it => Object.assign({}, it, { star: it.star || EXTRA_STAR.some(x => strip(it.q).startsWith(x)) })) }));
const total = secs.reduce((a, s) => a + s.items.length, 0), stars = secs.reduce((a, s) => a + s.items.filter(i => i.star).length, 0);
const ans = it => it.a.map(x => x.table ? R.table(x.table[0], x.table.slice(1)) : x.li ? `<li>${x.li}</li>` : `<p>${x.p}</p>`).join('').replace(/(<li>[\s\S]*?<\/li>)+/g, m => `<ol>${m}</ol>`);
const extra = `
.qa{break-inside:avoid;margin:0 0 3mm}
.qa .qq{background:#f6e3e8;border-inline-start:3px solid var(--b);border-radius:1.5mm;padding:1.2mm 3mm;font-weight:700;color:var(--t);break-after:avoid}
.qa .qq .no{color:var(--g);font-weight:800;margin-inline-end:1.5mm}
.qa .qq .ty{color:#5d6b6c;font-weight:600;font-size:8.5pt;margin-inline-end:1.5mm}
.qa .qq .st{color:var(--g)}
.qa .aa{padding:1mm 3mm 0}
.qa .aa>p:first-child::before{content:"ج: ";color:var(--g);font-weight:800}
.qa .aa ol{margin:.5mm 0;padding-inline-start:6mm}
.secb{margin-top:6mm}
.secb:first-of-type{margin-top:0}
.howto li{margin-bottom:1mm}`;
let body = `<section class="cover"><div class="mark"><svg viewBox="0 0 24 24"><path d="M4 7h16M12 7v12"/></svg></div><div class="k">مبادئ المحاسبة</div><h1>الأسئلة المقالية</h1><h2>بإجاباتها النموذجية · للاختبار النهائي</h2>
<div class="chips"><span>عرّف</span><span>اذكر وعدّد</span><span>وضّح واشرح</span><span>قارن</span><span>علّل</span></div>
<div class="note">النطاق: المحاضرات من 1 إلى 15 · ${total} سؤالاً، منها ${stars} سؤالاً عليها علامة ★</div><div class="by">إعداد ومراجعة: علي حريصي</div></section>
<section><div class="band"><span class="no">؟</span><h2>طريقة الاستخدام</h2></div><ul class="howto dots">
<li><b>★</b> = سؤال ورد في قائمة مراجعة المقرر أو تكرر في المراجعات، أو صيغة مقالية متوقعة لأسئلة الاختيار في المحاضرات 10–15؛ فابدأ به.</li>
<li>الإجابات بصياغة المقرر، ويُقبل التعبير بأسلوبك إذا اكتمل المعنى، مع الحرص على الكلمات الأساسية (المكتوبة بخط عريض).</li>
<li>أي سؤال اختيار أو صح وخطأ قد يأتي مقالياً والعكس، فهذه القائمة تغطي أيضاً معاني أسئلة الاختيار.</li>
<li>المسائل العملية (القيود والقوائم) في «النموذج المتوقع» و«بنك النهائي» التفاعلي.</li>
<li>غطِّ الإجابة واختبر نفسك، ثم اكشفها وصحّح.</li></ul>
<h3 class="s">توزيع الأسئلة على المحاضرات</h3>${R.table(['المحاضرات', 'عدد الأسئلة', 'منها ★'], [...secs.map(s => [s.title.split(':')[0], String(s.items.length), String(s.items.filter(i => i.star).length)])], ['الإجمالي', String(total), String(stars)])}</section>`;
let n = 0;
secs.forEach((s, si) => {
  body += `<section class="secb" ><div class="band"><h2>${s.title}</h2></div>`;
  s.items.forEach(it => { n++; body += `<div class="qa"><div class="qq"><span class="no">س${n}</span><span class="ty">[${it.t}]</span>${it.star ? '<span class="st">★ </span>' : ''}${it.q}</div><div class="aa">${ans(it)}</div></div>`; });
  body += '</section>';
});
const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">${[400, 600, 700, 800].map(w => `<link rel="stylesheet" href="${FONT}${w}.css">`).join('')}<style>${CSS}${extra}</style></head><body>${body}</body></html>`;
(async () => {
  const tmp = '/home/claude/work/out/final-essays.html'; fs.writeFileSync(tmp, html);
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + tmp, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<div></div>', footerTemplate: '<div style="width:100%;text-align:center;font-size:8px;color:#888;font-family:sans-serif"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
  await b.close(); console.log('ok', n, 'questions', stars, 'stars');
})();
