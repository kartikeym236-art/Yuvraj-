// Stockholm Syndrome — narrative scenes, no symbols: every line is shown by what happens.
// Look: a plank-walled dark room with pale light streaks, a bolted door with light under it, lantern pools,
// a sunlit window wedge, a cabin under navy snow-capped mountains; large faceless characters, slow push-ins.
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

let A;
function anchors() { if (A) return; A = {
  girl: at('girl', 1), kidnapped: at('kidnapped'), locked: at('locked'), dark: at('dark'), room1: at('room', 1),
  every1: at('Every', 1), threatened: at('threatened'), shouted: at('shouted'), reminded: at('reminded'), nobody1: at('nobody', 1), save: at('save'),
  cried: at('cried'), night: at('night'), nobody2: at('nobody', 2), came: at('came'),
  winter: at('winter'), evening: at('evening'), started: at('started', 1), kidnapper: at('kidnapper'), shivering: at('shivering'), cold: at('cold'), noticed: at('noticed'), threw: at('threw'), blanket: at('blanket'), towards1: at('towards', 1),
  for2: at('For', 2), first: at('first'), hurt: at('hurt'), next: at('next'), brought: at('brought'), food: at('food'),
  few: at('few'), allowed: at('allowed'), sit: at('sit'), window: at('window'), sunlight: at('sunlight'),
  slowly: at('Slowly'), strange: at('strange'), began: at('began'), stopped: at('stopped'), asking: at('asking'), parents2: at('parents', 2), come: at('come'),
  waiting: at('waiting'), footsteps: at('footsteps'), whenever1: at('Whenever', 1), left: at('left'), frightened: at('frightened'), whenever2: at('Whenever', 2), returned: at('returned'), relieved: at('relieved'),
  months: at('Months'), police: at('police'), discovered: at('discovered'), broke: at('broke'), door: at('door'),
  but2: at('But', 2), instead: at('instead'), running: at('running'), grabbed: at('grabbed'), hand: at('hand'), begged: at('begged'), officers: at('officers'), away: at('away'),
  stolen: at('stolen'), freedom: at('freedom'), somehow: at('somehow'), become: at('become'), imagine: at('imagine'), without: at('without'),
  psych: at('Psychologists'), stockholm: at('Stockholm'), emotional: at('emotional'), attachment: at('attachment'), captives: at('captives'), captors: at('captors'),
  sometimes: at('Sometimes'), desperately: at('desperately'), comfort: at('comfort'), same: at('same'), causing: at('causing'), pain: at('pain'),
  if1: at('If'), master: at('master'), page: at('page'), follow: at('follow') }; }

