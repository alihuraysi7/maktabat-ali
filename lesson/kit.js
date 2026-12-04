/* أدوات مشتركة لملفات الدروس: الخيارات، خطوات «حل معي»، أسئلة الفهم الثابتة، الإشارات، والجداول */
(function(){
var LX=window.LX,fm=LX.fmt;
var K=LX.kit={};
K.opt=function(t,e){return {t:t,e:e,ok:!e}};
K.pt=function(q,v,how,dd){return {q:q,v:Math.round(v*1e4)/1e4,how:how,show:fm(v,dd==null?2:dd)}};
K.distinct=function(o){var s={};return o.filter(function(x){var k=String(x.t);if(s[k])return false;s[k]=1;return true})};
/* سؤال فهم من قائمة: [السؤال، [الصحيح، خطأ…]، رمز الخطأ، التعليل] */
K.pick=function(R,S){var x=R.pick(S);return {q:x[0],o:[K.opt(x[1][0])].concat(x[1].slice(1).map(function(t){return K.opt(t,x[2]||'x')})),steps:[['',x[3]]],ans:x[1][0]}};
K.sg=function(v){return v<0?' − '+Math.abs(v):' + '+v};
K.num=function(v){return Number(v).toLocaleString('en-US')};
/* أربعة خيارات مميزة: الصحيح أولاً ثم المشتتات بترتيبها */
/* مصفوفة أو محدد (det=1) للعرض: الخلايا صفاً صفاً */
K.mat=function(A,det){var br='2px solid currentColor';return '<span style="display:inline-block;vertical-align:middle;direction:ltr;margin:0 .2em;padding:0 3px;border-left:'+br+';border-right:'+br+';'+(det?'':'border-radius:6px;')+'"><table style="border-collapse:collapse;font-size:.95em">'
  +A.map(function(r){return '<tr>'+r.map(function(c){return '<td style="padding:0 .35em;text-align:center">'+(typeof c==='number'?String(c).replace('-','−'):c)+'</td>'}).join('')+'</tr>'}).join('')+'</table></span>'};
/* سؤال من بنك أسئلة المقرر: [السؤال، الخيارات، رقم الصحيح، التعليل، المصدر] */
K.bank=function(R,B){var x=R.pick(B);var o=x[1].map(function(t,i){return K.opt(t,i===x[2]?null:'x')});return {q:(x[4]?'<span class="lxsrc">'+x[4]+'</span> ':'')+x[0],o:o,steps:[['',x[3]||'']],ans:x[1][x[2]]}};
/* تصنيف: items = [[الوصف، الإجابة، تعليل اختياري]], all = كل الفئات */
K.cls=function(R,items,all,err,tpl){var x=R.pick(items);return {q:tpl.replace('%',x[0]),o:[K.opt(x[1])].concat(R.shuf(all.filter(function(t){return t!==x[1]})).slice(0,3).map(function(t){return K.opt(t,err)})),steps:[['',x[2]||('«'+x[0]+'» ← '+x[1]+'.')]],ans:x[1]}};
K.four=function(right,wrongs){var o=[K.opt(right)];wrongs.forEach(function(w){o.push(K.opt(w[0],w[1]||'x'))});return K.distinct(o).slice(0,4)};
})();
