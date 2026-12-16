from playwright.sync_api import sync_playwright
U='http://localhost:8765/quant-final/index.html'
def over(pg): return pg.evaluate("(()=>{const W=document.documentElement.clientWidth;return [...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>W+1||r.left<-1)&&!e.closest('.tw')}).map(e=>e.className+':'+e.textContent.slice(0,30)).slice(0,5)})()")
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,scheme in [(360,'dark'),(1280,'light')]:
        c=b.new_context(viewport={'width':w,'height':800},color_scheme=scheme);pg=c.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
        pg.goto(U);pg.wait_for_timeout(800);pg.screenshot(path=f'/tmp/qf_home_{w}.png',full_page=True);print(w,'home overflow',over(pg))
        # الكامل: أجب الكل صحيحاً عبر البيانات، مع خطأ واحد متعمد
        pg.click('[data-m=full]');pg.wait_for_timeout(200)
        items=pg.evaluate("DATA.items")
        for i,x in enumerate(items):
            k=x['a'] if i!=50 else (x['a']+1)%len(x['o'])
            pg.locator('.opt').nth(k).click()
            if i in (31,51,67): pg.screenshot(path=f'/tmp/qf_q{i}_{w}.png',full_page=True); o=over(pg); o and print('overflow q',i,o)
            if i<len(items)-1: pg.wait_for_timeout(330)
        pg.click('#fin');pg.wait_for_timeout(300)
        print(w,'score:',pg.inner_text('.score .big'))
        pg.screenshot(path=f'/tmp/qf_res_{w}.png',full_page=True)
        pg.click('#rw');pg.wait_for_timeout(200);print(w,'retry title',pg.inner_text('#ttl'),pg.inner_text('#prog'))
        pg.locator('.opt').nth(0).click();pg.wait_for_timeout(100);print(w,'feedback:',pg.inner_text('.fb')[:120]);pg.screenshot(path=f'/tmp/qf_fb_{w}.png',full_page=True)
        pg.click('#ex');pg.wait_for_timeout(200)
        # الاستكمال: ابدأ نموذجاً قصيراً، أجب 3، أعد التحميل
        pg.click('[data-m=short]');pg.wait_for_timeout(200)
        for i in range(3): pg.locator('.opt').nth(0).click();pg.wait_for_timeout(330)
        pg.reload();pg.wait_for_timeout(600);print(w,'resume:',pg.inner_text('#mRes')[:80])
        pg.click('#mRes');pg.wait_for_timeout(200);print(w,'timer',pg.inner_text('#tmr'),'prog',pg.inner_text('#prog'))
        pg.click('#gr');pg.wait_for_timeout(200);pg.screenshot(path=f'/tmp/qf_grid_{w}.png');pg.click('#cl')
        pg.click('#ex');pg.click('[data-m=topic]');pg.click('[data-t="6"]');pg.click('#goT');pg.wait_for_timeout(200);print(w,'topic:',pg.inner_text('#ttl'),pg.inner_text('#prog'))
        print(w,'errors',errs);c.close()
    b.close()
