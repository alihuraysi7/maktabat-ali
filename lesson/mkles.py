# يبني ثلاثة ملفات PDF للدرس من محرك «تعلّم»: الشرح الأساسي، المراجعة السريعة، بنك التمارين
import os, sys, re, mimetypes, subprocess
exec(open('/tmp/mkpdf2.py').read().split("BANK =")[0])
from playwright.sync_api import sync_playwright
CFG = {
 'L6': ('quant', '#lec-6', {'course': 'الأساليب الكمية في الإدارة', 'lec': 'المحاضرة السادسة', 'title': 'تقنيات التحليل الكمي في إدارة المخزون'}),
 'M5': ('math', '#l5', {'course': 'الرياضيات العامة 101', 'lec': 'المحاضرة الخامسة', 'title': 'الاشتقاق والتحليل الحدّي'}),
 'S4': ('stats', '#unit-4', {'course': 'مبادئ الإحصاء', 'lec': 'الوحدة الرابعة', 'title': 'قياس العلاقات بين المتغيرات: الارتباط ومعامل سبيرمان'}),
 'A6': ('acc', '#/lec/6', {'course': 'مبادئ المحاسبة', 'lec': 'المحاضرة السادسة', 'title': 'النظام المحاسبي ودفتر اليومية'}),
}
LID = sys.argv[1] if len(sys.argv) > 1 else 'L6'
ORD = ['', 'الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة', 'الحادية عشرة', 'الثانية عشرة', 'الثالثة عشرة', 'الرابعة عشرة', 'الخامسة عشرة']
if LID not in CFG:  # أي درس جديد: يُستنتج من اسمه، والعنوان من الحقل title في ملف الدرس
    k, n = LID[0], int(LID[1:]); t = re.search(r"title:'([^']+)'\s*,\s*units", open(f'/home/claude/lesson/{LID}.js').read())
    title = t.group(1) if t else ''
    CFG[LID] = {'L': ('quant', f'#lec-{n}', {'course': 'الأساليب الكمية في الإدارة', 'lec': 'المحاضرة ' + ORD[n], 'title': title}),
                'M': ('math', f'#l{n}', {'course': 'الرياضيات العامة 101', 'lec': 'المحاضرة ' + ORD[n], 'title': title}),
                'S': ('stats', f'#unit-{n}', {'course': 'مبادئ الإحصاء', 'lec': 'الوحدة ' + ORD[n].replace('الحادية', 'الحادية'), 'title': title}),
                'A': ('acc', f'#/lec/{n}', {'course': 'مبادئ المحاسبة', 'lec': 'المحاضرة ' + ORD[n], 'title': title})}[k]
APP, HASH, META = CFG[LID]; root = f'/home/claude/maktabat-ali/{APP}'
AR = lambda n: ''.join('٠١٢٣٤٥٦٧٨٩'[int(c)] if c.isdigit() else c for c in str(n))

def handler(route):
    u = route.request.url
    if 'fonts.googleapis.com' in u: return route.fulfill(body=FONTCSS, content_type='text/css')
    if u.startswith('http://app.local/__fonts/'):
        rel = u.split('__fonts/')[1]; return route.fulfill(path=f'{FD}/{rel.split("/")[0]}/files/{rel.split("/")[1]}', content_type='font/woff2')
    if not u.startswith('http://app.local/'): return route.abort()
    q = u.split('http://app.local/')[1].split('#')[0].split('?')[0]; fp = os.path.join(root, q or 'index.html')
    route.fulfill(path=fp, content_type=mimetypes.guess_type(fp)[0] or 'text/html') if os.path.exists(fp) else route.fulfill(status=404, body='')

