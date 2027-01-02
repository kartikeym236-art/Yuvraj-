// usage (from engine/): node ../scripts/check.js KEY   -> prints "done" when every frame draws without errors
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const n = process.argv[2]; const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve('reels/' + n + '.html') + '?v=1'); await p.waitForTimeout(200);
  const r = await p.evaluate(() => { const out = []; for (let t = 0; t < REEL_DUR + 1.2; t += 0.1) { try { drawFrame(t); } catch (e) { out.push(t.toFixed(1) + ' ' + e.message); if (out.length > 3) break; } } return out; });
  if (r.length || errs.length) { console.log(r, errs); process.exitCode = 1; } else console.log('done');
  await b.close(); })();
