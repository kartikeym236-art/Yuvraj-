// Nihilism — the man who built the perfect life (flat-vector reference look)
let A;
function anchors() { if (A) return; A = {
  thirty: at('thirty'), building: at('building'), perfect: at('perfect'), he1: at('He', 1), studied: at('studied'), job1: at('job', 1), married: at('married'), woman: at('woman'), loved: at('loved'), bought: at('bought'), house1: at('house', 1), raised: at('raised'), children: at('children'), proud: at('proud'),
  every1: at('Every', 1), morning: at('morning'), woke: at('woke'), purpose1: at('purpose', 1), every2: at('Every', 2), night: at('night'), sleep: at('sleep'), efforts: at('efforts'), something: at('something'),
  then1: at('Then'), evening: at('evening'), alone: at('alone'), balcony: at('balcony'), strange: at('strange'), what: at('What'), actually: at('actually'), for1: at('for', 1, 22),
  he2: at('He', 1, 23), job2: at('job', 2), someone: at('someone'), position: at('position'),
  he3: at('He', 1, 26), house2: at('house', 2), another: at('another'), family: at('family'),
  he4: at('He', 1, 29), achievements: at('achievements'), eventually: at('Eventually'), nobody: at('nobody'), remember: at('remember'),
  even: at('Even'), name: at('name'), disappear: at('disappear'), world: at('world'),
  for2: at('For', 1, 35), answer: at('answer'), he5: at('He', 1, 37.8), universe: at('universe', 1), owe: at('owe'), guarantee: at('guarantee'), struggles: at('struggles'), victories: at('victories'), existence: at('existence', 1), meaning1: at('meaning', 1),
  and2: at('And', 1, 45.5), terrified: at('terrified'), because: at('Because'), nothing: at('nothing'), point: at('point'), anything: at('anything'),
  this2: at('This', 1, 51.5), nihilism: at('Nihilism'), morality: at('morality'), purpose3: at('purpose', 3),
  remember2: at('Remember', 1, 60), give: at('give'), search: at('search'), if1: at('If', 1, 64) }; }

// ---------- cast ----------
const MAN = { top: 'jacket', col: '#4a5a6e', col2: '#3a4858', tie: '#8a3a3a', pants: '#2e3240', hair: 'short' };
const YOUNG = { top: 'hoodie', col: '#5d677c', hair: 'short' };
const WIFE = { top: 'dress', col: '#8a4a5a', hair: 'long', hairCol: '#4a2e22', skin: '#d2a486', skinHi: '#e0b496', pants: '#2e2a30' };
const BOYK = { s: .6, hs: 1.2, top: 'hoodie', col: '#4a6a4a', hair: 'short', hairCol: '#3a2a20' };
const GIRLK = { s: .56, hs: 1.2, top: 'dress', col: '#c9a24a', hair: 'bun', hairCol: '#4a2e22', skin: '#d2a486', skinHi: '#e0b496' };
const k = (o, extra) => Object.assign({}, o, extra);
const KEYS = () => { stroke('#e0c070', 3); ctx.beginPath(); ctx.arc(0, 16, 10, 0, 7); ctx.stroke(); line(0, 26, 0, 50); line(0, 44, 8, 44); };
const PEN = () => { ctx.save(); ctx.rotate(-.6); rr(-3, -10, 6, 44, 2); fillOut('#2a2c34', 1.5); ctx.restore(); };
const MUG = () => { rr(-14, -30, 28, 32, 5); fillOut('#d8d2c2', 2.5); stroke(OUT, 3); ctx.beginPath(); ctx.arc(16, -14, 8, -1.4, 1.4); ctx.stroke(); };

