// يبني ملفي PDF: المراجعة النهائية والنموذج المتوقع (Chromium)
const fs = require('fs');
const { execSync } = require('child_process');
const { chromium } = require('playwright');
const R = require('./render.js');
const B = require('./bank.js');
const C = JSON.parse(fs.readFileSync('/home/claude/maktabat-ali/acc/course.json', 'utf8'));
const OUT = '/home/claude/work/out';
fs.mkdirSync(OUT, { recursive: true });
const FONT = 'file:///home/claude/work/fonts/node_modules/@fontsource/cairo/';
const LET = ['أ', 'ب', 'ج', 'د'];
const strip = s => String(s).replace(/<[^>]+>/g, '');

const CSS = `
@page{size:A4;margin:12mm 12mm 14mm}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font-family:'Cairo',sans-serif;font-size:9.6pt;line-height:1.62;color:#1d2530;direction:rtl}
:root{--b:#8a2742;--bs:#f6e3e8;--t:#24474a;--ts:#e6efee;--g:#8e6a12;--gs:#f6edd5;--line:#d9dee3;--soft:#f5f3ee;--ok:#2c7a4c;--bad:#b03636;--bads:#fbe8e6}
h1,h2,h3,h4{margin:0;line-height:1.4}
p{margin:2px 0 5px}
b{font-weight:700}
.cover{height:268mm;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border:2.5px solid var(--b);border-radius:6mm;padding:20mm;break-after:page;position:relative}
.cover .k{font-size:14pt;color:var(--g);font-weight:700;letter-spacing:.5px}
.cover h1{font-size:34pt;color:var(--b);font-weight:800;margin:6mm 0 3mm}
.cover h2{font-size:18pt;color:var(--t);font-weight:700}
.cover .chips{display:flex;gap:3mm;flex-wrap:wrap;justify-content:center;margin:10mm 0}
.cover .chips span{border:1px solid var(--b);color:var(--b);border-radius:99px;padding:1mm 4mm;font-weight:600;font-size:10.5pt}
.cover .by{margin-top:14mm;font-size:13pt;font-weight:700;color:var(--t)}
.cover .note{font-size:9.5pt;color:#5d6b6c;max-width:130mm;margin-top:6mm}
.cover .mark{width:22mm;height:22mm;border-radius:6mm;background:var(--b);display:grid;place-items:center;margin-bottom:4mm}
.cover .mark svg{width:14mm;height:14mm;stroke:#fff;stroke-width:2.4;fill:none;stroke-linecap:round}
.toc{break-after:page}
.toc h2{font-size:18pt;color:var(--b);margin-bottom:4mm}
.toc .row{display:flex;align-items:baseline;gap:2mm;padding:1.2mm 0;border-bottom:1px dotted #c9ced3;font-size:10.5pt}
.toc .row .nm{flex:1}.toc .row .pg{font-weight:700;color:var(--b);min-width:8mm;text-align:left}
.toc .part{font-weight:800;color:var(--t);border-bottom:1.5px solid var(--t);margin-top:3mm}
.lec{break-before:auto;margin-top:7mm}
#map,#L1,#sheet,#key{break-before:page;margin-top:0}
.lec.cont{break-before:auto;margin-top:6mm}
.band{display:flex;align-items:center;gap:3mm;background:var(--b);color:#fff;border-radius:3mm;padding:2.2mm 4mm;margin-bottom:3mm;break-after:avoid}
.band .no{background:#fff;color:var(--b);border-radius:2mm;font-weight:800;padding:0 2.5mm;font-size:11pt}
.band h2{font-size:14pt;font-weight:800}
.band small{margin-inline-start:auto;font-size:9pt;opacity:.9}
h3.s{font-size:11pt;color:var(--t);border-bottom:1.5px solid var(--t);padding-bottom:.6mm;margin:4mm 0 2mm;break-after:avoid}
h3.s:first-child{margin-top:0}
h4{font-size:10pt;color:var(--b);margin:3mm 0 1mm;break-after:avoid}
ul.sum{columns:2;column-gap:7mm;margin:0;padding-inline-start:4.5mm}
ul.sum li{break-inside:avoid;margin:0 0 1.2mm}
ul.sum li::marker{color:var(--g)}
.def,.key,.warn,.eq{border-radius:2mm;padding:1.6mm 3mm;margin:2mm 0;border-inline-start:3px solid;break-inside:avoid}
.def{background:var(--ts);border-color:var(--t)}.key{background:var(--gs);border-color:var(--g)}.warn{background:var(--bads);border-color:var(--bad)}
.def .tag{display:block;font-size:8.5pt;font-weight:700;color:var(--t)}
.eq{background:var(--soft);border:1px dashed var(--b);text-align:center;font-weight:700;font-size:10.5pt}
.eq.small{font-size:9.6pt;text-align:start;font-weight:600}
.hint{color:#5d6b6c;font-size:9pt}
ol.nums,ul.dots,.sol ol,.sol ul,.rich ol,.rich ul{margin:1mm 0;padding-inline-start:5mm}
.tw{margin:2mm 0 3mm;border:1px solid var(--line);border-radius:2mm;overflow:hidden;break-inside:avoid}
.tw.big{break-inside:auto}
.tw .cap{font-weight:800;color:var(--b);padding:1.2mm 3mm;border-bottom:1px solid var(--line);font-size:10pt;background:#fff}
.tw .cap small{display:block;font-weight:600;color:#5d6b6c;font-size:8.5pt}
table{border-collapse:collapse;width:100%;font-size:9.2pt;line-height:1.5}
th{background:var(--t);color:#fff;font-weight:700;padding:1.2mm 2.2mm;text-align:start}
td{padding:1.1mm 2.2mm;border-top:1px solid var(--line);vertical-align:top}
tbody tr:nth-child(even) td{background:#fafaf8}
td.n,th.n{text-align:left;white-space:nowrap;font-variant-numeric:tabular-nums;width:1%}
tfoot td{font-weight:800;background:var(--soft);border-top:1.5px solid var(--b)}
.st tr.tot td{font-weight:800;background:var(--soft)}
.jr tbody.ent{border-top:1px solid var(--line);break-inside:avoid}
.jr tbody.ent td{border:0;padding-top:.4mm;padding-bottom:.4mm;background:#fff!important}
.jr tbody.ent tr:first-child td{padding-top:1.2mm}.jr tbody.ent tr.ex td{padding-bottom:1.2mm}
.jr td.dr,.jr .jd{color:#1d6788;font-weight:700}.jr td.cr,.jr .jc{color:#9c5418;font-weight:700}
.jr .jc{display:inline-block;padding-inline-start:6mm}.jr .sub{padding-inline-start:3mm}.jr .jc.sub{padding-inline-start:9mm}
.jr .dtm{display:inline-block;min-width:11mm;font-size:8.5pt;color:#5d6b6c;font-weight:600;margin-inline-end:2mm}
.jr tr.ex .ds{color:#5d6b6c;font-size:8.6pt;padding-inline-start:13mm}
.jr th:nth-child(3){width:100%}
.tacc{margin:2mm 0 3mm;border:1px solid var(--line);border-radius:2mm;overflow:hidden;font-size:9pt;break-inside:avoid;max-width:120mm}
.tacc .th{text-align:center;font-weight:800;padding:1mm;border-bottom:2px solid #1d2530;color:var(--b)}
.tacc .tg{display:grid;grid-template-columns:1fr 1fr}.tacc .tcol{padding:1mm 2.5mm 1.5mm}
.tacc .tcol:first-child{border-inline-end:2px solid #1d2530}
.tacc .tlab{font-size:8.2pt;font-weight:800;text-align:center;border-bottom:1px dashed var(--line);margin-bottom:.5mm}
.tacc .tr{display:flex;gap:2mm;align-items:baseline;min-height:5.2mm}
.tacc .tx{flex:1}.tacc .td{color:#5d6b6c;font-size:8pt;margin-inline-end:1.5mm}
.tacc .ta{font-weight:700;white-space:nowrap}
.tacc .tr.bal .tx,.tacc .tr.bal .ta{color:var(--b);font-weight:800}
.tacc .ttot{border-top:1px solid #1d2530;border-bottom:3px double #1d2530;text-align:left;font-weight:800;margin-top:.8mm}
.tacc .tnote{padding:1mm;text-align:center;background:var(--soft);font-weight:700}
.task{background:var(--soft);border-radius:2mm;padding:2mm 3mm;margin:1.5mm 0 2mm;break-inside:avoid}
.task b{color:var(--b)}
.ex{break-inside:auto}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 6mm}
.eqx{text-align:center;font-weight:800;background:var(--soft);border:1px dashed var(--b);border-radius:2mm;padding:1.5mm;margin:2mm 0}
ul.ops{margin:1mm 0;padding-inline-start:5mm}
.badge{display:inline-block;font-size:8pt;font-weight:700;border-radius:99px;padding:0 2.5mm;border:1px solid var(--line);color:#5d6b6c;margin-inline-start:1.5mm}
.badge.r{color:var(--ok);border-color:var(--ok)}.badge.m{color:var(--b);border-color:var(--b)}
/* ورقة الأسئلة */
.qp .q{break-inside:avoid;margin:0 0 2.6mm}
.qp .q .t{font-weight:700}
.qp .opts{display:grid;grid-template-columns:1fr 1fr;gap:.6mm 5mm;margin-top:.8mm;padding-inline-start:5mm}
.qp .opts.one{grid-template-columns:1fr}
.qp .opts span b{color:var(--b);margin-inline-end:1.5mm}
.qp .tfl{display:flex;gap:2mm;align-items:baseline;margin:0 0 1.8mm;break-inside:avoid}
.qp .tfl .br{white-space:nowrap;font-weight:700;color:#5d6b6c}
.qhead{display:flex;align-items:baseline;gap:3mm;background:var(--ts);border-radius:2mm;padding:1.5mm 3mm;margin:4mm 0 2.5mm;break-after:avoid}
.qhead h3{font-size:11.5pt;color:var(--t)}
.qhead span{font-size:9pt;color:#5d6b6c}
.lines{border-bottom:1px dotted #9aa;height:6.5mm}
.key-t td:first-child{font-weight:800;color:var(--b);white-space:nowrap;width:1%}
.small{font-size:8.6pt;color:#5d6b6c}
.pm{color:var(--b);font-size:1px;position:absolute}
`;

