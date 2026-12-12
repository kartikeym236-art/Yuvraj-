// Metric system reel — dark outlined-vector ("noir") style.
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
function label(s, x, y, size = 30, col = 'rgba(230,226,216,.75)', a = 1, spacing = 6, weight = 700) {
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
function night(c1 = BG1, c2 = BG2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800); }
function stars(n = 70, a = 1, maxY = 1200) { ctx.save(); for (let i = 0; i < n; i++) { const tw = .4 + .6 * Math.abs(Math.sin(T * (0.5 + rnd(i + 2)) + i)); ctx.globalAlpha = a * tw * .7; ctx.fillStyle = '#cfd3dc'; circle(rnd(i) * W, rnd(i + 40) * maxY, 1.2 + rnd(i + 9) * 2.2); ctx.fill(); } ctx.restore(); }
function moon(x, y, r = 46, a = 1) { ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, r, x, y, r * 3); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; circle(x, y, r * 3); ctx.fill(); ctx.fillStyle = '#a9a9a6'; circle(x, y, r); ctx.fill(); ctx.restore(); }
function snow(n = 60, a = .8, speed = 60) { ctx.save(); ctx.fillStyle = '#e8e8ea'; for (let i = 0; i < n; i++) { const x = (rnd(i) * W + Math.sin(T * .7 + i) * 30 + T * 12) % W; const y = (rnd(i + 77) * H + T * speed * (0.5 + rnd(i + 5))) % H; ctx.globalAlpha = a * (0.3 + rnd(i + 3) * 0.7); circle(x, y, 1.5 + rnd(i + 8) * 2.5); ctx.fill(); } ctx.restore(); }
function ground(y, col = '#25272d', edge = '#3a3d45') { ctx.fillStyle = col; ctx.fillRect(-400, y, W + 800, H); stroke(edge, 3); line(-400, y, W + 400, y); }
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

// 1. Two systems on a balance
S(0, 8.3, t => {
  night(); cam(540, 1100, 1 + t * .012); stars(80); moon(860, 330);
  pine(120, 1420, .9); pine(260, 1420, .6); pine(980, 1420, .8);
  ground(1420);
  const tilt = lerp(0, -.12, eout(prog(t, 1.74, .7))) + lerp(0, .2, eout(prog(t, 5.76, .7))) + Math.sin(t * 2) * .01;
  const dropL = eout(prog(t, 1.5, .4)), dropR = eout(prog(t, 5.5, .4));
  balance(540, 1420, tilt, 1,
    dropL > 0 ? () => { ctx.translate(0, -400 * (1 - dropL)); ctx.globalAlpha = dropL; kgWeight(1, .6); } : null,
    dropR > 0 ? () => { ctx.translate(0, -400 * (1 - dropR)); ctx.globalAlpha = dropR; ironWeight(1); } : null);
  // metric world crowd (left), lone USA figure (right)
  for (let i = 0; i < 40; i++) { const x = 40 + (i % 10) * 34 + rnd(i) * 10, y = 1520 + Math.floor(i / 10) * 46; mini(x, y, 1.1, ['#4a5240', '#4d5560', '#5a4a40'][i % 3]); }
  label('MOST OF THE WORLD', 250, 1740, 26, undefined, prog(t, 1.9, .6));
  ruler(250, 1395, 180, 'm', COPPER, 0); ctx.globalAlpha = 1;
  signpost(350, 1420, '10 km', .7 * prog(t, 3.4, .3) + .001);
  person(820, 1600, { s: .75, coat: '#5a4636', hat: 'top' }); flagUS(850, 1330, 70, 46, prog(t, 5.6, .5));
  ctx.save(); ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; if (t > 5.6) line(848, 1380, 848, 1330); ctx.restore();
  label('USA', 830, 1740, 26, undefined, prog(t, 5.8, .6));
  signpost(720, 1420, '6 mi', .7 * prog(t, 6.4, .3) + .001);
  if (t > 7.0) ruler(960, 1460, 150, 'ft', '#6a6c72', 0);
});

