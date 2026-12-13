// The Monkey and the Crocodile — narrative scenes, no symbols: every line is shown by what happens.
// Look: navy night skies over snow-capped mountains, lantern-lit interiors with warm light pools,
// pale light streaks, foreground layers for depth, large characters in medium shots and close-ups.
// World layout: left bank + jamun tree (x < 430), river (x 430..2550), far bank with the crocodiles' den (x > 2550)
const WY = 1520, BANK = 1470, HOME = 2700, BR = 1200; // water surface, near-bank top, den x, branch y
const MB = '#4a3a2e', MF = SKIN, CG = '#2f3a2e', CG2 = '#3e4b3b', WG = '#38432f', BERRY = '#6a4a78';
const NAVY1 = '#0d1221', NAVY2 = '#212c48', WARM = '240,184,90', FL = 1600; // FL: den floor
let A;
function anchors() { if (A) return; A = {
  monkey1: at('monkey', 1), jamun1: at('jamun', 1), tree1: at('tree', 1), huge: at('huge'), croc1: at('crocodile', 1), slowly: at('Slowly'), friends1: at('friends', 1),
  every1: at('Every'), picked: at('picked'), fed: at('fed'), took: at('took'), home: at('home'), wife1: at('wife', 1), said1: at('said', 1), these1: at('These', 1), look: at('Look'),
  that1: at('That', 1, 20), good1: at('good', 1), brings: at('brings'), his: at('His', 1, 24), tasted: at('tasted'), very: at('very'), and3: at('And', 1, 27), if1: at('If', 1), eats: at('eats'),
  imagine: at('imagine'), heart1: at('heart', 1), dont: at("don't", 1), want: at('want'), heart2: at('heart', 2), next: at('next'), went: at('went'), brother1: at('Brother', 1),
  misses: at('misses'), last: at('Last'), friendship: at('friendship'), if2: at('if', 2), bring: at('bring'), so1: at('So', 1, 47), come: at('come'), party: at('party'),
  poor: at('poor'), trusted1: at('trusted', 1), jumped: at('jumped'), back1: at('back', 1), lets1: at("Let's", 1), today: at('Today', 1, 54), hands: at('hands'),
  middle: at('middle'), truth: at('truth'), brother2: at('Brother', 2), eat2: at('eat', 2), heart3: at('heart', 3), thats1: at("That's", 1), taking: at('taking'),
  scared: at('scared'), panic: at('panic'), laughed: at('laughed'), thats2: at("That's", 2), earlier: at('earlier'), left: at('left'), tree2: at('tree', 2), fearless: at('fearless'),
  yours: at('yours'), lets2: at("Let's", 2), fell: at('fell'), turned1: at('turned', 1), moment: at('moment'), riverbank: at('riverbank'), leapt: at('leapt'), get: at('Get', 1, 80), cheat: at('cheat'),
  called: at('called'), trusted2: at('trusted', 2), traitor: at('traitor'), swam: at('swam'), shame: at('shame'), these2: at('These', 2), trap: at('trap'), step: at('step'),
  move: at('move'), carefully: at('carefully'), sooner: at('sooner'), play: at('play'), follow: at('Follow'), lessons: at('lessons'), became: at('became'), heart4: at('heart', 4) }; }

// ---------------- camera, light and compositing helpers ----------------
function cam(cx, cy, z) { ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function glow(x, y, r, a, rgb = WARM) { if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.45, `rgba(${rgb},${a * .35})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
function pool(x, y, rx, ry, a, rgb = WARM) { ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); glow(0, 0, rx, a, rgb); ctx.restore(); }
function vig(a = .62) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; const g = ctx.createRadialGradient(540, 1200, 360, 540, 1200, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function tint(col) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
let LCV = null;
// draw a whole second shot over the current one at alpha a (in-scene dissolve)
function layer(a, fn) {
  if (a <= 0) return;
  if (a >= .999) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; fn(); ctx.restore(); return; }
  if (!LCV) { LCV = document.createElement('canvas'); LCV.width = W; LCV.height = H; }
  const main = ctx; ctx = LCV.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
  ctx.save(); fn(); ctx.restore(); ctx = main;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(LCV, 0, 0); ctx.restore();
}

// ---------------- outdoor world ----------------
function starsW(x0, x1, y0, y1, n, a = 1) { ctx.save(); for (let i = 0; i < n; i++) { const tw = .4 + .6 * Math.abs(Math.sin(T * (.5 + rnd(i + 2)) + i)); ctx.globalAlpha = a * tw * .75; ctx.fillStyle = '#d6d9e2'; circle(x0 + rnd(i + 300) * (x1 - x0), y0 + rnd(i + 700) * (y1 - y0), 1.3 + rnd(i + 9) * 2.3); ctx.fill(); } ctx.restore(); }
function mountain(px, py, hw, c, base = WY - 50) {
  const h = base - py; ctx.beginPath(); ctx.moveTo(px - hw, base); ctx.lineTo(px, py); ctx.lineTo(px + hw, base); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); stroke('rgba(230,226,216,.12)', 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + hw, base); ctx.lineTo(px + hw * .2, base); ctx.closePath(); ctx.fill();
  const f = .22; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - hw * f, py + h * f); ctx.lineTo(px - hw * f * .45, py + h * f * .8); ctx.lineTo(px - hw * f * .05, py + h * f * 1.08); ctx.lineTo(px + hw * f * .45, py + h * f * .78); ctx.lineTo(px + hw * f, py + h * f); ctx.closePath(); ctx.fillStyle = '#56627e'; ctx.fill();
}
const MTS = [[-900, 700, 700, '#161d31'], [2300, 660, 760, '#161d31'], [3500, 720, 700, '#161d31'], [-150, 800, 560, '#1b2339'], [900, 560, 760, '#1d2640'], [1700, 780, 600, '#1b2339'], [2900, 820, 560, '#1b2339']];
function sky(t, k = 0) {
  const g = ctx.createLinearGradient(0, 0, 0, WY); g.addColorStop(0, NAVY1); g.addColorStop(1, NAVY2); ctx.fillStyle = g; ctx.fillRect(-3000, -2000, 12000, 6000);
  starsW(-1500, 4500, -700, 1150, 320, 1 - .4 * k); moon(1060, 470, 44, 1);
  for (const [px, py, hw, c] of MTS) mountain(px, py, hw, c);
  ctx.fillStyle = '#121725'; ctx.beginPath(); ctx.moveTo(-3000, WY); for (let x = -3000; x <= 6000; x += 150) ctx.lineTo(x, WY - 70 - Math.sin(x * .004) * 40 - Math.sin(x * .013) * 14); ctx.lineTo(6000, WY); ctx.closePath(); ctx.fill(); stroke('rgba(230,226,216,.12)', 2); ctx.stroke();
  if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${.3 * k})`; ctx.fillRect(-3000, -2000, 12000, 6000); }
}
function river(t) {
  const g = ctx.createLinearGradient(0, WY, 0, WY + 700); g.addColorStop(0, '#1c2638'); g.addColorStop(1, '#0c1018'); ctx.fillStyle = g; ctx.fillRect(-3000, WY, 12000, 1500);
  stroke('rgba(230,226,216,.14)', 3); for (let r = 0; r < 6; r++) { ctx.beginPath(); for (let x = -1500; x < 4500; x += 30) ctx.lineTo(x, WY + 30 + r * 70 + Math.sin(x * .015 + t * 1.6 + r * 2) * 7); ctx.stroke(); }
  ctx.fillStyle = 'rgba(214,220,235,.2)'; for (let i = 0; i < 10; i++) { const w = 70 - i * 5 + Math.sin(t * 2 + i) * 12; ctx.fillRect(1060 - w / 2, WY + 18 + i * 26, w, 4); }
  // the den's lantern light on the water
  ctx.fillStyle = 'rgba(240,184,90,.22)'; for (let i = 0; i < 8; i++) { const w = 90 - i * 8 + Math.sin(t * 2.3 + i) * 12; ctx.fillRect(HOME + 200 - w / 2, WY + 18 + i * 24, w, 4); }
}
function waterFront(t) { ctx.fillStyle = 'rgba(16,24,36,.8)'; ctx.fillRect(-3000, WY + 4, 12000, 1500); stroke('rgba(230,226,216,.55)', 3); ctx.beginPath(); for (let x = -1500; x < 4500; x += 30) ctx.lineTo(x, WY + 4 + Math.sin(x * .02 + t * 2) * 4); ctx.stroke(); }
function nearBank() { ctx.fillStyle = '#191c24'; ctx.beginPath(); ctx.moveTo(-3000, BANK); ctx.lineTo(330, BANK); ctx.quadraticCurveTo(400, BANK + 10, 430, WY + 80); ctx.lineTo(430, 3000); ctx.lineTo(-3000, 3000); ctx.closePath(); ctx.fill(); stroke('rgba(230,226,216,.3)', 3); ctx.stroke();
  stroke('rgba(230,226,216,.16)', 3); for (let x = -1400; x < 320; x += 46) { line(x, BANK, x - 8, BANK - 26); line(x + 10, BANK, x + 16, BANK - 22); } }