const head = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">${[400, 600, 700, 800].map(w => `<link rel="stylesheet" href="${FONT}${w}.css">`).join('')}<style>${CSS}</style></head><body>`;
const mark = '<div class="mark"><svg viewBox="0 0 24 24"><path d="M4 7h16M12 7v12"/></svg></div>';

function block(b) {
  if (b.k === 'html') return `<div class="rich">${b.v}</div>`;
  if (b.k === 'table') return R.table(b.head, b.rows, b.foot, b.cap);
  if (b.k === 'journal') return R.journal(b.rows);
  if (b.k === 'tacc') return R.tacc(b);
  return '';
}

// ───────── المراجعة النهائية ─────────
function reviewHTML(pages) {
  const pg = id => pages && pages[id] ? pages[id] : '';
  const units = C.units;
  let toc = `<section class="toc"><h2>الفهرس</h2><div class="row"><span class="nm">خريطة الاختبار النهائي ونمط الأسئلة</span><span class="pg">${pg('map')}</span></div>`;
  for (const u of units) {
    toc += `<div class="row part"><span class="nm">${u.name}</span></div>`;
    for (const n of u.lectures) { const L = C.lectures[n - 1]; toc += `<div class="row"><span class="nm">المحاضرة ${n}: ${L.title}</span><span class="pg">${pg('L' + n)}</span></div>`; }
  }
  toc += `<div class="row part"><span class="nm">في الختام</span></div><div class="row"><span class="nm">ورقة القواعد والقوانين في صفحة</span><span class="pg">${pg('sheet')}</span></div></section>`;

  const cover = `<section class="cover">${mark}<div class="k">مبادئ المحاسبة</div><h1>المراجعة النهائية</h1><h2>المنهج كاملاً: المحاضرات من 1 إلى 15</h2>
   <div class="chips"><span>خلاصة كل محاضرة</span><span>الجداول والقواعد</span><span>تعريفات للحفظ</span><span>أمثلة المقرر محلولة</span><span>القيود والقوائم</span></div>
   <div class="note">مرتبة حسب محاضرات المقرر. يرافقها «النموذج المتوقع للنهائي» بالحل، و«بنك النهائي» التفاعلي في مكتبتي الدراسية.</div>
   <div class="by">إعداد ومراجعة: علي حريصي</div></section>`;

  const map = `<section class="lec" id="map"><div class="band"><span class="no">★</span><h2>خريطة الاختبار النهائي ونمط الأسئلة</h2><span class="pm">QQmapQQ</span></div>
  <h3 class="s">شكل الأسئلة المتوقع</h3>
  ${R.table(['الجزء', 'المطلوب', 'من أين يأتي؟'], [
    ['مقالي', 'عرّف، اذكر، قارن، علّل (يُقبل أسلوبك إذا اكتمل المعنى)', 'قائمة مراجعة المقرر: المحاسبة وفروعها، المحاسبة المالية، قائمة الدخل، الأصول غير الملموسة، مبدأ المقابلة، الخصائص، المستفيدون، الوظائف، الإيرادات، المركز المالي، الأهداف'],
    ['اختيار من متعدد', 'تعريف ← اسمه، أو قيد ← صيغته، أو معادلة ← الحد الناقص', 'مراجعة المقرر (24 سؤالاً) + أسئلة النصفي، ومنها أسئلة المنشآت التجارية (13–14)'],
    ['صح وخطأ', 'عبارات مطلقة، وإشارات معادلات، وتعريفات معدّلة', 'مراجعة المقرر (28 عبارة) + النصفي'],
    ['عملي', 'قيود يومية (4–6 عمليات) + حساب أستاذ واحد، أو قائمة دخل ومركز مالي من ميزان مراجعة، أو قائمة دخل تجارية', 'أمثلة المقرر: عصام، السلام، نادي اللياقة، نجران، الفالح، جدة، الكوثر']])}
  <p class="small">في الاختبار النصفي جاءت 4 أسئلة بواقع 5 درجات لكل سؤال. عدد الأسئلة والدرجات في النهائي قد يختلف، وقد يتحول سؤال اختيار إلى مقالي أو العكس؛ لذلك افهم القاعدة لا شكل السؤال.</p>
  <h3 class="s">أنماط تتكرر وفخاخها</h3>
  ${R.table(['النمط', 'كيف تتعامل معه'], [
    ['تعريف لا يوجد اسمه بين الخيارات', 'الإجابة «لا شيء مما سبق» (مثال: تعريف المحاسبة المالية والخيارات: الحكومية، الإدارية، الضرائب).'],
    ['كلمات مطلقة: الوحيد، تقتصر، نهائياً، فقط', 'العبارة غالباً <b>خطأ</b>: «الإدارة هي المستفيد الوحيد» خطأ.'],
    ['إشارة المعادلة', 'الصحيح فقط: الأصول = الخصوم + حقوق الملكية، أو حقوق الملكية = الأصول − الخصوم. نقل حد للطرف الآخر يغيّر إشارته.'],
    ['(أ، ب) معاً / جميع ما سبق', 'تأكد أن كل خيار صحيح منفرداً. التقسيم القانوني للمنشآت اعتُمدت إجابته (أ، ب) معاً.'],
    ['خطأ مطبعي في خيار', 'ليس فخاً؛ احكم على المعنى (قيد «من… من…» في النصفي كان هو الصحيح).'],
    ['عملية غير مالية', 'تعيين موظف أو اتفاق لم يُنفذ ← <b>لا قيد</b>.'],
    ['مفاتيح القيود', 'نقداً = الصندوق · بشيك = البنك · شراء على الحساب = الدائنون · بيع/خدمة على الحساب = المدينون · كمبيالة مستلمة = أوراق القبض · شراء بضاعة = المشتريات.'],
    ['قائمة الدخل', 'المسحوبات والأصول والخصوم ورأس المال لا تدخلها. والمسحوبات تُطرح من حقوق الملكية في المركز المالي.'],
    ['القائمة التجارية', 'صافي المبيعات ← صافي المشتريات ← تكلفة المبيعات ← مجمل الربح ← صافي الدخل. بضاعة آخر المدة بالأقل، ونقل المبيعات مصروف بيعي.']])}
  </section>`;

  let lecs = '';
  for (const L of C.lectures) {
    const unit = units.find(u => u.lectures.includes(L.n));
    let h = `<section class="lec" id="L${L.n}"><div class="band"><span class="no">${L.n}</span><h2>${L.title}</h2><small>${unit.name}</small><span class="pm">QQL${L.n}QQ</span></div>`;
    h += `<h3 class="s">الخلاصة</h3><ul class="sum">${L.summary.map(s => `<li>${s}</li>`).join('')}</ul>`;
    // الجداول والصناديق المهمة من الشرح
    let core = '', firstCol = '';
    for (const s of L.explain) {
      let part = '';
      for (const b of s.b) {
        if (b.k === 'table') { part += block(b); firstCol += ' ' + b.rows.map(r => strip(r[0])).join(' '); }
        else if (b.k === 'journal') part += block(b);
        else if (b.k === 'html') {
          const keep = (b.v.match(/<div class="(def|key|warn|eq|eq small)"[\s\S]*?<\/div>|<ol class="nums">[\s\S]*?<\/ol>|<ul class="dots">[\s\S]*?<\/ul>/g) || []).join('');
          if (keep) part += `<div class="rich">${keep}</div>`;
        }
      }
      if (part) core += `<h4>${s.h}</h4>${part}`;
    }
    if (core) h += `<h3 class="s">القواعد والجداول</h3>${core}`;
    const norm = t => strip(t).replace(/^(فرض|مبدأ)\s+/, '').trim();
    const cards = L.cards.filter(c => !firstCol.includes(norm(c[0])));
    if (cards.length) h += `<h3 class="s">تعريفات للحفظ</h3>${R.table(['المصطلح', 'المعنى'], cards.map(c => [`<b>${c[0]}</b>`, c[1]]))}`;
    const pick = { 5: [0], 7: [1], 8: [0], 9: [0], 10: [0], 11: [0], 12: [0], 13: [0], 14: [0], 15: [0] }[L.n] || [];
    for (const i of pick) {
      const e = L.examples[i];
      h += `<div style="break-inside:avoid"><h3 class="s">مثال المقرر محلولاً: ${e.title}</h3><div class="task"><b>المعطيات:</b> ${e.problem}</div>${block(e.b[0])}</div>${e.b.slice(1).map(block).join('')}`;
    }
    lecs += h + '</section>';
  }

  const sheet = `<section class="lec" id="sheet"><div class="band"><span class="no">∑</span><h2>ورقة القواعد والقوانين في صفحة</h2><span class="pm">QQsheetQQ</span></div>
  <div class="grid2"><div>
  <h4>المعادلة المحاسبية</h4><div class="eq">الأصول = الخصوم + حقوق الملكية</div><div class="eq small">الموسعة: الأصول + المصروفات = الخصوم + حقوق الملكية + الإيرادات</div><div class="eq small">حقوق الملكية = الأصول − الخصوم</div>
  <h4>قواعد المدين والدائن</h4>${R.table(['الحساب', 'يزيد', 'ينقص'], [['الأصول · المصروفات · المسحوبات', 'مدين', 'دائن'], ['الخصوم · حقوق الملكية · الإيرادات', 'دائن', 'مدين']])}
  <h4>من الكلمة إلى الحساب</h4>${R.table(['في نص العملية', 'الحساب'], [['نقداً', 'الصندوق'], ['بشيك / الحساب الجاري', 'البنك'], ['شراء على الحساب', 'الدائنون (المورد)'], ['بيع أو خدمة على الحساب', 'المدينون (العميل)'], ['كمبيالة مستلمة / مدفوعة', 'أوراق القبض / أوراق الدفع'], ['شراء بضاعة / بيعها', 'المشتريات / المبيعات'], ['تعيين موظف، اتفاق لم يُنفذ', 'لا قيد']])}
  <h4>الترصيد</h4><p>اجمع الجانبين ← الفرق «رصيد مرحل» في <b>الجانب الأصغر</b> داخل الحساب ← «رصيد منقول» في <b>الجانب الأكبر</b> أول الفترة التالية. تساوي الجانبين = حساب مقفل.</p>
  </div><div>
  <h4>قائمة الدخل (خدمية)</h4><div class="eq small">صافي الدخل = الإيرادات − المصروفات</div>
  <h4>قائمة المركز المالي</h4><div class="eq small">الأصول (متداولة + ثابتة) = الخصوم + (رأس المال + صافي الدخل − المسحوبات)</div>
  <h4>قائمة الدخل التجارية</h4>
  <div class="eq small">صافي المبيعات = المبيعات − مردودات ومسموحات المبيعات − الخصم المسموح به</div>
  <div class="eq small">تكلفة المشتريات = المشتريات + مصروفات المشتريات − مردودات ومسموحات المشتريات − الخصم المكتسب</div>
  <div class="eq small">تكلفة المبيعات = بضاعة أول المدة + تكلفة المشتريات − بضاعة آخر المدة (الأقل من التكلفة والسوق)</div>
  <div class="eq small">مجمل الربح = صافي المبيعات − تكلفة المبيعات</div>
  <div class="eq small">صافي الدخل = مجمل الربح − (البيعية + الإدارية) + الإيرادات الأخرى</div>
  <h4>قيود البضاعة</h4>${R.table(['العملية', 'المدين', 'الدائن'], [['شراء بضاعة', 'المشتريات', 'الصندوق / البنك / الدائنون'], ['بيع بضاعة', 'الصندوق / البنك / المدينون / أوراق القبض', 'المبيعات'], ['مردودات مشتريات', 'الدائنون (أو البنك)', 'مردودات ومسموحات المشتريات'], ['مردودات مبيعات', 'مردودات ومسموحات المبيعات', 'المدينون (أو البنك)'], ['سداد للمورد بخصم', 'الدائنون', 'البنك + الخصم المكتسب'], ['تحصيل من عميل بخصم', 'البنك + الخصم المسموح به', 'المدينون']])}
  <p class="small">الخصم التجاري لا يُسجَّل؛ القيد بالقيمة الصافية.</p>
  </div></div></section>`;

  return head + cover + toc + map + lecs + sheet + '</body></html>';
}