// 2. Storm at sea
S(8.3, 13.1, t => {
  const fl = lightning(t, [9.85, 10.95]);
  night('#0e0f12', '#191b20'); cam(540, 1100, 1 + (t - 8.3) * .03);
  bolt(760, 200, 3, fl); bolt(280, 260, 9, lightning(t, [10.95]));
  const rock = Math.sin(t * 2.4) * .12;
  ship(540, seaY(540, 1180, 38, t, 1.4) - 12, 1.05, rock);
  sea(1160, 38, t, '#151a21', '#1a2029', 1.4);
  rain(.9); snow(20, .3);
  if (fl > 0) { ctx.fillStyle = `rgba(220,225,235,${fl * .35})`; ctx.fillRect(-400, -400, W + 800, H + 800); }
});

// 3. Paris 1790s -> pan to Jefferson
S(13.1, 20.6, t => {
  night(); const pan = eio(prog(t, 17.4, 1.3)) * 1080;
  ctx.translate(-pan, 0); stars(60); ctx.save(); ctx.translate(pan * .6, 0); moon(900, 300); ctx.restore();
  buildings(1380, 3, '#1b1c21', .2, -100, 900);
  // lit study window
  const wx = 300, wy = 760, ww = 480, wh = 330;
  ctx.fillStyle = '#d6c79e'; ctx.fillRect(wx, wy, ww, wh); stroke('#e6e2d8', 4); ctx.strokeRect(wx, wy, ww, wh);
  // scientist silhouette at desk inside window
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  ctx.fillStyle = '#2a2a2e'; ctx.fillRect(wx + 60, wy + 230, 300, 18); ctx.fillRect(wx + 80, wy + 248, 14, 90); ctx.fillRect(wx + 330, wy + 248, 14, 90);
  person(wx + 300, wy + 360, { s: .62, coat: '#2a2a2e', pants: '#2a2a2e', skin: '#2a2a2e', hair: 'wig', lean: .25, ra: [1.1, 1.6 + Math.sin(t * 9) * .1], flip: true });
  ctx.translate(wx + 170, wy + 222); meterBar(200, prog(t, 16.3, .5)); ctx.restore();
  label('PARIS · 1790s', 540, 640, 32, undefined, prog(t, 13.6, .7), 10);
  flagFR(860, 980, 110, 72, 1); stroke(OUT, 3); line(860, 1380, 860, 980);
  ground(1380);
  // ocean gap + America side
  sea(1395, 8, t, '#171c23', '#1b2129', .5);
  ctx.fillStyle = '#25272d'; ctx.fillRect(1400, 1380, 1200, H); stroke('#3a3d45', 3); line(1400, 1380, 2600, 1380);
  buildings(1380, 21, '#1b1c21', .12, 1700, 2400);
  flagUS(1880, 1010, 120, 78); stroke(OUT, 3); line(1880, 1380, 1880, 1010);
  const point = eio(prog(t, 19.1, .4));
  person(1640, 1380, { s: 1.15, flip: true, coat: '#5a4636', pants: '#3a3430', hair: 'tail', long: true, ra: [lerp(.12, 1.7, point), lerp(.1, 1.7, point)] });
  cone(1640, 700, 60, 420, 700, .1 * prog(t, 17.6, .8));
  label('THOMAS JEFFERSON', 1640, 1500, 28, undefined, prog(t, 17.9, .6));
});

// 4. Dombey boards a ship (sails left, toward America)
S(20.6, 25.7, t => {
  night(); cam(540, 1150, 1 + (t - 20.6) * .015); stars(70); moon(200, 320);
  const sail = clamp((t - 24.38) / 1.3) ** 2 * 900;
  ship(360 - sail, seaY(360, 1250, 10, t) - 8, .95, Math.sin(t * 1.8) * .03, { lamp: true });
  // dock
  rr(560, 1190, 600, 30, 3); fillOut('#3b302a');
  for (const px of [610, 780, 950]) { rr(px - 12, 1220, 24, 220, 3); fillOut('#2e2622'); }
  stroke(OUT, 3); line(1000, 1190, 1000, 860); ctx.fillStyle = 'rgba(216,201,160,.9)'; ctx.fillRect(988, 850, 24, 30); cone(1000, 880, 40, 300, 310, .14, '230,215,170');
  const wp = eio(prog(t, 21.0, 2.0)), hop = eio(prog(t, 23.2, .6));
  let dx = lerp(1020, 610, wp), dy = 1190;
  if (hop > 0) { dx = lerp(610, 440, hop) - sail; dy = 1190 - Math.sin(hop * Math.PI) * 110 - hop * 10; }
  const caseItem = () => { rr(-26, 2, 52, 40, 5); fillOut('#5a3e2c'); };
  person(dx, dy, { s: .95, flip: true, coat: '#3e4a58', hat: 'tricorn', long: true, walk: wp > 0 && wp < 1 ? t * 8 : null, ra: [.2, .1], itemR: caseItem });
  label('JOSEPH DOMBEY', dx, dy - 470, 28, undefined, prog(t, 22.8, .5) * (1 - prog(t, 24.3, .4)));
  sea(1240, 10, t, '#171c23', '#1b2129', .7);
  snow(30, .4);
});

