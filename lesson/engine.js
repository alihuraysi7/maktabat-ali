/* محرك الدرس الموحّد — مكتبتي الدراسية
   درس واحد = وحدات مفاهيمية، وكل وحدة تمر بنفس المسار:
   الهدف ← تذكير ← المشكلة ← الفكرة ← المصطلحات ← البناء ← مثال محلول ← تدريب ← أخطاء ← خلاصة
   ثلاثة أوضاع من مصدر واحد: تعلّم / مراجعة / تدريب */
(function(){
var LX=window.LX={lessons:{},sims:{},figs:{},gens:{}};

/* ---------- أدوات كتابة الرياضيات (HTML ثابت، بلا LaTeX) ---------- */
LX.f=function(a,b){return '<span class="lxf"><span>'+a+'</span><span>'+b+'</span></span>'};
LX.sq=function(x){return '<span class="lxsq"><i>√</i><span>'+x+'</span></span>'};
LX.eq=function(x,cls){return '<div class="lxeb '+(cls||'')+'"><span class="lxe">'+x+'</span></div>'};
LX.m=function(x){return '<span class="lxe">'+x+'</span>'};
LX.box=function(x){return '<span class="lxbx">'+x+'</span>'};
LX.fmt=function(v,d){if(typeof v!=='number')return v;d=d==null?2:d;var r=Math.round(v*Math.pow(10,d))/Math.pow(10,d);
  var s=String(r);if(Math.abs(r)>=10000){var p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');s=p.join('.')}return s};
function AR(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
LX.AR=AR;

/* ---------- عشوائية قابلة للتكرار للمولّدات ---------- */
LX.rng=function(seed){var s=seed>>>0||1;function r(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
  return {r:r,int:function(a,b){return a+Math.floor(r()*(b-a+1))},pick:function(a){return a[Math.floor(r()*a.length)]},
    shuf:function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}}};

/* ---------- التخزين: الإتقان ودفتر الأخطاء ---------- */
function load(id){try{return JSON.parse(localStorage.getItem('lsn:'+id))||{}}catch(e){return {}}}
function store(id,s){try{localStorage.setItem('lsn:'+id,JSON.stringify(s))}catch(e){}}
var NEED=3; /* عدد الإجابات الصحيحة المستقلة لإتقان الوحدة */

var STAGE={discover:'اكتشف بنفسك',predict:'توقّع أولاً',withme:'حل معي',goal:'الهدف',pre:'تذكير بما تحتاجه',problem:'المشكلة',idea:'الفكرة بالكلام',terms:'المصطلحات والرموز',
  build:'بناء القانون',ex:'مثال محلول',try:'حاول بنفسك',errs:'أخطاء شائعة',sum:'الخلاصة'};

/* ---------- CSS ---------- */
var css=''
+'.lx{--lc:var(--c,var(--accent,#0f766e))}'
+'.lxmodes{display:flex;gap:6px;margin:0 0 12px;background:var(--surface,#fff);border:1px solid var(--line,#dbe1e9);border-radius:12px;padding:4px}'
+'.lxmodes button{flex:1;min-height:42px;border:0;border-radius:9px;background:transparent;color:var(--muted,#5a6678);font-weight:800;font-size:15px}'
+'.lxmodes button[aria-pressed="true"]{background:var(--lc);color:#fff}'
+'.lxunits{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}'
+'.lxunits button{flex:none;min-width:40px;height:40px;border-radius:12px;border:1.5px solid var(--line,#dbe1e9);background:var(--surface,#fff);font-weight:800;position:relative}'
+'.lxunits button.cur{border-color:var(--lc);background:var(--lc);color:#fff}'
+'.lxunits button.ok::after{content:"";position:absolute;top:-3px;left:-3px;width:11px;height:11px;border-radius:50%;background:var(--ok,#15803d);border:2px solid var(--surface,#fff)}'
+'.lxhead{background:var(--surface,#fff);border:1px solid var(--line,#dbe1e9);border-radius:18px;padding:14px 16px;margin-bottom:12px}'
+'.lxhead .k{color:var(--lc);font-weight:800;font-size:13.5px}.lxhead h2{font-size:clamp(21px,5.4vw,27px);margin:2px 0 6px}'
+'.lxpg{display:inline-block;font-size:12.5px;font-weight:700;color:var(--muted,#5a6678);background:var(--chip,#e9eef5);border-radius:99px;padding:1px 10px}'
+'.lxb{background:var(--surface,#fff);border:1px solid var(--line,#dbe1e9);border-radius:16px;padding:14px 15px;margin:0 0 12px;line-height:1.95;font-size:16.5px}'
+'.lxb>h3{font-size:18.5px;margin:2px 0 6px}'
+'.lxst{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px}'
+'.lxst b{font-size:13px;font-weight:800;color:#fff;background:var(--lc);border-radius:99px;padding:1px 11px}'
+'.lxadd{font-size:12px;font-weight:700;color:var(--warn,#b45309);background:var(--warn-soft,#fdf2e2);border-radius:99px;padding:1px 9px}'
+'.lxsrc{font-size:12px;font-weight:700;color:var(--muted,#5a6678);background:var(--chip,#e9eef5);border-radius:99px;padding:1px 9px}'
+'.lxb.goal{background:var(--accent-soft,#e2f2f0);border-color:transparent;font-weight:700}'
+'.lxb p{margin:6px 0}.lxb ul,.lxb ol{margin:6px 0;padding-inline-start:22px}.lxb li{margin:3px 0}'
+'.lxeb{direction:ltr;text-align:center;margin:10px 0;padding:10px 8px;background:var(--zebra,#f5f7fa);border-radius:12px;overflow-x:auto}'
+'.lxeb.key{background:var(--surface,#fff);border:2px solid var(--lc)}'
+'.lxe{direction:ltr;unicode-bidi:isolate;display:inline-block;vertical-align:middle;font-size:1.08em;font-variant-numeric:tabular-nums;white-space:nowrap;line-height:1.5}.lxe sup{font-size:.7em;line-height:0}.lxeb .lxe{white-space:normal;line-height:2.1}'
+'.lxe i{font-style:italic;font-family:"Times New Roman",serif;font-size:1.12em}'
+'.lxeb.lxar{direction:rtl;text-align:start}.lxeb.lxar .lxe{direction:rtl;white-space:normal;unicode-bidi:isolate;text-align:start}'+'.lxf{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .12em}'
+'.lxf>span{padding:0 .25em;line-height:1.35}.lxf>span:first-child{border-bottom:1.6px solid currentColor}'
+'.lxsq{display:inline-flex;align-items:stretch;vertical-align:middle}.lxsq>i{font-style:normal;font-family:inherit;font-size:1.35em;line-height:1;align-self:center;margin-left:-.05em}'
+'.lxsq>span{border-top:1.6px solid currentColor;padding:2px .25em 0;display:inline-flex;align-items:center}'
+'.lxbx{display:inline-block;white-space:nowrap;border:2px solid var(--lc);border-radius:8px;padding:1px 8px;font-weight:800}'
+'.lxsteps{list-style:none;margin:8px 0;padding:0;display:grid;gap:8px;counter-reset:s}'
+'.lxsteps li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:8px;align-items:start;counter-increment:s}'
+'.lxsteps li::before{content:counter(s);width:26px;height:26px;border-radius:50%;background:var(--lc);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13.5px;margin-top:6px}'
+'.lxsteps .lxwhy{display:block;color:var(--muted,#5a6678);font-size:15px;line-height:1.8;margin:0}'
+'.lxsteps .lxeb{margin:2px 0 4px}'
+'.lxq{border:2px solid var(--lc);border-radius:14px;padding:10px 13px;margin:6px 0 10px}'
+'.lxq>.t{display:inline-block;font-size:13px;font-weight:800;color:#fff;background:var(--lc);border-radius:99px;padding:1px 12px;margin-bottom:4px}'
+'.lxtag{display:block;width:fit-content;font-size:13.5px;font-weight:800;color:var(--lc);border:1.5px solid var(--lc);border-radius:99px;padding:0 12px;margin:12px 0 6px}'
+'.lxtbl{width:100%;border-collapse:collapse;font-size:15px;margin:6px 0}.lxtbl th,.lxtbl td{border-bottom:1px solid var(--line,#dbe1e9);padding:7px 6px;text-align:start;vertical-align:top}'
+'.lxtbl th{font-size:13px;color:var(--muted,#5a6678)}.lxtbl td.s{direction:ltr;text-align:center;font-weight:800;white-space:nowrap}'
+'.lxres{background:var(--ok-soft,#e4f4ea);border-radius:12px;padding:8px 12px;margin-top:8px}'
+'.lxwhen{display:grid;gap:8px;grid-template-columns:1fr 1fr}@media(max-width:520px){.lxwhen{grid-template-columns:1fr}}'
+'.lxwhen>div{border-radius:12px;padding:8px 12px}.lxwhen .y{background:var(--ok-soft,#e4f4ea)}.lxwhen .n{background:var(--bad-soft,#fbe9e9)}'
+'.lxnote{border-inline-start:4px solid var(--warn,#b45309);background:var(--warn-soft,#fdf2e2)}'
+'.lxnote.tip{border-color:var(--lc);background:var(--accent-soft,#e2f2f0)}'
+'.lxfig{background:var(--zebra,#f5f7fa);border-radius:14px;padding:8px 4px;margin:8px 0}.lxfig svg{display:block;width:100%;max-width:520px;margin:0 auto;height:auto;direction:ltr;font-family:var(--font);overflow:visible}'
+'.lxfig .cap{text-align:center;color:var(--muted,#5a6678);font-size:13.5px;margin:2px 8px 0}'
+'.lxsim{border:2px dashed var(--lc)}.lxsim .ask{font-weight:800;color:var(--lc)}'
+'.lxsim label{display:block;font-weight:700;font-size:14.5px;margin-top:8px}.lxsim input[type=range]{direction:ltr;width:100%;accent-color:var(--lc);height:30px}'
+'.lxvals{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px;margin:8px 0}'
+'.lxvals div{background:var(--zebra,#f5f7fa);border-radius:10px;padding:5px 8px;text-align:center;font-size:13px;color:var(--muted,#5a6678)}'
+'.lxvals b{display:block;font-size:18px;color:var(--ink,#1b2433);direction:ltr}'
+'.lxmsg{border-radius:10px;padding:7px 12px;margin-top:6px;background:var(--chip,#e9eef5);font-weight:700}.lxmsg.ok{background:var(--ok-soft,#e4f4ea);color:var(--ok,#15803d)}'
+'.lxopts{display:grid;gap:8px;margin:8px 0}.lxopts button{text-align:start;border:1.5px solid var(--line,#dbe1e9);background:var(--surface,#fff);border-radius:12px;padding:10px 13px;min-height:46px;font-size:16px}'
+'.lxopts button.y{border-color:var(--ok,#15803d);background:var(--ok-soft,#e4f4ea)}.lxopts button.n{border-color:var(--bad,#b91c1c);background:var(--bad-soft,#fbe9e9)}'
+'.lxopts button:disabled{cursor:default}'
+'.lxdiag{border-radius:12px;padding:9px 13px;margin:8px 0;background:var(--bad-soft,#fbe9e9)}.lxdiag.y{background:var(--ok-soft,#e4f4ea)}'
+'.lxrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.lxrow .btn{flex:1;justify-content:center}'
+'.lxhint{color:var(--muted,#5a6678);font-size:15px}'
+'.lxsol{margin-top:8px}.lxsol>summary{cursor:pointer;font-weight:800;color:var(--lc);padding:6px 0}'
+'.lxnav{position:sticky;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);display:flex;gap:8px;margin-top:14px;background:color-mix(in srgb,var(--bg,#f4f6f9) 88%,transparent);backdrop-filter:blur(6px);padding:6px 0;z-index:4}'
+'.lxnav .btn{flex:1;justify-content:center}.lxnav .btn:disabled{opacity:.4}'
+'.lxchips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.lxchips button{border:1.5px solid var(--line,#dbe1e9);background:var(--surface,#fff);border-radius:99px;padding:4px 12px;font-weight:700;font-size:14px}'
+'.lxchips button[aria-pressed="true"]{border-color:var(--lc);background:var(--lc);color:#fff}'
+'.lxbar{height:8px;border-radius:99px;background:var(--chip,#e9eef5);overflow:hidden;margin:4px 0}.lxbar i{display:block;height:100%;background:var(--ok,#15803d)}'
+'.lxmap td a{font-weight:700;white-space:nowrap}'
+'.lxcards{display:grid;gap:8px;margin:6px 0}.lxcard{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 12px;align-items:start;border:1px solid var(--line,#dbe1e9);border-radius:12px;padding:10px 12px;background:var(--zebra,#f5f7fa)}'+'.lxcard .sy{grid-row:span 3;min-width:48px;min-height:48px;border-radius:12px;background:var(--surface,#fff);border:2px solid var(--lc);display:grid;place-items:center;font-weight:800;direction:ltr;font-size:18px;padding:0 6px;font-family:"Times New Roman",serif;font-style:italic}'+'.lxcard .nm{font-weight:800}.lxcard .mn{font-size:15.5px;line-height:1.8}.lxcard .xm{font-size:14px;color:var(--muted,#5a6678)}'+'.lxgv{display:grid;gap:6px;margin:6px 0}.lxgv>div{display:flex;align-items:center;gap:10px;background:var(--zebra,#f5f7fa);border-radius:10px;padding:6px 10px}.lxgv .sy{flex:none;min-width:38px;text-align:center;font-weight:800;direction:ltr;font-family:"Times New Roman",serif;font-style:italic;font-size:17px;color:var(--lc)}.lxgv .mn{flex:1;font-size:15px}.lxgv .v{flex:0 1 auto;min-width:0;font-weight:800;unicode-bidi:plaintext;text-align:end;overflow-wrap:anywhere}.lxwhy .lxe,.lxcard .lxe,.lxq .lxe{white-space:normal}'+'.lxerr{border:1px solid var(--line,#dbe1e9);border-radius:12px;overflow:hidden;margin:0 0 8px}.lxerr>div{padding:7px 12px;font-size:15.5px}.lxerr .x{background:var(--bad-soft,#fbe9e9)}.lxerr .x b{color:var(--bad,#b91c1c)}.lxerr .w{color:var(--muted,#5a6678);font-size:14.5px}.lxerr .o{background:var(--ok-soft,#e4f4ea)}.lxerr .o b{color:var(--ok,#15803d)}'+'.lxview{display:flex;gap:4px;align-items:center}.lxview button{min-height:32px;padding:0 10px;border:1.5px solid var(--line,#dbe1e9);background:var(--surface,#fff);border-radius:10px;font-weight:700;font-size:14px;color:var(--muted,#5a6678)}.lxview button[aria-pressed="true"]{border-color:var(--lc);color:var(--lc);background:var(--accent-soft,#e2f2f0)}'+'.lxprog{display:flex;gap:4px;margin:0 0 10px}.lxprog i{flex:1;height:7px;border-radius:99px;background:var(--chip,#e9eef5);cursor:pointer}.lxprog i.d{background:color-mix(in srgb,var(--lc) 40%,var(--chip,#e9eef5))}.lxprog i.c{background:var(--lc)}'+'.lxslide{animation:lxIn .3s ease-out both}@keyframes lxIn{from{opacity:0;transform:translateX(-12px)}}@media(prefers-reduced-motion:reduce){.lxslide{animation:none}}'+'.lxnav .cnt{flex:none;align-self:center;color:var(--muted,#5a6678);font-weight:700;font-size:14px;min-width:56px;text-align:center}'+'.lxnum{display:flex;gap:8px;margin:8px 0}.lxnum input{flex:1;min-width:0;min-height:46px;border:1.5px solid var(--line,#dbe1e9);border-radius:12px;padding:6px 12px;font:inherit;font-size:17px;direction:ltr;text-align:center;background:var(--surface,#fff);color:var(--ink,#1b2433)}.lxnum .btn{flex:none}'+'.lxlink{background:none;border:0;color:var(--lc);font-weight:700;text-decoration:underline;padding:4px 0;font-size:14.5px}'+'.lxheadrow{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}.lxhead .dpdf{flex:none;padding:4px 10px;font-size:13px;min-height:32px;display:inline-flex;align-items:center}.lxhead{padding:10px 14px;margin-bottom:10px}.lxhead h2{font-size:clamp(19px,5vw,24px);margin:4px 0 8px}.lxhead .lxprog{margin:0}'+'.lxwm{list-style:none;margin:8px 0;padding:0;display:grid;gap:10px;counter-reset:w}.lxwm>li{border:1px solid var(--line,#dbe1e9);border-radius:12px;padding:8px 12px;counter-increment:w}.lxwm>li::before{content:"الخطوة " counter(w);display:inline-block;font-size:12.5px;font-weight:800;color:var(--lc)}.lxwq{margin:2px 0}'+'section.predict .lxpwhy{margin-top:8px}.lxsim .ask,.discover .ask{font-weight:800;color:var(--lc)}.discover input[type=range]{direction:ltr;width:100%;accent-color:var(--lc);height:30px}.discover label{display:block;font-weight:700;font-size:14.5px;margin-top:8px}.lxafter{margin-top:8px}'+'.lxmore{border:1.5px dashed var(--line,#dbe1e9);border-radius:14px;margin:0 0 12px;background:var(--surface,#fff)}.lxmore>summary{cursor:pointer;padding:10px 14px;font-weight:800;color:var(--lc);font-size:15px}.lxmore>.lxb{border:0;margin:0;padding-top:0}'+'.lxgoal{margin:0 0 8px;font-size:14.5px;color:var(--muted,#5a6678);line-height:1.8}'+'.lx .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:8px 14px;border-radius:12px;border:0;background:var(--lc);color:#fff;font:inherit;font-weight:800;font-size:15px;cursor:pointer;text-decoration:none}html .lx .btn.alt{background:color-mix(in srgb,var(--lc) 12%,var(--surface,#fff));color:var(--lc)}.lx .btn:disabled{opacity:.5}.lx button{font-family:inherit;color:inherit}'+'.lxraw{flex:1 1 100%;min-width:0;overflow-x:auto}.lx{min-width:0;max-width:100%}.lx button{white-space:normal}.lxwm,.lxopts,.lxcards,.lxgv{grid-template-columns:minmax(0,1fr)}'+'@media print{.lxmodes,.lxunits,.lxnav,.lxrow,.lxsim input{display:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- عرض الكتل ---------- */
function srcTxt(v){return /^[\d\s–\-،,]+$/.test(String(v))?'المحاضرة ص '+AR(v):AR(v)}
function badges(b){return (b.add?'<span class="lxadd">إضافة توضيحية</span>':'')+(b.src?'<span class="lxsrc">'+srcTxt(b.src)+'</span>':'')}
function stage(b,n){if(b.quick)return '<div class="lxst"><b>تحقق سريع</b>'+badges(b)+'</div>';var s=b.k==='ex'?(b.part===1?'شاهدني أحل: السؤال':b.part===2?'شاهدني أحل: الحل':'شاهدني أحل'):b.k==='try'?(b.prove?'أثبت فهمك':b.guided?'حل بنفسك (مع تلميح)':'حل بنفسك'):STAGE[b.k];return s?'<div class="lxst"><b>'+s+'</b>'+badges(b)+'</div>':(badges(b)?'<div class="lxst">'+badges(b)+'</div>':'')}
/* الأزواج المرتبة مثل (0 , 4) تنقلب إلى (4 , 0) داخل النص العربي؛ نعزلها باتجاه يسار-يمين في كل الصفحة */
(function(){var RX=/[(\[]\s*[−-]?\d[\d.]*\s*[,،]\s*[−-]?\d[\d.]*\s*[)\]]/g;
 function fix(root){if(!root||root.nodeType!==1&&root.nodeType!==3)return;var w=document.createTreeWalker(root.nodeType===3?root.parentNode:root,NodeFilter.SHOW_TEXT,null),ns=[],n;
  while((n=w.nextNode())){if(RX.test(n.nodeValue)&&!(n.parentNode.closest&&n.parentNode.closest('.lxtup,script,style,textarea')))ns.push(n);RX.lastIndex=0}
  ns.forEach(function(t){var v=t.nodeValue,f=document.createDocumentFragment(),i=0,m;RX.lastIndex=0;while((m=RX.exec(v))){f.appendChild(document.createTextNode(v.slice(i,m.index)));var sp=document.createElement('span');sp.className='lxtup';sp.dir='ltr';sp.style.unicodeBidi='isolate';sp.textContent=m[0];f.appendChild(sp);i=m.index+m[0].length}
   f.appendChild(document.createTextNode(v.slice(i)));t.parentNode.replaceChild(f,t)})}
 LX.bidiFix=fix;
 function go(){fix(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){mu.addedNodes.forEach(function(x){fix(x)});if(mu.type==='characterData')fix(mu.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
 if(typeof document!=='undefined'&&typeof MutationObserver!=='undefined'){if(document.body)go();else document.addEventListener('DOMContentLoaded',go)}})();
function hasAr(x){return /[\u0621-\u064A]/.test(String(x).replace(/<[^>]+>/g,''))}
function steps(arr){return '<ol class="lxsteps">'+arr.map(function(s){return '<li><div>'+(s[0]?(/^<(div|table)/.test(s[0])?'<div class="lxraw">'+s[0]+'</div>':hasAr(s[0])?'<div class="lxeb lxar"><span class="lxe" dir="rtl">'+s[0]+'</span></div>':LX.eq(s[0])):'')+(s[1]?'<span class="lxwhy">'+s[1]+'</span>':'')+'</div></li>'}).join('')+'</ol>'}
LX.steps=steps;
function table(head,rows,cls){return '<table class="lxtbl '+(cls||'')+'"><thead><tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr></thead><tbody>'
  +rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td'+(i===0&&cls==='sym'?' class="s"':'')+'>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>'}
LX.table=table;
function cards(rows){return '<div class="lxcards">'+rows.map(function(r){return '<div class="lxcard"><span class="sy">'+r[0]+'</span><span class="nm">'+r[1]+'</span>'+(r[2]?'<span class="mn">'+r[2]+'</span>':'')+(r[3]?'<span class="xm">مثال: '+r[3]+'</span>':'')+'</div>'}).join('')+'</div>'}
function givens(rows){return '<div class="lxgv">'+rows.map(function(r){return '<div><span class="sy">'+r[0]+'</span><span class="mn">'+r[1]+'</span><span class="v">'+r[2]+'</span></div>'}).join('')+'</div>'}
function errCards(rows){return rows.map(function(r){return '<div class="lxerr"><div class="x"><b>✗ الخطأ:</b> '+r[0]+'</div>'+(r[1]?'<div class="w">لماذا يحدث: '+r[1]+'</div>':'')+'<div class="o"><b>✓ الصواب:</b> '+r[2]+'</div></div>'}).join('')}
LX.cards=cards;LX.errCards=errCards;

function exQ(b){
  var h='<h3>'+b.title+'</h3>'
   +'<div class="lxq"><span class="t">نص السؤال</span><div>'+b.q+'</div></div>';
  if(b.given)h+='<span class="lxtag">١) المعطيات بالرموز</span>'+givens(b.given);
  if(b.ask)h+='<span class="lxtag">٢) المطلوب</span><ol>'+b.ask.map(function(a){return '<li>'+a+'</li>'}).join('')+'</ol>';
  if(b.plan)h+='<span class="lxtag">٣) الطريقة ولماذا</span><p>'+b.plan+'</p>';
  return h}
function exS(b,recap){
  var h='<h3>'+b.title+': الحل</h3>'+(recap?'<details class="lxsol"><summary>نص السؤال</summary><div class="lxq"><div>'+b.q+'</div></div></details>':'');
  (b.parts||[{steps:b.steps,ans:b.ans}]).forEach(function(p,i){
    h+='<span class="lxtag">'+(p.h||'٤) الحل خطوة بخطوة')+'</span>'+steps(p.steps||[]);
    if(p.ans)h+='<div class="lxres">'+p.ans+'</div>'});
  if(b.meaning)h+='<span class="lxtag">معنى النتيجة</span><p>'+b.meaning+'</p>';
  if(b.check)h+='<span class="lxtag">تحقّق سريع</span><p>'+b.check+'</p>';
  return h}

function block(b,ctx){if(b.more&&!(ctx&&ctx.open))return '<details class="lxmore"><summary>للتعمق: '+(b.h||b.title||STAGE[b.k]||'تفاصيل إضافية')+'</summary>'+block(b,{open:1})+'</details>';
  var cls='lxb '+b.k+(b.k==='note'?' lxnote '+(b.tip?'tip':''):'')+(b.k==='sim'||b.k==='discover'?' lxsim':'');
  var h='<section class="'+cls+'">'+stage(b);
  switch(b.k){
    case 'goal':h+=b.t;break;
    case 'pre':h+='<p>'+b.q+'</p><div class="lxopts" data-pre>'+b.o.map(function(o,i){return '<button data-i="'+i+'">'+o+'</button>'}).join('')+'</div><div class="lxpre" hidden>'+b.help+'</div>';break;
    case 'terms':h+=(b.h?'<h3>'+b.h+'</h3>':'')+(b.html||'')+cards(b.rows);break;
    case 'build':h+=(b.h?'<h3>'+b.h+'</h3>':'')+(b.html||'')+steps(b.steps)+(b.after||'');break;
    case 'when':h+='<h3>'+(b.h||'متى نستخدمه؟')+'</h3><div class="lxwhen"><div class="y"><b>نستخدمه عندما</b><br>'+b.use+'</div><div class="n"><b>لا يصلح عندما</b><br>'+b.not+'</div></div>';break;
    case 'ex':h+=(b.part===1?exQ(b):b.part===2?exS(b,true):exQ(b)+exS(b,false));break;
    case 'errs':h+=errCards(b.rows);break;
    case 'sum':h+='<ul>'+b.items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';break;
    case 'fig':h+=(b.h?'<h3>'+b.h+'</h3>':'')+'<div class="lxfig">'+LX.figs[b.id](b.a||{})+(b.cap?'<div class="cap">'+b.cap+'</div>':'')+'</div>'+(b.html||'');break;
    case 'simx':h+='<h3>'+b.h+'</h3><p class="ask">'+b.ask+'</p><div data-sim="'+b.id+'"></div>';break;
    case 'try':h+=(b.intro?'<p class="lxhint">'+b.intro+'</p>':'')+'<div data-try="'+b.gen+'" data-guided="'+(b.guided?1:0)+'" data-prove="'+(b.prove?1:0)+'"></div>';break;
    case 'predict':h+=(b.h?'<h3>'+b.h+'</h3>':'')+'<p>'+b.q+'</p>'+(b.o?'<div class="lxopts" data-pred="'+b.a+'">'+b.o.map(function(o,i){return '<button data-i="'+i+'">'+o+'</button>'}).join('')+'</div>':'<div class="lxnum" data-predn="'+b.v+'"><input inputmode="decimal" placeholder="توقّعك" aria-label="توقّعك"><button class="btn">تحقّق</button></div>')+'<div class="lxpwhy" hidden>'+b.why+'</div><button class="lxlink" data-skip>لا أعرف، اعرض الجواب</button>';break;
    case 'discover':h+='<h3>'+b.h+'</h3><p class="ask">'+b.ask+'</p><div data-sim="'+b.id+'"></div><div class="lxafter" hidden>'+(b.after||'')+'</div><button class="lxlink" data-reveal>اعرض النتيجة دون تجربة</button>';break;
    case 'withme':h+='<div data-withme="'+b.gen+'"></div>';break;
    default:h+=(b.h?'<h3>'+b.h+'</h3>':'')+(b.html||'')+(b.fig?'<div class="lxfig">'+LX.figs[b.fig.id](b.fig.a||{})+(b.fig.cap?'<div class="cap">'+b.fig.cap+'</div>':'')+'</div>':'')+(b.after||'');
  }
  return h+'</section>'}

/* ---------- سؤال تدريبي (مولّد) ---------- */
function valOf(t){var m=String(t).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?parseFloat(m[0]):NaN}
function numIn(v){v=String(v||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[٫،]/g,'.').replace(/[−–]/g,'-').replace(/[^\d.\-]/g,'');return v===''?NaN:parseFloat(v)}
function near(a,b){return isFinite(a)&&isFinite(b)&&Math.abs(a-b)<=(Math.abs(b)<1?Math.max(0.011*Math.abs(b),0.006):Math.max(0.011*Math.abs(b),0.051))}
function question(el,L,gid,opt){
  opt=opt||{};var G=LX.gens[gid];var seed=(Date.now()^(Math.random()*1e9))>>>0;
  function draw(){
    var R=LX.rng(seed);var Q=G.make(R);var ops=R.shuf(Q.o);var calc=!!G.calc,done=false,peek=false;
    var h='<div class="lxq"><span class="t">'+(opt.guided?'تمرين بتلميح':opt.prove?'سؤال فهم':'سؤال جديد')+'</span><div>'+Q.q+'</div></div>'
      +(opt.guided&&Q.hint?'<details class="lxsol"><summary>تلميح</summary><p class="lxhint">'+Q.hint+'</p></details>':'')
      +(calc?'<div class="lxnum"><input inputmode="decimal" placeholder="اكتب الناتج" aria-label="الناتج"><button class="btn" data-chk>تحقّق</button></div><button class="lxlink" data-mc>أو اختر من الخيارات</button>':'')
      +'<div class="lxopts"'+(calc?' hidden':'')+'>'+ops.map(function(o,i){return '<button data-i="'+i+'">'+o.t+'</button>'}).join('')+'</div><div class="lxfb"></div>'
      +'<div class="lxrow"><button class="btn alt" data-new>سؤال بأرقام جديدة</button><button class="btn alt" data-show>اعرض الحل كاملاً</button></div>';
    el.innerHTML=h;
    var fb=el.querySelector('.lxfb');
    function sol(){return '<details class="lxsol" open><summary>الحل كاملاً</summary>'+steps(Q.steps)+'<div class="lxres">'+Q.ans+'</div></details>'}
    function result(o){if(done)return;done=true;
      el.querySelectorAll('.lxopts button,.lxnum input,.lxnum button').forEach(function(x){x.disabled=true});
      el.querySelectorAll('.lxopts button').forEach(function(x,i){if(ops[i].ok)x.classList.add('y');if(o&&ops[i]===o&&!o.ok)x.classList.add('n')});
      var ok=o&&o.ok;
      var s=load(L.id);s.m=s.m||{};s.e=s.e||{};var u=G.unit;s.m[u]=s.m[u]||{ok:0,n:0};s.m[u].n++;
      var indep=!opt.guided&&!peek;if(ok){if(indep)s.m[u].ok++;fb.innerHTML='<div class="lxdiag y"><b>إجابة صحيحة.</b> '+(peek?'لكنك اطّلعت على الحل قبل الإجابة، فلا تُحسب في الإتقان. جرّب سؤالاً بأرقام جديدة.':opt.guided?'جرّب الآن سؤالاً مستقلاً.':(s.m[u].ok>=NEED?'أتقنت هذه الوحدة.':'تقدّمك في الوحدة: '+AR(Math.min(s.m[u].ok,NEED))+' من '+AR(NEED)+'.'))+'</div>'+sol()}
      else{var E=o&&o.e&&L.errors[o.e];if(E)s.e[o.e]=(s.e[o.e]||0)+1;
        fb.innerHTML='<div class="lxdiag"><b>ليست صحيحة.</b> '+(E?'<b>'+E.t+'.</b> '+E.why+(E.unit!=null?' <a href="#" data-go="'+E.unit+'">راجع الوحدة '+AR(E.unit+1)+'</a>':''):'قارن خطواتك بالحل.')+'</div>'+sol()}
      store(L.id,s);if(opt.onDone)opt.onDone();
      var a=fb.querySelector('[data-go]');if(a)a.onclick=function(e){e.preventDefault();ctxGo(+a.dataset.go)}}
    el.querySelectorAll('.lxopts button').forEach(function(btn){btn.onclick=function(){result(ops[+btn.dataset.i])}});
    if(calc){var inp=el.querySelector('.lxnum input');
      function chk(){var v=numIn(inp.value);if(!isFinite(v)){inp.focus();return}
        var hit=ops.filter(function(o){return o.ok&&near(v,valOf(o.t))})[0]||ops.filter(function(o){return !o.ok&&near(v,valOf(o.t))})[0]||{ok:false};
        result(hit);if(!hit.ok)fb.insertAdjacentHTML('afterbegin','<p class="lxhint">كتبت '+v+'، والصحيح '+ops.filter(function(o){return o.ok})[0].t+'.</p>')}
      el.querySelector('[data-chk]').onclick=chk;inp.onkeydown=function(e){if(e.key==='Enter')chk()};
      el.querySelector('[data-mc]').onclick=function(){el.querySelector('.lxopts').hidden=false;this.remove()}}
    el.querySelector('[data-new]').onclick=function(){seed=(seed*7+13)>>>0;draw()};
    el.querySelector('[data-show]').onclick=function(){if(!done){peek=true;fb.innerHTML='<p class="lxhint">عُرض الحل قبل الإجابة، فهذا السؤال لن يُحسب في الإتقان.</p>'+sol()}else if(!fb.querySelector('.lxsol'))fb.insertAdjacentHTML('beforeend',sol())};
  }
  draw()}
LX.question=question;
var ctxGo=function(){};

/* ---------- تفعيل الكتل التفاعلية ---------- */
function wire(root,L){
  root.querySelectorAll('[data-pre]').forEach(function(box){var sec=box.closest('section');var b=null;
    box.querySelectorAll('button').forEach(function(btn){btn.onclick=function(){var a=+box.dataset.a;
      box.querySelectorAll('button').forEach(function(x){x.disabled=true});var ok=+btn.dataset.i===a;
      btn.classList.add(ok?'y':'n');if(!ok)box.querySelectorAll('button')[a].classList.add('y');
      var hp=sec.querySelector('.lxpre');hp.hidden=false;hp.innerHTML=(ok?'<div class="lxdiag y"><b>ممتاز.</b> للتذكير:</div>':'<div class="lxdiag"><b>لا بأس، هذا هو الشرح:</b></div>')+hp.innerHTML}})});
  root.querySelectorAll('[data-sim]').forEach(function(el){var sec=el.closest('section');
    function done(){var a=sec.querySelector('.lxafter');if(a)a.hidden=false;var r=sec.querySelector('[data-reveal]');if(r)r.remove()}
    LX.sims[el.dataset.sim](el,done);var r=sec.querySelector('[data-reveal]');if(r)r.onclick=done});
  root.querySelectorAll('section.predict').forEach(function(sec){var why=sec.querySelector('.lxpwhy'),sk=sec.querySelector('[data-skip]');
    function show(ok,msg){why.hidden=false;why.insertAdjacentHTML('afterbegin',ok==null?'':'<div class="lxdiag'+(ok?' y':'')+'"><b>'+(ok?'توقّع صحيح.':'ليس تماماً.')+'</b> '+(msg||'')+'</div>');if(sk)sk.remove();
      sec.querySelectorAll('button,input').forEach(function(x){if(!x.classList.contains('lxlink'))x.disabled=true})}
    var mc=sec.querySelector('[data-pred]');if(mc)mc.querySelectorAll('button').forEach(function(b){b.onclick=function(){var a=+mc.dataset.pred,ok=+b.dataset.i===a;b.classList.add(ok?'y':'n');mc.querySelectorAll('button')[a].classList.add('y');show(ok)}});
    var nb=sec.querySelector('[data-predn]');if(nb){var inp=nb.querySelector('input');nb.querySelector('button').onclick=function(){var v=numIn(inp.value);if(!isFinite(v))return;var c=+nb.dataset.predn;show(near(v,c),'توقّعت '+v+'، والجواب '+c+'.')};inp.onkeydown=function(e){if(e.key==='Enter')nb.querySelector('button').click()}}
    if(sk)sk.onclick=function(){show(null)}});
  root.querySelectorAll('[data-withme]').forEach(function(el){withMe(el,L,el.dataset.withme)});
  root.querySelectorAll('[data-try]').forEach(function(el){question(el,L,el.dataset.try,{guided:el.dataset.guided==='1',prove:el.dataset.prove==='1'})})}
/* حل معي: السؤال مقسّم لخطوات، كل خطوة تكتب ناتجها وتتحقق منه */
function withMe(el,L,gid){var G=LX.gens[gid];var seed=(Date.now()^(Math.random()*1e9))>>>0;
  function draw(){var Q=G.make(LX.rng(seed));var P=Q.parts&&Q.parts.length?Q.parts:(Q.o&&Q.o.length?[{q:'اختر الإجابة الصحيحة',o:Q.o.map(function(x){return x.t}),a:Q.o.findIndex(function(x){return x.ok}),how:(Q.steps||[]).map(function(s){return s[0]?s[0]+(s[1]?' — '+s[1]:''):s[1]}).join(' ← '),show:''}]:[]);
    el.innerHTML='<div class="lxq"><span class="t">نحله معاً</span><div>'+Q.q+'</div></div><p class="lxhint">أكمل كل خطوة واكتب ناتجها. إن تعثرت في خطوة اضغط «اعرض الخطوة».</p>'
      +'<ol class="lxwm">'+P.map(function(p,i){return '<li><div class="lxwq">'+p.q+'</div>'+(p.o?'<div class="lxopts lxwo">'+p.o.map(function(o,j){return '<button data-wo="'+i+'" data-j="'+j+'">'+o+'</button>'}).join('')+'</div>':'<div class="lxnum"><input inputmode="decimal" placeholder="الناتج" aria-label="ناتج الخطوة"><button class="btn" data-c="'+i+'">تحقّق</button></div>')+'<button class="lxlink" data-r="'+i+'">اعرض الخطوة</button><div class="lxwr" hidden></div></li>'}).join('')+'</ol>'
      +'<div class="lxwdone" hidden><div class="lxres">'+Q.ans+'</div></div><div class="lxrow"><button class="btn alt" data-new>مسألة بأرقام جديدة</button></div>';
    var lis=el.querySelectorAll('.lxwm>li'),okc=0;
    function fin(i,ok,typed){var li=lis[i],r=li.querySelector('.lxwr'),p=P[i];r.hidden=false;
      r.innerHTML='<div class="lxdiag'+(ok?' y':'')+'"><b>'+(ok?'صحيح.':(typed==null?'الخطوة:':'ليس تماماً.'))+'</b> '+(typed!=null&&!ok?(p.o?'اخترت «'+typed+'». ':'كتبت '+typed+'. '):'')+p.how+(p.show!=null&&p.show!==''?' = <b dir="ltr">'+p.show+'</b>':'')+'</div>';
      li.querySelectorAll('input,button').forEach(function(x){x.disabled=true});var rb=li.querySelector('[data-r]');if(rb)rb.remove();
      okc++;if(okc===P.length)el.querySelector('.lxwdone').hidden=false}
    el.querySelectorAll('[data-c]').forEach(function(b){var i=+b.dataset.c,inp=lis[i].querySelector('input');
      b.onclick=function(){var v=numIn(inp.value);if(!isFinite(v))return;fin(i,near(v,P[i].v),v)};inp.onkeydown=function(e){if(e.key==='Enter')b.click()}});
    el.querySelectorAll('[data-wo]').forEach(function(b){b.onclick=function(){var i=+b.dataset.wo,j=+b.dataset.j,ok=j===P[i].a;b.classList.add(ok?'y':'n');lis[i].querySelectorAll('[data-wo]')[P[i].a].classList.add('y');fin(i,ok,ok?null:P[i].o[j])}});
    el.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){fin(+b.dataset.r,false,null)}});
    el.querySelector('[data-new]').onclick=function(){seed=(seed*7+13)>>>0;draw()}}
  draw()}

/* ---------- المستويات: المسار الأساسي، للتعمق، بنك التمارين ---------- */
function isPr(b){return b.k==='try'||b.k==='withme'}
LX.core=function(U){var first=true;return U.blocks.filter(function(b){if(!isPr(b))return true;if(first){first=false;return true}return false}).map(function(b){return isPr(b)?Object.assign({},b,{quick:1,guided:0,prove:0}):b})};
LX.bank=function(U){return U.blocks.filter(isPr)};
/* ---------- نسخة الطباعة (PDF) ---------- */
LX.renderPrint=function(id,meta,part){
  var L=LX.lessons[id];meta=meta||{};part=part||'core';var letters='أبجدهـو',sols=[],more=[],h='',tn=0;
  var pg=function(i){return meta.pages&&meta.pages[i]?AR(meta.pages[i]):''};
  var label={core:'الشرح الأساسي',review:'المراجعة السريعة',bank:'بنك التمارين'}[part];
  function ex(b,i,tag){var G=LX.gens[b.gen];tn++;var R=LX.rng(1000+tn*7919);var Q=G.make(R);
    if(b.k==='withme'){h+='<section class="lxb try">'+stage(b)+'<div class="lxq"><b>تمرين '+AR(tn)+':</b> '+Q.q+'</div><ol class="pwm">'+(Q.parts||[]).map(function(p){return '<li>'+p.q+(p.o?' ('+p.o.join(' / ')+')':' = ................')+'</li>'}).join('')+'</ol></section>';
      sols.push('<div class="psol"><b>تمرين '+AR(tn)+'</b> <small>(الوحدة '+AR(i+1)+')</small><ol class="pwm">'+(Q.parts||[]).map(function(p){return '<li>'+p.q+': '+p.how+(p.show!=null&&p.show!==''?' = <b dir="ltr">'+p.show+'</b>':'')+'</li>'}).join('')+'</ol></div>');return}
    var ops=R.shuf(Q.o),ai=ops.indexOf(ops.filter(function(o){return o.ok})[0]);
    h+='<section class="lxb try">'+stage(b)+'<div class="lxq"><b>تمرين '+AR(tn)+':</b> '+Q.q+'</div><div class="popts">'+ops.map(function(o,j){return '<div><span class="ol">'+letters[j]+'</span>'+o.t+'</div>'}).join('')+'</div></section>';
    sols.push('<div class="psol"><b>تمرين '+AR(tn)+'</b> <small>(الوحدة '+AR(i+1)+')</small>: <b>'+letters[ai]+') '+ops[ai].t+'</b>'+(tag==='short'?'':steps(Q.steps))+'</div>')}
  var nEx=0;L.units.forEach(function(u){u.blocks.forEach(function(b){if(b.k==='ex')nEx++})});
  var sub={core:AR(L.units.length)+' وحدات · '+AR(nEx)+' أمثلة محلولة · تحقق سريع لكل وحدة',review:'خلاصة كل وحدة · خريطة القوانين · الأخطاء الشائعة',bank:'تمارين متدرجة لكل وحدة مع الحلول'}[part];
  h+='<section class="pcover"><div class="pc1">'+(meta.course||'')+'</div><div class="pc2">'+(meta.lec||'')+'</div><div class="pc3">'+(meta.title||'')+'</div><div class="pc6">'+label+'</div><div class="pc4">'+sub+'</div><div class="pc5">إعداد ومراجعة: علي حريصي</div></section>';
  if(part==='core'){
    h+='<section class="ptoc"><h2>المحتويات</h2><div class="ptoch"><span>الوحدة</span><em>صفحات ملف الدكتور</em><b>صفحة</b></div><ol>'+L.units.map(function(u,i){return '<li><a href="#pu'+i+'"><span>'+AR(i+1)+'. '+u.title+'</span><em>'+AR(u.src||'')+'</em><b>'+pg(i)+'</b></a></li>'}).join('')
      +'<li class="tq"><a href="#pmore"><span>ملحق: للتعمق</span><em></em><b>'+pg(L.units.length)+'</b></a></li><li class="tq"><a href="#psol"><span>إجابات التحقق السريع</span><em></em><b>'+pg(L.units.length+1)+'</b></a></li></ol>'
      +'<p class="pnote">«المحاضرة ص» = من ملف الدكتور بأرقام صفحاته، و«إضافة توضيحية» = شرح إضافي ليس في الملف. المراجعة السريعة وبنك التمارين في ملفين منفصلين.</p></section>';
    L.units.forEach(function(u,i){
      h+='<section class="punit" id="pu'+i+'"><div class="phead"><span class="pmark">QQU'+i+'QQ</span><span class="k">الوحدة '+AR(i+1)+' من '+AR(L.units.length)+(u.src?' · '+srcTxt(u.src):'')+'</span><h2>'+u.title+'</h2>'+(u.blocks[0].k==='goal'?'<p class="lxgoal">'+u.blocks[0].t+'</p>':'')+'</div>';
      LX.core(u).forEach(function(b){
        if(b.k==='goal'||b.k==='sim')return;
        if(b.more){more.push('<div class="pmorei"><div class="k">من الوحدة '+AR(i+1)+'</div>'+block(b,{open:1})+'</div>');h+='<p class="pref">للتعمق: '+(b.h||'تفاصيل إضافية')+' ← الملحق آخر الملف.</p>';return}
        if(isPr(b))return ex(b,i,'short');
        if(b.k==='discover'){h+='<section class="lxb">'+stage(b)+'<h3>'+b.h+'</h3><p>'+b.ask+'</p>'+(b.after||'')+'</section>';return}
        if(b.k==='predict'){h+='<section class="lxb">'+stage(b)+'<p>'+b.q+'</p><p class="pblank">توقّعك: ............ ثم اقرأ:</p>'+b.why+'</section>';return}
        if(b.k==='pre'){h+='<section class="lxb pre">'+stage(b)+'<p>'+b.q+' <b>('+b.o[b.a]+')</b></p>'+b.help+'</section>';return}
        if(b.k==='ex'){h+='<section class="lxb ex">'+stage(b)+exQ(b)+exS(b,false).replace(/^<h3>[^<]*<\/h3>/,'')+'</section>';return}
        h+=block(b,{open:1})});
      h+='</section>'});
    h+='<section class="punit pbreak" id="pmore"><div class="phead"><span class="pmark">QQU'+L.units.length+'QQ</span><h2>ملحق: للتعمق</h2><p class="lxgoal">تفاصيل مفيدة لكنها ليست ضرورية لفهم المسار الأساسي.</p></div>'+more.join('')+'</section>';
    h+='<section class="punit" id="psol"><div class="phead"><span class="pmark">QQU'+(L.units.length+1)+'QQ</span><h2>إجابات التحقق السريع</h2></div>'+sols.join('')+'</section>';
  }else if(part==='review'){
    h+='<section class="punit">'+(L.big?'<section class="lxb goal">'+L.big+'</section>':'')+'<div class="phead"><h2>خريطة القوانين</h2></div>'+L.map.map(function(r){return '<div class="pmap"><span>'+r[0]+' <small>(الوحدة '+AR(r[2]+1)+')</small></span>'+LX.m(r[1])+'</div>'}).join('')
      +(L.choose?'<div class="phead"><h2>كيف تختار الطريقة في الاختبار؟</h2></div>'+L.choose:'')+'</section>';
    h+='<section class="punit"><div class="phead"><h2>خلاصة كل وحدة</h2></div>'+L.units.map(function(u,i){var sm=u.blocks.filter(function(b){return b.k==='sum'})[0];return '<div class="psum"><b>'+AR(i+1)+'. '+u.title+'</b>'+(sm?'<ul>'+sm.items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'')+'</div>'}).join('')+'</section>';
    h+='<section class="punit"><div class="phead"><h2>الأخطاء الشائعة</h2></div>'+errCards(Object.keys(L.errors).map(function(k){var E=L.errors[k];return [E.t,'',E.fix]}))+'</section>';
  }else{
    L.units.forEach(function(u,i){var B=LX.bank(u);if(!B.length)return;
      h+='<section class="punit"><div class="phead"><span class="k">الوحدة '+AR(i+1)+'</span><h2>'+u.title+'</h2></div>';B.forEach(function(b){ex(b,i,'full')});h+='</section>'});
    h+='<section class="punit pbreak" id="psol"><div class="phead"><h2>الحلول</h2></div>'+sols.join('')+'</section>';
  }
  return h};

/* ---------- الأوضاع ---------- */
LX.render=function(id,root){
  var L=LX.lessons[id];if(!L){root.innerHTML='';return}
  var S=load(id);var mode=S.mode||'learn',cur=S.u||0;
  root.classList.add('lx');
  function mastered(i){var m=(load(id).m||{})[i];return m&&m.ok>=NEED}
  function shell(){
    root.innerHTML='<div class="lxmodes" role="group" aria-label="وضع الدرس">'
      +[['learn','تعلّم'],['review','مراجعة'],['practice','تدريب']].map(function(m){return '<button data-m="'+m[0]+'" aria-pressed="'+(mode===m[0])+'">'+m[1]+'</button>'}).join('')
      +'</div><div class="lxbody"></div>';
    root.querySelectorAll('.lxmodes button').forEach(function(b){b.onclick=function(){mode=b.dataset.m;var s=load(id);s.mode=mode;store(id,s);shell()}});
    var body=root.querySelector('.lxbody');
    ({learn:learn,review:review,practice:practice})[mode](body)}
  ctxGo=function(u){mode='learn';cur=u;var s=load(id);s.mode=mode;s.u=u;s.s=0;store(id,s);shell();window.scrollTo(0,root.offsetTop-70)};

  function slidesOf(U){var out=[];LX.core(U).forEach(function(b){
      if(b.k==='goal')return;
      if(b.k==='ex'){out.push([Object.assign({},b,{part:1})],[Object.assign({},b,{part:2})]);return}
      var prev=out[out.length-1];
      if(prev&&(b.more||(b.k==='sum'&&prev[0].k==='errs')||b.k==='fig'&&!b.h)){prev.push(b);return}
      out.push([b])});return out}
  function slideHtml(arr){return arr.map(function(b){return block(b)}).join('')}
  function learn(body){
    var U=L.units[cur],SL=slidesOf(U),S0=load(id),view=S0.view||'one',si=Math.min(S0.s||0,SL.length-1);if(si<0)si=SL.length-1;
    var h='<div class="lxunits" role="tablist">'+L.units.map(function(u,i){return '<button title="'+esc(u.title)+'" class="'+(i===cur?'cur ':'')+(mastered(i)?'ok':'')+'" data-u="'+i+'">'+AR(i+1)+'</button>'}).join('')+'</div>'
      +'<div class="lxhead"><div class="lxheadrow"><span class="k">الوحدة '+AR(cur+1)+' من '+AR(L.units.length)+(U.src?' · '+srcTxt(U.src):'')+'</span>'
      +'<span class="lxview" role="group" aria-label="طريقة العرض"><button data-v="one" aria-pressed="'+(view==='one')+'">شرائح</button><button data-v="all" aria-pressed="'+(view==='all')+'">عمودي</button>'+(L.pdf?'<a class="dpdf" href="'+L.pdf+'" data-name="'+esc(L.pdfName||L.id)+'">PDF</a>':'')+'</span></div><h2>'+U.title+'</h2>'
      +(U.blocks[0]&&U.blocks[0].k==='goal'?'<p class="lxgoal">'+U.blocks[0].t+'</p>':'')+(view==='one'?'<div class="lxprog">'+SL.map(function(b,i){return '<i data-s="'+i+'" class="'+(i<si?'d':i===si?'c':'')+'"></i>'}).join('')+'</div>':'')+'</div>';
    var last=cur===L.units.length-1;
    if(view==='one'){
      h+='<div class="lxslide">'+slideHtml(SL[si])+'</div>'
        +'<div class="lxnav"><button class="btn alt" data-p '+(cur===0&&si===0?'disabled':'')+'>→ '+(si===0?'الوحدة السابقة':'السابق')+'</button><span class="cnt">'+AR(si+1)+' / '+AR(SL.length)+'</span><button class="btn" data-n '+(last&&si===SL.length-1?'disabled':'')+'>'+(si===SL.length-1?'الوحدة التالية':'التالي')+' ←</button></div>';
    }else{
      h+=SL.map(slideHtml).join('')
        +'<div class="lxnav"><button class="btn alt" data-p '+(cur===0?'disabled':'')+'>→ الوحدة السابقة</button><button class="btn" data-n '+(last?'disabled':'')+'>الوحدة التالية ←</button></div>';
    }
    body.innerHTML=h;
    body.querySelectorAll('.lxunits button').forEach(function(b){b.onclick=function(){go(+b.dataset.u,0)}});
    body.querySelectorAll('.lxview button').forEach(function(b){b.onclick=function(){var s=load(id);s.view=b.dataset.v;store(id,s);learn(body)}});
    body.querySelectorAll('.lxprog i').forEach(function(x){x.onclick=function(){slide(+x.dataset.s)}});
    if(view==='one'){
      body.querySelector('[data-p]').onclick=function(){if(si>0)slide(si-1);else go(cur-1,-1)};
      body.querySelector('[data-n]').onclick=function(){if(si<SL.length-1)slide(si+1);else go(cur+1,0)};
    }else{body.querySelector('[data-p]').onclick=function(){go(cur-1,0)};body.querySelector('[data-n]').onclick=function(){go(cur+1,0)}}
    body.querySelectorAll('[data-pre]').forEach(function(x){var pre=U.blocks.filter(function(b){return b.k==='pre'})[0];if(pre)x.dataset.a=pre.a});
    wire(body,L);
    var c=body.querySelector('.lxunits .cur');if(c&&c.scrollIntoView)c.scrollIntoView({inline:'center',block:'nearest'});
    function slide(i){var s=load(id);s.s=i;store(id,s);learn(body);var hd=body.querySelector('.lxhead');window.scrollTo(0,Math.max(0,hd.getBoundingClientRect().top+window.scrollY-70))}}
  function go(u,s0){if(u<0||u>=L.units.length)return;cur=u;var s=load(id);s.u=cur;s.s=s0;store(id,s);shell();window.scrollTo(0,root.offsetTop-70)}

  function review(body){
    var s=load(id);var errs=Object.keys(s.e||{}).filter(function(k){return L.errors[k]}).sort(function(a,b){return s.e[b]-s.e[a]});
    var h='';
    if(L.pdfReview)h+='<p style="text-align:left;margin:0 0 8px"><a class="dpdf" style="display:inline-block;padding:4px 12px;font-size:13px" href="'+L.pdfReview+'" data-name="'+esc((L.pdfName||L.id)+' - مراجعة سريعة')+'">PDF المراجعة</a></p>';
    if(L.big)h+='<section class="lxb goal"><div class="lxst"><b>فكرة المحاضرة في سطرين</b></div>'+L.big+'</section>';
    if(errs.length)h+='<section class="lxb lxnote"><h3>أخطاؤك المتكررة في التدريب</h3><ul>'+errs.slice(0,5).map(function(k){var E=L.errors[k];return '<li><b>'+E.t+'</b> ('+AR(s.e[k])+' مرة) — '+E.fix+(E.unit!=null?' <a href="#" data-go="'+E.unit+'">الوحدة '+AR(E.unit+1)+'</a>':'')+'</li>'}).join('')+'</ul></section>';
    if(L.map)h+='<section class="lxb"><h3>خريطة القوانين: إذا سُئلت عن… استخدم…</h3>'+L.map.map(function(r){return '<div class="lxerr"><div><b>'+r[0]+'</b> <a href="#" data-go="'+r[2]+'" class="lxsrc">الوحدة '+AR(r[2]+1)+'</a></div><div class="o" style="text-align:center">'+(hasAr(r[1])?'<span dir="rtl">'+r[1]+'</span>':LX.m(r[1]))+'</div></div>'}).join('')+'</section>';
    if(L.choose)h+='<section class="lxb"><h3>كيف تختار الطريقة في الاختبار؟</h3>'+L.choose+'</section>';
    h+='<section class="lxb"><h3>خلاصة كل وحدة</h3>'+L.units.map(function(u,i){var sm=u.blocks.filter(function(b){return b.k==='sum'})[0];
      return '<p><a href="#" data-go="'+i+'"><b>'+AR(i+1)+'. '+u.title+'</b></a>'+(mastered(i)?' <span class="lxsrc" style="color:var(--ok)">أتقنتها</span>':'')+'</p>'+(sm?'<ul>'+sm.items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'')}).join('')+'</section>';
    h+='<section class="lxb"><h3>كل الأخطاء الشائعة</h3>'+errCards(Object.keys(L.errors).map(function(k){var E=L.errors[k];return [E.t,'',E.fix]}))+'</section>';
    body.innerHTML=h;
    body.querySelectorAll('[data-go]').forEach(function(a){a.onclick=function(e){e.preventDefault();ctxGo(+a.dataset.go)}})}

  function practice(body){
    var s=load(id);var sel=s.ps==null?-1:s.ps;
    var units=L.units.map(function(u,i){return i}).filter(function(i){return LX.bank(L.units[i]).length});
    function prog(){var s=load(id),m=s.m||{},done=0;units.forEach(function(i){if(m[i]&&m[i].ok>=NEED)done++});return done}
    var d=prog();
    var h='<section class="lxb"><div class="lxheadrow"><h3>بنك التمارين</h3>'+(L.pdfBank?'<a class="dpdf" style="flex:none;padding:4px 10px;font-size:13px" href="'+L.pdfBank+'" data-name="'+esc((L.pdfName||L.id)+' - بنك التمارين')+'">PDF</a>':'')+'</div><p class="lxhint">التدرج لكل وحدة: حل معي ← حل بنفسك مع تلميح ← أثبت فهمك. الوحدة تُحسب متقنة بعد '+AR(NEED)+' إجابات صحيحة مستقلة.</p>'
      +'<div class="lxbar"><i style="width:'+(units.length?100*d/units.length:0)+'%"></i></div><p>أتقنت '+AR(d)+' من '+AR(units.length)+' وحدات</p></section>'
      +'<div class="lxchips">'+[-1].concat(units).map(function(i){var m=(s.m||{})[i];return '<button data-s="'+i+'" aria-pressed="'+(sel===i)+'">'+(i<0?'أسئلة عشوائية':AR(i+1)+(m?' ('+AR(Math.min(m.ok,NEED))+'/'+AR(NEED)+')':''))+'</button>'}).join('')+'</div>';
    if(sel<0)h+='<section class="lxb"><div class="lxst"><b>سؤال من أي وحدة</b></div><div class="lxpq"></div></section>';
    else{var U=L.units[sel],exs=U.blocks.filter(function(b){return b.k==='ex'});
      h+='<div class="lxhead"><span class="k">الوحدة '+AR(sel+1)+'</span><h2>'+U.title+'</h2>'+(exs.length?'<p class="lxhint">شاهدني أحل: الأمثلة المحلولة في <a href="#" data-go="'+sel+'">مسار التعلم</a>.</p>':'')+'</div>'
        +LX.bank(U).map(function(b){return block(b)}).join('')}
    body.innerHTML=h;
    body.querySelectorAll('.lxchips button').forEach(function(b){b.onclick=function(){var s=load(id);s.ps=+b.dataset.s;store(id,s);practice(body)}});
    body.querySelectorAll('[data-go]').forEach(function(a){a.onclick=function(e){e.preventDefault();ctxGo(+a.dataset.go)}});
    if(sel>=0){wire(body,L);return}
    var pool=Object.keys(LX.gens).filter(function(g){return LX.gens[g].lesson===id});
    var el=body.querySelector('.lxpq');
    (function next(){var g=pool[Math.floor(Math.random()*pool.length)];question(el,L,g,{onDone:function(){}});
      var nb=el.querySelector('[data-new]');nb.textContent='السؤال التالي';nb.onclick=next})()}
  shell()};
})();