// ───────── النموذج المتوقع ─────────
function expectedHTML() {
  const mc = B.EXP.mc.map(i => B.MC[i]), tf = B.EXP.tf.map(i => B.TF[i]);
  const ess = B.EXP.ess.map(i => B.ESS[i]), pr = B.EXP.prac.map(i => B.ESS[i]);
  const longOpt = q => q.o.some(o => o.length > 34);
  const paper = `<section class="cover" style="height:auto;min-height:0;padding:10mm;margin-bottom:5mm;break-after:auto">${mark}<div class="k">مبادئ المحاسبة · المحاضرات 1–15</div><h1 style="font-size:24pt;margin:2mm 0">النموذج المتوقع للاختبار النهائي</h1>
    <div class="note" style="margin-top:2mm">نموذج تدريبي مبني على مراجعة المقرر ونمط الاختبار النصفي، وليس ورقة الاختبار. حلّه في 60 دقيقة دون النظر إلى الحل، ثم صحّح من «نموذج الإجابة» في آخر الملف.</div>
    <div class="by" style="margin-top:4mm;font-size:11pt">إعداد ومراجعة: علي حريصي</div></section>
  <div class="qp">
  <div class="qhead"><h3>السؤال الأول: أجب عن الأسئلة التالية</h3><span>مقالي</span></div>
  ${ess.map((e, k) => `<div class="q"><span class="t">${k + 1}) ${e.q}</span><div class="lines"></div><div class="lines"></div><div class="lines"></div></div>`).join('')}
  <div class="qhead"><h3>السؤال الثاني: اختر الإجابة الصحيحة</h3><span>اختيار من متعدد</span></div>
  ${mc.map((q, k) => `<div class="q"><span class="t">(${k + 1}) ${q.q}</span><div class="opts ${longOpt(q) ? 'one' : ''}">${q.o.map((o, j) => `<span><b>(${LET[j]})</b>${o}</span>`).join('')}</div></div>`).join('')}
  <div class="qhead"><h3>السؤال الثالث: ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام الخاطئة</h3><span>صح وخطأ</span></div>
  ${tf.map((q, k) => `<div class="tfl"><span>${k + 1})</span><span style="flex:1">${q.q}</span><span class="br">(&nbsp;&nbsp;&nbsp;&nbsp;)</span></div>`).join('')}
  <div class="qhead"><h3>السؤال الرابع: مسائل عملية</h3><span>تطبيقي</span></div>
  ${pr.map((e, k) => `<div class="q"><b>(${LET[k]})</b> ${e.q}</div>`).join('<div style="height:4mm"></div>')}
  </div>`;
  const key = `<section class="lec" id="key"><div class="band"><span class="no">✓</span><h2>نموذج الإجابة</h2></div>
  <h3 class="s">السؤال الأول: المقالي</h3>${ess.map((e, k) => `<h4>${k + 1}) ${e.q}</h4><div class="sol">${e.h}</div>`).join('')}
  <h3 class="s">السؤال الثاني: الاختيار من متعدد</h3>${R.table(['س', 'الإجابة', 'التعليل'], mc.map((q, k) => [String(k + 1), `(${LET[q.a]}) ${q.o[q.a]}`, q.e])).replace('<table class="gt">', '<table class="gt key-t">')}
  <h3 class="s">السؤال الثالث: الصح والخطأ</h3>${R.table(['س', 'الإجابة', 'التعليل'], tf.map((q, k) => [String(k + 1), q.a === 0 ? '✓ صح' : '✗ خطأ', q.e.replace(/^العبارة (صحيحة|خاطئة)\.\s*/, '') || '—'])).replace('<table class="gt">', '<table class="gt key-t">')}
  <h3 class="s">السؤال الرابع: المسائل العملية</h3>${pr.map((e, k) => `<h4>(${LET[k]})</h4><div class="sol">${e.h}</div>`).join('')}
  </section>`;
  return head + paper + key + '</body></html>';
}

