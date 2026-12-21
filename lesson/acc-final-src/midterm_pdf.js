// أسئلة الاختبار النصفي الفعلية (20 سؤالاً) مع الإجابات والتعليل
const fs = require('fs');
const { chromium } = require('playwright');
const src = fs.readFileSync(__dirname + '/build_pdf.js', 'utf8');
const CSS = src.slice(src.indexOf('const CSS = `') + 13, src.indexOf('`;', src.indexOf('const CSS = `')));
const FONT = 'file:///home/claude/work/fonts/node_modules/@fontsource/cairo/';
const OUT = process.argv[2] || '/home/claude/work/out/midterm.pdf';
const L = ['A', 'B', 'C', 'D'];
const E = (d, c) => `<span class="e"><span class="d">${d}</span><span class="c">${c}</span></span>`; // قيد بسطرين
const MC = [
  ['فرع المحاسبة الذي يهتم بتحليل وتسجيل العمليات المالية وتلخيصها بهدف تقديم المعلومات للأطراف الخارجية والداخلية', ['المحاسبة الحكومية', 'المحاسبة الإدارية', 'محاسبة الضرائب', 'لا شيء مما سبق'], 3, 'هذا تعريف <b>المحاسبة المالية</b>، وهي غير موجودة بين الخيارات ← لا شيء مما سبق.', 1],
  ['فرض …… ينص على أن المنشأة وُجدت لتستمر في عملياتها لفترة من الزمن تكفي لإنجاز تعهداتها الموجودة', ['فرض الاستمرارية', 'فرض القياس النقدي', 'فرض الوحدة المحاسبية', 'جميع ما سبق'], 0, 'كلمة السر «تكفي لإنجاز تعهداتها» ← الاستمرارية.', 2],
  ['وفقاً لقواعد المدين والدائن، أي من العبارات التالية يُعد صحيحاً؟', ['الزيادة تجعل الأصول دائنة', 'الزيادة تجعل الخصوم دائنة', 'النقص يجعل الأصول دائنة', '(ب، ج) معاً'], 3, 'الخصوم تزيد في الجانب الدائن، والأصول تنقص في الجانب الدائن؛ فـ B وC صحيحتان، أما A فخطأ (الأصول تزيد مدينة).', 5],
  ['قائمة …… هي تقرير لتقييم أداء المنشأة عن طريق مقابلة الإيرادات بالمصروفات خلال فترة زمنية معينة', ['الدخل', 'المركز المالي', 'التدفقات النقدية', 'لا شيء مما سبق'], 0, 'مقابلة الإيرادات بالمصروفات خلال فترة ← قائمة الدخل.', 10],
  ['…… سجل يحتوي على الحسابات المستقلة للعمليات المالية التي سبق تسجيلها في دفتر اليومية', ['دفتر الأستاذ', 'دفتر اليومية', 'قيود اليومية', 'لا شيء مما سبق'], 0, '«الحسابات المستقلة» ← دفتر الأستاذ.', 8],
  ['بدأت المنشأة أعمالها برأسمال قدره 500,000 ريال أُودع في الصندوق', [E('500,000 من حـ/ رأس المال', '500,000 إلى حـ/ البنك'), E('500,000 منحـ/ الصندوق', '500,000 منحـ/ رأس المال'), E('500,000 منحـ/ البنك', '500,000 إلى حـ/ الصندوق'), 'لا شيء مما سبق'], 1, 'الصندوق مدين ورأس المال دائن. في الخيار B خطأ مطبعي («من… من…» بدل «من… إلى…»)، ومع ذلك كان هو الإجابة المعتمدة: <b>الخطأ المطبعي ليس فخاً</b>.', 7],
  ['اشترت المنشأة سيارة بمبلغ 100,000 ريال نقداً', [E('100,000 من حـ/ السيارة', '100,000 إلى حـ/ الصندوق'), E('100,000 من حـ/ البنك', '100,000 إلى حـ/ السيارة'), E('100,000 من حـ/ السيارة', '100,000 إلى حـ/ البنك'), 'لا شيء مما سبق'], 0, '«نقداً» = الصندوق؛ السيارة (أصل) زادت ← مدين، والصندوق نقص ← دائن.', 6],
  ['قامت المنشأة بسحب مبلغ 20,000 ريال من البنك وأودعته في الصندوق', [E('20,000 من حـ/ الصندوق', '20,000 إلى حـ/ البنك'), E('20,000 من حـ/ البنك', '20,000 إلى حـ/ الصندوق'), 'جميع ما سبق صحيح', 'جميع ما سبق خطأ'], 0, 'الصندوق زاد ← مدين، والبنك نقص ← دائن.', 6],
  ['اشترت المؤسسة عدداً وآلات بمبلغ 50,000 ريال نقداً', [E('50,000 من حـ/ عدد وآلات', '50,000 إلى حـ/ البنك'), E('50,000 من حـ/ البنك', '50,000 إلى حـ/ عدد وآلات'), E('50,000 من حـ/ عدد وآلات', '50,000 إلى حـ/ الصندوق'), 'لا شيء مما سبق'], 2, 'انتبه: «نقداً» = الصندوق وليس البنك، فالخيار A فخ.', 6],
  ['اشترت المؤسسة أثاثاً من محلات الهدى بمبلغ 60,000 ريال، حيث سددت نصفها بشيك والباقي على الحساب', [E('60,000 من حـ/ أثاث', '60,000 إلى حـ/ البنك'), E('60,000 من حـ/ أثاث', '60,000 إلى حـ/ الصندوق'), 'من مذكورين: 30,000 حـ/ البنك، 30,000 حـ/ الصندوق<br>60,000 إلى حـ/ الأثاث', '60,000 من حـ/ أثاث<br>إلى مذكورين: 30,000 حـ/ البنك، 30,000 حـ/ الصندوق'], 3, 'الأثاث مدين، والدائن طرفان ← «إلى مذكورين»، وD هو الخيار الوحيد بهذه الصيغة. <span class="small">ملاحظة: علمياً الباقي على الحساب يُسجَّل في حـ/ محلات الهدى (الدائنين) لا الصندوق.</span>', 7],
];
const TF = [
  ['تقتصر أهداف المحاسبة على تحديد المركز المالي للمنشأة في نهاية الفترة الزمنية.', false, 'كلمة «تقتصر» فخ؛ للمحاسبة خمسة أهداف (نتيجة الأعمال، المركز المالي، التخطيط، الرقابة، الاحتفاظ بالسجلات).', 1],
  ['لابد أن يكون هناك مستند مثل شيك أو فاتورة كدليل قاطع لإثبات حدوث العمليات لتسجيلها في الدفاتر.', true, 'المستندات مصادر القيود والدليل الموضوعي على حدوث العملية.', 6],
  ['يُقصد بمبدأ التكلفة التاريخية أن المعاملة المالية تُثبت بالقيمة الفعلية التي استُخدمت أثناء التبادل.', true, 'تعريف التكلفة التاريخية بنصه.', 2],
  ['تنص المعادلة المحاسبية على أن: الأصول = حقوق الملكية ـــ الالتزامات.', false, 'الإشارة بين الحدين سالبة، والصحيح: الأصول = الالتزامات <b>+</b> حقوق الملكية (أو حقوق الملكية = الأصول − الالتزامات). نقل الحد للطرف الآخر يغيّر إشارته.', 4],
  ['الدورة المحاسبية هي المراحل التي تمر بها كل عملية مالية في المنشأة.', true, 'مستند ← تحليل ← يومية ← أستاذ ← ترصيد ← ميزان ← قوائم.', 7],
  ['تُعد «المحاسبة» عملية روتينية تقتصر على تسجيل العمليات اليومية أولاً بأول.', false, 'هذا وصف <b>إمساك الدفاتر</b>، والمحاسبة أشمل منه.', 1],
  ['الأصول الثابتة هي كل ما تملكه المنشأة ويتم تداوله مع الغير.', false, 'الأصول الثابتة تُقتنى للاستخدام في النشاط لا للتداول وإعادة البيع.', 3],
  ['إذا وُجد أكثر من حساب في أحد جانبي القيد يكون القيد مركباً وتظهر كلمة «مذكورين».', true, '«من مذكورين» عند تعدد المدين، و«إلى مذكورين» عند تعدد الدائن.', 6],
  ['تعتبر مهمة المحاسب مختلفة تماماً عن مهمة ماسك الدفاتر.', true, 'ماسك الدفاتر يسجّل العمليات فقط، والمحاسبة أشمل (تحديد وقياس وتسجيل وتوصيل).', 1],
  ['من أمثلة الأصول المتداولة: الأثاث والسيارات والعدد والآلات.', false, 'هذه أصول <b>ثابتة</b>؛ المتداولة مثل البنك والصندوق والمدينين والبضاعة.', 3],
];
const extra = `
.mq{break-inside:avoid;border:1px solid var(--line);border-radius:2mm;padding:2mm 3mm;margin:0 0 2.6mm}
.mq .qt{font-weight:700}.mq .qt .no{color:var(--b);font-weight:800;margin-inline-end:1.5mm}
.mq .lec{float:left;font-size:8pt;color:#5d6b6c;border:1px solid var(--line);border-radius:99px;padding:0 2mm}
.mq .op{display:grid;grid-template-columns:1fr 1fr;gap:1mm 4mm;margin:1.5mm 0 1.2mm}
.mq .op div{display:flex;gap:2mm;align-items:center;padding:.8mm 2mm;border-radius:1.5mm;background:#fafaf8;border:1px solid transparent}
.mq .op div b{color:#5d6b6c;min-width:4mm}
.mq .op div.ok{background:#e1f1e6;border-color:#2c7a4c;font-weight:700}
.mq .op div.ok b{color:#2c7a4c}
.mq .op div.ok::after{content:"✓";margin-inline-start:auto;color:#2c7a4c;font-weight:800}
.e{display:inline-flex;flex-direction:column;line-height:1.45}.e .c{padding-inline-start:5mm}
.why{background:var(--soft);border-radius:1.5mm;padding:1mm 2.5mm;font-size:9pt}
.why::before{content:"التعليل: ";font-weight:800;color:var(--t)}
.tfa{display:inline-block;font-weight:800;border-radius:99px;padding:0 3mm;margin:1mm 0;font-size:9.5pt}
.tfa.t{background:#e1f1e6;color:#2c7a4c}.tfa.f{background:#fbe8e6;color:#b03636}
.head{display:flex;align-items:center;gap:4mm;border:2px solid var(--b);border-radius:3mm;padding:3mm 5mm;margin-bottom:4mm}
.head .mark{width:14mm;height:14mm;border-radius:3.5mm;background:var(--b);display:grid;place-items:center;flex:none}
.head .mark svg{width:9mm;height:9mm;stroke:#fff;stroke-width:2.4;fill:none;stroke-linecap:round}
.head h1{font-size:18pt;color:var(--b);font-weight:800}
.head p{margin:0;color:#5d6b6c;font-size:9.5pt}
.head .by{margin-inline-start:auto;font-weight:700;color:var(--t);font-size:10pt;white-space:nowrap}
.keyline{display:grid;grid-template-columns:repeat(10,1fr);gap:1mm;margin:1mm 0 3mm;text-align:center;font-size:9pt}
.keyline span{border:1px solid var(--line);border-radius:1.5mm;padding:.5mm 0}
.keyline span b{display:block;color:var(--b)}`;
let h = `<div class="head"><div class="mark"><svg viewBox="0 0 24 24"><path d="M4 7h16M12 7v12"/></svg></div><div><h1>أسئلة الاختبار النصفي مع الإجابات</h1><p>مبادئ المحاسبة · المحاضرات 1–10 · 20 سؤالاً: 10 اختيار من متعدد و10 صح وخطأ (درجة لكل سؤال)</p></div><div class="by">إعداد ومراجعة: علي حريصي</div></div>
<h3 class="s">مفتاح الإجابات السريع</h3>
<div class="keyline">${MC.map((q, i) => `<span>س${i + 1}<b>${L[q[2]]}</b></span>`).join('')}</div>
<div class="keyline">${TF.map((q, i) => `<span>س${i + 11}<b>${q[1] ? '✓ صح' : '✗ خطأ'}</b></span>`).join('')}</div>
<div class="band"><span class="no">1</span><h2>أولاً: الاختيار من متعدد</h2><small>الأسئلة 1–10</small></div>`;
MC.forEach((q, i) => { h += `<div class="mq"><span class="lec">المحاضرة ${q[4]}</span><div class="qt"><span class="no">سؤال ${i + 1}</span>${q[0]}</div><div class="op">${q[1].map((o, j) => `<div class="${j === q[2] ? 'ok' : ''}"><b>${L[j]}.</b><span>${o}</span></div>`).join('')}</div><div class="why">${q[3]}</div></div>`; });
h += `<div class="band" style="margin-top:4mm"><span class="no">2</span><h2>ثانياً: الصح والخطأ</h2><small>الأسئلة 11–20</small></div>`;
TF.forEach((q, i) => { h += `<div class="mq"><span class="lec">المحاضرة ${q[3]}</span><div class="qt"><span class="no">سؤال ${i + 11}</span>${q[0]}</div><span class="tfa ${q[1] ? 't' : 'f'}">${q[1] ? '✓ صحيح' : '✗ خطأ'}</span><div class="why">${q[2]}</div></div>`; });
h += `<div class="key" style="margin-top:3mm"><b>للنهائي:</b> هذه الأسئلة من بنك أسئلة المقرر، وأغلبها موجود في «بنك أسئلة الاختبار النهائي» بوسم «من الاختبار النصفي» أو «من مراجعة المقرر»؛ فراجع أنماطها: تعريف بلا اسم ← لا شيء مما سبق، و«تقتصر» فخ، وإشارة المعادلة، و«نقداً» = الصندوق.</div>`;
const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">${[400, 600, 700, 800].map(w => `<link rel="stylesheet" href="${FONT}${w}.css">`).join('')}<style>${CSS}${extra}</style></head><body>${h}</body></html>`;
(async () => {
  const tmp = '/home/claude/work/out/midterm.html'; fs.writeFileSync(tmp, html);
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + tmp, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<div></div>', footerTemplate: '<div style="width:100%;text-align:center;font-size:8px;color:#888;font-family:sans-serif"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
  await b.close(); console.log('ok');
})();