CSS = '''*{animation:none!important;transition:none!important}
html,body{background:#fff!important;margin:0!important;padding:0!important}
#pr{max-width:none;margin:0;font-size:13px;line-height:1.75;--lc:#0f766e;--c:#0f766e;--surface:#fff;--zebra:#f4f6f8;--line:#d5dbe3;--chip:#e9eef5;--ink:#1b2433;--muted:#5a6678;--accent-soft:#e2f2f0;--ok:#15803d;--ok-soft:#e9f6ee;--bad:#b91c1c;--bad-soft:#fcefef;--warn:#b45309;--warn-soft:#fdf5e8;color:#1b2433}
/* كتل بلا صناديق: خط جانبي رفيع فقط */
#pr .lxb{border:0;border-radius:0;box-shadow:none;background:none;padding:2px 0 2px;margin:0 0 8px;font-size:13px;line-height:1.75;break-inside:auto}
#pr .lxb.ex,#pr .lxb.note,#pr .lxb.goal,#pr .lxb.try,#pr .lxb.pre{border-inline-start:3px solid var(--lc);padding-inline-start:10px}
#pr .lxb.note{border-color:var(--warn)}
#pr .lxb>h3,#pr .lxb h3{font-size:14.5px;margin:2px 0 3px}
#pr .lxst{margin:0 0 2px}#pr .lxst b{font-size:10.5px;padding:0 8px}#pr .lxsrc,#pr .lxadd{font-size:10px;padding:0 7px}
#pr p{margin:3px 0}#pr ul,#pr ol{margin:3px 0}
/* الخطوات: المعادلة وسببها في سطر واحد */
#pr .lxsteps{gap:3px;margin:4px 0}#pr .lxsteps li{grid-template-columns:20px minmax(0,1fr);gap:6px;break-inside:avoid}
#pr .lxsteps li::before{width:18px;height:18px;font-size:10.5px;margin-top:4px}
#pr .lxsteps li>div{display:flex;flex-wrap:wrap;align-items:center;gap:2px 12px}
#pr .lxeb{margin:0;padding:2px 8px;background:var(--zebra);border-radius:6px;text-align:start}#pr .lxeb .lxe{line-height:1.8}
#pr .lxeb.key{border-width:1.5px;padding:3px 10px;margin:4px 0;display:inline-block}
#pr .lxsteps .lxwhy{font-size:12px;flex:1 1 220px}
#pr .lxq{border-width:1.5px;padding:5px 10px;margin:4px 0}#pr .lxq>.t{display:none}
#pr .lxtag{font-size:11px;margin:5px 0 2px;padding:0 9px;border-width:1px}
#pr .lxres{padding:4px 10px;margin-top:4px}
#pr .lxgv{gap:3px}#pr .lxgv>div{padding:2px 8px}#pr .lxgv .sy{font-size:14px;min-width:30px}
#pr .lxcards{grid-template-columns:1fr 1fr;gap:5px}#pr .lxcard{padding:5px 8px;gap:0 8px}#pr .lxcard .sy{min-width:34px;min-height:34px;font-size:14px;border-width:1.5px}#pr .lxcard .mn{font-size:12px;line-height:1.6}#pr .lxcard .xm{font-size:11px}
#pr .lxerr{margin:0 0 4px;break-inside:avoid}#pr .lxerr>div{padding:3px 10px;font-size:12px}
#pr .lxwhen{gap:5px}#pr .lxwhen>div{padding:4px 9px;font-size:12.5px}
#pr .lxtbl{font-size:12px}#pr .lxtbl th,#pr .lxtbl td{padding:3px 5px}
#pr svg{display:block;max-width:300px;height:auto;margin:4px auto;direction:ltr}#pr .lxfig{padding:2px;margin:4px 0;break-inside:avoid;background:none}#pr .lxfig svg{max-width:300px}#pr .lxfig .cap{font-size:11px}
#pr .lxsol{display:block}#pr details>summary{list-style:none}
#pr .lxst,#pr .lxtag,#pr h3{break-after:avoid}
#pr .lxb.try{break-inside:avoid}
.popts{display:grid;grid-template-columns:1fr 1fr;gap:3px 10px;margin:4px 0}.popts>div{border:1px solid var(--line);border-radius:6px;padding:1px 8px}.popts .ol{display:inline-block;width:18px;font-weight:800;color:var(--lc)}
.punit{break-before:auto;margin-top:6px}.pbreak{break-before:page}
.phead{border-bottom:2.5px solid var(--lc);margin:14px 0 8px;padding-bottom:3px;break-after:avoid}.phead .k{color:var(--lc);font-weight:800;font-size:11.5px}.phead h2{font-size:19px;margin:0}
#pr .lxgoal{margin:2px 0 0;font-size:12px;color:var(--muted)}
.pref{font-size:11.5px;color:var(--muted);margin:2px 0 8px!important}
.pmorei{margin-bottom:8px}.pmorei>.k{font-size:11px;color:var(--lc);font-weight:800}
.pcover{height:200mm;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;break-after:page;border:3px double #444;border-radius:14px;padding:20mm}
.pcover .pc1{font-size:22px;font-weight:700;color:#555}.pcover .pc2{font-size:19px;font-weight:700;margin-top:24px;color:#777}
.pcover .pc3{font-size:32px;font-weight:800;line-height:1.5;margin:10px 0 14px}.pcover .pc6{font-size:20px;font-weight:800;color:#0f766e;border:2px solid #0f766e;border-radius:99px;padding:2px 22px;margin-bottom:18px}.pcover .pc4{font-size:15px;color:#666}
.pcover .pc5{margin-top:50px;font-size:16px;font-weight:700;border-top:1px solid #999;padding-top:12px}
.ptoc{break-after:page}.ptoc h2{font-size:22px;border-bottom:3px solid #333;padding-bottom:6px;margin:0 0 10px}
.ptoc ol{list-style:none;padding:0;margin:0}.ptoc li a{display:flex;gap:12px;padding:6px 4px;border-bottom:1px dotted #aaa;color:#1b1b1b;text-decoration:none;font-size:14.5px}
.ptoc li a span{flex:1}.ptoc li a em,.ptoch em{font-style:normal;color:#0f766e;font-size:12.5px;min-width:110px;text-align:center}.ptoc li a b,.ptoch b{min-width:40px;text-align:left;color:#555}
.ptoch{display:flex;gap:12px;font-size:12px;color:#666;font-weight:700;padding:0 4px 4px;border-bottom:1px solid #333}.ptoch span{flex:1}.ptoc li.tq a{font-weight:800}.pnote{color:#666;font-size:12px;margin-top:14px}
.pwm{margin:3px 0;padding-inline-start:18px}.pwm li{margin:2px 0}.pblank{color:#888}
.psol{break-inside:avoid;border-bottom:1px dashed #ccc;padding:4px 0 6px;font-size:12.5px}
.pmap{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px dotted #bbb;padding:3px 2px;break-inside:avoid}.pmap span{font-size:12.5px}
.pmark{color:#fff;font-size:1px;position:absolute}.psum{break-inside:avoid;margin-bottom:6px}.psum ul{margin:2px 0}
'''
FOOT = '<div style="font-size:9px;width:100%;text-align:center;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>'


