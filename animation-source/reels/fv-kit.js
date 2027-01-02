// Flat-vector kit (reference look): soft shading, cream outlines, faces, dark warm rooms, grain.
const GY = 1600;
const SK = '#c99a7c', SK2 = '#b07f64';
function camK(cx, cy, z) { ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-cx, -cy); }
const loglerp = (a, b, p) => Math.exp(lerp(Math.log(a), Math.log(b), p));
const osc = (t, f = 1, ph = 0) => Math.sin(t * f + ph);

// ---------- texture, grain, light ----------
let NOISE = null;
function noisePat() {
  if (NOISE) return NOISE; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const d = x.createImageData(256, 256);
  for (let i = 0; i < 256 * 256; i++) { const v = (rnd(i * 1.37) * 255) | 0; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
  x.putImageData(d, 0, 0); NOISE = c; return c;
}
function texture(a = .1) { ctx.save(); ctx.clip(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = ctx.createPattern(noisePat(), 'repeat'); ctx.fillRect(-4000, -4000, 9000, 9000); ctx.restore(); }
function grain(a = .06) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'overlay'; const p = ctx.createPattern(noisePat(), 'repeat'); const o = (T * 30 | 0) * 37 % 256; ctx.translate(-o, -(o * 3 % 256)); ctx.fillStyle = p; ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore(); }
function vignette(a = .55) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 1150, 380, 540, 1150, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function wash(col) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function softGlow(x, y, r, a, rgb = '255,214,150') { if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.5, `rgba(${rgb},${a * .3})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
function floorPool(x, y, rx, a, rgb) { ctx.save(); ctx.translate(x, y); ctx.scale(1, .16); softGlow(0, 0, rx, a, rgb); ctx.restore(); }
function cone(x, y0, y1, w0, w1, a, rgb = '255,214,150') { ctx.save(); const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},${a * .15})`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w0, y0); ctx.lineTo(x + w0, y0); ctx.lineTo(x + w1, y1); ctx.lineTo(x - w1, y1); ctx.closePath(); ctx.fill(); ctx.restore(); }
function dust(x0, x1, y0, y1, n, t, a = .5) { ctx.save(); for (let i = 0; i < n; i++) { const x = x0 + ((rnd(i) * (x1 - x0) + t * 8 * (rnd(i + 3) - .5)) % (x1 - x0) + (x1 - x0)) % (x1 - x0), y = y0 + ((rnd(i + 9) * (y1 - y0) - t * 12 * rnd(i + 4)) % (y1 - y0) + (y1 - y0)) % (y1 - y0); ctx.globalAlpha = a * (.3 + .7 * Math.abs(Math.sin(t + i))); ctx.fillStyle = '#fff2d0'; circle(x, y, 1.5 + rnd(i + 2) * 2); ctx.fill(); } ctx.restore(); }
// layer dissolve within a scene
let LCV2 = null;
function layer(a, fn) { if (a <= 0) return; if (a >= 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); fn(); ctx.restore(); return; }
  if (!LCV2) { LCV2 = document.createElement('canvas'); LCV2.width = W; LCV2.height = H; } const main = ctx; ctx = LCV2.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H); ctx.save(); fn(); ctx.restore(); ctx = main;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(LCV2, 0, 0); ctx.restore(); }