function farBank(t) { ctx.fillStyle = '#191c24'; ctx.beginPath(); ctx.moveTo(2550, WY + 60); ctx.quadraticCurveTo(2600, BANK, 2700, BANK - 10); ctx.lineTo(6000, BANK - 10); ctx.lineTo(6000, 3000); ctx.lineTo(2550, 3000); ctx.closePath(); ctx.fill(); stroke('rgba(230,226,216,.3)', 3); ctx.stroke();
  // the den: a mud mound with a lantern-lit doorway
  glow(HOME + 260, BANK - 60, 520, .28);
  ctx.beginPath(); ctx.ellipse(HOME + 260, BANK - 10, 300, 230, 0, Math.PI, 0); fillOut('#2a241f');
  stroke('rgba(230,226,216,.12)', 3); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(HOME + 260, BANK - 10, 300 - i * 6, 230 - i * 40, 0, Math.PI + .3, -.3); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(HOME + 260, BANK - 10, 140, 120, 0, Math.PI, 0); const g = ctx.createRadialGradient(HOME + 260, BANK - 20, 10, HOME + 260, BANK - 20, 150); g.addColorStop(0, '#f6d07a'); g.addColorStop(1, '#7a5222'); ctx.fillStyle = g; ctx.fill(); stroke(OUT, 3); ctx.stroke();
  stroke('rgba(230,226,216,.3)', 4); for (let i = 0; i < 9; i++) { const x = 2600 + i * 40; line(x, BANK, x + Math.sin(i) * 20, BANK - 120 - (i % 3) * 30); }
}
function tree(t, o = {}) {
  ctx.save(); const x = 160;
  ctx.beginPath(); ctx.moveTo(x - 50, BANK); ctx.lineTo(x - 30, 760); ctx.lineTo(x + 30, 760); ctx.lineTo(x + 55, BANK); ctx.closePath(); fillOut('#2a231f');
  stroke('rgba(230,226,216,.18)', 2.5); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - 30 + i * 18, BANK - 10); ctx.quadraticCurveTo(x - 20 + i * 16, 1100, x - 18 + i * 13, 800); ctx.stroke(); }
  ctx.lineCap = 'round'; stroke(OUT, 40); ctx.beginPath(); ctx.moveTo(x, BR + 40); ctx.quadraticCurveTo(x + 220, BR - 10, 560, BR); ctx.stroke(); stroke('#2a231f', 33); ctx.stroke(); stroke(OUT, 28); line(x, 980, x - 220, 900); stroke('#2a231f', 22); line(x, 980, x - 220, 900);
  const blobs = [[x, 680, 260], [x - 220, 780, 190], [x + 210, 760, 200], [x + 40, 520, 200], [x + 360, 1050, 140], [x + 470, 1110, 100]];
  for (const [bx, by, r] of blobs) { circle(bx, by, r); stroke(OUT, LW * 2); ctx.stroke(); }
  for (const [bx, by, r] of blobs) { ctx.fillStyle = '#1c231f'; circle(bx, by, r); ctx.fill(); }
  for (const [bx, by, r] of blobs) { ctx.fillStyle = '#242d27'; circle(bx - r * .2, by - r * .25, r * .6); ctx.fill(); }
  stroke('rgba(230,226,216,.13)', 2.5); for (let i = 0; i < 30; i++) { const b = blobs[i % blobs.length], a = rnd(i + 77) * 7, r = rnd(i + 31) * b[2] * .7; const lx = b[0] + Math.cos(a) * r, ly = b[1] + Math.sin(a) * r; ctx.beginPath(); ctx.moveTo(lx - 14, ly); ctx.quadraticCurveTo(lx, ly - 12, lx + 14, ly); ctx.stroke(); }
  for (let i = 0; i < 46; i++) { const b = blobs[i % blobs.length]; if (o.picked && i < o.picked) continue; const a = rnd(i) * 7, r = rnd(i + 9) * b[2] * .8; const bx = b[0] + Math.cos(a) * r, by = b[1] + Math.sin(a) * r * .8; circle(bx, by, 10); fillOut(BERRY, 1.6, 'rgba(230,226,216,.6)'); }
  ctx.restore();
}
function world(t, o = {}) { sky(t, o.eve || 0); river(t); nearBank(); farBank(t); tree(t, o); }
function reeds(x0, x1, by, t, s = 1, seed = 0) {
  ctx.save(); for (let i = 0; x0 + i * 34 * s < x1; i++) {
    const x = x0 + i * 34 * s + rnd(i + seed) * 20 * s, h = (150 + rnd(i + seed + 50) * 190) * s, sw = Math.sin(t * 1.3 + i) * 10 * s;
    ctx.beginPath(); ctx.moveTo(x - 7 * s, by); ctx.quadraticCurveTo(x + sw * .5, by - h * .6, x + sw, by - h); ctx.quadraticCurveTo(x + 4 * s + sw * .5, by - h * .6, x + 7 * s, by); ctx.closePath(); ctx.fillStyle = '#090b10'; ctx.fill(); stroke('rgba(230,226,216,.3)', 2); ctx.stroke();
    if (i % 4 === 1) { ctx.beginPath(); ctx.ellipse(x + sw, by - h - 20 * s, 8 * s, 24 * s, 0, 0, 7); ctx.fillStyle = '#2a211c'; ctx.fill(); stroke('rgba(230,226,216,.3)', 2); ctx.stroke(); }
  } ctx.restore();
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

// ---------------- the den, inside ----------------
function denIn(t, o = {}) {
  ctx.fillStyle = '#17120f'; ctx.fillRect(-1200, -800, 3600, 3600);
  for (let i = 0; i < 30; i++) { const x = -400 + i * 72; ctx.fillStyle = i % 2 ? '#1d1713' : '#16110e'; ctx.fillRect(x, 200, 72, FL - 200); stroke('rgba(230,226,216,.05)', 2); line(x, 200, x + 5, FL); }
  // arched ceiling with hanging roots
  ctx.fillStyle = '#0c0a08'; ctx.beginPath(); ctx.moveTo(-1200, -800); ctx.lineTo(2400, -800); ctx.lineTo(2400, 760); ctx.quadraticCurveTo(560, 120, -1200, 760); ctx.closePath(); ctx.fill();
  stroke('rgba(230,226,216,.3)', 3); ctx.beginPath(); ctx.moveTo(-1200, 760); ctx.quadraticCurveTo(560, 120, 2400, 760); ctx.stroke();
  stroke('rgba(230,226,216,.22)', 2.5); for (let i = 0; i < 14; i++) { const x = -200 + i * 115, y0 = 440 + Math.pow((x - 560) / 1800, 2) * 640 * .9, l = 60 + rnd(i + 5) * 160, sw = Math.sin(t * .8 + i) * 6; ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + 14 + sw, y0 + l * .5, x + sw, y0 + l); ctx.stroke(); }
  // the doorway: moonlit river, mountains and, far off, the jamun tree
  ctx.save(); ctx.beginPath(); ctx.moveTo(60, FL); ctx.lineTo(60, 1160); ctx.quadraticCurveTo(60, 960, 240, 960); ctx.quadraticCurveTo(420, 960, 420, 1160); ctx.lineTo(420, FL); ctx.closePath(); ctx.clip();
  { const g = ctx.createLinearGradient(0, 960, 0, 1420); g.addColorStop(0, NAVY1); g.addColorStop(1, NAVY2); ctx.fillStyle = g; ctx.fillRect(40, 940, 400, 700); }
  starsW(60, 420, 960, 1250, 26); moon(340, 1040, 18);
  mountain(220, 1110, 220, '#1d2640', 1420); mountain(400, 1200, 150, '#1b2339', 1420);
  ctx.fillStyle = '#1c2638'; ctx.fillRect(40, 1420, 400, 80); ctx.fillStyle = 'rgba(214,220,235,.25)'; for (let i = 0; i < 3; i++) ctx.fillRect(320 - 20 + i * 4, 1432 + i * 18, 40 - i * 8, 3);
  ctx.fillStyle = '#121620'; ctx.beginPath(); ctx.moveTo(40, 1430); ctx.lineTo(180, 1430); ctx.lineTo(200, 1450); ctx.lineTo(40, 1450); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#10141c'; ctx.fillRect(112, 1300, 14, 132); for (const [bx, by, r] of [[118, 1290, 44], [90, 1310, 30], [150, 1312, 32]]) { circle(bx, by, r); ctx.fill(); }
  if (o.tinyMonkey) monkey(170, 1338, .14, { sit: 1 });
  ctx.fillStyle = '#191510'; ctx.fillRect(40, 1500, 400, 120);
  ctx.restore();
  stroke(OUT, 4); ctx.beginPath(); ctx.moveTo(60, FL); ctx.lineTo(60, 1160); ctx.quadraticCurveTo(60, 960, 240, 960); ctx.quadraticCurveTo(420, 960, 420, 1160); ctx.lineTo(420, FL); ctx.stroke();
  // pale streaks of moonlight through cracks in the roof
  for (const [x, y1] of [[560, 1260], [780, 1120], [1010, 1330], [1180, 1180], [-140, 1240]]) { stroke('rgba(150,176,226,.5)', 3); line(x, 300, x, y1); stroke('rgba(150,176,226,.12)', 12); line(x, 300, x, y1); }
  // floor
  ctx.fillStyle = '#201913'; ctx.fillRect(-1200, FL, 3600, 1200); stroke('rgba(230,226,216,.3)', 3); line(-1200, FL, 2400, FL);
  stroke('rgba(230,226,216,.07)', 4); for (let i = 0; i < 26; i++) { const x = -800 + i * 120; line(x, FL, x - 320, FL + 520); }
  // moonlight wedge from the doorway
  ctx.fillStyle = 'rgba(170,190,232,.1)'; ctx.beginPath(); ctx.moveTo(60, FL); ctx.lineTo(420, FL); ctx.lineTo(820, FL + 420); ctx.lineTo(-120, FL + 420); ctx.closePath(); ctx.fill();
  // lantern
  const lx = o.lx ?? 700, ly = o.ly ?? 840;
  pool(lx, FL + 40, 520, 110, .3); lantern(lx, ly, 1, t, 400);
  if (o.party) {
    stroke('rgba(230,226,216,.5)', 2.5); ctx.beginPath(); ctx.moveTo(-80, 700); ctx.quadraticCurveTo(560, 960, 1240, 700); ctx.stroke();
    for (let i = 1; i < 9; i++) { const k = i / 9, x = lerp(-80, 1240, k), y = (1 - k) * (1 - k) * 700 + 2 * (1 - k) * k * 960 + k * k * 700; lantern(x, y + 40, .45, t + i, 0, .7); }
    for (const [px, n] of [[180, 6], [1120, 7], [1400, 5]]) leafPlate(px, FL + 30, 1, n);
    for (let i = 0; i < 6; i++) flower(-60 + i * 300 + rnd(i) * 60, FL + 70 + rnd(i + 3) * 40, .9, i);
  }
}
function flower(x, y, s, i) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke('#3e4b3b', 4); line(0, 0, 0, -40); ctx.fillStyle = i % 2 ? '#8a5a6a' : '#b08a5a'; for (let k = 0; k < 5; k++) { const a = k * 1.256; circle(Math.cos(a) * 11, -44 + Math.sin(a) * 11, 9); ctx.fill(); } ctx.fillStyle = '#e8d8a8'; circle(0, -44, 6); ctx.fill(); ctx.restore(); }
function leafPlate(x, y, s = 1, n = 7, eaten = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(0, -44, 100, 0); ctx.quadraticCurveTo(0, 38, -100, 0); fillOut('#2c3a28', 2.5); stroke('rgba(230,226,216,.35)', 2); line(-88, 0, 88, 0); for (let i = eaten; i < n; i++) berry(-48 + (i % 4) * 30 + Math.floor(i / 4) * 15, -12 - Math.floor(i / 4) * 20, 1.1); ctx.restore(); }

