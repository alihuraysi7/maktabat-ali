"""يضيف زر «المكتبة الدراسية» لكل تطبيقات المكتبة (يُعاد تشغيله بعد أي بناء؛ آمن للتكرار)."""
import re,sys
HUB='https://claude.ai/artifact/KL6dThePxsGpMRT8PGNBZS'
SNIP='''<!--HOME-BEGIN--><style>#mkHome{position:fixed;left:12px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:2147483000;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#0f4c5c;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.28);text-decoration:none;opacity:.92;-webkit-tap-highlight-color:transparent}#mkHome:hover{opacity:1}#mkHome svg{width:24px;height:24px}@media print{#mkHome{display:none!important}}</style><a id="mkHome" href="../" title="العودة إلى مكتبتي الدراسية" aria-label="العودة إلى مكتبتي الدراسية"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M6 21h13v-3"/><path d="M9 7h7M9 10.5h5"/></svg></a><script>(function(){var a=document.getElementById('mkHome');if(!a)return;var h=location.hostname;if(!/github\\.io$|^localhost$|^127\\./.test(h)){a.href='HUB';a.target='_top';a.addEventListener('click',function(e){try{window.top.location.href='HUB';e.preventDefault()}catch(_){}})}})()</script><!--HOME-END-->'''.replace('HUB',HUB)
for f in sys.argv[1:]:
    s=open(f,encoding='utf8').read()
    s=re.sub(r'<!--HOME-BEGIN-->.*?<!--HOME-END-->','',s,flags=re.S)
    i=s.rfind('</body>')
    s=s[:i]+SNIP+s[i:] if i>=0 else s+SNIP
    open(f,'w',encoding='utf8').write(s);print('ok',f)