// 5. Copper standard in the cabin
S(25.7, 31.7, t => {
  ctx.fillStyle = '#1c1915'; ctx.fillRect(0, 0, W, H); cam(540, 900, 1 + (t - 25.7) * .02);
  stroke('#2a2520', 3); for (let y = 0; y < H; y += 110) line(0, y, W, y);
  // porthole
  circle(220, 560, 90); fillOut('#151a22', 6, '#5a4a3a'); ctx.save(); circle(220, 560, 86); ctx.clip(); moon(250, 520, 22); sea(600, 6, t, '#1a2029', '#1e2631', .6); ctx.restore();
  // lamp + cone
  stroke(OUT, 3); line(560, 0, 560, 280); rr(536, 280, 48, 56, 8); fillOut('#3a332a'); ctx.fillStyle = 'rgba(230,205,150,.95)'; ctx.fillRect(546, 292, 28, 36);
  cone(560, 336, 70, 760, 960, .16, '235,210,160');
  // table
  rr(170, 1230, 760, 30, 4); fillOut('#3b302a'); rr(220, 1260, 24, 400, 3); fillOut('#2e2622'); rr(856, 1260, 24, 400, 3); fillOut('#2e2622');
  const lift = eio(prog(t, 27.3, .6));
  person(560, 1660, { s: 1.55, coat: '#3e4a58', hat: 'tricorn', long: true,
    la: [lerp(-.12, -2.75, lift), lerp(-.05, -3.05, lift)], ra: [lerp(.12, 2.75, lift), lerp(.1, 3.05, lift)] });
  // copper bar held overhead between hands
  if (lift > 0) { ctx.save(); ctx.globalAlpha = lift; ctx.translate(560, lerp(1150, 990, lift)); meterBar(330, .8); ctx.restore(); }
  label('1 METER', 560, 935, 30, 'rgba(230,180,140,.9)', prog(t, 27.8, .4) * lift);
  const kgA = eout(prog(t, 28.8, .5));
  if (kgA > 0) { ctx.save(); ctx.globalAlpha = kgA; ctx.translate(800, 1230 - (1 - kgA) * 40); kgWeight(1.3, .8); ctx.restore(); label('1 KILOGRAM', 800, 1060, 28, 'rgba(230,180,140,.9)', kgA); }
});

// 6. Storm hits mid-Atlantic
S(31.7, 35.4, t => {
  const st = eio(prog(t, 33.6, .5)), fl = lightning(t, [33.96, 34.7]);
  night(); cam(540, 1100, 1 + (t - 31.7) * .03);
  stars(70, 1 - st); moon(850, 320, 46, 1 - st);
  bolt(800, 180, 17, fl);
  const amp = lerp(10, 50, st), rock = Math.sin(t * 2.3) * lerp(.03, .18, st), sy = seaY(540, 1180, amp, t, 1 + st) - 12;
  ship(540, sy, 1.1, rock, { lamp: true });
  ctx.save(); ctx.translate(540, sy); ctx.rotate(rock);
  person(140, -60, { s: .5, coat: '#3e4a58', hat: 'tricorn', long: true, la: st > .4 ? [-2.6, -2.9] : undefined, ra: st > .4 ? [2.6, 2.9] : undefined });
  ctx.restore();
  sea(1160, amp, t, '#151a21', '#1a2029', 1 + st);
  rain(st * .9); label('MID-ATLANTIC', 540, 640, 30, undefined, prog(t, 32.2, .6) * (1 - st));
  if (fl > 0) { ctx.fillStyle = `rgba(220,225,235,${fl * .35})`; ctx.fillRect(-400, -400, W + 800, H + 800); }
});