// ---------------- characters ----------------
function berry(x, y, s = 1) { ctx.fillStyle = BERRY; circle(x, y, 12 * s); ctx.fill(); stroke(OUT, 2); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; circle(x - 4 * s, y - 4 * s, 3 * s); ctx.fill(); }
function monkey(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.rot || 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const sit = o.sit ?? 0, by = -70 - (1 - sit) * 25, bob = o.bob || 0, br = 1 + (o.breath || 0) * .04;
  const dl = (w, f) => { stroke(OUT, w + 6); f(); stroke(MB, w); f(); };
  dl(11, () => { ctx.beginPath(); ctx.moveTo(-26, by + 20); ctx.bezierCurveTo(-90, by + 40, -110, by - 40, -80, by - 70 + Math.sin(T * 2) * 6); ctx.quadraticCurveTo(-60, by - 90, -66, by - 60); ctx.stroke(); });
  dl(15, () => { if (sit) { line(-14, by + 30, 30, by + 40); line(30, by + 40, 34, by + 76); line(14, by + 30, 50, by + 30); line(50, by + 30, 52, by + 70); }
  else { const w = o.walk != null ? Math.sin(o.walk) * 14 : 0; line(-14, by + 30, -18 - w, 0); line(14, by + 30, 18 + w, 0); } });
  ctx.fillStyle = MB; ctx.beginPath(); ctx.ellipse(0, by, 40 * br, 52 * br, 0, 0, 7); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = MF; ctx.beginPath(); ctx.ellipse(6, by + 8, 24 * br, 34 * br, 0, 0, 7); ctx.fill();
  stroke('rgba(230,226,216,.28)', 2); ctx.beginPath(); ctx.arc(-26, by - 6, 14, 2.4, 3.6); ctx.stroke(); ctx.beginPath(); ctx.arc(-22, by + 20, 12, 2.4, 3.6); ctx.stroke(); stroke('rgba(42,42,46,.35)', 2); line(-2, by + 30, 4, by + 38); line(10, by + 30, 14, by + 38);
  if (o.chest) o.chest(6, by - 4);
  const arm = (sx, a, item) => { const ex = sx + Math.sin(a) * 62, ey = by - 30 + Math.cos(a) * 62; dl(13, () => line(sx, by - 30, ex, ey)); ctx.fillStyle = MF; circle(ex, ey, 9); ctx.fill(); stroke('rgba(42,42,46,.4)', 1.5); ctx.stroke(); if (item) { ctx.save(); ctx.translate(ex, ey); item(); ctx.restore(); } };
  arm(-22, -(o.la ?? .3), o.itemL);
  const hy = by - 86 + bob; ctx.save(); ctx.translate(0, hy); ctx.rotate(o.tilt || 0);
  ctx.fillStyle = MB; circle(-40, -4, 15); ctx.fill(); circle(40, -4, 15); ctx.fill(); ctx.fillStyle = MF; circle(-40, -4, 8); ctx.fill(); circle(40, -4, 8); ctx.fill();
  ctx.fillStyle = MB; circle(0, 0, 40); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  stroke('rgba(230,226,216,.25)', 2); ctx.beginPath(); ctx.arc(0, -30, 10, 3.6, 5.8); ctx.stroke();
  ctx.fillStyle = MF; ctx.beginPath(); ctx.ellipse(-12, -6, 14, 15, 0, 0, 7); ctx.ellipse(12, -6, 14, 15, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(6, 14, 26, 18, 0, 0, 7); ctx.fill();
  const mood = o.mood || 'smile', look = o.look || 0;
  ctx.fillStyle = INK;
  if (mood === 'bliss' || mood === 'calm') { stroke(INK, 3.5); ctx.beginPath(); ctx.arc(-10, -4, 6, Math.PI + .3, -.3); ctx.stroke(); ctx.beginPath(); ctx.arc(14, -4, 6, Math.PI + .3, -.3); ctx.stroke(); }
  else { const eh = mood === 'scared' ? 7.5 : 5; ctx.beginPath(); ctx.ellipse(-10 + look, -6, 4.5, eh, 0, 0, 7); ctx.ellipse(14 + look, -6, 4.5, eh, 0, 0, 7); ctx.fill(); if (mood === 'scared') { ctx.fillStyle = '#e6e2d8'; circle(-9 + look, -9, 1.6); ctx.fill(); circle(15 + look, -9, 1.6); ctx.fill(); } }
  if (mood === 'angry') { stroke(INK, 4); line(-20, -20, -4, -14); line(24, -20, 8, -14); }
  if (mood === 'scared' || mood === 'sad') { stroke(INK, 3); line(-20, -18, -4, -22); line(24, -18, 8, -22); }
  stroke(INK, 3.5); ctx.beginPath();
  if (mood === 'scared') { ctx.ellipse(8, 18, 7, 9, 0, 0, 7); } else if (mood === 'laugh') { ctx.moveTo(-6, 12); ctx.quadraticCurveTo(8, 34, 24, 12); ctx.closePath(); ctx.fillStyle = '#7a2e30'; ctx.fill(); }
  else if (mood === 'angry' || mood === 'sad') { ctx.moveTo(-4, 22); ctx.quadraticCurveTo(8, 14, 22, 22); } else if (mood === 'chew') { const m = Math.abs(Math.sin(T * 9)) * 5; ctx.ellipse(8, 18, 9, 2 + m, 0, 0, 7); } else if (mood === 'talk') { const m = Math.abs(Math.sin(T * 11)) * 6; ctx.ellipse(8, 18, 8, 2 + m, 0, 0, 7); } else { ctx.moveTo(-4, 16); ctx.quadraticCurveTo(8, 26, 22, 16); }
  ctx.stroke(); ctx.restore();
  arm(22, o.ra ?? .3, o.itemR);
  ctx.restore();
}
// crocodile: side view facing right, origin at the waterline under its belly
function croc(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.rot || 0); ctx.lineJoin = 'round';
  const G = o.wife ? WG : CG, G2 = o.wife ? '#4a5a40' : CG2, mouth = o.mouth || 0, sw = Math.sin((o.swim ?? 0)) * .12;
  ctx.save(); ctx.translate(-150, -10); ctx.rotate(sw); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(0, -36); ctx.quadraticCurveTo(-140, -30, -260, 0); ctx.quadraticCurveTo(-140, 20, 0, 30); ctx.closePath(); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = G2; for (let i = 0; i < 6; i++) { const px = -20 - i * 38; ctx.beginPath(); ctx.moveTo(px, -32 + i * 4); ctx.lineTo(px - 14, -50 + i * 5); ctx.lineTo(px - 26, -30 + i * 4); ctx.closePath(); ctx.fill(); } ctx.restore();
  ctx.fillStyle = G; for (const lx of [-90, 70]) { ctx.save(); ctx.translate(lx, 26); ctx.rotate(Math.sin((o.swim ?? 0) + lx) * .4); rr(-14, 0, 28, 46, 10); ctx.fill(); stroke(OUT, LW); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = G; ctx.beginPath(); ctx.ellipse(0, -10, 185, 58, 0, 0, 7); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = '#4a4a3e'; ctx.beginPath(); ctx.ellipse(10, 22, 150, 22, 0, 0, Math.PI); ctx.fill();
  stroke('rgba(230,226,216,.16)', 2); for (let i = 0; i < 7; i++) { const px = -120 + i * 38; line(px, -40, px - 4, 10); } for (let i = 0; i < 6; i++) line(-100 + i * 40, 26, -96 + i * 40, 38);
  ctx.fillStyle = G2; for (let i = 0; i < 8; i++) { const px = -140 + i * 36; ctx.beginPath(); ctx.moveTo(px, -62); ctx.lineTo(px + 12, -82); ctx.lineTo(px + 24, -62); ctx.closePath(); ctx.fill(); stroke(OUT, 2); ctx.stroke(); }
  ctx.save(); ctx.translate(160, -30); ctx.rotate(o.head || 0);
  ctx.save(); ctx.rotate(mouth * .45); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(190, 10); ctx.quadraticCurveTo(205, 24, 180, 30); ctx.lineTo(0, 34); ctx.closePath(); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = '#f2eee4'; for (let i = 0; i < 6; i++) { const px = 40 + i * 24; ctx.beginPath(); ctx.moveTo(px, 10); ctx.lineTo(px + 7, 0); ctx.lineTo(px + 14, 10); ctx.closePath(); ctx.fill(); } ctx.restore();
  if (mouth > .05) { ctx.fillStyle = '#7a2e30'; ctx.beginPath(); ctx.moveTo(10, 4); ctx.lineTo(180, 8); ctx.lineTo(Math.cos(mouth * .45) * 180, Math.sin(mouth * .45) * 180 + 8); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(-10, -40); ctx.quadraticCurveTo(60, -46, 200, -8); ctx.quadraticCurveTo(215, 4, 196, 10); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  stroke('rgba(230,226,216,.18)', 2); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(70 + i * 30, -24 + i * 4, 6, 0, 7); ctx.stroke(); }
  ctx.fillStyle = '#f2eee4'; for (let i = 0; i < 6; i++) { const px = 40 + i * 24; ctx.beginPath(); ctx.moveTo(px, 6); ctx.lineTo(px + 7, 18); ctx.lineTo(px + 14, 6); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = INK; circle(186, -10, 4); ctx.fill();
  ctx.fillStyle = G; circle(20, -46, 24); ctx.fill(); stroke(OUT, LW); ctx.stroke(); ctx.fillStyle = '#d8d4ca'; circle(24, -50, 13); ctx.fill();
  const mood = o.mood || 'happy';
  ctx.fillStyle = INK; if (mood === 'shame') { stroke(INK, 4); ctx.beginPath(); ctx.arc(24, -46, 9, .2, Math.PI - .2); ctx.stroke(); } else if (mood === 'bliss') { stroke(INK, 4); ctx.beginPath(); ctx.arc(24, -44, 9, Math.PI + .3, -.3); ctx.stroke(); } else { ctx.beginPath(); ctx.ellipse(28 + (o.look || 0), -50, 4, mood === 'sly' ? 3 : 8, 0, 0, 7); ctx.fill(); }
  if (mood === 'sly' || mood === 'angry') { stroke(INK, 5); line(4, -70, 40, -58); }
  if (mood === 'shame' || mood === 'worried') { stroke(INK, 4); line(8, -66, 40, -74); }
  if (o.wife) { stroke(INK, 3); for (let i = 0; i < 3; i++) line(10 + i * 10, -62, 4 + i * 12, -76); ctx.fillStyle = '#a8667a'; for (let i = 0; i < 5; i++) { const a = i * 1.256; circle(-10 + Math.cos(a) * 12, -64 + Math.sin(a) * 12, 9); ctx.fill(); } ctx.fillStyle = '#c4733a'; circle(-10, -64, 7); ctx.fill(); }
  if (o.snout) { ctx.save(); ctx.translate(120, -30); o.snout(); ctx.restore(); }
  ctx.restore();
  ctx.restore();
}
function ripples(x, t, a = 1, y = WY) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const k = (t * .8 + i / 3) % 1; stroke(`rgba(230,236,245,${.5 * (1 - k)})`, 4); ctx.beginPath(); ctx.ellipse(x, y + 6, 120 + k * 260, 14 + k * 26, 0, 0, 7); ctx.stroke(); } ctx.restore(); }
function wake(x, dir, t, a = 1) { ctx.save(); ctx.globalAlpha = a; stroke('rgba(230,236,245,.45)', 4); for (let i = 0; i < 4; i++) { const k = (t * 1.2 + i / 4) % 1; ctx.globalAlpha = a * (1 - k); ctx.beginPath(); ctx.moveTo(x - dir * (60 + k * 420), WY + 8 + k * 20); ctx.lineTo(x - dir * (120 + k * 420), WY + 14 + k * 30); ctx.stroke(); } ctx.restore(); }
// a heart beating: a warm pulse inside the chest
function beat(t) { const p = (t * 1.15) % 1; return Math.max(Math.exp(-p * p * 90), .7 * Math.exp(-(p - .2) * (p - .2) * 90)); }
function chestGlow(t, a) { return (cx, cy) => { if (a <= 0) return; const b = beat(t); glow(cx, cy, 70 + 40 * b, a * (.55 + .4 * b), '255,150,110'); glow(cx, cy, 26 + 10 * b, a * .9, '255,220,170'); }; }
function trap(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-56, -12, 112, 14, 4); fillOut('#3a2e24', 2.5); stroke('#b9b4aa', 5); ctx.beginPath(); ctx.arc(0, -12, 44, Math.PI, 0); ctx.stroke(); stroke('#b9b4aa', 3); for (let i = 0; i < 9; i++) line(-40 + i * 10, -12, -40 + i * 10, -26); circle(0, -12, 8); fillOut('#6a5a48', 2); ctx.restore(); }
function leaves(x, y, s, seed) { for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(x + (rnd(seed + i) - .5) * 120 * s, y - rnd(seed + i + 20) * 20 * s); ctx.rotate(rnd(seed + i + 40) * 3); ctx.beginPath(); ctx.ellipse(0, 0, 26 * s, 11 * s, 0, 0, 7); fillOut(i % 2 ? '#283124' : '#30291f', 2, 'rgba(230,226,216,.35)'); ctx.restore(); } }
function crocEyes(x, y, s, a, narrow = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); for (const ex of [-40, 40]) { ctx.fillStyle = CG; circle(ex, 0, 26); ctx.fill(); stroke(OUT, 3); ctx.stroke(); ctx.fillStyle = '#d8c26a'; ctx.beginPath(); ctx.ellipse(ex, -4, 14, 14 * (1 - narrow * .6), 0, 0, 7); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(ex, -4, 3, 11 * (1 - narrow * .6), 0, 0, 7); ctx.fill(); } ctx.fillStyle = CG; circle(0, 46, 16); ctx.fill(); stroke(OUT, 3); ctx.stroke(); ctx.restore(); }