// ---------- sets ----------
function duskSky(p) { // p: 0 dusk .. 1 night
  const g = ctx.createLinearGradient(0, -400, 0, GY); g.addColorStop(0, p < .5 ? '#2a2a4a' : '#0e1220'); g.addColorStop(1, p < .5 ? '#c98a68' : '#2a3048'); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8000, 8000);
  if (p >= .5) { for (let i = 0; i < 120; i++) { ctx.globalAlpha = .4 + .6 * Math.abs(Math.sin(T * (.5 + rnd(i)) + i)); ctx.fillStyle = '#dfe4f2'; circle(-600 + rnd(i) * 2400, -400 + rnd(i + 40) * 1500, 1.2 + rnd(i + 7) * 2.2); ctx.fill(); } ctx.globalAlpha = 1; }
}
function skyline(y, t, lit = 1, col = '#12151e') { for (let i = 0; i < 22; i++) { const bx = -700 + i * 120, bh = 260 + rnd(i + 30) * 520, bw = 100 + rnd(i + 3) * 30; ctx.fillStyle = col; ctx.fillRect(bx, y - bh, bw, bh); stroke('rgba(230,226,216,.12)', 2); ctx.strokeRect(bx, y - bh, bw, bh); for (let r = 0; r < bh / 50 - 1; r++) for (let c = 0; c < 3; c++) if (rnd(i * 31 + r * 7 + c) > .55) { ctx.fillStyle = `rgba(230,170,90,${.85 * lit})`; ctx.fillRect(bx + 14 + c * 28, y - bh + 24 + r * 50, 12, 18); } } }
function balcony(t, p = 0, o = {}) {
  duskSky(p); if (p < .5) softGlow(300, GY - 300, 900, .4, '255,170,110');
  skyline(GY - 100, t, p);
  ctx.fillStyle = '#2a2622'; ctx.fillRect(-3000, GY - 20, 8000, 3000); stroke('rgba(230,226,216,.35)', 3); line(-3000, GY - 20, 5000, GY - 20);
  // railing (foreground-ish behind the man)
  stroke(OUT, 8); line(-800, GY - 300, 1900, GY - 300); stroke('#3a3430', 4); line(-800, GY - 300, 1900, GY - 300);
  for (let x = -760; x < 1900; x += 70) { stroke(OUT, 6); line(x, GY - 300, x, GY - 20); stroke('#3a3430', 3); line(x, GY - 300, x, GY - 20); }
  rr(760, GY - 220, 160, 200, 30); fillOut('#5a3e2e', 3); for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(840, GY - 220); ctx.rotate(-.9 + i * .45); ctx.beginPath(); ctx.ellipse(0, -80, 24, 80, 0, 0, 7); fillOut('#3e5a3e', 2.5); ctx.restore(); }
  rr(620, GY - 200, 110, 14, 4); fillOut('#3b302a', 2.5); stroke(OUT, 6); line(675, GY - 186, 675, GY - 20); rr(652, GY - 236, 28, 34, 5); fillOut('#d8d2c2', 2.5);
  if (o.lamp !== false) { hangLamp(420, 560, t, p > .5 ? .8 : .3, 900); }
}
function studyRoom(t) { wallBG(); roundWindow(820, 640, 180, t); floorBG(); desk(560, GY, { lamp: 1, books: 1 }); chair(430, GY); }
function office(t, o = {}) {
  wallBG('#1a1d24', '#262a34');
  for (let i = 0; i < 4; i++) { rr(-200 + i * 330, 300, 300, 520, 6); fillOut('#1c2130', 3); ctx.save(); rr(-200 + i * 330, 300, 300, 520, 6); ctx.clip(); skyline(820, t, .8, '#151a26'); ctx.restore(); }
  floorBG('#22242a');
  if (o.clock) clock(880, 200, t, o.clock);
  desk(600, GY, { monitor: o.monitor ?? 1 });
  chair(460, GY);
}
function clock(x, y, t, a = 1) { ctx.save(); ctx.globalAlpha *= a; circle(x, y, 80); fillOut('#d8d4ca', 4); circle(x, y, 70); stroke('#2a2a2e', 2); ctx.stroke(); for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; stroke('#2a2a2e', 3); line(x + Math.sin(an) * 58, y - Math.cos(an) * 58, x + Math.sin(an) * 66, y - Math.cos(an) * 66); } const sa = Math.floor(t) * Math.PI / 30; stroke('#2a2a2e', 6); line(x, y, x + Math.sin(t * .05) * 34, y - Math.cos(t * .05) * 34); stroke('#2a2a2e', 4); line(x, y, x + Math.sin(t * .6) * 52, y - Math.cos(t * .6) * 52); stroke('#c4473a', 2); line(x, y, x + Math.sin(sa) * 60, y - Math.cos(sa) * 60); ctx.restore(); }
function houseExt(t, lit = 1, tint2 = '230,170,90') {
  duskSky(.7); softGlow(540, GY - 200, 800, .2, '120,130,180');
  ctx.fillStyle = '#1e2230'; ctx.fillRect(-3000, GY - 20, 8000, 3000); stroke('rgba(230,226,216,.3)', 3); line(-3000, GY - 20, 5000, GY - 20);
  ctx.beginPath(); ctx.moveTo(120, GY - 640); ctx.lineTo(540, GY - 960); ctx.lineTo(960, GY - 640); ctx.closePath(); fillOut('#5a2e2e', 3); texture(.12);
  rr(160, GY - 660, 760, 640, 4); fillOut('#8a7a66', 3); texture(.12);
  for (const [wx, wy] of [[230, GY - 560], [700, GY - 560], [230, GY - 300]]) { rr(wx, wy, 150, 150, 6); fillOut(`rgba(${tint2},${.2 + .75 * lit})`, 3); stroke(OUT, 3); line(wx + 75, wy, wx + 75, wy + 150); line(wx, wy + 75, wx + 150, wy + 75); if (lit > 0) softGlow(wx + 75, wy + 75, 200, .25 * lit, tint2); }
  rr(470, GY - 300, 140, 280, 8); fillOut('#4a3428', 3); circle(590, GY - 160, 6); fillOut('#c9a24a', 2);
  ctx.save(); ctx.translate(540, GY - 330); softGlow(0, 0, 100, .3 * lit); ctx.restore();
  for (const bx of [-140, 1160]) { stroke(OUT, 10); line(bx, GY - 20, bx, GY - 280); stroke('#3a2e24', 6); line(bx, GY - 20, bx, GY - 280); circle(bx, GY - 380, 140); fillOut('#2e4030', 3); circle(bx + 60, GY - 320, 90); fillOut('#34483a', 3); }
}
function archWedding(t) {
  wallBG('#1c1a22', '#2a2630'); floorBG('#2a2426');
  stroke(OUT, 14); ctx.beginPath(); ctx.arc(540, 1000, 330, Math.PI, 0); ctx.stroke(); stroke('#4a5a40', 8); ctx.stroke(); line(210, 1000, 210, GY); line(870, 1000, 870, GY);
  for (let i = 0; i < 18; i++) { const an = Math.PI + i * Math.PI / 17; circle(540 + Math.cos(an) * 330, 1000 + Math.sin(an) * 330, 20); fillOut(i % 2 ? '#e6a0a8' : '#f2eee4', 2); }
  softGlow(540, 1100, 500, .3);
  for (let i = 0; i < 30; i++) { const y = (rnd(i) * 1600 + t * 90) % 1700, x = rnd(i + 9) * 1080 + Math.sin(t + i) * 40; ctx.fillStyle = i % 2 ? '#e6a0a8' : '#f2eee4'; ctx.beginPath(); ctx.ellipse(x, y, 8, 5, t + i, 0, 7); ctx.fill(); }
}
function bedroomM(t, night) { wallBG(); roundWindow(820, 640, 180, t, { sun: night < .5, sky1: night < .5 ? '#6a7aa0' : undefined, sky2: night < .5 ? '#e8b878' : undefined }); floorBG(); bed(520, GY, { col: '#4a5a70' }); if (night < .5) { cone(820, 640, GY + 60, 120, 420, .2, '255,210,140'); floorPool(700, GY + 40, 360, .35); } else hangLamp(300, 560, t, .4, 900); }
function lying(t, x, y, o) { ctx.save(); ctx.translate(x, y - 46 * (o.s || 1)); ctx.rotate(-Math.PI / 2); toon(t, 0, 0, Object.assign({ noShadow: 1, eyes: 'closed', la: [.2, .1], ra: [-.3, -.2] }, o)); ctx.restore(); }
function trophy(x, y, s, a = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(-40, -120); ctx.lineTo(40, -120); ctx.quadraticCurveTo(40, -50, 0, -40); ctx.quadraticCurveTo(-40, -50, -40, -120); ctx.closePath(); fillOut('#d4a84a', 3); stroke(OUT, 3); ctx.beginPath(); ctx.arc(-44, -96, 16, Math.PI * .5, Math.PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(44, -96, 16, -Math.PI * .5, Math.PI * .5); ctx.stroke(); rr(-8, -42, 16, 24, 2); fillOut('#b8862e', 2); rr(-34, -20, 68, 20, 4); fillOut('#5a3e2e', 2.5); ctx.restore(); }
function frame(x, y, w, h, a = 1, inner) { ctx.save(); ctx.globalAlpha *= a; rr(x - w / 2, y - h / 2, w, h, 4); fillOut('#5a3e2e', 3); rr(x - w / 2 + 12, y - h / 2 + 12, w - 24, h - 24, 2); fillOut('#e6e0d0', 2); if (inner) inner(); ctx.restore(); }
function gravestone(x, y, t, erode) {
  ctx.beginPath(); ctx.moveTo(x - 110, y); ctx.lineTo(x - 110, y - 260); ctx.arc(x, y - 260, 110, Math.PI, 0); ctx.lineTo(x + 110, y); ctx.closePath(); fillOut('#6a6a70', 3); texture(.2);
  ctx.save(); ctx.globalAlpha = 1 - erode; stroke('#3a3a40', 8); line(x - 60, y - 300, x + 60, y - 300); stroke('#3a3a40', 5); line(x - 40, y - 250, x + 40, y - 250); line(x - 50, y - 210, x + 50, y - 210); ctx.restore();
  stroke('rgba(40,40,44,.6)', 3); if (erode > .2) { ctx.beginPath(); ctx.moveTo(x + 40, y - 360); ctx.lineTo(x + 10, y - 300); ctx.lineTo(x + 30, y - 240); ctx.stroke(); }
}
function field(t) { duskSky(.35); softGlow(700, GY - 200, 800, .35, '255,170,110'); ctx.fillStyle = '#26302a'; ctx.beginPath(); ctx.moveTo(-3000, GY); ctx.quadraticCurveTo(540, GY - 120, 4000, GY); ctx.lineTo(4000, 4000); ctx.lineTo(-3000, 4000); ctx.closePath(); ctx.fill(); stroke('rgba(230,226,216,.3)', 3); ctx.stroke(); }
function grass(x0, x1, y, t, h = 40, col = '#3e5a3e') { stroke(col, 4); for (let x = x0; x < x1; x += 14) { const hh = h * (.6 + rnd(x) * .8); line(x, y, x + Math.sin(t * 2 + x) * 8, y - hh); } }
function leaves(t, n = 16) { for (let i = 0; i < n; i++) { const x = ((rnd(i) * 1500 + t * 160) % 1700) - 300, y = 700 + rnd(i + 4) * 900 + Math.sin(t * 2 + i) * 40; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, 7); fillOut(i % 2 ? '#a8603a' : '#c9923a', 2); ctx.restore(); } }
function voidSpace(t, a = 1) { ctx.fillStyle = '#07080e'; ctx.fillRect(-4000, -4000, 9000, 9000); softGlow(300, 700, 900, .2 * a, '110,70,150'); softGlow(820, 1500, 900, .16 * a, '40,100,140'); for (let i = 0; i < 300; i++) { ctx.globalAlpha = (.35 + .65 * Math.abs(Math.sin(t * (.4 + rnd(i)) + i))) * a; ctx.fillStyle = i % 9 ? '#dfe4f2' : '#f3d9a8'; circle(-1500 + rnd(i) * 4000, -1500 + rnd(i + 91) * 5000, 1.2 + rnd(i + 7) * 2.6); ctx.fill(); } ctx.globalAlpha = 1; }
function planet(x, y, r) { const g = ctx.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); g.addColorStop(0, '#6a8aa8'); g.addColorStop(1, '#2a3a50'); circle(x, y, r); fillOut(g, 3); ctx.save(); circle(x, y, r); ctx.clip(); ctx.fillStyle = '#3e5a3e'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(x - r + rnd(i) * 2 * r, y - r + rnd(i + 3) * 2 * r, r * .35, r * .2, rnd(i) * 3, 0, 7); ctx.fill(); } ctx.restore(); }

