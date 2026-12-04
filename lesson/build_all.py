# يحقن محرك «تعلّم» ودروسه في تطبيقات المقررات (عدا الأساليب الكمية التي يبنيها build.py)
import re
R = '/home/claude/maktabat-ali'
L = '/home/claude/lesson/'

def inject(path, files, anchor):
    s = open(path).read()
    s = re.sub(r'<script>/\*LX-BEGIN\*/.*?/\*LX-END\*/</script>', '', s, flags=re.S)
    code = ''.join(open(L + f).read() + '\n' for f in files)
    assert '</script' not in code
    assert s.count(anchor) >= 1, (path, anchor)
    s = s.replace(anchor, anchor + '<script>/*LX-BEGIN*/\n' + code + '/*LX-END*/</script>', 1)
    return s

def rep(s, a, b):
    if b in s: return s
    assert a in s, a[:80]
    return s.replace(a, b, 1)

# ---------- الرياضيات ----------
p = f'{R}/math/index.html'
s = inject(p, ['engine.js', 'M5.js'], '</style></head><body>')
s = rep(s, "const TABS=[['show','عرض مرئي'],", "const LXID={l5:'M5'};const TABS=[['study','تعلّم'],['show','عرض مرئي'],")
s = rep(s, "function tabsFor(l){return TABS.filter(([k])=>k!=='show'||!!SLIDES[l.id])", "function tabsFor(l){return TABS.filter(([k])=>k!=='study'||!!(window.LX&&LXID[l.id]&&LX.lessons[LXID[l.id]])).filter(([k])=>k!=='show'||!!SLIDES[l.id])")
s = rep(s, "state.tab=store.get('tab2-'+h,SLIDES[h]?'show':'explain')", "state.tab=store.get('tab3-'+h,LXID[h]?'study':SLIDES[h]?'show':'explain')")
s = s.replace("store.set('tab2-'+l.id,state.tab)", "store.set('tab3-'+l.id,state.tab)")
s = rep(s, "  if(state.tab==='show')return `<div class=\"deck\" id=\"show\"", "  if(state.tab==='study')return `<div id=\"lxroot\" style=\"--c:var(--${cc(l)})\"></div>`;\n  if(state.tab==='show')return `<div class=\"deck\" id=\"show\"")
s = rep(s, "  if(state.tab==='show')renderShow(l);", "  if(state.tab==='study')LX.render(LXID[l.id],document.getElementById('lxroot'));\n  if(state.tab==='show')renderShow(l);")
open(p, 'w').write(s)

# ---------- الإحصاء ----------
p = f'{R}/stats/index.html'
s = inject(p, ['engine.js', 'S4.js'], '</style></head><body>')
s = rep(s, "  tab = tab || (u.slides ? 'show' : 'learn');", "  const LXID={4:'S4'}, lxid=window.LX&&LXID[id]&&LX.lessons[LXID[id]]?LXID[id]:null;\n  tab = tab || (lxid ? 'study' : u.slides ? 'show' : 'learn');")
s = rep(s, "  if (u.slides) tabs.unshift(['show','عرض مرئي']);", "  if (u.slides) tabs.unshift(['show','عرض مرئي']);\n  if (lxid) tabs.unshift(['study','تعلّم']);")
s = rep(s, "  if (tab==='show'){\n    body = '<div class=\"deck\" id=\"show\"></div>';", "  if (tab==='study'){\n    body = '<div id=\"lxroot\"></div>';\n  } else if (tab==='show'){\n    body = '<div class=\"deck\" id=\"show\"></div>';")
s = rep(s, "  if (tab==='show') renderShow(u);\n}", "  if (tab==='show') renderShow(u);\n  if (tab==='study') LX.render(lxid, document.getElementById('lxroot'));\n}")
open(p, 'w').write(s)

# ---------- المحاسبة ----------
p = f'{R}/acc/index.html'
s = inject(p, ['engine.js', 'A6.js'], '</style></head><body>')
s = rep(s, "    const tabs = [...(SLIDES[n] ? [['show', 'عرض مرئي']] : []),", "    const LXID = {6: 'A6'}, lxid = window.LX && LXID[n] && LX.lessons[LXID[n]] ? LXID[n] : null;\n    const tabs = [...(lxid ? [['study', 'تعلّم']] : []), ...(SLIDES[n] ? [['show', 'عرض مرئي']] : []),")
s = rep(s, "    if (!tab) tab = SLIDES[n] ? 'show' : 'explain';", "    if (!tab) tab = lxid ? 'study' : SLIDES[n] ? 'show' : 'explain';")
s = rep(s, "    if (tab === 'show') {\n      renderShow(lc, n);", "    if (tab === 'study') {\n      LX.render(lxid, lc);\n    } else if (tab === 'show') {\n      renderShow(lc, n);")
open(p, 'w').write(s)
print('ok')
