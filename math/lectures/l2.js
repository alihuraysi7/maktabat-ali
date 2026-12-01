// المحاضرة 2: النسبة المئوية
// ملف محاضرة مستقل. صيغة الملف موضحة في lectures/README.md
registerLecture({
 "id": "l2",
 "n": 2,
 "hours": 3,
 "title": "النسبة المئوية",
 "short": "حساب النسب والغلاء والتخفيض",
 "intro": "كيف نحسب نسبة من عدد بطريقة الدكتور (10% و1%)، وكيف نحسب السعر بعد غلاء أو تخفيض على مرحلة أو مرحلتين، ونسبة التغيّر، والسعر الأصلي.",
 "explain": [
 {
  "h": "ما هي النسبة المئوية؟",
  "html": "<p>كلمة «مئوية» من «مئة». فعندما نقول 30% نقصد <b>30 من كل 100</b>. وهي طريقة موحدة لمقارنة الأجزاء مهما اختلف حجم الكل.</p><div class=\"why\"><b class=\"k\">مثال من الواقع:</b> خصم 30% على جوال بـ 1000 ريال: من كل 100 ريال تدفعها، يُخصم عنك 30. وفي الألف عشر مئات، فيكون الخصم 300.</div><p>النسبة المئوية طريقة للتعبير عن جزء من {100}: {a% = [a|100]}.</p>\n   <ul><li>{100%} من أي عدد = <b>نفس العدد</b>: {100%} من {70} = {70}.</li><li>{50%} من أي عدد = <b>نصفه</b>: {50%} من {120} = {60}.</li><li>{200%} من أي عدد = <b>ضعفه</b>: {200%} من {130} = {260}.</li></ul>\n   <div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>النسبة</th><td>10%</td><td>20%</td><td>25%</td><td>50%</td><td>75%</td></tr><tr><th>الكسر</th><td>{[1|10]}</td><td>{[1|5]}</td><td>{[1|4]}</td><td>{[1|2]}</td><td>{[3|4]}</td></tr><tr><th>العشري</th><td>0.1</td><td>0.2</td><td>0.25</td><td>0.5</td><td>0.75</td></tr></table></div><div class=\"why\"><b class=\"k\">ببساطة:</b> النسبة المئوية = كسر مقامه 100 = عدد عشري. فـ {25%} و{[1|4]} و{0.25} كلها نفس القيمة بثلاث كتابات.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 230\" role=\"img\" aria-label=\"النسبة المئوية على شبكة مئة مربع\"><rect x=\"420\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"12\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"32\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--c2)\" fill-opacity=\"0.85\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"52\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"92\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"112\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"132\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"152\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"172\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"420\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"400\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"380\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"360\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"340\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"320\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"300\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"280\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"260\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><rect x=\"240\" y=\"192\" width=\"18\" height=\"18\" rx=\"3\" fill=\"var(--soft)\" fill-opacity=\"1\" stroke=\"var(--line)\" stroke-width=\".6\"/><text x=\"120.0\" y=\"70.0\" font-size=\"30\" text-anchor=\"middle\" fill=\"var(--c2)\" font-weight=\"800\"  direction=\"ltr\">25%</text><text x=\"120.0\" y=\"104.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"700\"  direction=\"ltr\">= 25/100 = 1/4</text><text x=\"120.0\" y=\"130.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"700\"  direction=\"ltr\">= 0.25</text><text x=\"120.0\" y=\"166.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">25 مربعاً من 100</text></svg><figcaption>كلمة «مئوية» تعني من مئة: 25% هي 25 مربعاً من 100، وهي نفسها ربع الشبكة.</figcaption></figure>"
 },
 {
  "h": "حساب 10% ثم أي نسبة",
  "html": "<p><b>{10%}:</b> نحرّك الفاصلة <b>خانة واحدة</b> لليسار: {10%} من {120} = {12}، ومن {17} = {1.7}.</p>\n   <p><b>نسب أخرى:</b> نحسب {10%} ثم نضرب: {15% = 10% × 1.5} و {40% = 10% × 4}.</p>\n   <details class=\"ex\"><summary>أمثلة: {15%} من {120}، و{55%} من {290}، و{70%} من {17}</summary>\n   <p>{10%} من {120} = {12} ← {12 × 1.5 = 18}</p><p>{10%} من {290} = {29} ← {29 × 5.5 = 159.5}</p><p>{10%} من {17} = {1.7} ← {1.7 × 7 = 11.9}</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> 10% يعني {[1|10]}، والقسمة على 10 = تحريك الفاصلة خانة لليسار. ومنها نبني أي نسبة: 30% = ثلاث مرات 10%، و5% = نصف 10%.</div><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> احسب 10% (حرّك الفاصلة)، ثم اضرب في عدد العشرات التي تحتاجها: 15% = 1.5 مرة، و55% = 5.5 مرات.</div>"
 },
 {
  "h": "حساب 1% ثم أي نسبة",
  "html": "<p><b>{1%}:</b> نحرّك الفاصلة <b>خانتين</b> لليسار: {1%} من {120} = {1.2}، ومن {25} = {0.25}.</p>\n   <details class=\"ex\"><summary>أمثلة: {17%} من {190}، و{43%} من {170}، و{62%} من {350}</summary>\n   <p>{1.9 × 17 = 32.3}</p><p>{1.7 × 43 = 73.1}</p><p>{3.5 × 62 = 217}</p></details>\n   <p>والطريقة العامة دائماً: {[p|100] × N}.</p><div class=\"why\"><b class=\"k\">ليش؟</b> 1% يعني {[1|100]}، والقسمة على 100 = تحريك الفاصلة خانتين. وإذا عرفت 1% من العدد، فأي نسبة = 1% × رقم النسبة. مثلاً 17% = 17 مرة 1%.</div>"
 },
 {
  "h": "الغلاء والتخفيض (مرحلة واحدة)",
  "html": "<p><b>الغلاء</b> (الارتفاع) يعني السعر زاد، و<b>التخفيض</b> (الانخفاض) يعني السعر نقص. والنسبة دائماً تُحسب من السعر الذي قبل التغيير.</p><p>نحسب قيمة التغيّر من السعر، ثم نضيفها (غلاء) أو نطرحها (تخفيض).</p>\n   <div class=\"rule\">السعر الجديد = السعر ± {[p|100]} × السعر</div>\n   <details class=\"ex\"><summary>أمثلة: {220} ارتفع {10%}، و{800} انخفض {25%}، و{12} انخفض {5%}</summary>\n   <p>{220 + 22 = 242}</p><p>{25%} من {800} = {200} ← {800 − 200 = 600}</p><p>{5%} من {12} = {0.6} ← {12 − 0.6 = 11.4}</p></details><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) احسب قيمة التغيير = النسبة × السعر. ٢) غلاء ← اجمع. تخفيض ← اطرح.</div><div class=\"why\"><b class=\"k\">طريقة أسرع:</b> زيادة 10% = ضرب السعر في {1.10}، وتخفيض 25% = ضرب السعر في {0.75}. لأنك تدفع 75% من السعر.</div>"
 },
 {
  "h": "الغلاء والتخفيض (مرحلتان)",
  "html": "<p>عندما يتغير السعر مرتين، <b>كل نسبة تُحسب من السعر الذي قبلها مباشرة</b>، لا من السعر الأصلي.</p><p class=\"warn-line\">النسبة الثانية تُحسب من <b>السعر الجديد</b> بعد المرحلة الأولى، وليس من السعر الأصلي.</p>\n   <details class=\"ex\"><summary>مثال: بطانية {170} انخفضت {10%} ثم ارتفعت {50%}</summary>\n   <p>المرحلة 1: {170 − 17 = 153}</p><p>المرحلة 2: {50%} من {153} = {76.5} ← {153 + 76.5 = 229.5}</p></details>\n   <details class=\"ex\"><summary>مثال: زجاجة ماء {5} ارتفعت {20%} ثم انخفضت {20%}</summary>\n   <p>{5 → 6 → 6 − 1.2 = 4.8}. لاحظ أن السعر لم يرجع إلى {5}.</p></details>\n   <p class=\"note\">في الحقيبة (ص 11، ب): نص السؤال يقول إن الارتفاع الثاني {10%} لكن الحل استخدم {50%}. بنسبة {10%} يكون الجواب {1560 + 156 = 1716}.</p><div class=\"why\"><b class=\"k\">ليش؟</b> بعد المرحلة الأولى صار عندنا سعر جديد، وهو «الأساس» للمرحلة الثانية. لهذا ارتفاع 20% ثم انخفاض 20% لا يرجعك لنفس السعر: الـ 20% الثانية أُخذت من رقم أكبر.</div><div class=\"why warn\"><b class=\"k\">انتبه:</b> لا تجمع النسبتين (مثلاً −10% و+50% = +40%) وتحسبها مرة واحدة. هذا خطأ.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 230\" role=\"img\" aria-label=\"الغلاء ثم التخفيض بنفس النسبة\"><defs><marker id=\"mk2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--muted)\"/></marker></defs><rect class=\"fbv\" x=\"330\" y=\"60.0\" width=\"80\" height=\"120.0\" rx=\"6\" fill=\"var(--c2)\" fill-opacity=\"0.4\"/><text x=\"370.0\" y=\"52.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">5</text><text x=\"370.0\" y=\"200.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">السعر الأصلي</text><rect class=\"fbv\" x=\"200\" y=\"36.0\" width=\"80\" height=\"144.0\" rx=\"6\" fill=\"var(--c2)\" fill-opacity=\"0.85\"/><text x=\"240.0\" y=\"28.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">6</text><text x=\"240.0\" y=\"200.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">بعد +20%</text><rect class=\"fbv\" x=\"70\" y=\"64.8\" width=\"80\" height=\"115.2\" rx=\"6\" fill=\"var(--c2)\" fill-opacity=\"0.6\"/><text x=\"110.0\" y=\"56.8\" font-size=\"17\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">4.8</text><text x=\"110.0\" y=\"200.0\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"700\"  direction=\"rtl\">بعد −20%</text><line x1=\"40\" y1=\"60.0\" x2=\"420\" y2=\"60.0\" stroke=\"var(--bad)\" stroke-dasharray=\"5 4\"/><text x=\"46.0\" y=\"54.0\" font-size=\"11.5\" text-anchor=\"end\" fill=\"var(--bad)\" font-weight=\"400\"  direction=\"rtl\">خط 5</text><path d=\"M318 70 Q 290 40 262 52\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" marker-end=\"url(#mk2)\"/><text x=\"290.0\" y=\"34.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--ok)\" font-weight=\"700\"  direction=\"ltr\">+1</text><path d=\"M188 52 Q 160 40 132 78\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" marker-end=\"url(#mk2)\"/><text x=\"160.0\" y=\"34.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--bad)\" font-weight=\"700\"  direction=\"ltr\">−1.2</text></svg><figcaption>الـ 20% الثانية حُسبت من 6 لا من 5، فكانت 1.2. لذلك لم نرجع إلى السعر الأصلي.</figcaption></figure>"
 },
 {
  "h": "نسبة الجزء من الكل، ونسبة التغيّر",
  "html": "<p>هنا السؤال معكوس: نعرف الرقمين ونريد النسبة. القاعدة: <b>نقسم الجزء على الكل ونضرب في 100</b>.</p><div class=\"rule\">النسبة = {[الجزء|الكل] × 100}</div>\n   <p>كم نسبة {50} من أصل {500}؟ {[50|500] × 100 = 10%}. وكم نسبة {50} من {150}؟ {33[1|3]%}.</p>\n   <p><b>نسبة الارتفاع أو الانخفاض:</b> نقسم الفرق على <b>السعر الأصلي</b>.</p>\n   <div class=\"rule\">نسبة التغيّر = {[الفرق|السعر الأصلي] × 100}</div>\n   <details class=\"ex\"><summary>أمثلة: جينز {140 → 98}، وحاسوب {1700 → 1870}</summary>\n   <p>الفرق {42}: {[42|140] × 100 = 30%} انخفاض</p><p>الفرق {170}: {[170|1700] × 100 = 10%} ارتفاع</p></details><div class=\"why\"><b class=\"k\">ليش؟</b> في نسبة التغيّر نقسم على <b>السعر الأصلي</b> (القديم) لأننا نقيس: كم تغير السعر قياساً على ما كان عليه؟</div><div class=\"why warn\"><b class=\"k\">انتبه:</b> خطأ شائع: القسمة على السعر الجديد. جينز من 140 إلى 98: الصحيح {[42|140]} لا {[42|98]}.</div><figure class=\"fig\"><svg viewBox=\"0 0 460 170\" role=\"img\" aria-label=\"نسبة التغير لسعر الجينز\"><rect x=\"40\" y=\"30\" width=\"380\" height=\"34\" rx=\"6\" fill=\"var(--c2)\" fill-opacity=\".25\"/><text x=\"410.0\" y=\"53.0\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"rtl\">السعر الأصلي 140 = 100%</text><rect class=\"fbh\" x=\"154.0\" y=\"80\" width=\"266.0\" height=\"34\" rx=\"6\" fill=\"var(--c2)\" fill-opacity=\".85\"/><text x=\"410.0\" y=\"103.0\" font-size=\"13\" text-anchor=\"start\" fill=\"#fff\" font-weight=\"800\"  direction=\"rtl\">السعر الجديد 98</text><rect x=\"40\" y=\"80\" width=\"114.0\" height=\"34\" rx=\"6\" fill=\"var(--bad)\" fill-opacity=\".2\" stroke=\"var(--bad)\" stroke-dasharray=\"4 3\"/><text x=\"97.0\" y=\"103.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--bad)\" font-weight=\"800\"  direction=\"ltr\">42</text><text x=\"230.0\" y=\"150.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--bad)\" font-weight=\"800\"  direction=\"rtl\">نسبة الانخفاض = 42 ÷ 140 × 100 = 30%</text></svg><figcaption>نقسم الفرق على السعر الأصلي دائماً، لأنه هو الـ 100%.</figcaption></figure>"
 },
 {
  "h": "إيجاد السعر الأصلي",
  "html": "<p>إذا عرفت <b>قيمة</b> التخفيض و<b>نسبته</b>، تقدر ترجع للسعر الأصلي بالقسمة.</p><p>إذا عرفنا قيمة التخفيض ونسبته:</p>\n   <div class=\"rule\">السعر الأصلي = قيمة التخفيض ÷ {[p|100]}</div>\n   <p>تخفيض {50%} قيمته {30} ← الأصل {30 × 2 = 60}. وتخفيض {25%} قيمته {30} ← الأصل {30 ÷ 0.25 = 120}.</p><div class=\"why\"><b class=\"k\">ليش؟</b> قيمة التخفيض = النسبة × الأصل. فإذا أردنا الأصل نقسم القيمة على النسبة. مثلاً: 30 ريال تمثل 25% (أي ربع السعر)، فالسعر كاملاً 4 أضعاف = 120.</div>"
 },
 {
  "h": "مسألة الكويز والميدترم",
  "html": "<details class=\"ex\"><summary>سعر منتج {300} ريال وخصم {15%}. ما سعره بعد الخصم؟ وكم يوفّر من يشتري {4} قطع؟</summary>\n   <p>الخصم: {[15|100] × 300 = 45} ريالاً</p><p>السعر بعد الخصم: {300 − 45 = 255} ريالاً</p><p>التوفير في 4 قطع: {4 × 45 = 180} ريالاً</p></details><div class=\"why\"><b class=\"k\">الخطوات باختصار:</b> ١) احسب قيمة الخصم للقطعة الواحدة. ٢) اطرحه من السعر. ٣) التوفير للعدد = قيمة خصم القطعة × عدد القطع.</div>"
 }
],
 "summary": [
  "{a% = [a|100]}. و{100%} = العدد نفسه، و{50%} = نصفه، و{200%} = ضعفه.",
  "{10%}: الفاصلة خانة لليسار. {1%}: خانتين. ثم نضرب للوصول للنسبة المطلوبة.",
  "الغلاء: نضيف قيمة النسبة. التخفيض: نطرحها.",
  "في المرحلتين: النسبة الثانية من السعر الجديد.",
  "نسبة التغيّر = الفرق ÷ السعر الأصلي × 100.",
  "السعر الأصلي = قيمة التخفيض ÷ (النسبة ÷ 100).",
  "سمِّ كل رقم: «قيمة الخصم» غير «السعر بعد الخصم»."
 ],
 "formulas": [
  [
   "نسبة من عدد",
   "{[p|100] × N}"
  ],
  [
   "نسبة الجزء",
   "{[الجزء|الكل] × 100}"
  ],
  [
   "نسبة التغيّر",
   "{[الجديد − الأصلي|الأصلي] × 100}"
  ],
  [
   "السعر الأصلي",
   "{قيمة التخفيض ÷ [p|100]}"
  ]
 ],
 "cards": [
  [
   "{10%} من {290}؟",
   "{29}: الفاصلة خانة لليسار"
  ],
  [
   "{1%} من {350}؟",
   "{3.5}: خانتين لليسار"
  ],
  [
   "{15%} من {120}؟",
   "{12 × 1.5 = 18}"
  ],
  [
   "سعر {5} ارتفع {20%} ثم انخفض {20%}؟",
   "{4.8} وليس {5}"
  ],
  [
   "{140 → 98}: نسبة الانخفاض؟",
   "{[42|140] × 100 = 30%}"
  ],
  [
   "تخفيض {50%} قيمته {10}، الأصل؟",
   "{20}"
  ],
  [
   "كم نسبة {27} من {540}؟",
   "{5%}"
  ]
 ],
 "fixed": [
 {
  "topic": "النسبة المئوية",
  "q": "{50%} من أي عدد تساوي نصف ذلك العدد.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "{[50|100] = [1|2]}.",
  "tf": true
 },
 {
  "topic": "مرحلتان",
  "q": "إذا ارتفع سعر {20%} ثم انخفض {20%} يرجع لسعره الأصلي.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "النسبة الثانية من السعر الجديد: {100 → 120 → 96}.",
  "tf": true
 },
 {
  "topic": "النسبة المئوية",
  "q": "{200%} من {130} تساوي {260}.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "{200%} = ضعف العدد.",
  "tf": true
 },
 {
  "topic": "نسبة التغيّر",
  "q": "لحساب نسبة الانخفاض نقسم الفرق على السعر الجديد.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "نقسم على السعر الأصلي.",
  "tf": true
 }
],
 "gens": [
  ()=>{const p=pk([5,10,15,20,25,30,40,50,75]),Nn=ri(1,20)*20,v=p*Nn/100;
   return mcq({topic:'نسبة من عدد',q:`{${p}%} من {${Nn}} تساوي:`,e:`{[${p}|100] × ${Nn} = ${v}}.`},String(v),[String(Nn-v),String(v*10),String(p),String(v+p)])},

  ()=>{const X=ri(11,999),one=Math.random()<.4,m=one?pk([3,7,12,17,43,62]):pk([1.5,2,3,4,5.5,7]);const pct=one?m:m*10;const base=one?X/100:X/10,v=base*m;
   return mcq({topic:'طريقة 10% و1%',q:`كم {${dn(pct)}%} من {${X}}؟`,e:`{${one?'1':'10'}%} من {${X}} = {${dn(base)}} (الفاصلة ${one?'خانتين':'خانة'} لليسار)، ثم نضرب في {${m}}: {${dn(v)}}.`},dn(v),[dn(v*10),dn(v/10),dn(base),dn(X-v)])},

  ()=>{const P=ri(2,40)*20,p=pk([5,10,15,20,25,30,40,50]),up=Math.random()<.5,d=P*p/100,Nw=up?P+d:P-d;
   return mcq({topic:'الغلاء والتخفيض',q:`سعر ${pk(ITEMS)} {${P}} ريال، ${up?'ارتفع':'انخفض'} بنسبة {${p}%}. كم سعره الآن؟`,e:`قيمة ${up?'الغلاء':'التخفيض'} {[${p}|100] × ${P} = ${dn(d)}}، والسعر {${P} ${up?'+':'−'} ${dn(d)} = ${dn(Nw)}}.`},dn(Nw),[dn(d),dn(up?P-d:P+d),dn(up?P+p:P-p),dn(P*p/10)])},

  ()=>{const P=ri(2,20)*100,p1=pk([10,20,25,30,50]),p2=pk([10,20,25,50]),u1=Math.random()<.5,u2=Math.random()<.5;const s1=P*(100+(u1?p1:-p1))/100,s2=s1*(100+(u2?p2:-p2))/100;
   return mcq({topic:'مرحلتان',q:`سعر ${pk(ITEMS)} {${P}} ريال. ${u1?'ارتفع':'انخفض'} بنسبة {${p1}%}، ثم ${u2?'ارتفع':'انخفض'} بنسبة {${p2}%}. كم سعره الآن؟`,e:`المرحلة 1: {${P} → ${dn(s1)}}. المرحلة 2 من السعر الجديد: {${dn(s1)} ${u2?'+':'−'} ${dn(s1*p2/100)} = ${dn(s2)}}.`},dn(s2),[dn(P+(u1?1:-1)*P*p1/100+(u2?1:-1)*P*p2/100),dn(s1),dn(s1*(100+(u2?-p2:p2))/100),dn(P*(100+(u1?-p1:p1))/100*(100+(u2?-p2:p2))/100)])},

  ()=>{const p=pk([5,10,15,20,25,30,40,50]),O=ri(2,40)*20,d=O*p/100,down=Math.random()<.5,Nw=down?O-d:O+d;
   return mcq({topic:'نسبة التغيّر',q:`كان سعر ${pk(ITEMS)} {${O}} ريال، ثم ${down?'انخفض':'ارتفع'} ليصبح {${Nw}}. كم نسبة ${down?'الانخفاض':'الارتفاع'}؟`,e:`الفرق {${d}}، والنسبة {[${d}|${O}] × 100 = ${p}%}. نقسم على السعر الأصلي.`},p+'%',[dn(d/Nw*100)+'%',d+'%',(100-p)+'%',(2*p)+'%'])},

  ()=>{const p=pk([5,10,20,25,40,50]),O=ri(2,50)*20,d=O*p/100;
   return mcq({topic:'السعر الأصلي',q:`خُفّض سعر ${pk(ITEMS)} بنسبة {${p}%} وكانت قيمة التخفيض {${d}} ريال. كم كان السعر قبل التخفيض؟`,e:`السعر الأصلي {${d} ÷ [${p}|100] = ${O}}.`},String(O),[String(O-d),String(O+d),dn(d*p/100),String(d*2===O?d*4:d*2)])},

  ()=>{const b=pk([40,80,120,140,150,200,250,300,400,500,800,1000]),p=pk([5,10,15,20,25,30,40,50,60,75,80]),a=b*p/100;if(a!==Math.round(a))return null;
   return mcq({topic:'نسبة الجزء',q:`كم نسبة {${a}} من أصل {${b}}؟`,e:`{[${a}|${b}] × 100 = ${p}%}.`},p+'%',[dn(b/a)+'%',(100-p)+'%',a+'%',(p*2)+'%'])},

  ()=>{const P=ri(5,60)*20,p=pk([10,15,20,25]),k=ri(2,6),d=P*p/100;
   return mcq({topic:'مسألة الخصم',q:`سعر ${pk(ITEMS)} {${P}} ريال وعليه خصم {${p}%}. كم يوفّر من يشتري {${k}} قطع؟`,e:`خصم القطعة {${d}}، والتوفير {${k} × ${d} = ${k*d}}.`},String(k*d),[String(d),String(k*(P-d)),String(P-d),String(k*p)])}
 ],
 "tool": function(el){el.innerHTML=`<section class="sec"><h2>حاسبة النسبة المئوية</h2><div class="form"><select id="pm" aria-label="نوع المسألة"><option value="of">نسبة من عدد</option><option value="chg">سعر بعد غلاء أو تخفيض</option><option value="two">مرحلتان</option><option value="rate">نسبة التغيّر</option><option value="orig">السعر الأصلي من قيمة التخفيض</option></select></div><div class="form" id="pin"></div><div id="pout"></div></section>`;
  const forms={of:()=>`<label>النسبة % ${inp('p1',15)}</label><label>العدد ${inp('p2',120,6)}</label>`,chg:()=>`<label>السعر ${inp('p2',300,6)}</label><label>النسبة % ${inp('p1',15)}</label><select id="pd" aria-label="الاتجاه"><option value="-1">تخفيض</option><option value="1">غلاء</option></select>`,two:()=>`<label>السعر ${inp('p2',170,6)}</label><label>المرحلة 1 % ${inp('p1',10)}</label><select id="pd" aria-label="اتجاه 1"><option value="-1">تخفيض</option><option value="1">غلاء</option></select><label>المرحلة 2 % ${inp('p3',50)}</label><select id="pd2" aria-label="اتجاه 2"><option value="1">غلاء</option><option value="-1">تخفيض</option></select>`,rate:()=>`<label>السعر الأصلي ${inp('p2',140,6)}</label><label>السعر الجديد ${inp('p3',98,6)}</label>`,orig:()=>`<label>قيمة التخفيض ${inp('p2',30,6)}</label><label>النسبة % ${inp('p1',25)}</label>`};
  const calc=()=>{const m=$('#pm').value;let h='';
   if(m==='of'){const p=num('p1'),x=num('p2'),ten=x/10,v=x*p/100;h=`{[${dn(p)}|100] × ${dn(x)} = ${dn(v)}}<br>بطريقة الدكتور: {10%} من {${dn(x)}} = {${dn(ten)}}، ثم {${dn(ten)} × ${dn(p/10)} = ${dn(v)}}`}
   if(m==='chg'){const p=num('p1'),x=num('p2'),s=+$('#pd').value,d=x*p/100;h=`قيمة ${s<0?'التخفيض':'الغلاء'}: {[${dn(p)}|100] × ${dn(x)} = ${dn(d)}}<br>السعر الجديد: {${dn(x)} ${s<0?'−':'+'} ${dn(d)} = ${dn(x+s*d)}}`}
   if(m==='two'){const x=num('p2'),p1=num('p1'),p2=num('p3'),s1=+$('#pd').value,s2=+$('#pd2').value,a=x+s1*x*p1/100,b=a+s2*a*p2/100;h=`المرحلة 1: {${dn(x)} ${s1<0?'−':'+'} ${dn(x*p1/100)} = ${dn(a)}}<br>المرحلة 2 من السعر الجديد: {${dn(a)} ${s2<0?'−':'+'} ${dn(a*p2/100)} = ${dn(b)}}`}
   if(m==='rate'){const o=num('p2'),n=num('p3');if(!o){h='السعر الأصلي لا يساوي صفراً';}else{const d=n-o;h=`الفرق {${dn(Math.abs(d))}} (${d<0?'انخفاض':'ارتفاع'})<br>النسبة {[${dn(Math.abs(d))}|${dn(o)}] × 100 = ${dn(Math.abs(d)/o*100)}%}`}}
   if(m==='orig'){const d=num('p2'),p=num('p1');h=p?`السعر الأصلي {${dn(d)} ÷ [${dn(p)}|100] = ${dn(d*100/p)}}<br>والسعر بعد التخفيض {${dn(d*100/p - d)}}`:'النسبة لا تساوي صفراً'}
   $('#pout').innerHTML=out(fmt(h))};
  const setf=()=>{$('#pin').innerHTML=forms[$('#pm').value]()+'<button class="btn" id="pgo">احسب</button>';$('#pgo').onclick=calc;calc()};
  $('#pm').onchange=setf;setf()}
});
