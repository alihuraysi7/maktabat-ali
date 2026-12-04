# لقطة لوحدة من درس على عرض الجوال: python3 tests/shot.py M1 0 out.png [width]
import sys, os, mimetypes
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(__file__))
R='/home/claude/maktabat-ali'; lid, u, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]; W=int(sys.argv[4]) if len(sys.argv)>4 else 360
APP={'L':('quant','#lec-'),'M':('math','#l'),'S':('stats','#unit-'),'A':('acc','#/lec/')}[lid[0]]
def h(route):
    url=route.request.url
    if not url.startswith('http://app.local/'): return route.fulfill(status=200,body='',content_type='text/css')
    q=url.split('http://app.local/')[1].split('#')[0].split('?')[0]; fp=os.path.join(R,APP[0],q or 'index.html')
    route.fulfill(path=fp,content_type=mimetypes.guess_type(fp)[0] or 'text/html') if os.path.exists(fp) else route.fulfill(status=404,body='')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=b.new_context(viewport={'width':W,'height':900},device_scale_factor=1); c.route('**/*',h); pg=c.new_page()
    pg.goto('http://app.local/index.html'+APP[1]+lid[1:]); pg.wait_for_timeout(700)
    pg.evaluate(f"(()=>{{let r=document.getElementById('lxroot');if(!r){{r=document.createElement('div');r.id='lxroot';document.body.prepend(r)}}LX.render('{lid}',r)}})()")
    pg.locator('.lxview button[data-v=all]').first.click(); pg.wait_for_timeout(100)
    pg.locator('.lxunits button').nth(u).click(); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
    el=pg.locator('#lxroot'); el.screenshot(path=out); b.close()
