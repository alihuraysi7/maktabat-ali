# يحقن محرك «تعلّم» وكل دروسه في تطبيقات المقررات الأربعة.
# أي ملف درس جديد يُلتقط تلقائياً من اسمه: L<n>.js (الأساليب الكمية)، M<n>.js (الرياضيات)، S<n>.js (الإحصاء)، A<n>.js (المحاسبة)
# ومعه ملف رسومه الاختياري <id>_figs.js، فلا حاجة لتعديل هذا الملف عند إضافة محاضرة.
import re, glob, os
R = '/home/claude/maktabat-ali'
L = '/home/claude/lesson/'
COMMON = ['engine.js', 'kit.js']

def lessons(prefix):
    ids = sorted({os.path.basename(f)[:-3] for f in glob.glob(L + prefix + '[0-9]*.js') if '_' not in os.path.basename(f)},
                 key=lambda x: int(x[1:]))
    files = []
    for i in ids:
        if os.path.exists(L + i + '_figs.js'): files.append(i + '_figs.js')
        files.append(i + '.js')
    return ids, files

def code_of(files, extra=()):
    code = ''.join(open(L + f).read() + '\n' for f in COMMON + list(extra) + files)
    assert '</script' not in code
    return code

def inject(s, code, anchor):
    s = re.sub(r'<script>/\*LX-BEGIN\*/.*?/\*LX-END\*/</script>', '', s, flags=re.S)
    assert s.count(anchor) >= 1, anchor
    return s.replace(anchor, anchor + '<script>/*LX-BEGIN*/\n' + code + '/*LX-END*/</script>', 1)

def rep(s, a, b):
    if b in s: return s
    assert a in s, a[:80]
    return s.replace(a, b, 1)

out = {}
# ---------- الأساليب الكمية (معرّف الدرس = معرّف المحاضرة L1..L6) ----------
ids, files = lessons('L')
p = f'{R}/quant/index.html'; s = open(p).read()
s = re.sub(r'\n/\*LX-BEGIN\*/.*?/\*LX-END\*/\n', '\n', s, flags=re.S)
anchor = '\nwindow.QM.start();\n</script>'
assert s.count(anchor) == 1
s = s.replace(anchor, '\n/*LX-BEGIN*/\n' + code_of(files) + '/*LX-END*/\n' + anchor)
s = rep(s, "var hasShow=!!(typeof SLIDES!=='undefined'&&SLIDES[l.id]);tab=tab||(hasShow?'show':'learn');",
        "var hasShow=!!(typeof SLIDES!=='undefined'&&SLIDES[l.id]),hasL=!!(window.LX&&LX.lessons[l.id]);tab=tab||(hasL?'study':hasShow?'show':'learn');")
s = rep(s, "if(hasShow)tabs.unshift(['show','عرض مرئي','eye']);", "if(hasShow)tabs.unshift(['show','عرض مرئي','eye']);if(hasL)tabs.unshift(['study','تعلّم','book']);")
s = rep(s, "else if(tab==='show'){renderShow(l,c)}", "else if(tab==='study'){LX.render(l.id,c)}else if(tab==='show'){renderShow(l,c)}")
open(p, 'w').write(s); out['quant'] = ids

