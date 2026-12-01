// المحاضرة 1: العمليات على الأعداد النسبية والحقيقية
// ملف محاضرة مستقل. صيغة الملف موضحة في lectures/README.md
registerLecture({
 "id": "l1",
 "n": 1,
 "hours": 3,
 "title": "العمليات على الأعداد النسبية والحقيقية",
 "short": "الكسور والعشرية وترتيب العمليات",
 "intro": "الوحدة الثانية من الحقيبة: كيف نجري العمليات الأربع على الكسور والأعداد العشرية، وكيف نقرّب، وما خصائص الأعداد الحقيقية، وبأي ترتيب نحسب.",
 "explain": [
 {
  "h": "الكسر ومكوّناته",
  "html": "<p>الكسر طريقة لكتابة <b>جزء من شيء كامل</b>. المقام يقول لك: الشيء الكامل قُسم إلى كم جزء متساوٍ؟ والبسط يقول: كم جزءاً أخذنا من هذه الأجزاء؟</p><div class=\"why\"><b class=\"k\">مثال من الواقع:</b> بيتزا قُسمت إلى 8 قطع متساوية وأكلت منها 3، فأنت أكلت {[3|8]} من البيتزا. المقام 8 (عدد القطع كلها)، والبسط 3 (اللي أخذتها).</div><p>الكسر {[a|b]} يتكون من <b>بسط</b> {a} و<b>مقام</b> {b}، والمقام لا يساوي صفراً {(b ≠ 0)}.</p><div class=\"why\"><b class=\"k\">ليش؟</b> المقام لا يكون صفراً لأن التقسيم على صفر ليس له معنى: لا يمكن أن تقسم شيئاً إلى «صفر أجزاء».</div><div class=\"why\"><b class=\"k\">ببساطة:</b> كلما كبر المقام صغرت القطعة: {[1|8]} أصغر من {[1|2]}، لأنك قسمت الشيء لقطع أكثر.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 150\" role=\"img\" aria-label=\"مكونات الكسر\"><rect x=\"160\" y=\"40\" width=\"32\" height=\"48\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"194\" y=\"40\" width=\"32\" height=\"48\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"40\" width=\"32\" height=\"48\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"262\" y=\"40\" width=\"32\" height=\"48\" rx=\"4\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\"/><rect x=\"296\" y=\"40\" width=\"32\" height=\"48\" rx=\"4\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\"/><rect x=\"330\" y=\"40\" width=\"32\" height=\"48\" rx=\"4\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\"/><rect x=\"364\" y=\"40\" width=\"32\" height=\"48\" rx=\"4\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\"/><rect x=\"398\" y=\"40\" width=\"32\" height=\"48\" rx=\"4\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\"/><text x=\"90.0\" y=\"56.0\" font-size=\"26\" text-anchor=\"middle\" fill=\"var(--c1)\" font-weight=\"800\"  direction=\"ltr\">3</text><line x1=\"74.4\" y1=\"61\" x2=\"105.6\" y2=\"61\" stroke=\"var(--c1)\" stroke-width=\"1.6\"/><text x=\"90.0\" y=\"88.0\" font-size=\"26\" text-anchor=\"middle\" fill=\"var(--c1)\" font-weight=\"800\"  direction=\"ltr\">8</text><text x=\"36.0\" y=\"50.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--c1)\" font-weight=\"700\"  direction=\"rtl\">البسط</text><text x=\"36.0\" y=\"94.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">المقام</text><text x=\"212.0\" y=\"112.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--c1)\" font-weight=\"700\"  direction=\"rtl\">الأجزاء المأخوذة: 3</text><text x=\"330.0\" y=\"112.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">عدد الأجزاء كلها: 8</text><line x1=\"160\" y1=\"124\" x2=\"430\" y2=\"124\" stroke=\"var(--muted)\"/><line x1=\"160\" y1=\"98\" x2=\"262\" y2=\"98\" stroke=\"var(--c1)\" stroke-width=\"2\"/></svg><figcaption>المقام يقسّم الكل إلى أجزاء متساوية، والبسط يعدّ كم جزءاً أخذنا. لذلك لا يكون المقام صفراً.</figcaption></figure>"
 },
 {
  "h": "ضرب الكسور",
  "html": "<p>في الضرب لا نحتاج توحيد المقامات أبداً، وهذا يجعله أسهل عمليات الكسور.</p><p>نضرب البسط في البسط، والمقام في المقام، ثم نختصر.</p>\n   <div class=\"rule\">{[a|b] × [c|d] = [a × c|b × d]}</div>\n   <details class=\"ex\"><summary>مثال: {[2|4] × [3|4]} و {[4|5] × [5|6]}</summary>\n   <p>{[2|4] × [3|4] = [2 × 3|4 × 4] = [6|16] = [3|8]}</p><p>{[4|5] × [5|6] = [20|30] = [2|3]}</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> ضرب كسر في كسر يعني «أخذ جزء من جزء». {[1|2] × [1|3]} يعني نصف الثلث، وهو {[1|6]}. ولهذا ناتج ضرب كسرين أقل من واحد يكون أصغر من كل منهما.</div><div class=\"why\"><b class=\"k\">الاختصار:</b> قسّم البسط والمقام على نفس العدد حتى لا يبقى بينهما عامل مشترك. مثلاً {[6|16]}: كلاهما يقبل القسمة على 2 فيصير {[3|8]}. ويمكنك أن تختصر قبل الضرب لتريح نفسك من الأرقام الكبيرة.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 230\" role=\"img\" aria-label=\"نموذج المساحة لضرب الكسور\"><rect x=\"382\" y=\"24\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"338\" y=\"24\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"294\" y=\"24\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c2)\" fill-opacity=\"0.28\" stroke=\"var(--line)\"/><rect x=\"250\" y=\"24\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c2)\" fill-opacity=\"0.28\" stroke=\"var(--line)\"/><rect x=\"382\" y=\"68\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"338\" y=\"68\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"294\" y=\"68\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c2)\" fill-opacity=\"0.28\" stroke=\"var(--line)\"/><rect x=\"250\" y=\"68\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c2)\" fill-opacity=\"0.28\" stroke=\"var(--line)\"/><rect x=\"382\" y=\"112\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"338\" y=\"112\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.85\" stroke=\"var(--line)\"/><rect x=\"294\" y=\"112\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c2)\" fill-opacity=\"0.28\" stroke=\"var(--line)\"/><rect x=\"250\" y=\"112\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c2)\" fill-opacity=\"0.28\" stroke=\"var(--line)\"/><rect x=\"382\" y=\"156\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.25\" stroke=\"var(--line)\"/><rect x=\"338\" y=\"156\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--c1)\" fill-opacity=\"0.25\" stroke=\"var(--line)\"/><rect x=\"294\" y=\"156\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\"/><rect x=\"250\" y=\"156\" width=\"42\" height=\"42\" rx=\"4\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\"/><text x=\"382.0\" y=\"218.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--c1)\" font-weight=\"700\"  direction=\"rtl\">عمودان من 4 = 2/4</text><text x=\"240.0\" y=\"94.0\" font-size=\"12\" text-anchor=\"start\" fill=\"var(--c2)\" font-weight=\"700\"  direction=\"rtl\">3 صفوف من 4</text><text x=\"240.0\" y=\"112.0\" font-size=\"12\" text-anchor=\"end\" fill=\"var(--c2)\" font-weight=\"700\"  direction=\"ltr\">= 3/4</text><text x=\"120.0\" y=\"160.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--c1)\" font-weight=\"800\"  direction=\"ltr\">2/4 × 3/4 = 6/16 = 3/8</text><text x=\"120.0\" y=\"186.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">المربعات الداكنة: 6 من 16</text></svg><figcaption>ضرب الكسرين = المنطقة المشتركة بينهما. نعدّ المربعات الداكنة (البسط) من كل المربعات (المقام).</figcaption></figure>"
 },
 {
  "h": "قسمة الكسور",
  "html": "<p>القسمة على كسر لها حيلة واحدة: <b>نقلب الكسر الثاني ونحوّل القسمة إلى ضرب</b>، ثم نكمل كأنها مسألة ضرب عادية.</p><p>نحوّل القسمة إلى ضرب: الكسر الأول × <b>مقلوب</b> الكسر الثاني.</p>\n   <div class=\"rule\">{[a|b] ÷ [c|d] = [a|b] × [d|c]}</div>\n   <details class=\"ex\"><summary>مثال: {[2|4] ÷ [5|6]} و {[3|8] ÷ [9|7]}</summary>\n   <p>{[2|4] ÷ [5|6] = [2|4] × [6|5] = [12|20] = [3|5]}</p><p>{[3|8] ÷ [9|7] = [3|8] × [7|9] = [21|72] = [7|24]}</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> القسمة تسأل: «كم مرة يدخل الثاني في الأول؟». {2 ÷ [1|2]} تسأل: كم نصفاً في 2؟ الجواب 4، وهو نفس {2 × 2}. لهذا القسمة على كسر = الضرب في مقلوبه.</div><div class=\"why warn\"><b class=\"k\">انتبه:</b> نقلب <b>الكسر الثاني فقط</b> (المقسوم عليه)، ويبقى الأول كما هو.</div>"
 },
 {
  "h": "جمع الكسور وطرحها",
  "html": "<p>في الجمع والطرح <b>لازم المقامات تكون متساوية</b>، لأنك لا تستطيع أن تجمع قطعاً بأحجام مختلفة مباشرة.</p><div class=\"why\"><b class=\"k\">مثال من الواقع:</b> ربع بيتزا + ثُمن بيتزا: القطع مختلفة الحجم. نحول الربع إلى ثُمنين، فيصير المجموع ثلاثة أثمان {[3|8]}.</div><p><b>المقامات متساوية:</b> نجمع أو نطرح البسوط ونترك المقام كما هو.</p>\n   <div class=\"rule\">{[a|b] ± [c|b] = [a ± c|b]}</div>\n   <p><b>المقامات مختلفة:</b> نستخدم الضرب التبادلي.</p>\n   <div class=\"rule\">{[a|b] ± [c|d] = [a × d ± c × b|b × d]}</div>\n   <details class=\"ex\"><summary>مثال: {[2|5] + [3|4]} و {[4|5] − [5|6]}</summary>\n   <p>{[2|5] + [3|4] = [2 × 4 + 3 × 5|20] = [8 + 15|20] = [23|20]}</p><p>{[4|5] − [5|6] = [24 − 25|30] = −[1|30]}</p></details>\n   <details class=\"ex\"><summary>مثال: {[3|4] − [2|6]} و {[2|3] + [7|9]}</summary>\n   <p>{[3|4] − [2|6] = [18 − 8|24] = [10|24] = [5|12]}</p><p>{[2|3] + [7|9] = [18 + 21|27] = [39|27] = [13|9]}</p></details><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) المقامات متساوية؟ اجمع البسوط مباشرة. ٢) مختلفة؟ اضرب تبادلياً: بسط الأول × مقام الثاني، وبسط الثاني × مقام الأول، والمقام الجديد = حاصل ضرب المقامين. ٣) اختصر الناتج.</div><div class=\"why warn\"><b class=\"k\">انتبه:</b> خطأ شائع: جمع البسط مع البسط والمقام مع المقام. {[1|2] + [1|3]} ليست {[2|5]} بل {[5|6]}.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 200\" role=\"img\" aria-label=\"توحيد المقامات في الجمع\"><rect x=\"344.0\" y=\"20\" width=\"76.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"268.0\" y=\"20\" width=\"76.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"192.0\" y=\"20\" width=\"76.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"116.0\" y=\"20\" width=\"76.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"40.0\" y=\"20\" width=\"76.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><text x=\"32.0\" y=\"38.0\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">2/5</text><rect x=\"401.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"382.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"363.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"344.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"325.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"306.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"287.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"268.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--c1)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"249.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"230.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"211.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"192.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"173.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"154.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"135.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"116.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"97.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"78.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"59.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"40.0\" y=\"56\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><text x=\"32.0\" y=\"74.0\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">8/20</text><rect x=\"325.0\" y=\"104\" width=\"95.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"230.0\" y=\"104\" width=\"95.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"135.0\" y=\"104\" width=\"95.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"40.0\" y=\"104\" width=\"95.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><text x=\"32.0\" y=\"122.0\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">3/4</text><rect x=\"401.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"382.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"363.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"344.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"325.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"306.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"287.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"268.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"249.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"230.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"211.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"192.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"173.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"154.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"135.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--c2)\" fill-opacity=\"0.8\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"116.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"97.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"78.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"59.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><rect x=\"40.0\" y=\"140\" width=\"19.0\" height=\"26\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--paper)\" stroke-width=\"1.2\"/><text x=\"32.0\" y=\"158.0\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">15/20</text><text x=\"230.0\" y=\"190.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">8/20 + 15/20 = 23/20</text></svg><figcaption>لا نجمع أجزاءً مختلفة الحجم. نقسّم الكسرين إلى أجزاء بحجم واحد (عشرينات) ثم نعدّها.</figcaption></figure>"
 },
 {
  "h": "جمع الأعداد العشرية وطرحها",
  "html": "<p>نوحّد عدد الخانات بعد الفاصلة بإضافة أصفار على اليمين، ونجعل <b>الفواصل تحت بعضها</b>، ثم نجمع أو نطرح.</p>\n   <details class=\"ex\"><summary>مثال: {3.125 + 21.32} و {6.48 − 1.3}</summary>\n   <p>{3.125 + 21.320 = 24.445}</p><p>{6.48 − 1.30 = 5.18}</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> الفاصلة تحدد قيمة كل رقم (آحاد، أعشار، أجزاء من مئة...). لو ما رتبت الفواصل تحت بعض، ستجمع أعشاراً مع أجزاء من مئة وتطلع النتيجة خطأ. والأصفار المضافة يمين الفاصلة لا تغير قيمة العدد: {21.32 = 21.320}.</div>"
 },
 {
  "h": "ضرب الأعداد العشرية",
  "html": "<p>نضرب كأن العددين صحيحان، ثم نعدّ الخانات العشرية في العددين معاً ونضع الفاصلة في الناتج بنفس العدد.</p>\n   <details class=\"ex\"><summary>مثال: {3.24 × 2.1} و {5.2 × 4.21}</summary>\n   <p>{324 × 21 = 6804} والخانات {2 + 1 = 3} ← {6.804}</p><p>{52 × 421 = 21892} والخانات {1 + 2 = 3} ← {21.892}</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> عند الضرب نتجاهل الفاصلة مؤقتاً ونرجعها في النهاية. عدد الخانات العشرية في الناتج = مجموع خانات العددين، لأن {0.1 × 0.01 = 0.001}: خانة + خانتين = ثلاث خانات.</div><div class=\"why\"><b class=\"k\">ببساطة:</b> اضرب كأنها أعداد صحيحة، ثم عُدّ الخانات بعد الفاصلة في العددين واجمعها، وضع الفاصلة في الناتج بنفس العدد من اليمين.</div>"
 },
 {
  "h": "قسمة الأعداد العشرية",
  "html": "<p>نساوي عدد الخانات في العددين بإضافة أصفار، ثم نحذف الفواصل ونقسم كأنها أعداد صحيحة.</p>\n   <details class=\"ex\"><summary>مثال: {13.392 ÷ 3.1} و {151.34 ÷ 65.8}</summary>\n   <p>{13.392 ÷ 3.100 = 13392 ÷ 3100 = 4.32}، وللتحقق: {3.1 × 4.32 = 13.392}</p><p>{151.34 ÷ 65.80 = 15134 ÷ 6580 = 2.3}</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> ضرب العددين في نفس القوة من 10 لا يغير ناتج القسمة: {13.392 ÷ 3.1} نفس {13392 ÷ 3100}. وهكذا نتخلص من الفواصل ونقسم براحة.</div><div class=\"why\"><b class=\"k\">ببساطة:</b> تحقق دائماً بالضرب: الناتج × المقسوم عليه لازم يرجع لك المقسوم.</div>"
 },
 {
  "h": "تقريب الأعداد العشرية",
  "html": "<p>التقريب يعني أن نكتب العدد بعدد أقل من الخانات مع البقاء قريبين من قيمته الحقيقية.</p><div class=\"why\"><b class=\"k\">مثال من الواقع:</b> سعر 12.678 ريال نقرّبه لأقرب هللة (جزء من مئة) فيصير 12.68.</div><p>ننظر إلى الرقم الذي <b>بعد</b> المنزلة المطلوبة مباشرةً:</p>\n   <ul><li>إذا كان {0} إلى {4}: يبقى رقم المنزلة كما هو.</li><li>إذا كان {5} إلى {9}: نضيف {1} إلى رقم المنزلة.</li><li>ثم نحذف كل الأرقام بعد المنزلة المطلوبة.</li></ul>\n   <div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>العدد</th><th>عدد صحيح</th><th>جزء من عشرة</th><th>جزء من مئة</th><th>جزء من ألف</th></tr>\n   <tr><td>3.62685</td><td>4</td><td>3.6</td><td>3.63</td><td>3.627</td></tr>\n   <tr><td>16.25217</td><td>16</td><td>16.3</td><td>16.25</td><td>16.252</td></tr>\n   <tr><td>8.5619</td><td>9</td><td>8.6</td><td>8.56</td><td>8.562</td></tr></table></div>\n   <p class=\"note\">في جدول الحقيبة ورد تقريب {8.5619} لأقرب جزء من عشرة {8.7}، والصحيح {8.6}.</p><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) حدّد المنزلة المطلوبة. ٢) انظر للرقم الذي على يسارها مباشرة (الذي بعدها). ٣) من 5 فأكثر: زِد رقم المنزلة واحداً. أقل من 5: اتركه. ٤) احذف ما بعد المنزلة.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 140\" role=\"img\" aria-label=\"تقريب العدد إلى جزء من مئة\"><defs><marker id=\"mkr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--amber)\"/></marker></defs><line x1=\"50\" y1=\"70\" x2=\"410\" y2=\"70\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"50.0\" y1=\"62\" x2=\"50.0\" y2=\"78\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"86.0\" y1=\"65\" x2=\"86.0\" y2=\"75\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"122.0\" y1=\"65\" x2=\"122.0\" y2=\"75\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"158.0\" y1=\"65\" x2=\"158.0\" y2=\"75\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"194.0\" y1=\"65\" x2=\"194.0\" y2=\"75\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"62\" x2=\"230.0\" y2=\"78\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"266.0\" y1=\"65\" x2=\"266.0\" y2=\"75\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"302.0\" y1=\"65\" x2=\"302.0\" y2=\"75\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"338.0\" y1=\"65\" x2=\"338.0\" y2=\"75\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"374.0\" y1=\"65\" x2=\"374.0\" y2=\"75\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"410.0\" y1=\"62\" x2=\"410.0\" y2=\"78\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"50.0\" y=\"98.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">3.62</text><text x=\"410.0\" y=\"98.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--c1)\" font-weight=\"800\"  direction=\"ltr\">3.63</text><text x=\"230.0\" y=\"98.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">3.625</text><circle cx=\"296.6\" cy=\"70\" r=\"7\" fill=\"var(--amber)\"/><text x=\"296.6\" y=\"44.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--amber)\" font-weight=\"800\"  direction=\"ltr\">3.62685</text><line x1=\"304.6\" y1=\"56\" x2=\"404.0\" y2=\"62\" stroke=\"var(--amber)\" stroke-width=\"2\" marker-end=\"url(#mkr)\"/><text x=\"140.0\" y=\"124.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">هنا ننزل</text><text x=\"320.0\" y=\"124.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--c1)\" font-weight=\"700\"  direction=\"rtl\">هنا نصعد</text></svg><figcaption>العدد أقرب إلى 3.63 لأن الرقم بعد منزلة المئات هو 6، أي تجاوز منتصف المسافة <span class=\"fm\" dir=\"ltr\">3.625</span>.</figcaption></figure>"
 },
 {
  "h": "خصائص الأعداد الحقيقية",
  "html": "<p>هذه الخصائص هي «قوانين اللعبة» التي تسمح لنا بترتيب الحسابات وتسهيلها. كل خاصية لها معنى بسيط:</p><ol><li><b>الإبدال:</b> ترتيب العددين لا يهم في الجمع والضرب: {3 + 5 = 5 + 3}. (لكن ليس في الطرح والقسمة.)</li><li><b>التجميع:</b> طريقة تجميع الأعداد بالأقواس لا تهم في الجمع والضرب.</li><li><b>العنصر المحايد:</b> العدد الذي لا يغير شيئاً: الصفر في الجمع، والواحد في الضرب.</li><li><b>النظير:</b> العدد الذي يرجعك إلى المحايد: نظير 5 في الجمع {−5} لأن المجموع صفر، ونظيره في الضرب {[1|5]} لأن حاصل الضرب واحد.</li><li><b>التوزيع:</b> الضرب يتوزع على الجمع: {3(4 + 2) = 3 × 4 + 3 × 2 = 18}.</li></ol><p>إذا كانت {a, b, c} أعداداً حقيقية:</p>\n   <div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>الخاصية</th><th>الجمع</th><th>الضرب</th></tr>\n   <tr><td>الإبدال</td><td>{a + b = b + a}</td><td>{a · b = b · a}</td></tr>\n   <tr><td>التجميع</td><td>{(a + b) + c = a + (b + c)}</td><td>{(a · b) · c = a · (b · c)}</td></tr>\n   <tr><td>العنصر المحايد</td><td>{a + 0 = a} (المحايد {0})</td><td>{a · 1 = a} (المحايد {1})</td></tr>\n   <tr><td>النظير</td><td>{a + (−a) = 0}</td><td>{a · [1|a] = 1 , a ≠ 0}</td></tr>\n   <tr><td>التوزيع</td><td colspan=\"2\">{a(b + c) = ab + ac}</td></tr></table></div>\n   <ul><li><b>النظير الجمعي:</b> نعكس الإشارة. نظير {5} هو {−5}.</li><li><b>النظير الضربي:</b> المقلوب <b>مع الاحتفاظ بالإشارة</b>. نظير {5} هو {[1|5]}، ونظير {(−7)} هو {−[1|7]}.</li><li>الصفر ليس له نظير ضربي.</li><li>أي عدد غير الصفر أسه صفر يساوي {1}: {a^0 = 1}، و{1^n = 1}.</li></ul>"
 },
 {
  "h": "ترتيب العمليات",
  "html": "<p>لو حسب كل شخص المسألة بترتيب مختلف لطلعت نتائج مختلفة. لهذا اتُّفق على ترتيب ثابت.</p><div class=\"why\"><b class=\"k\">مثال من الواقع:</b> {2 + 3 × 4}: لو جمعت أولاً يطلع 20، ولو ضربت أولاً يطلع 14. الصحيح 14 لأن الضرب قبل الجمع.</div><ol><li><b>الأقواس</b> أولاً، والعمليات فوق خط الكسر وتحته كلٌّ على حدة.</li><li><b>القوى والجذور.</b></li><li><b>الضرب والقسمة</b> حسب ترتيبها من اليسار إلى اليمين.</li><li><b>الجمع والطرح</b> حسب ترتيبها من اليسار إلى اليمين.</li></ol>\n   <details class=\"ex\"><summary>أمثلة من الكويز والمراجعة</summary>\n   <p>{24 ÷ 4 × 5 × 8 = 6 × 5 × 8 = 240}: القسمة والضرب في نفس الدرجة فنحسب من اليسار.</p>\n   <p>{5 + 2 − 3 × 4 = 5 + 2 − 12 = −5}</p>\n   <p>{−[5|12] + [7|4] × [2|3] = −[5|12] + [14|12] = [9|12] = [3|4]}</p>\n   <p>{−2^5 = −32}: الأس على {2} فقط والإشارة تبقى. أما {(−2)^4 = 16} لكن {−2^4 = −16}.</p>\n   <p>{3 − (−2) = 3 + 2 = 5}</p></details><div class=\"why warn\"><b class=\"k\">انتبه:</b> الضرب والقسمة في <b>نفس الدرجة</b>: لا يتقدم الضرب على القسمة، بل نأخذ الأسبق من اليسار. ونفس الكلام للجمع والطرح.</div><div class=\"why warn\"><b class=\"k\">انتبه:</b> {−2^4} تعني «سالب (2 أس 4)» = {−16}، أما {(−2)^4} فالأس على السالب كله = {16}. القوس هو الفرق.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 210\" role=\"img\" aria-label=\"سلّم ترتيب العمليات\"><rect x=\"300\" y=\"16\" width=\"150\" height=\"38\" rx=\"9\" fill=\"var(--c1)\" fill-opacity=\"0.9\"/><text x=\"440.0\" y=\"41.0\" font-size=\"13.5\" text-anchor=\"start\" fill=\"#fff\" font-weight=\"800\"  direction=\"rtl\">1. الأقواس</text><text x=\"290.0\" y=\"41.0\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"ltr\">( )</text><rect x=\"250\" y=\"62\" width=\"150\" height=\"38\" rx=\"9\" fill=\"var(--c1)\" fill-opacity=\"0.72\"/><text x=\"390.0\" y=\"87.0\" font-size=\"13.5\" text-anchor=\"start\" fill=\"#fff\" font-weight=\"800\"  direction=\"rtl\">2. القوى والجذور</text><text x=\"240.0\" y=\"87.0\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"ltr\">x² √</text><rect x=\"200\" y=\"108\" width=\"150\" height=\"38\" rx=\"9\" fill=\"var(--c1)\" fill-opacity=\"0.54\"/><text x=\"340.0\" y=\"133.0\" font-size=\"13.5\" text-anchor=\"start\" fill=\"#fff\" font-weight=\"800\"  direction=\"rtl\">3. الضرب والقسمة</text><text x=\"190.0\" y=\"133.0\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">× ÷ من اليسار</text><rect x=\"150\" y=\"154\" width=\"150\" height=\"38\" rx=\"9\" fill=\"var(--c1)\" fill-opacity=\"0.36\"/><text x=\"290.0\" y=\"179.0\" font-size=\"13.5\" text-anchor=\"start\" fill=\"#fff\" font-weight=\"800\"  direction=\"rtl\">4. الجمع والطرح</text><text x=\"140.0\" y=\"179.0\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">+ − من اليسار</text></svg><figcaption>ننزل السلّم درجة درجة. وعند تساوي الدرجة (ضرب وقسمة، أو جمع وطرح) نحسب من اليسار إلى اليمين.</figcaption></figure>"
 }
],
 "summary": [
  "ضرب الكسور: بسط × بسط ومقام × مقام، ثم نختصر.",
  "قسمة الكسور: الأول × مقلوب الثاني.",
  "جمع وطرح الكسور: مقامات متساوية ← نجمع البسوط. مقامات مختلفة ← {[ad ± cb|bd]}.",
  "العشرية: الفواصل تحت بعضها في الجمع والطرح، وعدّ الخانات في الضرب، وتوحيد الخانات في القسمة.",
  "التقريب: الرقم بعد المنزلة {0–4} يبقى، و{5–9} نضيف واحداً.",
  "المحايد الجمعي {0} والضربي {1}. النظير الجمعي يعكس الإشارة، والضربي يقلب العدد ويحتفظ بإشارته.",
  "ترتيب العمليات: أقواس ← قوى وجذور ← ضرب وقسمة من اليسار ← جمع وطرح من اليسار."
 ],
 "formulas": [
  [
   "ضرب كسرين",
   "{[a|b] × [c|d] = [ac|bd]}"
  ],
  [
   "قسمة كسرين",
   "{[a|b] ÷ [c|d] = [a|b] × [d|c]}"
  ],
  [
   "جمع بمقامات مختلفة",
   "{[a|b] + [c|d] = [ad + cb|bd]}"
  ],
  [
   "النظير الضربي",
   "{a × [1|a] = 1}"
  ],
  [
   "الأس صفر",
   "{a^0 = 1 , a ≠ 0}"
  ]
 ],
 "cards": [
  [
   "ما النظير الضربي للعدد {(−7)}؟",
   "{−[1|7]} لأن {(−7)(−[1|7]) = 1}"
  ],
  [
   "ما المحايد الجمعي؟",
   "الصفر: {a + 0 = a}"
  ],
  [
   "ما المحايد الضربي؟",
   "الواحد: {a × 1 = a}"
  ],
  [
   "كيف نقسم كسرين؟",
   "نضرب الأول في مقلوب الثاني"
  ],
  [
   "قيمة {−3^2}؟",
   "{−9}، لأن الأس على 3 فقط"
  ],
  [
   "قيمة {24 ÷ 4 × 5}؟",
   "{30}: من اليسار، {6 × 5}"
  ],
  [
   "قرّب {2.6315} لأقرب جزء من مئة",
   "{2.63} لأن الرقم التالي 1"
  ],
  [
   "خاصية {a(b + c) = ab + ac} اسمها؟",
   "خاصية التوزيع"
  ]
 ],
 "fixed": [
 {
  "topic": "النظير",
  "q": "النظير الضربي للعدد {(−6)} هو {[1|6]}.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "المقلوب يحتفظ بالإشارة: {−[1|6]}.",
  "tf": true
 },
 {
  "topic": "المحايد",
  "q": "العنصر المحايد لعملية الضرب هو {1}.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "{a × 1 = a}.",
  "tf": true
 },
 {
  "topic": "ترتيب العمليات",
  "q": "{18 ÷ 3 × 2 = 3}",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "من اليسار: {6 × 2 = 12}.",
  "tf": true
 },
 {
  "topic": "الخصائص",
  "q": "{a(b + c) = ab + ac} تسمى خاصية التجميع.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "هذه خاصية التوزيع. التجميع: {(a + b) + c = a + (b + c)}.",
  "tf": true
 },
 {
  "topic": "ترتيب العمليات",
  "q": "{3 − (−2) = 1}",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "{3 + 2 = 5}.",
  "tf": true
 },
 {
  "topic": "الأسس",
  "q": "{(−2)^0 = 1}",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "أي عدد غير الصفر أسه صفر يساوي 1.",
  "tf": true
 },
 {
  "topic": "الخصائص",
  "q": "الخاصية {a + b = b + a} هي:",
  "e": "الإبدال: تبديل الترتيب لا يغير الناتج.",
  "o": [
   "التجميع",
   "الإبدال",
   "العنصر المحايد",
   "التوزيع"
  ],
  "a": 1
 }
],
 "gens": [
  ()=>{const a=ri(1,8),b=ri(2,9),c=ri(1,8),d=ri(2,9),div=Math.random()<.5;const ans=div?fr(a*d,b*c):fr(a*c,b*d);
   return mcq({topic:'الكسور',q:`{[${a}|${b}] ${div?'÷':'×'} [${c}|${d}] =}`,e:div?`نضرب في مقلوب الثاني: {[${a}|${b}] × [${d}|${c}] = [${a*d}|${b*c}] = ${ans}}.`:`بسط × بسط ومقام × مقام: {[${a*c}|${b*d}] = ${ans}}.`},ans,div?[fr(a*c,b*d),fr(b*c,a*d),fr(a+d,b+c)]:[fr(a*d,b*c),fr(a+c,b+d),fr(a*c,b+d)])},

  ()=>{let b=ri(2,9),d=ri(2,9);while(d===b)d=ri(2,9);const a=ri(1,b+3),c=ri(1,d+2),sub=Math.random()<.45;const num=sub?a*d-c*b:a*d+c*b,ans=fr(num,b*d);
   return mcq({topic:'الكسور',q:`{[${a}|${b}] ${sub?'−':'+'} [${c}|${d}] =}`,e:`بالضرب التبادلي: {[${a}×${d} ${sub?'−':'+'} ${c}×${b}|${b}×${d}] = [${num}|${b*d}] = ${ans}}.`},ans,[fr(sub?a-c:a+c,b+d),fr(a*c,b*d),fr(num+1,b*d),fr(sub?-num:num+b,b*d)])},

  ()=>{const b=ri(3,12),a=ri(1,b+4),c=ri(1,b),sub=Math.random()<.4;const ans=fr(sub?a-c:a+c,b);
   return mcq({topic:'الكسور',q:`{[${a}|${b}] ${sub?'−':'+'} [${c}|${b}] =}`,e:`المقامات متساوية: نجمع البسوط ونترك المقام: {[${a} ${sub?'−':'+'} ${c}|${b}] = ${ans}}.`},ans,[fr(sub?a-c:a+c,2*b),fr(a*c,b*b),fr(sub?c-a:a+c+1,b),fr(a*c,b)])},

  ()=>{const p1=ri(1,3),p2=ri(1,3),A=ri(100,9999),B=ri(100,999);const P=Math.max(p1,p2);const sub=Math.random()<.4;
   const a=A*10**(P-p1),b=B*10**(P-p2);const r=sub?a-b:a+b;const show=(v,p)=>fx(v,p);
   return mcq({topic:'العشرية',q:`{${show(A,p1)} ${sub?'−':'+'} ${show(B,p2)} =}`,e:`نوحّد الخانات: {${show(a,P)} ${sub?'−':'+'} ${show(b,P)} = ${show(r,P)}}.`},show(r,P),[show(sub?A-B:A+B,P),show(r,P===1?2:P-1),show(r+(Math.random()<.5?1:-1)*10**(P-1),P),show(r*10,P)])},

  ()=>{const p1=ri(1,2),p2=ri(1,2),A=ri(11,99),B=ri(11,999);const r=A*B,P=p1+p2;
   return mcq({topic:'العشرية',q:`{${fx(A,p1)} × ${fx(B,p2)} =}`,e:`نضرب {${A} × ${B} = ${r}}، وعدد الخانات {${p1} + ${p2} = ${P}} ← {${fx(r,P)}}.`},fx(r,P),[fx(r,P-1),fx(r,P+1),fx(r,Math.max(p1,p2)),fx(r+A,P)])},

  ()=>{const I=ri(0,30),dec=ri(1,9999),p=ri(0,3),R=roundStr(I,dec,p),x=fx(I*10000+dec,4);const others=[0,1,2,3].filter(k=>k!==p).map(k=>roundStr(I,dec,k).r);
   return mcq({topic:'التقريب',q:`تقريب {${x}} ${PLACES[p]}:`,e:`الرقم بعد المنزلة {${R.next}} ${R.up?'≥ 5 فنضيف 1':'< 5 فيبقى الرقم'}: {${R.r}}.`},R.r,[R.trunc,...others])},

  ()=>{const n=ri(2,12),neg=Math.random()<.5,mult=Math.random()<.6;const x=neg?'(−'+n+')':String(n);
   if(mult){const ans=neg?'−'+fr(1,n):fr(1,n);return mcq({topic:'النظير',q:`النظير الضربي للعدد {${x}}:`,e:`المقلوب مع الاحتفاظ بالإشارة: {${x} × ${ans} = 1}.`},ans,[neg?fr(1,n):'−'+fr(1,n),neg?String(n):'−'+n,'0',neg?'−'+n:String(n)])}
   const ans=neg?String(n):'−'+n;return mcq({topic:'النظير',q:`النظير الجمعي للعدد {${x}}:`,e:`نعكس الإشارة: {${x} + ${ans.startsWith('−')?'('+ans+')':ans} = 0}.`},ans,[neg?'−'+fr(1,n):fr(1,n),neg?'−'+n:String(n),'0',neg?fr(1,n):'−'+fr(1,n)])},

  ()=>{const b=ri(2,6),q=ri(2,8),c=ri(2,6),d=ri(2,8),a=b*q,long=Math.random()<.5;
   if(long){const v=q*c*d;return mcq({topic:'ترتيب العمليات',q:`{${a} ÷ ${b} × ${c} × ${d} =}`,e:`القسمة والضرب في نفس الدرجة، فمن اليسار: {${a} ÷ ${b} = ${q}}، ثم {${q} × ${c} × ${d} = ${v}}.`},String(v),[fr(a,b*c*d),String(a),String(q*c+d),String(v+a)])}
   const e=ri(1,9),v=e+b*c-d;return mcq({topic:'ترتيب العمليات',q:`{${e} + ${b} × ${c} − ${d} =}`,e:`الضرب أولاً: {${b} × ${c} = ${b*c}}، ثم {${e} + ${b*c} − ${d} = ${N(v)}}.`},N(v),[N((e+b)*c-d),N(e+b*(c-d)),N(v+2),N(-v)])},

  ()=>{const a=ri(2,5),n=ri(2,5),paren=Math.random()<.5,v=paren?(-a)**n:-(a**n);const ex=paren?`(−${a})^{${n}}`:`−${a}^{${n}}`;
   return mcq({topic:'الأسس',q:`{${ex} =}`,e:paren?`الأساس كله سالب و${n%2?'الأس فردي فالناتج سالب':'الأس زوجي فالناتج موجب'}: {${N(v)}}.`:`الأس على {${a}} فقط والإشارة تبقى: {−(${a}^{${n}}) = ${N(v)}}. وليس {${a} × ${n}}.`},N(v),[N(-v),N(-a*n),String(a*n),N(-(a**(n-1)))])},

  ()=>{const a=rnz(-7,7),b=pk([3,4,6,12]),c=ri(1,9),d=ri(2,6),e=ri(1,5),f=ri(2,5);const num=a*d*f+c*e*b,den=b*d*f;
   return mcq({topic:'ترتيب العمليات',q:`{${fr(a,b)} + [${c}|${d}] × [${e}|${f}] =}`,e:`الضرب أولاً: {[${c}|${d}] × [${e}|${f}] = ${fr(c*e,d*f)}}، ثم نجمع: {${fr(a,b)} + ${fr(c*e,d*f)} = ${fr(num,den)}}.`},fr(num,den),[fr((a*d+c*b)*e,b*d*f),fr(a+c*e,b+d*f),fr(num,b*d),fr(-num,den)])}
 ],
 "tool": function(el){el.innerHTML=`<section class="sec"><h2>حاسبة الكسور بالخطوات</h2><div class="form">${inp('fa',2)}<span>/</span>${inp('fb',3)}<select id="fop" aria-label="العملية"><option value="+">+</option><option value="-">−</option><option value="*">×</option><option value="/">÷</option></select>${inp('fc',5)}<span>/</span>${inp('fd',6)}<button class="btn" id="fgo">احسب</button></div><div id="fout"></div></section>
 <section class="sec"><h2>التقريب</h2><div class="form">${inp('rx','3.62685',7)}<button class="btn" id="rgo">قرّب</button></div><div id="rout"></div></section>`;
  const go=()=>{const a=Math.round(num('fa')),b=Math.round(num('fb')),c=Math.round(num('fc')),d=Math.round(num('fd')),op=$('#fop').value;if(!b||!d){$('#fout').innerHTML=out('المقام لا يساوي صفراً.');return}
   let st='';const A=`[${a}|${b}]`,B=`[${c}|${d}]`;
   if(op==='*')st=`{${A} × ${B} = [${a} × ${c}|${b} × ${d}] = [${a*c}|${b*d}] = ${fr(a*c,b*d)}}`;
   else if(op==='/'){if(!c){$('#fout').innerHTML=out('لا يمكن القسمة على صفر.');return}st=`{${A} ÷ ${B} = ${A} × [${d}|${c}] = [${a*d}|${b*c}] = ${fr(a*d,b*c)}}`}
   else{const s=op==='+'?'+':'−';if(b===d)st=`المقامات متساوية: {${A} ${s} ${B} = [${a} ${s} ${c}|${b}] = ${fr(op==='+'?a+c:a-c,b)}}`;else{const n=op==='+'?a*d+c*b:a*d-c*b;st=`الضرب التبادلي: {${A} ${s} ${B} = [${a} × ${d} ${s} ${c} × ${b}|${b} × ${d}] = [${n}|${b*d}] = ${fr(n,b*d)}}`}}
   $('#fout').innerHTML=out(fmt(st))};
  const rgo=()=>{const s=String($('#rx').value).trim();if(!/^\d+\.\d+$/.test(s)){$('#rout').innerHTML=out('اكتب عدداً عشرياً موجباً مثل 3.62685');return}
   const [I,D]=s.split('.');const rows=[0,1,2,3].map(p=>{const digits=I+D.padEnd(p+1,'0');let q=BigInt(digits.slice(0,I.length+p));const next=+digits[I.length+p];if(next>=5)q+=1n;const qs=q.toString().padStart(p+1,'0');return `<tr><td>${PLACES[p].replace('لأقرب ','')}</td><td>${next}</td><td>${next>=5?'نضيف 1':'يبقى'}</td><td><b>${p?qs.slice(0,-p)+'.'+qs.slice(-p):qs}</b></td></tr>`}).join('');
   $('#rout').innerHTML=out(`<div class="tbl-wrap"><table class="tbl"><tr><th>المنزلة</th><th>الرقم التالي</th><th>القرار</th><th>الناتج</th></tr>${rows}</table></div>`)};
  $('#fgo').onclick=go;$('#rgo').onclick=rgo;go();rgo()}
});
