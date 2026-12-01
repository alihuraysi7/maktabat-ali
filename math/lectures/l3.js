// المحاضرة 3: المصفوفات والمحددات
// ملف محاضرة مستقل. صيغة الملف موضحة في lectures/README.md
registerLecture({
 "id": "l3",
 "n": 3,
 "hours": 3,
 "title": "المصفوفات والمحددات",
 "short": "العمليات على المصفوفات والمحدد والمعكوس",
 "intro": "الوحدة الرابعة: تعريف المصفوفة ورتبتها وأنواعها، وجمعها وضربها، وحساب المحدد {2×2} و{3×3}، ومعكوس مصفوفة {2×2}. جاء منها سؤال معكوس في الميدترم.",
 "explain": [
 {
  "h": "تعريف المصفوفة ورتبتها",
  "html": "<p>المصفوفة طريقة <b>لترتيب الأرقام في جدول</b>، بحيث يكون لكل رقم مكان محدد بصفه وعموده. نستخدمها عندما يكون عندنا بيانات كثيرة مترابطة.</p><div class=\"why\"><b class=\"k\">مثال من الواقع:</b> مبيعات 3 فروع خلال شهرين: كل صف فرع، وكل عمود شهر. هذا الجدول مصفوفة رتبتها {3 × 2}.</div><p>المصفوفة: أعداد مرتبة في <b>صفوف</b> و<b>أعمدة</b> بين قوسين، ويُرمز لها بحرف كبير {A, B, C}.</p>\n   <div class=\"rule\">رتبة المصفوفة = عدد الصفوف × عدد الأعمدة = {m × n}</div>\n   <p>العنصر {a_{ij}} يقع في الصف {i} والعمود {j}. في {A = [[m 3,1,0;1,1,2]]} الرتبة {2 × 3}، و{a_{13} = 0}.</p>\n   <details class=\"ex\"><summary>مثال: أوجد الرتبة</summary><p>{[[m 2,8;1,3]]} رتبتها {2 × 2}، و{[[m 2,3;1,5;8,5]]} رتبتها {3 × 2}، و{[[m 2,5,3]]} رتبتها {1 × 3}.</p></details><div class=\"why\"><b class=\"k\">ببساطة:</b> الرتبة دائماً «صفوف × أعمدة» بهذا الترتيب. والعنصر {a_{ij}}: الرقم الأول صفه والثاني عموده. تذكّرها: «صف ثم عمود».</div><figure class=\"fig\"><svg viewBox=\"0 0 460 200\" role=\"img\" aria-label=\"تشريح المصفوفة\"><rect x=\"150\" y=\"50\" width=\"168\" height=\"44\" rx=\"8\" fill=\"var(--c2)\" fill-opacity=\".18\"/><rect x=\"262\" y=\"46\" width=\"56\" height=\"96\" rx=\"8\" fill=\"var(--c3)\" fill-opacity=\".16\"/><path d=\"M152 44 H144 V144 H152\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><path d=\"M316 44 H324 V144 H316\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"178.0\" y=\"79.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">3</text><text x=\"234.0\" y=\"79.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">1</text><circle cx=\"290.0\" cy=\"72.0\" r=\"17\" fill=\"none\" stroke=\"var(--bad)\" stroke-width=\"2.4\"/><text x=\"290.0\" y=\"79.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--bad)\" font-weight=\"800\"  direction=\"ltr\">0</text><text x=\"178.0\" y=\"123.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">1</text><text x=\"234.0\" y=\"123.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">1</text><text x=\"290.0\" y=\"123.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">2</text><text x=\"132.0\" y=\"77.0\" font-size=\"12.5\" text-anchor=\"start\" fill=\"var(--c2)\" font-weight=\"700\"  direction=\"rtl\">الصف 1</text><text x=\"132.0\" y=\"121.0\" font-size=\"12.5\" text-anchor=\"start\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">الصف 2</text><text x=\"290.0\" y=\"36.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--c3)\" font-weight=\"700\"  direction=\"rtl\">العمود 3</text><text x=\"342.0\" y=\"77.0\" font-size=\"15\" text-anchor=\"start\" fill=\"var(--bad)\" font-weight=\"800\"  direction=\"ltr\">a₁₃ = 0</text><text x=\"342.0\" y=\"98.0\" font-size=\"12\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">صف 1، عمود 3</text><text x=\"234.0\" y=\"176.0\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"rtl\">الرتبة: 2 × 3 (صفوف × أعمدة)</text></svg><figcaption>الرقم الأول في الرتبة والفهرس للصفوف دائماً، والثاني للأعمدة.</figcaption></figure>"
 },
 {
  "h": "أنواع المصفوفات",
  "html": "<ul><li><b>صفية:</b> صف واحد فقط {[[m 1,0,6]]}.</li><li><b>عمودية:</b> عمود واحد فقط {[[m 2;9]]}.</li><li><b>مربعة:</b> عدد الصفوف = عدد الأعمدة {[[m 1,3;0,2]]}.</li><li><b>صفرية:</b> كل عناصرها أصفار.</li><li><b>قطرية:</b> مربعة، وكل عناصرها أصفار ما عدا القطر الرئيسي {[[m 3,0;0,4]]}.</li><li><b>مصفوفة الوحدة {I}:</b> قطرية وقطرها الرئيسي آحاد {[[m 1,0;0,1]]}.</li></ul><div class=\"why\"><b class=\"k\">ببساطة:</b> <b>مصفوفة الوحدة</b> {I} تعمل في المصفوفات مثل الرقم 1 في الأعداد: أي مصفوفة مضروبة فيها تبقى كما هي. والقطر الرئيسي هو الخط من أعلى اليسار إلى أسفل اليمين.</div>"
 },
 {
  "h": "تساوي مصفوفتين",
  "html": "<p>تتساوى المصفوفتان إذا كانتا <b>من نفس الرتبة</b> و<b>عناصرهما المتناظرة متساوية</b>.</p>\n   <details class=\"ex\"><summary>مثال: قيمة {x} التي تجعل {[[m 1,2,5;3,4,7]] = [[m x,2,5;3,4,7]]}</summary><p>العنصران المتناظران: {x = 1}.</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> المصفوفتان متساويتان مثل صورتين متطابقتين: نفس الحجم ونفس الرقم في كل مكان. لو اختلفت الرتبة فلا تساوي مهما كانت الأرقام.</div>"
 },
 {
  "h": "جمع المصفوفات وطرحها",
  "html": "<p>نجمع كل رقم مع الرقم الذي في <b>نفس مكانه</b> بالمصفوفة الأخرى.</p><p>نجمع أو نطرح <b>العناصر المتناظرة</b>، ويشترط أن تكون المصفوفتان من نفس الرتبة.</p>\n   <details class=\"ex\"><summary>مثال: {[[m 7,5;2,1]] + [[m 0,2;5,4]]}</summary><p>{= [[m 7+0,5+2;2+5,1+4]] = [[m 7,7;7,5]]}</p><p>ولا يمكن جمع مصفوفتين من رتبتين مختلفتين.</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> لهذا يُشترط تساوي الرتبة: كل عنصر لازم يلقى «شريكاً» في نفس المكان. لو كانت إحداهما أكبر لبقيت عناصر بلا شريك.</div>"
 },
 {
  "h": "ضرب مصفوفة في عدد",
  "html": "<p>نضرب العدد في <b>كل</b> عناصر المصفوفة.</p>\n   <details class=\"ex\"><summary>مثال: {A = [[m 2,8;1,3]]}، أوجد {2A}</summary><p>{2A = [[m 4,16;2,6]]}</p></details><div class=\"why\"><b class=\"k\">مثال من الواقع:</b> أسعار 4 أصناف زادت للضعف: نضرب مصفوفة الأسعار في 2، فيتضاعف كل سعر.</div>"
 },
 {
  "h": "ضرب المصفوفات",
  "html": "<p>ضرب المصفوفات <b>ليس</b> مثل الجمع (عنصر في عنصر)، بل <b>صف × عمود</b>: نأخذ صفاً من الأولى وعموداً من الثانية، نضرب أول رقم في أول رقم، وثاني رقم في ثاني رقم... ثم نجمع.</p><p><b>صف في عمود:</b> مجموع حواصل ضرب العناصر المتناظرة: {[[m 2,4]] · [[m 1;3]] = 2 × 1 + 4 × 3 = 14}.</p>\n   <div class=\"rule\">{A_{m×n} · B_{n×k} = (AB)_{m×k}}: عدد أعمدة الأولى = عدد صفوف الثانية</div>\n   <p>كل عنصر في الناتج = صف من الأولى × عمود من الثانية.</p>\n   <div class=\"rule\">{[[m a,b;c,d]] · [[m e,f;g,h]] = [[m ae+bg,af+bh;ce+dg,cf+dh]]}</div>\n   <details class=\"ex\"><summary>مثال: {[[m 2,3;1,4]] · [[m 5,6;7,8]]}</summary><p>{= [[m 2×5+3×7,2×6+3×8;1×5+4×7,1×6+4×8]] = [[m 31,36;33,38]]}</p></details>\n   <details class=\"ex\"><summary>مثال: {A = [[m 2,8;1,3]]} و {B = [[m 2,8;1,−3]]}، أوجد {AB} و {BA}</summary><p>{AB = [[m 12,−8;5,−1]]}</p><p>{BA = [[m 12,40;−1,−1]]}</p><p>إذن {AB ≠ BA}: ضرب المصفوفات <b>ليس إبدالياً</b>.</p></details>\n   <p>رتبة {A_{3×4} · B_{4×2}} هي {3 × 2}، أما {A_{4×6} · B_{3×2}} فلا يمكن.</p><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) تحقق من الشرط: أعمدة الأولى = صفوف الثانية. ٢) رتبة الناتج = صفوف الأولى × أعمدة الثانية. ٣) العنصر في الصف {i} والعمود {j} = صف {i} من الأولى × عمود {j} من الثانية.</div><div class=\"why\"><b class=\"k\">ببساطة:</b> اكتب الرتبتين جنب بعض: {(3 × 4)(4 × 2)}. الرقمان في الوسط لازم يتساويان، والرقمان على الأطراف هما رتبة الناتج {3 × 2}.</div><div class=\"why warn\"><b class=\"k\">انتبه:</b> الترتيب مهم: {AB} غالباً لا يساوي {BA}.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 170\" role=\"img\" aria-label=\"ضرب صف في عمود\"><path d=\"M48 50 H40 V94 H48\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><path d=\"M142 50 H150 V94 H142\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"70.0\" y=\"80.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--c2)\" font-weight=\"800\"  direction=\"ltr\">2</text><text x=\"120.0\" y=\"80.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"ltr\">4</text><text x=\"170.0\" y=\"80.0\" font-size=\"24\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">·</text><path d=\"M198 22 H190 V122 H198\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><path d=\"M232 22 H240 V122 H232\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"215.0\" y=\"58.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--c2)\" font-weight=\"800\"  direction=\"ltr\">1</text><text x=\"215.0\" y=\"106.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"ltr\">3</text><text x=\"268.0\" y=\"80.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">=</text><text x=\"290.0\" y=\"62.0\" font-size=\"16\" text-anchor=\"start\" fill=\"var(--c2)\" font-weight=\"800\"  direction=\"ltr\">2 × 1</text><text x=\"370.0\" y=\"62.0\" font-size=\"16\" text-anchor=\"start\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">+</text><text x=\"390.0\" y=\"62.0\" font-size=\"16\" text-anchor=\"start\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"ltr\">4 × 3</text><text x=\"290.0\" y=\"96.0\" font-size=\"17\" text-anchor=\"start\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">= 2 + 12 = 14</text><text x=\"230.0\" y=\"152.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">الأول مع الأول، والثاني مع الثاني، ثم نجمع</text></svg><figcaption>كل عنصر في ناتج الضرب يأتي من صف في الأولى مع عمود في الثانية بهذه الطريقة.</figcaption></figure>"
 },
 {
  "h": "محدد مصفوفة 2×2",
  "html": "<p>المحدد <b>رقم واحد</b> نستخرجه من المصفوفة المربعة، ويخبرنا بمعلومة مهمة: هل للمصفوفة معكوس أم لا؟ (ولاحقاً: هل لنظام المعادلات حل وحيد؟)</p><p>المحدد عدد حقيقي يُحسب للمصفوفة <b>المربعة</b> فقط، ورمزه {|A|}.</p>\n   <div class=\"rule\">{[[d a,b;c,d]] = ad − bc}</div>\n   <details class=\"ex\"><summary>أمثلة: {[[d 4,5;3,6]]} و {[[d 2,1;−4,3]]}</summary><p>{(4 × 6) − (5 × 3) = 24 − 15 = 9}</p><p>{(2 × 3) − (1 × −4) = 6 + 4 = 10}</p></details><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> القطر الرئيسي (أعلى يسار × أسفل يمين) ناقص القطر الثاني (أعلى يمين × أسفل يسار).</div><div class=\"why warn\"><b class=\"k\">انتبه:</b> انتبه للإشارات: {(1 × −4)} سالبة، وطرح السالب يصير جمعاً.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 180\" role=\"img\" aria-label=\"محدد مصفوفة 2×2\"><defs><marker id=\"mk3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--c3)\"/></marker></defs><line x1=\"86\" y1=\"32\" x2=\"86\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"2.4\"/><line x1=\"214\" y1=\"32\" x2=\"214\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"2.4\"/><text x=\"120.0\" y=\"70.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"ltr\">4</text><text x=\"180.0\" y=\"70.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"var(--c4)\" font-weight=\"800\"  direction=\"ltr\">5</text><text x=\"120.0\" y=\"122.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"var(--c4)\" font-weight=\"800\"  direction=\"ltr\">3</text><text x=\"180.0\" y=\"122.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"ltr\">6</text><line x1=\"106\" y1=\"50\" x2=\"194\" y2=\"124\" stroke=\"var(--c3)\" stroke-width=\"3\" stroke-opacity=\".55\"/><line x1=\"194\" y1=\"50\" x2=\"106\" y2=\"124\" stroke=\"var(--c4)\" stroke-width=\"3\" stroke-opacity=\".55\" stroke-dasharray=\"6 4\"/><text x=\"330.0\" y=\"60.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">(4 × 6) − (5 × 3)</text><text x=\"330.0\" y=\"94.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"ltr\">= 24 − 15 = 9</text><text x=\"330.0\" y=\"130.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">القطر الرئيسي − القطر الآخر</text></svg><figcaption>نضرب القطر الرئيسي (المتصل) ونطرح منه ضرب القطر الآخر (المتقطع).</figcaption></figure>"
 },
 {
  "h": "محدد مصفوفة 3×3 (طريقة ساروس)",
  "html": "<p>ساروس طريقة لحساب محدد {3 × 3} بنفس فكرة {2 × 2} لكن بأقطار أكثر.</p><p>نكرر العمودين الأول والثاني على اليمين، ثم: (مجموع حواصل ضرب الأقطار النازلة) − (مجموع حواصل ضرب الأقطار الصاعدة).</p>\n   <div class=\"rule\">{|A| = (a_1b_2c_3 + b_1c_2a_3 + c_1a_2b_3) − (a_3b_2c_1 + b_3c_2a_1 + c_3a_2b_1)}</div>\n   <details class=\"ex\"><summary>مثال: {[[d 4,−1,3;−3,2,6;−2,5,1]]}</summary><p>النازلة: {(4)(2)(1) + (−1)(6)(−2) + (3)(−3)(5) = 8 + 12 − 45 = −25}</p><p>الصاعدة: {(3)(2)(−2) + (4)(6)(5) + (−1)(−3)(1) = −12 + 120 + 3 = 111}</p><p>{|A| = −25 − 111 = −136}</p></details><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) انسخ العمودين الأول والثاني على يمين المصفوفة. ٢) اضرب الأقطار النازلة الثلاثة واجمعها. ٣) اضرب الأقطار الصاعدة الثلاثة واجمعها. ٤) المحدد = النازلة − الصاعدة.</div><div class=\"why warn\"><b class=\"k\">انتبه:</b> أكثر الأخطاء من الإشارات. اكتب كل حاصل ضرب بين قوسين مع إشارته قبل الجمع.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 224\" role=\"img\" aria-label=\"طريقة ساروس لمحدد 3×3\"><rect x=\"225.0\" y=\"18\" width=\"120\" height=\"146\" rx=\"8\" fill=\"var(--soft)\" stroke=\"var(--line)\" stroke-dasharray=\"4 3\"/><text x=\"70.0\" y=\"48.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">4</text><text x=\"132.0\" y=\"48.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">−1</text><text x=\"194.0\" y=\"48.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">3</text><text x=\"256.0\" y=\"48.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"800\"  direction=\"ltr\">4</text><text x=\"318.0\" y=\"48.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"800\"  direction=\"ltr\">−1</text><text x=\"70.0\" y=\"94.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">−3</text><text x=\"132.0\" y=\"94.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">2</text><text x=\"194.0\" y=\"94.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">6</text><text x=\"256.0\" y=\"94.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"800\"  direction=\"ltr\">−3</text><text x=\"318.0\" y=\"94.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"800\"  direction=\"ltr\">2</text><text x=\"70.0\" y=\"140.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">−2</text><text x=\"132.0\" y=\"140.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">5</text><text x=\"194.0\" y=\"140.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">1</text><text x=\"256.0\" y=\"140.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"800\"  direction=\"ltr\">−2</text><text x=\"318.0\" y=\"140.0\" font-size=\"19\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"800\"  direction=\"ltr\">5</text><line x1=\"55.1\" y1=\"31.0\" x2=\"208.9\" y2=\"145.0\" stroke=\"var(--ok)\" stroke-width=\"2.6\" stroke-opacity=\".55\"/><line x1=\"55.1\" y1=\"145.0\" x2=\"208.9\" y2=\"31.0\" stroke=\"var(--bad)\" stroke-width=\"2.6\" stroke-opacity=\".45\" stroke-dasharray=\"6 4\"/><line x1=\"117.1\" y1=\"31.0\" x2=\"270.9\" y2=\"145.0\" stroke=\"var(--ok)\" stroke-width=\"2.6\" stroke-opacity=\".55\"/><line x1=\"117.1\" y1=\"145.0\" x2=\"270.9\" y2=\"31.0\" stroke=\"var(--bad)\" stroke-width=\"2.6\" stroke-opacity=\".45\" stroke-dasharray=\"6 4\"/><line x1=\"179.1\" y1=\"31.0\" x2=\"332.9\" y2=\"145.0\" stroke=\"var(--ok)\" stroke-width=\"2.6\" stroke-opacity=\".55\"/><line x1=\"179.1\" y1=\"145.0\" x2=\"332.9\" y2=\"31.0\" stroke=\"var(--bad)\" stroke-width=\"2.6\" stroke-opacity=\".45\" stroke-dasharray=\"6 4\"/><text x=\"287.0\" y=\"188.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">تكرار العمودين</text><text x=\"390.0\" y=\"216.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"rtl\">المحدد = النازلة − الصاعدة</text><text x=\"150.0\" y=\"192.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--ok)\" font-weight=\"700\"  direction=\"rtl\">مجموع النازلة</text><text x=\"150.0\" y=\"212.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ok)\" font-weight=\"800\"  direction=\"ltr\">8 + 12 − 45 = −25</text></svg><figcaption>نكرر أول عمودين يميناً، فتظهر ثلاثة أقطار نازلة (متصلة) وثلاثة صاعدة (متقطعة). نجمع كل مجموعة ثم نطرح.</figcaption></figure>"
 },
 {
  "h": "معكوس (مقلوب) مصفوفة 2×2",
  "html": "<p>المعكوس {A^{−1}} يعمل مثل «المقلوب» في الأعداد: {5 × [1|5] = 1}، و{A × A^{−1} = I}. نحتاجه لحل أنظمة المعادلات.</p><p>يوجد معكوس للمصفوفة المربعة إذا كان <b>محددها لا يساوي صفراً</b>، و{AA^{−1} = A^{−1}A = I}.</p>\n   <div class=\"rule\">{A^{−1} = [1||A|] [[m d,−b;−c,a]]}: نبدّل عنصري القطر الرئيسي، ونعكس إشارة الآخرين، ونقسم على المحدد</div>\n   <details class=\"ex\"><summary>مثال: {B = [[m 2,2;3,4]]}</summary><p>{|B| = 8 − 6 = 2 ≠ 0}</p><p>{B^{−1} = [1|2][[m 4,−2;−3,2]] = [[m 2,−1;−1.5,1]]}</p></details>\n   <details class=\"ex\"><summary>مثال: {A = [[m 2,1;6,3]]}</summary><p>{|A| = 6 − 6 = 0}، إذن لا يوجد معكوس.</p></details>\n   <details class=\"ex\"><summary>سؤال الميدترم: {a = [[m 2,3;1,−1]]}</summary><p>{|a| = (2)(−1) − (3)(1) = −2 − 3 = −5}</p><p>{a^{−1} = [1|−5][[m −1,−3;−1,2]] = [[m [1|5],[3|5];[1|5],−[2|5]]]}</p><p>تحقّق: الصف الأول × العمود الأول = {2 × [1|5] + 3 × [1|5] = 1} ✓</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> إذا كان المحدد صفراً فلا معكوس، لأن الصيغة فيها قسمة على المحدد، والقسمة على صفر مستحيلة.</div><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) احسب المحدد، وإذا صفر توقف. ٢) بدّل مكاني عنصري القطر الرئيسي. ٣) غيّر إشارة العنصرين الآخرين. ٤) اقسم كل العناصر على المحدد.</div>"
 }
],
 "summary": [
  "الرتبة {m × n} = صفوف × أعمدة. و{a_{ij}}: الصف {i} والعمود {j}.",
  "الأنواع: صفية، عمودية، مربعة، صفرية، قطرية، الوحدة {I}.",
  "التساوي والجمع والطرح: نفس الرتبة وعنصر مع نظيره.",
  "الضرب في عدد: نضرب كل العناصر.",
  "{A_{m×n} · B_{n×k}} ممكن إذا تساوى العددان الداخليان، والناتج {m × k}. و{AB ≠ BA}.",
  "محدد {2×2}: {ad − bc}. ومحدد {3×3}: ساروس (النازلة − الصاعدة).",
  "المعكوس: بدّل القطر، اعكس الإشارتين، اقسم على المحدد. ولا معكوس إذا كان المحدد صفراً."
 ],
 "formulas": [
  [
   "محدد 2×2",
   "{[[d a,b;c,d]] = ad − bc}"
  ],
  [
   "المعكوس 2×2",
   "{A^{−1} = [1||A|][[m d,−b;−c,a]]}"
  ],
  [
   "شرط الضرب",
   "{A_{m×n} · B_{n×k} = C_{m×k}}"
  ],
  [
   "ضرب 2×2",
   "{[[m a,b;c,d]][[m e,f;g,h]] = [[m ae+bg,af+bh;ce+dg,cf+dh]]}"
  ]
 ],
 "cards": [
  [
   "رتبة {[[m 2,5,3]]}؟",
   "{1 × 3} (مصفوفة صفية)"
  ],
  [
   "متى يمكن ضرب {A · B}؟",
   "عندما عدد أعمدة {A} = عدد صفوف {B}"
  ],
  [
   "رتبة {A_{3×4} · B_{4×2}}؟",
   "{3 × 2}"
  ],
  [
   "هل {AB = BA} دائماً؟",
   "لا، الضرب ليس إبدالياً"
  ],
  [
   "{[[d 4,5;3,6]]}؟",
   "{24 − 15 = 9}"
  ],
  [
   "متى لا يوجد معكوس؟",
   "إذا كان المحدد صفراً"
  ],
  [
   "معكوس {[[m a,b;c,d]]}؟",
   "{[1|ad − bc][[m d,−b;−c,a]]}"
  ],
  [
   "ما مصفوفة الوحدة؟",
   "مربعة قطرها آحاد وباقيها أصفار"
  ]
 ],
 "fixed": [
 {
  "topic": "المصفوفات",
  "q": "ضرب المصفوفات عملية إبدالية دائماً: {AB = BA}.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "عموماً {AB ≠ BA}.",
  "tf": true
 },
 {
  "topic": "المعكوس",
  "q": "يوجد معكوس لكل مصفوفة مربعة.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "فقط إذا كان المحدد لا يساوي صفراً.",
  "tf": true
 },
 {
  "topic": "المحدد",
  "q": "يمكن حساب محدد مصفوفة رتبتها {2 × 3}.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "المحدد للمصفوفة المربعة فقط.",
  "tf": true
 },
 {
  "topic": "الأنواع",
  "q": "مصفوفة الوحدة مصفوفة قطرية.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "قطرية قطرها آحاد.",
  "tf": true
 },
 {
  "topic": "الرمز",
  "q": "رمز محدد المصفوفة {A}:",
  "e": "{|A|}.",
  "o": [
   "{2A}",
   "{|A|}",
   "{A^{T}}",
   "{A^{−1}}"
  ],
  "a": 1
 }
],
 "gens": [
  ()=>{const m=ri(1,5),n=ri(1,5),ok=Math.random()<.65,p=ok?n:pk([1,2,3,4,5,6].filter(v=>v!==n)),k=ri(1,5);const ans=ok?`${m} × ${k}`:'لا يمكن';
   return mcq({topic:'رتبة الضرب',q:`رتبة الناتج {A_{${m}×${n}} · B_{${p}×${k}}}:`,e:ok?`العددان الداخليان متساويان ({${n} = ${p}})، والناتج من الخارجيين: {${m} × ${k}}.`:`عدد أعمدة {A} ({${n}}) لا يساوي عدد صفوف {B} ({${p}})، فلا يمكن الضرب.`},ans,[ok?'لا يمكن':`${m} × ${k}`,`${n} × ${p}`,`${m} × ${n}`,`${k} × ${m}`,`${p} × ${k}`])},

  ()=>{const a=rnz(-6,9),b=rnz(-6,9),c=rnz(-6,9),d=rnz(-6,9),v=a*d-b*c;
   return mcq({topic:'محدد 2×2',q:`{${det([[N(a),N(b)],[N(c),N(d)]])} =}`,e:`{ad − bc = (${N(a)})(${N(d)}) − (${N(b)})(${N(c)}) = ${N(a*d)} − (${N(b*c)}) = ${N(v)}}.`},N(v),[N(a*d+b*c),N(-v),N(a*b-c*d),N(a*c-b*d)])},

  ()=>{const M=[[ri(-3,5),ri(-3,5),ri(-3,5)],[ri(-3,5),ri(-3,5),ri(-3,5)],[ri(-3,5),ri(-3,5),ri(-3,5)]];
   const [a1,b1,c1]=M[0],[a2,b2,c2]=M[1],[a3,b3,c3]=M[2];const dn_=a1*b2*c3+b1*c2*a3+c1*a2*b3,up=a3*b2*c1+b3*c2*a1+c3*a2*b1,v=dn_-up;
   return mcq({topic:'محدد 3×3',q:`{${det(M.map(r=>r.map(N)))} =}`,e:`ساروس: النازلة {${N(dn_)}}، والصاعدة {${N(up)}}، إذن {${N(dn_)} − (${N(up)}) = ${N(v)}}.`},N(v),[N(dn_),N(-up),N(dn_+up),N(-v)])},

  ()=>{let a,b,c,d,D;do{a=rnz(-5,6);b=rnz(-5,6);c=rnz(-5,6);d=rnz(-5,6);D=a*d-b*c}while(![1,-1,2,-2,4,-4].includes(D));
   const inv=(p,q,r,s)=>mat([[fr(p,D),fr(q,D)],[fr(r,D),fr(s,D)]]);const ans=inv(d,-b,-c,a);
   return mcq({topic:'المعكوس',q:`معكوس المصفوفة {A = ${mat([[N(a),N(b)],[N(c),N(d)]])}}:`,e:`{|A| = ${N(a*d)} − (${N(b*c)}) = ${N(D)}}. نبدّل القطر ونعكس إشارة الآخرين ونقسم على {${N(D)}}: {${ans}}.`},ans,[inv(d,b,c,a),inv(a,-b,-c,d),mat([[N(d),N(-b)],[N(-c),N(a)]]),inv(-d,b,c,-a)])},

  ()=>{const A=[[ri(-3,5),ri(-3,5)],[ri(-3,5),ri(-3,5)]],B=[[ri(-3,5),ri(-3,5)],[ri(-3,5),ri(-3,5)]];
   const mul=(X,Y)=>[[X[0][0]*Y[0][0]+X[0][1]*Y[1][0],X[0][0]*Y[0][1]+X[0][1]*Y[1][1]],[X[1][0]*Y[0][0]+X[1][1]*Y[1][0],X[1][0]*Y[0][1]+X[1][1]*Y[1][1]]];
   const S=X=>mat(X.map(r=>r.map(N)));const AB=mul(A,B),BA=mul(B,A);
   return mcq({topic:'ضرب المصفوفات',q:`{${S(A)} · ${S(B)} =}`,e:`كل عنصر = صف من الأولى × عمود من الثانية. مثلاً العنصر الأول {(${N(A[0][0])})(${N(B[0][0])}) + (${N(A[0][1])})(${N(B[1][0])}) = ${N(AB[0][0])}}.`},S(AB),[S(BA),S([[A[0][0]*B[0][0],A[0][1]*B[0][1]],[A[1][0]*B[1][0],A[1][1]*B[1][1]]]),S([[AB[0][1],AB[0][0]],[AB[1][1],AB[1][0]]]),S([[AB[0][0],AB[1][0]],[AB[0][1],AB[1][1]]])])},

  ()=>{const k=rnz(-3,4),A=[[ri(-4,6),ri(-4,6)],[ri(-4,6),ri(-4,6)]],B=[[ri(-4,6),ri(-4,6)],[ri(-4,6),ri(-4,6)]];const S=X=>mat(X.map(r=>r.map(N)));
   const R=A.map((r,i)=>r.map((v,j)=>k*v+B[i][j]));
   return mcq({topic:'الجمع والضرب في عدد',q:`إذا كانت {A = ${S(A)}} و {B = ${S(B)}}، فإن {${k===1?'':k===-1?'−':k}A + B =}`,e:`نضرب كل عناصر {A} في {${k}} ثم نجمع العناصر المتناظرة.`},S(R),[S(A.map((r,i)=>r.map((v,j)=>v+B[i][j]))),S(A.map((r,i)=>r.map((v,j)=>k*(v+B[i][j])))),S(A.map((r,i)=>r.map((v,j)=>k*v-B[i][j]))),S(R.map(r=>r.map(v=>v+1)))])},

  ()=>{const M=[[ri(-5,9),ri(-5,9),ri(-5,9)],[ri(-5,9),ri(-5,9),ri(-5,9)]];const i=ri(1,2),j=ri(1,3),v=M[i-1][j-1];
   return mcq({topic:'العناصر',q:`في المصفوفة {${mat(M.map(r=>r.map(N)))}}، قيمة {a_{${i}${j}}}:`,e:`{a_{${i}${j}}}: الصف {${i}} والعمود {${j}} ← {${N(v)}}.`},N(v),[N(M[j>2?0:(j-1)][i-1]??0),...M.flat().map(N)])},

  ()=>{const opts=[['صفية',()=>mat([[ri(1,9),ri(0,9),ri(1,9)]])],['عمودية',()=>mat([[ri(1,9)],[ri(0,9)],[ri(1,9)]])],['مصفوفة الوحدة',()=>mat([[1,0],[0,1]])],['قطرية',()=>mat([[ri(2,9),0],[0,ri(2,9)]])],['صفرية',()=>mat([[0,0],[0,0]])]];const [name,f]=pk(opts);
   return mcq({topic:'الأنواع',q:`نوع المصفوفة {${f()}}:`,e:`مصفوفة ${name}.`},name,shuffle(opts.map(o=>o[0]).filter(s=>s!==name)))}
 ],
 "tool": function(el){el.innerHTML=`<section class="sec"><h2>حاسبة المحدد والمعكوس</h2><div class="form"><select id="ms" aria-label="الرتبة"><option value="2">2 × 2</option><option value="3">3 × 3</option></select></div><div id="mgrid" class="mgridin"></div><div class="actions"><button class="btn" id="mdet">المحدد</button><button class="btn" id="minv">المعكوس (2×2)</button></div><div id="mout"></div></section>
 <section class="sec"><h2>ضرب مصفوفتين 2×2</h2><div class="form"><div class="mgridin" id="ga"></div><span>·</span><div class="mgridin" id="gb"></div><button class="btn" id="mmul">اضرب</button></div><div id="mmout"></div></section>`;
  const grid=(id,pre,n,vals)=>{$('#'+id).innerHTML=`<div class="gin" style="grid-template-columns:repeat(${n},auto)">${vals.slice(0,n*n).map((v,k)=>inp(pre+k,v,3.2)).join('')}</div>`};
  const draw=()=>{const n=+$('#ms').value;grid('mgrid','m',n,n===2?[2,3,1,-1]:[4,-1,3,-3,2,6,-2,5,1]);$('#minv').disabled=n!==2};
  const M=(pre,n)=>{const r=[];for(let i=0;i<n;i++){r.push([]);for(let j=0;j<n;j++)r[i].push(num(pre+(i*n+j)))}return r};
  $('#ms').onchange=()=>{draw();$('#mout').innerHTML=''};
  $('#mdet').onclick=()=>{const n=+$('#ms').value,A=M('m',n);const S=x=>N(x);
   if(n===2){const [[a,b],[c,d]]=A;$('#mout').innerHTML=out(fmt(`{${det(A.map(r=>r.map(S)))} = (${S(a)})(${S(d)}) − (${S(b)})(${S(c)}) = ${S(a*d)} − (${S(b*c)}) = ${S(a*d-b*c)}}`))}
   else{const [[a1,b1,c1],[a2,b2,c2],[a3,b3,c3]]=A;const d1=a1*b2*c3,d2=b1*c2*a3,d3=c1*a2*b3,u1=a3*b2*c1,u2=b3*c2*a1,u3=c3*a2*b1;
    $('#mout').innerHTML=out(fmt(`نكرر العمودين الأول والثاني على اليمين.<br>النازلة: {(${S(a1)})(${S(b2)})(${S(c3)}) + (${S(b1)})(${S(c2)})(${S(a3)}) + (${S(c1)})(${S(a2)})(${S(b3)}) = ${S(d1)} + (${S(d2)}) + (${S(d3)}) = ${S(d1+d2+d3)}}<br>الصاعدة: {(${S(a3)})(${S(b2)})(${S(c1)}) + (${S(b3)})(${S(c2)})(${S(a1)}) + (${S(c3)})(${S(a2)})(${S(b1)}) = ${S(u1+u2+u3)}}<br>المحدد = {${S(d1+d2+d3)} − (${S(u1+u2+u3)}) = <b>${S(d1+d2+d3-u1-u2-u3)}</b>}`))}};
  $('#minv').onclick=()=>{const [[a,b],[c,d]]=M('m',2);const D=a*d-b*c;const ok=[a,b,c,d].every(Number.isInteger);const f=(x)=>ok?fr(x,D):dn(x/D);
   $('#mout').innerHTML=out(fmt(D===0?`{|A| = ${N(a*d)} − (${N(b*c)}) = 0}، إذن لا يوجد معكوس.`:`{|A| = ${N(a*d)} − (${N(b*c)}) = ${N(D)} ≠ 0}<br>نبدّل القطر ونعكس إشارة الآخرين: {[[m ${N(d)},${N(-b)};${N(-c)},${N(a)}]]}<br>نقسم على {${N(D)}}: {A^{−1} = [[m ${f(d)},${f(-b)};${f(-c)},${f(a)}]]}`))};
  grid('ga','a',2,[2,8,1,3]);grid('gb','b',2,[2,8,1,-3]);
  $('#mmul').onclick=()=>{const A=M('a',2),B=M('b',2);const e=(i,j)=>`(${N(A[i][0])})(${N(B[0][j])}) + (${N(A[i][1])})(${N(B[1][j])})`;const v=(i,j)=>A[i][0]*B[0][j]+A[i][1]*B[1][j];
   $('#mmout').innerHTML=out(fmt(`{[[m ${e(0,0)},${e(0,1)};${e(1,0)},${e(1,1)}]]}<br>{= [[m ${N(v(0,0))},${N(v(0,1))};${N(v(1,0))},${N(v(1,1))}]]}`))};
  draw();$('#mdet').click();$('#mmul').click()}
});
