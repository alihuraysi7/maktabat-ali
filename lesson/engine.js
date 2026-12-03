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

var STAGE={goal:'الهدف',pre:'تذكير بما تحتاجه',problem:'المشكلة',idea:'الفكرة بالكلام',terms:'المصطلحات والرموز',
  build:'بناء القانون',ex:'مثال محلول',try:'حاول بنفسك',errs:'أخطاء شائعة',sum:'الخلاصة'};

/* ---------- CSS ---------- */
var css=''
+'.lx{--lc:var(--c,var(--accent))}'
+'.lxmodes{display:flex;gap:6px;margin:0 0 12px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:4px;position:sticky;top:calc(env(safe-area-inset-top,0px) + 58px);z-index:5}'
+'.lxmodes button{flex:1;min-height:42px;border:0;border-radius:9px;background:transparent;color:var(--muted);font-weight:800;font-size:15px}'
+'.lxmodes button[aria-pressed="true"]{background:var(--lc);color:#fff}'
+'.lxunits{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}'
+'.lxunits button{flex:none;min-width:40px;height:40px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);font-weight:800;position:relative}'
+'.lxunits button.cur{border-color:var(--lc);background:var(--lc);color:#fff}'
+'.lxunits button.ok::after{content:"";position:absolute;top:-3px;left:-3px;width:11px;height:11px;border-radius:50%;background:var(--ok);border:2px solid var(--surface)}'
+'.lxhead{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin-bottom:12px}'
+'.lxhead .k{color:var(--lc);font-weight:800;font-size:13.5px}.lxhead h2{font-size:clamp(21px,5.4vw,27px);margin:2px 0 6px}'
+'.lxpg{display:inline-block;font-size:12.5px;font-weight:700;color:var(--muted);background:var(--chip);border-radius:99px;padding:1px 10px}'
+'.lxb{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px 15px;margin:0 0 12px;line-height:1.95;font-size:16.5px}'
+'.lxb>h3{font-size:18.5px;margin:2px 0 6px}'
+'.lxst{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px}'
+'.lxst b{font-size:13px;font-weight:800;color:#fff;background:var(--lc);border-radius:99px;padding:1px 11px}'
+'.lxadd{font-size:12px;font-weight:700;color:var(--warn);background:var(--warn-soft);border-radius:99px;padding:1px 9px}'
+'.lxsrc{font-size:12px;font-weight:700;color:var(--muted);background:var(--chip);border-radius:99px;padding:1px 9px}'
+'.lxb.goal{background:var(--accent-soft);border-color:transparent;font-weight:700}'
+'.lxb p{margin:6px 0}.lxb ul,.lxb ol{margin:6px 0;padding-inline-start:22px}.lxb li{margin:3px 0}'
+'.lxeb{direction:ltr;text-align:center;margin:10px 0;padding:10px 8px;background:var(--zebra);border-radius:12px;overflow-x:auto}'
+'.lxeb.key{background:var(--surface);border:2px solid var(--lc)}'
+'.lxe{direction:ltr;unicode-bidi:isolate;display:inline-block;vertical-align:middle;font-size:1.08em;font-variant-numeric:tabular-nums;white-space:nowrap;line-height:1.5}.lxe sup{font-size:.7em;line-height:0}.lxeb .lxe{white-space:normal;line-height:2.1}'
+'.lxe i{font-style:italic;font-family:"Times New Roman",serif;font-size:1.12em}'
+'.lxf{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .12em}'
+'.lxf>span{padding:0 .25em;line-height:1.35}.lxf>span:first-child{border-bottom:1.6px solid currentColor}'
+'.lxsq{display:inline-flex;align-items:stretch;vertical-align:middle}.lxsq>i{font-style:normal;font-family:inherit;font-size:1.35em;line-height:1;align-self:center;margin-left:-.05em}'
+'.lxsq>span{border-top:1.6px solid currentColor;padding:2px .25em 0;display:inline-flex;align-items:center}'
+'.lxbx{border:2px solid var(--lc);border-radius:8px;padding:1px 8px;font-weight:800}'
+'.lxsteps{list-style:none;margin:8px 0;padding:0;display:grid;gap:8px;counter-reset:s}'
+'.lxsteps li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:8px;align-items:start;counter-increment:s}'
+'.lxsteps li::before{content:counter(s);width:26px;height:26px;border-radius:50%;background:var(--lc);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13.5px;margin-top:6px}'
+'.lxsteps .lxwhy{display:block;color:var(--muted);font-size:15px;line-height:1.8;margin:0}'
+'.lxsteps .lxeb{margin:2px 0 4px}'
+'.lxq{border:2px solid var(--lc);border-radius:14px;padding:10px 13px;margin:6px 0 10px}'
+'.lxq>.t{display:inline-block;font-size:13px;font-weight:800;color:#fff;background:var(--lc);border-radius:99px;padding:1px 12px;margin-bottom:4px}'
+'.lxtag{display:block;width:fit-content;font-size:13.5px;font-weight:800;color:var(--lc);border:1.5px solid var(--lc);border-radius:99px;padding:0 12px;margin:12px 0 6px}'
+'.lxtbl{width:100%;border-collapse:collapse;font-size:15px;margin:6px 0}.lxtbl th,.lxtbl td{border-bottom:1px solid var(--line);padding:7px 6px;text-align:start;vertical-align:top}'
+'.lxtbl th{font-size:13px;color:var(--muted)}.lxtbl td.s{direction:ltr;text-align:center;font-weight:800;white-space:nowrap}'
+'.lxres{background:var(--ok-soft);border-radius:12px;padding:8px 12px;margin-top:8px}'
+'.lxwhen{display:grid;gap:8px;grid-template-columns:1fr 1fr}@media(max-width:520px){.lxwhen{grid-template-columns:1fr}}'
+'.lxwhen>div{border-radius:12px;padding:8px 12px}.lxwhen .y{background:var(--ok-soft)}.lxwhen .n{background:var(--bad-soft)}'
+'.lxnote{border-inline-start:4px solid var(--warn);background:var(--warn-soft)}'
+'.lxnote.tip{border-color:var(--lc);background:var(--accent-soft)}'
+'.lxfig{background:var(--zebra);border-radius:14px;padding:8px 4px;margin:8px 0}.lxfig svg{display:block;width:100%;max-width:520px;margin:0 auto;height:auto;direction:ltr;font-family:var(--font);overflow:visible}'
+'.lxfig .cap{text-align:center;color:var(--muted);font-size:13.5px;margin:2px 8px 0}'
+'.lxsim{border:2px dashed var(--lc)}.lxsim .ask{font-weight:800;color:var(--lc)}'
+'.lxsim label{display:block;font-weight:700;font-size:14.5px;margin-top:8px}.lxsim input[type=range]{direction:ltr;width:100%;accent-color:var(--lc);height:30px}'
+'.lxvals{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px;margin:8px 0}'
+'.lxvals div{background:var(--zebra);border-radius:10px;padding:5px 8px;text-align:center;font-size:13px;color:var(--muted)}'
+'.lxvals b{display:block;font-size:18px;color:var(--ink);direction:ltr}'
+'.lxmsg{border-radius:10px;padding:7px 12px;margin-top:6px;background:var(--chip);font-weight:700}.lxmsg.ok{background:var(--ok-soft);color:var(--ok)}'
+'.lxopts{display:grid;gap:8px;margin:8px 0}.lxopts button{text-align:start;border:1.5px solid var(--line);background:var(--surface);border-radius:12px;padding:10px 13px;min-height:46px;font-size:16px}'
+'.lxopts button.y{border-color:var(--ok);background:var(--ok-soft)}.lxopts button.n{border-color:var(--bad);background:var(--bad-soft)}'
+'.lxopts button:disabled{cursor:default}'
+'.lxdiag{border-radius:12px;padding:9px 13px;margin:8px 0;background:var(--bad-soft)}.lxdiag.y{background:var(--ok-soft)}'
+'.lxrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.lxrow .btn{flex:1;justify-content:center}'
+'.lxhint{color:var(--muted);font-size:15px}'
+'.lxsol{margin-top:8px}.lxsol>summary{cursor:pointer;font-weight:800;color:var(--lc);padding:6px 0}'
+'.lxnav{position:sticky;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);display:flex;gap:8px;margin-top:14px;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(6px);padding:6px 0;z-index:4}'
+'.lxnav .btn{flex:1;justify-content:center}.lxnav .btn:disabled{opacity:.4}'
+'.lxchips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.lxchips button{border:1.5px solid var(--line);background:var(--surface);border-radius:99px;padding:4px 12px;font-weight:700;font-size:14px}'
+'.lxchips button[aria-pressed="true"]{border-color:var(--lc);background:var(--lc);color:#fff}'
+'.lxbar{height:8px;border-radius:99px;background:var(--chip);overflow:hidden;margin:4px 0}.lxbar i{display:block;height:100%;background:var(--ok)}'
+'.lxmap td a{font-weight:700;white-space:nowrap}'
+'@media print{.lxmodes,.lxunits,.lxnav,.lxrow,.lxsim input{display:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- عرض الكتل ---------- */
function badges(b){return (b.add?'<span class="lxadd">إضافة توضيحية</span>':'')+(b.src?'<span class="lxsrc">المحاضرة ص '+AR(b.src)+'</span>':'')}
function stage(b,n){var s=STAGE[b.k];return s?'<div class="lxst"><b>'+s+'</b>'+badges(b)+'</div>':(badges(b)?'<div class="lxst">'+badges(b)+'</div>':'')}
function steps(arr){return '<ol class="lxsteps">'+arr.map(function(s){return '<li><div>'+(s[0]?LX.eq(s[0]):'')+(s[1]?'<span class="lxwhy">'+s[1]+'</span>':'')+'</div></li>'}).join('')+'</ol>'}
LX.steps=steps;
function table(head,rows,cls){return '<table class="lxtbl '+(cls||'')+'"><thead><tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr></thead><tbody>'
  +rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td'+(i===0&&cls==='sym'?' class="s"':'')+'>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>'}
LX.table=table;

function renderEx(b){
  var h='<h3>'+b.title+'</h3>'
   +'<div class="lxq"><span class="t">نص السؤال</span><div>'+b.q+'</div></div>';
  if(b.given)h+='<span class="lxtag">١) المعطيات بالرموز</span>'+table(['الرمز','المعنى','القيمة'],b.given,'sym');
  if(b.ask)h+='<span class="lxtag">٢) المطلوب</span><ol>'+b.ask.map(function(a){return '<li>'+a+'</li>'}).join('')+'</ol>';
  if(b.plan)h+='<span class="lxtag">٣) الطريقة ولماذا</span><p>'+b.plan+'</p>';
  (b.parts||[{steps:b.steps,ans:b.ans}]).forEach(function(p,i){
    h+='<span class="lxtag">'+(p.h||'٤) الحل خطوة بخطوة')+'</span>'+steps(p.steps||[]);
    if(p.ans)h+='<div class="lxres">'+p.ans+'</div>'});
  if(b.meaning)h+='<span class="lxtag">معنى النتيجة</span><p>'+b.meaning+'</p>';
  if(b.check)h+='<span class="lxtag">تحقّق سريع</span><p>'+b.check+'</p>';
  return h}

function block(b,ctx){
  var cls='lxb '+b.k+(b.k==='note'?' lxnote '+(b.tip?'tip':''):'')+(b.k==='sim'?' lxsim':'');
  var h='<section class="'+cls+'">'+stage(b);
  switch(b.k){
    case 'goal':h+=b.t;break;
    case 'pre':h+='<p>'+b.q+'</p><div class="lxopts" data-pre>'+b.o.map(function(o,i){return '<button data-i="'+i+'">'+o+'</button>'}).join('')+'</div><div class="lxpre" hidden>'+b.help+'</div>';break;
    case 'terms':h+=(b.h?'<h3>'+b.h+'</h3>':'')+(b.html||'')+table(['الرمز','الاسم','المعنى','مثال'],b.rows,'sym');break;
    case 'build':h+=(b.h?'<h3>'+b.h+'</h3>':'')+(b.html||'')+steps(b.steps)+(b.after||'');break;
    case 'when':h+='<h3>'+(b.h||'متى نستخدمه؟')+'</h3><div class="lxwhen"><div class="y"><b>نستخدمه عندما</b><br>'+b.use+'</div><div class="n"><b>لا يصلح عندما</b><br>'+b.not+'</div></div>';break;
    case 'ex':h+=renderEx(b);break;
    case 'errs':h+=table(['الخطأ','لماذا يحدث','الصواب'],b.rows);break;
    case 'sum':h+='<ul>'+b.items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';break;
    case 'fig':h+=(b.h?'<h3>'+b.h+'</h3>':'')+'<div class="lxfig">'+LX.figs[b.id](b.a||{})+(b.cap?'<div class="cap">'+b.cap+'</div>':'')+'</div>'+(b.html||'');break;
    case 'sim':h+='<h3>'+b.h+'</h3><p class="ask">'+b.ask+'</p><div data-sim="'+b.id+'"></div>';break;
    case 'try':h+='<div data-try="'+b.gen+'" data-guided="'+(b.guided?1:0)+'"></div>';break;
    default:h+=(b.h?'<h3>'+b.h+'</h3>':'')+(b.html||'')+(b.fig?'<div class="lxfig">'+LX.figs[b.fig.id](b.fig.a||{})+(b.fig.cap?'<div class="cap">'+b.fig.cap+'</div>':'')+'</div>':'')+(b.after||'');
  }
  return h+'</section>'}

/* ---------- سؤال تدريبي (مولّد) ---------- */
function question(el,L,gid,opt){
  opt=opt||{};var G=LX.gens[gid];var seed=(Date.now()^(Math.random()*1e9))>>>0;
  function draw(){
    var R=LX.rng(seed);var Q=G.make(R);var ops=R.shuf(Q.o);
    var h='<div class="lxq"><span class="t">'+(opt.guided?'تمرين موجَّه':'سؤال جديد')+'</span><div>'+Q.q+'</div></div>'
      +(opt.guided&&Q.hint?'<details class="lxsol"><summary>تلميح</summary><p class="lxhint">'+Q.hint+'</p></details>':'')
      +'<div class="lxopts">'+ops.map(function(o,i){return '<button data-i="'+i+'">'+o.t+'</button>'}).join('')+'</div><div class="lxfb"></div>'
      +'<div class="lxrow"><button class="btn alt" data-new>سؤال بأرقام جديدة</button><button class="btn alt" data-show>اعرض الحل كاملاً</button></div>';
    el.innerHTML=h;
    var fb=el.querySelector('.lxfb');
    function sol(){return '<details class="lxsol" open><summary>الحل كاملاً</summary>'+steps(Q.steps)+'<div class="lxres">'+Q.ans+'</div></details>'}
    el.querySelectorAll('.lxopts button').forEach(function(btn){btn.onclick=function(){
      var o=ops[+btn.dataset.i];el.querySelectorAll('.lxopts button').forEach(function(x,i){x.disabled=true;if(ops[i].ok)x.classList.add('y')});
      if(!o.ok)btn.classList.add('n');
      var s=load(L.id);s.m=s.m||{};s.e=s.e||{};var u=G.unit;s.m[u]=s.m[u]||{ok:0,n:0};s.m[u].n++;
      if(o.ok){if(!opt.guided)s.m[u].ok++;fb.innerHTML='<div class="lxdiag y"><b>إجابة صحيحة.</b> '+(opt.guided?'جرّب الآن سؤالاً مستقلاً.':(s.m[u].ok>=NEED?'أتقنت هذه الوحدة.':'تقدّمك في الوحدة: '+AR(Math.min(s.m[u].ok,NEED))+' من '+AR(NEED)+'.'))+'</div>'+sol()}
      else{var E=o.e&&L.errors[o.e];if(o.e)s.e[o.e]=(s.e[o.e]||0)+1;
        fb.innerHTML='<div class="lxdiag"><b>ليست صحيحة.</b> '+(E?E.why+(E.unit!=null?' <a href="#" data-go="'+E.unit+'">راجع الوحدة '+AR(E.unit+1)+'</a>':''):'راجع الخطوات في الحل.')+'</div>'+sol()}
      store(L.id,s);if(opt.onDone)opt.onDone();
      var a=fb.querySelector('[data-go]');if(a)a.onclick=function(e){e.preventDefault();ctxGo(+a.dataset.go)}}});
    el.querySelector('[data-new]').onclick=function(){seed=(seed*7+13)>>>0;draw()};
    el.querySelector('[data-show]').onclick=function(){if(!fb.innerHTML)fb.innerHTML=sol()};
  }
  draw()}
var ctxGo=function(){};

/* ---------- تفعيل الكتل التفاعلية ---------- */
function wire(root,L){
  root.querySelectorAll('[data-pre]').forEach(function(box){var sec=box.closest('section');var b=null;
    box.querySelectorAll('button').forEach(function(btn){btn.onclick=function(){var a=+box.dataset.a;
      box.querySelectorAll('button').forEach(function(x){x.disabled=true});var ok=+btn.dataset.i===a;
      btn.classList.add(ok?'y':'n');if(!ok)box.querySelectorAll('button')[a].classList.add('y');
      var hp=sec.querySelector('.lxpre');hp.hidden=false;hp.innerHTML=(ok?'<div class="lxdiag y"><b>ممتاز.</b> للتذكير:</div>':'<div class="lxdiag"><b>لا بأس، هذا هو الشرح:</b></div>')+hp.innerHTML}})});
  root.querySelectorAll('[data-sim]').forEach(function(el){LX.sims[el.dataset.sim](el,L)});
  root.querySelectorAll('[data-try]').forEach(function(el){question(el,L,el.dataset.try,{guided:el.dataset.guided==='1'})})}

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
  ctxGo=function(u){mode='learn';cur=u;var s=load(id);s.mode=mode;s.u=u;store(id,s);shell();window.scrollTo(0,root.offsetTop-70)};

  function learn(body){
    var U=L.units[cur];
    body.innerHTML='<div class="lxunits" role="tablist">'+L.units.map(function(u,i){return '<button title="'+esc(u.title)+'" class="'+(i===cur?'cur ':'')+(mastered(i)?'ok':'')+'" data-u="'+i+'">'+AR(i+1)+'</button>'}).join('')+'</div>'
      +'<div class="lxhead"><span class="k">الوحدة '+AR(cur+1)+' من '+AR(L.units.length)+'</span><h2>'+U.title+'</h2>'+(U.src?'<span class="lxpg">المحاضرة: ص '+AR(U.src)+'</span>':'')+'</div>'
      +U.blocks.map(function(b){return block(b)}).join('')
      +'<div class="lxnav"><button class="btn alt" data-p '+(cur===0?'disabled':'')+'>→ الوحدة السابقة</button><button class="btn" data-n '+(cur===L.units.length-1?'disabled':'')+'>الوحدة التالية ←</button></div>';
    body.querySelectorAll('.lxunits button').forEach(function(b){b.onclick=function(){go(+b.dataset.u)}});
    body.querySelector('[data-p]').onclick=function(){go(cur-1)};body.querySelector('[data-n]').onclick=function(){go(cur+1)};
    body.querySelectorAll('[data-pre]').forEach(function(x,i){var pre=U.blocks.filter(function(b){return b.k==='pre'})[i];x.dataset.a=pre.a});
    wire(body,L);
    var c=body.querySelector('.lxunits .cur');if(c&&c.scrollIntoView)c.scrollIntoView({inline:'center',block:'nearest'})}
  function go(u){cur=Math.max(0,Math.min(L.units.length-1,u));var s=load(id);s.u=cur;store(id,s);shell();window.scrollTo(0,root.offsetTop-70)}

  function review(body){
    var s=load(id);var errs=Object.keys(s.e||{}).filter(function(k){return L.errors[k]}).sort(function(a,b){return s.e[b]-s.e[a]});
    var h='';
    if(L.big)h+='<section class="lxb goal"><div class="lxst"><b>فكرة المحاضرة في سطرين</b></div>'+L.big+'</section>';
    if(errs.length)h+='<section class="lxb lxnote"><h3>أخطاؤك المتكررة في التدريب</h3><ul>'+errs.slice(0,5).map(function(k){var E=L.errors[k];return '<li><b>'+E.t+'</b> ('+AR(s.e[k])+' مرة) — '+E.fix+(E.unit!=null?' <a href="#" data-go="'+E.unit+'">الوحدة '+AR(E.unit+1)+'</a>':'')+'</li>'}).join('')+'</ul></section>';
    if(L.map)h+='<section class="lxb"><h3>خريطة القوانين: إذا سُئلت عن… استخدم…</h3>'+table(['المطلوب في السؤال','القانون','الوحدة'],L.map.map(function(r){return [r[0],LX.m(r[1]),'<a href="#" data-go="'+r[2]+'">'+AR(r[2]+1)+'</a>']}),'lxmap')+'</section>';
    if(L.choose)h+='<section class="lxb"><h3>كيف تختار الطريقة في الاختبار؟</h3>'+L.choose+'</section>';
    h+='<section class="lxb"><h3>خلاصة كل وحدة</h3>'+L.units.map(function(u,i){var sm=u.blocks.filter(function(b){return b.k==='sum'})[0];
      return '<p><a href="#" data-go="'+i+'"><b>'+AR(i+1)+'. '+u.title+'</b></a>'+(mastered(i)?' <span class="lxsrc" style="color:var(--ok)">أتقنتها</span>':'')+'</p>'+(sm?'<ul>'+sm.items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'')}).join('')+'</section>';
    h+='<section class="lxb"><h3>كل الأخطاء الشائعة</h3>'+table(['الخطأ','الصواب'],Object.keys(L.errors).map(function(k){var E=L.errors[k];return [E.t,E.fix]}))+'</section>';
    body.innerHTML=h;
    body.querySelectorAll('[data-go]').forEach(function(a){a.onclick=function(e){e.preventDefault();ctxGo(+a.dataset.go)}})}

  function practice(body){
    var s=load(id);var sel=s.ps==null?-1:s.ps;
    var units=L.units.map(function(u,i){return i}).filter(function(i){return Object.keys(LX.gens).some(function(g){return LX.gens[g].lesson===id&&LX.gens[g].unit===i})});
    function prog(){var s=load(id),m=s.m||{},done=0;units.forEach(function(i){if(m[i]&&m[i].ok>=NEED)done++});return done}
    var d=prog();
    body.innerHTML='<section class="lxb"><h3>الإتقان</h3><p class="lxhint">الوحدة تُحسب متقنة بعد '+AR(NEED)+' إجابات صحيحة على أسئلة مستقلة بأرقام جديدة. مشاهدة الشرح وحدها لا تُحسب.</p>'
      +'<div class="lxbar"><i style="width:'+(units.length?100*d/units.length:0)+'%"></i></div><p>'+AR(d)+' من '+AR(units.length)+' وحدات</p></section>'
      +'<div class="lxchips">'+[-1].concat(units).map(function(i){var m=(s.m||{})[i];return '<button data-s="'+i+'" aria-pressed="'+(sel===i)+'">'+(i<0?'كل الوحدات':AR(i+1)+(m?' ('+AR(Math.min(m.ok,NEED))+'/'+AR(NEED)+')':''))+'</button>'}).join('')+'</div>'
      +'<section class="lxb"><div class="lxst"><b>'+(sel<0?'سؤال من أي وحدة':'الوحدة '+AR(sel+1)+': '+L.units[sel].title)+'</b></div><div class="lxpq"></div></section>';
    body.querySelectorAll('.lxchips button').forEach(function(b){b.onclick=function(){var s=load(id);s.ps=+b.dataset.s;store(id,s);practice(body)}});
    var pool=Object.keys(LX.gens).filter(function(g){var G=LX.gens[g];return G.lesson===id&&(sel<0||G.unit===sel)});
    var el=body.querySelector('.lxpq');
    (function next(){var g=pool[Math.floor(Math.random()*pool.length)];question(el,L,g,{onDone:function(){}});
      var nb=el.querySelector('[data-new]');nb.textContent='السؤال التالي';nb.onclick=next})()}
  shell()};
})();