// 7. Map: blown off course
const LAND = {
  na: [[60, 480], [180, 400], [330, 390], [430, 440], [470, 530], [430, 620], [470, 700], [420, 800], [350, 860], [300, 950], [240, 980], [200, 920], [120, 860], [70, 740], [40, 600]],
  sa: [[330, 1160], [430, 1160], [520, 1240], [540, 1360], [470, 1520], [400, 1660], [350, 1620], [330, 1480], [300, 1300]],
  eu: [[790, 430], [900, 380], [1040, 400], [1080, 430], [1080, 740], [1000, 740], [930, 780], [860, 740], [820, 660], [780, 570], [820, 520]],
  af: [[800, 820], [940, 800], [1080, 840], [1080, 1400], [1000, 1430], [930, 1280], [860, 1130], [790, 1000]]
};
function blob(pts) { ctx.beginPath(); const n = pts.length; for (let i = 0; i <= n; i++) { const a = pts[i % n], b = pts[(i + 1) % n]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; i === 0 ? ctx.moveTo(mx, my) : ctx.quadraticCurveTo(a[0], a[1], mx, my); } ctx.closePath(); fillOut('#2a2c32'); }
S(35.4, 38.8, t => {
  ctx.fillStyle = '#15181d'; ctx.fillRect(0, 0, W, H); cam(540, 900, 1 + (t - 35.4) * .03);
  stroke('rgba(230,226,216,.05)', 2); for (let y = 0; y < H; y += 120) line(0, y, W, y); for (let x = 0; x < W; x += 120) line(x, 0, x, H);
  for (const k in LAND) blob(LAND[k]);
  for (const [x, y, r] of [[360, 1060, 18], [410, 1075, 14], [450, 1090, 11], [485, 1110, 9]]) { circle(x, y, r); fillOut('#2a2c32'); }
  label('FRANCE', 940, 640, 26); label('USA', 270, 620, 26); label('CARIBBEAN', 420, 1170, 26, 'rgba(230,180,140,.95)', prog(t, 37.5, .5));
  ctx.setLineDash([14, 14]); stroke('rgba(230,226,216,.35)', 4); ctx.beginPath(); ctx.moveTo(850, 590); ctx.quadraticCurveTo(650, 480, 450, 570); ctx.stroke(); ctx.setLineDash([]);
  const P0 = [850, 590], P1 = [700, 1000], P2 = [430, 1060], pr = eio(prog(t, 35.6, 2.0));
  const q = u => [(1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]];
  ctx.save(); ctx.shadowColor = COPPER; ctx.shadowBlur = 20; stroke(COPPER, 6); ctx.setLineDash([18, 12]); ctx.beginPath(); for (let u = 0; u <= pr; u += .01) { const [x, y] = q(u); u ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  const [sx, sy] = q(pr); ship(sx, sy + 14, .2, Math.sin(t * 5) * .15);
  stroke('rgba(230,226,216,.4)', 3); for (let i = 0; i < 5; i++) { const x = ((t * 420 + i * 240) % 1300) - 150, y = 780 + i * 55; ctx.beginPath(); ctx.moveTo(x + 120, y - 30); ctx.quadraticCurveTo(x + 60, y - 8, x, y + 30); ctx.stroke(); }
});

// 8. Pirates, then prison
S(38.8, 42.9, t => {
  night(); cam(540, 1200, 1 + (t - 38.8) * .015); stars(80); moon(860, 300);
  const px = lerp(-350, 700, eout(prog(t, 38.9, 1.6)));
  ship(px, 1060, .55, Math.sin(t * 1.6) * .04, { sail: '#2b2b2f', hull: '#241e1b', flag: '#111' });
  ctx.fillStyle = '#171c23'; ctx.fillRect(-400, 1060, W + 800, 200); stroke('rgba(230,226,216,.3)', 2); line(-400, 1062, W + 400, 1062);
  ctx.fillStyle = '#2b2a2f'; ctx.beginPath(); ctx.moveTo(-400, 1250); ctx.quadraticCurveTo(540, 1190, W + 400, 1250); ctx.lineTo(W + 400, H + 400); ctx.lineTo(-400, H + 400); ctx.fill(); stroke('#3a3d45', 3); ctx.stroke();
  palm(960, 1290, 1.1); palm(90, 1260, .8);
  label('BRITISH PIRATES', 540, 640, 30, undefined, prog(t, 40.3, .6));
  const wk = eout(prog(t, 40.0, 1.7)), cap = t > 41.8;
  const sabre = () => { ctx.rotate(-2.5); stroke('#bfbfbf', 4); line(0, 0, 0, 110); stroke('#5a3e2c', 6); line(-14, 0, 14, 0); };
  const w = wk > 0 && wk < 1 ? t * 8 : null;
  person(lerp(-300, 160, wk), 1440, { s: .95, coat: '#4e2a26', hat: 'bicorne', long: true, walk: w, ra: [1.3, 1.5], itemR: sabre });
  person(lerp(-120, 330, wk), 1440, { s: 1.0, coat: '#3a2d28', hat: 'bicorne', long: true, walk: w ? w + 1 : null, ra: cap ? [1.55, 1.55] : [1.3, 1.5], itemR: cap ? null : sabre });
  const up = eio(prog(t, 41.8, .3));
  person(640, 1440, { s: 1.0, flip: true, coat: '#3e4a58', hat: 'tricorn', long: true, la: [lerp(-.12, -2.7, up), lerp(-.05, -3, up)], ra: [lerp(.12, 2.7, up), lerp(.1, 3, up)] });
  snow(25, .3);
});
S(42.9, 45.4, t => {
  ctx.fillStyle = '#121316'; ctx.fillRect(0, 0, W, H); cam(540, 1100, 1 + (t - 42.9) * .03);
  bricks(-100, 300, W + 200, 1150);
  // high window with moonlight
  const fade = 1 - eio(prog(t, 44.4, 1.0));
  ctx.fillStyle = '#0c0d10'; ctx.fillRect(470, 420, 140, 110); stroke('#55575d', 6); for (let i = 1; i < 4; i++) line(470 + i * 35, 420, 470 + i * 35, 530);
  cone(540, 530, 140, 520, 920, .17 * fade);
  ctx.fillStyle = '#1d1e22'; ctx.fillRect(-100, 1450, W + 200, H); stroke('#3a3d45', 3); line(-100, 1450, W + 100, 1450);
  person(540, 1450, { s: 1.05, coat: '#3e4a58', long: true, sit: 1, lean: .35, la: [.8, -.4], ra: [.8, -.4], a: lerp(.25, 1, fade) });
  // barred door at left
  ctx.beginPath(); ctx.moveTo(60, 1450); ctx.lineTo(60, 1080); ctx.arc(190, 1080, 130, Math.PI, 0); ctx.lineTo(320, 1450); ctx.closePath(); fillOut('#17181b', 5, '#55575d');
  stroke('#55575d', 8); for (let i = 1; i < 6; i++) line(60 + i * 43, 980, 60 + i * 43, 1450);
  label('HE DIED IN PRISON', 540, 640, 30, undefined, prog(t, 44.4, .8));
});

// 9. Standard lost; America keeps its units
S(45.4, 48.6, t => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#132030'); g.addColorStop(1, '#07090d'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  cam(540, 1000, 1 + (t - 45.4) * .03);
  cone(540, -50, 300, 700, 1600, .07);
  const sink = (t - 45.4) * 120;
  ctx.save(); ctx.translate(440, 700 + sink); ctx.rotate(.3 + Math.sin(t) * .05); meterBar(300, .5); ctx.restore();
  ctx.save(); ctx.translate(660, 820 + sink * .9); ctx.rotate(-.2); kgWeight(1.1, .5); ctx.restore();
  ctx.fillStyle = 'rgba(220,230,240,.35)'; for (let i = 0; i < 18; i++) { circle(380 + rnd(i) * 340, (900 - ((t * 90 + i * 60) % 900)) + sink * .5, 3 + rnd(i + 4) * 6); ctx.fill(); }
  label('NEVER REACHED AMERICA', 540, 640, 30, undefined, prog(t, 46.9, .6));
});
S(48.6, 51.4, t => {
  night(); cam(540, 1200, 1 + (t - 48.6) * .02); stars(60); moon(860, 300);
  buildings(1400, 44, '#1b1c21', .3);
  ground(1400);
  signpost(220, 1400, 'BOSTON 12 mi', .9);
  flagUS(720, 1000, 120, 78); stroke(OUT, 3); line(720, 1400, 720, 1000);
  const raise = eio(prog(t, 49.6, .5));
  person(560, 1560, { s: 1.15, coat: '#5a4636', hat: 'top', long: true, ra: [lerp(.12, 1.9, raise), lerp(.1, 1.2, raise)], itemR: raise > .2 ? () => { ctx.rotate(-.4); ctx.translate(60, 0); rr(-80, -12, 160, 24, 4); fillOut('#8a7a5a'); } : null });
  label('FEET', 700, 1220, 28, undefined, raise);
  ctx.save(); ctx.translate(880, 1560); ironWeight(1.2, 'lb'); ctx.restore();
  ctx.save(); ctx.translate(980, 1560); ironWeight(.9, 'lb'); ctx.restore();
  label('THE OLD UNITS STAYED', 540, 640, 30, undefined, prog(t, 49.8, .6));
});

