const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, BorderStyle, Header, Footer, PageNumber, PageBreak, HeadingLevel, VerticalAlign } = require('docx');
const C = JSON.parse(fs.readFileSync('/home/claude/maktabat-ali/acc/course.json', 'utf8'));
const OUT = process.argv[2];
const toMd = s => String(s).replace(/<b>([\s\S]*?)<\/b>/g, '**$1**').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
// أولويات النهائي: أسئلة قائمة مراجعة المقرر وما تحوّل إليه سؤال الاختيار في المحاضرات 10–15
const EXTRA_STAR = ['عرّف قائمة المركز المالي.', 'اذكر مكونات (عناصر) قائمة المركز المالي.', 'اذكر معادلات قائمة الدخل في المنشأة التجارية.', 'قارن بين الخصم التجاري والخصم النقدي.', 'اذكر القوائم المالية الأساسية.', 'ما المقصود بالقوائم المالية؟'];
const SECTIONS = C.essays.map(s => ({ title: s.title, items: s.items.map(it => {
  const q = toMd(it.q);
  return { t: it.t, star: it.star || EXTRA_STAR.some(x => q.startsWith(x)), q, a: it.a.map(x => x.table ? { table: x.table.map(r => r.map(toMd)) } : x.li ? { li: toMd(x.li) } : toMd(x.p)) };
}) }));
const FONT = { ascii: 'Arial', hAnsi: 'Arial', cs: 'Arial', eastAsia: 'Arial' };
const BRAND = '8A2742', TEAL = '24474A', GOLD = '9A7418', SOFT = 'F5ECEF', SOFT2 = 'EEF3F3', INK = '1D2526', MUTED = '5D6B6C';
function runs(text, base = {}) {
  return String(text).split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map(p => {
    const bold = p.startsWith('**') && p.endsWith('**'); const t = bold ? p.slice(2, -2) : p;
    return new TextRun({ text: t, font: FONT, rightToLeft: true, bold: bold || base.bold, boldComplexScript: bold || base.bold, size: base.size || 24, sizeComplexScript: base.size || 24, color: base.color || INK });
  });
}
const para = (text, o = {}) => new Paragraph({ bidirectional: true, alignment: o.align || AlignmentType.BOTH, spacing: { before: o.before ?? 0, after: o.after ?? 80, line: o.line ?? 300 }, indent: o.indent, keepNext: o.keepNext, children: runs(text, o) });
function cell(text, w, { head = false, fill } = {}) {
  return new TableCell({ width: { size: w, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: head ? TEAL : (fill || 'FFFFFF'), color: 'auto' }, verticalAlign: VerticalAlign.CENTER, margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [para(text, { after: 0, line: 276, size: 21, bold: head, color: head ? 'FFFFFF' : INK, align: head ? AlignmentType.CENTER : AlignmentType.BOTH })] });
}
function table(rows, fixed) {
  const n = rows[0].length; const widths = fixed || (n === 3 ? [2200, 3719, 3719] : n === 4 ? [2638, 1600, 2700, 2700] : Array(n).fill(Math.floor(9638 / n)));
  const total = widths.reduce((a, b) => a + b, 0); const b = { style: BorderStyle.SINGLE, size: 4, color: 'C9D3D2' };
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: widths, visuallyRightToLeft: true, borders: { top: b, bottom: b, left: b, right: b, insideHorizontal: b, insideVertical: b },
    rows: rows.map((r, i) => new TableRow({ tableHeader: i === 0, cantSplit: true, children: r.map((c, j) => cell(c, widths[j], { head: i === 0, fill: i > 0 && j === 0 ? SOFT2 : undefined })) })) });
}
const total = SECTIONS.reduce((s, x) => s + x.items.length, 0), stars = SECTIONS.reduce((s, x) => s + x.items.filter(i => i.star).length, 0);
const ch = [];
ch.push(new Paragraph({ spacing: { before: 2400 }, children: [] }));
ch.push(para('مبادئ المحاسبة', { align: AlignmentType.CENTER, size: 64, bold: true, color: BRAND, after: 120 }));
ch.push(para('بنك الأسئلة المقالية بإجاباتها النموذجية', { align: AlignmentType.CENTER, size: 36, bold: true, color: TEAL, after: 120 }));
ch.push(para('للاختبار النهائي · المنهج كاملاً', { align: AlignmentType.CENTER, size: 30, bold: true, color: GOLD, after: 120 }));
ch.push(para('عرّف · اذكر وعدّد · وضّح واشرح · قارن · علّل', { align: AlignmentType.CENTER, size: 26, color: MUTED, after: 600 }));
ch.push(new Paragraph({ alignment: AlignmentType.CENTER, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: GOLD, space: 1 } }, spacing: { after: 400 }, children: [] }));
ch.push(para('النطاق: المحاضرات من 1 إلى 15', { align: AlignmentType.CENTER, size: 28, bold: true, after: 120 }));
ch.push(para(`عدد الأسئلة: ${total} سؤالاً، منها ${stars} سؤالاً عليها علامة ★`, { align: AlignmentType.CENTER, size: 26, after: 120 }));
ch.push(para('إعداد ومراجعة: علي حريصي', { align: AlignmentType.CENTER, size: 28, bold: true, color: TEAL, after: 0 }));
ch.push(new Paragraph({ children: [new PageBreak()] }));
ch.push(new Paragraph({ heading: HeadingLevel.HEADING_1, bidirectional: true, alignment: AlignmentType.BOTH, children: runs('طريقة الاستخدام', { size: 32, bold: true, color: BRAND }) }));
['**★** = سؤال ورد في قائمة مراجعة المقرر أو تكرر في المراجعات، أو صيغة مقالية متوقعة لأسئلة الاختيار في المحاضرات 10–15؛ فابدأ به.',
 'الإجابات بصياغة المقرر، ويُقبل في الاختبار التعبير بأسلوبك إذا اكتمل المعنى، مع الحرص على الكلمات الأساسية (المكتوبة بخط عريض).',
 'أي سؤال اختيار أو صح وخطأ قد يأتي مقالياً والعكس، فهذه القائمة تغطي أيضاً معاني أسئلة الاختيار.',
 'المسائل العملية (القيود والقوائم) في «النموذج المتوقع» و«بنك النهائي» التفاعلي، وليست في هذا الملف.',
 'غطِّ الإجابة واختبر نفسك، ثم اكشفها وصحّح.'].forEach(t => ch.push(para('- ' + t, { indent: { start: 200 }, after: 60 })));