// ---------------- characters ----------------
const GIRL = '#6a4a58', MAN = '#26262c', COP = '#25304a';
function girl(x, y, o = {}) { person(x, y, Object.assign({ s: .62, hair: 'tail', coat: GIRL, long: true }, o)); }
function man(x, y, o = {}) { const extra = o.head; person(x, y, Object.assign({ s: 1.15, coat: MAN, long: true, pants: '#1c1c20' }, o, { head: hy => { stroke('#7a2e30', 10); line(-18, hy + 36, 18, hy + 36); brim('#121215')(hy); if (extra) extra(hy); } })); }
function cop(i, x, y, o = {}) { const extra = o.head; person(x, y, Object.assign({ s: 1.05, coat: i % 2 ? COP : '#2a3550', pants: '#1c2030' }, o, { head: hy => { capHat(hy); if (extra) extra(hy); } })); }
const tears = (t, a = 1) => hy => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(200,220,240,.9)'; for (let i = 0; i < 2; i++) { const k = (t * .8 + i * .5) % 1; ctx.beginPath(); ctx.ellipse(16, hy + 2 + k * 26, 2.5, 4, 0, 0, 7); ctx.fill(); } ctx.restore(); };
// sitting girl on a low crate; hug = arms around knees
function girlSit(x, t, o = {}) { rr(x - 46, GY - 58, 92, 58, 4); fillOut('#3a2c22', 2.5); stroke('rgba(230,226,216,.2)', 2); line(x - 40, GY - 30, x + 40, GY - 30); const sh = (o.shiver || 0) * Math.sin(t * 50) * 3; girl(x + sh, GY - 2, Object.assign({ sit: 1, la: [1.15, 1.9], ra: [1.25, 1.95], lean: .12 }, o)); }
function blanketOn(x, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x - 30, GY - 150); ctx.quadraticCurveTo(x + 6, GY - 164, x + 36, GY - 148); ctx.quadraticCurveTo(x + 76, GY - 80, x + 70, GY - 8); ctx.lineTo(x - 50, GY - 8); ctx.quadraticCurveTo(x - 58, GY - 90, x - 30, GY - 150); ctx.closePath(); fillOut('#5a3e30'); stroke('rgba(196,115,58,.7)', 5); for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(x - 50 + i * 4, GY - 50 - i * 40); ctx.quadraticCurveTo(x + 10, GY - 40 - i * 44, x + 70 - i * 4, GY - 50 - i * 40); ctx.stroke(); } ctx.restore(); }
function photo(x, y, s, rot = 0, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(-34, -42, 68, 84, 3); fillOut('#d8cfba', 2.5, '#3a2c22'); ctx.fillStyle = '#3a3a42'; rr(-26, -34, 52, 56, 2); ctx.fill(); ctx.fillStyle = SKIN; circle(-10, -18, 7); ctx.fill(); circle(10, -16, 7); ctx.fill(); ctx.fillStyle = '#4a3a2e'; rr(-18, -10, 16, 30, 4); ctx.fill(); ctx.fillStyle = '#5a3a3a'; rr(2, -8, 16, 28, 4); ctx.fill(); ctx.restore(); }
function bowl(x, y, t) { ctx.beginPath(); ctx.ellipse(x, y - 14, 44, 12, 0, 0, 7); fillOut('#d8cfba', 2.5); ctx.beginPath(); ctx.moveTo(x - 44, y - 14); ctx.quadraticCurveTo(x, y + 28, x + 44, y - 14); ctx.closePath(); fillOut('#8a6a4a', 2.5); ctx.fillStyle = '#c4733a'; ctx.beginPath(); ctx.ellipse(x, y - 14, 36, 8, 0, 0, 7); ctx.fill(); ctx.save(); for (let i = 0; i < 3; i++) { const k = (t * .5 + i / 3) % 1; ctx.globalAlpha = .4 * (1 - k); stroke('#e6e2d8', 3); ctx.beginPath(); ctx.moveTo(x - 16 + i * 16, y - 26 - k * 80); ctx.quadraticCurveTo(x - 6 + i * 16 + Math.sin(t * 2 + i) * 10, y - 46 - k * 80, x - 16 + i * 16, y - 66 - k * 80); ctx.stroke(); } ctx.restore(); rr(x + 60, y - 30, 70, 30, 12); fillOut('#a8804a', 2.5); }
function snow(t, a = 1, x0 = -600, w = 2400) { ctx.save(); ctx.fillStyle = '#e6e8ee'; for (let i = 0; i < 140; i++) { const sp = .6 + rnd(i + 3) * .8, x = x0 + rnd(i) * w + Math.sin(t * .8 + i) * 24, y = ((rnd(i + 50) * 2600 + t * 110 * sp) % 2600) - 500; ctx.globalAlpha = a * (.35 + .5 * rnd(i + 7)); circle(x, y, 2 + rnd(i + 9) * 3.5); ctx.fill(); } ctx.restore(); }

