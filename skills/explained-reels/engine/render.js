// usage: node render.js out.mp4 fps t0 t1   |  node render.js --stills dir t1,t2,...
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('file://' + path.join(__dirname, process.env.PAGE || 'index.html'));
  await p.evaluate(() => window.ready);
  const grab = async t => Buffer.from((await p.evaluate(t => { drawFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, t)).split(',')[1], 'base64');
  if (process.argv[2] === '--stills') {
    const dir = process.argv[3]; fs.mkdirSync(dir, { recursive: true });
    for (const t of process.argv[4].split(',').map(Number)) fs.writeFileSync(`${dir}/f_${t.toFixed(2)}.jpg`, await grab(t));
  } else {
    const [out, fps, t0, t1] = [process.argv[2], +process.argv[3], +process.argv[4], +process.argv[5]];
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n0 = Math.round(t0 * fps), n1 = Math.round(t1 * fps);
    for (let n = n0; n < n1; n++) { const buf = await grab(n / fps); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  if (errs.length) console.error('PAGE ERRORS:', errs.slice(0, 5));
  await b.close();
})();