// 10. The world switches; the US doesn't
const CROWD = (() => { const a = []; for (let r = 0; r < 22; r++) for (let c = 0; c < 26; c++) { const x = c * 44 + (r % 2) * 22 + (rnd(r * 31 + c) - .5) * 10 - 20, y = 1000 + r * 42; a.push([x, y, rnd(r * 7 + c * 13)]); } return a; })();
S(51.4, 56.5, t => {
  night(); cam(540, 1300, 1.0 + (t - 51.4) * .015);
  ctx.fillStyle = '#1e2026'; ctx.fillRect(-400, 900, W + 800, H);
  const usCx = 230, usCy = 1520;
  const spot = eio(prog(t, 54.6, .5));
  for (const [x, y, r] of CROWD) {
    const isUS = Math.hypot(x - usCx, (y - usCy) * 1.3) < 150;
    const ts = 52.0 + (1 - x / W) * 1.5 + r * .3;
    const sw = !isUS && t > ts;
    const body = sw ? '#4f6878' : ['#4a5240', '#555a4c', '#5a4a40'][Math.floor(r * 3)];
    const head = sw ? '#c9a183' : SKIN;
    const dim = isUS ? 1 : lerp(1, .55, spot);
    ctx.globalAlpha = dim; mini(x, y + (sw ? -Math.max(0, Math.sin((t - ts) * 8)) * 8 * (t - ts < .4) : 0), .9, body, head); ctx.globalAlpha = 1;
  }
  cone(usCx, 500, 80, 380, 1050, .2 * spot);
  label('THE WORLD WENT METRIC', 540, 640, 30, undefined, prog(t, 52.3, .6) * (1 - spot));
  label('USA', usCx, 1300, 30, 'rgba(230,226,216,.95)', spot);
});