// ---------- fire & smoke ----------
function flame(x, y, h, t, i = 0) {
  const f = 1 + .12 * Math.sin(t * 11 + i * 2.3) + .08 * Math.sin(t * 17 + i), w = h * .42, sx = Math.sin(t * 6 + i) * h * .08;
  ctx.save(); ctx.translate(x, y); ctx.scale(1, f);
  for (const [k, c] of [[1, '#c2452a'], [.72, '#e8842e'], [.42, '#f6c65a']]) { ctx.beginPath(); ctx.moveTo(-w * k, 0); ctx.bezierCurveTo(-w * k, -h * k * .5, sx - w * k * .2, -h * k * .7, sx, -h * k); ctx.bezierCurveTo(sx + w * k * .2, -h * k * .7, w * k, -h * k * .5, w * k, 0); ctx.quadraticCurveTo(0, w * k * .4, -w * k, 0); ctx.fillStyle = c; ctx.fill(); }
  ctx.restore();
}
function fireRow(x0, x1, y, h, t, n = 8, a = 1) { ctx.save(); ctx.globalAlpha *= a; softGlow((x0 + x1) / 2, y - h * .4, (x1 - x0) * .7, .35, '255,120,50'); for (let i = 0; i < n; i++) flame(x0 + (i + .5) * (x1 - x0) / n + Math.sin(i * 7) * 14, y, h * (.6 + rnd(i + 11) * .6), t, i); ctx.restore(); }
function smoke(x, y, t, n = 10, spread = 160, a = .4, rise = 60) { ctx.save(); for (let i = 0; i < n; i++) { const k = ((t * .25 + rnd(i)) % 1); const px = x + (rnd(i + 5) - .5) * spread + k * 60 * (rnd(i + 2) - .3), py = y - k * rise * 10; ctx.globalAlpha = a * Math.sin(k * Math.PI); ctx.fillStyle = '#4a4648'; circle(px, py, 40 + k * 110); ctx.fill(); } ctx.restore(); }
function embers(x0, x1, y0, y1, n, t) { ctx.save(); for (let i = 0; i < n; i++) { const k = (t * (.2 + rnd(i) * .3) + rnd(i + 7)) % 1; const x = x0 + rnd(i + 3) * (x1 - x0) + Math.sin(t * 2 + i) * 20, y = y1 - k * (y1 - y0); ctx.globalAlpha = Math.sin(k * Math.PI); ctx.fillStyle = '#ffb45a'; circle(x, y, 2 + rnd(i) * 3); ctx.fill(); } ctx.restore(); }
function rain(t, a = .5, slant = .25) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); stroke(`rgba(190,205,230,${a})`, 2); for (let i = 0; i < 140; i++) { const x = (rnd(i) * 1400 + t * 300 * slant) % 1400 - 160, y = (rnd(i + 50) * 2100 + t * (1300 + rnd(i) * 500)) % 2100 - 100; line(x, y, x - 40 * slant, y - 40); } ctx.restore(); }
function bolt(x, y, len, seed, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = '#cfe0ff'; ctx.shadowBlur = 30; stroke('#eef4ff', 6); ctx.beginPath(); ctx.moveTo(x, y); let px = x, py = y; for (let i = 1; i <= 8; i++) { px += (rnd(seed + i) - .5) * 120; py += len / 8; ctx.lineTo(px, py); } ctx.stroke(); ctx.restore(); }

