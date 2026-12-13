// The Bystander Effect — narrative scenes, no symbols: every line is shown by what happens.
// Look: navy night over snow-capped mountains, a black lake, a faceless crowd in long coats and hats,
// lamp-lit streets with warm light pools, pale light streaks indoors, layered foregrounds, slow push-ins and pans.
const LY = 1480, GY = 1600, NAVY1 = '#0d1221', NAVY2 = '#212c48', WARM = '240,184,90';
const COATS = ['#4a3a2e', '#3e4658', '#4a5240', '#5a3a3a', '#3a3a40', '#5a4a36', '#2e3a46', '#463a4a'];
let A;
function anchors() { if (A) return; A = {
  drowning1: at('drowning', 1), lake: at('lake'), fifty1: at('fifty', 1), shore: at('shore'), watching1: at('watching', 1), struggle: at('struggle'),
  woman: at('woman'), screamed: at('screamed'), help1: at('help', 1), took: at('took'), phone: at('phone'), another: at('Another'), around1: at('around', 1), waiting1: at('waiting', 1), jump: at('jump'),
  everyone1: at('Everyone', 1), see: at('see'), everyone2: at('Everyone', 2), knew: at('knew'), but1: at('But', 1), nobody1: at('nobody', 1), moved: at('moved'),
  they1: at('They', 1), assumed: at('assumed'), someone2: at('someone', 2), save1: at('save', 1),
  seconds: at('Seconds'), passed: at('passed'), screams: at('screams'), weaker: at('weaker'), hands: at('hands'), slowly: at('slowly'), disappeared: at('disappeared'), water: at('water'),
  when1: at('when', 1), finally: at('finally'), jumped1: at('jumped', 1), already: at('already'), late: at('late'),
  heres: at("Here's"), strange: at('strange'), if1: at('if', 1), one2: at('one', 2), standing: at('standing'), might: at('might'), immediately: at('immediately'), jumped2: at('jumped', 2),
  because1: at('because', 1), fifty2: at('fifty', 2), watching2: at('watching', 2), nobody2: at('nobody', 2), responsible: at('responsible'),
  psych: at('Psychologists'), name: at('name'), bystander: at('Bystander'),
  its1: at("It's", 1), phenomenon: at('phenomenon'), less: at('less'), help3: at('help', 3), other: at('other'), around2: at('around', 2), because2: at('because', 2), assume: at('assume'), take: at('take'), responsibility: at('responsibility'),
  happens: at('happens'), everywhere: at('everywhere'),
  when2: at('When', 3), bullied: at('bullied'), school: at('school'), everyone3: at('everyone', 3), watches: at('watches'), nobody3: at('nobody', 3), speaks: at('speaks'),
  when3: at('When', 4), mistreated: at('mistreated'), silent: at('silent'), because3: at('because', 3), think: at('think'), intervene: at('intervene'),
  sometimes: at('sometimes'), dangerous: at('dangerous'), isnt: at("isn't"), bad: at('bad'),
  its2: at("It's", 2), hundreds: at('hundreds'), good: at('good'), waiting2: at('waiting', 2), right: at('right'),
  because4: at('because', 4), everyone4: at('everyone', 4), save2: at('save', 2), nobody4: at('nobody', 4), does: at('does') }; }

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

