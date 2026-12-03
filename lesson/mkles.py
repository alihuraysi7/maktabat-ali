# يبني PDF الدرس الجديد من محرك «تعلّم»
import os,sys,mimetypes
exec(open('/tmp/mkpdf2.py').read().split("BANK =")[0])
from playwright.sync_api import sync_playwright
root='/home/claude/maktabat-ali/quant'; LID=sys.argv[1] if len(sys.argv)>1 else 'L6'
META={'course':'الأساليب الكمية في الإدارة','lec':'المحاضرة السادسة','title':'تقنيات التحليل الكمي في إدارة المخزون'}
def handler(route):
    u=route.request.url
    if 'fonts.googleapis.com' in u: return route.fulfill(body=FONTCSS,content_type='text/css')
    if u.startswith('http://app.local/__fonts/'):
        rel=u.split('__fonts/')[1];return route.fulfill(path=f'{FD}/{rel.split("/")[0]}/files/{rel.split("/")[1]}',content_type='font/woff2')
    if not u.startswith('http://app.local/'): return route.abort()
    q=u.split('http://app.local/')[1].split('#')[0].split('?')[0];fp=os.path.join(root,q or 'index.html')
    route.fulfill(path=fp,content_type=mimetypes.guess_type(fp)[0] or 'text/html') if os.path.exists(fp) else route.fulfill(status=404,body='')
CSS='''*{animation:none!important;transition:none!important}
html,body{background:#fff!important;margin:0!important;padding:0!important;font-size:14.5px}
#pr{max-width:none;margin:0;--lc:#0f766e;--c:#0f766e;--surface:#fff;--zebra:#f5f7fa;--line:#dbe1e9;--chip:#e9eef5;--ink:#1b2433;--muted:#5a6678;--accent-soft:#e2f2f0;--ok:#15803d;--ok-soft:#e4f4ea;--bad:#b91c1c;--bad-soft:#fbe9e9;--warn:#b45309;--warn-soft:#fdf2e2;color:#1b2433}
.lxb{break-inside:auto;box-shadow:none;font-size:14.5px;line-height:1.85;padding:10px 12px;margin-bottom:8px}
.lxb.ex,.lxb.build{break-inside:auto}
.lxsteps li,.lxfig,.lxcard,.lxerr,.lxq,.popts,.lxwhen,.lxst,.lxeb,h3,.lxtag{break-inside:avoid}h3,.lxst,.lxtag{break-after:avoid}
.lxfig svg{max-width:340px}
.punit{break-before:page}
.punit>.lxhead{border:0;border-bottom:3px solid var(--lc);border-radius:0;padding:0 0 6px;margin-bottom:10px}
.lxsol{display:block}.lxsol>summary{list-style:none}
details.lxsol:not([open])>*:not(summary){display:block}
.popts{display:grid;gap:5px;margin:6px 0}.popts>div{border:1px solid var(--line);border-radius:8px;padding:4px 10px}.popts .ol{display:inline-block;width:22px;font-weight:800;color:var(--lc)}
.pcover{height:200mm;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;break-after:page;border:3px double #444;border-radius:14px;padding:20mm}
.pcover .pc1{font-size:22px;font-weight:700;color:#555}.pcover .pc2{font-size:20px;font-weight:700;margin-top:30px;color:#777}
.pcover .pc3{font-size:34px;font-weight:800;line-height:1.5;margin:12px 0 30px}.pcover .pc4{font-size:16px;color:#666}
.pcover .pc5{margin-top:60px;font-size:17px;font-weight:700;border-top:1px solid #999;padding-top:12px}
.ptoc h2{font-size:24px;border-bottom:3px solid #333;padding-bottom:8px;margin:0 0 14px}
.ptoc ol{list-style:none;padding:0;margin:0}.ptoc li a{display:flex;justify-content:space-between;gap:12px;padding:7px 4px;border-bottom:1px dotted #aaa;color:#1b1b1b;text-decoration:none;font-size:15.5px}
.ptoc li a b{color:#555}.ptoc li.tq a{font-weight:800}.pnote{color:#666;font-size:13px;margin-top:16px}
.psol{break-inside:avoid;border-bottom:1px dashed #bbb;padding:6px 0 10px}.psol h3{font-size:16px;margin:4px 0}
'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=b.new_context(viewport={'width':900,'height':1200});ctx.route('**/*',handler);pg=ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://app.local/index.html#lec-6');pg.wait_for_timeout(600)
    pg.evaluate("""([id,meta,css])=>{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
      document.body.innerHTML='<div id="pr" class="wrap hue6 lx" dir="rtl">'+LX.renderPrint(id,meta)+'</div>';}""",[LID,META,CSS])
    pg.evaluate("document.fonts.ready");pg.wait_for_timeout(800)
    out=f'{root}/pdf/{LID}-learn.pdf'
    pg.pdf(path=out,format='A4',print_background=True,margin={'top':'14mm','bottom':'16mm','left':'12mm','right':'12mm'},display_header_footer=True,
      header_template='<span></span>',footer_template='<div style="font-size:9px;width:100%;text-align:center;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',outline=True)
    print(out,os.path.getsize(out),errs)