// ---------- generic environments ----------
function wallBG(c1 = '#191b20', c2 = '#23262d', y1 = GY) { const g = ctx.createLinearGradient(0, -400, 0, y1); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 7000, y1 + 3000); ctx.fillStyle = 'rgba(255,255,255,.025)'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.ellipse(-800 + rnd(i + 3) * 2600, -100 + rnd(i + 17) * 1600, 40 + rnd(i) * 60, 14 + rnd(i + 5) * 14, 0, 0, 7); ctx.fill(); } }
function floorBG(col = '#2a2420', y = GY, boards = true) { ctx.fillStyle = col; ctx.fillRect(-3000, y, 7000, 3000); stroke('rgba(230,226,216,.35)', 3); line(-3000, y, 4000, y); if (boards) { stroke('rgba(230,226,216,.05)', 3); for (let i = 0; i < 40; i++) line(-1800 + i * 110, y, -2400 + i * 150, y + 900); } }
function checkerFloor(y = GY, c1 = '#2a2c34', c2 = '#1d1f25') { ctx.fillStyle = c2; ctx.fillRect(-3000, y, 7000, 3000); for (let r = 0; r < 14; r++) for (let i = -30; i < 40; i++) if ((r + i) % 2 === 0) { const y0 = y + r * r * 6 + r * 30, y1 = y + (r + 1) * (r + 1) * 6 + (r + 1) * 30, sp0 = 80 + r * 16, sp1 = 80 + (r + 1) * 16; ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(540 + (i) * sp0 - 540 * 0, y0); ctx.lineTo(540 + (i + 1) * sp0, y0); ctx.lineTo(540 + (i + 1) * sp1, y1); ctx.lineTo(540 + i * sp1, y1); ctx.closePath(); ctx.fill(); } stroke('rgba(230,226,216,.3)', 3); line(-3000, y, 4000, y); }
function hangLamp(x, y, t, a = 1, len = 900) { stroke('rgba(230,226,216,.6)', 3); line(x, y - len, x, y - 80); ctx.beginPath(); ctx.moveTo(x - 70, y); ctx.quadraticCurveTo(x, y - 110, x + 70, y); ctx.closePath(); fillOut('#3a3836', 3); if (a > 0) { cone(x, y, GY + 40, 60, 380, .2 * a); ctx.fillStyle = '#ffe9bf'; ctx.beginPath(); ctx.ellipse(x, y, 56, 9, 0, 0, 7); ctx.fill(); softGlow(x, y + 10, 160, .35 * a); floorPool(x, GY + 30, 420, .3 * a); } }
function roundWindow(x, y, r, t, o = {}) {
  ctx.save(); circle(x, y, r); ctx.clip();
  const sg = ctx.createLinearGradient(0, y - r, 0, y + r); sg.addColorStop(0, o.sky1 || '#10131c'); sg.addColorStop(1, o.sky2 || '#272c3c'); ctx.fillStyle = sg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  if (o.sun) { softGlow(x - r * .2, y + r * .2, r * 1.2, .6, '255,200,120'); ctx.fillStyle = '#ffd68a'; circle(x - r * .2, y + r * .25, r * .22); ctx.fill(); }
  else { ctx.fillStyle = '#c9c9c4'; circle(x + r * .42, y - r * .52, r * .1); ctx.fill(); softGlow(x + r * .42, y - r * .52, r * .5, .2, '220,220,230'); }
  if (o.fire) { softGlow(x, y + r, r * 1.4, .7 * o.fire, '255,110,40'); }
  for (let i = 0; i < 10; i++) { const bx = x - r + i * r * .21, bh = r * (.45 + rnd(i + 30) * .9); ctx.fillStyle = '#0c0e14'; ctx.fillRect(bx, y + r - bh, r * .19, bh); for (let k = 0; k < 6; k++) if (rnd(i * 9 + k) > .6) { ctx.fillStyle = '#d9a35a'; ctx.fillRect(bx + r * .03 + (k % 2) * r * .08, y + r - bh + r * .08 + (k >> 1) * r * .14, r * .03, r * .05); } }
  if (o.fire) fireRow(x - r, x + r, y + r, r * .5, t, 7, o.fire);
  ctx.restore(); circle(x, y, r); stroke('rgba(230,226,216,.8)', 4); ctx.stroke(); circle(x, y, r + 14); stroke('rgba(230,226,216,.25)', 3); ctx.stroke();
}
function sunrise(t, walker, o = {}) {
  const g = ctx.createLinearGradient(0, -200, 0, GY); g.addColorStop(0, '#2a3456'); g.addColorStop(.7, '#b98a68'); g.addColorStop(1, '#e8b878'); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8000, 8000);
  softGlow(560, GY - 120, 800, .55, '255,210,140'); ctx.fillStyle = '#ffe2a8'; circle(560, GY - 90, 90); ctx.fill();
  for (const [px, py, hw, c] of [[-200, 900, 620, '#5a5a78'], [560, 760, 720, '#6a6a86'], [1400, 880, 620, '#5a5a78']]) { ctx.beginPath(); ctx.moveTo(px - hw, GY); ctx.lineTo(px, py); ctx.lineTo(px + hw, GY); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); stroke('rgba(230,226,216,.2)', 2); ctx.stroke(); }
  if (o.extra) o.extra();
  ctx.fillStyle = '#3a2f2a'; ctx.fillRect(-3000, GY - 40, 8000, 3000); stroke('rgba(230,226,216,.35)', 3); line(-3000, GY - 40, 5000, GY - 40);
  walker();
}
// title card like the reference: small italic serif line + big condensed caps in a cool-to-warm gradient
function titleCard(small, big, a, y = 560, t = 0) {
  if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 16;
  ctx.font = `italic 500 74px Georgia, 'Times New Roman', serif`; ctx.fillStyle = '#e9e2d4'; ctx.fillText(small, 540, y);
  ctx.font = `800 118px 'Oswald', 'Bebas Neue', Impact, 'Arial Narrow', sans-serif`; const w = ctx.measureText(big).width;
  const g = ctx.createLinearGradient(540 - w / 2, 0, 540 + w / 2, 0); g.addColorStop(0, '#9fb4c8'); g.addColorStop(.55, '#d9c6a8'); g.addColorStop(1, '#d26a4e'); ctx.fillStyle = g; ctx.fillText(big, 540, y + 122);
  ctx.shadowBlur = 0; stroke('rgba(230,226,216,.5)', 2); line(540 - w / 2, y + 150, 540 + w / 2, y + 150); ctx.fillStyle = '#c4473a'; ctx.fillRect(536, y + 146, 8, 8);
  ctx.restore();
}

