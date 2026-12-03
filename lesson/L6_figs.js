/* رسومات ومحاكيات محاضرة المخزون — تُرسم بالأرقام فتبقى صحيحة مهما تغيّرت المعطيات */
(function(){
var LX=window.LX,fm=LX.fmt;
var C='var(--lc)',INK='var(--ink)',MU='var(--muted)',LN='var(--line)',OR='#c2410c',GR='#0f766e',PU='#7c3aed';
function svg(w,h,s,label){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+(label||'')+'">'+s+'</svg>'}
function ln(x1,y1,x2,y2,st,w,da){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:'+(st||INK)+';stroke-width:'+(w||1.6)+(da?';stroke-dasharray:'+da:'')+'"/>'}
function tx(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||'middle')+'" style="fill:'+(o.c||INK)+';font-size:'+(o.s||12)+'px;font-weight:'+(o.w||600)+'">'+s+'</text>'}
function pl(pts,st,w,fill){return '<polyline points="'+pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ')+'" style="fill:'+(fill||'none')+';stroke:'+st+';stroke-width:'+(w||2.2)+';stroke-linejoin:round"/>'}
function ar(id,col){return '<defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:'+col+'"/></marker></defs>'}
function axes(x0,y0,x1,y1,xl,yl){return ar('ax',MU)+'<line x1="'+x0+'" y1="'+y0+'" x2="'+x1+'" y2="'+y0+'" style="stroke:'+MU+';stroke-width:1.4" marker-end="url(#ax)"/>'
  +'<line x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+y1+'" style="stroke:'+MU+';stroke-width:1.4" marker-end="url(#ax)"/>'
  +(xl?tx(x1-2,y0+16,xl,{a:'end',c:MU,s:11.5}):'')+(yl?tx(x0+4,y1-4,yl,{a:'start',c:MU,s:11.5}):'')}

/* ثلاثة خيارات لطلب 1200 علبة سنوياً: نفس المقياس */
LX.figs.options=function(){
  var rows=[[1,1200,'طلبية واحدة × ١٢٠٠'],[12,100,'١٢ طلبية × ١٠٠'],[120,10,'١٢٠ طلبية × ١٠']],s='',H=62,top=8;
  rows.forEach(function(r,k){var y0=top+k*(H+30)+H,x0=20,x1=340,pts=[],n=r[0],q=r[1],sc=H/1200;
    for(var i=0;i<n;i++){var a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n;pts.push([a,y0-q*sc],[b,y0]);}
    s+=ln(x0,y0,x1,y0,MU,1)+pl([[x0,y0]].concat(pts),k===0?OR:k===1?GR:PU,n>50?1.1:2,'none')
      +'<line x1="'+x0+'" y1="'+(y0-q*sc/2)+'" x2="'+x1+'" y2="'+(y0-q*sc/2)+'" style="stroke:'+MU+';stroke-dasharray:4 3;stroke-width:1"/>'
      +tx(x1,y0-H+4,r[2],{a:'end',s:12.5,w:800})+tx(x1,y0+15,'متوسط المخزون '+String(q/2).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]}),{a:'end',c:MU,s:11.5})});
  return svg(360,top+3*(H+30),s,'مستوى المخزون خلال السنة في ثلاثة خيارات')};

/* سلسلة الإمداد */
LX.figs.chain=function(){
  var it=['المورّد','النقل','المستودع','المستفيد'],s=ar('ch',C),w=74,g=22,x=8;
  it.forEach(function(t,i){var X=x+(3-i)*(w+g);s+='<rect x="'+X+'" y="20" width="'+w+'" height="46" rx="10" style="fill:var(--surface);stroke:'+(i===2?OR:C)+';stroke-width:'+(i===2?2.6:1.6)+'"/>'+tx(X+w/2,48,t,{s:13,w:800,c:i===2?OR:INK});
    if(i<3)s+='<line x1="'+(X-2)+'" y1="43" x2="'+(X-g+3)+'" y2="43" style="stroke:'+C+';stroke-width:1.8" marker-end="url(#ch)"/>'});
  return svg(376,86,s+tx(188,84,'إدارة المخزون حلقة واحدة من سلسلة الإمداد',{c:MU,s:11.5}),'سلسلة الإمداد')};

/* I(t)=Q-Dt خط واحد ينزل للصفر */
LX.figs.line=function(a){
  var Q=a.Q||200,D=a.D||1000,T=Q/D,x0=40,y0=150,x1=330,y1=20,sx=(x1-x0-20)/T,sy=(y0-y1-10)/Q,s=axes(x0,y0,x1,y1,'الزمن t','المخزون');
  s+=pl([[x0,y0-Q*sy],[x0+T*sx,y0]],C,3)+tx(x0-6,y0-Q*sy+4,'Q',{a:'end',w:800})
   +'<circle cx="'+(x0+T*sx)+'" cy="'+y0+'" r="4.5" style="fill:'+OR+'"/>'+tx(x0+T*sx,y0+18,'t = Q/D',{w:800,c:OR})
   +tx(x0+T*sx*0.55,y0-Q*sy*0.45-10,'I(t) = Q − Dt',{w:800,c:C,a:'start'});
  return svg(360,176,s,'مستوى المخزون ينخفض بخط مستقيم')};

/* أسنان المنشار مع المتوسط */
LX.figs.saw=function(a){
  var Q=a.Q||200,n=a.n||3,x0=42,y0=150,x1=338,y1=18,cw=(x1-x0-18)/n,sy=(y0-y1-16)/Q,pts=[[x0,y0-Q*sy]],s=axes(x0,y0,x1,y1,'الزمن','المخزون');
  for(var i=0;i<n;i++){pts.push([x0+(i+1)*cw,y0]);if(i<n-1)pts.push([x0+(i+1)*cw,y0-Q*sy])}
  s+='<polygon points="'+pts.map(function(p){return p.join(',')}).join(' ')+' '+x0+','+y0+'" style="fill:color-mix(in srgb,'+C+' 12%,transparent)"/>'+pl(pts,C,2.4);
  s+=ln(x0,y0-Q*sy/2,x0+n*cw,y0-Q*sy/2,OR,2,'6 4')+tx(x0+n*cw-2,y0-Q*sy/2-6,'المتوسط = Q/2',{a:'end',c:OR,w:800});
  s+=tx(x0-6,y0-Q*sy+4,'Q',{a:'end',w:800})+tx(x0-6,y0-Q*sy/2+4,'Q/2',{a:'end',c:OR,s:11});
  var lab=['Q/D','2Q/D','3Q/D','4Q/D'];for(i=0;i<n;i++)s+=tx(x0+(i+1)*cw,y0+16,lab[i],{s:11,c:MU});
  if(a.num)s+=tx(x0-6,y0-Q*sy+18,'('+a.num+')',{a:'end',s:10.5,c:MU});
  return svg(360,176,s,'دورات المخزون ومتوسطه')};

/* منحنيات التكلفة */
function costPts(D,K,h,qa,qb,X,Y){var o=[],hc=[],t=[];for(var i=0;i<=90;i++){var q=qa+(qb-qa)*i/90;o.push([X(q),Y(K*D/q)]);hc.push([X(q),Y(h*q/2)]);t.push([X(q),Y(K*D/q+h*q/2)])}return [o,hc,t]}
LX.costChart=function(D,K,h,Qcur){
  var qs=Math.sqrt(2*K*D/h),qa=qs*0.18,qb=qs*3,x0=44,y0=170,x1=340,y1=14,ymax=(K*D/qs+h*qs/2)*2.3;
  var X=function(q){return x0+(q-qa)/(qb-qa)*(x1-x0-14)},Y=function(v){return y0-Math.min(v,ymax)/ymax*(y0-y1-8)};
  var P=costPts(D,K,h,qa,qb,X,Y),s=axes(x0,y0,x1,y1,'كمية الطلبية Q','التكلفة السنوية');
  s+=pl(P[0],OR,2.2)+pl(P[1],GR,2.2)+pl(P[2],PU,3);
  s+=ln(X(qs),y0,X(qs),Y(K*D/qs+h*qs/2),MU,1.2,'4 3')+tx(X(qs),y0+15,'Q*',{w:800});
  var lg=[['تكلفة الطلب KD/Q',OR],['تكلفة التخزين hQ/2',GR],['المجموع TC',PU]];lg.forEach(function(g,i){var x=348-i*118;s+='<rect x="'+(x-12)+'" y="196" width="12" height="4" rx="2" style="fill:'+g[1]+'"/>'+tx(x-16,201,g[0],{a:'end',c:g[1],s:11,w:800})});
  if(Qcur!=null){var q=Math.max(qa,Math.min(qb,Qcur));s+=ln(X(q),y0,X(q),y1+6,C,1.6)+'<circle cx="'+X(q)+'" cy="'+Y(K*D/q+h*q/2)+'" r="5.5" style="fill:'+PU+'"/>'
    +'<circle cx="'+X(q)+'" cy="'+Y(K*D/q)+'" r="4" style="fill:'+OR+'"/><circle cx="'+X(q)+'" cy="'+Y(h*q/2)+'" r="4" style="fill:'+GR+'"/>'}
  return svg(360,210,s,'منحنيات التكلفة السنوية')};
LX.figs.cost=function(a){return LX.costChart(a.D||1000,a.K||10,a.h||0.5)};

/* نقطة إعادة الطلب: منشار + لحظة الطلب ولحظة الوصول */
LX.ropChart=function(D,Q,Lyr){
  var T=Q/D,LD=Lyr*D,n=Math.floor(LD/Q+1e-9),R=LD-n*Q,cyc=Math.max(3,Math.ceil((Lyr+T)/T-1e-9)+2),tmax=cyc*T;
  var x0=40,y0=158,x1=340,y1=16,sx=(x1-x0-14)/tmax,sy=(y0-y1-26)/Q,s=axes(x0,y0,x1,y1,'الزمن (سنة)','المخزون'),pts=[[x0,y0-Q*sy]];
  for(var i=0;i<cyc;i++){pts.push([x0+(i+1)*T*sx,y0]);if(i<cyc-1)pts.push([x0+(i+1)*T*sx,y0-Q*sy])}
  s+=pl(pts,C,2.2);
  var arrive=(cyc-2)*T,place=arrive-Lyr;if(place<0){arrive=Math.ceil(Lyr/T+1e-9)*T;place=arrive-Lyr}
  var py=y0-R*sy;
  s+=ln(x0,py,x1-10,py,OR,1.4,'5 4')+tx(x0-5,py+4,'R',{a:'end',c:OR,w:800});
  s+='<circle cx="'+(x0+place*sx)+'" cy="'+py+'" r="5" style="fill:'+OR+'"/>'+tx(x0+place*sx,py-9,'وضع الطلبية',{c:OR,s:11,w:800});
  s+='<circle cx="'+(x0+arrive*sx)+'" cy="'+y0+'" r="5" style="fill:'+GR+'"/>'+tx(x0+arrive*sx,y0+15,'وصولها',{c:GR,s:11,w:800});
  var yb=y0-Q*sy-12;s+=ar('lt',PU)+'<line x1="'+(x0+place*sx)+'" y1="'+yb+'" x2="'+(x0+arrive*sx)+'" y2="'+yb+'" style="stroke:'+PU+';stroke-width:1.8" marker-end="url(#lt)"/>'+tx(x0+(place+arrive)/2*sx,yb-5,'L',{c:PU,w:800});
  s+=tx(x0-5,y0-Q*sy+4,'Q*',{a:'end',w:800});
  return {svg:svg(360,180,s,'نقطة إعادة الطلب'),LD:LD,n:n,R:R}};
LX.figs.rop=function(a){return LX.ropChart(a.D,a.Q,a.L).svg};

/* تقسيم LD إلى دورات كاملة + الباقي */
LX.splitBar=function(LD,Q){
  var n=Math.floor(LD/Q+1e-9),R=LD-n*Q,W=330,x=15,s='',sc=W/Math.max(LD,Q);
  for(var i=0;i<n;i++){s+='<rect x="'+(x+i*Q*sc)+'" y="14" width="'+(Q*sc-3)+'" height="34" rx="7" style="fill:color-mix(in srgb,'+PU+' 18%,var(--surface));stroke:'+PU+'"/>'+(Q*sc>44?tx(x+i*Q*sc+Q*sc/2,36,fm(Q),{c:PU,w:800}):'')}
  if(R>1e-9)s+='<rect x="'+(x+n*Q*sc)+'" y="14" width="'+Math.max(R*sc-3,3)+'" height="34" rx="7" style="fill:color-mix(in srgb,'+GR+' 20%,var(--surface));stroke:'+GR+'"/>'+(R*sc>36?tx(x+n*Q*sc+R*sc/2,36,fm(R),{c:GR,w:800}):'');
  s+=tx(180,66,'LD = '+fm(LD)+' = '+n+' × '+fm(Q)+' + '+fm(R),{w:800,s:12.5});
  return svg(360,74,s,'تقسيم الاستهلاك خلال فترة التوريد')};

/* شكل EPQ */
LX.epqChart=function(p,D,Q,lab){
  var tp=Q/p,T=Q/D,Im=Q*(p-D)/p,x0=40,y0=150,x1=340,y1=16,cyc=2,sx=(x1-x0-14)/(cyc*T),sy=(y0-y1-26)/Q,s=axes(x0,y0,x1,y1,'الزمن','المخزون'),pts=[[x0,y0]];
  for(var i=0;i<cyc;i++){pts.push([x0+(i*T+tp)*sx,y0-Im*sy],[x0+(i+1)*T*sx,y0])}
  s+=ln(x0,y0-Q*sy,x0+cyc*T*sx,y0-Q*sy,MU,1,'3 4')+tx(x0-5,y0-Q*sy+4,'Q',{a:'end',c:MU,w:800});
  s+='<rect x="'+x0+'" y="'+(y0-Q*sy-6)+'" width="'+(tp*sx)+'" height="'+(Q*sy+6)+'" style="fill:color-mix(in srgb,'+GR+' 10%,transparent)"/>';
  s+=pl(pts,C,2.6)+ln(x0,y0-Im*sy,x0+tp*sx,y0-Im*sy,OR,1.2,'4 3')+tx(x0-5,y0-Im*sy+4,lab?'Imax':'',{a:'end',c:OR,w:800});
  s+=tx(x0+tp*sx/2,y0+15,'Q/p',{c:GR,w:800,s:11.5})+tx(x0+T*sx,y0+15,'Q/D',{w:800,s:11.5});
  if(lab){s+=tx(x0+tp*sx/2+4,y0-Im*sy*0.5,'p − D',{a:'start',c:GR,s:11,w:800})+tx(x0+(tp+(T-tp)*0.55)*sx+6,y0-Im*sy*0.45,'− D',{a:'start',c:OR,s:11,w:800})}
  return svg(360,172,s,'دورة الإنتاج والاستهلاك')};
LX.figs.epq=function(a){return LX.epqChart(a.p||100,a.D||40,a.Q||400,true)};

/* مقارنة EOQ و EPQ */
LX.figs.vs=function(){
  function mini(x,title,f,col){var s='<rect x="'+x+'" y="4" width="168" height="128" rx="12" style="fill:var(--surface);stroke:'+LN+'"/>'+tx(x+84,24,title,{w:800,s:13,c:col}),y0=112,bx=x+14,w=140,pts=[];
    for(var i=0;i<2;i++){var a=bx+i*w/2;pts=pts.concat(f(a,w/2,y0))}s+=ln(bx,y0,bx+w,y0,MU,1)+pl(pts,col,2.4);return s}
  var s=mini(186,'EOQ: شراء',function(a,w,y){return [[a,y],[a,y-70],[a+w,y]]},PU)+mini(6,'EPQ: إنتاج',function(a,w,y){return [[a,y],[a+w*0.35,y-60],[a+w,y]]},GR);
  s+=tx(270,128,'يرتفع فجأة ثم يتناقص',{s:11,c:MU})+tx(90,128,'يرتفع تدريجياً ثم يتناقص',{s:11,c:MU});
  return svg(360,136,s,'مقارنة شكل المخزون في النموذجين')};

/* ---------------- المحاكيات ---------------- */
function vals(arr){return '<div class="lxvals">'+arr.map(function(v){return '<div>'+v[0]+'<b>'+v[1]+'</b></div>'}).join('')+'</div>'}

/* ١) تناقص المخزون مع الزمن */
LX.sims.depl=function(el){
  var Q=200,D=1000;
  el.innerHTML='<label>الأيام المنقضية منذ وصول الطلبية: <b class="d"></b></label><input type="range" min="0" max="73" step="1" value="0" aria-label="الأيام"><div class="box"></div><div class="fg lxfig"></div><div class="lxmsg"></div>';
  var r=el.querySelector('input');
  function up(){var d=+r.value,t=d/365,I=Math.max(0,Q-D*t);
    el.querySelector('.d').textContent=LX.AR(d)+' يوماً';
    var full=Math.round(I/10),bx='';for(var i=0;i<20;i++)bx+='<i style="display:inline-block;width:calc(10% - 4px);aspect-ratio:1;margin:2px;border-radius:4px;background:'+(i<full?'#b4863a':'var(--chip)')+'"></i>';
    el.querySelector('.box').innerHTML='<div style="direction:ltr;margin-top:6px">'+bx+'</div>'+vals([['المستهلك D×t',fm(D*t,1)],['المتبقي I(t)',fm(I,1)],['الزمن t',fm(t,3)+' سنة']]);
    var x0=40,y0=120,x1=330,sx=(x1-x0-20)/(Q/D),sy=90/Q;
    el.querySelector('.fg').innerHTML=svg(360,140,axes(x0,y0,x1,16,'الزمن t','I(t)')+pl([[x0,y0-Q*sy],[x0+Q/D*sx,y0]],C,2.6)+'<circle cx="'+(x0+t*sx)+'" cy="'+(y0-I*sy)+'" r="6" style="fill:'+OR+'"/>'+tx(x0+Q/D*sx,y0+16,'Q/D',{w:800}),'');
    var m=el.querySelector('.lxmsg');
    if(I<=0.5){m.className='lxmsg ok';m.innerHTML='نفد المخزون بعد ٧٣ يوماً تقريباً. بالقانون: t = Q/D = 200/1000 = 0.2 سنة = ٧٣ يوماً. هذا هو طول الدورة، وهنا يجب أن تصل الطلبية التالية.'}
    else{m.className='lxmsg';m.innerHTML='كل يوم يُستهلك نفس المقدار تقريباً (1000/365 ≈ 2.7 جهاز)، لذلك ينزل المخزون بخط مستقيم.'}}
  r.oninput=up;up()};

/* ٢) مختبر الكمية الاقتصادية */
LX.sims.eoq=function(el){
  var D=1000,K=10,h=0.5;
  el.innerHTML='<label>كمية الطلبية Q: <b class="q"></b></label><input class="rq" type="range" min="40" max="600" step="5" value="80" aria-label="كمية الطلبية">'
   +'<label>تكلفة إعداد الطلبية K: <b class="k"></b></label><input class="rk" type="range" min="2.5" max="40" step="2.5" value="10" aria-label="تكلفة إعداد الطلبية">'
   +'<div class="fg lxfig"></div><div class="v"></div><div class="lxmsg"></div>';
  var rq=el.querySelector('.rq'),rk=el.querySelector('.rk');
  function up(){var Q=+rq.value;K=+rk.value;var qs=Math.sqrt(2*K*D/h),o=K*D/Q,hc=h*Q/2,t=o+hc,tmin=Math.sqrt(2*K*D*h);
    el.querySelector('.q').textContent=Q;el.querySelector('.k').textContent='$'+K;
    el.querySelector('.fg').innerHTML=LX.costChart(D,K,h,Q);
    el.querySelector('.v').innerHTML=vals([['تكلفة الطلب KD/Q','$'+fm(o)],['تكلفة التخزين hQ/2','$'+fm(hc)],['المجموع','$'+fm(t)]]);
    var m=el.querySelector('.lxmsg');
    if(Math.abs(Q-qs)<=Math.max(5,qs*0.03)){m.className='lxmsg ok';m.innerHTML='وصلت لأقل تكلفة: Q* = √(2×'+K+'×1000/0.5) = '+fm(qs)+'. لاحظ أن التكلفتين متساويتان تقريباً هنا ($'+fm(o)+' و $'+fm(hc)+').'}
    else{m.className='lxmsg';m.innerHTML=(Q<qs?'الكمية صغيرة: طلبيات كثيرة، فتكلفة الطلب ('+'$'+fm(o)+') أكبر من تكلفة التخزين. زد Q.':'الكمية كبيرة: مخزون كثير، فتكلفة التخزين ($'+fm(hc)+') أكبر من تكلفة الطلب. أنقص Q.')+' الفرق عن أقل تكلفة: $'+fm(t-tmin)+'.'}}
  rq.oninput=up;rk.oninput=up;up()};

/* ٣) نقطة إعادة الطلب: غيّر فترة التوريد */
LX.sims.rop=function(el){
  var D=500,Q=250;
  el.innerHTML='<p class="lxhint">المعطيات من مثال ٤ (ب): D = 500 وحدة/سنة، Q* = 250، فطول الدورة Q*/D = نصف سنة.</p><label>فترة التوريد L: <b class="l"></b></label><input type="range" min="1" max="30" step="1" value="2" aria-label="فترة التوريد بالأشهر"><div class="fg lxfig"></div><div class="sb lxfig"></div><div class="v"></div><div class="lxmsg"></div>';
  var r=el.querySelector('input');
  function up(){var mo=+r.value,L=mo/12,res=LX.ropChart(D,Q,L);
    el.querySelector('.l').textContent=LX.AR(mo)+' شهر = '+fm(L,3)+' سنة';
    el.querySelector('.fg').innerHTML=res.svg;el.querySelector('.sb').innerHTML=LX.splitBar(res.LD,Q);
    el.querySelector('.v').innerHTML=vals([['LD',fm(res.LD)],['n* = ⌊LD/Q*⌋',res.n],['R',fm(res.R)]]);
    var m=el.querySelector('.lxmsg');m.className='lxmsg ok';
    m.innerHTML=res.LD<=Q?'الحالة الأولى: LD = '+fm(res.LD)+' ≤ Q* = 250، فالتوريد أقصر من الدورة، و R = LD = '+fm(res.R)+'.'
      :'الحالة الثانية: LD = '+fm(res.LD)+' > Q* = 250، فالتوريد يغطي '+res.n+' دورة كاملة وزيادة. نطرح الدورات الكاملة: R = '+fm(res.LD)+' − '+res.n+'×250 = '+fm(res.R)+'.'}
  r.oninput=up;up()};

/* ٤) EPQ: غيّر معدل الإنتاج */
LX.sims.epq=function(el){
  var D=40,Q=400;
  el.innerHTML='<p class="lxhint">الاستهلاك D = 40 قطعة/يوم، والدفعة Q = 400 قطعة.</p><label>معدل الإنتاج p: <b class="p"></b></label><input type="range" min="50" max="800" step="10" value="100" aria-label="معدل الإنتاج"><div class="fg lxfig"></div><div class="v"></div><div class="lxmsg"></div>';
  var r=el.querySelector('input');
  function up(){var p=+r.value,tp=Q/p,Im=Q*(p-D)/p;
    el.querySelector('.p').textContent=p+' قطعة/يوم';
    el.querySelector('.fg').innerHTML=LX.epqChart(p,D,Q,true);
    el.querySelector('.v').innerHTML=vals([['فترة الإنتاج Q/p',fm(tp)+' يوم'],['أعلى مخزون',fm(Im)],['المعامل √(p/(p−D))',fm(Math.sqrt(p/(p-D)),3)]]);
    var m=el.querySelector('.lxmsg');m.className='lxmsg'+(p>=600?' ok':'');
    m.innerHTML=p>=600?'كلما زاد p اقترب أعلى مخزون من Q = 400، واقترب المعامل من 1: النموذج يقترب من EOQ (وصول الكمية دفعة واحدة).'
      :'أعلى مخزون ('+fm(Im)+') أقل من 400 لأن العملاء يستهلكون أثناء الإنتاج: خلال '+fm(tp)+' يوم يُستهلك '+fm(D*tp)+' قطعة.'}
  r.oninput=up;up()};
})();