with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx = b.new_context(viewport={'width': 900, 'height': 1200}); ctx.route('**/*', handler); pg = ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://app.local/index.html' + HASH); pg.wait_for_timeout(800)
    OUT = pg.evaluate(f"(()=>{{const L=LX.lessons['{LID}'];return {{core:L.pdf,review:L.pdfReview,bank:L.pdfBank}}}})()")
    pg.evaluate("([css])=>{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st)}", [CSS])
    n = pg.evaluate(f"LX.lessons['{LID}'].units.length")
    for part, fname in OUT.items():
        out = f'{root}/{fname}'; meta = dict(META)
        for rnd in (1, 2) if part == 'core' else (1,):
            pg.evaluate("([id,meta,part])=>{document.body.innerHTML='<div id=\"pr\" class=\"lx\" dir=\"rtl\">'+LX.renderPrint(id,meta,part)+'</div>'}", [LID, meta, part])
            pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(700)
            pg.pdf(path=out, format='A4', print_background=True, margin={'top': '12mm', 'bottom': '14mm', 'left': '12mm', 'right': '12mm'},
                   display_header_footer=True, header_template='<span></span>', footer_template=FOOT, outline=True)
            if part == 'core' and rnd == 1:
                import re as _re; txt = [_re.sub(r'[\u200e\u200f\u202a-\u202e\s]+', ' ', t) for t in subprocess.run(['pdftotext', '-layout', out, '-'], capture_output=True, text=True).stdout.split('\f')]
                pages = [next((j + 1 for j, t in enumerate(txt) if f'QQU{k}Q' in t), 0) for k in range(n + 2)]
                meta['pages'] = pages
        np = subprocess.run(['pdfinfo', out], capture_output=True, text=True).stdout
        print(part, fname, [l for l in np.split('\n') if l.startswith('Pages')], meta.get('pages', ''))
    print('errors', errs)
