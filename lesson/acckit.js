/* أدوات المحاسبة المشتركة لكل محاضرات المقرر: أنواع الحسابات، قيد اليومية، جدول التحليل، حساب T، والتنسيق */
(function(){
var LX=window.LX;
function n(v){return Number(v).toLocaleString('en-US')}
/* قيد يومية بالشكل المعتاد: المدين أولاً «من حـ/» ثم الدائن «إلى حـ/» مزاحاً */
function journal(rows){
  var h='<div class="lxjr"><table><thead><tr><th>البيان</th><th class="n">مدين</th><th class="n">دائن</th></tr></thead><tbody>';
  rows.forEach(function(r){var dr=r.dr||[],cr=r.cr||[];
    function line(t,a,b){h+='<tr><td>'+t+'</td><td class="n">'+(a?n(a):'')+'</td><td class="n">'+(b?n(b):'')+'</td></tr>'}
    if(r.date)h+='<tr class="dt"><td colspan="3">'+r.date+'</td></tr>';
    if(dr.length>1){line('من مذكورين');dr.forEach(function(x){line('<span class="i1">حـ/ '+x[0]+'</span>',x[1],0)})}else line('من حـ/ '+dr[0][0],dr[0][1],0);
    if(cr.length>1){line('<span class="i2">إلى مذكورين</span>');cr.forEach(function(x){line('<span class="i3">حـ/ '+x[0]+'</span>',0,x[1])})}else line('<span class="i2">إلى حـ/ '+cr[0][0]+'</span>',0,cr[0][1]);
    if(r.memo)h+='<tr class="memo"><td colspan="3">('+r.memo+')</td></tr>'});
  return h+'</tbody></table></div>'}
var TYPE={'الصندوق':'أصل','البنك':'أصل','الأثاث':'أصل','السيارات':'أصل','الآلات':'أصل','المباني':'أصل','الأجهزة':'أصل','المدينون':'أصل','رأس المال':'حقوق ملكية','الدائنون':'التزام','إيراد الخدمات':'إيراد','مصروف الرواتب':'مصروف','مصروف الإيجار':'مصروف','مصروف إيجار المبنى':'مصروف','المسحوبات':'مسحوبات'};
LX.ACCTYPE=TYPE;
function sideOf(acc,delta){var t=TYPE[acc],debNat=t==='أصل'||t==='مصروف'||t==='مسحوبات';return (delta>0)===debNat?'مدين':'دائن'}
function analysis(fx){return '<div class="lxjr lxan"><table><thead><tr><th>الحساب</th><th>نوعه</th><th>التغير</th><th>الجانب</th></tr></thead><tbody>'
  +fx.map(function(f){var sd=sideOf(f[0],f[1]);return '<tr><td>'+f[0]+'</td><td>'+TYPE[f[0]]+'</td><td>'+(f[1]>0?'زاد ↑':'نقص ↓')+'</td><td><b style="color:'+(sd==='مدين'?'#0f766e':'#c2410c')+'">'+sd+'</b></td></tr>'}).join('')+'</tbody></table></div>'}
LX.analysis=analysis;
LX.journal=journal;
var css=document.createElement('style');css.textContent='.lxjr{overflow-x:auto;margin:6px 0}.lxjr table{width:100%;border-collapse:collapse;font-size:14px;background:none}.lxjr thead tr,.lxjr th{background:none!important}.lxjr th{font-size:12px;color:var(--muted,#5a6678)!important;font-weight:700;border-bottom:2px solid var(--line,#dbe1e9);padding:4px 6px;text-align:start}.lxjr td{padding:3px 5px;border-bottom:1px solid var(--line,#dbe1e9)}.lxjr td.n,.lxjr th.n{direction:ltr;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;width:70px}.lxjr tr.dt td{font-size:12px;font-weight:800;color:var(--lc);padding-top:8px;border-bottom:0}.lxjr td.d{white-space:nowrap;color:var(--muted,#5a6678);width:44px}.lxjr .i1{padding-inline-start:10px}.lxjr .i2{padding-inline-start:26px;display:inline-block}.lxjr .i3{padding-inline-start:38px;display:inline-block}.lxjr tr.memo td{white-space:normal;font-size:12.5px;color:var(--muted,#5a6678);border-bottom:2px solid var(--line,#dbe1e9)}';document.head.appendChild(css);
/* أنواع إضافية لمحاضرات المقرر كلها (طبيعة الحساب تحدد جانب الزيادة) */
[['الأجهزة','أصل'],['المعدات','أصل'],['عدد وآلات','أصل'],['الآلات والمعدات','أصل'],['الأراضي','أصل'],['البضاعة','أصل'],['أوراق القبض','أصل'],['المشتريات','مصروف'],['مصروف النقل','مصروف'],['مصروف الكهرباء','مصروف'],['مصروف الدعاية','مصروف'],['مصروفات متنوعة','مصروف'],['مردودات المبيعات','مصروف'],['خصم مسموح به','مصروف'],['مصاريف نقل المشتريات','مصروف'],
 ['المبيعات','إيراد'],['مردودات المشتريات','إيراد'],['خصم مكتسب','إيراد'],['إيراد الإيجار','إيراد'],['إيرادات متنوعة','إيراد'],['أوراق الدفع','التزام'],['القروض','التزام'],['قرض بنكي','التزام'],['القروض','التزام'],['مردودات ومسموحات المبيعات','مصروف'],['الخصم المسموح به','مصروف'],['م. نقل المشتريات','مصروف'],['مردودات ومسموحات المشتريات','إيراد'],['الخصم المكتسب','إيراد'],['المسحوبات','مسحوبات']].forEach(function(x){if(!TYPE[x[0]])TYPE[x[0]]=x[1]});
function entryTxt(dr,cr){function side(a,pre){return a.length>1?pre+' مذكورين ('+a.map(function(x){return 'حـ/ '+x[0]}).join('، ')+')':pre+' حـ/ '+a[0][0]}return side(dr,'من')+' '+side(cr,'إلى')}
/* حساب على شكل T: dr و cr قوائم [التاريخ، البيان، المبلغ] */
function tacc(name,dr,cr,opt){opt=opt||{};var sd=dr.reduce(function(s,x){return s+x[2]},0),sc=cr.reduce(function(s,x){return s+x[2]},0),bal=sd-sc,rows=Math.max(dr.length,cr.length)+(opt.bal?1:0),h='<div class="lxta"><div class="nm">حـ/ '+name+'</div><table><thead><tr><th>منه (مدين)</th><th class="n"></th><th>له (دائن)</th><th class="n"></th></tr></thead><tbody>';
  for(var i=0;i<rows;i++){var a=dr[i],b=cr[i];if(opt.bal&&i===rows-1){a=bal<0?[opt.end||'','رصيد مرحل',-bal]:null;b=bal>0?[opt.end||'','رصيد مرحل',bal]:null}
    h+='<tr><td>'+(a?(a[0]?'<span class="d">'+a[0]+'</span> ':'')+a[1]:'')+'</td><td class="n">'+(a?n(a[2]):'')+'</td><td>'+(b?(b[0]?'<span class="d">'+b[0]+'</span> ':'')+b[1]:'')+'</td><td class="n">'+(b?n(b[2]):'')+'</td></tr>'}
  if(opt.bal){var t=Math.max(sd,sc);h+='<tr class="tot"><td></td><td class="n">'+n(t)+'</td><td></td><td class="n">'+n(t)+'</td></tr>'}
  h+='</tbody></table>'+(opt.bal&&bal!==0?'<div class="bl">الرصيد '+(bal>0?'مدين':'دائن')+' '+n(Math.abs(bal))+'</div>':'')+'</div>';return h}
var css2=document.createElement('style');css2.textContent='.lxta{margin:6px 0;border:1px solid var(--line,#dbe1e9);border-radius:10px;overflow-x:auto}.lxta .nm{text-align:center;font-weight:800;border-bottom:2px solid var(--ink,#1b2433);padding:4px}.lxta table{width:100%;border-collapse:collapse;font-size:13.5px}.lxta th{font-size:11.5px;color:var(--muted,#5a6678);font-weight:700;padding:3px 5px}.lxta td{padding:3px 5px;vertical-align:top}.lxta td:nth-child(2){border-inline-end:2px solid var(--ink,#1b2433)}.lxta td.n,.lxta th.n{direction:ltr;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.lxta .d{color:var(--muted,#5a6678);font-size:12px}.lxta tr.tot td{border-top:2px double var(--ink,#1b2433);font-weight:800}.lxta .bl{padding:4px 8px;font-weight:800;color:var(--lc)}';document.head.appendChild(css2);
/* بنك عمليات تجارية بأثرها على الحسابات [الحساب، التغير]؛ القيد يُشتق بالقاعدة لا يُكتب يدوياً */
function TX(R,opts){opts=opts||{};var A=R.pick([5,8,10,12,15,20,25,30,40,50,60,80])*1000,H=A/2;var L=[
 ['بدأ صاحب المنشأة نشاطه برأس مال '+n(A)+' ريال أودعه البنك.',[['البنك',A],['رأس المال',A]]],
 ['بدأ نشاطه برأس مال '+n(A)+' ريال نقداً.',[['الصندوق',A],['رأس المال',A]]],
 ['اشترت المنشأة أثاثاً بمبلغ '+n(A)+' ريال نقداً.',[['الأثاث',A],['الصندوق',-A]]],
 ['اشترت سيارة بمبلغ '+n(A)+' ريال على الحساب.',[['السيارات',A],['الدائنون',A]]],
 ['سحبت '+n(A)+' ريال من البنك وأودعتها الصندوق.',[['الصندوق',A],['البنك',-A]]],
 ['سددت '+n(A)+' ريال لأحد الدائنين بشيك.',[['الدائنون',-A],['البنك',-A]]],
 ['قدمت خدمات بمبلغ '+n(A)+' ريال نقداً.',[['الصندوق',A],['إيراد الخدمات',A]]],
 ['قدمت خدمات بمبلغ '+n(A)+' ريال على الحساب.',[['المدينون',A],['إيراد الخدمات',A]]],
 ['دفعت رواتب '+n(A)+' ريال بشيك.',[['مصروف الرواتب',A],['البنك',-A]]],
 ['دفعت إيجار المكتب '+n(A)+' ريال نقداً.',[['مصروف الإيجار',A],['الصندوق',-A]]],
 ['حصّلت '+n(A)+' ريال من أحد العملاء نقداً.',[['الصندوق',A],['المدينون',-A]]],
 ['سحب المالك '+n(A)+' ريال نقداً لاستخدامه الشخصي.',[['المسحوبات',A],['الصندوق',-A]]],
 ['اشترت آلات بمبلغ '+n(A)+' ريال بشيك.',[['الآلات',A],['البنك',-A]]],
 ['حصلت على قرض بنكي '+n(A)+' ريال أودع الحساب الجاري.',[['البنك',A],['القروض',A]]],
 ['اشترت أجهزة بـ '+n(A)+' ريال، نصفها نقداً والباقي على الحساب.',[['الأجهزة',A],['الصندوق',-H],['الدائنون',H]]],
 ['قدمت خدمات بـ '+n(A)+' ريال، نصفها نقداً والباقي على الحساب.',[['الصندوق',H],['المدينون',H],['إيراد الخدمات',A]]]];
 if(opts.simple)L=L.filter(function(x){return x[1].length===2});var x=R.pick(L);return {q:x[0],fx:x[1]}}
function entryOf(fx){var dr=[],cr=[];fx.forEach(function(f){(sideOf(f[0],f[1])==='مدين'?dr:cr).push([f[0],Math.abs(f[1])])});return {dr:dr,cr:cr}}
/* جانب الحساب في المعادلة الموسعة: أيمن (أصول + مصروفات + مسحوبات) أو أيسر (خصوم + حقوق ملكية + إيرادات) */
function eqSide(acc){var t=TYPE[acc];return t==='أصل'||t==='مصروف'||t==='مسحوبات'?'L':'R'}
LX.acc={TX:TX,entryOf:entryOf,eqSide:eqSide,TYPE:TYPE,journal:journal,analysis:analysis,sideOf:sideOf,entryTxt:entryTxt,tacc:tacc,n:n};
})();