// ---------------- the dark room ----------------
const DX = 800, DW = 230, DT = 1060; // door
function cell(t, o = {}) {
  room(t, { wall: '#191511', streaks: o.streaks || [[480, 1180], [640, 1040], [1180, 1250]] });
  // small barred window high up
  const day = o.day || 0;
  rr(140, 640, 200, 150, 4); ctx.save(); ctx.clip(); { const g = ctx.createLinearGradient(0, 640, 0, 790); g.addColorStop(0, day ? '#c9b37a' : NAVY1); g.addColorStop(1, day ? '#e2cf98' : NAVY2); ctx.fillStyle = g; ctx.fillRect(140, 640, 200, 150); } if (!day) { starsW(140, 340, 640, 780, 10); } if (o.snowing) snow(t, 1, 140, 200); ctx.restore();
  rr(140, 640, 200, 150, 4); stroke(OUT, 5); ctx.stroke(); stroke(OUT, 6); for (let i = 1; i < 4; i++) line(140 + i * 50, 640, 140 + i * 50, 790);
  if (day) { ctx.fillStyle = `rgba(230,200,120,${.14 * day})`; ctx.beginPath(); ctx.moveTo(140, 790); ctx.lineTo(340, 790); ctx.lineTo(620, GY); ctx.lineTo(260, GY); ctx.closePath(); ctx.fill(); }
  else { ctx.fillStyle = 'rgba(150,176,226,.07)'; ctx.beginPath(); ctx.moveTo(140, 790); ctx.lineTo(340, 790); ctx.lineTo(560, GY); ctx.lineTo(240, GY); ctx.closePath(); ctx.fill(); }
  // the big window (opened later): sunlight, mountains, a yellow wedge across the floor
  if (o.bigWin) { const a = o.bigWin; ctx.save(); ctx.globalAlpha = a; rr(-180, 880, 380, 520, 6); ctx.save(); ctx.clip(); { const g = ctx.createLinearGradient(0, 880, 0, 1400); g.addColorStop(0, '#e8d49a'); g.addColorStop(1, '#c9a860'); ctx.fillStyle = g; ctx.fillRect(-180, 880, 380, 520); } mountain(-20, 1010, 220, '#8a93a8', 1400); mountain(170, 1080, 200, '#9aa3b6', 1400); ctx.fillStyle = '#b89a5a'; ctx.beginPath(); ctx.moveTo(-180, 1400); for (let x = -180; x <= 200; x += 40) ctx.lineTo(x, 1330 + Math.sin(x * .02) * 20); ctx.lineTo(200, 1400); ctx.closePath(); ctx.fill(); ctx.restore(); rr(-180, 880, 380, 520, 6); stroke(OUT, 6); ctx.stroke();
    ctx.fillStyle = 'rgba(214,170,70,.42)'; ctx.beginPath(); ctx.moveTo(-180, GY); ctx.lineTo(200, GY); ctx.lineTo(900, 2100); ctx.lineTo(-180, 2100); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(230,190,90,.12)'; ctx.beginPath(); ctx.moveTo(200, 880); ctx.lineTo(200, GY); ctx.lineTo(900, 2100); ctx.lineTo(1100, 1500); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // the bolted door
  const op = o.doorOpen || 0, out = o.outside ?? 'warm';
  ctx.save(); rr(DX, DT, DW, GY - DT, 4); ctx.clip(); ctx.fillStyle = out === 'warm' ? '#e8c070' : '#2a3450'; ctx.fillRect(DX, DT, DW, GY - DT); if (out === 'warm') glow(DX + DW / 2, DT + 260, 300, .5); ctx.restore();
  if (op > 0) { ctx.fillStyle = out === 'warm' ? `rgba(232,180,90,${.3 * op})` : `rgba(160,180,230,${.18 * op})`; ctx.beginPath(); ctx.moveTo(DX, GY); ctx.lineTo(DX + DW * op, GY); ctx.lineTo(DX + DW * op - 300, 2100); ctx.lineTo(DX - 600, 2100); ctx.closePath(); ctx.fill(); }
  if (o.broken >= .5) { ctx.beginPath(); ctx.moveTo(DX - 60, GY + 20); ctx.lineTo(DX + DW + 10, GY + 20); ctx.lineTo(DX + DW - 90, GY + 150); ctx.lineTo(DX - 210, GY + 150); ctx.closePath(); fillOut('#2e241c', 4); stroke('rgba(230,226,216,.14)', 3); for (let i = 1; i < 5; i++) line(DX - 60 + i * (DW + 70) / 5, GY + 24, DX - 210 + i * (DW + 120) / 5, GY + 146); }
  else { ctx.save(); ctx.translate(DX + DW, 0); ctx.scale(1 - op * .92, 1); if (o.broken) { ctx.translate(-DW, GY); ctx.rotate(-o.broken * .5); ctx.translate(DW, -GY); }
  rr(-DW, DT, DW, GY - DT, 4); fillOut('#2e241c', 4); stroke('rgba(230,226,216,.14)', 3); for (let i = 1; i < 5; i++) line(-DW + i * DW / 5, DT + 6, -DW + i * DW / 5, GY - 6); stroke(OUT, 4); line(-DW + 10, DT + 120, -10, DT + 120); line(-DW + 10, GY - 120, -10, GY - 120);
  rr(-DW + 14, DT + 250, 70, 20, 4); fillOut('#6a6a6a', 2.5); rr(-DW + 30, DT + 244, 16, 32, 3); fillOut('#8a8a8a', 2); ctx.restore(); }
  if (op <= 0 && o.under) { ctx.fillStyle = `rgba(246,206,110,${o.under})`; ctx.fillRect(DX + 4, GY - 8, DW - 8, 8); glow(DX + DW / 2, GY, 160, .25 * o.under); if (o.feet != null) { ctx.fillStyle = '#0c0a08'; for (const f of [-30, 30]) ctx.fillRect(DX + 30 + ((o.feet + f / DW) % 1 + 1) % 1 * (DW - 80), GY - 8, 34, 8); } }
  if (o.lamp) { const [lx, ly, la] = o.lamp; pool(lx, GY + 40, 460, 100, .28 * la); lantern(lx, ly, 1, t, 380, la); }
}
// cabin outside, under the mountains
function cabin(t, o = {}) {
  navySky(GY - 120, o.mx ?? 860, o.my ?? 420);
  for (const [px, py, hw, c] of [[-200, 760, 640, '#161d31'], [560, 600, 760, '#1d2640'], [1400, 740, 640, '#1b2339']]) mountain(px, py, hw, c, GY - 160);
  ctx.fillStyle = o.snowy ? '#2a2e38' : '#191b21'; ctx.fillRect(-3000, GY - 160, 8000, 3000); stroke('rgba(230,226,216,.25)', 3); line(-3000, GY - 160, 5000, GY - 160);
  if (o.snowy) { ctx.fillStyle = 'rgba(220,224,232,.18)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(-1200 + i * 90, GY - 150 + rnd(i) * 260, 70, 10, 0, 0, 7); ctx.fill(); } }
  // pines
  for (let i = 0; i < 16; i++) { const x = -900 + i * 170 + rnd(i) * 60; if (x > 250 && x < 950) continue; const h = 200 + rnd(i + 4) * 160; ctx.beginPath(); ctx.moveTo(x - 60, GY - 150); ctx.lineTo(x, GY - 150 - h); ctx.lineTo(x + 60, GY - 150); ctx.closePath(); fillOut('#10141e', 2.5, 'rgba(230,226,216,.3)'); }
  // the cabin
  const cx = 600, base = GY - 140;
  ctx.beginPath(); ctx.moveTo(cx - 260, base); ctx.lineTo(cx - 260, base - 300); ctx.lineTo(cx + 260, base - 300); ctx.lineTo(cx + 260, base); ctx.closePath(); fillOut('#221c17', 3);
  stroke('rgba(230,226,216,.1)', 3); for (let y = base - 280; y < base; y += 36) line(cx - 254, y, cx + 254, y);
  ctx.beginPath(); ctx.moveTo(cx - 300, base - 290); ctx.lineTo(cx, base - 470); ctx.lineTo(cx + 300, base - 290); ctx.closePath(); fillOut('#17130f', 3); if (o.snowy) { ctx.beginPath(); ctx.moveTo(cx - 300, base - 290); ctx.lineTo(cx, base - 470); ctx.lineTo(cx + 300, base - 290); ctx.lineTo(cx + 270, base - 300); ctx.lineTo(cx, base - 450); ctx.lineTo(cx - 270, base - 300); ctx.closePath(); ctx.fillStyle = '#c9ccd4'; ctx.fill(); }
  rr(cx + 110, base - 230, 90, 80, 3); fillOut('#121620', 3); stroke(OUT, 4); line(cx + 155, base - 230, cx + 155, base - 150); line(cx + 120, base - 230, cx + 120, base - 150); line(cx + 190, base - 230, cx + 190, base - 150);
  const dop = o.door || 0; rr(cx - 70, base - 210, 120, 210, 3); fillOut(dop > 0 ? '#e8c070' : '#2e241c', 3); if (dop > 0) { glow(cx - 10, base - 100, 300, .4 * dop); ctx.fillStyle = `rgba(232,180,90,${.25 * dop})`; ctx.beginPath(); ctx.moveTo(cx - 70, base); ctx.lineTo(cx + 50, base); ctx.lineTo(cx + 200, base + 300); ctx.lineTo(cx - 220, base + 300); ctx.closePath(); ctx.fill(); }
  else if (o.under) { ctx.fillStyle = 'rgba(246,206,110,.9)'; ctx.fillRect(cx - 64, base - 6, 108, 6); }
}

SEQ([
  // A little girl was kidnapped by a man who locked her inside a dark room.
  [0, t => {
    anchors();
    camPath(t, [[0, 500, 1250, 1.1], [A.locked + .6, 600, 1290, .8, 2.6]]);
    cabin(t, { door: 1 - prog(t, A.locked - .1, .3), under: 1 });
    const w = prog(t, 0, A.locked - .2), x = lerp(-120, 560, w), inDoor = prog(t, A.locked - .6, .4);
    ctx.save(); ctx.globalAlpha = 1 - inDoor;
    man(x, GY - 130, { s: .9, walk: t * 7, la: [.9, 1.6], itemL: () => { ctx.save(); ctx.rotate(-1.3); girl(0, 60, { s: .45, ra: [1.6, 2.4], la: [1.8, 2.6] }); ctx.restore(); } });
    ctx.restore();
    vig(.7);
  }],
  // Every day, he threatened her, shouted at her, and reminded her that nobody was coming to save her.
  [at('Every', 1), t => {
    anchors();
    camPath(t, [[A.every1, 560, 1300, .95], [A.shouted + .3, 470, 1340, 1.35, 1.6], [A.nobody1 + .3, 640, 1300, 1.05, 1.0]]);
    const point = prog(t, A.reminded - .2, .4);
    cell(t, { lamp: [620, 820, 1], under: .6 });
    girlSit(330, t, { shiver: .4 });
    const jab = Math.sin(t * 8) * .12 * prog(t, A.threatened - .2, .3) * (1 - point);
    man(620, GY + 10, { flip: true, lean: -.12, ra: [lerp(1.5 + jab, .9, point), lerp(1.6 + jab, 1.8, point)], la: [lerp(-.2, -1.8, point), lerp(-.1, -2.6, point)], head: hy => { if (t > A.shouted - .1 && t < A.reminded) mouthO(1 + .25 * Math.sin(t * 18))(hy); } });
    vig(.72);
  }],
  // She cried for her parents every night, but nobody came.
  [at('She', 1), t => {
    anchors();
    camPath(t, [[A.cried, 420, 1380, 1.6], [A.came + .4, 470, 1370, 1.9, 2.6]]);
    cell(t, { under: 0 });
    girlSit(330, t, { la: [1.4, 2.4], ra: [1.3, 2.3], head: tears(t, prog(t, A.cried - .2, .4)) });
    photo(392, GY - 108, .55, -.25);
    tint('rgba(12,18,34,.25)'); vig(.75);
  }],
  // One winter evening, she started shivering because of the cold.
  [at('One'), t => {
    anchors();
    const inside = prog(t, A.started - .2, .6);
    camPath(t, [[A.winter, 600, 1250, .8], [A.evening + .6, 600, 1270, .9, 1.4]]);
    cabin(t, { snowy: true, under: 0 });
    snow(t, 1);
    vig(.7);
    layer(inside, () => {
      camPath(t, [[A.started, 360, 1400, 1.6], [A.cold + .4, 340, 1420, 2.0, 1.6]]);
      cell(t, { snowing: true, streaks: [[480, 1180], [640, 1040]] });
      ctx.save(); ctx.beginPath(); ctx.rect(140, 640, 200, 150); ctx.clip(); snow(t, 1, 100, 300); ctx.restore();
      girlSit(330, t, { shiver: 1, la: [1.4, 2.5], ra: [1.4, 2.5] });
      ctx.save(); for (let i = 0; i < 3; i++) { const k = (t * .7 + i / 3) % 1; ctx.globalAlpha = .35 * (1 - k); ctx.fillStyle = '#dfe6f0'; circle(380 + k * 60, GY - 190 - k * 40, 8 + k * 14); ctx.fill(); } ctx.restore();
      tint('rgba(30,50,90,.22)'); vig(.75);
    });
  }],
  // The kidnapper noticed her and threw a blanket towards her.
  [at('The', 1, 16.5), t => {
    anchors();
    camPath(t, [[A.noticed - .2, 620, 1320, 1.0], [A.towards1 + .4, 520, 1350, 1.15, 1.4]]);
    const op = eio(prog(t, A.kidnapper - .3, .6)), th = prog(t, A.threw - .1, .8);
    cell(t, { doorOpen: op, lamp: [700, 820, op] });
    girlSit(330, t, { shiver: 1 - th, la: [1.4, 2.5], ra: [1.4, 2.5] });
    man(860, GY + 10, { flip: true, ra: [lerp(.2, 2.4, prog(t, A.threw - .4, .3)) - th * 1.4, lerp(.2, 2.6, prog(t, A.threw - .4, .3)) - th * 1.2], la: [-.1, -.04] });
    if (th > 0 && th < 1) { const bx = lerp(760, 340, th), by = lerp(1300, GY - 120, th) - Math.sin(th * Math.PI) * 220; ctx.save(); ctx.translate(bx, by); ctx.rotate(th * 3); rr(-70, -40, 140, 80, 10); fillOut('#5a3e30'); stroke('rgba(196,115,58,.7)', 5); line(-60, 0, 60, 0); ctx.restore(); }
    blanketOn(330, prog(t, A.threw + .7, .3));
    vig(.72);
  }],
  // For the first time, he didn't hurt her.
  [at('For', 2), t => {
    anchors();
    camPath(t, [[A.for2, 520, 1360, 1.3], [A.hurt + .4, 470, 1380, 1.6, 1.8]]);
    cell(t, { doorOpen: 1, lamp: [560, 880, 1] });
    girlSit(330, t, { la: [1.4, 2.5], ra: [1.4, 2.5] });
    blanketOn(330, 1);
    man(640, GY + 10, { flip: true, ra: [.05, .02], la: [-.05, -.02], lean: .03 });
    glow(340, GY - 200, 240, .18);
    vig(.7);
  }],
  // The next morning, he brought her food.
  [at('The', 1, 21.6), t => {
    anchors();
    camPath(t, [[A.next, 520, 1360, 1.05], [A.food + .5, 430, 1420, 1.5, 1.4]]);
    cell(t, { day: 1, doorOpen: 1, outside: 'cold', streaks: [[480, 1180], [640, 1040]] });
    girlSit(330, t, { la: [1.2, 1.9], ra: [1.2, 1.9] }); blanketOn(330, 1);
    const set = prog(t, A.brought - .2, .7);
    man(lerp(700, 560, set), GY + 10, { flip: true, walk: set < 1 ? t * 8 : null, lean: .25 * set, ra: [lerp(.8, 1.2, set), lerp(1.4, 1.0, set)], la: [lerp(.8, 1.2, set), lerp(1.4, 1.0, set)] });
    bowl(lerp(560, 440, set), lerp(GY - 230, GY - 6, set), t);
    vig(.65);
  }],
  // A few days later, he allowed her to sit near a window and see the sunlight.
  [at('A', 1, 23.5), t => {
    anchors();
    const open = prog(t, A.allowed - .2, .8), walk = prog(t, A.sit - .4, 1.0);
    camPath(t, [[A.few, 520, 1300, .9], [A.sunlight + .5, 200, 1330, 1.25, 2.6]]);
    cell(t, { bigWin: open, doorOpen: 0 });
    man(720, GY + 10, { flip: true, ra: [.05, .02], la: [lerp(-.05, -1.3, open * (1 - walk)), -.04] });
    const gx = lerp(330, 270, walk);
    if (walk < 1) girl(gx, GY + 6, { walk: walk > 0 ? t * 9 : null, flip: true });
    else { rr(gx - 40, GY - 58, 80, 58, 4); fillOut('#3a2c22', 2.5); girl(gx, GY - 2, { sit: 1, flip: true, la: [.6, .4], ra: [1.0, 1.4] }); }
    glow(200, 1150, 420, .25 * open);
    vig(.6);
  }],
  // Slowly, something strange began happening.
  [at('Slowly'), t => {
    anchors();
    camPath(t, [[A.slowly, 240, 1420, 1.6], [A.began + .8, 280, 1400, 2.3, 2.6]]);
    cell(t, { bigWin: 1 });
    rr(230, GY - 58, 80, 58, 4); fillOut('#3a2c22', 2.5);
    // she turns from the sunlight toward the door
    const turn = prog(t, A.strange - .2, .6);
    girl(270, GY - 2, { sit: 1, flip: turn < .5, la: [.6, .4], ra: [1.0, 1.4] });
    ctx.save(); for (let i = 0; i < 30; i++) { const x = 0 + rnd(i) * 600 + Math.sin(t * .4 + i) * 20, y = 1100 + rnd(i + 4) * 500 + Math.cos(t * .3 + i) * 20; ctx.globalAlpha = .4; ctx.fillStyle = '#f2dca0'; circle(x, y, 2); ctx.fill(); } ctx.restore();
    tint(`rgba(20,16,30,${.3 * turn})`); vig(.7);
  }],
  // She stopped asking when her parents would come.
  [at('She', 1, 30.2), t => {
    anchors();
    camPath(t, [[A.stopped, 360, 1450, 1.7], [A.come + .4, 370, 1480, 2.1, 2.0]]);
    cell(t, {});
    girlSit(330, t, { la: [1.0, 1.4], ra: [lerp(1.6, .7, prog(t, A.asking, .8)), lerp(1.8, .9, prog(t, A.asking, .8))] });
    const k = eio(prog(t, A.asking, 1.2));
    photo(lerp(392, 450, k), lerp(GY - 108, GY - 8, k), .6, lerp(-.2, -1.57, k), 1 - prog(t, A.come, .8) * .6);
    vig(.75);
  }],
  // She started waiting for his footsteps.
  [at('She', 1, 32.7), t => {
    anchors();
    camPath(t, [[A.waiting - .3, 680, 1430, 1.2], [A.footsteps + .5, 820, 1520, 1.6, 1.4]]);
    cell(t, { under: .8, feet: (t - A.waiting) * .45 });
    girlSit(500, t, { la: [1.1, 1.6], ra: [1.1, 1.6], lean: .2 });
    vig(.72);
  }],
  // Whenever he left the room, she felt frightened.
  [at('Whenever', 1), t => {
    anchors();
    camPath(t, [[A.whenever1, 620, 1340, 1.0], [A.frightened + .4, 420, 1400, 1.6, 1.4]]);
    const go = prog(t, A.left - .3, .9), shut = prog(t, A.left + .5, .4);
    cell(t, { doorOpen: 1 - shut, lamp: [700, 820, 1 - shut], under: shut * .4 });
    if (shut < 1) { ctx.save(); ctx.globalAlpha = 1 - shut; man(lerp(660, 930, go), GY + 10, { walk: go > 0 && go < 1 ? t * 8 : null }); ctx.restore(); }
    girlSit(400, t, { shiver: prog(t, A.frightened - .3, .3), la: [1.4, 2.5], ra: [1.4, 2.5] });
    tint(`rgba(12,18,40,${.35 * shut})`); vig(.75);
  }],
  // Whenever he returned, she felt relieved.
  [at('Whenever', 2), t => {
    anchors();
    camPath(t, [[A.whenever2, 640, 1330, 1.0], [A.relieved + .4, 600, 1360, 1.15, 1.6]]);
    const op = eio(prog(t, A.returned - .3, .5)), come = prog(t, A.returned, .8), up = prog(t, A.relieved - .3, .5);
    cell(t, { doorOpen: op, lamp: [720, 820, op], under: .6 });
    man(lerp(930, 760, come), GY + 10, { flip: true, walk: come > 0 && come < 1 ? t * 8 : null, a: op });
    if (up < .5) girlSit(400, t, { la: [1.3, 2.3], ra: [1.3, 2.3] }); else { rr(354, GY - 58, 92, 58, 4); fillOut('#3a2c22', 2.5); girl(lerp(430, 520, up), GY + 6, { ra: [.6, .4], la: [-.1, -.04] }); }
    glow(520, GY - 150, 300, .2 * up);
    vig(.65);
  }],
  // Months later, the police finally discovered the place and broke down the door.
  [at('Months'), t => {
    anchors();
    const inside = prog(t, A.broke - .3, .3);
    camPath(t, [[A.months, 300, 1250, .75], [A.discovered + .4, 560, 1300, .9, 1.6]]);
    cabin(t, { under: 1 });
    const walk = prog(t, A.months, A.broke - A.months);
    for (let i = 0; i < 3; i++) cop(i, lerp(-500, 330, walk) - i * 150, GY - 120 + i * 20, { s: .8, walk: t * 7 + i, la: [.9, 1.6], itemL: () => lantern(0, 70, .5, t + i, 0, 1) });
    vig(.7);
    layer(inside, () => {
      camPath(t, [[A.broke, 760, 1300, 1.0], [A.door + .3, 760, 1320, 1.1, .6]]);
      const br = eio(prog(t, A.broke, .5));
      cell(t, { doorOpen: 0, broken: br, outside: 'cold', lamp: [520, 820, .6] });
      if (br > .3) for (let i = 0; i < 2; i++) cop(i, DX + 70 + i * 110, GY + 10, { flip: true, a: (br - .3) / .7, la: [-.9, -1.6], itemL: () => lantern(0, 70, .5, t + i, 0, 1) });
      vig(.7);
    });
  }],
  // But instead of running towards them, the girl grabbed the kidnapper's hand and begged the officers not to take him away.
  [at('But', 2), t => {
    anchors();
    camPath(t, [[A.but2, 600, 1330, .95], [A.grabbed + .5, 560, 1380, 1.25, 1.4], [A.begged + .3, 640, 1370, 1.05, 1.2]]);
    cell(t, { broken: 1, outside: 'cold', lamp: [520, 820, .7] });
    for (let i = 0; i < 2; i++) cop(i, DX + 80 + i * 120, GY + 10, { flip: true, la: [-1.2 + i * .2, -1.6], itemL: i ? null : () => lantern(0, 70, .5, t, 0, 1) });
    man(260, GY + 10, { la: [-.05, -.02], ra: [lerp(.1, .6, prog(t, A.grabbed, .3)), .3] });
    const run = eio(prog(t, A.running - .4, .9)), beg = prog(t, A.begged - .2, .4);
    const gx = lerp(620, 370, run);
    girl(gx, GY + 6, { flip: run < 1, walk: run > 0 && run < 1 ? t * 10 : null, la: [lerp(-.1, -.8, prog(t, A.grabbed - .2, .3)), lerp(-.04, -.6, prog(t, A.grabbed - .2, .3))], ra: [lerp(.1, 1.7, beg), lerp(.05, 2.0, beg)], lean: .1 * beg });
    vig(.7);
  }],
  // The man who had stolen her freedom had somehow become the person she couldn't imagine living without.
  [at('The', 1, 50.5), t => {
    anchors();
    camPath(t, [[A.stolen, 540, 1300, .85], [A.without + .6, 480, 1320, .7, 3.6]]);
    cabin(t, { door: 1 });
    const lead = prog(t, A.stolen, 4.6);
    const mx = lerp(560, 1100, lead);
    man(mx, GY - 120, { s: .9, walk: t * 6, ra: [-.4, -.2], la: [.4, .2] });
    cop(0, mx - 120, GY - 110, { s: .85, walk: t * 6, ra: [.9, 1.2] }); cop(1, mx + 130, GY - 130, { s: .85, walk: t * 6 + 1, itemL: () => lantern(0, 70, .5, t, 0, 1), la: [.9, 1.6] });
    cop(1, 380, GY - 100, { s: .85, ra: [.9, 1.4] });
    girl(470, GY - 100, { s: .5, lean: .15, ra: [lerp(.4, 2.0, prog(t, A.become - .3, .5)), 2.2], la: [.6, 1.4] });
    vig(.72);
  }],
  // Psychologists call this Stockholm Syndrome, a term used to describe emotional attachment that can develop between captives and their captors.
  [at('Psychologists'), t => {
    anchors();
    camPath(t, [[A.psych, 620, 1300, 1.0], [A.stockholm + .8, 520, 1220, 1.35, 2.2]]);
    room(t, { streaks: [[880, 1250], [1080, 1150]] });
    windowView(80, 700, 440, 560, t, () => { ctx.save(); ctx.translate(300, 980); ctx.scale(.3, .3); ctx.translate(-600, -1300); cabin(t, { under: 1 }); ctx.restore(); });
    desk(620, GY, 420, true, t); chair(520, GY);
    const write = Math.sin(t * 9) * .08;
    person(470, GY - 60, { sit: 1, coat: '#3a3a40', ra: [1.2 + write, 1.9], la: [1.1, 1.7], head: hy => { stroke('#d8d4ca', 3); circle(18, hy - 2, 9); ctx.stroke(); circle(-4, hy - 2, 9); ctx.stroke(); line(5, hy - 2, 9, hy - 2); } });
    vig();
    // what the words describe: captive and captor, side by side behind the bolted door
    layer(prog(t, A.emotional - .3, .6), () => {
      camPath(t, [[A.emotional, 430, 1420, 1.6], [A.captors + .6, 540, 1320, .95, 2.4]]);
      cell(t, { lamp: [480, 900, 1], under: .3 });
      person(560, GY - 4, { sit: 1, s: 1.15, coat: MAN, flip: true, la: [.9, 1.3], ra: [.6, .4], head: hy => { stroke('#7a2e30', 10); line(-18, hy + 36, 18, hy + 36); brim('#121215')(hy); } });
      rr(510, GY - 70, 100, 70, 4); fillOut('#3a2c22', 2.5);
      girlSit(380, t, { lean: .25, la: [1.2, 1.7], ra: [1.6, 1.3] });
      // foreground bars, close to the lens
      stroke('#0a0a0c', 34); for (let i = 0; i < 6; i++) line(-40 + i * 230, 0, -40 + i * 230, 2400); stroke('rgba(230,226,216,.35)', 4); for (let i = 0; i < 6; i++) line(-57 + i * 230, 0, -57 + i * 230, 2400);
      vig(.75);
    });
  }],
  // Sometimes, the person you desperately want comfort from is the same person causing your pain.
  [at('Sometimes'), t => {
    anchors();
    camPath(t, [[A.sometimes, 520, 1380, 1.4], [A.same, 560, 1300, 1.0, 1.6], [A.pain + .6, 640, 1240, .85, 1.6]]);
    cell(t, { lamp: [180, 860, 1], under: .3 });
    // his shadow, huge across the wall
    man(560, GY + 10, { flip: true, la: [-.9, -1.4], itemL: () => { stroke('#b9b4aa', 4); circle(0, 20, 14); ctx.stroke(); line(0, 34, 0, 70); line(0, 60, 10, 60); }, ra: [.3, .1] });
    girl(420, GY + 6, { lean: .2, ra: [1.1, .9], la: [1.0, .8] });
    vig(.75);
  }],
  // If you want to master psychology, then this page is for you. So follow along.
  [at('If'), t => {
    anchors();
    camPath(t, [[A.if1, 520, 1320, 1.5], [END() - .2, 600, 1200, .75, END() - A.if1 - .4]]);
    // the morning after: the cabin door open, sunlight, she walks out toward the mountains
    { const g = ctx.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#2a3456'); g.addColorStop(1, '#c9a868'); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 9000, 9000); }
    for (const [px, py, hw, c] of [[-200, 760, 640, '#59627e'], [560, 600, 760, '#6a7390'], [1400, 740, 640, '#59627e']]) mountain(px, py, hw, c, GY - 160);
    glow(560, GY - 260, 700, .35);
    ctx.fillStyle = '#3a3228'; ctx.fillRect(-3000, GY - 160, 8000, 3000); stroke('rgba(230,226,216,.3)', 3); line(-3000, GY - 160, 5000, GY - 160);
    const w = prog(t, A.if1, 4);
    girl(lerp(380, 760, w), GY - 120, { s: .8, walk: t * 8, flip: false });
    vig(.6);
  }],
]);
