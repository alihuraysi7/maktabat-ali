// مولّدات HTML مشتركة بين تطبيق بنك النهائي وملفات PDF
const fmt = n => Number(n).toLocaleString('en-US');
const sum = a => a.reduce((s, x) => s + x, 0);

// rows: [[date, [['d'|'c', account, amount], ...], description], ...]
function journal(rows, { title = '', totals = true } = {}) {
  let body = '', td = 0, tc = 0;
  for (const [date, lines, desc] of rows) {
    const D = lines.filter(l => l[0] === 'd'), K = lines.filter(l => l[0] === 'c');
    if (sum(D.map(l => l[2])) !== sum(K.map(l => l[2]))) throw new Error('قيد غير متوازن ' + date + ' ' + desc);
    const trs = [];
    if (D.length > 1) { trs.push(['', '', '<span class="jd">من مذكورين</span>']); D.forEach(l => trs.push([fmt(l[2]), '', `<span class="jd sub">حـ/ ${l[1]}</span>`])); }
    else D.forEach(l => trs.push([fmt(l[2]), '', `<span class="jd">من حـ/ ${l[1]}</span>`]));
    if (K.length > 1) { trs.push(['', '', '<span class="jc">إلى مذكورين</span>']); K.forEach(l => trs.push(['', fmt(l[2]), `<span class="jc sub">حـ/ ${l[1]}</span>`])); }
    else K.forEach(l => trs.push(['', fmt(l[2]), `<span class="jc">إلى حـ/ ${l[1]}</span>`]));
    td += sum(D.map(l => l[2])); tc += sum(K.map(l => l[2]));
    body += '<tbody class="ent">' + trs.map((r, i) => `<tr><td class="n dr">${r[0]}</td><td class="n cr">${r[1]}</td><td class="ds">${i === 0 && date ? `<span class="dtm">${date}</span>` : ''}${r[2]}</td></tr>`).join('') + (desc ? `<tr class="ex"><td></td><td></td><td class="ds">(${desc})</td></tr>` : '') + '</tbody>';
  }
  const foot = totals && rows.length > 1 ? `<tfoot><tr><td class="n">${fmt(td)}</td><td class="n">${fmt(tc)}</td><td>المجموع</td></tr></tfoot>` : '';
  return `<div class="tw jr">${title ? `<div class="cap">${title}</div>` : ''}<table><thead><tr><th class="n">مدين</th><th class="n">دائن</th><th>البيان</th></tr></thead>${body}${foot}</table></div>`;
}

// b: {name, dr:[[date, text, amt]], cr:[...], end, next}
function tacc(b) {
  const sd = sum(b.dr.map(r => r[2])), sc = sum(b.cr.map(r => r[2]));
  const dr = b.dr.slice(), cr = b.cr.slice(), bal = Math.abs(sd - sc), tot = Math.max(sd, sc);
  if (sd > sc) cr.push([b.end, 'رصيد مرحل', bal, 'bal']);
  if (sc > sd) dr.push([b.end, 'رصيد مرحل', bal, 'bal']);
  const n = Math.max(dr.length, cr.length);
  const rows = arr => { let h = ''; for (let i = 0; i < n; i++) { const r = arr[i]; h += r ? `<div class="tr ${r[3] || ''}"><span class="tx"><span class="td">${r[0]}</span>${r[1]}</span><span class="ta">${fmt(r[2])}</span></div>` : '<div class="tr"></div>'; } return h; };
  const brought = side => bal && ((side === 'd' && sd > sc) || (side === 'c' && sc > sd)) ? `<div class="tr bal"><span class="tx"><span class="td">${b.next}</span>رصيد منقول</span><span class="ta">${fmt(bal)}</span></div>` : '';
  return `<div class="tacc"><div class="th">حـ/ ${b.name}</div><div class="tg"><div class="tcol"><div class="tlab">مدين (منه)</div>${rows(dr)}<div class="ttot">${fmt(tot)}</div>${brought('d')}</div><div class="tcol"><div class="tlab">دائن (له)</div>${rows(cr)}<div class="ttot">${fmt(tot)}</div>${brought('c')}</div></div>${sd === sc ? '<div class="tnote">الحساب مقفل</div>' : ''}</div>`;
}

// جدول عام
function table(head, rows, foot, cap) {
  const isNum = c => { const t = String(c ?? '').replace(/<[^>]+>/g, '').trim(); return !!t && /\d/.test(t) && /^[\d,().\s−-]+$/.test(t); };
  const td = c => `<td${isNum(c) ? ' class="n"' : ''}>${c ?? ''}</td>`;
  return `<div class="tw">${cap ? `<div class="cap">${cap}</div>` : ''}<table class="gt"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(td).join('')}</tr>`).join('')}</tbody>${foot ? `<tfoot><tr>${foot.map(td).join('')}</tr></tfoot>` : ''}</table></div>`;
}

// قائمة مالية بعمودين (جزئي / كلي): lines: [label, part, total, cls]
function stmt(title, sub, lines, foot) {
  const v = x => x === '' || x == null ? '' : (typeof x === 'number' ? (x < 0 ? '(' + fmt(-x) + ')' : fmt(x)) : x);
  return `<div class="tw st"><div class="cap">${title}${sub ? `<small>${sub}</small>` : ''}</div><table><thead><tr><th>البيان</th><th class="n">جزئي</th><th class="n">كلي</th></tr></thead><tbody>${lines.map(([l, p, t, c]) => `<tr class="${c || ''}"><td>${l}</td><td class="n">${v(p)}</td><td class="n">${v(t)}</td></tr>`).join('')}</tbody>${foot ? `<tfoot><tr><td>${foot[0]}</td><td></td><td class="n">${v(foot[1])}</td></tr></tfoot>` : ''}</table></div>`;
}

// تحليل عمليات: [no, debit, credit, amount]
function analysis(rows) {
  return table(['م', 'الطرف المدين', 'الطرف الدائن', 'المبلغ'], rows.map(r => [r[0], r[1], r[2], fmt(r[3])]));
}

module.exports = { fmt, sum, journal, tacc, table, stmt, analysis };