// shared shots
function denTwo(t, o = {}) { // husband (left) and wife (right) inside the den
  denIn(t, o);
  if (o.plate !== false) leafPlate(615, FL + 20, 1.1, 7, o.eaten || 0);
  croc(300, FL - 58, .8, { mood: o.hm || 'happy', mouth: o.hmouth || 0, head: o.hhead || 0, look: o.hlook || 0 });
  croc(930, FL - 58, .8, { wife: true, flip: true, mood: o.wm || 'happy', mouth: o.wmouth || 0, head: o.whead || 0, look: o.wlook || 0 });
}
const talk = (t, k = 1) => (.12 + .16 * Math.abs(Math.sin(t * 9))) * k;

SEQ([
  // On the bank of a river, a monkey lived in a jamun tree.
  [0, t => {
    anchors();
    camPath(t, [[0, 820, 1040, .6], [A.jamun1 + .2, 440, 1110, 2.0, 2.9]]);
    world(t);
    const bite = Math.pow(Math.abs(Math.sin(t * 1.6)), 6);
    monkey(430, BR - 16, .9, { sit: 1, mood: 'chew', ra: 1.7 + bite * .5, la: .2, itemR: () => berry(0, -6, 1) });
    reeds(560, 1300, 1760, t, 1.3, 3);
    waterFront(t); vig();
  }],
  // In that same river lived a huge crocodile.
  [at('In', 1, 3), t => {
    anchors();
    const k = eio(prog(t, A.huge - 1.4, 3.2)), cx = lerp(1420, 860, k), rise = eio(prog(t, A.huge - .9, 1.2));
    camPath(t, [[0, 1200, 1440, 1.35], [A.croc1 + .6, 820, 1430, 1.55, 2.6]]);
    world(t);
    croc(cx, WY + lerp(66, 22, rise), 1.05, { flip: true, swim: t * 3, mood: 'sly' });
    waterFront(t); wake(cx, -1, t, .8);
    reeds(380, 700, 1890, t, 1.6, 11);
    vig();
  }],
  // Slowly, the monkey and the crocodile became close friends.
  [at('Slowly'), t => {
    anchors();
    camPath(t, [[A.slowly, 600, 1300, 1.12], [A.friends1 + .4, 600, 1290, 1.3, 3.2]]);
    world(t);
    const f = prog(t, A.slowly + .4, 1.6), lg = prog(t, A.became - .2, .3);
    croc(lerp(980, 780, eio(f)), WY + 20, 1.0, { flip: true, swim: t * 2, mood: lg > .5 ? 'bliss' : 'happy', mouth: lg > 0 ? .25 + .2 * Math.abs(Math.sin(t * 8)) : talk(t), head: -.06 });
    monkey(450, BR - 16, .9, { sit: 1, mood: lg > .5 ? 'laugh' : 'talk', bob: Math.abs(Math.sin(t * 9)) * 6 * lg, ra: 1.1 + .3 * Math.sin(t * 5) * lg, la: .4 });
    waterFront(t); reeds(820, 1200, 1810, t, 1.2, 4); vig();
  }],
  // Every day, the monkey picked sweet jamun berries and fed them to the crocodile.
  [at('Every', 1), t => {
    anchors();
    camPath(t, [[A.every1, 480, 1080, 2.0], [A.fed + .3, 600, 1300, 1.15, 1.2]]);
    world(t, { picked: Math.floor(prog(t, A.picked - .2, 1.6) * 10) });
    const reach = prog(t, A.picked - .3, .35) * (1 - prog(t, A.fed - .4, .3));
    const open = prog(t, A.fed - .4, .3);
    croc(780, WY + 20, 1.0, { flip: true, swim: t * 2, mood: 'happy', mouth: open * .9 * (1 - prog(t, A.fed + 1.3, .3)), head: -.12 * open });
    monkey(450, BR - 16, .9, { sit: 1, mood: 'smile', ra: lerp(lerp(.5, 2.6, reach), 1.3, open), la: .3, itemR: reach > .5 || (open > 0 && t < A.fed + .2) ? () => berry(0, -6, 1) : null });
    for (let i = 0; i < 6; i++) { const k = prog(t, A.fed - .1 + i * .16, .5); if (k > 0 && k < 1) berry(lerp(500, 600, k) + (i % 3) * 14, lerp(BR - 50, 1470, k * k), 1.1); }
    waterFront(t); vig();
  }],
  // One day, the crocodile took some berries home to his wife and said,
  [at('One'), t => {
    anchors();
    const sw = eio(prog(t, A.took - .3, 2.8)), cx = lerp(780, HOME - 180, sw);
    const z = lerp(1.05, .82, eio(prog(t, A.wife1 - .7, 1.2)));
    cam(cx + 200 * eio(prog(t, A.wife1 - .7, 1.2)), 1400, z);
    world(t);
    croc(cx, WY + 20, 1.0, { swim: t * 6, mood: 'happy', snout: () => { for (let i = 0; i < 5; i++) berry(-28 + i * 20, -8 - (i % 2) * 14); } });
    waterFront(t); wake(cx, 1, t, sw > 0 && sw < 1 ? .9 : .3);
    for (let i = 0; i < 6; i++) reeds(800 + i * 420, 980 + i * 420, 1880, t, 1.3, i * 9);
    vig();
  }],
  // "These are from my friend. Look how sweet they are. That monkey has become a really good friend. He brings me berries like this every day."
  [at('These', 1), t => {
    anchors();
    camPath(t, [[A.these1, 620, 1500, 1.1], [A.look + .2, 610, 1560, 1.9, .8], [A.that1 + .5, 270, 1250, 1.7, 1.0], [A.brings + .3, 600, 1490, 1.15, .9]]);
    const talking = t < A.look || t > A.brings - .2 ? 1 : .6;
    denTwo(t, { hmouth: talk(t, talking), hm: 'happy', wlook: -3, tinyMonkey: true });
    vig();
  }],
  // His wife tasted them. They were very sweet.
  [at('His', 1, 24), t => {
    anchors();
    camPath(t, [[A.his, 720, 1510, 2.0], [A.very + .4, 760, 1500, 2.4, 1.6]]);
    const eat = prog(t, A.tasted - .2, .5), sweet = prog(t, A.very - .3, .5);
    denTwo(t, { eaten: eat > .5 ? 3 : 0, wm: sweet > .5 ? 'bliss' : 'happy', wmouth: eat > 0 && eat < .6 ? .7 : (eat >= .6 && sweet < .5 ? .12 + .1 * Math.abs(Math.sin(t * 12)) : 0), whead: -.05 * sweet });
    if (eat > 0 && eat < .6) berry(lerp(640, 690, eat / .6), lerp(1590, 1520, eat / .6), 1.1);
    glow(740, 1480, 260, .25 * sweet);
    vig();
  }],
  // And she said, "If these berries are this sweet, and your friend eats them every day, imagine how sweet his heart must be.
  [at('And', 1, 27), t => {
    anchors();
    camPath(t, [[A.and3, 820, 1490, 1.6], [A.if1 + .3, 615, 1580, 1.8, .7]]);
    denTwo(t, { eaten: 3, wm: 'sly', wmouth: talk(t), wlook: -4 });
    vig();
    // her words become the picture: the monkey on his branch, eating them, and the heart beating in him
    const sh = prog(t, A.and3 + 2.1, .6);
    layer(sh, () => {
      camPath(t, [[A.and3 + 2.1, 440, 1110, 2.0], [A.heart1 + .2, 436, 1130, 2.9, 1.5]]);
      world(t, { eve: .3 });
      const im = prog(t, A.imagine - .2, .8);
      monkey(430, BR - 16, .9, { sit: 1, mood: im > .5 ? 'smile' : 'chew', ra: lerp(1.9, .6, im), la: .2, itemR: im < .5 ? () => berry(0, -6, 1) : null, chest: chestGlow(t, im) });
      waterFront(t);
      tint(`rgba(70,20,24,${.28 * im})`); vig(.75);
    });
  }],
  // I don't care how you do it. I want that monkey's heart."
  [at('I', 1, 33.5), t => {
    anchors();
    camPath(t, [[A.dont - .2, 470, 1500, 1.9], [A.want + .3, 770, 1480, 2.7, .7]]);
    const r = prog(t, A.want - .2, .8);
    denTwo(t, { eaten: 3, hm: 'worried', hhead: .08, hmouth: t < A.want ? 0 : 0, wm: 'angry', wmouth: t > A.heart2 - .2 ? .55 : talk(t), wlook: 0 });
    glow(760, 1460, 420, .35 * r, '200,40,40');
    tint(`rgba(90,10,16,${.3 * r})`); vig(.7);
  }],
  // The next day, the crocodile went to the monkey and said, "Brother, your sister-in-law misses you a lot.
  [at('The', 1, 36.8), t => {
    anchors();
    const sw = eio(prog(t, A.next - .2, 2.6)), cx = lerp(HOME - 200, 780, sw), set = eio(prog(t, A.went + .2, 1.4));
    cam(lerp(cx - 120, 600, set), lerp(1410, 1290, set), lerp(.95, 1.2, set));
    world(t);
    croc(cx, WY + 20, 1.0, { flip: true, swim: t * (sw < 1 ? 6 : 1), mood: 'sly', mouth: t > A.brother1 - .1 ? talk(t) : 0, head: -.08 * set });
    if (sw < 1) wake(cx, -1, t, .9);
    const wave = prog(t, A.went + .2, .4) * (1 - prog(t, A.brother1, .4));
    monkey(450, BR - 16, .9, { sit: 1, mood: 'smile', ra: lerp(.4, 2.7, wave) + .3 * Math.sin(t * 9) * wave, la: .3 });
    waterFront(t); vig();
  }],
  // "Last night I told her about our friendship, and she said, if he's such a good friend, bring him to meet me.
  [at('Last'), t => {
    anchors();
    camPath(t, [[A.last, 600, 1480, 1.15], [A.if2 + .2, 820, 1460, 1.55, 1.0], [A.bring + .2, 300, 1300, 1.5, .9]]);
    const she = t > A.friendship + .3;
    denTwo(t, { eaten: 3, plate: true, hmouth: she ? 0 : talk(t), wmouth: she ? talk(t) : 0, wm: she ? 'sly' : 'happy', wlook: -4, tinyMonkey: true });
    tint('rgba(60,40,20,.22)'); vig(.8);
  }],
  // So come with me today. She's throwing a party for you."
  [at('So', 1, 47), t => {
    anchors();
    camPath(t, [[A.so1, 600, 1290, 1.2], [A.party, 620, 1300, 1.3, 1.5]]);
    world(t);
    croc(780, WY + 20, 1.0, { flip: true, swim: t, mood: 'sly', mouth: talk(t), head: -.08 });
    monkey(450, BR - 16, .9, { sit: 1, mood: t > A.come + .4 ? 'laugh' : 'smile', ra: .6, la: .3, bob: Math.abs(Math.sin(t * 8)) * 4 });
    waterFront(t); vig();
    layer(prog(t, A.party - .35, .4), () => {
      camPath(t, [[A.party - .4, 640, 1300, .95], [A.party + 1.2, 660, 1340, 1.05, 1.4]]);
      denIn(t, { party: true, lx: 660, ly: 760 });
      croc(860, FL - 58, .8, { wife: true, flip: true, mood: 'happy', mouth: .1 });
      leafPlate(560, FL + 30, 1.2, 8);
      vig();
    });
  }],
  // The poor monkey trusted him, jumped straight onto the crocodile's back and said, "Let's go. Today we eat from her own hands."
  [at('The', 1, 49.5), t => {
    anchors();
    const j = eio(prog(t, A.jumped - .1, .8)), go = eio(prog(t, A.lets1 - .1, 2.4)), CX = 700 + go * 700;
    const follow = eio(prog(t, A.jumped - .2, 1.1));
    if (follow <= 0) camPath(t, [[0, 450, 1100, 2.1]]);
    else cam(lerp(450, CX + 60, follow), lerp(1100, 1440, follow), lerp(2.1, 1.45, follow));
    world(t);
    croc(CX, WY + 20, 1.0, { swim: t * (go > 0 && go < 1 ? 5 : 1), mood: 'sly' });
    const mx = lerp(450, CX + 20, j), my = lerp(BR - 16, WY - 66, j) - Math.sin(j * Math.PI) * 180;
    const trust = t < A.jumped ? prog(t, A.trusted1 - .2, .4) : 0;
    monkey(mx, my, .9, { sit: j >= 1 || j <= 0 ? 1 : 0, mood: t < A.jumped ? 'smile' : 'laugh', tilt: trust * .08 * Math.sin(t * 6), ra: t > A.lets1 - .1 ? 2.7 : j > 0 && j < 1 ? 2.5 : .5, la: j > 0 && j < 1 ? 2.5 : .3 });
    if (go > 0 && go < 1) wake(CX, 1, t, .9);
    waterFront(t); vig();
    // what he pictures: being fed from her own hands
    layer(prog(t, A.today - .1, .5) * .92, () => {
      camPath(t, [[A.today, 760, 1420, 1.4], [A.hands + .6, 760, 1440, 1.6, 1.8]]);
      denIn(t, { party: true, lx: 660, ly: 760 });
      const feed = .5 + .5 * Math.sin(t * 3);
      croc(980, FL - 58, .8, { wife: true, flip: true, mood: 'bliss', mouth: .05, snout: () => berry(-10, 34 + feed * 6, 1.2) });
      monkey(560, FL - 4, .85, { sit: 1, mood: 'laugh', ra: 1.6, la: .3 });
      glow(700, 1450, 520, .22); tint('rgba(80,55,20,.18)'); vig(.8);
    });
  }],
  // In the middle of the water, the crocodile told the truth.
  [at('In', 1, 56), t => {
    anchors();
    camPath(t, [[A.middle, 1400, 1180, .5], [A.truth + .4, 1680, 1440, 1.4, 2.2]]);
    world(t);
    croc(1600, WY + 20, 1.0, { swim: t * (t < A.truth - .4 ? 3 : .6), mood: 'sly', mouth: t > A.truth - .4 ? talk(t) : 0 });
    monkey(1620, WY - 66, .9, { sit: 1, mood: 'smile', ra: .5, la: .3 });
    waterFront(t); vig();
  }],
  // "Brother, the thing is, your sister-in-law wants to eat your heart. That's why I'm taking you to her."
  [at('Brother', 2), t => {
    anchors();
    camPath(t, [[A.brother2, 1700, 1440, 1.5], [A.thats1 + .2, 1640, 1375, 2.4, .7]]);
    world(t);
    const shock = prog(t, A.eat2 - .2, .4);
    croc(1600, WY + 20, 1.0, { swim: t * .6, mood: 'sly', mouth: t < A.thats1 + .5 || t > A.taking - .1 ? talk(t) : 0, look: -4 });
    monkey(1620 + Math.sin(t * 40) * 2 * shock, WY - 66, .9, { sit: 1, mood: shock > .5 ? 'scared' : 'smile', la: lerp(.3, .1, shock), ra: lerp(.5, .1, shock), tilt: -shock * .08, chest: chestGlow(t, shock * .5) });
    waterFront(t); vig();
    // the wife, waiting in the den
    layer(prog(t, A.eat2 - .3, .3) * (1 - prog(t, A.thats1, .35)), () => {
      camPath(t, [[A.eat2 - .3, 760, 1500, 2.2], [A.thats1, 770, 1490, 2.6, .8]]);
      denTwo(t, { plate: false, wm: 'angry', wmouth: .55 + .1 * Math.sin(t * 6) });
      glow(760, 1460, 420, .35, '200,40,40'); tint('rgba(90,10,16,.3)'); vig(.75);
    });
  }],
  // The monkey was scared, but he didn't panic.
  [at('The', 1, 64.3), t => {
    anchors();
    camPath(t, [[A.scared - .3, 1630, 1380, 2.4], [A.panic + .6, 1625, 1370, 2.9, 2.2]]);
    world(t, { eve: .3 });
    croc(1600, WY + 20, 1.0, { swim: t * .6, mood: 'sly' });
    const calm = prog(t, A.panic - .5, .6);
    monkey(1620 + Math.sin(t * 40) * 3 * (1 - calm), WY - 66, .9, { sit: 1, mood: calm > .5 ? 'calm' : 'scared', la: .3, ra: .3, breath: calm * Math.sin(t * 2.4) });
    waterFront(t);
    tint(`rgba(20,30,60,${.25 * (1 - calm)})`); vig(.7);
  }],
  // He laughed and said, "That's all? Why didn't you say so earlier? I left my heart back on the tree. For a fearless friend like you, it's yours. Let's go back and get it."
  [at('He', 1, 66.5), t => {
    anchors();
    camPath(t, [[A.laughed - .2, 1700, 1440, 1.5], [A.tree2 + .2, 430, 1120, .9, 1.6], [A.fearless + .2, 1700, 1440, 1.5, 1.2]]);
    world(t);
    const point = prog(t, A.left - .2, .4) * (1 - prog(t, A.fearless - .3, .3)) + prog(t, A.lets2 - .1, .3);
    const pat = prog(t, A.fearless - .1, .3) * (1 - prog(t, A.lets2 - .2, .3));
    croc(1600, WY + 20, 1.0, { swim: t * .6, mood: pat > .3 ? 'bliss' : t > A.left ? 'happy' : 'sly', head: -pat * .06 });
    const shrug = prog(t, A.thats2 - .1, .3) * (1 - prog(t, A.left - .3, .3));
    monkey(1620, WY - 66, .9, { sit: 1, mood: t < A.thats2 || t > A.yours - .2 ? 'laugh' : 'talk', bob: Math.abs(Math.sin(t * 9)) * 6 * (1 - prog(t, A.thats2, .3)), la: lerp(lerp(.3, 1.4, shrug), 2.2, Math.min(1, point)), ra: lerp(lerp(.3, 1.4, shrug), 1.4 + .25 * Math.sin(t * 12), pat) });
    // something warm left behind in the far tree's branches
    glow(380, 860, 220, .3 * prog(t, A.heart4 - .2, .6) * (1 - prog(t, A.fearless, .6)), '255,150,110');
    waterFront(t); vig();
  }],
  // The crocodile fell for it and turned around.
  [at('The', 1, 74.9), t => {
    anchors();
    const turn = eio(prog(t, A.turned1 - .4, .8)), back = eio(prog(t, A.turned1 + .2, 1.8));
    camPath(t, [[A.fell - .2, 1620, 1440, 1.15], [A.turned1 + 1.8, 1200, 1400, .85, 1.8]]);
    world(t);
    const cx = lerp(1600, 1100, back);
    ctx.save(); ctx.translate(cx, WY + 20); ctx.scale(Math.cos(turn * Math.PI), 1); croc(0, 0, 1.0, { swim: t * 4, mood: 'happy' }); monkey(20, -86, .9, { sit: 1, mood: 'smile', ra: .5 }); ctx.restore();
    ripples(cx, t, turn * (1 - back * .6)); if (back > 0) wake(cx, -1, t, .8);
    waterFront(t); vig();
  }],
  // And the moment they reached the riverbank, the monkey leapt onto the tree and said, "Get lost, you cheat. I called you my friend. I trusted you. And you turned out to be this big a traitor."
  [at('And', 1, 77), t => {
    anchors();
    const ar = eio(prog(t, A.moment - .5, 1.5)), cx = lerp(1100, 800, ar), lp = eio(prog(t, A.leapt - .2, .8));
    const keys = [[A.moment - .2, 1000, 1420, .95], [A.leapt + .6, 480, 1160, 1.4, 1.0], [A.get + .2, 450, 1110, 2.1, .6], [A.traitor - .1, 640, 1380, 1.35, .8]];
    camPath(t, keys);
    world(t);
    const shamed = prog(t, A.traitor - .3, .6);
    croc(cx, WY + 20, 1.0, { flip: true, swim: t * (ar < 1 ? 4 : 1), mood: shamed > .5 ? 'shame' : t > A.leapt + .3 ? 'worried' : 'happy', head: .14 * shamed, look: -3 });
    const mx = lerp(cx - 20, 450, lp), my = lerp(WY - 66, BR - 16, lp) - Math.sin(lp * Math.PI) * 220;
    const chest = prog(t, A.called - .1, .3) * (1 - prog(t, A.trusted2 + .5, .3)), point = prog(t, A.get - .2, .2) * (1 - chest) + prog(t, A.traitor - .2, .3);
    monkey(mx, my, .9, { sit: lp >= 1 || lp <= 0 ? 1 : 0, mood: lp >= 1 ? (chest > .5 && t > A.trusted2 - .2 ? 'sad' : 'angry') : 'smile', ra: lp > 0 && lp < 1 ? 2.5 : lerp(lerp(.5, 1.1 + .15 * Math.sin(t * 14), Math.min(1, point)), -.4, chest), la: lp > 0 && lp < 1 ? 2.5 : .3 });
    waterFront(t); vig();
  }],
  // The crocodile swam away in shame.
  [at('The', 1, 86.5), t => {
    anchors();
    const sw = eio(prog(t, A.swam - .3, 2.2)), cx = lerp(800, 1700, sw);
    camPath(t, [[A.swam - .3, 700, 1330, 1.1], [A.shame + .6, 1000, 1260, .7, 1.8]]);
    world(t, { eve: .5 });
    monkey(450, BR - 16, .9, { sit: 1, mood: 'sad', la: .2, ra: .2 });
    croc(cx, WY + 40, 1.0, { swim: t * 2, mood: 'shame', head: .14 });
    wake(cx, 1, t, .7);
    waterFront(t); vig(.75);
  }],
  // These days, there's a trap at every step. If you don't learn to move carefully, sooner or later, someone will play you.
  [at('These', 2), t => {
    anchors();
    const P = 1600, w = prog(t, A.these2, A.sooner - A.these2 + .2);
    const slow = (x) => x + .06 * Math.sin(x * Math.PI * 10);
    const px = lerp(-80, 1560, slow(w));
    const look = prog(t, A.play - .5, .4);
    cam(px + 120 + look * 140, 1490, 1.35);
    // night sky, mountains, a strip of river behind the path
    { const g = ctx.createLinearGradient(0, 0, 0, 1450); g.addColorStop(0, NAVY1); g.addColorStop(1, NAVY2); ctx.fillStyle = g; ctx.fillRect(-1500, -1000, 5000, 4000); }
    starsW(-1000, 3000, 200, 1300, 220); moon(px + 380, 900, 36);
    for (const [mx, my, hw, c] of [[-200, 1050, 500, '#161d31'], [500, 980, 560, '#1d2640'], [1200, 1080, 480, '#1b2339'], [1900, 1000, 560, '#1d2640'], [2600, 1060, 500, '#1b2339']]) mountain(mx, my, hw, c, 1440);
    ctx.fillStyle = '#1c2638'; ctx.fillRect(-1500, 1440, 5000, 130); stroke('rgba(230,226,216,.14)', 3); for (let r = 0; r < 2; r++) { ctx.beginPath(); for (let x = -1500; x < 3500; x += 30) ctx.lineTo(x, 1470 + r * 50 + Math.sin(x * .015 + t * 1.6 + r) * 5); ctx.stroke(); }
    const eyes = prog(t, A.sooner - .2, .7);
    crocEyes(px + 520, 1478, .9, eyes, prog(t, A.play - .2, .4));
    ctx.fillStyle = 'rgba(28,38,56,.9)'; ctx.fillRect(px + 380, 1488, 300, 80);
    // the path, with traps half-hidden under leaves
    ctx.fillStyle = '#1b1a1c'; ctx.fillRect(-1500, 1560, 5000, 800); stroke('rgba(230,226,216,.3)', 3); line(-1500, 1560, 3500, 1560);
    stroke('rgba(230,226,216,.08)', 4); for (let i = 0; i < 40; i++) { const x = -1000 + i * 110; line(x, 1560, x - 260, 2200); }
    for (let i = 0; i < 7; i++) { const x = 140 + i * 230 + rnd(i) * 40; trap(x, P + 6, .8); leaves(x - 20, P + 4, .9, i * 7); }
    for (let i = 0; i < 24; i++) { const x = -600 + i * 130 + rnd(i + 2) * 50; stroke('rgba(230,226,216,.25)', 2); for (let k = 0; k < 4; k++) line(x, 1562, x + (k - 1.5) * 8, 1540 - rnd(i + k) * 16); }
    // the monkey tiptoes through with a lantern
    const step = Math.abs(Math.sin(slow(w) * 26));
    const s = 1.1, hx = px + (22 + Math.sin(1.25) * 62) * s, hy = P + (-95 - 30 + Math.cos(1.25) * 62) * s;
    // darkness outside the lantern's pool
    const lit = () => { const g = ctx.createRadialGradient(hx, hy + 120, 60, hx, hy + 120, 640); g.addColorStop(0, 'rgba(240,184,90,.16)'); g.addColorStop(.5, 'rgba(5,6,10,.15)'); g.addColorStop(1, 'rgba(5,6,10,.62)'); ctx.fillStyle = g; ctx.fillRect(px - 1400, 1100, 2800, 1300); };
    lit();
    monkey(px, P - step * 18, s, { mood: look > .5 ? 'scared' : 'smile', walk: slow(w) * 52, ra: 1.25, la: .6, look: -look * 8, tilt: -look * .1, flip: false, itemR: () => lantern(0, 70, .55, t, 0, 0) });
    lantern(hx, hy + 38, .6, t, 0, 1);
    vig(.75);
  }],
  // Follow our page for more reels on life lessons.
  [at('Follow'), t => {
    anchors();
    camPath(t, [[A.follow, 450, 1110, 2.0], [END() - .2, 760, 1060, .7, END() - A.follow - .6]]);
    world(t, { eve: .2 });
    monkey(430, BR - 16, .9, { sit: 1, mood: 'laugh', ra: 2.6 + .35 * Math.sin(t * 9), la: .3 });
    reeds(560, 1300, 1760, t, 1.3, 3);
    waterFront(t); vig();
  }],
]);
