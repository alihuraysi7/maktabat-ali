// يبني acc-final/index.html من قالب stats-final وبيانات bank.js
const fs = require('fs');
const B = require('./bank.js');
const HUB = '/home/claude/maktabat-ali';
let s = fs.readFileSync(HUB + '/stats-final/index.html', 'utf8');
const rep = (a, b) => { const c = s.split(a).length - 1; if (c !== 1) throw new Error('تطابق ' + c + ': ' + a.slice(0, 70)); s = s.replace(a, () => b); };
const repRe = (re, b) => { if (!re.test(s)) throw new Error('re ' + re); s = s.replace(re, () => b); };

// ── البيانات ──
const cnt = { mc: 0, tf: 0 };
const items = B.ITEMS.map(x => Object.assign({}, x, { n: ++cnt[x.k] }));
const DATA = { topics: B.TOPICS, items, ess: B.ESS, exp: B.EXP };
const nMC = cnt.mc, nTF = cnt.tf, nTh = B.ESS.filter(e => e.kind === 'نظري').length, nPr = B.ESS.filter(e => e.kind === 'عملي').length;
const nCourse = items.filter(x => x.src !== 'x').length;
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

rep('<title>بنك الاختبار النهائي – مبادئ الإحصاء</title>', '<title>بنك الاختبار النهائي – مبادئ المحاسبة</title>');
repRe(/const DATA=\{.*\};\n/, 'const DATA=' + JSON.stringify(DATA) + ';\n');
rep("EXAM=new Date('2026-12-27T09:00:00+03:00'),KEY='sfinal-v1'", "EXAM=new Date('2026-12-22T08:00:00+03:00'),KEY='afinal-v1'");

// ── الألوان والأنماط الإضافية ──
rep('--brand:#b97a0e;--brand-soft:#fbefd5;', '--brand:#8a2742;--brand-soft:#f6e3e8;');
rep('--brand:#f0b65b;--brand-soft:#3a2f14;', '--brand:#e795ab;--brand-soft:#3b1d26;');
rep('.opt>span:last-child{overflow-x:auto}', `.opt>span:last-child{overflow-x:auto}
.m{font-family:inherit!important;font-size:1em!important;white-space:normal}
.tag.src{background:transparent}.tag.src.r{color:var(--ok);border-color:var(--ok)}.tag.src.m{color:var(--brand);border-color:var(--brand)}
.sol{margin-top:10px}.sol p{margin:6px 0}.sol ol,.sol ul{margin:6px 0;padding-inline-start:22px}.sol li{margin:3px 0}
.qx{font-size:16px;line-height:1.9;font-weight:500}.qx ul.ops{margin:6px 0 8px;padding-inline-start:20px}.qx ul.ops li{margin:2px 0}
.tw{margin:10px 0;border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow-x:auto}
.tw .cap{font-weight:800;padding:8px 12px;border-bottom:1px solid var(--line);color:var(--brand);font-size:15px}
.tw .cap small{display:block;font-weight:600;color:var(--muted);font-size:12.5px}
.tw table{width:100%;min-width:0;font-size:14.5px;margin:0}
.tw th,.tw td{text-align:start;white-space:normal;border-width:0 0 1px 0;padding:7px 10px}
.tw th{background:var(--soft)}
.tw td.n,.tw th.n{text-align:end;white-space:nowrap;font-variant-numeric:tabular-nums;width:1%}
.tw tfoot td{font-weight:800;border-top:2px solid var(--brand);background:var(--soft)}
.st tr.tot td{font-weight:800;background:var(--soft)}
.jr tbody.ent td{border:0;padding-top:3px;padding-bottom:3px}.jr tbody.ent{border-top:1px solid var(--line)}
.jr tbody.ent tr:first-child td{padding-top:8px}.jr tbody.ent tr.ex td{padding-bottom:8px}
.jr td.dr,.jr .jd{color:#1d6788;font-weight:700}.jr td.cr,.jr .jc{color:#9c5418;font-weight:700}
@media (prefers-color-scheme:dark){.jr td.dr,.jr .jd{color:#74bfe0}.jr td.cr,.jr .jc{color:#eba86c}}
.jr .jc{display:inline-block;padding-inline-start:1.4em}.jr .sub{padding-inline-start:.8em}.jr .jc.sub{padding-inline-start:2.2em}
.jr .dtm{display:block;font-size:12px;color:var(--muted);font-weight:600;line-height:1.3}
.jr tr.ex .ds{color:var(--muted);font-size:13px}
.tacc{margin:12px 0;border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden;font-size:14px}
.tacc .th{text-align:center;font-weight:800;padding:8px;border-bottom:2px solid var(--ink);color:var(--brand)}
.tacc .tg{display:grid;grid-template-columns:1fr 1fr}.tacc .tcol{padding:6px 9px 8px;min-width:0}
.tacc .tcol:first-child{border-inline-end:2px solid var(--ink)}
.tacc .tlab{font-size:12.5px;font-weight:800;text-align:center;padding-bottom:4px;border-bottom:1px dashed var(--line)}
.tacc .tr{display:flex;gap:6px;align-items:baseline;padding:3px 0;min-height:28px}
.tacc .tx{flex:1;min-width:0;line-height:1.5}.tacc .td{color:var(--muted);font-size:12px;margin-inline-end:5px}
.tacc .ta{font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
.tacc .tr.bal .tx,.tacc .tr.bal .ta{color:var(--brand);font-weight:800}
.tacc .ttot{border-top:1px solid var(--ink);border-bottom:3px double var(--ink);text-align:end;font-weight:800;padding:2px 0;margin-top:4px}
.tacc .tnote{padding:6px;text-align:center;background:var(--soft);font-weight:700}
.eqx{text-align:center;font-weight:800;background:var(--soft);border:1px dashed var(--brand);border-radius:10px;padding:8px;margin:8px 0}
.pdfs{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.pdfs a{font-size:14px;font-weight:700}
@media (max-width:420px){.tw table{font-size:13.5px}.tw th,.tw td{padding:6px 7px}.tacc{font-size:13px}}`);

