// Shared noir animation library (dark outlined-vector style).
// Faceless figures, muted fills with thin light outlines, night scenes,
// spotlights, crowds, one accent colour (copper), one-word captions.
const W = 1080, H = 1920;
const cv = document.getElementById('c');
let ctx = cv.getContext('2d');
const OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H;
const FONT = 'Inter, sans-serif';
const OUT = '#e6e2d8';          // outline
const LW = 3.2;                 // outline width
const SKIN = '#b4876c';
const COPPER = '#c4733a';
const BG1 = '#141519', BG2 = '#1f2127';
let T = 0;

// ---------- utils ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const eio = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const eout = t => 1 - Math.pow(1 - t, 3);
const prog = (t, t0, d = .5) => clamp((t - t0) / d);
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function line(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
function stroke(col = OUT, w = LW) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
function fillOut(fill, w = LW, col = OUT) { ctx.fillStyle = fill; ctx.fill(); stroke(col, w); ctx.stroke(); }
function circle(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
const SCENE_TEXT = false; // only the captions carry text
function label(s, x, y, size = 30, col = 'rgba(230,226,216,.75)', a = 1, spacing = 6, weight = 700) {
  if (!SCENE_TEXT) return;
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.font = `${weight} ${size}px ${FONT}`; ctx.letterSpacing = spacing + 'px';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
}
// outlined thick stroke along points (limb)
function limb(pts, w, col) {
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = OUT; ctx.lineWidth = w + LW * 2; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
}

// ---------- environment ----------
function night(c1 = BG1, c2 = BG2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-2000, -1000, W + 4000, H + 2000); }
function stars(n = 70, a = 1, maxY = 1200) { ctx.save(); for (let i = 0; i < n; i++) { const tw = .4 + .6 * Math.abs(Math.sin(T * (0.5 + rnd(i + 2)) + i)); ctx.globalAlpha = a * tw * .7; ctx.fillStyle = '#cfd3dc'; circle(rnd(i) * W, rnd(i + 40) * maxY, 1.2 + rnd(i + 9) * 2.2); ctx.fill(); } ctx.restore(); }
function moon(x, y, r = 46, a = 1) { ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, r, x, y, r * 3); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; circle(x, y, r * 3); ctx.fill(); ctx.fillStyle = '#a9a9a6'; circle(x, y, r); ctx.fill(); ctx.restore(); }
function snow(n = 60, a = .8, speed = 60) { ctx.save(); ctx.fillStyle = '#e8e8ea'; for (let i = 0; i < n; i++) { const x = (rnd(i) * W + Math.sin(T * .7 + i) * 30 + T * 12) % W; const y = (rnd(i + 77) * H + T * speed * (0.5 + rnd(i + 5))) % H; ctx.globalAlpha = a * (0.3 + rnd(i + 3) * 0.7); circle(x, y, 1.5 + rnd(i + 8) * 2.5); ctx.fill(); } ctx.restore(); }
function ground(y, col = '#25272d', edge = '#3a3d45') { ctx.fillStyle = col; ctx.fillRect(-2000, y, W + 4000, H + 1000); stroke(edge, 3); line(-2000, y, W + 2000, y); }
function cone(x, y, topW, botW, len, a = .16, col = '200,215,235') {
  ctx.save(); const g = ctx.createLinearGradient(0, y, 0, y + len); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},${a * .35})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - topW / 2, y); ctx.lineTo(x + topW / 2, y); ctx.lineTo(x + botW / 2, y + len); ctx.lineTo(x - botW / 2, y + len); ctx.closePath(); ctx.fill();
  const p = ctx.createRadialGradient(x, y + len, 10, x, y + len, botW * .6); p.addColorStop(0, `rgba(${col},${a * 1.4})`); p.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = p; ctx.beginPath(); ctx.ellipse(x, y + len, botW * .6, botW * .14, 0, 0, 7); ctx.fill(); ctx.restore();
}
function buildings(base, seed, col = '#1c1d22', lit = 0.25, xs = 0, xe = W) {
  let x = xs - 40, i = 0;
  while (x < xe) {
    const w = 140 + rnd(seed + i) * 160, h = 260 + rnd(seed + i + 50) * 420;
    ctx.fillStyle = col; ctx.fillRect(x, base - h, w, h); stroke('#2c2e35', 2); ctx.strokeRect(x, base - h, w, h);
    for (let wy = base - h + 40; wy < base - 60; wy += 90) for (let wx = x + 26; wx < x + w - 40; wx += 56) {
      const on = rnd(seed + wx * 3.1 + wy) < lit;
      ctx.fillStyle = on ? 'rgba(216,201,160,.75)' : '#2a2c33'; ctx.fillRect(wx, wy, 22, 40);
    }
    x += w + 10; i++;
  }
}
function pine(x, y, s, col = '#1d1f24') { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - 420 * s); ctx.lineTo(x + 130 * s, y); ctx.lineTo(x - 130 * s, y); ctx.closePath(); ctx.fill(); }
function sea(y0, amp, t, c1 = '#1a2029', c2 = '#1e2631', speed = 1) {
  for (let L = 0; L < 3; L++) {
    const yy = y0 + L * 70, a = amp * (1 - L * .2);
    const f = x => yy + Math.sin(x * .011 + t * 2 * speed + L * 1.9) * a + Math.sin(x * .029 - t * 2.7 * speed + L) * a * .3;
    ctx.beginPath(); ctx.moveTo(-400, H + 400); for (let x = -400; x <= W + 400; x += 14) ctx.lineTo(x, f(x)); ctx.lineTo(W + 400, H + 400); ctx.closePath();
    ctx.fillStyle = L % 2 ? c2 : c1; ctx.fill();
    ctx.beginPath(); for (let x = -400; x <= W + 400; x += 14) ctx.lineTo(x, f(x)); stroke('rgba(230,226,216,.35)', 2.5); ctx.stroke();
  }
}
function seaY(x, y0, amp, t, speed = 1) { return y0 + Math.sin(x * .011 + t * 2 * speed) * amp + Math.sin(x * .029 - t * 2.7 * speed) * amp * .3; }
function rain(a, n = 140) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; stroke('rgba(200,210,225,.5)', 2); for (let i = 0; i < n; i++) { const x = (rnd(i) * W * 1.4 + T * 260) % (W * 1.3) - 150, y = (rnd(i + 99) * H + T * 1600) % H; line(x, y, x - 18, y + 60); } ctx.restore(); }
function lightning(t, times) { let a = 0; for (const tt of times) { const d = t - tt; if (d >= 0 && d < .45) a = Math.max(a, d < .07 ? 1 : (1 - d / .45) * .5); } return a; }
function bolt(x, y, seed, a) { if (a < .3) return; ctx.save(); stroke('#f2f2f2', 4); ctx.shadowColor = '#fff'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(x, y); let xx = x, yy = y; for (let i = 0; i < 9; i++) { xx += (rnd(seed + i) - .5) * 90; yy += 60; ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore(); }
function bricks(x0, y0, w, h, col = '#2a2b30', bw = 150, bh = 70) {
  ctx.fillStyle = col; ctx.fillRect(x0, y0, w, h); stroke('#36383f', 3);
  for (let r = 0, y = y0; y < y0 + h; y += bh, r++) { line(x0, y, x0 + w, y); for (let x = x0 + (r % 2) * bw / 2; x < x0 + w; x += bw) line(x, y, x, y + bh); }
}

// ---------- props ----------
function ship(x, y, s, rock = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rock); ctx.scale(s, s);
  stroke(OUT, LW / s * 1.1);
  const sail = o.sail || '#7f7b70', hull = o.hull || '#3b302a';
  line(0, -40, 0, -400); line(-120, -40, -120, -290);
  ctx.beginPath(); ctx.moveTo(8, -380); ctx.quadraticCurveTo(130, -270, 8, -120); ctx.closePath(); fillOut(sail, LW / s * 1.1);
  ctx.beginPath(); ctx.moveTo(-8, -380); ctx.quadraticCurveTo(-105, -260, -8, -130); ctx.closePath(); fillOut(sail, LW / s * 1.1);
  ctx.beginPath(); ctx.moveTo(-114, -280); ctx.quadraticCurveTo(-35, -205, -114, -100); ctx.closePath(); fillOut(sail, LW / s * 1.1);
  if (o.flag) { ctx.beginPath(); ctx.moveTo(2, -400); ctx.lineTo(80, -385 + Math.sin(T * 6) * 4); ctx.lineTo(2, -360); ctx.closePath(); fillOut(o.flag, LW / s); }
  ctx.beginPath(); ctx.moveTo(-240, -50); ctx.lineTo(240, -50); ctx.quadraticCurveTo(210, 40, 155, 52); ctx.lineTo(-175, 52); ctx.quadraticCurveTo(-228, 22, -240, -50); ctx.closePath(); fillOut(hull, LW / s * 1.1);
  stroke('rgba(230,226,216,.5)', 2 / s); line(-220, -14, 214, -14);
  if (o.lamp) { ctx.fillStyle = 'rgba(216,201,160,.9)'; ctx.fillRect(150, -95, 16, 22); }
  ctx.restore();
}
function meterBar(len, glow = 0) {
  ctx.save(); if (glow > 0) { ctx.shadowColor = COPPER; ctx.shadowBlur = 40 * glow; }
  rr(-len / 2, -11, len, 22, 4); fillOut(COPPER, LW); ctx.restore();
  stroke('rgba(255,235,210,.6)', 2); for (let i = 1; i < 10; i++) { const x = -len / 2 + i * len / 10; line(x, -11, x, -3); }
}
function kgWeight(s = 1, glow = 0, col = COPPER, txt = 'kg') {
  ctx.save(); ctx.scale(s, s); if (glow > 0) { ctx.shadowColor = col; ctx.shadowBlur = 40 * glow; }
  ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(42, 0); ctx.lineTo(42, -70); ctx.ellipse(0, -70, 42, 12, 0, 0, Math.PI, true); ctx.closePath(); fillOut(col, LW / s);
  ctx.shadowBlur = 0; ctx.beginPath(); ctx.ellipse(0, -70, 42, 12, 0, 0, 7); fillOut(lighten(col), LW / s);
  ctx.restore(); label(txt, 0, -32 * s, 24 * s, 'rgba(255,240,225,.85)', 1, 1, 800);
}
function ironWeight(s = 1, txt = 'lb') { // trapezoid market weight with ring
  ctx.save(); ctx.scale(s, s); stroke(OUT, LW / s); circle(0, -86, 14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.lineTo(30, -72); ctx.lineTo(-30, -72); ctx.closePath(); fillOut('#55575d', LW / s); ctx.restore();
  label(txt, 0, -32 * s, 26 * s, 'rgba(240,240,240,.85)', 1, 1, 800);
}
function lighten(c) { return c === COPPER ? '#d98e55' : '#6a6c72'; }
function balance(x, y, tilt, s, left, right) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // base + post
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.lineTo(40, -30); ctx.lineTo(-40, -30); ctx.closePath(); fillOut('#3a3c42');
  rr(-10, -560, 20, 532, 6); fillOut('#4a4c52');
  ctx.translate(0, -560); circle(0, 0, 18); fillOut('#5a5c62');
  ctx.rotate(tilt); rr(-300, -9, 600, 18, 6); fillOut('#4a4c52');
  for (const [sx, item] of [[-290, left], [290, right]]) {
    ctx.save(); ctx.translate(sx, 0); ctx.rotate(-tilt);
    stroke(OUT, 2.5); line(0, 0, -70, 230); line(0, 0, 70, 230);
    ctx.beginPath(); ctx.ellipse(0, 232, 95, 18, 0, 0, Math.PI); ctx.closePath(); fillOut('#4a4c52');
    if (item) { ctx.save(); ctx.translate(0, 228); item(); ctx.restore(); }
    ctx.restore();
  }
  ctx.restore();
}
function flagUS(x, y, w, h, a = 1) { // muted
  ctx.save(); ctx.globalAlpha *= a; const wv = i => Math.sin(T * 4 + i * .05) * 5;
  for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? '#bdb8ad' : '#7a2e30'; ctx.beginPath(); for (let i = 0; i <= w; i += 6) ctx.lineTo(x + i, y + k * h / 7 + wv(i)); for (let i = w; i >= 0; i -= 6) ctx.lineTo(x + i, y + (k + 1) * h / 7 + 1 + wv(i)); ctx.fill(); }
  ctx.fillStyle = '#2f3550'; ctx.beginPath(); for (let i = 0; i <= w * .42; i += 6) ctx.lineTo(x + i, y + wv(i)); for (let i = w * .42; i >= 0; i -= 6) ctx.lineTo(x + i, y + h * 4 / 7 + wv(i)); ctx.fill();
  ctx.beginPath(); for (let i = 0; i <= w; i += 6) ctx.lineTo(x + i, y + wv(i)); for (let i = w; i >= 0; i -= 6) ctx.lineTo(x + i, y + h + wv(i)); ctx.closePath(); stroke(OUT, 2.5); ctx.stroke();
  ctx.restore();
}
function flagFR(x, y, w, h, a = 1) { ctx.save(); ctx.globalAlpha *= a; const wv = i => Math.sin(T * 4 + i * .05) * 5; const c = ['#2f3d66', '#bdb8ad', '#7a2e30']; for (let k = 0; k < 3; k++) { ctx.fillStyle = c[k]; ctx.beginPath(); for (let i = 0; i <= w / 3; i += 5) ctx.lineTo(x + k * w / 3 + i, y + wv(k * w / 3 + i)); for (let i = w / 3; i >= 0; i -= 5) ctx.lineTo(x + k * w / 3 + i, y + h + wv(k * w / 3 + i)); ctx.fill(); } ctx.beginPath(); for (let i = 0; i <= w; i += 5) ctx.lineTo(x + i, y + wv(i)); for (let i = w; i >= 0; i -= 5) ctx.lineTo(x + i, y + h + wv(i)); ctx.closePath(); stroke(OUT, 2.5); ctx.stroke(); ctx.restore(); }
function palm(x, y, s, col = '#1b1d22') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-34, -190, 8, -340); ctx.lineTo(28, -336); ctx.quadraticCurveTo(-6, -190, 14, 0); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(18, -338); ctx.rotate(-Math.PI + i * Math.PI / 6 + Math.sin(T * 1.5 + i) * .04); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(90, -55, 190, 25); ctx.quadraticCurveTo(90, -8, 0, 0); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function signpost(x, y, txt, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-7, -260, 14, 260, 3); fillOut('#3b302a'); ctx.beginPath(); ctx.moveTo(-110, -250); ctx.lineTo(90, -250); ctx.lineTo(120, -215); ctx.lineTo(90, -180); ctx.lineTo(-110, -180); ctx.closePath(); fillOut('#4a3d33'); ctx.restore(); label(txt, x - 6 * s, y - 215 * s, 34 * s, 'rgba(235,230,220,.9)', 1, 3, 800); }
function ruler(x, y, len, txt, col = '#8a7a5a', rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(-len / 2, -14, len, 28, 4); fillOut(col); stroke('rgba(255,255,255,.5)', 2); for (let i = 1; i < 12; i++) { const xx = -len / 2 + i * len / 12; line(xx, -14, xx, -4); } ctx.restore(); label(txt, x, y - 40, 26, 'rgba(230,226,216,.8)', 1, 3); }