async function pdf(html, file, browser) {
  const tmp = `${OUT}/${file}.html`;
  fs.writeFileSync(tmp, html);
  const p = await browser.newPage();
  await p.goto('file://' + tmp, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: `${OUT}/${file}.pdf`, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<div></div>', footerTemplate: '<div style="width:100%;text-align:center;font-size:8px;color:#888;font-family:sans-serif"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
  await p.close();
  return `${OUT}/${file}.pdf`;
}
function findPages(file, ids) {
  const n = +execSync(`pdfinfo "${file}" | awk '/Pages/{print $2}'`).toString().trim();
  const pages = {};
  for (let i = 3; i <= n; i++) {
    const t = execSync(`pdftotext -f ${i} -l ${i} "${file}" -`).toString().replace(/\s+/g, ' ');
    for (const [id, needle] of ids) if (!pages[id] && t.includes(needle)) pages[id] = i;
  }
  return pages;
}

(async () => {
  const browser = await chromium.launch();
  // المراجعة: تمريرتان لأرقام الفهرس
  let f = await pdf(reviewHTML(null), 'final-review', browser);
  const n = +execSync(`pdfinfo "${f}" | awk '/Pages/{print $2}'`).toString().trim(); const pages = {};
  for (let i = 1; i <= n; i++) { const t = execSync(`pdftotext -f ${i} -l ${i} "${f}" -`).toString(); for (const m of t.matchAll(/QQ(\w+)QQ/g)) if (!pages[m[1]]) pages[m[1]] = i; }
  f = await pdf(reviewHTML(pages), 'final-review', browser);
  console.log('review', n, 'pages', JSON.stringify(pages));
  const g = await pdf(expectedHTML(), 'final-expected', browser);
  console.log('expected', execSync(`pdfinfo "${g}" | awk '/Pages/{print $2}'`).toString().trim(), 'pages');
  await browser.close();
})();