// ── الرئيسية ──
rep('<h2>بنك أسئلة الاختبار النهائي</h2><p>مبادئ الإحصاء · المحاضرات من ١ إلى ٧ · ٢٥ اختياراً و٢٥ صح/خطأ و٣ أسئلة مقالية</p>',
  `<h2>بنك أسئلة الاختبار النهائي</h2><p>مبادئ المحاسبة · المحاضرات من ١ إلى ١٥ · ${AR(nMC)} اختياراً و${AR(nTF)} صح/خطأ و${AR(nTh)} مقالياً و${AR(nPr)} مسائل عملية بالحل</p>`);
repRe(/<div class="h">اختر طريقة الحل<\/div>[\s\S]*?<p class="muted sm">تُحفظ إجاباتك ونتائجك على هذا الجهاز\. <a href="\.\.\/stats\/pdf\/question-bank\.pdf" target="_blank" rel="noopener">البنك PDF<\/a><\/p>`;/,
  `<div class="h">اختر طريقة الحل</div>
   <button class="mode" data-m="exp"><span class="ic">★</span><span><b>النموذج المتوقع للنهائي</b><span>١٢ اختياراً و١٢ صح/خطأ بوقت ٢٥ دقيقة، ثم أسئلة المقالي والمسائل العملية للنموذج مع الحل.</span></span></button>
   <button class="mode" data-m="course"><span class="ic">١</span><span><b>أسئلة المقرر أولاً</b><span>${AR(nCourse)} سؤالاً من مراجعة المقرر والاختبار النصفي، بتصحيح فوري. ابدأ بها لأن الأسئلة تتكرر.</span></span></button>
   <button class="mode" data-m="full"><span class="ic">${AR(items.length)}</span><span><b>البنك كاملاً</b><span>كل أسئلة الاختيار والصح والخطأ. تجيب على الكل ثم ترى النتيجة والتعليل.</span></span></button>
   <button class="mode" data-m="short"><span class="ic">٢٠</span><span><b>نموذج قصير بوقت</b><span>١٠ اختيار و١٠ صح/خطأ عشوائية، ٢٠ دقيقة.</span></span></button>
   <button class="mode" data-m="train"><span class="ic">✓</span><span><b>تدريب فوري</b><span>التصحيح والتعليل بعد كل سؤال مباشرة.</span></span></button>
   <button class="mode" data-m="topic"><span class="ic">#</span><span><b>حسب المحاضرة</b><span>اختر محاضرة أو أكثر وتدرّب على أسئلتها.</span></span></button>
   <div id="topics" class="card hide"><div class="chips">\${T.map((t,i)=>\`<button class="chip" data-t="\${i}">\${i+1}. \${esc(t)} (\${topicsCount(i)})</button>\`).join('')}</div><button class="btn" id="goT" disabled>ابدأ التدريب</button></div>
   <button class="mode" data-m="ess"><span class="ic">✎</span><span><b>الأسئلة المقالية</b><span>${AR(nTh)} سؤالاً (عرّف، اذكر، قارن، علّل): حاول أولاً ثم افتح الإجابة.</span></span></button>
   <button class="mode" data-m="prac"><span class="ic">⚖</span><span><b>المسائل العملية</b><span>${AR(nPr)} مسائل: قيود يومية وحساب أستاذ، وقائمة دخل ومركز مالي، وقائمة دخل تجارية.</span></span></button>
   <button class="mode" data-m="wrong" \${wrong?'':'disabled style="opacity:.5"'}><span class="ic">!</span><span><b>أخطائي</b><span>\${wrong?wrong+' سؤالاً أخطأت فيها سابقاً، تُحذف من القائمة عند الإجابة الصحيحة.':'لا أخطاء محفوظة بعد.'}</span></span></button>
   <p class="muted sm">تُحفظ إجاباتك ونتائجك على هذا الجهاز. للطباعة:</p><div class="pdfs"><a href="../acc/pdf/final-review.pdf" target="_blank" rel="noopener">المراجعة النهائية PDF</a><a href="../acc/pdf/final-expected.pdf" target="_blank" rel="noopener">النموذج المتوقع PDF</a><a href="../acc/pdf/final-essays.pdf" target="_blank" rel="noopener">الأسئلة المقالية PDF</a><a href="../acc/pdf/midterm.pdf" target="_blank" rel="noopener">أسئلة النصفي بالإجابات PDF</a></div>\`;`);
// معالجات الأوضاع
rep("if(m==='full')start('full','الاختبار الكامل',ITEMS.map(x=>x.id),{});",
  "if(m==='exp')start('exp','النموذج المتوقع',DATA.exp.mc.concat(DATA.exp.tf.map(i=>i+DATA.items.filter(x=>x.k==='mc').length)),{limit:1500});\n    if(m==='course')start('course','أسئلة المقرر',ITEMS.filter(x=>x.src!=='x').map(x=>x.id),{instant:1});\n    if(m==='full')start('full','البنك كاملاً',ITEMS.map(x=>x.id),{});");
rep("if(m==='ess')essays();", "if(m==='ess')essays('نظري');if(m==='prac')essays('عملي');");
// بلا خلط للخيارات: ترتيب الاختبار ثابت ((أ، ب) معاً)
rep("S.perm[id]=it.k==='mc'?shuffle([0,1,2,3]):[0,1]", 'S.perm[id]=it.o.map((_,i)=>i)');
// وسم المصدر
const SRC = "${it.src==='r'?'<span class=\"tag src r\">من مراجعة المقرر</span>':it.src==='m'?'<span class=\"tag src m\">من الاختبار النصفي</span>':'<span class=\"tag src\">إضافة للتدريب</span>'}";
repRe(/<span class="tag">المحاضرة \$\{it\.t\+1\}: \$\{esc\(T\[it\.t\]\)\}<\/span>\$\{S\.flag\[id\]/, `<span class="tag">المحاضرة \${it.t+1}: \${esc(T[it.t])}</span>${SRC}\${S.flag[id]`);
// بعد النموذج المتوقع: المقالي والعملي
rep("if(S.mode==='full'&&(ST.best==null||ok>ST.best))ST.best=ok;", "if(S.mode==='full'&&(ST.best==null||ok>ST.best))ST.best=ok;const wasExp=S.mode==='exp';");
rep(`<div class="row"><button class="btn alt" id="h">الرئيسية</button>\${bad.length?'<button class="btn" id="rt">أعد حل الأخطاء</button>':''}</div>\`;`,
  `\${wasExp?'<section class="card"><b>أكمل النموذج</b><p class="muted sm">بقي في النموذج المتوقع: الأسئلة المقالية والمسائل العملية. حلّها على ورقتك ثم افتح الحل.</p><button class="btn" id="goEx">أكمل: المقالي والعملي</button></section>':''}<div class="row"><button class="btn alt" id="h">الرئيسية</button>\${bad.length?'<button class="btn" id="rt">أعد حل الأخطاء</button>':''}</div>\`;
  const ge=$('#goEx');if(ge)ge.onclick=()=>essays('exp');`);
// صفحة المقالي والعملي
repRe(/function essays\(\)\{[\s\S]*?\$\('#h'\)\.onclick=home;window\.scrollTo\(0,0\)\}/,
  `function essays(kind){nav.classList.add('hide');
  const list=kind==='exp'?DATA.exp.ess.concat(DATA.exp.prac):DATA.ess.map((_,i)=>i).filter(i=>DATA.ess[i].kind===kind);
  setTop(kind==='exp'?'النموذج المتوقع: المقالي والعملي':kind==='عملي'?'المسائل العملية':'الأسئلة المقالية',false);
  const srcTag=e=>e.src==='r'?'<span class="tag src r">من مراجعة المقرر</span>':'<span class="tag src">إضافة للتدريب</span>';
  app.innerHTML=\`<p class="muted sm">\${kind==='عملي'||kind==='exp'?'حلّ المسألة على ورقتك كاملة (اليومية أو القائمة) ثم افتح الحل وقارن رقماً برقم.':'اكتب الإجابة بأسلوبك أولاً؛ يُقبل التعبير الشخصي إذا اكتمل المعنى، والكلمات المكتوبة بخط عريض هي مفاتيح الإجابة.'}</p>\`+list.map((i,k)=>{const e=DATA.ess[i];return \`<section class="card"><div class="qhead"><span class="tag k">\${e.kind==='عملي'?'مسألة':'سؤال'} \${k+1}</span><span class="tag">المحاضرة \${e.t+1}: \${esc(T[e.t])}</span>\${srcTag(e)}\${e.star?'<span class="tag">★ أولوية</span>':''}</div><div class="q qx">\${e.q}</div><button class="btn alt" data-s="\${i}">أظهر الحل</button><div class="hide sol" id="sol\${i}">\${e.h}</div></section>\`}).join('')+\`<button class="btn alt" id="h" style="width:100%">الرئيسية</button>\`;
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const el=$('#sol'+b.dataset.s);el.classList.toggle('hide');b.textContent=el.classList.contains('hide')?'أظهر الحل':'أخفِ الحل'});
  $('#h').onclick=home;window.scrollTo(0,0)}`);

for (const bad of ['الإحصاء', 'sfinal', 'stats/pdf', 'الدكتور', 'الأمير', 'المهدي', 'أبو علاء']) if (s.includes(bad)) throw new Error('بقي: ' + bad);
fs.mkdirSync(HUB + '/acc-final', { recursive: true });
fs.writeFileSync(HUB + '/acc-final/index.html', s);
console.log('ok', (s.length / 1024).toFixed(0) + 'KB', 'mc', nMC, 'tf', nTF, 'th', nTh, 'pr', nPr);
