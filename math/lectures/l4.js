// المحاضرة 4: المعادلات
// ملف محاضرة مستقل. صيغة الملف موضحة في lectures/README.md
registerLecture({
 "id": "l4",
 "n": 4,
 "hours": 6,
 "title": "المعادلات",
 "short": "الخطية والتربيعية وأنظمة المعادلات",
 "intro": "الوحدة الخامسة: حل المعادلة الخطية، ومعادلة الدرجة الثانية بالقانون العام، وأنظمة معادلتين بالحذف والمصفوفات وكرايمر، ونظام ثلاث معادلات بكرايمر.",
 "explain": [
 {
  "h": "ما هي المعادلة؟",
  "html": "<p>المعادلة: مساواة بين عبارتين، تكون صحيحة لقيم معينة للمجهول. حلها = إيجاد كل القيم التي تحققها (الجذور).</p><p>مثلاً {2x + 1 = 9} صحيحة عندما {x = 4} فقط، لأن {2(4) + 1 = 9}.</p><div class=\"why\"><b class=\"k\">ببساطة:</b> المعادلة مثل الميزان: الطرفان متساويان. وأي عملية تعملها على طرف لازم تعملها على الطرف الثاني عشان يبقى الميزان متوازناً.</div>"
 },
 {
  "h": "المعادلة الخطية (الدرجة الأولى)",
  "html": "<p>«خطية» أو «من الدرجة الأولى» يعني أن أعلى أس للمجهول هو 1 (لا {x^2})، ولها <b>حل واحد</b> فقط.</p><p>صورتها {ax + b = 0} حيث {a ≠ 0}، وحلها {x = −[b|a]}.</p>\n   <ol><li>انقل الحدود مع <b>عكس الإشارة</b>: المجهول في طرف والأعداد في الطرف الآخر.</li><li>اجمع الحدود المتشابهة.</li><li>اقسم على معامل {x}.</li></ol>\n   <details class=\"ex\"><summary>أمثلة: {3x + 2 = 8}، و{7x + 5 = 5x + 13}، و{5x + 1 = [x|2] + 10}</summary><p>{3x = 8 − 2 = 6} ← {x = 2}</p><p>{7x − 5x = 13 − 5} ← {2x = 8} ← {x = 4}</p><p>{5x + 1 = [x|2] + 10}: نضرب في 2 ← {10x + 2 = x + 20} ← {9x = 18} ← {x = 2}</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> نقل الحد للطرف الآخر مع عكس إشارته هو اختصار لعملية «نطرح أو نضيف نفس الرقم للطرفين». فلما نكتب {3x + 2 = 8} ثم {3x = 8 − 2}، فنحن في الحقيقة طرحنا 2 من الطرفين.</div><div class=\"why\"><b class=\"k\">ببساطة:</b> إذا فيه كسر (مثل {[x|2]}) اضرب كل الحدود في المقام لتتخلص منه أولاً.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 210\" role=\"img\" aria-label=\"المعادلة كميزان متوازن\"><polygon points=\"230,170 214,198 246,198\" fill=\"var(--muted)\"/><line x1=\"70\" y1=\"168\" x2=\"390\" y2=\"168\" stroke=\"var(--ink)\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"168\" x2=\"110\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"40\" y=\"146\" width=\"140\" height=\"6\" rx=\"3\" fill=\"var(--ink)\"/><line x1=\"350\" y1=\"168\" x2=\"350\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"280\" y=\"146\" width=\"140\" height=\"6\" rx=\"3\" fill=\"var(--ink)\"/><rect x=\"290\" y=\"104\" width=\"30\" height=\"40\" rx=\"5\" fill=\"var(--c4)\"/><text x=\"305.0\" y=\"130.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\" font-style=\"italic\" direction=\"ltr\">x</text><rect x=\"324\" y=\"104\" width=\"30\" height=\"40\" rx=\"5\" fill=\"var(--c4)\"/><text x=\"339.0\" y=\"130.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\" font-style=\"italic\" direction=\"ltr\">x</text><rect x=\"358\" y=\"104\" width=\"30\" height=\"40\" rx=\"5\" fill=\"var(--c4)\"/><text x=\"373.0\" y=\"130.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\" font-style=\"italic\" direction=\"ltr\">x</text><circle cx=\"404\" cy=\"132\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"404\" cy=\"112\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"66\" cy=\"134\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"88\" cy=\"134\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"110\" cy=\"134\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"132\" cy=\"134\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"66\" cy=\"114\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"88\" cy=\"114\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"110\" cy=\"114\" r=\"9\" fill=\"var(--amber)\"/><circle cx=\"132\" cy=\"114\" r=\"9\" fill=\"var(--amber)\"/><text x=\"350.0\" y=\"86.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">3x + 2</text><text x=\"110.0\" y=\"86.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">8</text><text x=\"290.0\" y=\"30.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">نزيل 2 من الكفتين</text><text x=\"170.0\" y=\"30.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--c4)\" font-weight=\"800\"  direction=\"ltr\">3x = 6</text><text x=\"290.0\" y=\"54.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">نقسم على 3</text><text x=\"170.0\" y=\"54.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--c4)\" font-weight=\"800\"  direction=\"ltr\">x = 2</text></svg><figcaption>المعادلة ميزان: أي عملية نجريها على طرف نجريها على الطرف الآخر حتى يبقى متوازناً.</figcaption></figure>"
 },
 {
  "h": "معادلة الدرجة الثانية",
  "html": "<p>معادلة الدرجة الثانية فيها {x^2}، ولها حتى <b>حلّان</b>. القانون العام يعطيك الحلول مباشرة إذا عرفت {a, b, c}.</p><p>صورتها القياسية {ax^2 + bx + c = 0} حيث {a ≠ 0}.</p>\n   <div class=\"rule\">{x = [−b ± √(b^2 − 4ac)|2a]}  و  {Δ = b^2 − 4ac}</div>\n   <div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>المميز</th><th>عدد الحلول في {ℝ}</th></tr><tr><td>{Δ > 0}</td><td>حلان حقيقيان مختلفان</td></tr><tr><td>{Δ = 0}</td><td>حل واحد {x = −[b|2a]}</td></tr><tr><td>{Δ < 0}</td><td>لا توجد حلول حقيقية</td></tr></table></div>\n   <details class=\"ex\"><summary>{x^2 + 5x + 6 = 0} (جاءت في الميدترم)</summary><p>{a = 1, b = 5, c = 6}</p><p>{Δ = 25 − 24 = 1 > 0} ← حلان</p><p>{x = [−5 ± 1|2]} ← {x = −2} أو {x = −3}</p></details>\n   <details class=\"ex\"><summary>{4x^2 − 8x + 4 = 0} و {3x^2 + 2x + 1 = 0}</summary><p>{Δ = 64 − 64 = 0} ← حل واحد {x = [8|8] = 1}</p><p>{Δ = 4 − 12 = −8 < 0} ← لا يوجد حل حقيقي</p></details>\n   <p class=\"warn-line\">إذا كانت {b} سالبة فإن {−b} موجبة، واكتب الأعداد السالبة بين قوسين: {(−2)^2}.</p><div class=\"why\"><b class=\"k\">المميز {Δ}:</b> هو الجزء تحت الجذر. يخبرك بعدد الحلول قبل أن تكمل: موجب ← جذره رقم حقيقي فنأخذ + و − ← حلان. صفر ← + و − نفس الشيء ← حل واحد. سالب ← لا يوجد جذر حقيقي لعدد سالب ← لا حل.</div><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) رتّب المعادلة لتصير = 0 وحدد {a, b, c} بإشاراتها. ٢) احسب {Δ}. ٣) عوّض في القانون مرة بـ + ومرة بـ −.</div><figure class=\"fig\"><svg viewBox=\"0 0 470 200\" role=\"img\" aria-label=\"المميز وعدد الحلول\"><line x1=\"322\" y1=\"120\" x2=\"458\" y2=\"120\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><polyline points=\"326.2,24.7 328.4,32.6 330.6,40.3 332.8,47.8 335.0,54.9 337.2,61.8 339.4,68.3 341.6,74.6 343.8,80.7 346.0,86.4 348.2,91.9 350.4,97.0 352.6,101.9 354.8,106.6 357.0,110.9 359.2,115.0 361.4,118.7 363.6,122.2 365.8,125.5 368.0,128.4 370.2,131.1 372.4,133.4 374.6,135.5 376.8,137.4 379.0,138.9 381.2,140.2 383.4,141.1 385.6,141.8 387.8,142.3 390.0,142.4 392.2,142.3 394.4,141.8 396.6,141.1 398.8,140.2 401.0,138.9 403.2,137.4 405.4,135.5 407.6,133.4 409.8,131.1 412.0,128.4 414.2,125.5 416.4,122.2 418.6,118.7 420.8,115.0 423.0,110.9 425.2,106.6 427.4,101.9 429.6,97.0 431.8,91.9 434.0,86.4 436.2,80.7 438.4,74.6 440.6,68.3 442.8,61.8 445.0,54.9 447.2,47.8 449.4,40.3 451.6,32.6 453.8,24.7\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"2.6\"/><circle cx=\"362.2\" cy=\"120\" r=\"5.5\" fill=\"var(--ok)\"/><circle cx=\"417.8\" cy=\"120\" r=\"5.5\" fill=\"var(--ok)\"/><text x=\"390.0\" y=\"166.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ok)\" font-weight=\"800\"  direction=\"ltr\">Δ > 0</text><text x=\"390.0\" y=\"186.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">يقطع المحور مرتين</text><line x1=\"167\" y1=\"120\" x2=\"303\" y2=\"120\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><polyline points=\"177.8,25.4 180.0,32.5 182.2,39.4 184.4,45.9 186.6,52.2 188.8,58.3 191.0,64.0 193.2,69.5 195.4,74.6 197.6,79.5 199.8,84.2 202.0,88.5 204.2,92.6 206.4,96.3 208.6,99.8 210.8,103.1 213.0,106.0 215.2,108.7 217.4,111.0 219.6,113.1 221.8,115.0 224.0,116.5 226.2,117.8 228.4,118.7 230.6,119.4 232.8,119.9 235.0,120.0 237.2,119.9 239.4,119.4 241.6,118.7 243.8,117.8 246.0,116.5 248.2,115.0 250.4,113.1 252.6,111.0 254.8,108.7 257.0,106.0 259.2,103.1 261.4,99.8 263.6,96.3 265.8,92.6 268.0,88.5 270.2,84.2 272.4,79.5 274.6,74.6 276.8,69.5 279.0,64.0 281.2,58.3 283.4,52.2 285.6,45.9 287.8,39.4 290.0,32.5 292.2,25.4\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2.6\"/><circle cx=\"235\" cy=\"120\" r=\"5.5\" fill=\"var(--amber)\"/><text x=\"235.0\" y=\"166.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--amber)\" font-weight=\"800\"  direction=\"ltr\">Δ = 0</text><text x=\"235.0\" y=\"186.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">يمس المحور مرة</text><line x1=\"12\" y1=\"120\" x2=\"148\" y2=\"120\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><polyline points=\"29.4,26.3 31.6,32.6 33.8,38.7 36.0,44.4 38.2,49.9 40.4,55.0 42.6,59.9 44.8,64.6 47.0,68.9 49.2,73.0 51.4,76.7 53.6,80.2 55.8,83.5 58.0,86.4 60.2,89.1 62.4,91.4 64.6,93.5 66.8,95.4 69.0,96.9 71.2,98.2 73.4,99.1 75.6,99.8 77.8,100.3 80.0,100.4 82.2,100.3 84.4,99.8 86.6,99.1 88.8,98.2 91.0,96.9 93.2,95.4 95.4,93.5 97.6,91.4 99.8,89.1 102.0,86.4 104.2,83.5 106.4,80.2 108.6,76.7 110.8,73.0 113.0,68.9 115.2,64.6 117.4,59.9 119.6,55.0 121.8,49.9 124.0,44.4 126.2,38.7 128.4,32.6 130.6,26.3\" fill=\"none\" stroke=\"var(--bad)\" stroke-width=\"2.6\"/><text x=\"80.0\" y=\"166.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--bad)\" font-weight=\"800\"  direction=\"ltr\">Δ < 0</text><text x=\"80.0\" y=\"186.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">لا يلمس المحور</text></svg><figcaption>حلول المعادلة هي نقاط قطع المنحنى لمحور x، والمميز يخبرك بعددها قبل أن تحلّ.</figcaption></figure>"
 },
 {
  "h": "نظام معادلتين: طريقة الحذف والتعويض",
  "html": "<p>نظام معادلتين: مجهولان {x, y} ومعادلتان، ونبحث عن القيمتين اللتين تحققان المعادلتين <b>معاً</b>.</p><div class=\"why\"><b class=\"k\">مثال من الواقع:</b> اشتريت قلمين ودفتراً بـ 3 ريال، وصديقك اشترى 3 أقلام ودفتراً بـ 2... السؤال: كم سعر القلم وكم سعر الدفتر؟</div><ol><li>اضرب معادلة (أو الاثنتين) بعدد يجعل معاملي أحد المجهولين <b>متساويين بإشارتين متعاكستين</b>.</li><li>اجمع المعادلتين فيختفي المجهول.</li><li>أوجد المجهول الآخر ثم عوّض.</li><li>تحقّق في المعادلة التي لم تستخدمها.</li></ol>\n   <details class=\"ex\"><summary>{2x − y = 3} و {3x + y = 2} (من الميدترم)</summary><p>معاملا {y} متعاكسان، نجمع: {5x = 5} ← {x = 1}</p><p>نعوّض في الثانية: {3 + y = 2} ← {y = −1}</p><p>تحقّق في الأولى: {2 − (−1) = 3} ✓</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> الهدف من الضرب أن يصير أحد المجهولين بنفس المعامل وإشارة معاكسة، فإذا جمعنا المعادلتين يختفي ويبقى مجهول واحد سهل.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 260\" role=\"img\" aria-label=\"حل نظام معادلتين بيانياً\"><defs><marker id=\"mk4\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--ink)\"/></marker></defs><line x1=\"40\" y1=\"125\" x2=\"420\" y2=\"125\" stroke=\"var(--muted)\" marker-end=\"url(#mk4)\"/><line x1=\"230\" y1=\"230\" x2=\"230\" y2=\"20\" stroke=\"var(--muted)\" marker-end=\"url(#mk4)\"/><text x=\"98.0\" y=\"141.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">−3</text><text x=\"142.0\" y=\"141.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">−2</text><text x=\"186.0\" y=\"141.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">−1</text><text x=\"274.0\" y=\"141.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">1</text><text x=\"318.0\" y=\"141.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">2</text><text x=\"362.0\" y=\"141.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">3</text><text x=\"222.0\" y=\"207.0\" font-size=\"11\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">−3</text><text x=\"222.0\" y=\"181.0\" font-size=\"11\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">−2</text><text x=\"222.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">−1</text><text x=\"222.0\" y=\"103.0\" font-size=\"11\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">1</text><text x=\"222.0\" y=\"77.0\" font-size=\"11\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">2</text><text x=\"222.0\" y=\"51.0\" font-size=\"11\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">3</text><polyline points=\"203.6,234.2 384.0,21.0\" fill=\"none\" stroke=\"var(--c4)\" stroke-width=\"2.6\"/><polyline points=\"203.6,26.2 335.6,260.2\" fill=\"none\" stroke=\"var(--c3)\" stroke-width=\"2.6\"/><circle cx=\"274\" cy=\"151\" r=\"7\" fill=\"var(--amber)\" stroke=\"var(--paper)\" stroke-width=\"2\"/><text x=\"286.0\" y=\"173.0\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--amber)\" font-weight=\"800\"  direction=\"ltr\">(1 , −1)</text><text x=\"366.4\" y=\"45.8\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--c4)\" font-weight=\"800\"  direction=\"ltr\">2x − y = 3</text><text x=\"198.7\" y=\"32.8\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--c3)\" font-weight=\"800\"  direction=\"ltr\">3x + y = 2</text></svg><figcaption>كل معادلة خط مستقيم، والحل هو نقطة التقاطع <span class=\"fm\" dir=\"ltr\">x = 1 , y = −1</span></figcaption></figure>"
 },
 {
  "h": "نظام معادلتين: المعادلة المصفوفية",
  "html": "<p>هنا نستخدم ما تعلمناه في المصفوفات: نكتب النظام كله في مصفوفات ثم نحله بالمعكوس.</p><p>نكتب النظام على صورة {AX = B}: {A} مصفوفة المعاملات، و{X} المجاهيل، و{B} الثوابت. ثم:</p>\n   <div class=\"rule\">{X = A^{−1}B}  بشرط  {|A| ≠ 0}</div>\n   <details class=\"ex\"><summary>{x + y = 5} و {x − y = 1}</summary><p>{A = [[m 1,1;1,−1]]}، {|A| = −1 − 1 = −2}</p><p>{A^{−1} = [1|−2][[m −1,−1;−1,1]]}</p><p>{[[m x;y]] = [1|−2][[m −1,−1;−1,1]][[m 5;1]] = [1|−2][[m −6;−4]] = [[m 3;2]]}</p></details>\n   <details class=\"ex\"><summary>{2x + 3y = 1} و {3x − 4y = 2}</summary><p>{|A| = −8 − 9 = −17}</p><p>{[[m x;y]] = [1|−17][[m −4,−3;−3,2]][[m 1;2]] = [1|−17][[m −10;1]]} ← {x = [10|17]}، {y = −[1|17]}</p></details>\n   <p>إذا كان {|A| = 0} (مثل {3x + y = 5}، {6x + 2y = 1}) فلا معكوس ولا يوجد حل.</p><div class=\"why\"><b class=\"k\">ليش؟</b> في الأعداد: {3x = 6} نحلها بضرب الطرفين في {[1|3]}. وفي المصفوفات: {AX = B} نحلها بضرب الطرفين في {A^{−1}}، فيصير {X = A^{−1}B}.</div><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) {A} = المعاملات، {B} = الأرقام بعد =. ٢) احسب {|A|}. ٣) أوجد {A^{−1}}. ٤) اضرب {A^{−1}B}.</div>"
 },
 {
  "h": "نظام معادلتين: طريقة كرايمر",
  "html": "<p>كرايمر طريقة تحل النظام <b>بالمحددات فقط</b>، دون معكوس.</p><p>للنظام {a_1x + b_1y = c_1} و {a_2x + b_2y = c_2}:</p>\n   <div class=\"rule\">{D = [[d a_1,b_1;a_2,b_2]]}، {D_x = [[d c_1,b_1;c_2,b_2]]}، {D_y = [[d a_1,c_1;a_2,c_2]]}، {x = [D_x|D]}، {y = [D_y|D]}</div>\n   <ul><li>{D ≠ 0}: حل وحيد.</li><li>{D = 0} وأحد محددات المجاهيل ≠ 0: النظام <b>مستحيل الحل</b>.</li><li>{D = 0} وكل محددات المجاهيل = 0: <b>عدد لا نهائي</b> من الحلول.</li></ul>\n   <details class=\"ex\"><summary>{4x + 5y = 3} و {x + y = 1}</summary><p>{D = 4 − 5 = −1}، {D_x = 3 − 5 = −2}، {D_y = 4 − 3 = 1}</p><p>{x = [−2|−1] = 2}، {y = [1|−1] = −1}</p></details>\n   <details class=\"ex\"><summary>{2x + 6y = 4} و {x + 3y = 2}</summary><p>{D = 6 − 6 = 0}، {D_x = 12 − 12 = 0}، {D_y = 4 − 4 = 0} ← عدد لا نهائي من الحلول</p></details>\n   <details class=\"ex\"><summary>{−2x + y = 5} و {x − 0.5y = 2}</summary><p>{D = 1 − 1 = 0}، {D_x = −2.5 − 2 = −4.5 ≠ 0} ← مستحيل الحل</p></details><div class=\"why\"><b class=\"k\">كيف تتذكر {D_x} و{D_y}؟</b> {D} محدد المعاملات. و{D_x}: نفس {D} لكن نضع عمود الثوابت مكان عمود {x}. و{D_y}: عمود الثوابت مكان عمود {y}.</div><div class=\"why\"><b class=\"k\">ليش؟</b> عندما {D = 0} المعادلتان «متوازيتان» أو «متطابقتان»: إما لا تلتقيان أبداً (مستحيل الحل)، أو هما نفس الخط (حلول لا نهائية).</div><figure class=\"fig\"><svg viewBox=\"0 0 470 190\" role=\"img\" aria-label=\"حالات حل النظام بكرايمر\"><rect x=\"322\" y=\"14\" width=\"136\" height=\"110\" rx=\"8\" fill=\"var(--soft)\" stroke=\"var(--line)\"/><line x1=\"334\" y1=\"110\" x2=\"446\" y2=\"30\" stroke=\"var(--c4)\" stroke-width=\"2.6\"/><line x1=\"334\" y1=\"34\" x2=\"446\" y2=\"106\" stroke=\"var(--c3)\" stroke-width=\"2.6\"/><circle cx=\"390\" cy=\"70\" r=\"6\" fill=\"var(--amber)\"/><text x=\"390.0\" y=\"148.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ok)\" font-weight=\"800\"  direction=\"rtl\">حل وحيد</text><text x=\"390.0\" y=\"168.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">D ≠ 0</text><rect x=\"167\" y=\"14\" width=\"136\" height=\"110\" rx=\"8\" fill=\"var(--soft)\" stroke=\"var(--line)\"/><line x1=\"179\" y1=\"96\" x2=\"275\" y2=\"30\" stroke=\"var(--c4)\" stroke-width=\"2.6\"/><line x1=\"195\" y1=\"112\" x2=\"291\" y2=\"46\" stroke=\"var(--c3)\" stroke-width=\"2.6\"/><text x=\"235.0\" y=\"148.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--bad)\" font-weight=\"800\"  direction=\"rtl\">مستحيل الحل</text><text x=\"235.0\" y=\"168.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">D = 0 ومحدد مجهول ≠ 0</text><rect x=\"12\" y=\"14\" width=\"136\" height=\"110\" rx=\"8\" fill=\"var(--soft)\" stroke=\"var(--line)\"/><line x1=\"24\" y1=\"104\" x2=\"136\" y2=\"34\" stroke=\"var(--c4)\" stroke-width=\"7\" stroke-opacity=\".35\"/><line x1=\"24\" y1=\"104\" x2=\"136\" y2=\"34\" stroke=\"var(--c3)\" stroke-width=\"2.4\" stroke-dasharray=\"6 4\"/><text x=\"80.0\" y=\"148.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--amber)\" font-weight=\"800\"  direction=\"rtl\">لا نهائي</text><text x=\"80.0\" y=\"168.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">D = 0 وكل المحددات = 0</text></svg><figcaption>خطان متقاطعان، أو متوازيان لا يلتقيان، أو منطبقان يلتقيان في كل نقطة.</figcaption></figure>"
 },
 {
  "h": "نظام ثلاث معادلات (كرايمر)",
  "html": "<p>نفس الفكرة بمحددات {3×3}: {x = [D_x|D]}، {y = [D_y|D]}، {z = [D_z|D]}، حيث نستبدل عمود المجهول بعمود الثوابت.</p>\n   <details class=\"ex\"><summary>{x + y + z = 6}، {2x + 3y + z = 11}، {3x + 2y + 2z = 13}</summary><p>{D = [[d 1,1,1;2,3,1;3,2,2]] = −2}</p><p>{D_x = −2}، {D_y = −4}، {D_z = −6}</p><p>{x = 1}، {y = 2}، {z = 3}، وتحقّق: {1 + 2 + 3 = 6} ✓</p></details><div class=\"why\"><b class=\"k\">ببساطة:</b> نفس خطوات كرايمر لمعادلتين، لكن المحددات {3 × 3} تُحسب بطريقة ساروس.</div>"
 }
],
 "summary": [
  "الخطية: انقل مع عكس الإشارة، اجمع، اقسم على المعامل.",
  "التربيعية: {x = [−b ± √(Δ)|2a]}، و{Δ = b^2 − 4ac}.",
  "{Δ > 0} حلان، {Δ = 0} حل واحد، {Δ < 0} لا حل حقيقي.",
  "الحذف: وحّد معامل مجهول بإشارتين متعاكستين ثم اجمع، ثم عوّض، ثم تحقّق في المعادلة الأخرى.",
  "المصفوفية: {X = A^{−1}B} إذا {|A| ≠ 0}.",
  "كرايمر: {x = D_x/D}. و{D = 0} مع محدد مجهول ≠ 0 ← مستحيل، ومع كلها 0 ← لا نهائي."
 ],
 "formulas": [
  [
   "القانون العام",
   "{x = [−b ± √(b^2 − 4ac)|2a]}"
  ],
  [
   "المميز",
   "{Δ = b^2 − 4ac}"
  ],
  [
   "المعادلة المصفوفية",
   "{X = A^{−1}B}"
  ],
  [
   "كرايمر",
   "{x = [D_x|D] , y = [D_y|D]}"
  ]
 ],
 "cards": [
  [
   "{Δ < 0} تعني؟",
   "لا توجد حلول حقيقية"
  ],
  [
   "حل {x^2 + 5x + 6 = 0}؟",
   "{x = −2} أو {x = −3}"
  ],
  [
   "إذا {b = −7} فإن {−b}؟",
   "{+7}"
  ],
  [
   "{D = 0} و{D_x ≠ 0}؟",
   "النظام مستحيل الحل"
  ],
  [
   "{D = D_x = D_y = 0}؟",
   "عدد لا نهائي من الحلول"
  ],
  [
   "شرط حل {AX = B} بالمعكوس؟",
   "{|A| ≠ 0}"
  ],
  [
   "أين تتحقق من حل النظام؟",
   "في المعادلة التي لم تستخدمها لإيجاد المجهول الثاني"
  ]
 ],
 "fixed": [
 {
  "topic": "المميز",
  "q": "إذا كان {Δ = 0} فللمعادلة حل حقيقي واحد.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "{x = −[b|2a]}.",
  "tf": true
 },
 {
  "topic": "كرايمر",
  "q": "إذا كان {D = 0} وكل محددات المجاهيل أصفار، فالنظام مستحيل الحل.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "في هذه الحالة عدد لا نهائي من الحلول. المستحيل: {D = 0} وأحد المحددات ≠ 0.",
  "tf": true
 },
 {
  "topic": "المصفوفية",
  "q": "حل المعادلة المصفوفية {AX = B} هو {X = A^{−1}B}.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "نضرب الطرفين في {A^{−1}} من اليسار.",
  "tf": true
 },
 {
  "topic": "التربيعية",
  "q": "في القانون العام إذا كانت {b = −4} فإن {−b = −4}.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "{−b = 4}.",
  "tf": true
 }
],
 "gens": [
  ()=>{const x=rnz(-6,9),a=ri(3,9),c=ri(1,a-1),b=rnz(-9,9),d=(a-c)*x+b;const L=`${term(a,'x',true)}${term(b,'',false)}`,R=`${term(c,'x',true)}${term(d,'',false)}`;
   return mcq({topic:'الخطية',q:`حل المعادلة {${L} = ${R}}:`,e:`{${a}x − ${c}x = ${N(d)} − (${N(b)})} ← {${a-c}x = ${N(d-b)}} ← {x = ${N(x)}}.`},'x = '+N(x),['x = '+N(-x),'x = '+fr(d+b,a-c),'x = '+fr(d-b,a+c),'x = '+N(x+1)])},

  ()=>{const a=ri(2,6),x=rnz(-6,9),b=rnz(-9,9),c=a*x+b;
   return mcq({topic:'الخطية',q:`حل المعادلة {${term(a,'x',true)}${term(b,'',false)} = ${N(c)}}:`,e:`{${a}x = ${N(c)} − (${N(b)}) = ${N(c-b)}} ← {x = ${N(x)}}.`},'x = '+N(x),['x = '+N(-x),(c+b)%a===0?'x = '+N((c+b)/a):null,'x = '+N(c-b),'x = '+N(x+1),'x = '+N(x-2)])},

  ()=>{let r1=rnz(-6,6),r2=rnz(-6,6);while(Math.abs(r2)===Math.abs(r1))r2=rnz(-6,6);const b=-(r1+r2),c=r1*r2;if(b===0)return null;
   const S=(u,v)=>'⦃'+[u,v].sort((m,n)=>n-m).map(N).join(', ')+'⦄';
   return mcq({topic:'التربيعية',q:`مجموعة حل المعادلة {${poly(1,b,c)} = 0}:`,e:`{Δ = (${N(b)})^2 − 4(1)(${N(c)}) = ${(r1-r2)**2}}، و{−b = ${N(-b)}} ← {x = [${N(-b)} ± ${Math.abs(r1-r2)}|2]} ← {${N(Math.max(r1,r2))}} و{${N(Math.min(r1,r2))}}.`},S(r1,r2),[S(-r1,-r2),S(r1,-r2),S(-r1,r2)])},

  ()=>{const a=pk([1,1,2,3]),b=rnz(-7,7),c=rnz(-6,6),D=b*b-4*a*c;const cnt=D>0?'حلان حقيقيان':D===0?'حل حقيقي واحد':'لا توجد حلول حقيقية';
   return mcq({topic:'المميز',q:`عدد حلول المعادلة {${poly(a,b,c)} = 0} في {ℝ}:`,e:`{Δ = (${N(b)})^2 − 4(${a})(${N(c)}) = ${N(D)}} ← ${cnt}.`},cnt,['حلان حقيقيان','حل حقيقي واحد','لا توجد حلول حقيقية','ثلاثة حلول'])},

  ()=>{const a=pk([1,1,2,3]),b=rnz(-7,7),c=rnz(-6,6),D=b*b-4*a*c;
   return mcq({topic:'المميز',q:`قيمة المميز {Δ} للمعادلة {${poly(a,b,c)} = 0}:`,e:`{Δ = b^2 − 4ac = ${b*b} − (${N(4*a*c)}) = ${N(D)}}.`},N(D),[N(b*b+4*a*c),N(-D),N(-b*b-4*a*c),N(D+2)])},

  ()=>{const x=rnz(-5,6),y=rnz(-5,6);if(x===y||x===-y)return null;let a1,b1,a2,b2;do{a1=rnz(-4,5);b1=rnz(-4,5);a2=rnz(-4,5);b2=rnz(-4,5)}while(a1*b2-a2*b1===0);
   const c1=a1*x+b1*y,c2=a2*x+b2*y,D=a1*b2-a2*b1,Dx=c1*b2-c2*b1,Dy=a1*c2-a2*c1;const e1=`${term(a1,'x',true)}${term(b1,'y',false)} = ${N(c1)}`,e2=`${term(a2,'x',true)}${term(b2,'y',false)} = ${N(c2)}`;const P=(u,v)=>`x = ${N(u)} , y = ${N(v)}`;
   return mcq({topic:'نظام معادلتين',q:`حل النظام: {${e1}} و {${e2}}`,e:`كرايمر: {D = ${N(D)}}، {D_x = ${N(Dx)}}، {D_y = ${N(Dy)}} ← {x = ${N(x)}}، {y = ${N(y)}}. ويمكن الحل بالحذف أيضاً.`},P(x,y),[P(y,x),P(x,-y),P(-x,y),P(-x,-y)])},

  ()=>{let a1,b1,a2,b2;do{a1=rnz(-5,6);b1=rnz(-5,6);a2=rnz(-5,6);b2=rnz(-5,6)}while(a1*b2-a2*b1===0);const D=a1*b2-a2*b1;
   return mcq({topic:'كرايمر',q:`محدد الجملة {D} للنظام {${term(a1,'x',true)}${term(b1,'y',false)} = c_1} و {${term(a2,'x',true)}${term(b2,'y',false)} = c_2}:`,e:`{D = a_1b_2 − a_2b_1 = (${N(a1)})(${N(b2)}) − (${N(a2)})(${N(b1)}) = ${N(D)}}.`},N(D),[N(a1*b2+a2*b1),N(-D),N(a1*a2-b1*b2),N(D+1)])},

  ()=>{const a=rnz(-4,5),b=rnz(-4,5),k=pk([2,3,-2]),c=rnz(-6,6),inf=Math.random()<.5,c2=inf?k*c:k*c+rnz(-3,3);const typ=inf?'عدد لا نهائي من الحلول':'مستحيلة الحل';
   return mcq({topic:'كرايمر',q:`النظام {${term(a,'x',true)}${term(b,'y',false)} = ${N(c)}} و {${term(k*a,'x',true)}${term(k*b,'y',false)} = ${N(c2)}}:`,e:`{D = (${N(a)})(${N(k*b)}) − (${N(k*a)})(${N(b)}) = 0}، و{D_x = (${N(c)})(${N(k*b)}) − (${N(c2)})(${N(b)}) = ${N(c*k*b-c2*b)}} ← ${typ}.`},typ,['له حل وحيد','عدد لا نهائي من الحلول','مستحيلة الحل','حلان فقط'])}
 ],
 "tool": function(el){el.innerHTML=`<section class="sec"><h2>معادلة الدرجة الثانية</h2><div class="form"><label>a ${inp('qa',1)}</label><label>b ${inp('qb',5)}</label><label>c ${inp('qc',6)}</label><button class="btn" id="qgo">حل</button></div><div id="qout"></div></section>
 <section class="sec"><h2>نظام معادلتين (كرايمر)</h2><div class="form sys">${inp('s1',2,3.2)}<span>x +</span>${inp('s2',-1,3.2)}<span>y =</span>${inp('s3',3,3.2)}</div><div class="form sys">${inp('s4',3,3.2)}<span>x +</span>${inp('s5',1,3.2)}<span>y =</span>${inp('s6',2,3.2)}</div><div class="actions"><button class="btn" id="sgo">حل</button></div><div id="sout"></div></section>
 <section class="sec"><h2>نظام ثلاث معادلات (كرايمر)</h2>${[0,1,2].map(r=>`<div class="form sys">${inp('t'+(r*4),[1,2,3][r],3)}<span>x +</span>${inp('t'+(r*4+1),[1,3,2][r],3)}<span>y +</span>${inp('t'+(r*4+2),[1,1,2][r],3)}<span>z =</span>${inp('t'+(r*4+3),[6,11,13][r],3)}</div>`).join('')}<div class="actions"><button class="btn" id="tgo">حل</button></div><div id="tout"></div></section>`;
  const qgo=()=>{const a=num('qa'),b=num('qb'),c=num('qc');if(!a){$('#qout').innerHTML=out('a لا يساوي صفراً (وإلا صارت خطية).');return}const D=b*b-4*a*c;const P=x=>x<0?`(${N(x)})`:N(x);
   let h=`{a = ${N(a)} , b = ${N(b)} , c = ${N(c)}}<br>{Δ = ${P(b)}^2 − 4(${N(a)})(${N(c)}) = ${N(b*b)} − (${N(4*a*c)}) = ${N(D)}}<br>`;
   if(D<0)h+=`{Δ < 0}: لا توجد حلول حقيقية.`;else if(D===0)h+=`{Δ = 0}: حل واحد {x = [−b|2a] = [${N(-b)}|${N(2*a)}] = ${sx(-b/(2*a))}}`;
   else{const r=Math.sqrt(D),perfect=Number.isInteger(r);h+=`{Δ > 0}: حلان. و{−b = ${N(-b)}}<br>{x = [${N(-b)} ± √(${D})|${N(2*a)}]${perfect?` = [${N(-b)} ± ${r}|${N(2*a)}]`:''}}<br>{x_1 = ${sx((-b+r)/(2*a))}}، {x_2 = ${sx((-b-r)/(2*a))}}`}
   $('#qout').innerHTML=out(fmt(h))};
  const sgo=()=>{const [a1,b1,c1,a2,b2,c2]=[1,2,3,4,5,6].map(k=>num('s'+k));const D=a1*b2-a2*b1,Dx=c1*b2-c2*b1,Dy=a1*c2-a2*c1;const S=N;
   let h=`{D = (${S(a1)})(${S(b2)}) − (${S(a2)})(${S(b1)}) = ${S(D)}}<br>{D_x = (${S(c1)})(${S(b2)}) − (${S(c2)})(${S(b1)}) = ${S(Dx)}}<br>{D_y = (${S(a1)})(${S(c2)}) − (${S(a2)})(${S(c1)}) = ${S(Dy)}}<br>`;
   if(D!==0)h+=`حل وحيد: {x = [${S(Dx)}|${S(D)}] = ${sx(Dx/D)}}، {y = [${S(Dy)}|${S(D)}] = ${sx(Dy/D)}}`;else h+=(Dx||Dy)?'{D = 0} وأحد محددات المجاهيل ≠ 0: <b>مستحيلة الحل</b>.':'{D = 0} وكل محددات المجاهيل أصفار: <b>عدد لا نهائي من الحلول</b>.';
   $('#sout').innerHTML=out(fmt(h))};
  const d3=m=>m[0][0]*m[1][1]*m[2][2]+m[0][1]*m[1][2]*m[2][0]+m[0][2]*m[1][0]*m[2][1]-m[2][0]*m[1][1]*m[0][2]-m[2][1]*m[1][2]*m[0][0]-m[2][2]*m[1][0]*m[0][1];
  const tgo=()=>{const r=[0,1,2].map(i=>[0,1,2,3].map(j=>num('t'+(i*4+j))));const A=r.map(x=>x.slice(0,3)),c=r.map(x=>x[3]);const rep=k=>A.map((row,i)=>row.map((v,j)=>j===k?c[i]:v));
   const D=d3(A),Dx=d3(rep(0)),Dy=d3(rep(1)),Dz=d3(rep(2));let h=`{D = ${det(A.map(x=>x.map(N)))} = ${N(D)}}<br>{D_x = ${N(Dx)}}، {D_y = ${N(Dy)}}، {D_z = ${N(Dz)}}<br>`;
   if(D!==0)h+=`{x = ${sx(Dx/D)}}، {y = ${sx(Dy/D)}}، {z = ${sx(Dz/D)}}`;else h+=(Dx||Dy||Dz)?'مستحيلة الحل.':'عدد لا نهائي من الحلول.';$('#tout').innerHTML=out(fmt(h))};
  $('#qgo').onclick=qgo;$('#sgo').onclick=sgo;$('#tgo').onclick=tgo;qgo();sgo();tgo()}
});
