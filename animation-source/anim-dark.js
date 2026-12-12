// 2D stick-figure explainer — "Why the US doesn't use metric"
// Deterministic: drawFrame(t) renders the frame at time t (seconds).
const W = 1080, H = 1920;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const INK = '#e8edff';
const DARK = '#0b0f1e';
const PANEL = '#1c2340';
let T = 0;
const FONT = 'Inter, "Inter Display", sans-serif';

// ---------- math / easing ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const eio = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const eout = t => 1 - Math.pow(1 - t, 3);
const backOut = t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const prog = (t, t0, d = .4) => clamp((t - t0) / d);
const pop = (t, t0, d = .38) => { const p = prog(t, t0, d); return p <= 0 ? 0 : backOut(p); };
const mix = (c1, c2, p) => { // hex colors
  const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
  const r = Math.round(lerp(a >> 16, b >> 16, p)), g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, p)), bl = Math.round(lerp(a & 255, b & 255, p));
  return `rgb(${r},${g},${bl})`;
};
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

// ---------- primitives ----------
function ink(lw = 9, col = INK) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
function line(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
function circ(x, y, r, fill, stroke = true) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) ctx.stroke(); }
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(s, x, y, size, col = INK, weight = 900, align = 'center', strokeCol = null, sw = 0) {
  ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (strokeCol) { ctx.lineWidth = sw; ctx.strokeStyle = strokeCol; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = col; ctx.fillText(s, x, y);
}
function scaled(x, y, s, fn, rot = 0) { if (s <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fn(); ctx.restore(); }

// chip / banner
function chip(s, x, y, size, bg, fg = '#fff', s0 = 1, rot = 0) {
  scaled(x, y, s0, () => {
    ctx.font = `900 ${size}px ${FONT}`;
    const w = ctx.measureText(s).width + size * 1.1, h = size * 1.75;
    ctx.fillStyle = 'rgba(0,0,0,.18)'; rrect(-w / 2 + 6, -h / 2 + 8, w, h, h / 2); ctx.fill();
    ctx.shadowColor = bg; ctx.shadowBlur = 40; ctx.fillStyle = bg; rrect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.shadowBlur = 0;
    ink(6); ctx.stroke();
    text(s, 0, 2, size, fg);
  }, rot);
}
// unit card (e.g. "kg")
function card(s, x, y, s0, bg, size = 92) {
  scaled(x, y, s0, () => {
    ctx.fillStyle = 'rgba(0,0,0,.18)'; rrect(-95 + 8, -80 + 10, 190, 160, 34); ctx.fill();
    ctx.shadowColor = bg; ctx.shadowBlur = 50; ctx.fillStyle = bg; rrect(-95, -80, 190, 160, 34); ctx.fill(); ctx.shadowBlur = 0; ink(7); ctx.stroke();
    text(s, 0, 4, size, '#fff');
  });
}

// ---------- stick figure ----------
// x,y = point between feet on the ground. Angles in radians measured from straight down,
// positive = toward the figure's right (screen right when not flipped).
function fig(x, y, o = {}) {
  const s = o.s || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  if (o.rot) ctx.rotate(o.rot);
  ink(10);
  const LEG = 150, BODY = 140, HR = 50;
  const ph = o.walk;
  const lp = ph != null ? Math.sin(ph) * 0.5 : 0;
  const lift = ph != null ? Math.abs(Math.cos(ph)) * 8 : 0;
  const hipY = -LEG + lift + (o.dy || 0);
  // legs
  const legA = o.legs || [0.2 + lp, -0.2 - lp];
  if (!o.noLegs) for (const a of legA) line(0, hipY, Math.sin(a) * LEG, hipY + Math.cos(a) * LEG);
  const shY = hipY - BODY + 18, neckY = hipY - BODY;
  line(0, hipY, 0, neckY);
  // arms
  const la = o.la || [-0.35, -0.15], ra = o.ra || [0.35, 0.15];
  const arm = (a, item) => {
    const ex = Math.sin(a[0]) * 72, ey = shY + Math.cos(a[0]) * 72;
    const hx = ex + Math.sin(a[1]) * 68, hy = ey + Math.cos(a[1]) * 68;
    line(0, shY, ex, ey); line(ex, ey, hx, hy);
    if (item) { ctx.save(); ctx.translate(hx, hy); item(); ctx.restore(); ink(10); }
  };
  arm(la, o.itemL); arm(ra, o.itemR);
  // head
  const hy = neckY - HR + 2, lk = o.look || 0;
  ctx.save(); ctx.translate(0, hy); if (o.tilt) ctx.rotate(o.tilt);
  if (o.hair === 'wig') { ctx.fillStyle = '#f2f2f2'; for (const [dx, dy] of [[-46, 8], [46, 8], [-44, 34], [44, 34], [-30, -40], [0, -50], [30, -40]]) { circ(dx, dy, 20, '#f4f4f4'); } }
  if (o.hair === 'red') { ctx.fillStyle = '#b5562b'; ctx.beginPath(); ctx.ellipse(0, -14, 56, 46, 0, Math.PI, 0); ctx.fill(); ink(6); ctx.stroke(); ink(10); line(-48, 10, -66, 52); }
  ink(9); circ(0, 0, HR, '#1c2238');
  // face
  const f = o.face || 'smile';
  ctx.fillStyle = INK;
  if (f === 'x') { ink(5); for (const ex of [-17, 17]) { line(ex + lk - 7, -14, ex + lk + 7, -2); line(ex + lk + 7, -14, ex + lk - 7, -2); } }
  else if (f === 'closed') { ink(5); for (const ex of [-17, 17]) { ctx.beginPath(); ctx.arc(ex + lk, -8, 7, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } }
  else { const er = f === 'shock' ? 8 : 6.5; for (const ex of [-17, 17]) { ctx.beginPath(); ctx.arc(ex + lk, -8, er, 0, 7); ctx.fill(); } }
  if (o.glasses) { ink(4); circ(-17 + lk, -8, 15, null); circ(17 + lk, -8, 15, null); line(-2 + lk, -8, 2 + lk, -8); }
  if (o.patch) { ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(17 + lk, -8, 13, 11, 0, 0, 7); ctx.fill(); ink(4); line(-48, -26, 48, -22); }
  ink(5);
  const talk = o.talk ? (0.35 + 0.65 * Math.abs(Math.sin(o.talk * 13)) * (0.6 + 0.4 * Math.sin(o.talk * 5.3))) : 0;
  if (f === 'shock') { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(lk, 22, 10, 13, 0, 0, 7); ctx.fill(); }
  else if (f === 'sad' || f === 'x') { ctx.beginPath(); ctx.arc(lk, 30, 14, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
  else if (talk > 0.05) { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(lk, 16, 13, 3 + 10 * talk, 0, 0, 7); ctx.fill(); }
  else if (f === 'flat') { line(lk - 12, 18, lk + 12, 18); }
  else { ctx.beginPath(); ctx.arc(lk, 6, 16, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); }
  // hats
  if (o.hat === 'tricorn') {
    ctx.fillStyle = o.hatCol || '#2b3a67'; ctx.beginPath(); ctx.moveTo(-70, -26); ctx.quadraticCurveTo(0, -112, 70, -26); ctx.quadraticCurveTo(0, -52, -70, -26); ctx.fill(); ink(6); ctx.stroke();
    ctx.fillStyle = '#e6b422'; circ(0, -62, 7, '#e6b422', false);
  }
  if (o.hat === 'pirate') {
    ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.moveTo(-78, -28); ctx.quadraticCurveTo(-40, -116, 0, -96); ctx.quadraticCurveTo(40, -116, 78, -28); ctx.quadraticCurveTo(0, -56, -78, -28); ctx.fill(); ink(5); ctx.stroke();
    ctx.fillStyle = '#fff'; circ(0, -66, 11, '#fff', false); ctx.fillStyle = '#18181b'; circ(-4, -68, 2.5, '#18181b', false); circ(4, -68, 2.5, '#18181b', false);
    ink(4, '#fff'); line(-12, -50, 12, -40); line(12, -50, -12, -40);
  }
  if (o.hat === 'cap') {
    ctx.fillStyle = o.hatCol || '#c8102e'; ctx.beginPath(); ctx.arc(0, -18, 50, Math.PI, 0); ctx.closePath(); ctx.fill(); ink(6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(30, -20); ctx.quadraticCurveTo(70, -22, 84, -10); ctx.lineTo(40, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (o.hatStar) { ctx.fillStyle = '#fff'; star(0, -42, 13); }
  }
  if (o.headphones) { ink(8, '#444'); ctx.beginPath(); ctx.arc(0, -4, 58, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.fillStyle = '#555'; rrect(-66, -16, 18, 34, 8); ctx.fill(); rrect(48, -16, 18, 34, 8); ctx.fill(); }
  ctx.restore();
  // shock lines
  if (o.shock) { ink(6); const sp = o.shock; for (let i = -2; i <= 2; i++) { const a = -Math.PI / 2 + i * 0.42; const r1 = 72, r2 = 72 + 34 * sp; line(Math.cos(a) * r1, hy + Math.sin(a) * r1, Math.cos(a) * r2, hy + Math.sin(a) * r2); } }
  if (o.q) { scaled(78, hy - 92, o.q, () => text('?', 0, 0, 96, INK)); }
  if (o.sweat) { ctx.fillStyle = '#5ab0ff'; ctx.beginPath(); ctx.ellipse(58, hy - 30, 9, 14, -.3, 0, 7); ctx.fill(); }
  ctx.restore();
  if (o.label) nameTag(o.label, x, y + 52 * s, o.labelCol || '#ffd24a', o.labelS ?? 1);
}
function nameTag(s, x, y, col, sc = 1) {
  scaled(x, y, sc, () => {
    ctx.font = `800 34px ${FONT}`; const w = ctx.measureText(s).width + 40;
    ctx.fillStyle = col; rrect(-w / 2, -26, w, 52, 14); ctx.fill(); ink(5); ctx.stroke();
    text(s, 0, 2, 34, DARK, 800);
  });
}
function star(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }

// ---------- props ----------
function cloud(x, y, s) { scaled(x, y, s, () => { ctx.fillStyle = 'rgba(150,165,230,.16)'; for (const [dx, dy, r] of [[-60, 10, 42], [-10, -14, 56], [50, 6, 44], [10, 22, 40]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); ctx.fill(); } }); }
function darkCloud(x, y, s, col) { scaled(x, y, s, () => { ctx.fillStyle = col; for (const [dx, dy, r] of [[-70, 10, 50], [-10, -20, 66], [60, 6, 52], [10, 26, 50]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); ctx.fill(); } }); }
function tree(x, y, s = 1) {
  scaled(x, y, s, () => { ctx.fillStyle = '#7a4a24'; ctx.fillRect(-16, -170, 32, 170); ink(6); ctx.strokeRect(-16, -170, 32, 170); circ(0, -250, 120, '#1f6b4a'); ctx.fillStyle = '#26805a'; ctx.beginPath(); ctx.arc(-35, -280, 45, 0, 7); ctx.fill(); });
}
function palm(x, y, s = 1, t = 0) {
  scaled(x, y, s, () => {
    ink(8); ctx.fillStyle = '#9c6b3c'; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-30, -180, 10, -330); ctx.lineTo(30, -326); ctx.quadraticCurveTo(-4, -180, 14, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 6; i++) { const a = -Math.PI + i * Math.PI / 5 + Math.sin(t * 2 + i) * 0.05; ctx.save(); ctx.translate(20, -330); ctx.rotate(a); ctx.fillStyle = '#3f9a4a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(80, -50, 170, 20); ctx.quadraticCurveTo(80, -10, 0, 0); ctx.fill(); ink(5); ctx.stroke(); ctx.restore(); }
  });
}
function flagFR(x, y, w = 150, h = 100, t = 0) {
  ink(8); line(x, y, x, y - 380);
  const fx = x + 4, fy = y - 380;
  const wave = i => Math.sin(t * 4 + i * 0.05) * 6;
  const cols = ['#0055a4', '#ffffff', '#ef4135'];
  for (let k = 0; k < 3; k++) { ctx.fillStyle = cols[k]; ctx.beginPath(); for (let i = 0; i <= w / 3; i += 5) { const xx = k * w / 3 + i; ctx.lineTo(fx + xx, fy + wave(xx)); } for (let i = w / 3; i >= 0; i -= 5) { const xx = k * w / 3 + i; ctx.lineTo(fx + xx, fy + h + wave(xx)); } ctx.closePath(); ctx.fill(); }
  ink(5); ctx.beginPath(); for (let i = 0; i <= w; i += 5) ctx.lineTo(fx + i, fy + wave(i)); for (let i = w; i >= 0; i -= 5) ctx.lineTo(fx + i, fy + h + wave(i)); ctx.closePath(); ctx.stroke();
}
function flagUS(x, y, w = 170, h = 110, t = 0, pole = 380) {
  ink(8); if (pole) line(x, y, x, y - pole);
  const fx = x + 4, fy = y - (pole || 0);
  const wave = i => Math.sin(t * 4 + i * 0.05) * 6;
  for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? '#fff' : '#b22234'; const y0 = fy + k * h / 7; ctx.beginPath(); for (let i = 0; i <= w; i += 5) ctx.lineTo(fx + i, y0 + wave(i)); for (let i = w; i >= 0; i -= 5) ctx.lineTo(fx + i, y0 + h / 7 + 1 + wave(i)); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#3c3b6e'; ctx.beginPath(); for (let i = 0; i <= w * .42; i += 5) ctx.lineTo(fx + i, fy + wave(i)); for (let i = w * .42; i >= 0; i -= 5) ctx.lineTo(fx + i, fy + h * 4 / 7 + wave(i)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff'; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const xx = 10 + c * 16; circ(fx + xx, fy + 12 + r * 18 + wave(xx), 3.5, '#fff', false); }
  ink(5); ctx.beginPath(); for (let i = 0; i <= w; i += 5) ctx.lineTo(fx + i, fy + wave(i)); for (let i = w; i >= 0; i -= 5) ctx.lineTo(fx + i, fy + h + wave(i)); ctx.closePath(); ctx.stroke();
}
function ship(x, y, s, rock = 0, flag = 'fr', t = 0, sails = '#fbf6e9') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rock); ctx.scale(s, s);
  ink(8);
  // mast + sails
  line(0, -40, 0, -380); line(-110, -40, -110, -280);
  ctx.fillStyle = sails;
  ctx.beginPath(); ctx.moveTo(8, -360); ctx.quadraticCurveTo(120, -260, 8, -120); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8, -360); ctx.quadraticCurveTo(-100, -250, -8, -130); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-104, -270); ctx.quadraticCurveTo(-30, -200, -104, -100); ctx.closePath(); ctx.fill(); ctx.stroke();
  // flag
  if (flag === 'fr') { const c = ['#0055a4', '#fff', '#ef4135']; for (let k = 0; k < 3; k++) { ctx.fillStyle = c[k]; ctx.fillRect(2 + k * 22, -380 + Math.sin(t * 6 + k) * 3, 22, 40); } ink(4); ctx.strokeRect(2, -380, 66, 40); }
  if (flag === 'pirate') { ctx.fillStyle = '#111'; ctx.fillRect(2, -385, 80, 54); ctx.fillStyle = '#fff'; circ(42, -364, 11, '#fff', false); ink(4, '#fff'); line(28, -346, 56, -336); line(56, -346, 28, -336); }
  // hull
  ink(8); ctx.fillStyle = '#8a5a33';
  ctx.beginPath(); ctx.moveTo(-230, -50); ctx.lineTo(230, -50); ctx.quadraticCurveTo(200, 40, 150, 50); ctx.lineTo(-170, 50); ctx.quadraticCurveTo(-220, 20, -230, -50); ctx.closePath(); ctx.fill(); ctx.stroke();
  ink(5); line(-210, -15, 205, -15);
  for (let i = -150; i <= 150; i += 75) circ(i, 14, 9, '#3b2616');
  ctx.restore();
}
function waves(y0, amp, t, col, col2, speed = 1, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha;
  for (let L = 0; L < 3; L++) {
    const yy = y0 + L * 60, a = amp * (1 - L * 0.2);
    ctx.fillStyle = L % 2 ? col2 : col;
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W + 10; x += 12) ctx.lineTo(x, yy + Math.sin(x * 0.012 + t * 2.2 * speed + L * 1.7) * a + Math.sin(x * 0.031 - t * 3.1 * speed + L) * a * 0.35);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    ink(5, 'rgba(255,255,255,.55)'); ctx.beginPath();
    for (let x = 0; x <= W + 10; x += 12) ctx.lineTo(x, yy + Math.sin(x * 0.012 + t * 2.2 * speed + L * 1.7) * a + Math.sin(x * 0.031 - t * 3.1 * speed + L) * a * 0.35);
    ctx.stroke();
  }
  ctx.restore();
}
function waveY(x, y0, amp, t, speed = 1) { return y0 + Math.sin(x * 0.012 + t * 2.2 * speed) * amp + Math.sin(x * 0.031 - t * 3.1 * speed) * amp * 0.35; }
function rain(t, n, alpha) { ctx.save(); ctx.globalAlpha = alpha; ink(4, '#cfe0ff'); for (let i = 0; i < n; i++) { const x = (rnd(i) * W * 1.3 + t * 300) % (W * 1.2) - 100, y = (rnd(i + 99) * H + t * 1700) % H; line(x, y, x - 22, y + 70); } ctx.restore(); }
function bolt(x, y, s, alpha) { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#ffe14a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, 190); ctx.lineTo(-10, 180); ctx.lineTo(-50, 380); ctx.lineTo(70, 140); ctx.lineTo(15, 150); ctx.lineTo(50, 0); ctx.closePath(); ctx.fill(); ink(6); ctx.stroke(); ctx.restore(); }
function flash(t, times) { let a = 0; for (const tt of times) { const d = t - tt; if (d >= 0 && d < .5) a = Math.max(a, (1 - d / .5) * (d < .08 ? 1 : .6)); } return a; }
function bubble(x, y, w, h, s0, fn, tailX = 0, think = false) {
  scaled(x, y, s0, () => {
    ctx.fillStyle = PANEL; ink(7);
    if (think) { circ(tailX * .5, h / 2 + 40, 16, PANEL); circ(tailX * .8, h / 2 + 78, 10, PANEL); }
    rrect(-w / 2, -h / 2, w, h, 40); ctx.fill(); ctx.stroke();
    if (!think) { ctx.beginPath(); ctx.moveTo(-30 + tailX * 0.2, h / 2 - 4); ctx.lineTo(tailX, h / 2 + 70); ctx.lineTo(30 + tailX * 0.2, h / 2 - 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = PANEL; ctx.fillRect(-26 + tailX * 0.2, h / 2 - 12, 52, 12); }
    fn();
  });
}
function meterBar(len = 300) { ctx.fillStyle = '#d9822b'; rrect(-len / 2, -16, len, 32, 8); ctx.fill(); ink(5); ctx.stroke(); ink(3); for (let i = 1; i < 10; i++) { const x = -len / 2 + i * len / 10; line(x, -16, x, i === 5 ? 6 : -2); } ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-len / 2 + 6, -12, len - 12, 6); }
function kgWeight(s = 1) { ctx.save(); ctx.scale(s, s); ctx.fillStyle = '#c97526'; ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(48, 0); ctx.lineTo(48, -78); ctx.ellipse(0, -78, 48, 14, 0, 0, Math.PI, true); ctx.closePath(); ctx.fill(); ink(5); ctx.stroke(); ctx.fillStyle = '#e39a4c'; ctx.beginPath(); ctx.ellipse(0, -78, 48, 14, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-36, -64, 12, 56); ctx.restore(); text('1 kg', 0, -36 * s, 28 * s, '#fff'); }
function lightbulb(x, y, s) { scaled(x, y, s, () => { ink(6); ctx.fillStyle = '#ffe14a'; ctx.beginPath(); ctx.arc(0, -20, 46, Math.PI * .8, Math.PI * 2.2); ctx.lineTo(18, 30); ctx.lineTo(-18, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#aaa'; ctx.fillRect(-18, 30, 36, 22); ctx.strokeRect(-18, 30, 36, 22); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(Math.cos(a) * 64, -20 + Math.sin(a) * 64, Math.cos(a) * 84, -20 + Math.sin(a) * 84); } }); }
function heart(x, y, s, col) { scaled(x, y, s, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-140, -30, -70, -130, 0, -60); ctx.bezierCurveTo(70, -130, 140, -30, 0, 60); ctx.fill(); ink(7); ctx.stroke(); }); }
function stamp(s, x, y, s0, col, rot = -0.12, size = 84) { scaled(x, y, s0, () => { ctx.font = `900 ${size}px ${FONT}`; const w = ctx.measureText(s).width + 50; ink(9, col); rrect(-w / 2, -size * .75, w, size * 1.5, 16); ctx.stroke(); text(s, 0, 4, size, col); }, rot); }

// ---------- backgrounds ----------
function sky(c1 = '#060a1c', c2 = '#1b2452', stars = true) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(.6, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (!stars) return;
  for (let i = 0; i < 90; i++) { const a = 0.35 + 0.65 * Math.abs(Math.sin(T * (0.8 + rnd(i + 5) * 2) + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.8})`; const r = 1.5 + rnd(i + 3) * 2.5; ctx.beginPath(); ctx.arc(rnd(i) * W, rnd(i + 50) * 1100, r, 0, 7); ctx.fill(); }
  ctx.save(); ctx.shadowColor = '#fff3c4'; ctx.shadowBlur = 80; ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(900, 170, 54, 0, 7); ctx.fill(); ctx.restore(); ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(878, 156, 50, 0, 7); ctx.fill(); }
function park(t, ground = 1250) {
  sky();
  cloud(200 + (t * 12) % 1400 - 200, 360, 1.1); cloud(800 + (t * 8) % 1400 - 300, 520, .8);
  // hedge
  ctx.fillStyle = '#17473a'; ctx.beginPath(); ctx.moveTo(0, ground - 40); for (let x = 0; x <= W; x += 60) ctx.quadraticCurveTo(x + 30, ground - 95, x + 60, ground - 40); ctx.lineTo(W, ground); ctx.lineTo(0, ground); ctx.fill();
  ctx.fillStyle = '#1d5a45'; ctx.fillRect(0, ground - 45, W, H);
  ctx.fillStyle = '#2b2a45'; ctx.fillRect(0, ground + 20, W, 140);
  ctx.fillStyle = '#16443a'; ctx.fillRect(0, ground + 160, W, H);
  ink(5, 'rgba(255,255,255,.12)'); line(0, ground + 20, W, ground + 20); line(0, ground + 160, W, ground + 160);
}
const GLOW = { '#f6eee0': '#3a5bd9', '#fdf3e1': '#d9822b', '#eef6ff': '#2bb673', '#fff7d6': '#ffb300' };
function paper(c = '#f4efe4') { ctx.fillStyle = '#0e1222'; ctx.fillRect(0, 0, W, H); const gl = ctx.createRadialGradient(W / 2, 760, 40, W / 2, 760, 900); gl.addColorStop(0, (GLOW[c] || '#3a5bd9') + '44'); gl.addColorStop(1, '#0e122200'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgba(255,255,255,.03)'; for (let i = 0; i < 220; i++) { ctx.fillRect(rnd(i) * W, rnd(i + 7) * H, 3, 3); } }
function shadow(x, y, w) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * .18, 0, 0, 7); ctx.fill(); }

// ---------- map ----------
const LAND = {
  na: [[60, 380], [180, 300], [330, 290], [430, 340], [470, 430], [430, 520], [470, 600], [420, 700], [350, 760], [300, 850], [240, 880], [200, 820], [120, 760], [70, 640], [40, 500]],
  ca: [[240, 880], [300, 930], [330, 990], [300, 1010], [250, 960]],
  sa: [[330, 1060], [430, 1060], [520, 1140], [540, 1260], [470, 1420], [400, 1560], [350, 1520], [330, 1380], [300, 1200]],
  eu: [[790, 330], [900, 280], [1040, 300], [1080, 330], [1080, 640], [1000, 640], [930, 680], [860, 640], [820, 560], [780, 470], [820, 420]],
  af: [[800, 720], [940, 700], [1080, 740], [1080, 1300], [1000, 1330], [930, 1180], [860, 1030], [790, 900]],
  isl: [[360, 960, 20], [410, 975, 16], [450, 990, 12], [480, 1010, 10], [505, 1030, 9]]
};
function blob(pts, col) { ctx.fillStyle = col; ctx.beginPath(); const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (i === 0) ctx.moveTo(mx, my); else ctx.quadraticCurveTo(a[0], a[1], mx, my); } const a = pts[0], b = pts[1]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.closePath(); ctx.fill(); ink(6); ctx.stroke(); }
function mapBG(t) {
  ctx.fillStyle = '#0b1f33'; ctx.fillRect(0, 0, W, H);
  ink(2, 'rgba(120,200,255,.12)'); for (let y = 200; y < H; y += 120) line(0, y, W, y); for (let x = 60; x < W; x += 120) line(x, 0, x, H);
  for (const k of ['na', 'ca', 'sa', 'eu', 'af']) blob(LAND[k], '#25384f');
  for (const [x, y, r] of LAND.isl) { ink(5); circ(x, y, r, '#25384f'); }
  text('ATLANTIC', 640, 760, 44, 'rgba(120,200,255,.3)', 900); text('OCEAN', 640, 810, 44, 'rgba(120,200,255,.3)', 900);
}

// ---------- captions ----------
const CHUNKS = (() => {
  const out = []; let cur = [];
  WORDS.forEach((w, i) => {
    cur.push(w);
    const endP = /[.,?!:]$/.test(w[1]);
    const gap = i + 1 < WORDS.length ? WORDS[i + 1][0] - w[0] : 9;
    if (endP || cur.length >= 3 || gap > 0.9) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out.map((c, i) => ({ words: c, t0: c[0][0], t1: i + 1 < out.length ? Math.min(out[i + 1][0][0], c[c.length - 1][0] + 1.4) : 99 }));
})();
const KEY = /^(kilograms|meters|kilometers|pounds|miles|feet|storm|1790s|metric|Jefferson|Dombey|copper|kilogram|meter|Atlantic|Caribbean|pirates|prison|died|never|identity|Fun|fact|pound|foot|prefer|Follow|history|wild|America|Americans)$/i;
function captions(t) {
  const c = CHUNKS.find(c => t >= c.t0 && t < c.t1); if (!c) return;
  const y = 1530;
  const sz = 76;
  ctx.font = `900 ${sz}px ${FONT}`;
  const parts = c.words.map(w => w[1].toUpperCase());
  const space = 36, widths = parts.map(p => ctx.measureText(p).width);
  const total = widths.reduce((a, b) => a + b, 0) + space * (parts.length - 1);
  let x = W / 2 - total / 2;
  const intro = pop(t, c.t0, .22);
  scaled(W / 2, y, 0.85 + 0.15 * intro, () => {
    let xx = -total / 2;
    parts.forEach((p, i) => {
      const active = t >= c.words[i][0] && (i + 1 >= c.words.length || t < c.words[i + 1][0]);
      const key = KEY.test(c.words[i][1].replace(/[^A-Za-z0-9]/g, ''));
      const col = active ? '#ffd400' : (key ? '#7fe3ff' : '#ffffff');
      const s = active ? 1.08 : 1;
      scaled(xx + widths[i] / 2, 0, s, () => text(p, 0, 0, sz, col, 900, 'center', DARK, 16));
      xx += widths[i] + space;
    });
  });
}

// ---------- scenes ----------
// each: [start, end, fn(t)]
const SCENES = [];
const S = (a, b, fn) => SCENES.push({ a, b, fn });

// 1. Hook: metric world vs USA
S(0, 8.3, t => {
  park(t);
  chip('WHY IS THE US DIFFERENT?', W / 2, 250, 50, '#ffd24a', DARK, pop(t, 0.15));
  // left group
  text('MOST OF THE WORLD', 210, 400, 34, INK, 900);
  card('kg', 210, 520, pop(t, 1.74), '#2f7de1');
  card('m', 210, 710, pop(t, 2.84), '#2f7de1');
  card('km', 210, 900, pop(t, 3.52), '#2f7de1', 84);
  // right group
  flagUS(800, 470, 120, 78, t, 0);
  text('USA', 960, 400, 34, INK, 900);
  card('lb', 870, 600, pop(t, 5.76), '#d8343f');
  card('mi', 870, 790, pop(t, 6.5), '#d8343f');
  card('ft', 870, 980, pop(t, 7.08), '#d8343f');
  // narrator
  const pl = eio(prog(t, 1.5, .4)) * (1 - eio(prog(t, 4.4, .3)));
  const pr = eio(prog(t, 4.6, .3)) * (1 - eio(prog(t, 7.3, .3)));
  const sh = eio(prog(t, 7.3, .3));
  fig(540, 1250, {
    s: 1.35, talk: t < 7.6 ? t : 0, headphones: true, glasses: true,
    la: [lerp(lerp(-0.35, -2.1, pl), -1.0, sh), lerp(lerp(-0.15, -2.0, pl), -2.4, sh)],
    ra: [lerp(lerp(0.35, 2.1, pr), 1.0, sh), lerp(lerp(0.15, 2.0, pr), 2.4, sh)],
    look: lerp(lerp(0, -8, pl), 8, pr), q: pop(t, 7.4), face: t > 7.3 ? 'flat' : 'smile'
  });
  shadow(540, 1255, 110);
});

// 2. Teaser: storm at sea
S(8.3, 13.1, t => {
  const fl = flash(t, [9.85, 10.95]);
  sky('#05070f', '#1d2333', false);
  darkCloud(250, 300, 1.6, '#2c3447'); darkCloud(800, 360, 1.8, '#343d52'); darkCloud(520, 220, 1.4, '#262d3d');
  bolt(720, 380, 1.3, fl > 0.2 ? 1 : 0); bolt(300, 360, 1, flash(t, [10.95]) > .2 ? 1 : 0);
  const sx = 540, rock = Math.sin(t * 2.6) * 0.14;
  ship(sx, waveY(sx, 1120, 40, t, 1.4) - 10, 1.1, rock, 'fr', t);
  waves(1100, 40, t, '#10304f', '#173f66', 1.4);
  rain(t, 120, .7);
  ctx.fillStyle = `rgba(255,255,255,${fl * .5})`; ctx.fillRect(0, 0, W, H);
  chip('A STORM AT SEA', W / 2, 260, 64, '#ffd24a', DARK, pop(t, 9.85));
  stamp('WILD STORY!', W / 2, 1720, pop(t, 11.7), '#ff5a5f', -0.1, 70);
});

// 3. France invents metric; Jefferson wants it
S(13.1, 20.6, t => {
  paper('#f6eee0');
  // floor
  ctx.fillStyle = '#231f36'; ctx.fillRect(0, 1250, W, H); ink(6); line(0, 1250, W, 1250);
  ctx.shadowColor = '#ff4d4d'; ctx.shadowBlur = 40; text(`1790s`, W / 2, 300, 150 * Math.max(0.001, pop(t, 13.74)), '#ff5a4e', 900, 'center', DARK, 10); ctx.shadowBlur = 0;
  flagFR(90, 1250, 150, 100, t);
  // scientist with wig
  const bulb = pop(t, 16.1);
  fig(330, 1250, { s: 1.25, hair: 'wig', talk: 0, la: [-0.35, -0.15], ra: [lerp(0.4, 2.2, eio(prog(t, 15.6, .4))), lerp(0.2, 2.6, eio(prog(t, 15.6, .4)))], itemR: () => { ctx.rotate(-1.2); meterBar(220); }, label: 'French scientists', labelCol: '#cfe3ff' });
  lightbulb(330, 690, bulb);
  chip('METRIC SYSTEM', 330, 520, 46, '#2f7de1', '#fff', pop(t, 16.36));
  // Jefferson walks in
  const jp = eio(prog(t, 17.6, 1.3));
  const jx = lerp(1250, 790, jp), walking = jp > 0 && jp < 1;
  flagUS(930, 1250, 120, 80, t, 330);
  fig(jx, 1250, { s: 1.25, flip: true, hair: 'red', walk: walking ? t * 9 : null, talk: t > 19.3 && t < 20.5 ? t : 0, label: 'Thomas Jefferson', labelS: pop(t, 17.9), ra: [lerp(0.35, 1.6, eio(prog(t, 19.2, .3))), lerp(0.15, 2.2, eio(prog(t, 19.2, .3)))] });
  bubble(700, 660, 380, 170, pop(t, 19.2), () => { text('America should', 0, -28, 40, INK, 800); text('use this too!', 0, 28, 40, INK, 800); }, 60);
  shadow(330, 1255, 100); shadow(jx, 1255, 100);
});

// 4. Dombey sails for America (dock on right = France side, sails left/west)
S(20.6, 25.7, t => {
  sky();
  cloud(220, 380, 1); cloud(760, 300, .9);
  text('FRANCE', 900, 600, 46, 'rgba(255,255,255,.3)', 900); text('AMERICA ←', 200, 600, 46, 'rgba(255,255,255,.3)', 900);
  // dock
  const sail = clamp((t - 24.38) / 1.3) ** 2;
  const shipX = 380 - sail * 900, rock = Math.sin(t * 2) * 0.04;
  ship(shipX, waveY(380, 1210, 14, t) - 6, .95, rock, 'fr', t);
  // Dombey walking from right to ship, then hop
  const wp = eio(prog(t, 21.0, 2.0)), hop = eio(prog(t, 23.2, .6));
  let dx = lerp(1000, 610, wp), dy = 1150;
  if (hop > 0) { dx = lerp(610, 430, hop) - sail * 900; dy = lerp(1150, 1150, hop) - Math.sin(hop * Math.PI) * 120; }
  ctx.fillStyle = '#8a5a33'; ctx.fillRect(560, 1150, 520, 34); ink(6); ctx.strokeRect(560, 1150, 520, 34);
  for (const px of [600, 760, 920, 1060]) { ctx.fillStyle = '#6b4424'; ctx.fillRect(px - 14, 1184, 28, 200); ctx.strokeRect(px - 14, 1184, 28, 200); }
  fig(dx, dy, { s: 1.05, flip: true, hat: 'tricorn', walk: wp > 0 && wp < 1 ? t * 9 : null, la: [-0.35, -0.15], ra: [0.5, 0.2], itemR: () => { ctx.fillStyle = '#8b5e3c'; rrect(-30, 0, 60, 46, 8); ctx.fill(); ink(5); ctx.stroke(); }, label: 'Joseph Dombey', labelS: pop(t, 22.85), labelCol: '#ffd24a' });
  waves(1200, 14, t, '#14365c', '#1b4675', .8);
  chip('FRANCE SENDS A SCIENTIST', W / 2, 260, 46, '#ffd24a', DARK, pop(t, 21.0));
  chip('→ TO AMERICA', W / 2, 380, 46, '#2f7de1', '#fff', pop(t, 24.6));
});

// 5. Copper standard
S(25.7, 31.7, t => {
  paper('#fdf3e1');
  const r = ctx.createRadialGradient(W / 2, 800, 50, W / 2, 800, 700); r.addColorStop(0, 'rgba(255,160,60,.28)'); r.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
  chip('COPPER STANDARD', W / 2, 250, 56, '#d9822b', '#fff', pop(t, 26.7));
  const lift = eio(prog(t, 27.4, .5)), lift2 = eio(prog(t, 28.6, .5));
  fig(W / 2, 1300, {
    s: 1.6, hat: 'tricorn', talk: t < 31 ? t : 0,
    la: [lerp(-0.35, -2.5, lift), lerp(-0.15, -3.0, lift)],
    ra: [lerp(0.35, 1.2, lift2), lerp(0.15, 2.4, lift2)],
    itemR: lift2 > 0 ? () => { ctx.save(); ctx.translate(30, 10); kgWeight(1.3 * pop(t, 28.8)); ctx.restore(); } : null
  });
  // meter bar above head spanning hands
  scaled(W / 2 - 40, 640, pop(t, 27.6), () => { meterBar(520); });
  text('1 METER', W / 2 - 40, 570, 54 * Math.max(.001, pop(t, 27.84)), '#d9822b', 900, 'center', DARK, 8);
  text('1 KILOGRAM', 790, 910, 48 * Math.max(.001, pop(t, 28.92)), '#d9822b', 900, 'center', DARK, 8);
  bubble(250, 780, 250, 190, pop(t, 29.9), () => { flagUS(-70, 50, 140, 90, t, 0); }, 60, true);
  shadow(W / 2, 1305, 130);
});

// 6. Storm hits mid-Atlantic
S(31.7, 35.4, t => {
  const st = eio(prog(t, 33.6, .6));
  sky(mix('#060a1c', '#05070f', st), mix('#1b2452', '#1d2333', st));
  cloud(300, 350, 1); cloud(820, 430, .9);
  ctx.save(); ctx.globalAlpha = st; darkCloud(240, 300, 1.7, '#2a3142'); darkCloud(820, 340, 1.9, '#30384b'); darkCloud(540, 210, 1.5, '#23293a'); ctx.restore();
  const fl = flash(t, [33.96, 34.6]);
  bolt(800, 360, 1.3, fl > .2 ? 1 : 0);
  const amp = lerp(14, 55, st), sx = 540, rock = Math.sin(t * 2.4) * lerp(0.03, 0.2, st);
  const sy = waveY(sx, 1120, amp, t, 1 + st) - 10;
  ship(sx, sy, 1.15, rock, 'fr', t);
  // Dombey on deck
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(rock); fig(130, -62, { s: .62, hat: 'tricorn', face: st > .3 ? 'shock' : 'smile', shock: st > .3 ? pop(t, 34.0) : 0, la: st > .3 ? [-2.4, -2.8] : [-0.35, -0.15], ra: st > .3 ? [2.4, 2.8] : [0.35, 0.15] }); ctx.restore();
  waves(1100, amp, t, mix('#14365c', '#10304f', st), mix('#1b4675', '#173f66', st), 1 + st);
  rain(t, 130, st * .8);
  ctx.fillStyle = `rgba(255,255,255,${fl * .5})`; ctx.fillRect(0, 0, W, H);
  chip('MIDDLE OF THE ATLANTIC', W / 2, 260, 46, '#ffd24a', DARK, pop(t, 32.3));
  stamp('STORM!', W / 2, 420, pop(t, 33.96), '#ff5a5f', -0.08, 90);
});

// 7. Map: blown off course to the Caribbean
S(35.4, 38.8, t => {
  mapBG(t);
  flagFR(860, 520, 90, 60, t); ctx.fillStyle = 'rgba(0,0,0,0)';
  text('FRANCE', 930, 560, 34, INK, 900);
  text('USA', 290, 520, 40, INK, 900);
  // planned route (gray dashed)
  ctx.setLineDash([18, 16]); ink(7, 'rgba(220,230,255,.4)'); ctx.beginPath(); ctx.moveTo(840, 480); ctx.quadraticCurveTo(650, 380, 450, 470); ctx.stroke(); ctx.setLineDash([]);
  text('PLAN', 650, 380, 32, 'rgba(220,230,255,.6)', 900);
  // actual route
  const P0 = [840, 480], P1 = [700, 900], P2 = [430, 960];
  const pr = eio(prog(t, 35.7, 2.0));
  const qp = u => [(1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]];
  ctx.shadowColor = '#ff3b47'; ctx.shadowBlur = 25; ink(9, '#ff3b47'); ctx.setLineDash([22, 14]); ctx.beginPath(); for (let u = 0; u <= pr; u += .01) { const [x, y] = qp(u); u === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur = 0;
  const [shx, shy] = qp(pr); ship(shx, shy + 20, .28, Math.sin(t * 5) * .15, 'fr', t);
  // wind
  ink(6, 'rgba(255,255,255,.9)'); for (let i = 0; i < 5; i++) { const x = ((t * 500 + i * 230) % 1200) - 100, y = 680 + i * 50; ctx.beginPath(); ctx.moveTo(x + 120, y - 30); ctx.quadraticCurveTo(x + 60, y - 10, x, y + 30); ctx.stroke(); }
  chip('BLOWN OFF COURSE!', W / 2, 260, 54, '#ff5a5f', '#fff', pop(t, 36.0));
  chip('CARIBBEAN', 420, 1070, 44, '#ffd24a', DARK, pop(t, 37.6));
});

// 8. British pirates capture him; prison
S(38.8, 45.4, t => {
  const dim = eio(prog(t, 44.4, .8));
  sky();
  // sea + pirate ship
  ctx.fillStyle = '#123456'; ctx.fillRect(0, 900, W, 300);
  const px = lerp(-300, 760, eout(prog(t, 38.9, 1.5)));
  ship(px, 960, .55, Math.sin(t * 2) * .05, 'pirate', t, '#3a3a3a');
  ctx.fillStyle = '#123456'; ctx.fillRect(0, 960, W, 240);
  ink(4, 'rgba(255,255,255,.25)'); for (let i = 0; i < 6; i++) { const x = (i * 210 + t * 30) % W; line(x, 1000 + i % 3 * 50, x + 60, 1000 + i % 3 * 50); }
  // beach
  ctx.fillStyle = '#3a3248'; ctx.beginPath(); ctx.moveTo(0, 1180); ctx.quadraticCurveTo(540, 1110, W, 1180); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill(); ink(6); ctx.stroke();
  palm(940, 1260, 1.1, t);
  chip('BRITISH PIRATES', W / 2, 260, 56, '#18181b', '#fff', pop(t, 40.3));
  // pirates walk in from left
  const wk = eout(prog(t, 40.0, 1.6));
  const cap = t > 41.8;
  const p1 = lerp(-200, 300, wk), p2 = lerp(-380, 160, wk);
  const sword = () => { ctx.rotate(-2.6); ink(6, '#bbb'); line(0, 0, 0, 120); ink(8, '#6b4424'); line(-18, 0, 18, 0); };
  fig(p2, 1330, { s: 1.15, hat: 'pirate', walk: wk > 0 && wk < 1 ? t * 9 : null, face: 'smile', ra: [1.3, 1.5], itemR: sword });
  fig(p1, 1330, { s: 1.2, hat: 'pirate', patch: true, walk: wk > 0 && wk < 1 ? t * 9 : null, ra: cap ? [1.6, 1.6] : [1.3, 1.5], itemR: cap ? null : sword });
  // Dombey
  const dz = eio(prog(t, 41.8, .3));
  fig(620, 1330, { s: 1.2, hat: 'tricorn', face: t > 43.6 ? 'sad' : (t > 41.7 ? 'shock' : 'smile'), shock: t > 41.7 && t < 43.6 ? pop(t, 41.8) : 0, la: [lerp(-0.35, -2.6, dz), lerp(-0.15, -3, dz)], ra: [lerp(0.35, 2.6, dz), lerp(0.15, 3, dz)], label: 'Dombey' });
  // cage
  const cg = eout(prog(t, 42.9, .45));
  if (cg > 0) {
    const top = lerp(-400, 900, cg);
    ctx.fillStyle = 'rgba(60,60,60,.12)'; ctx.fillRect(470, top, 300, 1360 - top < 0 ? 0 : Math.min(460, 1360 - top));
    ink(14, '#3b3b3b'); for (let i = 0; i <= 5; i++) line(470 + i * 60, top, 470 + i * 60, top + 460);
    ink(18, '#2b2b2b'); line(455, top, 785, top); line(455, top + 460, 785, top + 460);
  }
  shadow(620, 1335, 100);
  if (dim > 0) { ctx.fillStyle = `rgba(30,30,40,${dim * .55})`; ctx.fillRect(0, 0, W, H); }
  chip('HE DIED IN PRISON', W / 2, 420, 50, '#5b5b66', '#fff', pop(t, 44.4));
});

// 9. Metric never reached America; US kept old units
S(45.4, 51.4, t => {
  park(t);
  flagUS(860, 1250, 150, 96, t, 420);
  // metric package with X
  scaled(270, 760, pop(t, 45.7), () => {
    ctx.fillStyle = '#c99a5b'; rrect(-150, -110, 300, 220, 16); ctx.fill(); ink(7); ctx.stroke();
    ink(5); line(-150, -40, 150, -40);
    text('METRIC', 0, -75, 44, DARK, 900);
    ctx.save(); ctx.translate(-60, 70); meterBar(150); ctx.restore(); ctx.save(); ctx.translate(75, 90); kgWeight(.7); ctx.restore();
  });
  const xp = pop(t, 46.9);
  if (xp > 0) { scaled(270, 760, xp, () => { ink(26, '#e0313b'); line(-150, -150, 150, 150); line(150, -150, -150, 150); }); }
  stamp('NEVER ARRIVED', 270, 960, pop(t, 47.3), '#e0313b', -0.1, 46);
  // US guy
  fig(700, 1250, { s: 1.3, hat: 'cap', hatStar: true, face: 'smile', talk: t > 48.6 && t < 50.6 ? t : 0, ra: [lerp(0.35, 2.3, eio(prog(t, 49.6, .4))), lerp(0.15, 2.9, eio(prog(t, 49.6, .4)))], label: 'USA', labelCol: '#ffb3b8' });
  card('lb', 520, 560, pop(t, 49.7), '#d8343f'); card('ft', 740, 470, pop(t, 49.9), '#d8343f'); card('mi', 960, 560, pop(t, 50.1), '#d8343f');
  chip('KEPT THE OLD UNITS', W / 2, 260, 50, '#ffd24a', DARK, pop(t, 49.6));
  shadow(700, 1255, 100);
});

// 10. The world switched to metric; the US didn't
S(51.4, 56.5, t => {
  paper('#eef6ff');
  chip('THE WORLD WENT METRIC', W / 2, 250, 50, '#2f7de1', '#fff', pop(t, 51.7));
  const names = ['UK', 'France', 'India', 'China', 'Brazil', 'Japan', 'Canada', 'Australia', 'Germany', 'Mexico', 'Kenya', 'USA'];
  names.forEach((n, i) => {
    const c = i % 3, r = Math.floor(i / 3);
    const x = 210 + c * 330, y = 470 + r * 220;
    const isUS = n === 'USA';
    const flip = isUS ? 0 : eio(prog(t, 52.0 + i * 0.22, .3));
    const shake = isUS ? Math.sin(t * 40) * 10 * clamp(1 - Math.abs(t - 55.1) / 0.6) : 0;
    scaled(x + shake, y, pop(t, 51.6 + i * .05), () => {
      ctx.save(); ctx.scale(1, Math.abs(Math.cos(flip * Math.PI)) || .02);
      const green = flip > .5;
      ctx.fillStyle = isUS ? '#d8343f' : (green ? '#2bb673' : '#bfbfbf'); rrect(-145, -85, 290, 170, 26); ctx.fill(); ink(6); ctx.stroke();
      text(n.toUpperCase(), 0, -30, n.length > 7 ? 38 : 44, '#fff', 900);
      text(isUS ? 'lb · ft · mi' : (green ? 'kg · m  ✓' : 'old units'), 0, 34, 36, '#fff', 800);
      ctx.restore();
    });
  });
  stamp('NOPE!', 870, 1300, pop(t, 54.8), '#e0313b', 0.12, 70);
});

// 11. Identity
S(56.5, 59.7, t => {
  park(t);
  const hb = 1 + Math.sin(t * 8) * 0.04;
  heart(W / 2, 560, 2.1 * pop(t, 56.6) * hb, '#e0313b');
  if (t > 56.7) { text('lb · ft · mi', W / 2, 520, 70, '#fff', 900, 'center', DARK, 8); }
  flagUS(140, 1250, 140, 90, t, 360); flagUS(870, 1250, 140, 90, t + 1, 360);
  fig(W / 2, 1250, { s: 1.35, hat: 'cap', hatStar: true, face: 'closed', la: [-1.0, 0.6], ra: [1.0, -0.6], tilt: Math.sin(t * 3) * 0.08 });
  chip('PART OF ITS IDENTITY', W / 2, 260, 50, '#ffd24a', DARK, pop(t, 57.6));
  shadow(W / 2, 1255, 110);
});

// 12. Fun fact
S(59.7, 66.1, t => {
  paper('#fff7d6');
  ctx.save(); ctx.translate(W / 2, 800); ctx.rotate(t * .15); ctx.fillStyle = 'rgba(255,190,0,.07)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1400); ctx.lineTo(90, -1400); ctx.fill(); } ctx.restore();
  chip('FUN FACT', W / 2, 300, 80, '#ff5a5f', '#fff', pop(t, 59.88), Math.sin(t * 3) * 0.03);
  text('The US defines its units', W / 2, 470, 46 * Math.max(.001, pop(t, 61.0)), INK, 800);
  text('using metric!', W / 2, 530, 46 * Math.max(.001, pop(t, 61.0)), INK, 800);
  scaled(W / 2, 680, pop(t, 62.8), () => { ctx.fillStyle = PANEL; rrect(-430, -70, 860, 140, 30); ctx.fill(); ink(7); ctx.stroke(); text('1 lb = 0.45359237 kg', 0, 4, 60, '#d8343f', 900); });
  scaled(W / 2, 850, pop(t, 63.5), () => { ctx.fillStyle = PANEL; rrect(-430, -70, 860, 140, 30); ctx.fill(); ink(7); ctx.stroke(); text('1 ft = 0.3048 m', 0, 4, 60, '#2f7de1', 900); });
  const mb = t > 64.3;
  fig(W / 2, 1390, { s: 1.0, headphones: true, glasses: true, face: mb ? 'shock' : 'smile', shock: mb ? pop(t, 64.4) : 0, talk: !mb && t > 60.9 ? t : 0, la: mb ? [-2.4, -2.9] : [-0.35, -0.15], ra: mb ? [2.4, 2.9] : [0.35, 0.15] });
  shadow(W / 2, 1395, 90);
});

// 13. Poll
S(66.1, 69.3, t => {
  park(t);
  chip('WHICH DO YOU PREFER?', W / 2, 270, 54, '#ffd24a', DARK, pop(t, 66.3));
  const bob = i => Math.sin(t * 4 + i) * 8;
  scaled(290, 480 + bob(0), pop(t, 67.5), () => { ctx.fillStyle = '#d8343f'; rrect(-185, -120, 370, 240, 40); ctx.fill(); ink(8); ctx.stroke(); text('POUNDS', 0, -30, 64, '#fff'); text('lb', 0, 45, 60, '#fff', 800); });
  scaled(790, 480 + bob(2), pop(t, 67.9), () => { ctx.fillStyle = '#2f7de1'; rrect(-185, -120, 370, 240, 40); ctx.fill(); ink(8); ctx.stroke(); text('KILOGRAMS', 0, -30, 56, '#fff'); text('kg', 0, 45, 60, '#fff', 800); });
  text('OR', 540, 480, 56, INK, 900);
  fig(540, 1300, { s: 1.1, headphones: true, glasses: true, talk: t < 68.4 ? t : 0, la: [-1.0, -2.4], ra: [1.0, 2.4] });
  chip('COMMENT BELOW', W / 2, 700, 44, PANEL, INK, pop(t, 68.4));
  shadow(540, 1305, 90);
});

// 14. Follow
S(69.3, 80, t => {
  sky('#0a0820', '#2a1745');
  ctx.save(); ctx.translate(W / 2, 700); ctx.rotate(t * .2); ctx.fillStyle = 'rgba(160,120,255,.08)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1400); ctx.lineTo(90, -1400); ctx.fill(); } ctx.restore();
  text('MORE HISTORY', W / 2, 300, 92 * Math.max(.001, pop(t, 69.6)), INK, 900);
  text('REELS', W / 2, 410, 92 * Math.max(.001, pop(t, 69.75)), '#ff5a4e', 900);
  const pulse = 1 + Math.sin(t * 7) * 0.05 * prog(t, 70.2, .3);
  scaled(W / 2, 620, pop(t, 69.5) * pulse, () => { ctx.fillStyle = '#2f7de1'; rrect(-260, -80, 520, 160, 80); ctx.fill(); ink(8); ctx.stroke(); text('FOLLOW +', 0, 4, 76, '#fff'); });
  const wave = Math.sin(t * 9) * 0.35;
  fig(W / 2, 1300, { s: 1.2, headphones: true, glasses: true, talk: t < 71.4 ? t : 0, ra: [2.4 + wave * .3, 2.9 + wave], la: [-0.35, -0.15] });
  ctx.fillStyle = '#1a1430'; ctx.fillRect(0, 1300, W, H); ink(6); line(0, 1300, W, 1300);
});

// ---------- compose ----------
const TR = 0.32; // transition length
function drawScene(sc, t) { ctx.save(); sc.fn(t); ctx.restore(); }
function drawFrame(t) {
  T = t;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => t >= s.a && t < s.b);
  const sc = SCENES[Math.max(0, i)];
  const into = t - sc.a;
  const prev = SCENES[i - 1];
  if (prev && into < TR) {
    // push transition: previous slides left, new slides in from right
    const p = eio(into / TR);
    ctx.save(); ctx.translate(-p * W, 0); drawScene(prev, t); ctx.restore();
    ctx.save(); ctx.translate((1 - p) * W, 0); drawScene(sc, t); ctx.restore();
    ink(10); line((1 - p) * W, 0, (1 - p) * W, H);
  } else drawScene(sc, t);
  // vignette
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  captions(t);
}
window.drawFrame = drawFrame;
window.ready = document.fonts.load(`900 40px Inter`).then(() => document.fonts.load(`800 40px Inter`)).then(() => true);