// 11. Identity
S(56.5, 59.7, t => {
  night(); cam(540, 1200, 1 + (t - 56.5) * .02); stars(50);
  ground(1450, '#1e2026');
  const cheer = eio(prog(t, 57.6, .4));
  for (let i = 0; i < 60; i++) { const x = (i % 15) * 76 + (Math.floor(i / 15) % 2) * 38, y = 1560 + Math.floor(i / 15) * 70; ctx.globalAlpha = .7; mini(x, y, 1.5, ['#4a5240', '#5a4a40', '#555a4c'][i % 3], SKIN, cheer * (0.6 + rnd(i) * .4) * (1 + Math.sin(t * 6 + i) * .15)); }
  ctx.globalAlpha = 1;
  cone(540, 300, 90, 460, 1130, .2);
  stroke(OUT, 4); line(600, 1430, 600, 880);
  flagUS(602, 880, 230, 150);
  person(540, 1450, { s: 1.15, coat: '#5a4636', hat: 'top', long: true, ra: [2.4, 3.0] });
  label('PART OF ITS IDENTITY', 540, 640, 30, undefined, prog(t, 57.8, .6));
});

// 12. Fun fact: defined by metric
S(59.7, 66.1, t => {
  ctx.fillStyle = '#121316'; ctx.fillRect(0, 0, W, H); cam(540, 1100, 1 + (t - 59.7) * .012);
  cone(540, 200, 90, 900, 1260, .15);
  ctx.fillStyle = '#1b1c20'; ctx.fillRect(-200, 1460, W + 400, H); stroke('#3a3d45', 3); line(-200, 1460, W + 200, 1460);
  label('FUN FACT', 540, 470, 34, 'rgba(230,180,140,.95)', prog(t, 59.9, .5), 12);
  balance(540, 1460, Math.sin(t * 1.5) * .006, .95, () => ironWeight(1, '1 lb'), () => { kgWeight(.9, .7, COPPER, '0.454'); });
  label('1 lb = 0.45359237 kg', 540, 1600, 40, 'rgba(240,236,228,.95)', prog(t, 62.8, .5), 2);
  label('1 ft = 0.3048 m', 540, 1680, 40, 'rgba(240,236,228,.95)', prog(t, 63.5, .5), 2);
  label('DEFINED BY METRIC', 540, 1780, 28, 'rgba(230,180,140,.95)', prog(t, 64.3, .5));
});