// ---------- figures ----------
// person: x,y = ground point between feet. angles from straight down, + toward facing side.
function person(x, y, o = {}) {
  const s = o.s || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.globalAlpha *= (o.a ?? 1);
  const coat = o.coat || '#4a5240', pants = o.pants || '#2e3036', skin = o.skin || SKIN;
  const ph = o.walk;
  const sw = ph != null ? Math.sin(ph) * .42 : 0;
  const bob = ph != null ? -Math.abs(Math.cos(ph)) * 6 : 0;
  const sit = o.sit || 0;
  const hipY = -165 + bob + sit * 70, shY = hipY - 140, lean = o.lean || 0;
  const hip = [0, hipY];
  const leg = (a, ph2) => {
    const knee = ph != null ? Math.max(0, Math.sin(ph2 + 1.3)) * .55 : 0;
    const t1 = a + sit * 1.3, k = [hip[0] + Math.sin(t1) * 84, hip[1] + Math.cos(t1) * 84];
    const t2 = t1 - knee - sit * 1.3, f = [k[0] + Math.sin(t2) * 84, k[1] + Math.cos(t2) * 84];
    limb([hip, k, f], 20, pants);
    ctx.beginPath(); ctx.ellipse(f[0] + 12, f[1] - 2, 20, 9, 0, 0, 7); fillOut('#1a1b1f');
  };
  const sh = [Math.sin(lean) * 140, hipY - Math.cos(lean) * 140 + 14];
  const arm = (a, item, front) => {
    const e = [sh[0] + Math.sin(a[0]) * 72, sh[1] + Math.cos(a[0]) * 72];
    const h = [e[0] + Math.sin(a[1]) * 66, e[1] + Math.cos(a[1]) * 66];
    limb([sh, e, h], 17, front ? coat : shade(coat));
    circle(h[0], h[1], 10); fillOut(skin);
    if (item) { ctx.save(); ctx.translate(h[0], h[1]); item(); ctx.restore(); }
  };
  const la = o.la || [-0.12 - sw * .6, -0.05 - sw * .6], ra = o.ra || [0.12 + sw * .6, 0.1 + sw * .6];
  arm(la, o.itemL, false);
  leg(-0.1 - sw, (ph || 0) + Math.PI); leg(0.1 + sw, ph || 0);
  // coat body
  ctx.save(); ctx.translate(0, hipY); ctx.rotate(lean);
  ctx.beginPath(); const hem = o.long ? 95 : 25;
  ctx.moveTo(-26, -140); ctx.lineTo(26, -140); ctx.quadraticCurveTo(34, -60, 40, hem); ctx.lineTo(-40, hem); ctx.quadraticCurveTo(-34, -60, -26, -140); ctx.closePath(); fillOut(coat);
  stroke('rgba(230,226,216,.55)', 2); line(4, -130, 6, hem - 6);
  // head
  const hy = -140 - 46;
  if (o.hair === 'wig') { for (const [dx, dy] of [[-24, 4], [24, 4], [-20, 22], [20, 22], [0, -22]]) { circle(dx, hy + dy, 15); fillOut('#cfcac0', 2.5); } }
  if (o.hair === 'tail') { ctx.beginPath(); ctx.moveTo(-22, hy + 4); ctx.quadraticCurveTo(-46, hy + 20, -40, hy + 50); ctx.lineTo(-30, hy + 48); ctx.quadraticCurveTo(-30, hy + 22, -12, hy + 12); ctx.closePath(); fillOut('#8a4b2e', 2.5); }
  rr(-9, -150, 18, 16, 4); fillOut(skin, 2.5);
  circle(0, hy, 30); fillOut(skin);
  if (o.hair === 'tail') { ctx.beginPath(); ctx.arc(0, hy, 30, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); fillOut('#8a4b2e', 2.5); }
  if (o.hat === 'tricorn' || o.hat === 'bicorne') {
    const col = o.hatCol || (o.hat === 'bicorne' ? '#1b1b1e' : '#26262b');
    ctx.beginPath(); ctx.moveTo(-50, hy - 12); ctx.quadraticCurveTo(-22, hy - (o.hat === 'bicorne' ? 72 : 60), 0, hy - 54); ctx.quadraticCurveTo(22, hy - (o.hat === 'bicorne' ? 72 : 60), 50, hy - 12); ctx.quadraticCurveTo(0, hy - 30, -50, hy - 12); ctx.closePath(); fillOut(col);
    if (o.hat === 'bicorne') { circle(0, hy - 40, 6); fillOut('#d8d4ca', 1.5); }
  }
  if (o.hat === 'top') { rr(-24, hy - 84, 48, 60, 4); fillOut('#1d1d21'); rr(-40, hy - 30, 80, 10, 4); fillOut('#1d1d21'); }
  if (o.head) o.head(hy);
  ctx.restore();
  arm(ra, o.itemR, true);
  ctx.restore();
}
function shade(c) { // darker variant for back limbs
  const n = parseInt(c.slice(1), 16); const f = .78; return `rgb(${(n >> 16) * f | 0},${((n >> 8) & 255) * f | 0},${(n & 255) * f | 0})`;
}
// tiny crowd figure
function mini(x, y, s, body, head = SKIN, armsUp = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(OUT, 1.6 / s * .9);
  if (armsUp > 0) { ctx.lineWidth = 2 / s; line(-9, -36, -16, -36 - 22 * armsUp); line(9, -36, 16, -36 - 22 * armsUp); }
  rr(-11, -40, 22, 40, 6); ctx.fillStyle = body; ctx.fill(); ctx.stroke();
  circle(0, -50, 10); ctx.fillStyle = head; ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ---------- captions: one word at a time ----------
function caption(t) {
  const WL = typeof WORDS_NEW !== 'undefined' ? WORDS_NEW : WORDS;
  let i = -1; for (let k = 0; k < WL.length; k++) { if (WL[k][0] <= t) i = k; else break; }
  if (i < 0) return; const [t0, w] = WL[i]; const nxt = i + 1 < WL.length ? WL[i + 1][0] : t0 + 1;
  if (t - t0 > Math.max(.45, Math.min(1.1, nxt - t0))) return;
  ctx.save(); ctx.font = `700 52px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 12; ctx.fillStyle = '#ffffff'; ctx.fillText(w, W / 2, 880); ctx.restore();
}

// ---------- scenes ----------
const SCENES = []; const S = (a, b, fn) => SCENES.push({ a, b, fn });
function cam(cx, cy, z) { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function blob(pts) { ctx.beginPath(); const n = pts.length; for (let i = 0; i <= n; i++) { const a = pts[i % n], b = pts[(i + 1) % n]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; i === 0 ? ctx.moveTo(mx, my) : ctx.quadraticCurveTo(a[0], a[1], mx, my); } ctx.closePath(); fillOut('#2a2c32'); }

// ================= reel helpers (word-anchored timing) =================
const TAIL = 1.2;                         // seconds of picture after the last word
const END = () => REEL_DUR + TAIL;
const nrm = s => s.toLowerCase().replace(/[^a-z0-9']/g, '');
// time of the n-th word (1-based) whose text starts with `w`; optional `after` time
function at(w, n = 1, after = -1) {
  const k = nrm(w); let c = 0;
  const pre = w.endsWith('*'); // exact word match; 'word*' matches a prefix
  for (const [t, x] of WORDS_NEW) if (t > after && (pre ? nrm(x).startsWith(k) : nrm(x) === k) && ++c === n) return t;
  throw new Error('word not found: ' + w + ' #' + n);
}
// SEQ([[t0, fn], [t1, fn], ...]) — contiguous scenes; first starts at 0, last runs to END
function SEQ(list) { list.forEach(([a, fn], i) => S(i === 0 ? 0 : a, i + 1 < list.length ? list[i + 1][0] : END(), fn)); }
// fallacy name card: small spaced caps, fades in
function nameCard(s, t, t0, y = 640) { label(s, 540, y, 34, 'rgba(230,180,140,.95)', prog(t, t0, .6), 10, 800); }
function room(floorY = 1420, wall = '#1a1b1f', floor = '#202126') { ctx.fillStyle = wall; ctx.fillRect(-2000, -1000, W + 4000, floorY + 1000); ctx.fillStyle = floor; ctx.fillRect(-2000, floorY, W + 4000, H + 1000); stroke('#3a3d45', 3); line(-2000, floorY, W + 2000, floorY); }
function quote(s, x, y, a, size = 34) { label('“' + s + '”', x, y, size, 'rgba(240,236,228,.92)', a, 1, 600); }

// ---------- extra props ----------
function strawman(x, y, s = 1, rot = 0, a = 1) { // training dummy on a post
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-6, -330, 12, 330, 3); fillOut('#4a3d33');
  rr(-120, -300, 240, 16, 4); fillOut('#4a3d33');
  ctx.beginPath(); ctx.moveTo(-38, -300); ctx.lineTo(38, -300); ctx.lineTo(48, -150); ctx.lineTo(-48, -150); ctx.closePath(); fillOut('#7a6a48');
  stroke('#b9a46a', 3); for (let i = -40; i <= 40; i += 16) { line(i, -150, i + 4, -128); line(-120, -292 + (i % 3), -142, -300 + i / 8); line(120, -292 + (i % 3), 142, -300 + i / 8); }
  circle(0, -340, 32); fillOut('#8c7a52'); stroke('#5a4a33', 3); line(-14, -350, 14, -330); line(14, -350, -14, -330);
  stroke('#b9a46a', 3); for (let i = -2; i <= 2; i++) line(i * 9, -372, i * 12, -392);
  ctx.restore();
}
function door(x, y, w, h, open = 0, glow = 0, col = '#2a2b30') {
  ctx.save(); if (glow > 0) { ctx.shadowColor = 'rgba(216,201,160,.9)'; ctx.shadowBlur = 60 * glow; }
  ctx.fillStyle = `rgba(216,201,160,${.85 * glow})`; ctx.fillRect(x, y - h, w, h); ctx.restore();
  rr(x - 10, y - h - 10, w + 20, h + 10, 4); stroke(OUT, LW); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + w * (1 - open * .7), y - h + open * 30); ctx.lineTo(x + w * (1 - open * .7), y - open * 30); ctx.lineTo(x, y); ctx.closePath(); fillOut(col);
  circle(x + w * (1 - open * .7) - 22, y - h / 2, 7); fillOut('#8a7a5a', 2);
}
function domino(x, y, ang, txt, s = 1) { // ang 0 = standing, +PI/2 = fallen right
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); rr(-26, -200, 52, 200, 8); fillOut('#2c2e34');
  stroke('rgba(230,226,216,.6)', 2); line(-18, -100, 18, -100); ctx.fillStyle = OUT; circle(0, -150, 7); ctx.fill(); circle(0, -50, 7); ctx.fill();
  ctx.restore(); if (txt && Math.abs(ang) < .3) label(txt, x, y + 40, 22, 'rgba(230,226,216,.8)', 1, 3);
}
function poster(x, y, w, h, fn) { ctx.save(); ctx.translate(x, y); rr(-w / 2, -h / 2, w, h, 6); fillOut('#2f2a24', 5); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip(); fn(); ctx.restore(); }
function cigarette(x, y, len, rot, t, smoke = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(0, -6, len, 12, 3); fillOut('#d8d2c4', 2); rr(0, -6, len * .28, 12, 3); fillOut('#b0763e', 2);
  ctx.fillStyle = '#c4733a'; ctx.fillRect(len - 3, -5, 4, 10); ctx.restore();
  if (smoke > 0) { ctx.save(); stroke(`rgba(200,200,205,${.35 * smoke})`, 5); ctx.beginPath(); const sx = x + Math.cos(rot) * len, sy = y + Math.sin(rot) * len; ctx.moveTo(sx, sy); for (let i = 1; i < 14; i++) ctx.lineTo(sx + Math.sin(t * 2 + i * .7) * 14 * i / 4, sy - i * 16); ctx.stroke(); ctx.restore(); }
}
function rooster(x, y, s = 1, crow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  stroke(OUT, LW / s); line(-12, -10, -16, 40); line(12, -10, 16, 40);
  ctx.beginPath(); ctx.moveTo(-60, -60); ctx.quadraticCurveTo(-110, -150, -70, -190); ctx.quadraticCurveTo(-80, -120, -30, -90); ctx.closePath(); fillOut('#3a2f2a', LW / s);
  ctx.beginPath(); ctx.ellipse(0, -50, 62, 44, -.2, 0, 7); fillOut('#5a3e2c', LW / s);
  ctx.save(); ctx.translate(46, -96); ctx.rotate(-crow * .5); ctx.beginPath(); ctx.ellipse(0, -10, 24, 40, .3, 0, 7); fillOut('#5a3e2c', LW / s);
  circle(14, -42, 22); fillOut('#6a4a34', LW / s); ctx.beginPath(); ctx.moveTo(2, -62); ctx.lineTo(10, -80); ctx.lineTo(18, -66); ctx.lineTo(26, -82); ctx.lineTo(30, -60); ctx.closePath(); fillOut('#7a2e30', 2 / s);
  ctx.beginPath(); ctx.moveTo(34, -46); ctx.lineTo(58 + crow * 6, -42 - crow * 6); ctx.lineTo(34, -34); ctx.closePath(); fillOut('#b0763e', 2 / s); ctx.restore();
  ctx.restore();
}
function sharkFin(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(10, -40, 20, -110); ctx.quadraticCurveTo(30, -40, 60, 0); ctx.closePath(); fillOut('#4a4f58', LW / s); ctx.restore(); }
function iceCream(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-28, -40); ctx.lineTo(28, -40); ctx.lineTo(0, 40); ctx.closePath(); fillOut('#8a6a44', LW / s); circle(0, -56, 30); fillOut('#cfc6b4', LW / s); circle(-4, -90, 22); fillOut('#b07a7a', LW / s); ctx.restore(); }
function jet(x, y, s = 1, rot = 0) { // Concorde-style delta jet, side view
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-420, -10); ctx.lineTo(-380, -40); ctx.lineTo(300, -40); ctx.quadraticCurveTo(420, -30, 470, 4); ctx.quadraticCurveTo(400, 18, 300, 22); ctx.lineTo(-400, 22); ctx.closePath(); fillOut('#c9c5bb', LW / s);
  ctx.beginPath(); ctx.moveTo(-380, -40); ctx.lineTo(-300, -200); ctx.lineTo(-250, -200); ctx.lineTo(-230, -40); ctx.closePath(); fillOut('#b9b5ab', LW / s);
  ctx.beginPath(); ctx.moveTo(-260, 22); ctx.lineTo(120, 22); ctx.lineTo(-180, 70); ctx.closePath(); fillOut('#a9a59b', LW / s);
  stroke('rgba(40,40,45,.6)', 2 / s); for (let i = -320; i < 280; i += 36) { ctx.fillStyle = '#3a3d45'; ctx.fillRect(i, -26, 16, 12); }
  ctx.restore();
}
function coin(x, y, r = 22, a = 1) { ctx.save(); ctx.globalAlpha *= a; circle(x, y, r); fillOut('#b08a3e', 2.5); stroke('rgba(255,240,200,.5)', 2); circle(x, y, r * .6); ctx.stroke(); ctx.restore(); }
function roulette(x, y, r, ang, ballAng, ballR) {
  ctx.save(); ctx.translate(x, y);
  circle(0, 0, r + 30); fillOut('#3b302a', 5); ctx.rotate(ang);
  const n = 37; for (let i = 0; i < n; i++) { const a0 = i * 2 * Math.PI / n, a1 = (i + 1) * 2 * Math.PI / n; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0, a1); ctx.closePath(); ctx.fillStyle = i === 0 ? '#2f5a3a' : (i % 2 ? '#7a2e30' : '#151518'); ctx.fill(); }
  stroke(OUT, 3); circle(0, 0, r); ctx.stroke(); circle(0, 0, r * .62); fillOut('#3b302a'); circle(0, 0, r * .12); fillOut('#8a7a5a');
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); line(0, 0, 0, -r * .55); ctx.restore(); }
  ctx.rotate(-ang); circle(Math.cos(ballAng) * ballR, Math.sin(ballAng) * ballR, 12); fillOut('#f0f0ee', 2);
  ctx.restore();
}
function podium(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.lineTo(70, -220); ctx.lineTo(-70, -220); ctx.closePath(); fillOut('#2c2e34'); rr(-100, -240, 200, 26, 4); fillOut('#3a3c42'); stroke(OUT, 3); line(20, -240, 50, -310); circle(54, -318, 12); fillOut('#555'); ctx.restore(); }
function fish(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 80, 26, 0, 0, 7); fillOut('#8a3a2e', LW / s); ctx.beginPath(); ctx.moveTo(70, 0); ctx.lineTo(120, -30); ctx.lineTo(120, 30); ctx.closePath(); fillOut('#7a2e26', LW / s); ctx.fillStyle = OUT; circle(-52, -6, 5); ctx.fill(); ctx.restore(); }
function dog(x, y, s = 1, ph = null, sniff = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sw = ph != null ? Math.sin(ph) * .4 : 0;
  for (const [hx, d] of [[-70, 1], [60, -1]]) for (const k of [-1, 1]) limb([[hx, -90], [hx + Math.sin(sw * k * d) * 50, 0]], 16, '#6a5e52');
  ctx.beginPath(); ctx.ellipse(0, -100, 100, 38, 0, 0, 7); fillOut('#7a6e60');
  ctx.save(); ctx.translate(95, -120 + sniff * 70); ctx.rotate(sniff * .7); ctx.beginPath(); ctx.ellipse(30, 0, 46, 26, .2, 0, 7); fillOut('#7a6e60'); ctx.beginPath(); ctx.moveTo(10, -14); ctx.lineTo(0, 30); ctx.lineTo(26, 10); ctx.closePath(); fillOut('#5a4e42', 2.5); ctx.restore();
  stroke(OUT, LW); ctx.beginPath(); ctx.moveTo(-98, -112); ctx.quadraticCurveTo(-140, -150, -150, -120 + Math.sin(T * 10) * 8); ctx.stroke();
  ctx.restore();
}
function chair(x, y, s = 1, flip = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (flip ? -1 : 1), s); rr(-40, -110, 80, 14, 3); fillOut('#3b302a'); rr(-40, -230, 12, 230, 3); fillOut('#3b302a'); rr(28, -110, 12, 110, 3); fillOut('#3b302a'); ctx.restore(); }
function bed(x, y, s = 1, occ = true, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); rr(-150, -70, 300, 30, 4); fillOut('#2c2e34'); rr(-150, -150, 14, 150, 3); fillOut('#3a3c42'); rr(136, -110, 14, 110, 3); fillOut('#3a3c42'); if (occ) { rr(-130, -100, 270, 34, 14); fillOut('#8a8678'); circle(-110, -104, 22); fillOut(SKIN); } ctx.restore(); }
function basin(x, y, s = 1, pour = 0, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, -100, 90, 22, 0, 0, Math.PI); ctx.lineTo(-90, -100); ctx.closePath(); fillOut('#5a5c62'); rr(-8, -90, 16, 90, 3); fillOut('#3a3c42'); if (pour > 0) { ctx.fillStyle = `rgba(170,200,230,${.8 * pour})`; for (let i = 0; i < 8; i++) { circle(-20 + rnd(i) * 40, -260 + ((t * 300 + i * 40) % 160), 5); ctx.fill(); } } ctx.restore(); }

// ---------- variant 2 captions: 3-word chunks, current word on a copper pill ----------
const VARIANT = new URLSearchParams(location.search).get('v') || '1';
let CHUNKS = null;
function chunks() { // group words into runs of <=3, break after punctuation or long gaps
  const WL = WORDS_NEW, out = []; let cur = [];
  WL.forEach((w, k) => { cur.push(k); const nx = WL[k + 1]; if (cur.length === 3 || /[.,!?:;"]$/.test(w[1]) || !nx || nx[0] - w[0] > .7) { out.push(cur); cur = []; } });
  return out;
}
function captionB(t) {
  CHUNKS = CHUNKS || chunks(); const WL = WORDS_NEW;
  let ci = -1, wi = -1; for (let c = 0; c < CHUNKS.length; c++) for (const k of CHUNKS[c]) if (WL[k][0] <= t) { ci = c; wi = k; }
  if (ci < 0) return; const ch = CHUNKS[ci], last = ch[ch.length - 1], nxt = last + 1 < WL.length ? WL[last + 1][0] : WL[last][0] + 1.2;
  if (t > Math.min(nxt, WL[last][0] + 1.4)) return;
  const words = ch.map(k => WL[k][1].replace(/^"|"$/g, '').toUpperCase());
  ctx.save(); ctx.font = `900 60px ${FONT}`; ctx.textBaseline = 'middle';
  const gap = 22, ws = words.map(w => ctx.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  const pop = 1 + .12 * (1 - eio(prog(t, WL[ch[0]][0], .16)));
  const fit = Math.min(1, 960 / tot); ctx.translate(W / 2, 880); ctx.scale(pop * fit, pop * fit);
  let x = -tot / 2;
  words.forEach((w, n) => {
    const k = ch[n], on = k === wi, said = WL[k][0] <= t;
    if (on) { const s2 = 1 + .08 * (1 - eio(prog(t, WL[k][0], .12))); ctx.save(); ctx.translate(x + ws[n] / 2, 0); ctx.scale(s2, s2); rr(-ws[n] / 2 - 14, -40, ws[n] + 28, 80, 14); ctx.fillStyle = COPPER; ctx.fill(); ctx.restore(); }
    ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.textAlign = 'left';
    if (!on) ctx.strokeText(w, x, 2);
    ctx.fillStyle = on ? '#111' : said ? '#ffffff' : 'rgba(255,255,255,.55)'; ctx.fillText(w, x, 2);
    x += ws[n] + gap;
  });
  ctx.restore();
}


// ---------- v2 helpers: smooth camera paths, speech bubbles, pictogram icons ----------
// camera keys: [[t, cx, cy, zoom], ...] eased between consecutive keys, held otherwise
function camPath(t, keys) {
  let k = keys[0]; let cx = k[1], cy = k[2], z = k[3];
  for (let i = 1; i < keys.length; i++) { const a = keys[i - 1], b = keys[i]; if (t >= b[0]) { cx = b[1]; cy = b[2]; z = b[3]; continue; } const d = b[4] ?? .9; const p = eio(clamp((t - (b[0] - d)) / d)); if (t > b[0] - d) { cx = lerp(a[1], b[1], p); cy = lerp(a[2], b[2], p); z = lerp(a[3], b[3], p); } break; }
  ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-cx, -cy);
}
function bubble(x, y, w, h, tx, ty, a, draw) {
  if (a <= 0) return; const pop = .7 + .3 * eio(clamp(a * 1.6)) + .04 * Math.sin(clamp(a) * Math.PI);
  ctx.save(); ctx.globalAlpha *= clamp(a * 2); ctx.translate(x, y); ctx.scale(pop, pop);
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 36); ctx.moveTo(tx - x - 22, h / 2 - 2); ctx.lineTo(tx - x, ty - y); ctx.lineTo(tx - x + 22, h / 2 - 2);
  ctx.fillStyle = '#e6e2d8'; ctx.fill(); stroke('#e6e2d8', 3); ctx.stroke();
  ctx.fillStyle = '#e6e2d8'; ctx.fillRect(tx - x - 20, h / 2 - 8, 40, 10);
  if (draw) draw(); ctx.restore();
}
function iconTank(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#3d4535';
  rr(-70, -10, 140, 40, 18); fillOut(c, 3, '#222'); rr(-45, -42, 80, 34, 8); fillOut(c, 3, '#222'); rr(30, -34, 70, 12, 4); fillOut(c, 3, '#222');
  for (let i = -3; i <= 3; i++) { circle(i * 19, 12, 7); fillOut('#222', 2, '#222'); } ctx.restore(); }
function iconCoins(x, y, n, s = 1) { for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(x, y - i * 14 * s); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 26, 9, 0, 0, 7); fillOut('#c9a24a', 2.5, '#6a5420'); ctx.restore(); } }
function iconArrow(x1, y1, x2, y2, col = '#2a2a2e', w = 7) { stroke(col, w); line(x1, y1, x2, y2); const an = Math.atan2(y2 - y1, x2 - x1); line(x2, y2, x2 - Math.cos(an - .55) * 22, y2 - Math.sin(an - .55) * 22); line(x2, y2, x2 - Math.cos(an + .55) * 22, y2 - Math.sin(an + .55) * 22); }
function iconHouse(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-40, -40, 80, 60, 4); fillOut('#8a7a5a', 3, '#222'); ctx.beginPath(); ctx.moveTo(-52, -38); ctx.lineTo(0, -82); ctx.lineTo(52, -38); ctx.closePath(); fillOut('#7a2e30', 3, '#222'); rr(-12, -10, 24, 30, 3); fillOut('#3a2a20', 2, '#222'); ctx.restore(); }
function iconShield(x, y, s = 1, crack = 0) { // crack 0..1 splits the shield and drops the halves
  for (const side of [-1, 1]) { ctx.save(); ctx.translate(x + side * crack * 40, y + crack * crack * 120); ctx.rotate(side * crack * .5); ctx.scale(s, s); ctx.globalAlpha *= 1 - clamp((crack - .6) * 2.5);
    ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(side * 58, -52); ctx.lineTo(side * 52, 10); ctx.quadraticCurveTo(side * 30, 52, 0, 72); ctx.lineTo(side * 8 * crack, 20); ctx.lineTo(-side * 6 * crack, -20); ctx.closePath(); fillOut('#5a6a80', 3, '#222'); ctx.restore(); } }
function iconX(x, y, r, a = 1, col = '#c0504a') { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; stroke(col, 14); const k = eio(clamp(a * 1.5)); line(x - r, y - r, x - r + 2 * r * k, y - r + 2 * r * k); if (a > .4) { const k2 = eio(clamp((a - .4) * 2.5)); line(x + r, y - r, x + r - 2 * r * k2, y - r + 2 * r * k2); } ctx.restore(); }
function iconCheck(x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; stroke('#6a9a5a', 14); ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r * .3, y + r * .7); ctx.lineTo(x + r, y - r * .7); ctx.stroke(); ctx.restore(); }
function iconDots(x, y, t, col = '#2a2a2e') { for (let i = 0; i < 3; i++) { ctx.fillStyle = col; circle(x + (i - 1) * 40, y - Math.max(0, Math.sin(t * 6 - i * .8)) * 12, 12); ctx.fill(); } }
function cape(x, y, s, rot, col, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-40, -300); ctx.lineTo(40, -300); ctx.lineTo(56, -140); ctx.lineTo(-56, -140); ctx.closePath(); fillOut(col); ctx.restore(); }
const breathe = (t, k = 0) => Math.sin(t * 1.6 + k) * .04;


// ---------- more pictograms (drawn inside bubbles or in the world; dark ink on light bubbles) ----------
const INK = '#2a2a2e';
function iconDrop(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(24, 0, 20, 12); ctx.arc(0, 12, 20, 0, Math.PI); ctx.quadraticCurveTo(-24, 0, 0, -30); fillOut('#7aa0c8', 3, INK); ctx.restore(); }
function iconHands(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const k of [-1, 1]) { ctx.save(); ctx.scale(k, 1); ctx.rotate(.35); rr(4, -34, 34, 60, 16); fillOut(SKIN, 3, INK); ctx.restore(); } ctx.restore(); }
function iconBulb(x, y, s = 1, glow = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { const g = ctx.createRadialGradient(0, -10, 10, 0, -10, 90); g.addColorStop(0, `rgba(240,200,90,${.55 * glow})`); g.addColorStop(1, 'rgba(240,200,90,0)'); ctx.fillStyle = g; circle(0, -10, 90); ctx.fill(); }
  circle(0, -14, 34); fillOut('#f0d070', 3, INK); rr(-16, 18, 32, 22, 4); fillOut('#8a8a8a', 3, INK); stroke(INK, 3); line(-8, -6, 0, 6); line(8, -6, 0, 6); ctx.restore(); }
function iconMagnifier(x, y, s = 1, rot = -.6) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); stroke('#3b302a', 16); line(0, 50, 0, 120); circle(0, 0, 50); ctx.fillStyle = 'rgba(200,220,240,.25)'; ctx.fill(); stroke('#c9c5bb', 9); ctx.stroke(); ctx.restore(); }
function iconQuestion(x, y, s = 1, col = INK) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(col, 12); ctx.beginPath(); ctx.arc(0, -22, 24, Math.PI * 1.05, Math.PI * .45); ctx.lineTo(0, 16); ctx.stroke(); ctx.fillStyle = col; circle(0, 38, 7); ctx.fill(); ctx.restore(); }
function iconDoc(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-40, -52, 80, 104, 6); fillOut('#f2eee4', 3, INK); stroke('#8a8a8a', 4); for (let i = 0; i < 5; i++) line(-26, -32 + i * 16, i === 4 ? 6 : 26, -32 + i * 16); ctx.restore(); }
function iconCrown(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-46, 24); ctx.lineTo(-50, -26); ctx.lineTo(-22, 0); ctx.lineTo(0, -34); ctx.lineTo(22, 0); ctx.lineTo(50, -26); ctx.lineTo(46, 24); ctx.closePath(); fillOut('#c9a24a', 3, INK); ctx.restore(); }
function iconFlag(x, y, s = 1, cols = ['#2f5a3a', '#d8d4ca', '#7a2e30']) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(INK, 5); line(-44, -46, -44, 50); cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-40, -46 + i * 22, 84, 22); }); stroke(INK, 3); ctx.strokeRect(-40, -46, 84, 66); ctx.restore(); }
function iconSpiral(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3); ctx.scale(s, s); stroke('#7a2e30', 6); ctx.beginPath(); for (let a = 0; a < 18; a += .2) ctx.lineTo(Math.cos(a) * a * 2.6, Math.sin(a) * a * 2.6); ctx.stroke(); ctx.restore(); }
function iconHalo(x, y, s = 1, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(255,230,150,.9)'; ctx.shadowBlur = 20; stroke('#f0d070', 6); ctx.beginPath(); ctx.ellipse(0, 0, 34, 10, 0, 0, 7); ctx.stroke(); ctx.restore(); }
function iconHorns(x, y, s = 1, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 12, 0); ctx.quadraticCurveTo(k * 30, -10, k * 30, -36); ctx.quadraticCurveTo(k * 20, -14, k * 4, -4); ctx.closePath(); fillOut('#7a2e30', 2.5); } ctx.restore(); }
function iconHeart(x, y, s = 1, col = '#b0444a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -30, -55, 0, -25); ctx.bezierCurveTo(30, -55, 60, -10, 0, 30); fillOut(col, 3, INK); ctx.restore(); }
function iconPerson(x, y, s = 1, col = '#4a5240') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-20, -10, 40, 50, 14); fillOut(col, 3, INK); circle(0, -30, 17); fillOut(SKIN, 3, INK); ctx.restore(); }
function iconClock(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 40); fillOut('#f2eee4', 3, INK); stroke(INK, 5); line(0, 0, Math.sin(t * 6) * 28, -Math.cos(t * 6) * 28); line(0, 0, Math.sin(t * .5) * 18, -Math.cos(t * .5) * 18); ctx.restore(); }
function iconCart(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(INK, 6); ctx.beginPath(); ctx.moveTo(-56, -36); ctx.lineTo(-40, -36); ctx.lineTo(-26, 16); ctx.lineTo(40, 16); ctx.lineTo(50, -22); ctx.lineTo(-34, -22); ctx.stroke(); ctx.fillStyle = INK; circle(-20, 32, 8); ctx.fill(); circle(34, 32, 8); ctx.fill(); ctx.restore(); }
function iconBook(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-50, -36, 50, 72, 4); fillOut('#5a6a80', 3, INK); rr(0, -36, 50, 72, 4); fillOut('#5a6a80', 3, INK); stroke('#d8d4ca', 3); for (let i = 0; i < 4; i++) { line(-42, -22 + i * 14, -8, -22 + i * 14); line(8, -22 + i * 14, 42, -22 + i * 14); } ctx.restore(); }
function iconGrade(x, y, s = 1, bad = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-38, -48, 76, 96, 6); fillOut('#f2eee4', 3, INK); if (bad) { iconX(0, 0, 24, 1); } else { iconCheck(0, 0, 24, 1); } ctx.restore(); }
function iconSchool(x, y, s = 1, crumble = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const parts = [[-70, -60, 140, 70, '#8a7a5a'], [-80, -64, 160, 10, '#6a5a3a']];
  ctx.save(); ctx.rotate(crumble * .2); rr(-70, -60, 140, 70, 3); fillOut('#8a7a5a', 3, INK); for (let i = -2; i <= 2; i++) { rr(i * 26 - 6, -50, 12, 54, 2); fillOut('#d8d4ca', 2, INK); } ctx.restore();
  ctx.save(); ctx.translate(crumble * 30, crumble * crumble * 50); ctx.rotate(-crumble * .5); ctx.beginPath(); ctx.moveTo(-84, -60); ctx.lineTo(0, -104); ctx.lineTo(84, -60); ctx.closePath(); fillOut('#7a2e30', 3, INK); ctx.restore(); ctx.restore(); }
function iconSkull(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, -8, 34); fillOut('#d8d4ca', 3, INK); rr(-18, 16, 36, 22, 6); fillOut('#d8d4ca', 3, INK); ctx.fillStyle = INK; circle(-12, -8, 9); ctx.fill(); circle(12, -8, 9); ctx.fill(); ctx.restore(); }
function iconCigarette(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-60, -9, 120, 18, 4); fillOut('#f2eee4', 3, INK); rr(-60, -9, 34, 18, 4); fillOut('#c4733a', 3, INK); ctx.fillStyle = '#e0603a'; ctx.fillRect(56, -7, 6, 14); stroke('rgba(120,120,130,.7)', 4); ctx.beginPath(); for (let i = 0; i < 8; i++) ctx.lineTo(64 + Math.sin(t * 3 + i) * 8, -10 - i * 9); ctx.stroke(); ctx.restore(); }
function iconSun(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * .5); ctx.scale(s, s); stroke('#d98e55', 6); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(Math.cos(a) * 40, Math.sin(a) * 40, Math.cos(a) * 56, Math.sin(a) * 56); } circle(0, 0, 30); fillOut('#e0a050', 3, INK); ctx.restore(); }
function iconCloud(x, y, s = 1, rain = 0, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(-26, 4, 24, Math.PI * .5, Math.PI * 1.5); ctx.arc(0, -16, 30, Math.PI, 0); ctx.arc(28, 2, 22, Math.PI * 1.5, Math.PI * .5); ctx.closePath(); fillOut('#8a8f9a', 3, INK); if (rain) { stroke('#5a7aa0', 4); for (let i = 0; i < 4; i++) { const yy = 30 + ((t * 80 + i * 13) % 30); line(-30 + i * 20, yy, -34 + i * 20, yy + 12); } } ctx.restore(); }
function iconDice(x, y, s = 1, n = 5) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-34, -34, 68, 68, 12); fillOut('#f2eee4', 3, INK); ctx.fillStyle = INK; const P = { 1: [[0, 0]], 2: [[-16, -16], [16, 16]], 3: [[-16, -16], [0, 0], [16, 16]], 4: [[-16, -16], [16, -16], [-16, 16], [16, 16]], 5: [[-16, -16], [16, -16], [0, 0], [-16, 16], [16, 16]], 6: [[-16, -18], [16, -18], [-16, 0], [16, 0], [-16, 18], [16, 18]] }[n] || [[0, 0]]; for (const [a, b] of P) { circle(a, b, 6); ctx.fill(); } ctx.restore(); }
function iconLock(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(INK, 7); ctx.beginPath(); ctx.arc(0, -14, 20, Math.PI, 0); ctx.stroke(); rr(-30, -14, 60, 48, 6); fillOut('#c9a24a', 3, INK); ctx.restore(); }
function iconFish(x, y, s = 1) { fish(x, y, s * .5, 0); }
function iconMic(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-14, -40, 28, 50, 14); fillOut('#555', 3, INK); stroke(INK, 5); ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI); ctx.stroke(); line(0, 24, 0, 44); ctx.restore(); }
function iconMoneyBag(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-14, -36); ctx.lineTo(14, -36); ctx.lineTo(8, -24); ctx.quadraticCurveTo(48, -4, 38, 30); ctx.quadraticCurveTo(0, 46, -38, 30); ctx.quadraticCurveTo(-48, -4, -8, -24); ctx.closePath(); fillOut('#a08040', 3, INK); ctx.fillStyle = INK; ctx.font = `800 30px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$', 0, 8); ctx.restore(); }
function iconDomino(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(-16, -60, 32, 60, 5); fillOut('#f2eee4', 3, INK); ctx.fillStyle = INK; circle(0, -44, 5); ctx.fill(); circle(0, -16, 5); ctx.fill(); ctx.restore(); }
function shakeCam(t, t0, d = .4, amp = 10) { const k = (t - t0) / d; if (k < 0 || k > 1) return; const a = amp * (1 - k); ctx.translate(Math.sin(t * 70) * a, Math.cos(t * 55) * a); }

// ---------- compose (no time warp: audio is already tightened) ----------
function drawFrame(t) {
  T = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
  const i = Math.max(0, SCENES.findIndex(s => t >= s.a && t < s.b)); const sc = SCENES[i];
  const D = VARIANT === '2' ? 0.55 : 0.8; let from = null, to = sc, p = 1;
  if (i > 0 && t - sc.a < D / 2) { from = SCENES[i - 1]; p = (t - sc.a + D / 2) / D; }
  else if (i + 1 < SCENES.length && sc.b - t < D / 2) { from = sc; to = SCENES[i + 1]; p = (t - sc.b + D / 2) / D; }
  if (!from) { ctx.save(); sc.fn(t); ctx.restore(); }
  else if (VARIANT === '2') { // whip-pan: old scene pushed left, new one slides in, motion blur at mid-swing
    p = eio(clamp(p)); const main = ctx; const blur = Math.sin(p * Math.PI) * 14;
    ctx = OFF.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = BG1; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(-W * p, 0); from.fn(t); ctx.restore();
    ctx.save(); ctx.translate(W * (1 - p), 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); to.fn(t); ctx.restore(); ctx = main;
    ctx.fillStyle = BG1; ctx.fillRect(0, 0, W, H); ctx.filter = blur > .5 ? `blur(${blur.toFixed(1)}px)` : 'none'; ctx.drawImage(OFF, 0, 0); ctx.filter = 'none';
  }
  else {
    p = eio(clamp(p)); const main = ctx;
    ctx = OFF.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
    ctx.save(); cam(540, 960, 1 + .03 * p); from.fn(t); ctx.restore(); ctx = main;
    ctx.save(); cam(540, 960, 1.03 - .03 * p); to.fn(t); ctx.restore();
    ctx.globalAlpha = 1 - p; ctx.drawImage(OFF, 0, 0); ctx.globalAlpha = 1;
  }
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // fade to black over the tail
  const fo = prog(t, END() - .9, .9); if (fo > 0) { ctx.fillStyle = `rgba(8,8,10,${fo})`; ctx.fillRect(0, 0, W, H); }
  VARIANT === '2' ? captionB(t) : caption(t);
}
window.drawFrame = drawFrame;
window.ready = document.fonts.load(`700 40px Inter`).then(() => true);