SEQ([
  // A man spent thirty years building the perfect life.
  [0, t => {
    anchors();
    camPath(t, [[0, 520, 1380, 1.35], [A.perfect + .4, 540, 1300, .95, 2.4]]);
    const day = (t * .6) % 1, p = Math.abs(Math.sin(t * .9));
    const g = ctx.createLinearGradient(0, -400, 0, GY); g.addColorStop(0, `rgb(${lerp(20, 60, p) | 0},${lerp(24, 80, p) | 0},${lerp(50, 120, p) | 0})`); g.addColorStop(1, `rgb(${lerp(80, 220, p) | 0},${lerp(60, 160, p) | 0},${lerp(70, 110, p) | 0})`); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8000, 8000);
    const sa = t * 1.8; softGlow(540 + Math.cos(sa) * 700, 900 - Math.sin(sa) * 500, 300, .4 * p, '255,210,140'); ctx.fillStyle = '#ffe2a8'; circle(540 + Math.cos(sa) * 700, 900 - Math.sin(sa) * 500, 50); ctx.fill();
    ctx.fillStyle = '#2a2420'; ctx.fillRect(-3000, GY - 20, 8000, 3000); stroke('rgba(230,226,216,.3)', 3); line(-3000, GY - 20, 5000, GY - 20);
    const rows = Math.min(9, Math.floor(prog(t, 0, A.perfect) * 9) + 1);
    for (let r = 0; r < rows; r++) for (let i = 0; i < 6; i++) { rr(380 + i * 90 + (r % 2) * 45, GY - 80 - r * 54, 86, 52, 5); fillOut('#8a6a56', 2.5); }
    if (t > A.perfect - .3) { ctx.save(); ctx.globalAlpha = prog(t, A.perfect - .3, .5); ctx.beginPath(); ctx.moveTo(360, GY - 560); ctx.lineTo(650, GY - 780); ctx.lineTo(960, GY - 560); ctx.closePath(); fillOut('#5a2e2e', 3); ctx.restore(); }
    const lay = Math.sin(t * 5);
    toon(t, 250, GY + 20, k(YOUNG, { s: 1.0, ra: [1.4 + lay * .3, 1.6 + lay * .3], la: [1.1, 1.5], lean: .1 + lay * .05, mood: 'smile' }));
    vignette(); grain();
  }],
  // He studied hard, got a respectable job,
  [at('He', 1), t => {
    anchors();
    camPath(t, [[A.he1, 480, 1250, 1.35], [A.job1 + .8, 560, 1240, 1.25, 1.4]]);
    studyRoom(t);
    const wr = Math.sin(t * 14) * .08;
    toon(t, 440, GY - 30, k(YOUNG, { sit: 1, ra: [1.35 + wr, 1.75], la: [1.2, 1.6], itemR: PEN, mood: 'smile', look: [2, 4] }));
    book(620, GY - 262, 0, '#8a6a40');
    layer(prog(t, A.job1 - .4, .5), () => { camK(560, 1240, 1.25); office(t); toon(t, 440, GY - 30, k(MAN, { sit: 1, ra: [1.4 + Math.sin(t * 20) * .05, 1.7], la: [1.3, 1.7], mood: 'smile', look: [3, 2] })); rr(740, GY - 300, 24, 46, 4); fillOut('#d8d2c2', 2); vignette(); grain(); });
    vignette(); grain();
  }],
  // married the woman he loved,
  [at('married'), t => {
    anchors();
    camPath(t, [[A.married, 540, 1250, 1.05], [A.loved + .5, 540, 1170, 1.45, 1.6]]);
    archWedding(t);
    toon(t, 420, GY + 20, k(MAN, { col: '#2a2c34', col2: '#1e2026', tie: '#2a2c34', ra: [1.0, 1.2], mood: 'smile' }));
    toon(t, 660, GY + 20, k(WIFE, { flip: true, col: '#eee8dc', col2: '#d8d0c2', ra: [1.0, 1.2], mood: 'smile', eyes: t > A.loved ? 'closed' : undefined }));
    vignette(); grain();
  }],
  // bought a beautiful house,
  [at('bought'), t => {
    anchors();
    camPath(t, [[A.bought, 540, 1200, .8], [A.house1 + .6, 540, 1280, .95, 1.2]]);
    houseExt(t, prog(t, A.house1 - .2, .5));
    toon(t, 380, GY + 120, k(MAN, { ra: [2.0, 2.4], itemR: KEYS, mood: 'smile' }));
    toon(t, 600, GY + 120, k(WIFE, { flip: true, la: [.3, .2], mood: 'smile' }));
    vignette(); grain();
  }],
  // and raised children he was proud of.
  [at('raised') - .3, t => {
    anchors();
    camPath(t, [[A.raised - .3, 520, 1250, 1.05], [A.proud + .4, 520, 1200, 1.3, 1.4]]);
    houseExt(t, 1);
    toon(t, 500, GY + 80, k(MAN, { la: [-.8, -1.0], ra: [.9, 1.1], mood: 'smile', eyes: t > A.proud - .2 ? 'closed' : undefined }));
    toon(t, 330, GY + 90, k(BOYK, { la: [.2, .1], ra: [1.3, 2.0], mood: 'smile', look: [0, -5] }));
    toon(t, 720, GY + 90, k(GIRLK, { flip: true, ra: [1.5, 2.5], itemR: () => trophy(0, 0, .45), mood: 'smile' }));
    softGlow(520, 1050, 420, .18);
    vignette(); grain();
  }],
  // Every morning, he woke up with a purpose. Every night, he went to sleep believing all his efforts meant something.
  [at('Every', 1), t => {
    anchors();
    const n = prog(t, A.every2 - .3, .6);
    camPath(t, [[A.every1, 560, 1250, 1.05], [A.purpose1 + .3, 620, 1220, 1.25, 1.4], [A.night + .2, 420, 1300, 1.25, 1.0], [A.something + .6, 360, 1300, 1.6, 2.6]]);
    bedroomM(t, n);
    if (n < 1) { const st = prog(t, A.woke - .2, .6); ctx.save(); ctx.globalAlpha = 1 - n; toon(t, 760, GY + 60, k(MAN, { top: 'shirt', tie: null, col: '#8a9ab0', col2: '#7a8aa0', ra: [lerp(.2, 2.9, st), lerp(.1, 3.0, st)], la: [lerp(-.1, 2.8, st), lerp(0, 3.0, st)], mood: 'smile', eyes: st > .3 && st < .9 ? 'closed' : undefined })); ctx.restore(); }
    if (n > 0) { ctx.save(); ctx.globalAlpha = n; lying(t, 620, GY - 160, k(MAN, { top: 'shirt', tie: null, col: '#8a9ab0', s: .82, mood: 'smile' })); rr(300, GY - 210, 480, 70, 20); fillOut('#6a7a94', 3); texture(.14); ctx.restore(); wash(`rgba(10,14,30,${.25 * n})`); }
    vignette(); grain();
  }],
  // Then, one evening, he sat alone on his balcony and asked himself a strange question. "What is all of this actually for?"
  [at('Then'), t => {
    anchors();
    camPath(t, [[A.then1, 540, 1150, .85], [A.balcony + .4, 480, 1260, 1.15, 2.4], [A.what, 470, 1170, 1.9, 1.6], [A.for1 + .4, 470, 1150, 2.2, 1.0]]);
    balcony(t, prog(t, A.then1, 3));
    chair(360, GY - 20);
    toon(t, 360, GY - 60, k(MAN, { sit: 1, top: 'shirt', tie: null, col: '#8a9ab0', col2: '#7a8aa0', ra: [1.0, 1.5], itemR: MUG, la: [.9, 1.5], mood: t > A.what - .3 ? 'worry' : 'calm', look: [2, -5] }));
    vignette(); grain();
  }],
  // He thought about his job. One day, someone else would take his position.
  [at('He', 1, 23), t => {
    anchors();
    camPath(t, [[A.he2, 560, 1250, 1.1], [A.position + .3, 500, 1260, 1.2, 1.6]]);
    office(t);
    const fade = prog(t, A.someone - .4, 1.0);
    toon(t, 440, GY - 30, k(MAN, { sit: 1, ra: [1.4, 1.7], la: [1.3, 1.7], a: 1 - fade }));
    if (fade > 0) { toon(t, 140, GY + 40, k(MAN, { a: .4 * fade, mood: 'sad', flip: false })); const w = prog(t, A.someone, 1.2); toon(t, lerp(1100, 440, w), w < 1 ? GY + 40 : GY - 30, k({ top: 'jacket', col: '#6a5a3e', tie: '#3e5a6a', hair: 'curly', hairCol: '#2b2420', skin: '#b4866a' }, { flip: w < 1, walk: w < 1 ? t * 8 : null, sit: w >= 1 ? 1 : 0, ra: w >= 1 ? [1.4, 1.7] : undefined, la: w >= 1 ? [1.3, 1.7] : undefined, mood: 'smile' })); }
    vignette(); grain();
  }],
  // He thought about his house. One day, another family would live in it.
  [at('He', 1, 26), t => {
    anchors();
    camPath(t, [[A.he3, 540, 1250, .85], [A.family + .6, 560, 1320, 1.0, 1.6]]);
    const nf = prog(t, A.another - .3, 1.0);
    houseExt(t, 1, nf > .5 ? '190,210,240' : '230,170,90');
    toon(t, 60, GY + 120, k(MAN, { a: 1 - .6 * nf, mood: nf > .3 ? 'sad' : 'calm' }));
    if (nf > 0) { ctx.save(); ctx.globalAlpha = nf; const w = prog(t, A.another, 1.4);
      toon(t, lerp(1250, 620, w), GY + 110, k({ top: 'jacket', col: '#6a4a3a', tie: '#2a3a4a', hair: 'short', hairCol: '#1d1d21', skin: '#a87a5e', skin2: '#8e6650', skinHi: '#b88a6e' }, { flip: true, walk: w < 1 ? t * 7 : null }));
      toon(t, lerp(1400, 780, w), GY + 110, k(WIFE, { col: '#3e5a6a', hairCol: '#1d1d21', skin: '#a87a5e', skin2: '#8e6650', skinHi: '#b88a6e', flip: true, walk: w < 1 ? t * 7 + 1 : null }));
      toon(t, lerp(1520, 900, w), GY + 120, k(BOYK, { flip: true, col: '#8a4a3a', skin: '#a87a5e', skin2: '#8e6650', skinHi: '#b88a6e', hairCol: '#1d1d21', walk: w < 1 ? t * 9 : null })); ctx.restore(); }
    vignette(); grain();
  }],
  // He thought about his achievements. Eventually, nobody would remember them.
  [at('He', 1, 29), t => {
    anchors();
    camPath(t, [[A.he4, 540, 1200, 1.0], [A.remember + .5, 540, 1150, 1.25, 2.4]]);
    const f = prog(t, A.eventually - .2, 1.6);
    wallBG(); floorBG();
    rr(60, 1180, 960, 24, 4); fillOut('#4a3a2e', 3); rr(60, 860, 960, 24, 4); fillOut('#4a3a2e', 3);
    trophy(200, 1180, 1.0, 1 - .5 * f); trophy(420, 1180, .8, 1 - .5 * f); trophy(880, 1180, 1.1, 1 - .5 * f);
    frame(650, 1080, 180, 150, 1 - .5 * f, () => { stroke('#8a8a8a', 4); line(600, 1060, 700, 1060); line(610, 1090, 690, 1090); });
    frame(300, 760, 220, 160, 1 - .5 * f, () => { stroke('#8a8a8a', 4); line(240, 740, 360, 740); line(250, 770, 350, 770); circle(300, 800, 14); fillOut('#c4473a', 2); });
    frame(760, 760, 180, 150, 1 - .5 * f);
    cone(540, 0, 1250, 120, 520, .2 * (1 - f)); floorPool(540, 1190, 500, .3 * (1 - f));
    stroke(`rgba(230,226,216,${.5 * f})`, 1.5); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(60, 884); ctx.quadraticCurveTo(100 + i * 12, 900 + i * 8, 60 + i * 20, 940 + i * 14); ctx.stroke(); }
    dust(0, 1080, 700, 1200, 40, t, .5 * f);
    wash(`rgba(20,22,30,${.45 * f})`);
    vignette(); grain();
  }],
  // Even his name would disappear from the world someday.
  [at('Even'), t => {
    anchors();
    camPath(t, [[A.even, 540, 1300, 1.2], [A.world + .6, 540, 1250, .9, 2.0]]);
    field(t);
    const er = prog(t, A.disappear - .2, 1.2), sink = prog(t, A.world - .3, 1.4);
    ctx.save(); ctx.globalAlpha = 1 - .7 * sink; gravestone(540, GY - 40 + 120 * sink, t, er); ctx.restore();
    grass(-600, 1700, GY - 30, t, 50); leaves(t);
    vignette(); grain();
  }],
  // For the first time, he couldn't find an answer.
  [at('For', 1, 35), t => {
    anchors();
    camPath(t, [[A.for2, 420, 1250, 1.3], [A.answer + .3, 400, 1230, 1.55, 1.6]]);
    balcony(t, 1);
    chair(360, GY - 20);
    const hd = prog(t, A.for2, .8);
    toon(t, 360, GY - 60, k(MAN, { sit: 1, top: 'shirt', tie: null, col: '#8a9ab0', col2: '#7a8aa0', lean: .3 * hd, ra: [lerp(1.0, 2.1, hd), lerp(1.5, 3.6, hd)], la: [lerp(.9, 2.0, hd), lerp(1.5, 3.5, hd)], mood: 'sad', eyes: hd > .5 ? 'closed' : undefined, tilt: .2 * hd }));
    vignette(.65); grain();
  }],
  // He realised that the universe didn't owe him a purpose. There was no guarantee that his struggles, victories, or existence had any ultimate meaning.
  [at('He', 1, 37.8), t => {
    anchors();
    const up = eio(prog(t, A.he5, 2.0)), out = prog(t, A.universe - .2, 2.4);
    const z = loglerp(1.2, .05, eio(out));
    camPath(t, [[A.he5, 400, lerp(1250, -400, up), 1.2]]);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    voidSpace(t, 1);
    ctx.save(); camK(540, 1400, z * 3); planet(540, 1400, 40); ctx.restore();
    ctx.save(); ctx.globalAlpha = 1 - out; camK(400, lerp(1250, -200, up), 1.2); balcony(t, 1, { lamp: false }); chair(360, GY - 20); toon(t, 360, GY - 60, k(MAN, { sit: 1, top: 'shirt', tie: null, col: '#8a9ab0', col2: '#7a8aa0', mood: 'sad', look: [3, -8], ra: [1.0, 1.5], la: [.9, 1.5] })); ctx.restore();
    if (out >= 1) { const sg = prog(t, A.struggles - .2, .5), vi = prog(t, A.victories - .2, .5), ex = prog(t, A.existence - .2, .5); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [x, y, a] of [[300, 1150, sg], [780, 1120, vi], [540, 1450, ex]]) { softGlow(x, y, 120, .4 * a * (1 - prog(t, A.meaning1, .8)), '255,220,160'); ctx.fillStyle = `rgba(255,236,200,${a * (1 - prog(t, A.meaning1, .8))})`; circle(x, y, 6); ctx.fill(); } ctx.restore(); }
    vignette(.6); grain();
  }],
  // And that thought terrified him.
  [at('And', 1, 45.5), t => {
    anchors();
    const [hx, hy] = headPos(400, GY - 60, 1, { sit: 1 });
    camPath(t, [[A.and2, hx + 40, hy + 80, 2.2], [A.terrified + .6, hx + 40, hy + 60, 2.8, 1.0]]);
    balcony(t, 1);
    chair(360, GY - 20);
    const sh = prog(t, A.terrified - .2, .3) * Math.sin(t * 50) * .03;
    toon(t, 400, GY - 60, k(MAN, { sit: 1, top: 'shirt', tie: null, col: '#8a9ab0', col2: '#7a8aa0', mood: 'shock', tilt: sh, la: [1.5, 2.6], ra: [1.6, 2.7], lean: -.1 }));
    wash(`rgba(40,70,120,${.25 * prog(t, A.terrified - .2, .6)})`);
    vignette(.7); grain();
  }],
  // Because if nothing had an inherent meaning, then what was the point of doing anything?
  [at('Because'), t => {
    anchors();
    camPath(t, [[A.because, 560, 1180, 1.05], [A.anything + .4, 480, 1240, 1.3, 2.4]]);
    office(t, { clock: 1, monitor: .4 });
    const drop = prog(t, A.point - .3, .6);
    for (let i = 0; i < 6; i++) { const f = prog(t, A.nothing + i * .25, .9); ctx.save(); ctx.translate(lerp(700, 560 + i * 80 - 200, f), lerp(GY - 262, GY - 10, eio(f))); ctx.rotate(f * (i % 2 ? 1.2 : -1)); rr(-40, -6, 80, 10, 2); fillOut('#e6e0d0', 2); ctx.restore(); }
    toon(t, 440, GY - 30, k(MAN, { sit: 1, lean: lerp(0, -.3, drop), ra: [lerp(1.4, .3, drop), lerp(1.7, .2, drop)], la: [lerp(1.3, .4, drop), lerp(1.7, .2, drop)], itemR: drop < .5 ? PEN : null, mood: 'sad', eyes: 'half' }));
    if (drop > .5) { ctx.save(); ctx.translate(560, lerp(GY - 240, GY - 10, prog(t, A.point, .5))); PEN(); ctx.restore(); }
    wash('rgba(60,64,80,.22)');
    vignette(.65); grain();
  }],
  // This idea is known as Nihilism — the philosophical view that life, morality, or existence may have no inherent meaning or purpose.
  [at('This', 1, 51.5), t => {
    anchors();
    camPath(t, [[A.this2, 540, 1300, .8], [A.purpose3 + .3, 540, 1350, 1.1, 7]]);
    voidSpace(t);
    planet(540, 1900, 300);
    toon(t, 540, 1604, k(MAN, { s: .9, top: 'shirt', tie: null, col: '#8a9ab0', col2: '#7a8aa0', mood: 'worry', look: [2, -6] }));
    softGlow(540, 1400, 300, .15, '190,210,255');
    vignette(.6); grain();
    titleCard('The idea of', 'NIHILISM', prog(t, A.nihilism - .3, .6) * (1 - prog(t, A.remember2 - .6, .5)), 470);
  }],
  // Remember: "The universe may not give you a meaning, but that doesn't mean you won't search for one."
  [at('Remember', 1, 60), t => {
    anchors();
    const w = prog(t, A.remember2, A.if1 - A.remember2);
    const x = lerp(200, 760, w);
    camPath(t, [[A.remember2, 300, 1300, 1.2], [A.if1, 700, 1300, 1.2, A.if1 - A.remember2]]);
    voidSpace(t, .8);
    ctx.fillStyle = '#14161e'; ctx.fillRect(-3000, GY, 8000, 3000); stroke('rgba(230,226,216,.2)', 3); line(-3000, GY, 5000, GY);
    floorPool(x + 80, GY + 20, 420, .45);
    toon(t, x, GY + 20, k(MAN, { top: 'shirt', tie: null, col: '#8a9ab0', col2: '#7a8aa0', walk: t * 6, ra: [1.4, 1.5], itemR: LANTERN, mood: prog(t, A.search - .3, .5) > .5 ? 'smile' : 'calm', look: [3, 0] }));
    vignette(.65); grain();
  }],
  // If you want to become dangerously educated, then this Things Explained page is for you, so follow along.
  [at('If', 1, 64), t => {
    anchors();
    camPath(t, [[A.if1, 480, 1300, 1.3], [END() - .2, 560, 1250, .8, END() - A.if1 - .4]]);
    sunrise(t, () => { const w = prog(t, A.if1, 5); toon(t, lerp(300, 760, w), GY - 40, k(MAN, { s: .9, walk: t * 6, mood: 'smile' })); });
    vignette(.45); grain();
  }],
]);
