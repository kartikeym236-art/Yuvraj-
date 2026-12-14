const LY = 1480, GY = 1600, NAVY1 = '#0d1221', NAVY2 = '#212c48', WARM = '240,184,90';
const COATS = ['#4a3a2e', '#3e4658', '#4a5240', '#5a3a3a', '#3a3a40', '#5a4a36', '#2e3a46', '#463a4a'];
// ---------------- camera, light, compositing ----------------
function camTo(cx, cy, z) { ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function glow(x, y, r, a, rgb = WARM) { if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.45, `rgba(${rgb},${a * .35})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
function pool(x, y, rx, ry, a, rgb = WARM) { ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); glow(0, 0, rx, a, rgb); ctx.restore(); }
function vig(a = .62) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; const g = ctx.createRadialGradient(540, 1200, 360, 540, 1200, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function tint(col) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
let LCV = null;
function layer(a, fn) {
  if (a <= 0) return;
  if (a >= .999) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; fn(); ctx.restore(); return; }
  if (!LCV) { LCV = document.createElement('canvas'); LCV.width = W; LCV.height = H; }
  const main = ctx; ctx = LCV.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
  ctx.save(); fn(); ctx.restore(); ctx = main;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(LCV, 0, 0); ctx.restore();
}
function starsW(x0, x1, y0, y1, n, a = 1) { ctx.save(); for (let i = 0; i < n; i++) { const tw = .4 + .6 * Math.abs(Math.sin(T * (.5 + rnd(i + 2)) + i)); ctx.globalAlpha = a * tw * .75; ctx.fillStyle = '#d6d9e2'; circle(x0 + rnd(i + 300) * (x1 - x0), y0 + rnd(i + 700) * (y1 - y0), 1.3 + rnd(i + 9) * 2.3); ctx.fill(); } ctx.restore(); }
function mountain(px, py, hw, c, base) {
  const h = base - py; ctx.beginPath(); ctx.moveTo(px - hw, base); ctx.lineTo(px, py); ctx.lineTo(px + hw, base); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); stroke('rgba(230,226,216,.12)', 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + hw, base); ctx.lineTo(px + hw * .2, base); ctx.closePath(); ctx.fill();
  const f = .22; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - hw * f, py + h * f); ctx.lineTo(px - hw * f * .45, py + h * f * .8); ctx.lineTo(px - hw * f * .05, py + h * f * 1.08); ctx.lineTo(px + hw * f * .45, py + h * f * .78); ctx.lineTo(px + hw * f, py + h * f); ctx.closePath(); ctx.fillStyle = '#56627e'; ctx.fill();
}
function navySky(y1 = LY, mx = 1200, my = 500) {
  const g = ctx.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, NAVY1); g.addColorStop(1, NAVY2); ctx.fillStyle = g; ctx.fillRect(-4000, -3000, 12000, 8000);
  starsW(-2500, 4500, -900, y1 - 300, 360); moon(mx, my, 44);
}
function lantern(x, y, s = 1, t = 0, rope = 0, a = 1) {
  const fl = .9 + .1 * Math.sin(t * 13) * Math.sin(t * 7.3);
  glow(x, y, 380 * s, .45 * a * fl);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (rope) { stroke('rgba(230,226,216,.55)', 3); line(0, -rope, 0, -60); }
  stroke(OUT, 3); ctx.beginPath(); ctx.arc(0, -52, 10, Math.PI, 0); ctx.stroke();
  rr(-26, -44, 52, 12, 3); fillOut('#2a2620', 2.5);
  ctx.beginPath(); ctx.moveTo(-22, -32); ctx.lineTo(22, -32); ctx.lineTo(26, 30); ctx.lineTo(-26, 30); ctx.closePath(); fillOut(`rgba(246,206,110,${.92 * fl})`, 2.5);
  ctx.fillStyle = '#fff6d2'; ctx.beginPath(); ctx.ellipse(0, 6, 7, 13 + Math.sin(t * 11) * 2, 0, 0, 7); ctx.fill();
  stroke('rgba(42,38,32,.8)', 3); line(-12, -32, -13, 30); line(12, -32, 13, 30);
  rr(-28, 30, 56, 10, 3); fillOut('#2a2620', 2.5);
  ctx.restore();
}
function streetLamp(x, y, t, h = 520) { stroke(OUT, 14); line(x, y, x, y - h); stroke('#1d1d21', 8); line(x, y, x, y - h); stroke(OUT, 10); line(x, y - h, x + 60, y - h); stroke('#1d1d21', 5); line(x, y - h, x + 60, y - h); lantern(x + 60, y - h + 80, .9, t, 0); pool(x + 60, y + 10, 360, 70, .32); }

// ---------------- people ----------------
const hats = ['wide', 'none', 'wide', 'cap', 'none', 'wide', 'tail', 'none'];
function brim(col = '#1f1f23') { return hy => { ctx.beginPath(); ctx.ellipse(0, hy - 20, 54, 10, 0, 0, 7); fillOut(col, 2.5); ctx.beginPath(); ctx.moveTo(-26, hy - 22); ctx.quadraticCurveTo(-24, hy - 58, 0, hy - 58); ctx.quadraticCurveTo(24, hy - 58, 26, hy - 22); ctx.closePath(); fillOut(col, 2.5); stroke('#7a2e30', 5); line(-25, hy - 28, 25, hy - 28); }; }
function capHat(hy) { ctx.beginPath(); ctx.arc(0, hy - 8, 31, Math.PI, 0); ctx.closePath(); fillOut('#2e3036', 2.5); ctx.beginPath(); ctx.ellipse(22, hy - 8, 22, 6, 0, 0, 7); fillOut('#2e3036', 2.5); }
// one member of the crowd, by index: coat, hat and hair vary but stay muted
function folk(i, x, y, s, o = {}) {
  const h = hats[i % hats.length], scarf = i % 3 === 0;
  const head = hy => { if (scarf) { stroke('#7a2e30', 9); line(-16, hy + 36, 16, hy + 36); } if (h === 'wide') brim()(hy); if (h === 'cap') capHat(hy); if (o.head) o.head(hy); };
  person(x, y, Object.assign({ s, coat: COATS[(i * 3 + 1) % COATS.length], long: i % 2 === 0, hair: h === 'tail' ? 'tail' : undefined, head }, o));
}
// faceless heads speak through small marks only when the line needs it
const mouthO = (k = 1) => hy => { ctx.fillStyle = '#2a1a1a'; ctx.beginPath(); ctx.ellipse(16, hy + 10, 6, 9 * k, 0, 0, 7); ctx.fill(); };
// a row-by-row crowd standing on the shore and facing the lake (right)
function crowd(t, n, x0, x1, y0, rows, s0, o = {}) {
  let k = 0;
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * 46, s = s0 * (1 + r * .08), per = Math.ceil(n / rows);
    for (let c = 0; c < per && k < n; c++, k++) {
      const x = lerp(x0, x1, (c + .5) / per) + (rnd(k * 3) - .5) * 70 + (r % 2) * 40;
      const st = o.style ? o.style(k, x, r) : {};
      folk(k, x, y, s * (.92 + rnd(k + 11) * .14), Object.assign({ ra: [.1 + .04 * Math.sin(t + k), .05], la: [-.1, -.04] }, st));
    }
    if (r < rows - 1) { ctx.fillStyle = 'rgba(8,10,16,.12)'; ctx.fillRect(-4000, -3000, 12000, 8000); }
  }
}

// ---------------- the town ----------------
function house(x, base, w, h, col, t, seed) {
  ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h); ctx.lineTo(x + w / 2, base - h - w * .45); ctx.lineTo(x + w, base - h); ctx.lineTo(x + w, base); ctx.closePath(); fillOut(col, 3, 'rgba(230,226,216,.45)');
  stroke('rgba(230,226,216,.07)', 3); for (let yy = base - h + 30; yy < base; yy += 26) line(x + 6, yy, x + w - 6, yy);
  const cols = Math.max(2, Math.floor(w / 110)), rows = Math.max(1, Math.floor((h - 160) / 170));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wx = x + (c + .5) * w / cols - 30, wy = base - h + 60 + r * 170; const lit = rnd(seed + r * 7 + c) > .45; rr(wx, wy, 60, 90, 4); fillOut(lit ? '#d8a64e' : '#161922', 2.5); if (lit) glow(wx + 30, wy + 45, 120, .18); stroke(OUT, 2); line(wx + 30, wy, wx + 30, wy + 90); line(wx, wy + 45, wx + 60, wy + 45); ctx.fillStyle = '#2a2c32'; rr(wx - 14, wy, 12, 90, 2); ctx.fill(); rr(wx + 62, wy, 12, 90, 2); ctx.fill(); }
  rr(x + w / 2 - 40, base - 150, 80, 150, 4); fillOut('#2a211c', 2.5);
}
function town(t, o = {}) {
  navySky(GY - 200, o.mx ?? 900, o.my ?? 360);
  for (const [px, py, hw, c] of [[-300, 760, 700, '#161d31'], [800, 640, 760, '#1d2640'], [1800, 780, 640, '#161d31']]) mountain(px, py, hw, c, GY - 300);
  const B = [[-900, 300, 520, '#262a36'], [-560, 360, 640, '#2e2a2a'], [-160, 320, 560, '#252a32'], [200, 380, 700, '#2c2824'], [620, 300, 520, '#262a36'], [960, 360, 660, '#2e2a2a'], [1360, 320, 560, '#252a32'], [1720, 360, 620, '#2c2824']];
  B.forEach(([x, w, h, c], i) => house(x, GY - 40, w, h, c, t, i * 13));
  ctx.fillStyle = '#18191e'; ctx.fillRect(-3000, GY - 40, 8000, 3000); stroke('rgba(230,226,216,.3)', 3); line(-3000, GY - 40, 5000, GY - 40);
  stroke('rgba(230,226,216,.07)', 3); for (let r = 0; r < 10; r++) for (let i = 0; i < 40; i++) { const x = -1600 + i * 90 + (r % 2) * 45, y = GY + r * 44; ctx.beginPath(); ctx.ellipse(x, y, 36, 12, 0, 0, 7); ctx.stroke(); }
  for (const lx of o.lamps || [-400, 500, 1400]) streetLamp(lx, GY + 30, t);
}

// ---------------- interiors ----------------
function room(t, o = {}) {
  const wall = o.wall || '#1a1714';
  ctx.fillStyle = wall; ctx.fillRect(-2000, -1000, 6000, 4000);
  for (let i = 0; i < 50; i++) { const x = -1600 + i * 80; ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.015)' : 'rgba(0,0,0,.12)'; ctx.fillRect(x, 0, 80, GY); stroke('rgba(230,226,216,.04)', 2); line(x, 0, x, GY); }
  for (const [x, y1] of o.streaks || [[180, 1200], [620, 1060], [940, 1300]]) { stroke('rgba(150,176,226,.5)', 3); line(x, 0, x, y1); stroke('rgba(150,176,226,.12)', 12); line(x, 0, x, y1); }
  ctx.fillStyle = '#201a15'; ctx.fillRect(-2000, GY, 6000, 2000); stroke('rgba(230,226,216,.3)', 3); line(-2000, GY, 4000, GY);
  stroke('rgba(230,226,216,.07)', 4); for (let i = 0; i < 40; i++) { const x = -1600 + i * 120; line(x, GY, x - 320, GY + 520); }
}
function windowView(x, y, w, h, t, inner) { ctx.save(); rr(x, y, w, h, 6); ctx.clip(); inner(); ctx.restore(); rr(x, y, w, h, 6); stroke(OUT, 6); ctx.stroke(); stroke(OUT, 4); line(x + w / 2, y, x + w / 2, y + h); line(x, y + h / 2, x + w, y + h / 2); rr(x - 20, y + h, w + 40, 18, 4); fillOut('#2a2420', 3); }
function desk(x, y, w = 360, lampOn = true, t = 0) {
  rr(x - w / 2, y - 170, w, 22, 4); fillOut('#3a2c22'); stroke(OUT, 10); line(x - w / 2 + 20, y - 150, x - w / 2 + 20, y); line(x + w / 2 - 20, y - 150, x + w / 2 - 20, y); stroke('#3a2c22', 5); line(x - w / 2 + 20, y - 150, x - w / 2 + 20, y); line(x + w / 2 - 20, y - 150, x + w / 2 - 20, y);
  if (lampOn) { const lx = x + w / 2 - 70; stroke(OUT, 8); line(lx, y - 172, lx, y - 250); stroke('#2a2c22', 4); line(lx, y - 172, lx, y - 250); ctx.beginPath(); ctx.moveTo(lx - 44, y - 230); ctx.lineTo(lx + 44, y - 230); ctx.lineTo(lx + 20, y - 270); ctx.lineTo(lx - 20, y - 270); ctx.closePath(); fillOut('#2f4a36'); pool(lx, y - 172, 220, 40, .4); glow(lx, y - 225, 160, .25); }
  ctx.fillStyle = '#d8d2c2'; rr(x - 80, y - 180, 110, 12, 2); ctx.fill(); stroke(INK, 1.5); ctx.stroke();
}
function chair(x, y, flip = 1) { stroke(OUT, 9); line(x, y, x, y - 100); line(x - 50 * flip, y - 100, x + 40 * flip, y - 100); line(x - 50 * flip, y - 100, x - 50 * flip, y - 230); stroke('#2a231c', 5); line(x, y, x, y - 100); line(x - 50 * flip, y - 100, x + 40 * flip, y - 100); line(x - 50 * flip, y - 100, x - 50 * flip, y - 230); }

// ---------------- shared props for the school / study / ending scenes ----------------
const hair = (col = '#2a2622', neat = 0) => hy => { ctx.beginPath(); ctx.arc(0, hy, 31, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(neat ? 10 : 20, hy - 14, -30, hy - 4); ctx.closePath(); fillOut(col, 2.5); if (!neat) { stroke(col, 4); line(-8, hy - 30, -14, hy - 40); line(6, hy - 31, 10, hy - 42); } else { stroke('rgba(230,226,216,.35)', 2); ctx.beginPath(); ctx.arc(0, hy, 24, Math.PI * 1.2, Math.PI * 1.7); ctx.stroke(); } };
const patches = (hy) => { ctx.fillStyle = '#6a5a48'; rr(-24, hy + 120, 16, 18, 2); ctx.fill(); stroke('rgba(230,226,216,.4)', 1.5); ctx.stroke(); rr(10, hy + 190, 18, 16, 2); ctx.fill(); ctx.stroke(); };
const both = (...fs) => hy => fs.forEach(f => f && f(hy));
function chalkboard(x, y, w, h, t, scrib = 1) {
  rr(x - 16, y - 16, w + 32, h + 32, 6); fillOut('#3a2c22', 3); rr(x, y, w, h, 4); fillOut('#1c2a24', 2.5);
  stroke('rgba(220,226,216,.55)', 3); for (let r = 0; r < 4; r++) { const yy = y + 50 + r * (h - 80) / 3; let xx = x + 30; for (let k = 0; k < 6 && xx < x + w - 60; k++) { const len = 30 + rnd(r * 9 + k) * 70; if (r * 6 + k < scrib * 24) { ctx.beginPath(); ctx.moveTo(xx, yy); for (let q = 0; q < len; q += 8) ctx.lineTo(xx + q, yy + Math.sin(q * .4 + k) * 5); ctx.stroke(); } xx += len + 24; } }
  rr(x + 20, y + h + 10, 60, 10, 3); fillOut('#d8d4ca', 1.5);
}
function classroom(t, o = {}) {
  room(t, { wall: o.wall || '#1b1714', streaks: o.streaks || [[260, 1150], [520, 1040], [1180, 1250]] });
  // tall window on the left
  rr(-260, 700, 320, 520, 6); ctx.save(); ctx.clip(); { const g = ctx.createLinearGradient(0, 700, 0, 1220); g.addColorStop(0, o.day ? '#d9c48a' : NAVY1); g.addColorStop(1, o.day ? '#c9a860' : NAVY2); ctx.fillStyle = g; ctx.fillRect(-260, 700, 320, 520); } if (!o.day) { starsW(-260, 60, 700, 1100, 14); moon(0, 800, 22); } mountain(-100, 980, 200, o.day ? '#8a93a8' : '#1d2640', 1220); ctx.restore(); rr(-260, 700, 320, 520, 6); stroke(OUT, 6); ctx.stroke(); stroke(OUT, 4); line(-100, 700, -100, 1220); line(-260, 960, 60, 960);
  if (o.day) { ctx.fillStyle = 'rgba(214,170,70,.25)'; ctx.beginPath(); ctx.moveTo(-260, GY); ctx.lineTo(60, GY); ctx.lineTo(700, 2100); ctx.lineTo(-260, 2100); ctx.closePath(); ctx.fill(); }
  chalkboard(o.bx ?? 760, 820, o.bw ?? 600, 360, t, o.scrib ?? 1);
  for (const lx of o.lamps || [200, 700]) lantern(lx, 640, .8, t + lx, 300, .8);
}
// a seated student facing right toward the board, at a small desk
function student(i, x, o = {}) {
  const s = o.s || .8;
  chair(x, GY);
  person(x, GY - 40 + (1 - s / .8) * 30, Object.assign({ sit: 1, s, coat: COATS[(i * 3 + 1) % COATS.length], ra: [1.3, 1.7], la: [1.2, 1.6], head: hair(['#2a2622', '#4a3020', '#1d1d21', '#5a4030'][i % 4]) }, o));
  if (o.noDesk) return;
  rr(x + 40, GY - 160, 170, 16, 3); fillOut('#3a2c22', 2.5); stroke(OUT, 7); line(x + 60, GY - 146, x + 60, GY); line(x + 190, GY - 146, x + 190, GY); stroke('#3a2c22', 3.5); line(x + 60, GY - 146, x + 60, GY); line(x + 190, GY - 146, x + 190, GY);
  if (o.paper) { ctx.save(); ctx.translate(x + 110, GY - 164); ctx.scale(1, .35); rr(-34, -44, 68, 88, 2); fillOut('#e6e0d0', 2); ctx.restore(); }
}
// a sheet of written work. marks: array per line, 1 = tick (right), -1 = cross (wrong), 0 = none
function paperSheet(x, y, s, rot = 0, marks = [], o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-150, -200, 300, 400, 6); fillOut('#e6e0d0', 3); stroke('rgba(120,150,190,.35)', 2); for (let r = 0; r < 9; r++) line(-130, -150 + r * 38, 130, -150 + r * 38);
  stroke('#3a3a42', 3); for (let r = 0; r < marks.length; r++) { const yy = -162 + r * 38 * 1.5; let xx = -120; for (let k = 0; k < 4; k++) { const len = 20 + rnd(r * 5 + k + (o.seed || 0)) * 40; ctx.beginPath(); ctx.moveTo(xx, yy); for (let q = 0; q < len; q += 6) ctx.lineTo(xx + q, yy + Math.sin(q * .5 + k) * 3); ctx.stroke(); xx += len + 12; } }
  for (let r = 0; r < marks.length; r++) { const m = marks[r], yy = -162 + r * 38 * 1.5, a = o.reveal == null ? 1 : clamp(o.reveal * marks.length - r); if (!m || a <= 0) continue; ctx.save(); ctx.globalAlpha *= a; stroke(m > 0 ? '#4a8a4a' : '#b83a32', 6); if (m > 0) { ctx.beginPath(); ctx.moveTo(100, yy - 2); ctx.lineTo(112, yy + 10); ctx.lineTo(134, yy - 16); ctx.stroke(); } else { line(100, yy - 12, 128, yy + 12); line(128, yy - 12, 100, yy + 12); } ctx.restore(); }
  if (o.circle) { ctx.save(); ctx.globalAlpha *= o.circle; stroke(o.good ? '#4a8a4a' : '#b83a32', 7); ctx.beginPath(); ctx.ellipse(92, -168, 46, 36, -.2, 0, Math.PI * 2 * o.circle); ctx.stroke(); if (o.good) { stroke('#4a8a4a', 6); ctx.beginPath(); ctx.moveTo(72, -170); ctx.lineTo(88, -152); ctx.lineTo(116, -190); ctx.stroke(); } else { stroke('#b83a32', 6); line(76, -186, 108, -150); line(108, -186, 76, -150); } ctx.restore(); }
  ctx.restore();
}
function books(x, y, n, s = 1) { const C = ['#5a3a3a', '#3e4658', '#4a5240', '#5a4a36']; for (let i = 0; i < n; i++) { rr(x - 60 * s + (i % 2) * 6, y - (i + 1) * 22 * s, 120 * s, 20 * s, 3); fillOut(C[i % 4], 2); } }
// the psychologist's study; inner() draws what the window shows (world scaled to fit)
function psychStudy(t, inner) {
  room(t, { streaks: [[880, 1250], [1080, 1150]] });
  windowView(80, 700, 440, 560, t, inner);
  desk(620, GY, 420, true, t); chair(520, GY);
  const write = Math.sin(t * 9) * .08;
  person(470, GY - 60, { sit: 1, coat: '#3a3a40', ra: [1.2 + write, 1.9], la: [1.1, 1.7], head: hy => { hair('#8a8a86', 1)(hy); stroke('#d8d4ca', 3); circle(18, hy - 2, 9); ctx.stroke(); circle(-4, hy - 2, 9); ctx.stroke(); line(5, hy - 2, 9, hy - 2); } });
  books(820, GY - 172, 3, .8);
}
// ending: someone walks out into a sunrise over the mountains
function sunrise(t, walker) {
  { const g = ctx.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#2a3456'); g.addColorStop(1, '#c9a868'); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 9000, 9000); }
  for (const [px, py, hw, c] of [[-200, 760, 640, '#59627e'], [560, 600, 760, '#6a7390'], [1400, 740, 640, '#59627e']]) mountain(px, py, hw, c, GY - 160);
  glow(560, GY - 260, 700, .35);
  ctx.fillStyle = '#3a3228'; ctx.fillRect(-3000, GY - 160, 8000, 3000); stroke('rgba(230,226,216,.3)', 3); line(-3000, GY - 160, 5000, GY - 160);
  walker();
}
function schoolExt(t, o = {}) {
  navySky(GY - 120, 900, 380);
  for (const [px, py, hw, c] of [[-200, 760, 640, '#161d31'], [700, 620, 760, '#1d2640']]) mountain(px, py, hw, c, GY - 160);
  ctx.fillStyle = '#191b21'; ctx.fillRect(-3000, GY - 160, 8000, 3000); stroke('rgba(230,226,216,.25)', 3); line(-3000, GY - 160, 5000, GY - 160);
  const x = 140, w = 820, base = GY - 150, h = 420;
  ctx.beginPath(); ctx.rect(x, base - h, w, h); fillOut('#2a2220', 3); stroke('rgba(230,226,216,.08)', 2); for (let y = base - h + 30; y < base; y += 30) line(x + 4, y, x + w - 4, y);
  ctx.beginPath(); ctx.moveTo(x - 30, base - h); ctx.lineTo(x + w / 2, base - h - 160); ctx.lineTo(x + w + 30, base - h); ctx.closePath(); fillOut('#17130f', 3);
  rr(x + w / 2 - 50, base - h - 120, 100, 70, 4); fillOut('#2e241c', 2.5); // bell tower slot
  for (let i = 0; i < 5; i++) { if (i === 2) continue; const wx = x + 60 + i * 160; rr(wx, base - 330, 100, 150, 4); fillOut(rnd(i + 3) > .35 ? '#d8a64e' : '#161922', 3); glow(wx + 50, base - 255, 160, .15); stroke(OUT, 3); line(wx + 50, base - 330, wx + 50, base - 180); }
  rr(x + w / 2 - 70, base - 220, 140, 220, 4); fillOut(o.doorLit ? '#e8c070' : '#2e241c', 3); if (o.doorLit) glow(x + w / 2, base - 110, 300, .35);
  for (const lx of [60, 1080]) streetLamp(lx, GY - 140, t, 420);
}
