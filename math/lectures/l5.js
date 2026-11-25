// المحاضرة 5: الاشتقاق والتحليل الحدّي
// ملف محاضرة مستقل. صيغة الملف موضحة في lectures/README.md
registerLecture({
 "id": "l5",
 "n": 5,
 "hours": 6,
 "title": "الاشتقاق والتحليل الحدّي",
 "short": "قواعد الاشتقاق والتطبيقات الاقتصادية",
 "intro": "متوسط معدل التغير، وتعريف المشتقة، وقواعد الاشتقاق (الثابت، القوة، المجموع، الضرب، القسمة، الأسية، اللوغاريتمية)، والمشتقة الثانية، ثم التطبيقات الاقتصادية: التكلفة والإيراد والربح الحدّي وتعظيم الربح وتدنية التكلفة.",
 "explain": [
  {
   "h": "متوسط معدل التغير",
   "html": "<div class=\"rule\">{M = [Δy|Δx] = [f(x_2) − f(x_1)|x_2 − x_1]}</div><p>هندسياً: ميل المستقيم القاطع لمنحنى الدالة بين النقطتين.</p>\n   <details class=\"ex\"><summary>أمثلة: الأرباح، والسرعة، و{f(x) = 3x^2 + 2x} على {[−1, 1]}</summary><p>أرباح من {1000} إلى {13000} في {6} أشهر: {M = [12000|6] = 2000} ريال/شهر (متوسط، وليس زيادة ثابتة كل شهر).</p><p>{360} كم في {3} ساعات: {M = 120} كم/س.</p><p>{f(1) = 5}، {f(−1) = 1} ← {M = [5 − 1|1 − (−1)] = 2}</p><p>{f(x) = 2x + √(x − 1)} على {[5, 10]}: {f(10) = 23}، {f(5) = 12} ← {M = [11|5] = 2.2}</p></details>"
  },
  {
   "h": "تعريف المشتقة (المعدل الآني)",
   "html": "<div class=\"rule\">{f′(x) = lim_{h→0} [f(x + h) − f(x)|h]}</div><p>هندسياً: ميل المماس للمنحنى عند النقطة.</p>\n   <details class=\"ex\"><summary>مثال: {f(x) = c} و {f(x) = x^2}</summary><p>{f(x) = c}: {[c − c|h] = 0} ← {f′(x) = 0}، و{f′(4) = 0}.</p><p>{f(x) = x^2}: {[(x + h)^2 − x^2|h] = [2xh + h^2|h] = 2x + h → 2x} ← {f′(1) = 2}.</p></details><figure class=\"fig\"><svg viewBox=\"0 0 460 270\" role=\"img\" aria-label=\"القاطع والمماس على منحنى x تربيع\"><defs><marker id=\"mk5\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--muted)\"/></marker></defs><line x1=\"40\" y1=\"235\" x2=\"440\" y2=\"235\" stroke=\"var(--muted)\" marker-end=\"url(#mk5)\"/><line x1=\"70\" y1=\"250\" x2=\"70\" y2=\"10\" stroke=\"var(--muted)\" marker-end=\"url(#mk5)\"/><polyline points=\"37.0,231.2 39.2,231.7 41.4,232.2 43.6,232.6 45.8,233.0 48.0,233.3 50.2,233.6 52.4,233.9 54.6,234.2 56.8,234.4 59.0,234.6 61.2,234.7 63.4,234.8 65.6,234.9 67.8,235.0 70.0,235.0 72.2,235.0 74.4,234.9 76.6,234.8 78.8,234.7 81.0,234.6 83.2,234.4 85.4,234.2 87.6,233.9 89.8,233.6 92.0,233.3 94.2,233.0 96.4,232.6 98.6,232.2 100.8,231.7 103.0,231.2 105.2,230.7 107.4,230.1 109.6,229.6 111.8,228.9 114.0,228.3 116.2,227.6 118.4,226.9 120.6,226.1 122.8,225.3 125.0,224.5 127.2,223.6 129.4,222.8 131.6,221.8 133.8,220.9 136.0,219.9 138.2,218.9 140.4,217.8 142.6,216.7 144.8,215.6 147.0,214.4 149.2,213.2 151.4,212.0 153.6,210.7 155.8,209.4 158.0,208.1 160.2,206.8 162.4,205.4 164.6,203.9 166.8,202.5 169.0,201.0 171.2,199.5 173.4,197.9 175.6,196.3 177.8,194.7 180.0,193.0 182.2,191.3 184.4,189.6 186.6,187.8 188.8,186.0 191.0,184.2 193.2,182.3 195.4,180.4 197.6,178.5 199.8,176.5 202.0,174.5 204.2,172.5 206.4,170.4 208.6,168.3 210.8,166.2 213.0,164.0 215.2,161.8 217.4,159.6 219.6,157.3 221.8,155.0 224.0,152.7 226.2,150.3 228.4,147.9 230.6,145.5 232.8,143.0 235.0,140.5 237.2,138.0 239.4,135.4 241.6,132.8 243.8,130.2 246.0,127.5 248.2,124.8 250.4,122.0 252.6,119.3 254.8,116.5 257.0,113.6 259.2,110.7 261.4,107.8 263.6,104.9 265.8,101.9 268.0,98.9 270.2,95.9 272.4,92.8 274.6,89.7 276.8,86.6 279.0,83.4 281.2,80.2 283.4,76.9 285.6,73.7 287.8,70.3 290.0,67.0 292.2,63.6 294.4,60.2 296.6,56.8 298.8,53.3 301.0,49.8 303.2,46.2 305.4,42.7 307.6,39.0 309.8,35.4 312.0,31.7 314.2,28.0 316.4,24.3 318.6,20.5 320.8,16.7 323.0,12.8\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.4\"/><polyline points=\"119.5,262.3 339.5,10.3\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2.2\" stroke-dasharray=\"7 4\"/><polyline points=\"92.0,260.2 312.0,92.2\" fill=\"none\" stroke=\"var(--c5)\" stroke-width=\"2.6\"/><circle cx=\"180\" cy=\"193\" r=\"6\" fill=\"var(--c5)\" stroke=\"var(--paper)\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"67\" r=\"6\" fill=\"var(--amber)\" stroke=\"var(--paper)\" stroke-width=\"2\"/><text x=\"81.0\" y=\"25.0\" font-size=\"12.5\" text-anchor=\"end\" fill=\"var(--amber)\" font-weight=\"800\"  direction=\"rtl\">القاطع بين النقطتين</text><text x=\"81.0\" y=\"43.9\" font-size=\"12.5\" text-anchor=\"end\" fill=\"var(--amber)\" font-weight=\"800\"  direction=\"rtl\">متوسط التغير = 3</text><text x=\"240.5\" y=\"195.1\" font-size=\"12.5\" text-anchor=\"end\" fill=\"var(--c5)\" font-weight=\"800\"  direction=\"rtl\">المماس عند x = 1</text><text x=\"240.5\" y=\"214.0\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--c5)\" font-weight=\"800\"  direction=\"ltr\">f′(1) = 2</text><text x=\"180.0\" y=\"253.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">1</text><text x=\"290.0\" y=\"253.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"ltr\">2</text><text x=\"295.5\" y=\"16.6\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\" font-weight=\"800\"  direction=\"ltr\">f(x) = x²</text></svg><figcaption>القاطع يصل نقطتين فيعطي متوسط التغير. عندما تقترب النقطتان حتى تتطابقا يصير مماساً، وميله هو المشتقة.</figcaption></figure>"
  },
  {
   "h": "القواعد الأساسية",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>الدالة</th><th>المشتقة</th></tr>\n   <tr><td>{c} (ثابت)</td><td>{0}</td></tr><tr><td>{x^k}</td><td>{k x^{k−1}}</td></tr><tr><td>{k f(x)}</td><td>{k f′(x)}</td></tr><tr><td>{f ± g}</td><td>{f′ ± g′}</td></tr></table></div>\n   <p>اكتب الجذور والكسور على صورة أسس قبل الاشتقاق: {√(x) = x^{1/2}}، و{[1|x^2] = x^{−2}}، و{√(x^3) = x^{3/2}}.</p>\n   <details class=\"ex\"><summary>أوجد المشتقة وقيمتها عند {x = 1}</summary><p>{x^3 → 3x^2} ← {3}</p><p>{[1|x^2] = x^{−2} → −2x^{−3}} ← {−2}</p><p>{√(x^3) = x^{3/2} → [3|2]x^{1/2}} ← {1.5}</p><p>{x√(x^3) = x^{5/2} → [5|2]x^{3/2}} ← {2.5}</p></details>\n   <details class=\"ex\"><summary>{f(x) = 5x^3 − 2x^2 + 3} عند {x = 2}</summary><p>{f′(x) = 15x^2 − 4x} ← {f′(2) = 60 − 8 = 52}</p></details>"
  },
  {
   "h": "مشتقة الضرب والقسمة",
   "html": "<div class=\"rule\">{(fg)′ = f′g + fg′}</div><div class=\"rule\">{([f|g])′ = [f′g − fg′|g^2]}</div>\n   <details class=\"ex\"><summary>{(x^3 + x)(2x + 5)} عند {x = 2}</summary><p>{f′ = (3x^2 + 1)(2x + 5) + (x^3 + x)(2)}</p><p>{f′(2) = (13)(9) + (10)(2) = 117 + 20 = 137}</p></details>\n   <details class=\"ex\"><summary>{[3x^2 + x|2x + 4]} عند {x = 0}</summary><p>{f′ = [(6x + 1)(2x + 4) − (3x^2 + x)(2)|(2x + 4)^2]}</p><p>{f′(0) = [(1)(4) − 0|16] = [1|4]}</p></details>"
  },
  {
   "h": "قاعدة القوة للدالة (السلسلة) والجذر",
   "html": "<div class=\"rule\">{(f^k)′ = k f′ f^{k−1}}</div><div class=\"rule\">{(√(f))′ = [f′|2√(f)]}</div>\n   <details class=\"ex\"><summary>{(x^2 + 5x − 8)^3} عند {x = 0}</summary><p>{f′ = 3(2x + 5)(x^2 + 5x − 8)^2} ← {f′(0) = 3(5)(64) = 960}</p></details>\n   <details class=\"ex\"><summary>{√(x)} و {√(5x^2 + 6)} عند {x = 1}</summary><p>{[1|2√(x)]} ← {[1|2]}</p><p>{[10x|2√(5x^2 + 6)] = [5x|√(5x^2 + 6)]} ← {[5|√(11)]}</p></details>"
  },
  {
   "h": "الدالة الأسية واللوغاريتمية",
   "html": "<div class=\"rule\">{(e^{f})′ = f′ e^{f}}</div><div class=\"rule\">{(ln f)′ = [f′|f]}</div>\n   <details class=\"ex\"><summary>{e^{x^3 + 2x − 1}} عند {x = 0}</summary><p>{f′ = (3x^2 + 2)e^{x^3 + 2x − 1}} ← {f′(0) = 2e^{−1} = [2|e]}</p></details>\n   <details class=\"ex\"><summary>{ln x} و {ln(3x^2 − 7x + 5)} عند {x = 1}</summary><p>{[1|x]} ← {1}</p><p>{[6x − 7|3x^2 − 7x + 5]} ← {[−1|1] = −1}</p></details>"
  },
  {
   "h": "المشتقة الثانية",
   "html": "<p>{f″} هي مشتقة {f′}.</p>\n   <details class=\"ex\"><summary>أمثلة</summary><p>{2x^3 + 3x^2 + 5 → 6x^2 + 6x → 12x + 6}</p><p>{[1|x^2] = x^{−2} → −2x^{−3} → 6x^{−4}}</p><p>{e^x → e^x → e^x}</p><p>{[1|2]e^{2x + 3} → e^{2x + 3} → 2e^{2x + 3}}</p></details>"
  },
  {
   "h": "الدوال الاقتصادية",
   "html": "<ul><li>{C(x)}: التكلفة الكلية لإنتاج {x} وحدة، ومتوسط التكلفة {C_M = [C(x)|x]}.</li><li>{R(x)}: الإيراد الكلي، و{R = السعر × x}.</li><li>{P(x) = R(x) − C(x)}: الربح الكلي.</li><li><b>نقطة التعادل:</b> {R = C}، أي الربح صفر.</li><li><b>الحدّي:</b> {C′}، {R′}، {P′ = R′ − C′}.</li><li>التكاليف الثابتة لا تؤثر على التكلفة الحدّية: {C = x^2 + 3x + 1000 → C′ = 2x + 3}.</li></ul>\n   <div class=\"rule\">{C(x + 1) ≈ C(x) + C′(x)}، وكذلك {R} و{P}</div>\n   <details class=\"ex\"><summary>مثال 1: {C = [x^2|5] + 200x + 3000}، {R = [x^2|20] + 350x}</summary><p>{C(20) = 80 + 4000 + 3000 = 7080}، {R(20) = 20 + 7000 = 7020}، {P(20) = −60}</p><p>{C′ = [2x|5] + 200 → 208}، {R′ = [x|10] + 350 → 352}، {P′(20) = 144}</p><p>الوحدة 21: {C ≈ 7288}، {R ≈ 7372}، {P ≈ 84}</p></details>"
  },
  {
   "h": "تعظيم الربح وتدنية التكلفة",
   "html": "<p><b>اختبار المشتقة الثانية:</b> إذا {f′(x_0) = 0} فإن:</p><ul><li>{f″(x_0) > 0}: قيمة <b>صغرى</b>.</li><li>{f″(x_0) < 0}: قيمة <b>عظمى</b>.</li></ul>\n   <p>أقصى ربح يتحقق عندما {R′ = C′} و{P″ < 0}. وما دامت {R′ > C′} فالإنتاج الإضافي مربح.</p>\n   <details class=\"ex\"><summary>مثال 2: {q = 1000 − 5x}، {C = 300x + 13000}</summary><p>{[dq|dx] = −5}: السعر ينخفض 5 ريال لكل وحدة إضافية.</p><p>{R = 1000x − 5x^2}، {P = 700x − 5x^2 − 13000}</p><p>{P′ = 700 − 10x = 0} ← {x = 70}، و{P″ = −10 < 0} عظمى</p><p>السعر {q(70) = 650}، والربح {P(70) = 11500}</p></details>\n   <details class=\"ex\"><summary>مثال 3: {q = 80 − [2|100]x}، {C = 50x + 1000}</summary><p>{P = 30x − 0.02x^2 − 1000} ← {P′ = 30 − 0.04x = 0} ← {x = 750}</p><p>السعر {80 − 15 = 65}، والتكلفة {C(750) = 38500}</p></details>\n   <details class=\"ex\"><summary>مثال 4: {C = x^2 − 6x + 20} (بالآلاف)</summary><p>{C′ = 2x − 6 = 0} ← {x = 3}، {C″ = 2 > 0} صغرى</p><p>{C(3) = 11} ألف، والمتوسط {[11|3] ≈ 3.67} ألف للوحدة</p></details>\n   <details class=\"ex\"><summary>مثال 5: {C = [90|x] + [x|40]}</summary><p>{C′ = −[90|x^2] + [1|40] = 0} ← {x^2 = 3600} ← {x = 60}</p><p>{C(60) = 1.5 + 1.5 = 3} ألف، والمتوسط {[3|60] = 0.05} ألف = {50} ريال</p></details>\n   <details class=\"ex\"><summary>مثال 6: أدنى تكلفة متوسطة لـ {C = x^2 + 500x + 10000}</summary><p>{C_M = x + 500 + [10000|x]} ← {C_M′ = 1 − [10000|x^2] = 0} ← {x = 100}</p><p>{C_M(100) = 700}</p></details><figure class=\"fig\"><svg viewBox=\"0 0 460 250\" role=\"img\" aria-label=\"منحنى الربح وأقصى قيمة له\"><defs><marker id=\"mk6\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--muted)\"/></marker></defs><line x1=\"44\" y1=\"200.0\" x2=\"440\" y2=\"200.0\" stroke=\"var(--muted)\" marker-end=\"url(#mk6)\"/><polyline points=\"101.0,241.7 104.4,235.4 107.8,229.3 111.2,223.2 114.6,217.3 118.0,211.5 121.4,205.8 124.8,200.2 128.2,194.8 131.6,189.4 135.0,184.2 138.4,179.1 141.8,174.1 145.2,169.2 148.6,164.4 152.0,159.8 155.4,155.2 158.8,150.8 162.2,146.5 165.6,142.3 169.0,138.2 172.4,134.2 175.8,130.4 179.2,126.6 182.6,123.0 186.0,119.5 189.4,116.1 192.8,112.8 196.2,109.7 199.6,106.6 203.0,103.7 206.4,100.9 209.8,98.2 213.2,95.6 216.6,93.1 220.0,90.8 223.4,88.5 226.8,86.4 230.2,84.4 233.6,82.5 237.0,80.7 240.4,79.0 243.8,77.5 247.2,76.0 250.6,74.7 254.0,73.5 257.4,72.4 260.8,71.4 264.2,70.6 267.6,69.8 271.0,69.2 274.4,68.7 277.8,68.3 281.2,68.0 284.6,67.8 288.0,67.8 291.4,67.8 294.8,68.0 298.2,68.3 301.6,68.7 305.0,69.2 308.4,69.8 311.8,70.6 315.2,71.4 318.6,72.4 322.0,73.5 325.4,74.7 328.8,76.0 332.2,77.5 335.6,79.0 339.0,80.7 342.4,82.5 345.8,84.4 349.2,86.4 352.6,88.5 356.0,90.8 359.4,93.1 362.8,95.6 366.2,98.2 369.6,100.9 373.0,103.7 376.4,106.6 379.8,109.7 383.2,112.8 386.6,116.1 390.0,119.5 393.4,123.0 396.8,126.6 400.2,130.4 403.6,134.2 407.0,138.2 410.4,142.3 413.8,146.5 417.2,150.8 420.6,155.2 424.0,159.8 427.4,164.4 430.8,169.2 434.2,174.1 437.6,179.1 441.0,184.2 444.4,189.4 447.8,194.8 451.2,200.2 454.6,205.8 458.0,211.5 461.4,217.3 464.8,223.2 468.2,229.3 471.6,235.4 475.0,241.7\" fill=\"none\" stroke=\"var(--c5)\" stroke-width=\"2.8\"/><line x1=\"213.2\" y1=\"67.8\" x2=\"362.8\" y2=\"67.8\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"288.0\" cy=\"67.8\" r=\"7\" fill=\"var(--amber)\" stroke=\"var(--paper)\" stroke-width=\"2\"/><text x=\"288.0\" y=\"33.8\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--amber)\" font-weight=\"800\"  direction=\"rtl\">أقصى ربح</text><text x=\"288.0\" y=\"51.8\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--amber)\" font-weight=\"800\"  direction=\"ltr\">P = 11500 , x = 70</text><text x=\"376.4\" y=\"71.8\" font-size=\"12.5\" text-anchor=\"start\" fill=\"var(--amber)\" font-weight=\"700\"  direction=\"ltr\">P′ = 0</text><line x1=\"288.0\" y1=\"75.8\" x2=\"288.0\" y2=\"200.0\" stroke=\"var(--muted)\" stroke-dasharray=\"3 3\"/><text x=\"288.0\" y=\"218.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"700\"  direction=\"ltr\">70</text><text x=\"203.0\" y=\"135.6\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--ok)\" font-weight=\"700\"  direction=\"ltr\">P′ > 0</text><text x=\"203.0\" y=\"152.8\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">الربح يزيد</text><text x=\"373.0\" y=\"135.6\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"var(--bad)\" font-weight=\"700\"  direction=\"ltr\">P′ < 0</text><text x=\"373.0\" y=\"152.8\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-weight=\"400\"  direction=\"rtl\">الربح ينقص</text><text x=\"471.6\" y=\"218.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"800\" font-style=\"italic\" direction=\"ltr\">x</text></svg><figcaption>مثال <span class=\"fm\" dir=\"ltr\">P = 700x − 5x² − 13000</span>: القمة حيث يصير المماس أفقياً <span class=\"fm\" dir=\"ltr\">(P′ = 0)</span>، والمنحنى مقعّر للأسفل <span class=\"fm\" dir=\"ltr\">(P″ < 0)</span>.</figcaption></figure>"
  }
 ],
 "summary": [
  "متوسط معدل التغير {[f(x_2) − f(x_1)|x_2 − x_1]}: ميل القاطع. والمشتقة: ميل المماس.",
  "{c′ = 0}، {(x^k)′ = kx^{k−1}}، والجذور والكسور تُكتب أسساً أولاً.",
  "الضرب: {f′g + fg′}. القسمة: {[f′g − fg′|g^2]}.",
  "{(f^k)′ = kf′f^{k−1}}، {(√f)′ = [f′|2√f]}، {(e^f)′ = f′e^f}، {(ln f)′ = [f′|f]}.",
  "{P = R − C}، و{R = السعر × x}، والحدّي = المشتقة.",
  "{C(x+1) ≈ C(x) + C′(x)}.",
  "أقصى ربح: {P′ = 0} و{P″ < 0}. أدنى تكلفة: {C′ = 0} و{C″ > 0}."
 ],
 "formulas": [
  [
   "متوسط معدل التغير",
   "{[f(x_2) − f(x_1)|x_2 − x_1]}"
  ],
  [
   "القوة",
   "{(x^k)′ = kx^{k−1}}"
  ],
  [
   "الضرب",
   "{(fg)′ = f′g + fg′}"
  ],
  [
   "القسمة",
   "{([f|g])′ = [f′g − fg′|g^2]}"
  ],
  [
   "السلسلة",
   "{(f^k)′ = kf′f^{k−1}}"
  ],
  [
   "الأسية",
   "{(e^f)′ = f′e^f}"
  ],
  [
   "اللوغاريتمية",
   "{(ln f)′ = [f′|f]}"
  ],
  [
   "الربح",
   "{P = R − C , P′ = R′ − C′}"
  ]
 ],
 "cards": [
  [
   "مشتقة الثابت؟",
   "صفر"
  ],
  [
   "مشتقة {x^5}؟",
   "{5x^4}"
  ],
  [
   "مشتقة {√(x)}؟",
   "{[1|2√(x)]}"
  ],
  [
   "مشتقة {e^{2x}}؟",
   "{2e^{2x}}"
  ],
  [
   "مشتقة {ln x}؟",
   "{[1|x]}"
  ],
  [
   "متى يكون الربح أعظم؟",
   "{P′ = 0} و {P″ < 0}، أي {R′ = C′}"
  ],
  [
   "هل التكلفة الثابتة تؤثر على الحدّية؟",
   "لا، مشتقتها صفر"
  ],
  [
   "{C(x+1)} تقريباً؟",
   "{C(x) + C′(x)}"
  ]
 ],
 "fixed": [
 {
  "topic": "الاشتقاق",
  "q": "مشتقة الدالة الثابتة تساوي صفراً.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "{c′ = 0}.",
  "tf": true
 },
 {
  "topic": "الاقتصاد",
  "q": "التكاليف الثابتة تؤثر على التكلفة الحدّية.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "مشتقة الثابت صفر.",
  "tf": true
 },
 {
  "topic": "الأمثلية",
  "q": "إذا كانت {f′(x_0) = 0} و{f″(x_0) > 0} فعند {x_0} قيمة عظمى.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 1,
  "e": "{f″ > 0}: صغرى، و{f″ < 0}: عظمى.",
  "tf": true
 },
 {
  "topic": "الاقتصاد",
  "q": "الربح الحدّي {P′ = R′ − C′}.",
  "o": [
   "صح",
   "خطأ"
  ],
  "a": 0,
  "e": "مشتقة {P = R − C}.",
  "tf": true
 },
 {
  "topic": "المعنى الهندسي",
  "q": "المشتقة {f′(x_0)} هندسياً هي ميل:",
  "e": "ميل المماس عند النقطة. أما متوسط معدل التغير فهو ميل القاطع.",
  "o": [
   "المماس عند النقطة",
   "القاطع بين نقطتين",
   "المحور السيني",
   "الخط الأفقي دائماً"
  ],
  "a": 0
 },
 {
  "topic": "الاقتصاد",
  "q": "أقصى ربح ممكن يتحقق عندما:",
  "e": "{P′ = 0} أي {R′ = C′}، مع {P″ < 0}.",
  "o": [
   "التكلفة الحدّية = صفر",
   "السعر = صفر",
   "الإيراد = التكلفة",
   "الإيراد الحدّي = التكلفة الحدّية"
  ],
  "a": 3
 }
],
 "gens": [
  ()=>{const a=rnz(-5,6),n=pk([2,3,4,5,-1,-2]),x0=pk([1,2,-1]);const v=a*n*x0**(n-1);const f=`${a===1?'':a===-1?'−':N(a)}x^{${N(n)}}`;
   return mcq({topic:'قاعدة القوة',q:`إذا كانت {f(x) = ${f}} فإن {f′(${N(x0)}) =}`,e:`{f′(x) = ${N(a*n)}x^{${N(n-1)}}} ← {f′(${N(x0)}) = ${N(v)}}.`},N(v),[N(a*x0**n),N(a*n*x0**n),N(a*(n-1)*x0**(n-1)),N(-v)])},

  ()=>{const a=rnz(-4,5),b=rnz(-5,5),c=rnz(-6,6),d=ri(-9,9),x0=pk([0,1,2,-1,-2]);const v=3*a*x0*x0+2*b*x0+c;let f=term(a,'x^3',true)+term(b,'x^2',false)+term(c,'x',false)+term(d,'',false);
   return mcq({topic:'المشتقة عند نقطة',q:`{f(x) = ${f}}، أوجد {f′(${N(x0)})}:`,e:`{f′(x) = ${N(3*a)}x^2 ${2*b<0?'−':'+'} ${Math.abs(2*b)}x ${c<0?'−':'+'} ${Math.abs(c)}} ← {f′(${N(x0)}) = ${N(v)}}.`},N(v),[N(a*x0**3+b*x0**2+c*x0+d),N(3*a*x0*x0+2*b*x0),N(a*x0*x0+b*x0+c),N(6*a*x0+2*b)])},

  ()=>{const a=rnz(-3,4),b=rnz(-5,5),c=rnz(-3,3),d=rnz(-5,5),x0=pk([0,1,2,-1]);const f=a*x0+b,fp=a,g=c*x0*x0+d,gp=2*c*x0,v=fp*g+f*gp;
   return mcq({topic:'مشتقة الضرب',q:`{f(x) = (${term(a,'x',true)}${term(b,'',false)})(${term(c,'x^2',true)}${term(d,'',false)})}، أوجد {f′(${N(x0)})}:`,e:`{f′ = (${N(a)})(${term(c,'x^2',true)}${term(d,'',false)}) + (${term(a,'x',true)}${term(b,'',false)})(${N(2*c)}x)} ← عند {x = ${N(x0)}}: {(${N(fp)})(${N(g)}) + (${N(f)})(${N(gp)}) = ${N(v)}}.`},N(v),[N(fp*gp),N(fp*g),N(f*gp),N(v+fp)])},

  ()=>{const a=rnz(-5,6),b=rnz(-5,5);const f=`e^{${term(a,'x',true)}${term(b,'',false)}}`;
   return mcq({topic:'الأسية',q:`مشتقة {${f}}:`,e:`{(e^{f})′ = f′e^{f}}، و{f′ = ${N(a)}}.`},`${a===1?'':a===-1?'−':N(a)}${f}`,[f,`${term(a,'x',true)}${term(b,'',false)} ${f}`,`${N(a)}x e^{${N(a)}x}`,`${f}^{2}`])},

  ()=>{const a=rnz(-5,6),b=rnz(-5,5);const g=`${term(a,'x',true)}${term(b,'',false)}`;
   return mcq({topic:'اللوغاريتمية',q:`مشتقة {ln(${g})}:`,e:`{(ln f)′ = [f′|f]}، و{f′ = ${N(a)}}.`},`[${N(a)}|${g}]`,[`[1|${g}]`,`${N(a)} ln(${g})`,`[${g}|${N(a)}]`,`${N(a)}x`])},

  ()=>{const a=rnz(-3,4),b=rnz(-5,5),c=rnz(-6,6),x0=pk([0,1,2,-1]);const v=6*a*x0+2*b;const f=term(a,'x^3',true)+term(b,'x^2',false)+term(c,'x',false);
   return mcq({topic:'المشتقة الثانية',q:`{f(x) = ${f}}، أوجد {f″(${N(x0)})}:`,e:`{f′ = ${N(3*a)}x^2 + ${N(2*b)}x + ${N(c)}}، {f″ = ${N(6*a)}x + ${N(2*b)}} ← {${N(v)}}.`},N(v),[N(3*a*x0*x0+2*b*x0+c),N(6*a+2*b),N(v+c),N(3*a*x0+b)])},

  ()=>{const x1=ri(-3,1),x2=x1+ri(1,4),a=rnz(-3,4),b=rnz(-5,5),c=ri(-5,5);const f=x=>a*x*x+b*x+c;const v=fr(f(x2)-f(x1),x2-x1);
   return mcq({topic:'متوسط معدل التغير',q:`متوسط معدل تغير {f(x) = ${poly(a,b,c)}} على الفترة {[${N(x1)}, ${N(x2)}]}:`,e:`{[f(${N(x2)}) − f(${N(x1)})|${N(x2)} − (${N(x1)})] = [${N(f(x2))} − (${N(f(x1))})|${x2-x1}] = ${v}}.`},v,[N(f(x2)-f(x1)),fr(f(x2)+f(x1),x2-x1),fr(f(x2)-f(x1),x2+x1||1),N(2*a*x2+b)])},

  ()=>{const a=pk([1,2,3]),b=ri(5,60),c=ri(5,50)*100,x0=ri(5,30);const v=2*a*x0+b;
   return mcq({topic:'التكلفة الحدّية',q:`{C(x) = ${a===1?'':a}x^2 + ${b}x + ${c}}. التكلفة الحدّية عند {x = ${x0}}:`,e:`{C′(x) = ${2*a}x + ${b}} ← {C′(${x0}) = ${v}}. والتكلفة الثابتة {${c}} لا تؤثر.`},String(v),[String(a*x0*x0+b*x0+c),String(v+c),String(a*x0+b),String(2*a*x0)])},

  ()=>{const b=pk([1,2,4,5,10]),c=ri(10,200),x=ri(10,200),a=c+2*b*x,d=ri(10,200)*100;const price=a-b*x,P=(a-c)*x-b*x*x-d;
   const ask=pk(['x','p','P']);const lbl={x:'عدد الوحدات التي تحقق أقصى ربح',p:'سعر الوحدة عند أقصى ربح',P:'أقصى ربح'}[ask];const ans={x:String(x),p:String(price),P:N(P)}[ask];
   return mcq({topic:'تعظيم الربح',q:`سعر الوحدة {q(x) = ${a} − ${b===1?'':b}x} والتكلفة {C(x) = ${c}x + ${d}}. ${lbl}:`,e:`{R = ${a}x − ${b}x^2}، {P = ${a-c}x − ${b}x^2 − ${d}}، {P′ = ${a-c} − ${2*b}x = 0} ← {x = ${x}}، و{P″ = −${2*b} < 0}. السعر {${price}}، والربح {${N(P)}}.`},ans,{x:[String(2*x),String(Math.round(x/2)),String(Math.round(a/b/2)),String(x+10)],p:[String(a-2*b*x),String(a),String(price+c),String(c)],P:[N(P+d),N(a*x-b*x*x),N(P-d),N(P+c*x)]}[ask])},

  ()=>{const a=pk([1,2,3]),x=ri(2,20),b=2*a*x,c=ri(1,10)*10+a*x*x;const v=a*x*x-b*x+c;
   return mcq({topic:'تدنية التكلفة',q:`{C(x) = ${a===1?'':a}x^2 − ${b}x + ${c}}. الكمية التي تجعل التكلفة أقل ما يمكن:`,e:`{C′ = ${2*a}x − ${b} = 0} ← {x = ${x}}، و{C″ = ${2*a} > 0} صغرى. والتكلفة {C(${x}) = ${v}}.`},String(x),[String(v),String(b),String(2*x),String(x+1)])},

  ()=>{const a=pk([1,2]),b=ri(5,50),c=ri(10,90)*10,x0=ri(5,30);const C=a*x0*x0+b*x0+c,Cp=2*a*x0+b;
   return mcq({topic:'التقريب الحدّي',q:`{C(x) = ${a===1?'':a}x^2 + ${b}x + ${c}}. قدّر التكلفة الكلية عند إنتاج {${x0+1}} وحدة، أي {C(${x0+1})} تقريباً:`,e:`{C(${x0+1}) ≈ C(${x0}) + C′(${x0}) = ${C} + ${Cp} = ${C+Cp}}.`},String(C+Cp),[String(C),String(Cp),String(a*(x0+1)**2+b*(x0+1)+c===C+Cp?C+2*Cp:a*(x0+1)**2+b*(x0+1)+c),String(C-Cp)])}
 ],
 "tool": function(el){el.innerHTML=`<section class="sec"><h2>مشتقة كثيرة حدود</h2><p class="muted">اكتب الدالة بهذا الشكل: <span dir="ltr">5x^3 - 2x^2 + 3</span> أو <span dir="ltr">x^-2 + 4x</span></p><div class="form"><label>f(x) = <input id="pf" type="text" dir="ltr" value="5x^3 - 2x^2 + 3" style="width:12em" aria-label="الدالة"></label><label>عند x = ${inp('px',2)}</label><button class="btn" id="pgo2">اشتق</button></div><div id="pout2"></div></section>
 <section class="sec"><h2>تعظيم الربح</h2><p class="muted">سعر الوحدة {q(x) = a − bx}، والتكلفة {C(x) = cx + d}.</p><div class="form"><label>a ${inp('ea',1000,5)}</label><label>b ${inp('eb',5)}</label><label>c ${inp('ec',300,5)}</label><label>d ${inp('ed',13000,6)}</label><button class="btn" id="ego">احسب</button></div><div id="eout"></div></section>`;
  el.querySelectorAll('.sec .muted').forEach(p=>p.innerHTML=fmt(p.innerHTML));
  const parse=s=>{s=s.replace(/\s+/g,'').replace(/−/g,'-').replace(/\*\*/g,'^');if(!s)return null;const terms=[];
   for(const t of s.split(/(?<![\^(])(?=[+-])/)){if(!t)continue;const m=t.match(/^([+-]?)(\d*\.?\d*)(?:\*?(x)(?:\^(-?\d+(?:\.\d+)?|\((-?\d+)\/(\d+)\)))?)?$/);if(!m||(!m[2]&&!m[3]))return null;let c=m[2]===''?1:parseFloat(m[2]);if(m[1]==='-')c=-c;let p=0;if(m[3]){p=1;if(m[4]){p=m[5]!==undefined?(+m[5])/(+m[6]):parseFloat(m[4])}}terms.push([c,p])}return terms};
  const show=ts=>{const t=ts.filter(([c])=>c!==0);if(!t.length)return '0';return t.map(([c,p],i)=>{const a=Math.abs(c),sgn=c<0?(i?' − ':'−'):(i?' + ':'');const cs=sx(a);const co=(p!==0&&a===1)?'':cs;const xs=p===0?'':p===1?'x':`x^{${sx(p)}}`;return sgn+co+xs}).join('')};
  const pgo=()=>{const ts=parse($('#pf').value);if(!ts){$('#pout2').innerHTML=out('لم أفهم الدالة. اكتبها مثل 5x^3 - 2x^2 + 3');return}const d1=ts.map(([c,p])=>[c*p,p-1]).filter(([c])=>c!==0),d2=d1.map(([c,p])=>[c*p,p-1]).filter(([c])=>c!==0);const x0=num('px');const val=t=>t.reduce((s,[c,p])=>s+c*Math.pow(x0,p),0);
   $('#pout2').innerHTML=out(fmt(`نطبق {(ax^{n})′ = a·n·x^{n−1}} على كل حد، ومشتقة الثابت صفر.<br>{f(x) = ${show(ts)}}<br>{f′(x) = ${show(d1)}}<br>{f″(x) = ${show(d2)}}<br>عند {x = ${N(x0)}}: {f′(${N(x0)}) = ${sx(val(d1))}}، {f″(${N(x0)}) = ${sx(val(d2))}}`))};
  const ego=()=>{const a=num('ea'),b=num('eb'),c=num('ec'),d=num('ed');if(b<=0){$('#eout').innerHTML=out('b يجب أن يكون موجباً.');return}const x=(a-c)/(2*b),price=a-b*x,P=(a-c)*x-b*x*x-d,C=c*x+d;
   $('#eout').innerHTML=out(fmt(`{R(x) = x · q(x) = ${dn(a)}x − ${dn(b)}x^2}<br>{P(x) = R − C = ${dn(a-c)}x − ${dn(b)}x^2 − ${dn(d)}}<br>{P′(x) = ${dn(a-c)} − ${dn(2*b)}x = 0} ← {x = ${sx(x)}}، و{P″ = −${dn(2*b)} < 0} قيمة عظمى<br>السعر {q = ${sx(price)}}، والتكلفة {C = ${sx(C)}}، والإيراد {R = ${sx(price*x)}}، وأقصى ربح {P = ${sx(P)}}`))};
  $('#pgo2').onclick=pgo;$('#ego').onclick=ego;pgo();ego()}
});