# ---------- الرياضيات (l<n> ← M<n>) ----------
ids, files = lessons('M')
p = f'{R}/math/index.html'; s = open(p).read()
s = inject(s, code_of(files), '</style></head><body>')
lxid = 'const LXID={' + ','.join(f"l{i[1:]}:'{i}'" for i in ids) + '}'
s = re.sub(r"const LXID=\{[^}]*\}", lxid, s) if 'const LXID=' in s else s
s = rep(s, "const TABS=[['show','عرض مرئي'],", lxid + ";const TABS=[['study','تعلّم'],['show','عرض مرئي'],")
s = rep(s, "function tabsFor(l){return TABS.filter(([k])=>k!=='show'||!!SLIDES[l.id])", "function tabsFor(l){return TABS.filter(([k])=>k!=='study'||!!(window.LX&&LXID[l.id]&&LX.lessons[LXID[l.id]])).filter(([k])=>k!=='show'||!!SLIDES[l.id])")
s = rep(s, "state.tab=store.get('tab2-'+h,SLIDES[h]?'show':'explain')", "state.tab=store.get('tab3-'+h,LXID[h]?'study':SLIDES[h]?'show':'explain')")
s = s.replace("store.set('tab2-'+l.id,state.tab)", "store.set('tab3-'+l.id,state.tab)")
s = rep(s, "  if(state.tab==='show')return `<div class=\"deck\" id=\"show\"", "  if(state.tab==='study')return `<div id=\"lxroot\" style=\"--c:var(--${cc(l)})\"></div>`;\n  if(state.tab==='show')return `<div class=\"deck\" id=\"show\"")
s = rep(s, "  if(state.tab==='show')renderShow(l);", "  if(state.tab==='study')LX.render(LXID[l.id],document.getElementById('lxroot'));\n  if(state.tab==='show')renderShow(l);")
open(p, 'w').write(s); out['math'] = ids

# ---------- الإحصاء (الوحدة n ← S<n>) ----------
ids, files = lessons('S')
p = f'{R}/stats/index.html'; s = open(p).read()
s = inject(s, code_of(files), '</style></head><body>')
lxid = 'const LXID={' + ','.join(f"{i[1:]}:'{i}'" for i in ids) + '}'
s = re.sub(r"const LXID=\{[^}]*\}", lxid, s) if 'const LXID=' in s else s
s = rep(s, "  tab = tab || (u.slides ? 'show' : 'learn');", "  " + lxid + ", lxid=window.LX&&LXID[id]&&LX.lessons[LXID[id]]?LXID[id]:null;\n  tab = tab || (lxid ? 'study' : u.slides ? 'show' : 'learn');")
s = rep(s, "  if (u.slides) tabs.unshift(['show','عرض مرئي']);", "  if (u.slides) tabs.unshift(['show','عرض مرئي']);\n  if (lxid) tabs.unshift(['study','تعلّم']);")
s = rep(s, "  if (tab==='show'){\n    body = '<div class=\"deck\" id=\"show\"></div>';", "  if (tab==='study'){\n    body = '<div id=\"lxroot\"></div>';\n  } else if (tab==='show'){\n    body = '<div class=\"deck\" id=\"show\"></div>';")
s = rep(s, "  if (tab==='show') renderShow(u);\n}", "  if (tab==='show') renderShow(u);\n  if (tab==='study') LX.render(lxid, document.getElementById('lxroot'));\n}")
open(p, 'w').write(s); out['stats'] = ids

# ---------- المحاسبة (المحاضرة n ← A<n>) ----------
ids, files = lessons('A')
p = f'{R}/acc/index.html'; s = open(p).read()
s = inject(s, code_of(files, ['acckit.js']), '</style></head><body>')
lxid = 'const LXID = {' + ', '.join(f"{i[1:]}: '{i}'" for i in ids) + '}'
s = re.sub(r"const LXID = \{[^}]*\}", lxid, s) if 'const LXID = ' in s else s
s = rep(s, "    const tabs = [...(SLIDES[n] ? [['show', 'عرض مرئي']] : []),", "    " + lxid + ", lxid = window.LX && LXID[n] && LX.lessons[LXID[n]] ? LXID[n] : null;\n    const tabs = [...(lxid ? [['study', 'تعلّم']] : []), ...(SLIDES[n] ? [['show', 'عرض مرئي']] : []),")
s = rep(s, "    if (!tab) tab = SLIDES[n] ? 'show' : 'explain';", "    if (!tab) tab = lxid ? 'study' : SLIDES[n] ? 'show' : 'explain';")
s = rep(s, "    if (tab === 'show') {\n      renderShow(lc, n);", "    if (tab === 'study') {\n      LX.render(lxid, lc);\n    } else if (tab === 'show') {\n      renderShow(lc, n);")
open(p, 'w').write(s); out['acc'] = ids
print(out)
