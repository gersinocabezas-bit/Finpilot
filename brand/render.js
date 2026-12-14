const { chromium } = require('playwright'); const fs = require('fs');
const ICONS = require('./icons.js');
const names = { ascent: ['A', 'Ascent', 'Rising line on navy, glowing mint'], spark: ['B', 'Pilot Spark', 'The AI sparkle on a bright gradient'], monogram: ['C', 'F-Arrow', 'Bold F that points forward, with a €'], compass: ['D', 'Compass', 'A pilot’s compass pointing up and right'] };
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1024, height: 1024 } });
  for (const [k, svg] of Object.entries(ICONS)) { fs.writeFileSync(k + '.svg', svg); await pg.setContent(`<body style="margin:0">${svg.replace('<svg ', '<svg width="1024" height="1024" ')}</body>`); await pg.screenshot({ path: k + '.png' }); }
  const card = (k) => `<div class="c"><div class="phone"><div class="ic">${ICONS[k]}</div><span>FinPilot</span></div><div class="ic small">${ICONS[k]}</div><h2>${names[k][0]} · ${names[k][1]}</h2><p>${names[k][2]}</p></div>`;
  const html = `<html><head><style>body{margin:0;background:#EEF3F1;font-family:Inter,Arial,sans-serif;padding:40px;color:#0C212B}h1{margin:0 0 6px;font-size:34px}.sub{color:#5A6E74;margin:0 0 30px;font-size:18px}
  .g{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.c{background:#fff;border-radius:28px;padding:24px;display:flex;flex-direction:column;align-items:center;gap:12px;box-shadow:0 8px 30px -10px rgba(12,33,43,.2)}
  .phone{background:linear-gradient(160deg,#1f3b6b,#6a3e8f 60%,#d07a5e);border-radius:24px;width:100%;padding:28px 0 18px;display:flex;flex-direction:column;align-items:center;gap:8px}.phone span{color:#fff;font-size:15px;font-weight:600;text-shadow:0 1px 2px rgba(0,0,0,.4)}
  .ic{width:150px;height:150px;border-radius:34px;overflow:hidden;box-shadow:0 10px 24px -8px rgba(0,0,0,.45)}.ic svg{width:100%;height:100%;display:block}.ic.small{width:60px;height:60px;border-radius:14px;box-shadow:none}
  h2{margin:6px 0 0;font-size:22px}p{margin:0;color:#5A6E74;font-size:15px;text-align:center}</style></head><body><h1>FinPilot 2 · app icon options</h1><p class="sub">Large: on a phone home screen. Small: how it looks in a list or notification.</p><div class="g">${Object.keys(ICONS).map(card).join('')}</div></body></html>`;
  await pg.setViewportSize({ width: 1400, height: 640 }); await pg.setContent(html); await pg.waitForTimeout(300);
  await pg.screenshot({ path: 'icon-options.png', fullPage: true }); await b.close();
})();
