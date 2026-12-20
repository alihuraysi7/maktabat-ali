const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [vw, w, h] of [['m', 360, 760], ['d', 1280, 900]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
    p.on('pageerror', e => errs.push(vw + ' PAGEERR ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_TUNNEL|ERR_PROXY|net::/.test(m.text())) errs.push(vw + ' ' + m.text()); });
    await p.goto('http://localhost:8811/acc-final/index.html'); await p.waitForTimeout(600);
    const ov = async tag => { const sw = await p.evaluate(() => document.documentElement.scrollWidth); if (sw > w) errs.push(`${vw} overflow ${tag} ${sw}`); };
    await ov('home'); await p.screenshot({ path: `/home/claude/work/shots/${vw}_home.png`, fullPage: vw === 'm' });
    // expected exam
    await p.click('[data-m="exp"]'); await p.waitForTimeout(200); await ov('exp q1');
    await p.screenshot({ path: `/home/claude/work/shots/${vw}_q.png` });
    for (let i = 0; i < 24; i++) { await p.click('.opt'); await p.click('#bNext'); await p.waitForTimeout(30); }
    await p.waitForTimeout(200); await ov('result');
    await p.screenshot({ path: `/home/claude/work/shots/${vw}_res.png`, fullPage: true });
    await p.click('#goEx'); await p.waitForTimeout(200);
    for (const btn of await p.$$('[data-s]')) await btn.click();
    await ov('exp ess'); await p.screenshot({ path: `/home/claude/work/shots/${vw}_expess.png`, fullPage: true });
    await p.click('#h'); await p.click('[data-m="prac"]'); await p.waitForTimeout(200);
    for (const btn of await p.$$('[data-s]')) await btn.click();
    await ov('prac'); await p.screenshot({ path: `/home/claude/work/shots/${vw}_prac.png`, fullPage: true });
    await p.click('#h'); await p.click('[data-m="ess"]'); for (const btn of await p.$$('[data-s]')) await btn.click(); await ov('ess');
    await p.click('#h'); await p.click('[data-m="course"]'); await p.click('.opt'); await p.waitForTimeout(100); await ov('course');
    await p.screenshot({ path: `/home/claude/work/shots/${vw}_course.png` });
  }
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
