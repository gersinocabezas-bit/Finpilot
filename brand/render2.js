const { chromium } = require('playwright'); const fs = require('fs');
const I = require('./icons2.js');
const FONT = '<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;600;700&display=block" rel="stylesheet">';
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1024, height: 1024 } });
  for (const [k, [, , , svg]] of Object.entries(I)) { fs.writeFileSync('r2-' + k + '.svg', svg); await pg.setContent(`<html><head>${FONT}</head><body style="margin:0">${svg.replace('<svg ', '<svg width="1024" height="1024" ')}</body></html>`, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready); await pg.screenshot({ path: 'r2-' + k + '.png' }); }
  const card = ([L, n, d, svg]) => `<div class="c"><div class="phone"><div class="ic">${svg}</div><span>FinPilot</span></div><div class="row"><div class="ic small">${svg}</div><div class="ic small dk">${svg}</div></div><h2>${L} · ${n}</h2><p>${d}</p></div>`;
  const html = `<html><head>${FONT}<style>body{margin:0;background:#F3F1EC;font-family:Inter,Arial,sans-serif;padding:44px;color:#0C212B}h1{margin:0 0 6px;font-size:34px;font-family:'Cormorant Garamond',serif;font-size:44px}.sub{max-width:none!important;text-align:left!important;color:#5A6E74;margin:0 0 30px;font-size:18px}
  .g{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}.c{background:#fff;border-radius:28px;padding:26px;display:flex;flex-direction:column;align-items:center;gap:12px;box-shadow:0 8px 30px -12px rgba(12,33,43,.2)}
  .phone{background:linear-gradient(160deg,#2b3a4f,#4f5d6e 55%,#8a8f94);border-radius:24px;width:100%;padding:30px 0 18px;display:flex;flex-direction:column;align-items:center;gap:8px}.phone span{color:#fff;font-size:15px;font-weight:600;text-shadow:0 1px 2px rgba(0,0,0,.4)}
  .ic{width:160px;height:160px;border-radius:36px;overflow:hidden;box-shadow:0 12px 26px -10px rgba(0,0,0,.55)}.ic svg{width:100%;height:100%;display:block}.row{display:flex;gap:12px}.ic.small{width:56px;height:56px;border-radius:13px;box-shadow:0 2px 6px rgba(0,0,0,.15)}
  h2{margin:6px 0 0;font-size:22px}p{margin:0;color:#5A6E74;font-size:15px;text-align:center;max-width:320px}</style></head><body><h1>FinPilot 2 · elegant icon options</h1><p class="sub">Round two: deep navy and emerald with champagne gold. Large: on a phone home screen. Small: in lists and notifications.</p><div class="g">${Object.values(I).map(card).join('')}</div></body></html>`;
  await pg.setViewportSize({ width: 1400, height: 900 }); await pg.setContent(html, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
  await pg.screenshot({ path: 'icon-options-2.png', fullPage: true }); await b.close();
})();
