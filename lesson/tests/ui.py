# فحص الواجهة لكل درس «تعلّم»: أخطاء JS، التمرير الجانبي على جوال 360px وعلى كمبيوتر 1280px،
# في وضع العرض العمودي لكل وحدة، ثم وضعي المراجعة والتدريب، وتجربة إجابة كل سؤال تدريب.
# التشغيل: python3 tests/ui.py [معرفات الدروس…]  (بدونها: كل الدروس)
import sys, os, re, glob, mimetypes
from playwright.sync_api import sync_playwright
R = '/home/claude/maktabat-ali'
APP = {'L': ('quant', lambda n: f'#lec-{n}'), 'M': ('math', lambda n: f'#l{n}'), 'S': ('stats', lambda n: f'#unit-{n}'), 'A': ('acc', lambda n: f'#/lec/{n}')}
ids = sys.argv[1:] or sorted(os.path.basename(f)[:-3] for f in glob.glob('/home/claude/lesson/[LMSA][0-9]*.js') if '_' not in f)

def handler(root):
    def h(route):
        u = route.request.url
        if not u.startswith('http://app.local/'): return route.fulfill(status=200, body='', content_type='text/css')
        q = u.split('http://app.local/')[1].split('#')[0].split('?')[0]; fp = os.path.join(root, q or 'index.html')
        route.fulfill(path=fp, content_type=mimetypes.guess_type(fp)[0] or 'text/html') if os.path.exists(fp) else route.fulfill(status=404, body='')
    return h

PROBE = """(w)=>{const out=[];document.querySelectorAll('#lxroot *, .lx *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>w+1||r.left<-1)){
  let p=e.parentElement,inScroll=false;while(p){const cs=getComputedStyle(p);if(/(auto|scroll)/.test(cs.overflowX)&&p.scrollWidth>p.clientWidth){inScroll=true;break}p=p.parentElement}
  if(!inScroll)out.push((e.className||e.tagName)+':'+(e.textContent||'').trim().slice(0,40)+' ['+Math.round(r.left)+','+Math.round(r.right)+']')}});
  return {sw:document.documentElement.scrollWidth,bad:[...new Set(out)].slice(0,6)}}"""
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for lid in ids:
        app, hs = APP[lid[0]]; n = int(lid[1:])
        for W in (360, 1280):
            ctx = b.new_context(viewport={'width': W, 'height': 800}); ctx.route('**/*', handler(f'{R}/{app}')); pg = ctx.new_page()
            errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto('http://app.local/index.html' + hs(n)); pg.wait_for_timeout(700)
            pg.evaluate("localStorage.clear()")
            ok = pg.evaluate(f"!!(window.LX&&LX.lessons['{lid}'])")
            if not ok: print(lid, W, 'الدرس غير محمّل'); bad += 1; ctx.close(); continue
            nu = pg.evaluate(f"LX.lessons['{lid}'].units.length")
            pg.evaluate(f"(()=>{{let r=document.getElementById('lxroot');if(!r){{r=document.createElement('div');r.id='lxroot';document.body.prepend(r)}}LX.render('{lid}',r)}})()"); pg.wait_for_timeout(200)
            if pg.locator('.lxview button[data-v=all]').count(): pg.locator('.lxview button[data-v=all]').first.click(); pg.wait_for_timeout(150)
            issues = []
            for u in range(nu):
                pg.locator('.lxunits button').nth(u).click(); pg.wait_for_timeout(150)
                pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                # أجب عن كل سؤال تدريب بالخيار الأول ثم اعرض الحل، لاختبار مسارات التغذية الراجعة
                pg.evaluate("document.querySelectorAll('[data-mc]').forEach(b=>b.click())")
                pg.evaluate("document.querySelectorAll('.lxopts button:first-child').forEach(b=>b.click())"); pg.wait_for_timeout(80)
                r = pg.evaluate(PROBE, W)
                if r['bad'] or r['sw'] > W + 1: issues.append((u + 1, r['sw'], r['bad']))
            for mode in ('review', 'practice'):
                bt = pg.locator(f'.lxmodes button[data-m={mode}]')
                if bt.count():
                    bt.first.click(); pg.wait_for_timeout(200)
                    pg.evaluate("document.querySelectorAll('.lxopts button:first-child').forEach(b=>b.click())")
                    r = pg.evaluate(PROBE, W)
                    if r['bad'] or r['sw'] > W + 1: issues.append((mode, r['sw'], r['bad']))
            status = 'سليم' if not issues and not errs else 'مشكلة'
            if issues or errs: bad += 1
            print(lid, W, status, errs[:3], issues[:4])
            ctx.close()
    b.close()
print('مجموع المشكلات:', bad)