// 13. Poll
S(66.1, 69.3, t => {
  ctx.fillStyle = '#121316'; ctx.fillRect(0, 0, W, H); cam(540, 1200, 1 + (t - 66.1) * .015);
  ctx.fillStyle = '#1b1c20'; ctx.fillRect(-200, 1420, W + 400, H); stroke('#3a3d45', 3); line(-200, 1420, W + 200, 1420);
  const a1 = prog(t, 67.5, .3), a2 = prog(t, 67.9, .3);
  cone(270, 300, 60, 340, 1120, .17 * a1); cone(810, 300, 60, 340, 1120, .17 * a2);
  for (const [x, a, f] of [[270, a1, () => ironWeight(1.5, 'lb')], [810, a2, () => kgWeight(1.4, .8)]]) {
    ctx.save(); ctx.globalAlpha = a; rr(x - 90, 1240, 180, 180, 6); fillOut('#2a2b30'); ctx.translate(x, 1240); f(); ctx.restore();
  }
  label('POUNDS', 270, 1480, 30, undefined, a1); label('KILOGRAMS', 810, 1480, 30, undefined, a2);
  person(540, 1500, { s: .95, coat: '#4a5240', flip: Math.sin(t * 2.2) > 0, long: true });
  label('WHICH DO YOU PREFER?', 540, 640, 30, undefined, prog(t, 66.4, .6));
});

// 14. Outro
S(69.3, 80, t => {
  night(); cam(540, 1200, 1 + (t - 69.3) * .02); stars(90); moon(820, 360);
  pine(160, 1420, .9); pine(320, 1420, .65); pine(900, 1420, 1);
  ground(1420);
  const wx = lerp(420, 700, prog(t, 69.4, 3));
  person(wx, 1440, { s: .8, coat: '#3e4a58', hat: 'tricorn', long: true, walk: t * 6 });
  label('FOLLOW FOR MORE HISTORY', 540, 1120, 32, 'rgba(240,236,228,.9)', prog(t, 69.6, .8), 8);
  snow(70, .7);
});

// ---------- compose ----------
// original-clock time -> output time (inverse of WARP); identity without WARP
function toOut(old) {
  if (typeof WARP === 'undefined') return old;
  let lo = 0, hi = WARP.length - 1; if (old >= WARP[hi]) return hi / 30;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (WARP[m] < old) lo = m; else hi = m; }
  return (lo + (old - WARP[lo]) / Math.max(1e-6, WARP[hi] - WARP[lo])) / 30;
}
function drawFrame(t) {
  const tn = t; // output time; animation runs on the original voiceover clock via WARP when present
  if (typeof WARP !== 'undefined') { const k = t * 30, i = Math.min(Math.floor(k), WARP.length - 1), j = Math.min(i + 1, WARP.length - 1), fr = k - Math.floor(k); t = WARP[i] * (1 - fr) + WARP[j] * fr; }
  T = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
  const i = Math.max(0, SCENES.findIndex(s => t >= s.a && t < s.b)); const sc = SCENES[i];
  // calm cross-dissolve centred on each scene boundary; both scenes keep moving during it
  // timed in output seconds (tn), so every dissolve lasts the same even where pauses were cut
  const D = 0.8, A = toOut(sc.a), B = toOut(sc.b);
  let from = null, to = sc, p = 1;
  if (i > 0 && tn - A < D / 2) { from = SCENES[i - 1]; p = (tn - A + D / 2) / D; }
  else if (i + 1 < SCENES.length && B - tn < D / 2) { from = sc; to = SCENES[i + 1]; p = (tn - B + D / 2) / D; }
  if (!from) { ctx.save(); sc.fn(t); ctx.restore(); }
  else {
    p = eio(clamp(p));
    const main = ctx;
    ctx = OFF.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
    ctx.save(); cam(540, 960, 1 + .03 * p); from.fn(t); ctx.restore();
    ctx = main;
    ctx.save(); cam(540, 960, 1.03 - .03 * p); to.fn(t); ctx.restore();
    ctx.globalAlpha = 1 - p; ctx.drawImage(OFF, 0, 0); ctx.globalAlpha = 1;
  }
  // grain + vignette
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  caption(tn);
}
window.drawFrame = drawFrame;
window.ready = document.fonts.load(`700 40px Inter`).then(() => true);