ch.push(para('توزيع الأسئلة على المحاضرات', { size: 26, bold: true, color: TEAL, before: 200, after: 80 }));
ch.push(table([['المحاضرات', 'عدد الأسئلة', 'منها ★'], ...SECTIONS.map(s => [s.title.split(':')[0], String(s.items.length), String(s.items.filter(i => i.star).length)]), ['الإجمالي', String(total), String(stars)]], [4638, 2500, 2500]));
ch.push(new Paragraph({ children: [new PageBreak()] }));
let n = 0;
SECTIONS.forEach((sec, si) => {
  ch.push(new Paragraph({ heading: HeadingLevel.HEADING_1, bidirectional: true, alignment: AlignmentType.BOTH, spacing: { before: si ? 480 : 120, after: 160 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: GOLD, space: 2 } }, children: runs(sec.title, { size: 32, bold: true, color: BRAND }) }));
  sec.items.forEach(it => {
    n++;
    ch.push(new Paragraph({ bidirectional: true, alignment: AlignmentType.BOTH, keepNext: true, keepLines: true, spacing: { before: 220, after: 80, line: 300 }, shading: { type: ShadingType.CLEAR, fill: SOFT, color: 'auto' }, border: { right: { style: BorderStyle.SINGLE, size: 24, color: BRAND, space: 6 } },
      children: [new TextRun({ text: `س${n}`, font: FONT, rightToLeft: true, bold: true, boldComplexScript: true, size: 24, sizeComplexScript: 24, color: GOLD }), new TextRun({ text: `  [${it.t}]  `, font: FONT, rightToLeft: true, size: 20, sizeComplexScript: 20, color: MUTED }), ...(it.star ? [new TextRun({ text: '★ ', font: FONT, rightToLeft: true, size: 22, sizeComplexScript: 22, color: GOLD, bold: true })] : []), ...runs(it.q, { bold: true, size: 24, color: TEAL })] }));
    let first = true;
    it.a.forEach((line, li) => {
      const last = li === it.a.length - 1;
      if (typeof line === 'object' && line.table) { ch.push(table(line.table)); ch.push(new Paragraph({ spacing: { after: 60 }, children: [] })); first = false; return; }
      if (typeof line === 'object' && line.li) { ch.push(para('- ' + line.li, { indent: { start: 360 }, after: last ? 60 : 40, keepNext: !last })); first = false; return; }
      if (first) ch.push(new Paragraph({ bidirectional: true, alignment: AlignmentType.BOTH, keepNext: !last, spacing: { after: last ? 60 : 50, line: 300 }, children: [new TextRun({ text: 'ج: ', font: FONT, rightToLeft: true, bold: true, boldComplexScript: true, size: 24, sizeComplexScript: 24, color: GOLD }), ...runs(line)] }));
      else ch.push(para(line, { after: last ? 60 : 50, keepNext: !last }));
      first = false;
    });
  });
});
const doc = new Document({ creator: 'علي حريصي', title: 'بنك الأسئلة المقالية – مبادئ المحاسبة (المنهج كاملاً)',
  styles: { default: { document: { run: { font: FONT, size: 24 } } }, paragraphStyles: [{ id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 32, bold: true, color: BRAND }, paragraph: { spacing: { before: 120, after: 160 }, keepNext: true, outlineLevel: 0 } }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134, header: 567, footer: 567 } } },
    headers: { default: new Header({ children: [para('مبادئ المحاسبة — بنك الأسئلة المقالية للنهائي (المحاضرات 1–15)', { align: AlignmentType.CENTER, size: 18, color: MUTED, after: 0 })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: MUTED })] })] }) },
    children: ch }] });
Packer.toBuffer(doc).then(buf => { fs.writeFileSync(OUT, buf); console.log('written', n, 'questions', stars, 'stars'); });