// ---------- characters ----------
// toon(t, x, y, o): feet at y, facing right. Options:
//  s, flip, a, walk (phase), sit (0/1), kneel, lean, la/ra [upper, lower] (0 down, + forward), itemL/itemR
//  top: 'hoodie'|'shirt'|'jacket'|'robe'|'tunic'|'dress', col, col2, pants, shoes, trim, tie, belt
//  skin, hair: 'short'|'bun'|'long'|'bald'|'side'|'curly', hairCol, beard (colour), crown, helmet, hat
//  mood: 'smile'|'calm'|'sad'|'angry'|'shock'|'worry', eyes: 'closed'|'half', look [dx,dy], talk (0..1), tears (0..1), brows, tilt, hs (head scale), cape (colour)
function faceHead(t, o) {
  const r = 58, skin = o.skin || SK, skin2 = o.skin2 || SK2, hc = o.hairCol || '#2b2420';
  ctx.save(); ctx.rotate(o.tilt || 0); ctx.scale(o.hs || 1, o.hs || 1);
  if (o.hair === 'long') { ctx.beginPath(); ctx.moveTo(-50, -20); ctx.quadraticCurveTo(-74, 60, -48, 118); ctx.lineTo(10, 110); ctx.quadraticCurveTo(-10, 60, -6, 0); ctx.closePath(); fillOut(hc, LW); }
  if (o.hair === 'bun') { circle(-46, -40, 24); fillOut(hc, LW); }
  circle(0, 0, r); const g = ctx.createRadialGradient(20, -22, 8, 0, 0, r); g.addColorStop(0, o.skinHi || '#d7a98a'); g.addColorStop(1, skin2); fillOut(g, LW);
  // hair caps
  const cap = (a0, a1, fx, fy) => { ctx.beginPath(); ctx.arc(0, 0, r + 3, a0, a1); ctx.quadraticCurveTo(fx + 18, fy - 8, fx, fy); ctx.quadraticCurveTo(4, fy - 10, -10, fy + 6); ctx.quadraticCurveTo(-26, fy + 20, -40, 14); ctx.closePath(); fillOut(hc, LW); };
  if (o.hair === 'short' || !o.hair) cap(Math.PI * .86, Math.PI * 1.83, 20, -26);
  if (o.hair === 'curly') { for (const [dx, dy, rr2] of [[-40, -20, 24], [-20, -46, 26], [10, -54, 24], [36, -40, 20], [-50, 8, 20]]) { circle(dx, dy, rr2); fillOut(hc, 2.5); } }
  if (o.hair === 'bun' || o.hair === 'long') { ctx.beginPath(); ctx.arc(0, 0, r + 3, Math.PI * .8, Math.PI * 1.9); ctx.quadraticCurveTo(40, -30, 18, -30); ctx.quadraticCurveTo(-10, -20, -30, 10); ctx.quadraticCurveTo(-46, 30, -56, 20); ctx.closePath(); fillOut(hc, LW); }
  if (o.hair === 'side') { ctx.beginPath(); ctx.arc(0, 0, r + 3, Math.PI * .85, Math.PI * 1.25); ctx.quadraticCurveTo(-20, -10, -30, 16); ctx.closePath(); fillOut(hc, LW); }
  // ear
  ctx.beginPath(); ctx.ellipse(-12, 8, 11, 15, 0, 0, 7); fillOut(skin, 2.5); stroke(skin2, 2.5); ctx.beginPath(); ctx.arc(-12, 8, 6, -1, 1.6); ctx.stroke();
  if (o.beard) { ctx.beginPath(); ctx.moveTo(-2, 0); ctx.quadraticCurveTo(0, 46, 20, 64); ctx.quadraticCurveTo(38, 80, 52, 50); ctx.quadraticCurveTo(62, 34, 58, 22); ctx.quadraticCurveTo(44, 30, 30, 28); ctx.quadraticCurveTo(12, 24, 8, 0); ctx.closePath(); fillOut(o.beard, 2.5); stroke('rgba(230,226,216,.3)', 1.5); for (let i = 0; i < 5; i++) line(14 + i * 7, 36 + i, 18 + i * 7, 58 - i * 2); }
  ctx.fillStyle = 'rgba(230,120,110,.2)'; circle(32, 18, 10); ctx.fill();
  const mood = o.mood || 'smile', [lx, ly] = o.look || [0, 0];
  const eyeY = -2;
  if (o.eyes === 'closed') { stroke('#1d1a19', 3.5); ctx.beginPath(); ctx.arc(32, eyeY - 2, 8, .25, Math.PI - .25); ctx.stroke(); }
  else if (o.eyes === 'half' || mood === 'calm') { ctx.fillStyle = '#1d1a19'; ctx.beginPath(); ctx.ellipse(32 + lx, eyeY + 2 + ly, 6.5, 5, 0, 0, Math.PI); ctx.fill(); stroke('#1d1a19', 3); line(24 + lx, eyeY + 1 + ly, 40 + lx, eyeY + 1 + ly); }
  else { const big = mood === 'shock' ? 1.25 : 1; ctx.fillStyle = '#1d1a19'; ctx.beginPath(); ctx.ellipse(32 + lx, eyeY + ly, 6.5 * big, 9 * big, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; circle(34 + lx, eyeY - 4 + ly, 2.2); ctx.fill(); stroke('#1d1a19', 2.5); line(37 + lx, eyeY - 7 + ly, 43 + lx, eyeY - 11 + ly); }
  // brows
  const br = o.brows ?? (mood === 'shock' ? 1 : 0); stroke(o.browCol || hc, 4); ctx.beginPath();
  if (mood === 'angry') { ctx.moveTo(22, -24); ctx.lineTo(42, -14); }
  else if (mood === 'sad' || mood === 'worry') { ctx.moveTo(22, -16); ctx.quadraticCurveTo(32, -24, 42, -24); }
  else { ctx.moveTo(22, -17 - br * 6); ctx.quadraticCurveTo(32, -23 - br * 8, 42, -18 - br * 5); }
  ctx.stroke();
  // nose
  ctx.fillStyle = skin; circle(57, 9, 8); ctx.fill(); stroke(OUT, 2.5); ctx.beginPath(); ctx.arc(57, 9, 8, -1.2, 1.5); ctx.stroke();
  // mouth
  const talk = o.talk > 0 ? Math.max(0, Math.sin(t * 19)) * o.talk : 0;
  if (!o.beard || true) {
    if (mood === 'shock') { ctx.fillStyle = '#5a2a2a'; ctx.beginPath(); ctx.ellipse(38, 32, 7, 10, 0, 0, 7); ctx.fill(); }
    else if (talk > .08) { ctx.fillStyle = '#5a2a2a'; ctx.beginPath(); ctx.ellipse(38, 30, 7, 2 + 8 * talk, 0, 0, 7); ctx.fill(); }
    else if (mood === 'sad' || mood === 'worry') { stroke('#5a2a2a', 3); ctx.beginPath(); ctx.arc(38, 38, 8, Math.PI + .5, -.5); ctx.stroke(); }
    else if (mood === 'angry') { ctx.fillStyle = '#5a2a2a'; rr(28, 26, 20, 8, 3); ctx.fill(); }
    else { stroke('#5a2a2a', 3); ctx.beginPath(); ctx.arc(36, 22, 9, .35, Math.PI - .9); ctx.stroke(); }
  }
  if (o.tears > 0) { ctx.save(); ctx.globalAlpha *= o.tears; for (let i = 0; i < 2; i++) { const k = (t * 1.4 + i * .5) % 1; ctx.fillStyle = '#8fc4e8'; ctx.beginPath(); ctx.ellipse(30, 10 + k * 60, 4, 6, 0, 0, 7); ctx.fill(); } stroke('rgba(143,196,232,.7)', 3); line(30, 6, 30, 26); ctx.restore(); }
  if (o.glasses) { stroke('#d8d4ca', 3); circle(32, -2, 12); ctx.stroke(); line(20, -4, -4, -2); }
  if (o.crown) { ctx.save(); ctx.translate(2, -50); ctx.rotate(-.08); ctx.beginPath(); ctx.moveTo(-46, 14); ctx.lineTo(-50, -34); ctx.lineTo(-26, -8); ctx.lineTo(-4, -44); ctx.lineTo(18, -8); ctx.lineTo(44, -34); ctx.lineTo(42, 14); ctx.closePath(); const cg = ctx.createLinearGradient(0, -40, 0, 14); cg.addColorStop(0, '#f4d27a'); cg.addColorStop(1, '#b8862e'); fillOut(cg, 2.5); for (const [gx, gc] of [[-24, '#b8323a'], [0, '#3a6ab8'], [22, '#b8323a']]) { circle(gx, 2, 5); fillOut(gc, 1.5); } for (const [px, py] of [[-50, -34], [-4, -44], [44, -34]]) { circle(px, py, 5); fillOut('#f4d27a', 1.5); } ctx.restore(); }
  if (o.helmet) { ctx.beginPath(); ctx.arc(0, -4, r + 6, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); fillOut(o.helmet, LW); rr(-62, -12, 124, 12, 4); fillOut(o.helmet, 2.5); stroke('rgba(230,226,216,.4)', 2); line(0, -64, 0, -12); }
  if (o.hat === 'minister') { rr(-44, -96, 88, 50, 8); fillOut(o.hatCol || '#3a2e4a', 2.5); rr(-56, -54, 112, 14, 6); fillOut(o.hatCol || '#3a2e4a', 2.5); ctx.fillStyle = '#c9a24a'; ctx.fillRect(-44, -66, 88, 6); }
  ctx.restore();
}
function toon(t, x, y, o = {}) {
  const s = o.s || 1; ctx.save(); ctx.translate(x, y);
  if (!o.noShadow) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(o.sit ? 60 * s : 0, 0, 120 * s, 16 * s, 0, 0, 7); ctx.fill(); }
  ctx.scale(s * (o.flip ? -1 : 1), s); ctx.globalAlpha *= (o.a ?? 1);
  const col = o.col || '#5d677c', col2 = o.col2 || shadeC(col), pants = o.pants || '#2f3545', top = o.top || 'hoodie';
  const ph = o.walk; const sw = ph != null ? Math.sin(ph) * .4 : 0; const bob = ph != null ? -Math.abs(Math.cos(ph)) * 6 : 0;
  const sit = o.sit || 0, kneel = o.kneel || 0, hipY = -215 + bob + sit * 50 + kneel * 70;
  const long = top === 'robe' || top === 'dress';
  // cape behind
  if (o.cape) { const fl = Math.sin(t * 2.2) * 12 + (o.wind || 0) * Math.sin(t * 9) * 16; ctx.beginPath(); ctx.moveTo(-40, hipY - 136); ctx.quadraticCurveTo(-110 - fl, hipY - 20, -96 - fl * 1.6 - (o.wind || 0) * 60, -6); ctx.lineTo(34, -6); ctx.quadraticCurveTo(30, hipY - 60, 36, hipY - 136); ctx.closePath(); fillOut(o.cape, LW); texture(.14); }
  const shoe = (fx, fy) => { rr(fx - 22, fy - 22, 60, 24, 11); fillOut(o.shoes || '#2c2f38', 2.5); stroke('rgba(230,226,216,.6)', 2); line(fx - 16, fy, fx + 32, fy); };
  const leg = (dx, a) => {
    let k, f;
    if (sit) { k = [dx + 100, hipY + 6]; f = [dx + 102, -14]; }
    else if (kneel) { k = [dx + 70, -26]; f = [dx - 40, -14]; }
    else { k = [dx + Math.sin(a) * 100, hipY + Math.cos(a) * 100]; f = [k[0] + Math.sin(a * .3) * 100, Math.min(-14, k[1] + 100)]; }
    if (!long || sit) limb([[dx, hipY], k, f], 36, pants); shoe(f[0], f[1] + 10);
  };
  const arm = (a, item, front) => { const S = [front ? 14 : -4, hipY - 126]; const e = [S[0] + Math.sin(a[0]) * 80, S[1] + Math.cos(a[0]) * 80], h = [e[0] + Math.sin(a[1]) * 72, e[1] + Math.cos(a[1]) * 72]; limb([S, e, h], 30, front ? col : col2); if (o.cuff) { circle(h[0] - Math.sin(a[1]) * 14, h[1] - Math.cos(a[1]) * 14, 17); fillOut(o.cuff, 2); } circle(h[0], h[1], 15); fillOut(o.skin || SK, 2.5); if (item) { ctx.save(); ctx.translate(h[0], h[1]); item(a); ctx.restore(); } };
  arm(o.la || [-.1 - sw * .6, -.05 - sw * .6], o.itemL, false);
  leg(-6, -sw * .9); leg(8, sw * .9);
  ctx.save(); ctx.translate(0, hipY); ctx.rotate(o.lean || 0);
  // body
  const bot = long ? (sit ? 40 : -hipY - 30) : (top === 'tunic' ? 60 : 12);
  ctx.beginPath(); ctx.moveTo(-50, -140); ctx.quadraticCurveTo(-66, -70, long ? -70 - (sit ? 0 : 20) : -58, bot); ctx.quadraticCurveTo(0, bot + 14, long ? 72 + (sit ? 0 : 20) : 60, bot); ctx.quadraticCurveTo(68, -70, 48, -140); ctx.quadraticCurveTo(0, -156, -50, -140); ctx.closePath();
  const tg = ctx.createLinearGradient(-50, 0, 50, 0); tg.addColorStop(0, col2); tg.addColorStop(1, col); ctx.fillStyle = tg; ctx.fill(); texture(.16); stroke(OUT, LW); ctx.stroke();
  if (o.trim) { stroke(o.trim, 10); line(6, -134, 8, bot - 4); stroke(OUT, 1.5); line(1, -134, 3, bot - 4); line(11, -134, 13, bot - 4); }
  if (o.belt) { rr(-60, -26, 122, 16, 4); fillOut(o.belt, 2); }
  if (top === 'hoodie') { stroke('rgba(230,226,216,.35)', 2); ctx.beginPath(); ctx.moveTo(-40, -34); ctx.quadraticCurveTo(8, -24, 50, -34); ctx.stroke(); line(22, -128, 24, -96); line(34, -128, 38, -98); }
  if (top === 'shirt' || top === 'jacket') { ctx.beginPath(); ctx.moveTo(4, -144); ctx.lineTo(24, -110); ctx.lineTo(42, -144); ctx.closePath(); fillOut(o.shirt || '#e6e2d8', 2); if (o.tie) { ctx.beginPath(); ctx.moveTo(20, -128); ctx.lineTo(30, -128); ctx.lineTo(34, -60); ctx.lineTo(25, -48); ctx.lineTo(16, -60); ctx.closePath(); fillOut(o.tie, 2); } }
  if (top === 'jacket') { stroke(OUT, 2.5); line(4, -144, 18, -70); line(44, -144, 30, -70); }
  if (o.ermine) { ctx.beginPath(); ctx.ellipse(0, -140, 66, 28, 0, 0, 7); fillOut('#eee8dc', 2.5); ctx.fillStyle = '#1d1a19'; for (let i = 0; i < 7; i++) { rr(-48 + i * 16, -146 + (i % 2) * 10, 4, 8, 2); ctx.fill(); } }
  rr(-6, -164, 30, 34, 8); fillOut(o.skin || SK, 2.5);
  if (top === 'hoodie') { ctx.beginPath(); ctx.ellipse(-12, -144, 52, 22, -.1, 0, 7); fillOut(col2, LW); }
  ctx.translate(16, -206); faceHead(t, o);
  ctx.restore();
  arm(o.ra || [.1 + sw * .6, .05 + sw * .6], o.itemR, true);
  ctx.restore();
}
function shadeC(c) { const n = parseInt(c.slice(1), 16); const f = .8; return `rgb(${(n >> 16) * f | 0},${((n >> 8) & 255) * f | 0},${(n & 255) * f | 0})`; }
const headPos = (x, y, s = 1, o = {}) => [x + (o.flip ? -16 : 16) * s, y - (421 - (o.sit ? 50 : 0) - (o.kneel ? 70 : 0)) * s];
// talking helper: mouth moves while the words between t0 and t1 are spoken
const talking = (t, t0, t1) => t > t0 && t < t1 ? 1 : 0;

