import re,sys
p='/home/claude/maktabat-ali/quant/index.html';s=open(p).read()
s=re.sub(r'/\*LX-BEGIN\*/.*?/\*LX-END\*/\n','',s,flags=re.S)
code=''.join(open('/home/claude/lesson/'+f).read()+'\n' for f in ['engine.js','L6_figs.js','L6.js'])
assert '</script' not in code
anchor='\nwindow.QM.start();\n</script>'
assert s.count(anchor)==1
s=s.replace(anchor,'\n/*LX-BEGIN*/\n'+code+'/*LX-END*/\n'+anchor)
old="var hasShow=!!(typeof SLIDES!=='undefined'&&SLIDES[l.id]);tab=tab||(hasShow?'show':'learn');"
new="var hasShow=!!(typeof SLIDES!=='undefined'&&SLIDES[l.id]),hasL=!!(window.LX&&LX.lessons[l.id]);tab=tab||(hasL?'study':hasShow?'show':'learn');"
if old in s: s=s.replace(old,new)
old2="if(hasShow)tabs.unshift(['show','عرض مرئي','eye']);"
if "tabs.unshift(['study'" not in s: s=s.replace(old2,old2+"if(hasL)tabs.unshift(['study','تعلّم','book']);")
old3="else if(tab==='show'){renderShow(l,c)}"
if "tab==='study'" not in s: s=s.replace(old3,"else if(tab==='study'){LX.render(l.id,c)}"+old3)
open(p,'w').write(s);print('ok',len(s))