// ---------------- the lake ----------------
function lake(t, o = {}) {
  navySky(LY, o.mx ?? 1500, o.my ?? 520);
  for (const [px, py, hw, c] of [[-600, 820, 700, '#161d31'], [700, 640, 820, '#1d2640'], [1700, 760, 680, '#1b2339'], [2600, 700, 760, '#161d31'], [3300, 820, 620, '#1b2339']]) mountain(px, py, hw, c, LY - 60);
  // far shore and pines
  ctx.fillStyle = '#121725'; ctx.fillRect(-4000, LY - 70, 12000, 74); stroke('rgba(230,226,216,.12)', 2); line(-4000, LY - 70, 8000, LY - 70);
  ctx.fillStyle = '#0f131f'; for (let i = 0; i < 60; i++) { const x = -2000 + i * 100 + rnd(i) * 50, h = 60 + rnd(i + 5) * 80; ctx.beginPath(); ctx.moveTo(x - 22, LY - 66); ctx.lineTo(x, LY - 66 - h); ctx.lineTo(x + 22, LY - 66); ctx.closePath(); ctx.fill(); }
  // water
  const g = ctx.createLinearGradient(0, LY, 0, LY + 900); g.addColorStop(0, '#1c2638'); g.addColorStop(1, '#090c13'); ctx.fillStyle = g; ctx.fillRect(-4000, LY, 12000, 2000);
  stroke('rgba(230,226,216,.13)', 3); for (let r = 0; r < 8; r++) { ctx.beginPath(); for (let x = -2500; x < 5000; x += 30) ctx.lineTo(x, LY + 26 + r * 62 + Math.sin(x * .013 + t * 1.4 + r * 2) * 6); ctx.stroke(); }
  ctx.fillStyle = 'rgba(214,220,235,.2)'; for (let i = 0; i < 10; i++) { const w = 80 - i * 6 + Math.sin(t * 2 + i) * 12; ctx.fillRect((o.mx ?? 1500) - w / 2, LY + 16 + i * 26, w, 4); }
}
function shore() { // the near bank: foreground ground the crowd stands on
  ctx.fillStyle = '#1a1c22'; ctx.beginPath(); ctx.moveTo(-4000, LY + 10); ctx.lineTo(560, LY + 10); ctx.quadraticCurveTo(760, LY + 30, 860, GY + 160); ctx.lineTo(860, 4000); ctx.lineTo(-4000, 4000); ctx.closePath(); ctx.fill(); stroke('rgba(230,226,216,.32)', 3); ctx.stroke();
  stroke('rgba(230,226,216,.08)', 4); for (let i = 0; i < 30; i++) { const x = -2500 + i * 110; line(x, LY + 14, x - 300, LY + 600); }
  stroke('rgba(230,226,216,.22)', 2); for (let i = 0; i < 40; i++) { const x = -2400 + i * 75 + rnd(i) * 30; for (let k = 0; k < 3; k++) line(x, LY + 12, x + (k - 1) * 7, LY - 4 - rnd(i + k) * 10); }
}
// the drowning man: head and flailing arms above the surface. sink 0 = struggling, 1 = gone
function drowner(x, t, sink = 0, flail = 1) {
  const bob = Math.sin(t * 5) * 8 * flail, y = LY + 10 + sink * 150 + bob;
  ctx.save();
  const arm = (side, ph) => { const a = side * (.5 + .35 * Math.sin(t * 7 * flail + ph) * flail), up = 150 + 30 * Math.sin(t * 6 + ph) * flail; const sx = x + side * 26, sy = y - 40, ex = sx + Math.sin(a) * 70, ey = sy - Math.cos(Math.abs(a) * .5) * 80, hx = ex + side * 20 * Math.sin(t * 8 + ph) * flail, hy = sy - up; limb([[sx, sy], [ex, ey], [hx, hy]], 15, '#3e4658'); circle(hx, hy, 11); fillOut(SKIN); stroke('rgba(42,42,46,.5)', 2); for (let f = -1; f <= 1; f++) line(hx + f * 5, hy - 6, hx + f * 7, hy - 16); };
  ctx.beginPath(); ctx.ellipse(x, y - 4, 44, 26, 0, Math.PI, 0); fillOut('#3e4658');
  circle(x + 4, y - 58, 30); fillOut(SKIN); ctx.fillStyle = '#2a2622'; ctx.beginPath(); ctx.arc(x + 4, y - 58, 30, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill();
  if (flail > .2) { ctx.fillStyle = '#2a1a1a'; ctx.beginPath(); ctx.ellipse(x + 18, y - 48, 5, 8 * flail, 0, 0, 7); ctx.fill(); }
  arm(-1, 0); arm(1, 2.1);
  ctx.restore();
  // the surface in front of him
  ctx.fillStyle = 'rgba(16,24,36,.9)'; ctx.fillRect(x - 400, LY + 8, 800, 400); stroke('rgba(230,226,216,.5)', 3); ctx.beginPath(); for (let xx = x - 400; xx < x + 400; xx += 20) ctx.lineTo(xx, LY + 8 + Math.sin(xx * .03 + t * 3) * 4); ctx.stroke();
  splash(x, t, flail);
}
function splash(x, t, a) { if (a <= 0) return; ctx.save(); for (let i = 0; i < 9; i++) { const k = (t * 1.6 + i / 9) % 1, side = i % 2 ? 1 : -1; ctx.globalAlpha = a * (1 - k) * .9; ctx.fillStyle = '#cfd8e6'; circle(x + side * (30 + k * 90 + i * 6), LY + 4 - Math.sin(k * Math.PI) * (50 + i * 8), 5 - k * 3); ctx.fill(); } ctx.restore(); ripplesAt(x, t, a); }
function ripplesAt(x, t, a = 1, y = LY) { ctx.save(); for (let i = 0; i < 3; i++) { const k = (t * .7 + i / 3) % 1; ctx.globalAlpha = a * (1 - k); stroke('rgba(230,236,245,.55)', 3.5); ctx.beginPath(); ctx.ellipse(x, y + 10, 60 + k * 300, 8 + k * 26, 0, 0, 7); ctx.stroke(); } ctx.restore(); }
function phoneIn(hand) { return () => { rr(-12, -26, 24, 42, 4); fillOut('#151519', 2); ctx.fillStyle = 'rgba(190,215,255,.9)'; rr(-9, -22, 18, 32, 2); ctx.fill(); }; }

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

SEQ([
  // A man was drowning in a lake while fifty people stood on the shore watching him struggle.
  [0, t => {
    anchors();
    camPath(t, [[0, 1380, 1400, 2.2], [A.fifty1 + .2, 1380, 1400, 2.0, 1], [A.watching1 + .3, 450, 1300, .55, 2.0]]);
    lake(t);
    drowner(1380, t, 0, 1);
    shore();
    crowd(t, 50, -950, 560, LY + 40, 4, .5);
    vig();
  }],
  // One woman screamed for help.
  [at('One'), t => {
    anchors();
    camPath(t, [[A.woman, 560, 1250, 1.6], [A.help1 + .3, 600, 1230, 1.9, 1.6]]);
    lake(t); drowner(1380, t, .05, 1); shore();
    const sc = prog(t, A.screamed - .2, .3);
    for (let i = 0; i < 5; i++) folk(i + 20, 180 - i * 130, LY + 40 + (i % 2) * 30, .72, { ra: [.1, .05] });
    folk(6, 520, LY + 70, .9, { hair: 'tail', coat: '#5a3a3a', lean: .12 * sc, ra: [lerp(.1, 2.4, sc), lerp(.05, 3.3, sc)], la: [lerp(-.1, 2.1, sc), lerp(-.04, 3.0, sc)], head: hy => { if (sc > .3) mouthO(1 + .2 * Math.sin(t * 20))(hy); } });
    vig();
  }],
  // A man took out his phone.
  [at('A', 1, 7), t => {
    anchors();
    camPath(t, [[A.took, 380, 1180, 1.8], [A.phone + .3, 400, 1110, 2.3, 1.2]]);
    lake(t); drowner(1380, t, .08, 1); shore();
    const up = eio(prog(t, A.took, .9));
    for (let i = 0; i < 3; i++) folk(i + 30, 60 - i * 150, LY + 30, .7);
    const hx = 380 + 60 * .95, hy = LY + 60 - 300 * .95;
    folk(1, 380, LY + 60, .95, { coat: '#3e4658', ra: [lerp(.05, 1.6, up), lerp(.05, 2.7, up)], itemR: phoneIn(), head: hy2 => {} });
    if (up > .6) { glow(400 + 120, LY + 60 - 330, 160, .3 * (up - .6) / .4, '180,205,255'); }
    vig();
  }],
  // Another looked around, waiting for someone else to jump in.
  [at('Another'), t => {
    anchors();
    camPath(t, [[A.another, 330, 1220, 1.6], [A.jump, 360, 1210, 1.75, 2.6]]);
    lake(t); drowner(1380, t, .1, .9); shore();
    folk(10, -40, LY + 30, .75, { flip: Math.sin(t * 1.5) > 0 });
    folk(11, 700, LY + 30, .75);
    const look = Math.sin((t - A.around1) * 2.6);
    folk(4, 340, LY + 70, 1, { flip: t > A.around1 && look < -.2, la: [-.05, -.02], ra: [.05, .02], lean: .02 * look });
    vig();
  }],
  // Everyone could see him drowning. Everyone knew he needed help. But nobody moved.
  [at('Everyone', 1), t => {
    anchors();
    camPath(t, [[A.everyone1, 600, 1500, .85], [A.moved + .5, 900, 1480, 1.15, 4.5]]);
    lake(t); drowner(1450, t, .12, .85);
    // from behind the crowd: rows of backs between us and the water
    shore();
    ctx.save(); crowd(t, 30, -300, 1300, LY + 80, 3, .62, { style: (k) => ({ flip: false }) }); ctx.restore();
    for (let i = 0; i < 4; i++) folk(i + 40, 200 + i * 330, GY + 260, 1.25, { a: 1 });
    ctx.fillStyle = 'rgba(5,6,10,.35)'; ctx.fillRect(-2000, GY + 120, 6000, 2000);
    vig(.7);
  }],
  // They all assumed someone else would save him.
  [at('They', 1), t => {
    anchors();
    camPath(t, [[A.they1, 300, 1300, 1.0], [A.save1 + .3, 360, 1290, 1.12, 2.6]]);
    lake(t); drowner(1380, t, .2, .7); shore();
    // a glance passes along the line, each turning to the next
    crowd(t, 14, -260, 700, LY + 50, 2, .78, { style: (k, x) => { const wv = prog(t, A.assumed - .3 + (700 - x) / 1200, .3) * (1 - prog(t, A.save1 + .2, .5)); return { flip: wv > .5 }; } });
    vig();
  }],
  // Seconds passed. The man's screams became weaker. His hands slowly disappeared beneath the water.
  [at('Seconds'), t => {
    anchors();
    camPath(t, [[A.seconds, 1380, 1360, 2.0], [A.disappeared, 1380, 1400, 2.6, 3.5]]);
    lake(t, { mx: 1500, my: 900 });
    const weak = prog(t, A.screams - .2, 1.6), sink = eio(prog(t, A.hands, A.water - A.hands + .3));
    drowner(1380, t, lerp(.15, 1.25, sink) + weak * .15, lerp(1, .25, weak) * (1 - sink * .6));
    tint(`rgba(10,14,26,${.25 * weak})`); vig(.75);
  }],
  // And when someone finally jumped in, it was already too late.
  [at('And', 1, 26), t => {
    anchors();
    camPath(t, [[A.when1, 700, 1300, .95], [A.jumped1 + .5, 1000, 1350, 1.05, 1.0], [A.late, 1380, 1450, 1.6, 1.4]]);
    lake(t); shore();
    crowd(t, 20, -800, 520, LY + 50, 2, .62);
    const j = eio(prog(t, A.jumped1 - .4, 1.0));
    if (j < 1) { const x = lerp(560, 1150, j), y = lerp(LY + 40, LY + 40, j) - Math.sin(j * Math.PI) * 260; ctx.save(); ctx.translate(x, y); ctx.rotate(j * 1.9); ctx.translate(-x, -y); folk(2, x, y, .8, { ra: [2.6 * Math.min(1, j * 3), 3.0 * Math.min(1, j * 3)], la: [2.4 * Math.min(1, j * 3), 2.9 * Math.min(1, j * 3)] }); ctx.restore(); }
    else { const sw = t - (A.jumped1 + .6); circle(1150 + sw * 40, LY + 6, 28); fillOut(SKIN); ctx.fillStyle = 'rgba(16,24,36,.9)'; ctx.fillRect(900, LY + 8, 900, 300); }
    splash(1150, t, prog(t, A.jumped1 + .5, .2) * (1 - prog(t, A.jumped1 + 1.6, .6)));
    ripplesAt(1380, t, .6);
    vig();
  }],
  // Here's the strange part: if just one person had been standing there, they might have immediately jumped in.
  [at("Here's"), t => {
    anchors();
    camPath(t, [[A.heres, 900, 1300, .7], [A.standing, 520, 1250, 1.3, 1.6], [A.jumped2 + .6, 900, 1320, 1.0, 1.0]]);
    lake(t, { mx: 1500, my: 520 });
    drowner(1380, t, .05, 1);
    shore();
    const run = eio(prog(t, A.immediately - .3, .7)), j = eio(prog(t, A.jumped2 - .3, .8));
    const x = lerp(440, 640, run), walk = run > 0 && run < 1 ? t * 14 : null;
    if (j <= 0) folk(5, x, LY + 60, .95, { walk, lean: run > 0 && run < 1 ? .2 : 0, ra: [lerp(.1, 1.2, prog(t, A.might - .3, .3)), .1] });
    else if (j < 1) { const jx = lerp(640, 1250, j), jy = LY + 40 - Math.sin(j * Math.PI) * 280; ctx.save(); ctx.translate(jx, jy); ctx.rotate(j * 1.9); ctx.translate(-jx, -jy); folk(5, jx, jy, .9, { ra: [2.7, 3.0], la: [2.5, 2.9] }); ctx.restore(); }
    else { circle(1290, LY + 4, 30); fillOut(SKIN); limb([[1300, LY + 10], [1340, LY - 40]], 14, COATS[0]); ctx.fillStyle = 'rgba(16,24,36,.9)'; ctx.fillRect(1100, LY + 10, 500, 300); }
    splash(1250, t, prog(t, A.jumped2 + .5, .2) * .8);
    glow(540, LY - 200, 700, .1);
    vig();
  }],
  // But because fifty people were watching, nobody felt responsible.
  [at('But', 1, 34.8), t => {
    anchors();
    camPath(t, [[A.because1, 300, 1350, 1.3], [A.responsible + .5, 0, 1330, .5, 3.4]]);
    lake(t); drowner(1380, t, .1, .9); shore();
    crowd(t, 50, -1500, 600, LY + 40, 4, .5);
    vig(.7);
  }],
  // Psychologists have a name for this: the Bystander Effect.
  [at('Psychologists'), t => {
    anchors();
    camPath(t, [[A.psych, 620, 1300, 1.0], [A.bystander + .4, 520, 1200, 1.4, 2.6]]);
    room(t, { streaks: [[880, 1250], [1080, 1150]] });
    windowView(80, 700, 440, 560, t, () => { ctx.save(); ctx.translate(300, 980); ctx.scale(.22, .22); ctx.translate(-1000, -1450); lake(t); drowner(1380, t, .1, .8); shore(); crowd(t, 50, -1500, 600, LY + 40, 4, .5); ctx.restore(); });
    desk(620, GY, 420, true, t);
    chair(520, GY);
    const write = Math.sin(t * 9) * .08 * (1 - prog(t, A.bystander - .3, .3));
    folk(3, 470, GY - 60, 1.0, { sit: 1, coat: '#3a3a40', ra: [1.2 + write, 1.9], la: [1.1, 1.7], head: hy => { stroke('#d8d4ca', 3); circle(18, hy - 2, 9); ctx.stroke(); circle(-4, hy - 2, 9); ctx.stroke(); line(5, hy - 2, 9, hy - 2); } });
    vig();
  }],
  // It's a psychological phenomenon in which people become less likely to help someone when other people are around because they assume someone else will take responsibility.
  [at("It's", 1), t => {
    anchors();
    camPath(t, [[A.its1, 500, 1350, .8], [A.help3, 520, 1400, 1.3, 1.6], [A.around2 + .4, 540, 1380, .95, 1.4], [A.responsibility + .5, 560, 1400, 1.2, 2.6]]);
    town(t);
    // a man has collapsed in the street
    ctx.save(); ctx.translate(560, GY + 120); ctx.rotate(-1.45); folk(7, 0, 0, .85, { ra: [.6, .4], la: [-.3, -.2] }); ctx.restore();
    // one passer-by stops; then others gather and he steps back
    const stop = prog(t, A.less - .3, .5), crowdIn = prog(t, A.other - .4, 1.0), back = prog(t, A.around2, .6);
    const passer = 360 - back * 140;
    folk(12, passer, GY + 140, 1.0, { lean: .25 * stop * (1 - back), la: [lerp(-.1, .9, stop * (1 - back)), lerp(-.04, 1.2, stop * (1 - back))], ra: [lerp(.1, 1.1, stop * (1 - back)), lerp(.05, 1.4, stop * (1 - back))] });
    for (let i = 0; i < 9; i++) { const side = i % 2 ? 1 : -1, x = 560 + side * (220 + Math.floor(i / 2) * 140), a = prog(t, A.other - .4 + i * .12, .5); if (a <= 0) continue; const glance = prog(t, A.assume - .2 + i * .05, .3) * (1 - prog(t, A.take, .4)); folk(i + 14, x, GY + 60 + (i % 3) * 50, .85, { a, flip: (side > 0) !== (glance > .5) }); }
    vig();
  }],
  // And this happens everywhere.
  [at('And', 1, 50.5), t => {
    anchors();
    camPath(t, [[A.happens - .4, 500, 1250, .6], [A.everywhere + .9, 500, 1150, .34, 1.8]]);
    town(t, { lamps: [-1100, -400, 300, 1000, 1700, 2400] });
    for (let g = 0; g < 4; g++) { const gx = -900 + g * 760; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; folk(g * 9 + i, gx + Math.cos(a) * 130, GY + 80 + Math.sin(a) * 40, .5); } }
    vig();
  }],
  // When someone gets bullied in school, everyone watches, but nobody speaks.
  [at('When', 1, 52), t => {
    anchors();
    camPath(t, [[A.when2, 620, 1300, 1.25], [A.everyone3 + .2, 520, 1330, .9, 1.0], [A.speaks + .6, 560, 1330, 1.0, 2.0]]);
    // a school yard: brick wall with tall windows
    navySky(1000, 900, 300);
    ctx.fillStyle = '#2a2220'; ctx.fillRect(-1500, 650, 4000, GY - 650); stroke('rgba(230,226,216,.08)', 2); for (let y = 680; y < GY; y += 40) { line(-1500, y, 2500, y); for (let x = -1500 + ((y / 40) % 2) * 40; x < 2500; x += 80) line(x, y, x, y + 40); }
    for (let i = 0; i < 6; i++) { const wx = -500 + i * 330; rr(wx, 760, 160, 260, 4); fillOut(i % 2 ? '#d8a64e' : '#161922', 3); if (i % 2) glow(wx + 80, 890, 200, .15); stroke(OUT, 3); line(wx + 80, 760, wx + 80, 1020); line(wx, 890, wx + 160, 890); }
    ctx.fillStyle = '#1a1b20'; ctx.fillRect(-1500, GY, 4000, 2000); stroke('rgba(230,226,216,.3)', 3); line(-1500, GY, 2500, GY);
    // the bully shoves a smaller kid against the wall
    const sh = .5 + .5 * Math.sin(t * 3);
    folk(5, 470, GY + 10, .72, { flip: true, lean: -.18, la: [-.4, -2.6], ra: [.4, 2.6], coat: '#3e4658' });
    folk(3, 650 - sh * 14, GY + 30, 1.0, { flip: true, lean: -.1 - sh * .06, ra: [1.5, 1.6], la: [1.3, 1.5], coat: '#5a3a3a' });
    // a ring of watchers
    for (let i = 0; i < 10; i++) { const x = i < 5 ? 200 - i * 120 : 880 + (i - 5) * 120; const a = prog(t, A.everyone3 - .5 + i * .05, .4); folk(i + 30, x, GY + 120 + (i % 2) * 50, .82, { a: Math.max(.25, a), flip: i >= 5, ra: [.05, .02], la: [-.05, -.02] }); }
    vig();
  }],
  // When someone is being mistreated, people stay silent because they think somebody else will intervene.
  [at('When', 1, 56.3), t => {
    anchors();
    camPath(t, [[A.when3, 600, 1250, 1.3], [A.silent + .4, 560, 1300, .95, 1.2], [A.intervene + .5, 600, 1300, 1.05, 2.2]]);
    room(t, { wall: '#191b1f', streaks: [[-140, 1250], [1180, 1200]] });
    // an office: a worker at his desk, someone standing over him, pointing
    desk(560, GY, 420, true, t); chair(470, GY);
    folk(9, 440, GY - 60, .95, { sit: 1, coat: '#4a5240', lean: .15, ra: [.9, 1.2], la: [.8, 1.1] });
    const jab = Math.sin(t * 7) * .1;
    folk(0, 820, GY + 10, 1.12, { flip: true, coat: '#2e3036', lean: -.08, ra: [1.6 + jab, 1.6 + jab], head: brim('#141417') });
    // co-workers at their own desks, heads down
    for (const [x, i] of [[-300, 13], [1380, 17]]) { desk(x, GY, 380, true, t); folk(i, x - 80, GY - 60, .9, { sit: 1, lean: .25 * prog(t, A.silent - .4, .6), ra: [1.0, 1.4], la: [.9, 1.3] }); }
    vig();
  }],
  // And sometimes, the most dangerous thing isn't having bad people around you.
  [at('And', 1, 61.6), t => {
    anchors();
    camPath(t, [[A.sometimes, 540, 1250, 1.1], [A.bad + .3, 540, 1200, 1.45, 2.6]]);
    town(t, { lamps: [700] });
    const fade = 1 - prog(t, A.isnt - .2, .9) * .0;
    folk(0, 520, GY + 60, 1.15, { coat: '#1d1d21', long: true, a: fade, head: brim('#0f0f12'), ra: [.05, .02], la: [-.05, -.02] });
    ctx.fillStyle = 'rgba(4,5,9,.45)'; ctx.fillRect(-3000, -3000, 9000, 9000);
    pool(760, GY + 40, 360, 70, .3); lantern(760, GY + 30 - 440, .9, t);
    vig(.8);
  }],
  // It's having hundreds of good people waiting for someone else to do the right thing.
  [at("It's", 2), t => {
    anchors();
    camPath(t, [[A.its2, 540, 1380, 1.1], [A.right + .5, 540, 1250, .3, 4.2]]);
    town(t, { lamps: [-1800, -1000, -200, 600, 1400, 2200, 3000] });
    for (let r = 0; r < 9; r++) { for (let c = 0; c < 26; c++) { const x = -2200 + c * 200 + (r % 2) * 100, y = GY + 20 + r * 70, s = .5 + r * .05; mini(x, y, s * 3.2, COATS[(r * 7 + c) % COATS.length]); } }
    vig();
  }],
  // Because when everyone thinks someone else will save you, nobody does.
  [at('because', 1, 70.5), t => {
    anchors();
    camPath(t, [[A.because4, 900, 1450, 1.1], [END() - .3, 700, 1350, .6, END() - A.because4 - .3]]);
    lake(t);
    ripplesAt(1380, t, .7 * (1 - prog(t, A.nobody4, 1.2)));
    shore();
    crowd(t, 30, -600, 1200, LY + 80, 3, .62);
    ctx.fillStyle = 'rgba(5,6,10,.3)'; ctx.fillRect(-4000, -3000, 12000, 8000);
    vig(.78);
  }],
]);