// ---------- props ----------
function chair(x, y, col = '#3b302a', flip = false) { ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1); rr(-50, -150, 120, 18, 5); fillOut(col, 3); stroke(OUT, 9); line(-40, -132, -40, 0); line(60, -132, 60, 0); line(-50, -150, -56, -330); stroke(col, 4.5); line(-40, -132, -40, 0); line(60, -132, 60, 0); line(-50, -150, -56, -330); ctx.restore(); }
function throne(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, -160); ctx.lineTo(-110, -560); ctx.quadraticCurveTo(-10, -640, 90, -560); ctx.lineTo(80, -160); ctx.closePath(); const g = ctx.createLinearGradient(-100, 0, 100, 0); g.addColorStop(0, '#8a6a2e'); g.addColorStop(1, '#c9a24a'); fillOut(g, 3); ctx.beginPath(); ctx.moveTo(-80, -200); ctx.lineTo(-92, -520); ctx.quadraticCurveTo(-10, -580, 70, -520); ctx.lineTo(66, -200); ctx.closePath(); fillOut('#7a2530', 2.5); texture(.15); rr(-110, -180, 230, 40, 8); fillOut('#8a2e34', 3); rr(-100, -140, 30, 140, 6); fillOut('#8a6a2e', 3); rr(80, -140, 30, 140, 6); fillOut('#8a6a2e', 3); circle(-10, -600, 12); fillOut('#b8323a', 2); ctx.restore(); }
const CUP = () => { rr(-14, -34, 30, 36, 6); fillOut('#c9a24a', 2.5); ctx.fillStyle = '#8fc4e8'; ctx.fillRect(-11, -30, 24, 6); };
const SWORD = () => { ctx.save(); ctx.rotate(Math.PI); rr(-5, 20, 10, 150, 3); fillOut('#cfd3dc', 2.5); rr(-26, 8, 52, 12, 4); fillOut('#c9a24a', 2.5); rr(-6, -20, 12, 30, 4); fillOut('#5a3e2e', 2); ctx.restore(); };
const SPEAR = () => { stroke(OUT, 10); line(0, 160, 0, -260); stroke('#6a4a32', 6); line(0, 160, 0, -260); ctx.beginPath(); ctx.moveTo(-12, -250); ctx.lineTo(0, -300); ctx.lineTo(12, -250); ctx.closePath(); fillOut('#b8bcc4', 2.5); };
const CHEST = () => { rr(-60, -10, 120, 74, 8); fillOut('#6a4a32', 3); rr(-64, -24, 128, 26, 10); fillOut('#7a5a3a', 3); ctx.fillStyle = '#c9a24a'; ctx.fillRect(-64, -4, 128, 6); circle(0, 20, 8); fillOut('#c9a24a', 2); softGlow(0, -20, 60, .3, '255,210,120'); };
const LANTERN = () => { stroke(OUT, 3); line(0, 0, 0, 24); softGlow(0, 60, 220, .5); rr(-20, 24, 40, 56, 8); fillOut('rgba(255,214,140,.95)', 3); rr(-24, 18, 48, 10, 4); fillOut('#2e2a28', 2.5); };
function book(x, y, rot = 0, col = '#5a6a80') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(-40, -10, 80, 20, 4); fillOut(col, 2.5); ctx.fillStyle = '#e6e0d0'; ctx.fillRect(-36, -6, 72, 4); ctx.restore(); }
function desk(x, y, o = {}) { rr(x - 230, y - 250, 460, 20, 4); fillOut('#3b302a', 3); stroke(OUT, 9); line(x - 200, y - 230, x - 200, y); line(x + 200, y - 230, x + 200, y); stroke('#3b302a', 4.5); line(x - 200, y - 230, x - 200, y); line(x + 200, y - 230, x + 200, y);
  if (o.monitor) { rr(x + 20, y - 420, 180, 120, 8); fillOut('#2a2e36', 3); ctx.fillStyle = `rgba(150,200,240,${o.monitor})`; ctx.fillRect(x + 30, y - 410, 160, 100); softGlow(x + 110, y - 360, 200, .2 * o.monitor, '150,200,240'); rr(x + 100, y - 300, 20, 50, 2); fillOut('#2a2e36', 2); }
  if (o.lamp) { const lx = x - 160; stroke(OUT, 8); line(lx, y - 252, lx, y - 340); stroke('#2a2c22', 4); line(lx, y - 252, lx, y - 340); ctx.beginPath(); ctx.moveTo(lx - 44, y - 320); ctx.lineTo(lx + 44, y - 320); ctx.lineTo(lx + 20, y - 360); ctx.lineTo(lx - 20, y - 360); ctx.closePath(); fillOut('#2f4a36'); floorPool(lx + 60, y - 250, 240, .5); softGlow(lx, y - 310, 180, .25 * o.lamp); }
  if (o.books) { book(x - 60, y - 262, 0, '#7a3a3a'); book(x - 56, y - 282, .05, '#3e5a70'); book(x - 64, y - 302, -.04, '#5a6a40'); }
}
function bed(x, y, o = {}) { rr(x - 260, y - 160, 520, 90, 14); fillOut(o.col || '#6a4a3a', 3); rr(x - 280, y - 330, 40, 330, 10); fillOut(o.frame || '#4a3428', 3); rr(x + 240, y - 230, 40, 230, 10); fillOut(o.frame || '#4a3428', 3); rr(x - 240, y - 190, 100, 44, 20); fillOut('#e6e2d8', 2.5); }
