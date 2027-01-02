// Stoicism — the fallen king (flat-vector reference look)
let A;
function anchors() { if (A) return; A = {
  woke: at('woke'), discover: at('discover'), fallen: at('fallen'), his2: at('His', 1, 3.5), dead: at('dead'), palace: at('palace'), burning: at('burning'), enemies: at('enemies'), taken: at('taken'), building: at('building'),
  ministers: at('ministers'), panicking: at('panicking'), crying: at('crying'), others: at('Others'), blaming: at('blaming'),
  but1: at('But', 1, 14), quietly: at('quietly'), drinking: at('drinking'), water: at('water'),
  one: at('One', 1, 16), servants: at('servants'), asked: at('asked'), your: at('Your'), calm: at('calm'), youve: at('Youve'), everything2: at('everything', 2),
  the1: at('The', 1, 22), looked: at('looked'), replied: at('replied'), have: at('Have'), everything3: at('everything', 3), servant: at('servant'), confused: at('confused'),
  the2: at('The', 1, 26), continued: at('continued'), kingdom2: at('kingdom', 2), mind: at('mind'), soldiers2: at('soldiers', 2), courage: at('courage'), fight: at('fight'), undo: at('undo'), yesterday: at('yesterday'), decide: at('decide'), today: at('today'),
  he: at('He', 1, 37), stood: at('stood'), burning2: at('burning', 2), said: at('said'), if1: at('If', 1, 39), crying2: at('crying', 2), change: at('change'), tomorrow: at('tomorrow'),
  and1: at('And', 1, 44), rebuilding: at('rebuilding'),
  this1: at('This'), essence: at('essence'), stoicism: at('Stoicism'), understanding: at('understanding'), control1: at('control', 1), happens: at('happens'), control2: at('control', 2), respond: at('respond'),
  remember: at('Remember'), storm: at('storm'), control4: at('control', 4), person: at('person'), standing: at('standing'),
  if2: at('If', 1, 58), along: at('along') }; }

// ---------- cast ----------
const KING = { crown: 1, beard: '#8a7e74', hairCol: '#8a8078', browCol: '#6a6058', hair: 'side', top: 'robe', col: '#3e4a78', col2: '#2e3860', trim: '#c9a24a', ermine: 1, cape: '#8a2e34', cuff: '#eee8dc', belt: '#c9a24a', skin: '#c99a7c' };
const MIN = [
  { top: 'robe', col: '#4a5a3e', hat: 'minister', hatCol: '#2e3a28', beard: '#4a3a30', hair: 'side' },
  { top: 'robe', col: '#5a3e5a', hat: 'minister', hatCol: '#3a2a3a', hair: 'side', hairCol: '#8a8078', skin: '#d2a486' },
  { top: 'robe', col: '#3e5a6a', hat: 'minister', hatCol: '#2a3a48', beard: '#2b2420', skin: '#a87a5e', skin2: '#8e6650', skinHi: '#b88a6e' },
  { top: 'robe', col: '#6a4a32', hat: 'minister', hatCol: '#4a3222', hair: 'bald', skin: '#c99a7c', glasses: 1 },
];
const SERV = { top: 'tunic', col: '#7a6a4a', belt: '#4a3a2a', pants: '#3a3a40', hair: 'curly', hairCol: '#2b2420', skin: '#b4866a' };
const SOLD = { top: 'tunic', col: '#5a4a3a', belt: '#3a2a20', helmet: '#8a8e98', pants: '#3a3a40' };
const ENEMY = { top: 'tunic', col: '#2e2e34', col2: '#242428', belt: '#8a2e2e', helmet: '#4a4a52', pants: '#22242a', mood: 'angry' };
const k = (o, extra) => Object.assign({}, o, extra);

// ---------- sets ----------
function archWin(x, y, w, h, t, o = {}) {
  const path = () => { ctx.beginPath(); ctx.moveTo(x - w / 2, y + h); ctx.lineTo(x - w / 2, y + w / 2); ctx.arc(x, y + w / 2, w / 2, Math.PI, 0); ctx.lineTo(x + w / 2, y + h); ctx.closePath(); };
  ctx.save(); path(); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, o.sky1 || '#1a2440'); g.addColorStop(1, o.sky2 || '#3a4a6a'); ctx.fillStyle = g; ctx.fillRect(x - w, y, w * 2, h);
  if (o.fire) { softGlow(x, y + h, w * 1.3, .8 * o.fire, '255,110,40'); smoke(x, y + h * .6, t, 6, w, .35 * o.fire, 30); }
  if (o.sun) { softGlow(x, y + h * .75, w * 1.2, .7 * o.sun, '255,200,120'); }
  else if (!o.fire) { ctx.fillStyle = '#d8d8d2'; circle(x + w * .15, y + w * .5, w * .1); ctx.fill(); }
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + i * w / 3 - 40, y + h); ctx.lineTo(x - w / 2 + i * w / 3 + 30, y + h - 120 - rnd(i + 40) * 80); ctx.lineTo(x - w / 2 + i * w / 3 + 100, y + h); ctx.fillStyle = '#1a1f30'; ctx.fill(); }
  ctx.restore();
  stroke('rgba(230,226,216,.18)', 2); for (let i = 1; i < 4; i++) line(x - w / 2 + i * w / 4, y, x - w / 2 + i * w / 4, y + h); for (let i = 1; i < 6; i++) line(x - w / 2, y + i * h / 6, x + w / 2, y + i * h / 6);
  path(); stroke(OUT, 4); ctx.stroke();
}
function banner(x, y, w, h, t) { const sw = Math.sin(t * 1.5 + x) * 4; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w / 2 + sw, y + h); ctx.lineTo(x + sw, y + h - 40); ctx.lineTo(x - w / 2 + sw, y + h); ctx.closePath(); fillOut('#8a2e34', 3); texture(.15); ctx.save(); ctx.translate(x + sw / 2, y + 90); ctx.scale(.6, .6); ctx.beginPath(); ctx.moveTo(-40, 20); ctx.lineTo(-44, -20); ctx.lineTo(-20, 0); ctx.lineTo(0, -28); ctx.lineTo(20, 0); ctx.lineTo(44, -20); ctx.lineTo(40, 20); ctx.closePath(); ctx.fillStyle = '#c9a24a'; ctx.fill(); ctx.restore(); rr(x - w / 2 - 10, y - 10, w + 20, 14, 4); fillOut('#5a4a2a', 2); }
function stoneWall(c1 = '#1c2130', c2 = '#2a3042') { wallBG(c1, c2); stroke('rgba(230,226,216,.04)', 3); for (let r = 0; r < 24; r++) { const y = -300 + r * 80; line(-3000, y, 4000, y); for (let i = 0; i < 40; i++) line(-1600 + i * 160 + (r % 2) * 80, y, -1600 + i * 160 + (r % 2) * 80, y + 80); } }
function candle(x, y, t) { rr(x - 8, y - 60, 16, 60, 3); fillOut('#e6e0d0', 2); flame(x, y - 60, 24, t, x); softGlow(x, y - 70, 90, .4); }
function hall(t, o = {}) {
  stoneWall();
  for (const [wx, i] of [[-260, 0], [540, 1], [1340, 2]]) archWin(wx, 420, 300, 700, t, { fire: o.fire ?? 0, sun: o.sun });
  for (const bx of [140, 940]) banner(bx, 380, 150, 520, t);
  checkerFloor(GY);
  for (const cx of [-420, -60, 1140, 1500]) candle(cx, GY - 10, t);
  if (o.throne !== false) throne(o.throneX ?? 540, GY + 20, 1.05);
  if (o.fire) wash(`rgba(120,40,20,${.1 * o.fire})`);
}
function bedroom(t, fire) {
  stoneWall('#1a1e2c', '#262b3c');
  archWin(900, 440, 340, 760, t, { fire });
  banner(360, 360, 130, 440, t);
  floorBG('#2a2220');
  ctx.save(); rr(-160, GY - 760, 40, 760, 8); fillOut('#5a3e2e', 3); rr(540, GY - 760, 40, 760, 8); fillOut('#5a3e2e', 3); ctx.beginPath(); ctx.moveTo(-180, GY - 780); ctx.lineTo(600, GY - 780); ctx.quadraticCurveTo(560, GY - 600, 580, GY - 420); ctx.lineTo(500, GY - 420); ctx.quadraticCurveTo(460, GY - 640, 200, GY - 660); ctx.quadraticCurveTo(-60, GY - 640, -100, GY - 420); ctx.lineTo(-180, GY - 420); ctx.closePath(); fillOut('#7a2530', 3); texture(.15); ctx.restore();
  rr(-170, GY - 240, 760, 120, 18); fillOut('#5a3e2e', 3); rr(-150, GY - 290, 720, 80, 16); fillOut('#e6e2d8', 3);
  rr(-130, GY - 330, 170, 60, 26); fillOut('#f2eee4', 2.5);
}
function palaceExt(t, fire = 1) {
  const g = ctx.createLinearGradient(0, -400, 0, GY); g.addColorStop(0, '#1a1424'); g.addColorStop(1, '#5a2a22'); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8000, 8000);
  softGlow(540, 900, 1100, .5 * fire, '255,100,40');
  const C = '#2a2430';
  ctx.save(); ctx.beginPath(); ctx.rect(-3000, -3000, 8000, GY - 20 + 3000);
  ctx.fillStyle = C; ctx.fillRect(-200, 800, 1480, GY - 800);
  for (const [tx, tw, th] of [[-200, 220, 560], [1060, 220, 560], [380, 320, 760]]) { ctx.fillRect(tx, 1600 - 800 - th + 400, tw, th); for (let i = 0; i < tw / 40; i++) ctx.fillRect(tx + i * 40 + 4, 1600 - 800 - th + 400 - 30, 24, 30); }
  for (let i = 0; i < 36; i++) ctx.fillRect(-200 + i * 42, 770, 26, 30);
  ctx.restore();
  stroke('rgba(230,226,216,.35)', 3); ctx.strokeRect(-200, 800, 1480, GY - 800);
  for (const [wx, wy] of [[-120, 900], [40, 1080], [1120, 900], [1180, 1080], [460, 760], [560, 760], [300, 1100], [760, 1100]]) { rr(wx, wy, 50, 80, 24); fillOut(`rgba(255,${150 + 40 * Math.sin(t * 5 + wx)},60,.9)`, 2.5); }
  // gate
  ctx.beginPath(); ctx.moveTo(420, GY); ctx.lineTo(420, 1340); ctx.arc(540, 1340, 120, Math.PI, 0); ctx.lineTo(660, GY); ctx.closePath(); fillOut('#120e12', 3); softGlow(540, 1460, 200, .4 * fire, '255,120,50');
  if (fire > 0) { fireRow(-180, 200, 800, 200, t, 6, fire); fireRow(400, 700, 380, 180, t + 3, 5, fire); fireRow(900, 1260, 820, 160, t + 6, 5, fire); smoke(0, 560, t, 10, 300, .45 * fire, 80); smoke(560, 200, t + 2, 10, 300, .45 * fire, 80); smoke(1100, 600, t + 4, 8, 300, .4 * fire, 80); embers(-300, 1400, 200, GY, 60, t); }
  floorBG('#2a1e1a', GY, false);
}
function battlefield(t) {
  const g = ctx.createLinearGradient(0, -400, 0, GY); g.addColorStop(0, '#161a28'); g.addColorStop(1, '#5a3028'); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8000, 8000);
  softGlow(900, GY - 100, 900, .4, '255,110,40'); fireRow(700, 1400, GY - 40, 120, t, 8, .8); smoke(1000, GY - 200, t, 12, 600, .4, 70);
  ctx.fillStyle = '#231c1c'; ctx.beginPath(); ctx.moveTo(-3000, GY - 60); ctx.quadraticCurveTo(540, GY - 140, 4000, GY - 40); ctx.lineTo(4000, 4000); ctx.lineTo(-3000, 4000); ctx.closePath(); ctx.fill(); stroke('rgba(230,226,216,.3)', 3); ctx.stroke();
  // torn banner
  stroke(OUT, 10); line(980, GY - 60, 960, GY - 700); stroke('#5a4a2a', 6); line(980, GY - 60, 960, GY - 700);
  ctx.beginPath(); ctx.moveTo(962, GY - 690); ctx.lineTo(1160, GY - 670 + Math.sin(t * 2) * 10); ctx.lineTo(1120, GY - 600); ctx.lineTo(1170, GY - 540); ctx.lineTo(966, GY - 520); ctx.closePath(); fillOut('#8a2e34', 3); texture(.15);
  for (const [x, r] of [[120, -.3], [360, .25], [640, -.15], [820, .4]]) { ctx.save(); ctx.translate(x, GY - 40); ctx.rotate(r); ctx.translate(0, -130); SPEAR(); ctx.restore(); }
}
function lying(t, x, y, o) { ctx.save(); ctx.translate(x, y - 46 * (o.s || 1)); ctx.rotate(-Math.PI / 2); toon(t, 0, 0, Object.assign({ noShadow: 1, eyes: 'closed', la: [.2, .1], ra: [-.3, -.2] }, o)); ctx.restore(); }
function cliff(t, light) {
  const g = ctx.createLinearGradient(0, -400, 0, GY); g.addColorStop(0, '#0e1220'); g.addColorStop(1, '#2a3246'); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8000, 8000);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(40,46,62,${.9})`; ctx.beginPath(); ctx.ellipse(-300 + i * 300 + Math.sin(t * .3 + i) * 40, 300 + (i % 3) * 120, 360, 120, 0, 0, 7); ctx.fill(); }
  if (light > 0) wash(`rgba(220,230,255,${.25 * light})`);
  ctx.fillStyle = '#1a1c24'; ctx.beginPath(); ctx.moveTo(-3000, GY); ctx.lineTo(760, GY); ctx.lineTo(900, GY + 80); ctx.lineTo(820, 4000); ctx.lineTo(-3000, 4000); ctx.closePath(); ctx.fill(); stroke('rgba(230,226,216,.35)', 3); ctx.beginPath(); ctx.moveTo(-3000, GY); ctx.lineTo(760, GY); ctx.lineTo(900, GY + 80); ctx.lineTo(820, 4000); ctx.stroke();
  ctx.fillStyle = '#141820'; ctx.fillRect(-3000, GY + 420, 8000, 3000);
  stroke('rgba(160,180,210,.25)', 3); for (let i = 0; i < 8; i++) { const y = GY + 440 + i * 30; ctx.beginPath(); for (let x = -500; x < 1800; x += 40) ctx.lineTo(x, y + Math.sin(x * .02 + t * 2 + i) * 8); ctx.stroke(); }
}

SEQ([
  // A king woke up one morning to discover that his kingdom had fallen.
  [0, t => {
    anchors();
    camPath(t, [[0, 60, 1290, 2.1], [A.discover + .6, 700, 1150, 1.0, 1.6]]);
    const fire = prog(t, A.discover, 1.2);
    bedroom(t, .4 + .6 * fire);
    lying(t, 470, GY - 246, k(KING, { s: .9, crown: 0, cape: null, mood: t > A.woke ? 'shock' : 'calm', eyes: t < A.woke ? 'closed' : undefined, look: [4, -6] }));
    rr(-40, GY - 300, 560, 70, 20); fillOut('#8a3a40', 3); texture(.15);
    wash(`rgba(255,110,40,${.08 * fire})`);
    vignette(); grain();
  }],
  // His soldiers were dead.
  [at('His', 1, 3.5), t => {
    anchors();
    camPath(t, [[A.his2, 380, 1380, 1.3], [A.palace, 520, 1360, 1.15, 1.4]]);
    battlefield(t);
    lying(t, 120, GY - 60, k(SOLD, { s: .8 })); lying(t, 520, GY - 90, k(SOLD, { s: .8, col: '#4a3e30' })); lying(t, 860, GY - 70, k(SOLD, { s: .75, helmet: null, hair: 'short' })); lying(t, -200, GY - 50, k(SOLD, { s: .8 }));
    ctx.save(); ctx.translate(760, GY - 66); ctx.rotate(.5); rr(-40, -30, 80, 44, 20); fillOut('#8a8e98', 3); ctx.restore();
    vignette(); grain();
  }],
  // His palace was burning. His enemies had taken everything he had spent his entire life building.
  [A_(() => at('palace') - .2), t => {
    anchors();
    camPath(t, [[A.palace, 540, 1100, .9], [A.enemies + .4, 540, 1300, 1.0, 1.6], [A.building + .6, 380, 1380, 1.15, 2.6]]);
    palaceExt(t, prog(t, A.palace - .2, .8));
    const w = prog(t, A.enemies - .2, A.building + .8 - A.enemies);
    for (let i = 0; i < 4; i++) { const x = lerp(560 - i * 40, 420 - i * 150, w) + i * 10; if (w > i * .05) toon(t, x, GY + 60 + (i % 2) * 40, k(ENEMY, { s: .85, flip: true, walk: t * 7 + i, ra: [1.2, 1.9], la: [1.0, 1.9], itemR: i % 2 ? CHEST : null, itemL: i % 2 ? null : SPEAR, a: prog(t, A.enemies + i * .3 - .2, .3) })); }
    vignette(); grain();
  }],
  // His ministers were panicking. Some were crying. Others were blaming each other.
  [at('His', 1, 10), t => {
    anchors();
    camPath(t, [[A.ministers, 540, 1280, .95], [A.crying + .3, 200, 1340, 1.35, 1.0], [A.blaming + .3, 800, 1340, 1.3, 1.2]]);
    hall(t, { fire: .8, throne: true });
    const run = (t * 1.1) % 1;
    toon(t, lerp(-300, 1300, run), GY + 120, k(MIN[3], { s: .9, walk: t * 14, mood: 'shock', la: [2.6, 2.9], ra: [2.4, 2.8], lean: .2 }));
    const cry = prog(t, A.crying - .3, .5);
    toon(t, 180, GY + 80, k(MIN[1], { s: .92, mood: 'sad', eyes: 'closed', tears: cry, ra: [lerp(.1, 2.5, cry), lerp(.1, 3.5, cry)], la: [lerp(-.1, 2.3, cry), lerp(0, 3.3, cry)], lean: .12 * cry }));
    const bl = prog(t, A.blaming - .3, .4);
    toon(t, 700, GY + 90, k(MIN[0], { s: .92, mood: 'angry', ra: [lerp(.1, 1.6, bl), lerp(.1, 1.6, bl)], talk: bl * (Math.sin(t * 3) > 0 ? 1 : 0) }));
    toon(t, 980, GY + 90, k(MIN[2], { s: .92, flip: true, mood: 'angry', ra: [lerp(.1, 1.6, bl), lerp(.1, 1.6, bl)], talk: bl * (Math.sin(t * 3) <= 0 ? 1 : 0) }));
    vignette(); grain();
  }],
  // But the king sat quietly, drinking a cup of water.
  [at('But', 1, 14), t => {
    anchors();
    camPath(t, [[A.but1, 540, 1250, .9], [A.drinking, 560, 1180, 1.6, 1.6]]);
    hall(t, { fire: .6 });
    const sip = prog(t, A.drinking - .2, .5) * (1 - prog(t, A.water + .6, .5));
    toon(t, 500, GY - 30, k(KING, { sit: 1, mood: 'calm', ra: [lerp(.9, .6, sip), lerp(1.5, 3.1, sip)], la: [1.0, 1.5], itemR: CUP, tilt: -.06 * sip }));
    ctx.save(); ctx.globalAlpha = .5; ctx.filter = 'blur(3px)'; toon(t, -40 + Math.sin(t * 3) * 60, GY + 160, k(MIN[3], { s: 1.0, walk: t * 14, mood: 'shock', la: [2.6, 2.9], ra: [2.4, 2.8] })); toon(t, 1120 - Math.sin(t * 2.6) * 60, GY + 160, k(MIN[1], { s: 1.0, flip: true, mood: 'sad', tears: 1, walk: t * 12 })); ctx.restore();
    vignette(); grain();
  }],
  // One of his servants finally asked, "Your Majesty, how can you remain so calm? You've lost everything."
  [at('One', 1, 16), t => {
    anchors();
    camPath(t, [[A.one, 540, 1250, 1.0], [A.your, 460, 1260, 1.2, 1.2]]);
    hall(t, { fire: .5, throneX: 800 });
    toon(t, 760, GY - 30, k(KING, { sit: 1, flip: true, mood: 'calm', ra: [.9, 1.5], la: [1.0, 1.5], itemR: CUP }));
    const w = prog(t, A.one - .2, 1.2), bow = prog(t, A.asked - .3, .4) * (1 - prog(t, A.your + .2, .4));
    toon(t, lerp(-120, 320, w), GY + 40, k(SERV, { s: .92, walk: w < 1 ? t * 8 : null, lean: .35 * bow, mood: 'worry', talk: talking(t, A.your - .05, A.everything2 + .4), ra: t > A.youve - .2 ? [1.3, 1.5] : [.2, .4] }));
    vignette(); grain();
  }],
  // The king looked at him and replied, "Have I lost everything?" The servant was confused.
  [at('The', 1, 22), t => {
    anchors();
    camPath(t, [[A.the1, 700, 1080, 1.8], [A.servant, 340, 1120, 1.7, 1.2]]);
    hall(t, { fire: .5, throneX: 800 });
    toon(t, 760, GY - 30, k(KING, { sit: 1, flip: true, mood: 'calm', eyes: t > A.looked ? undefined : 'half', ra: [.9, 1.5], la: [1.0, 1.5], talk: talking(t, A.have - .05, A.everything3 + .4) }));
    const cf = prog(t, A.confused - .3, .5);
    toon(t, 320, GY + 40, k(SERV, { s: .92, mood: 'worry', brows: cf, ra: [lerp(.2, 2.5, cf), lerp(.4, 3.6, cf)], tilt: -.1 * cf + Math.sin(t * 8) * .02 * cf }));
    vignette(); grain();
  }],
  // The king continued, "I have lost my kingdom, but I still have my mind. I have lost my soldiers, but I still have the courage to fight.
  // I cannot undo what happened yesterday, but I can decide what I do today."
  [at('The', 1, 26), t => {
    anchors();
    const day = prog(t, A.decide - .4, 1.4);
    camPath(t, [[A.the2, 560, 1200, 1.2], [A.mind, 560, 1050, 1.9, 1.2], [A.courage, 560, 1220, 1.35, 1.4], [A.yesterday, 540, 1000, .95, 1.6], [A.today + .4, 560, 1150, 1.3, 1.6]]);
    hall(t, { fire: .5 * (1 - day), sun: day > 0 ? day : undefined });
    if (day > 0) { cone(540, 420, GY + 80, 150, 420, .22 * day, '255,210,140'); floorPool(540, GY + 40, 460, .4 * day); }
    const tm = prog(t, A.mind - .5, .5) * (1 - prog(t, A.soldiers2 - .2, .5)), sw = prog(t, A.courage - .4, .6);
    const [hx, hy] = headPos(540, GY - 30, 1, { sit: 1 });
    toon(t, 540, GY - 30, k(KING, { sit: 1, mood: 'calm', talk: talking(t, A.continued + .5, A.today + .3) * .8,
      ra: tm > 0 ? [lerp(.9, 2.6, tm), lerp(1.5, 3.7, tm)] : [lerp(.9, 1.2, sw), lerp(1.5, 1.0, sw)], la: [lerp(1.0, 1.2, sw), lerp(1.5, 1.0, sw)], itemR: sw > .3 && tm === 0 ? SWORD : null }));
    softGlow(hx + 20, hy - 10, 160, .45 * tm);
    if (day > 0) wash(`rgba(255,200,130,${.06 * day})`);
    vignette(); grain();
  }],
  // He stood up, looked at the burning palace, and said, "If I spend today crying over what I cannot change, I will lose tomorrow too."
  [at('He', 1, 37), t => {
    anchors();
    camPath(t, [[A.he, 300, 1250, 1.0], [A.burning2, 700, 1150, .75, 1.6], [A.if1 + .5, 400, 1330, 1.4, 2.6], [A.tomorrow, 420, 1320, 1.6, 2.0]]);
    palaceExt(t, 1);
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-3000, GY, 8000, 3000); ctx.restore();
    const up = eio(prog(t, A.stood - .3, .8));
    toon(t, 260, GY + 200, k(KING, { s: 1.1, sit: up < .5 ? 1 : 0, mood: 'calm', wind: 1, talk: talking(t, A.if1 - .05, A.tomorrow + .5) * .8, look: [2, -2] }));
    softGlow(360, GY - 200, 500, .25, '255,120,50');
    vignette(); grain();
  }],
  // And then he began rebuilding.
  [at('And', 1, 44), t => {
    anchors();
    camPath(t, [[A.and1, 540, 1250, .95], [A.rebuilding + 1, 560, 1250, 1.1, 1.6]]);
    sunrise(t, () => {
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { rr(120 + i * 110 + (r % 2) * 55, GY - 110 - r * 70, 104, 64, 6); fillOut('#8a7a66', 2.5); }
      const lift = prog(t, A.and1, 1.2);
      rr(330, lerp(GY - 80, GY - 320, eio(lift)), 104, 64, 6); fillOut('#9a8a76', 2.5);
      toon(t, 300, GY + 40, k(KING, { cape: null, crown: 1, mood: 'smile', ra: [lerp(1.2, 2.2, lift), lerp(1.2, 2.7, lift)], la: [lerp(1.1, 2.1, lift), lerp(1.3, 2.6, lift)] }));
      toon(t, 860, GY + 40, k(SERV, { s: .9, flip: true, walk: t * 7, ra: [1.2, 1.8], la: [1.1, 1.8], itemR: () => { rr(-50, -70, 100, 60, 6); fillOut('#9a8a76', 2.5); } }));
    });
    vignette(.45); grain();
  }],
  // This is the essence of Stoicism — understanding that you cannot control everything that happens to you, but you can control how you respond.
  [at('This'), t => {
    anchors();
    camPath(t, [[A.this1, 540, 1350, .9], [A.respond, 540, 1330, 1.05, 4]]);
    const calm = prog(t, A.control2 - .3, 1.2);
    cliff(t, t > A.happens && t < A.happens + .25 ? 1 : 0);
    bolt(880, 100, 900, 7, t > A.happens && t < A.happens + .3 ? 1 : 0);
    toon(t, 420, GY, k(KING, { s: .95, mood: calm > .5 ? 'calm' : 'worry', wind: 1 - calm * .5, ra: [lerp(.2, .1, calm), .1], la: [lerp(2.5, .1, calm), lerp(2.9, .1, calm)], lean: lerp(.14, 0, calm) }));
    softGlow(440, GY - 300, 380, .3 * calm);
    rain(t, .45);
    vignette(.6); grain();
    titleCard('The essence of', 'STOICISM', prog(t, A.stoicism - .3, .6) * (1 - prog(t, A.remember - .6, .5)), 470);
  }],
  // Remember: "You may not control the storm, but you can control the person standing in it."
  [at('Remember'), t => {
    anchors();
    camPath(t, [[A.remember, 500, 1250, 1.0], [A.storm + .3, 540, 1100, .8, 1.2], [A.standing + .3, 420, 1120, 1.7, 2.2]]);
    const fl = (t > A.storm && t < A.storm + .22) || (t > A.storm + .45 && t < A.storm + .6) ? 1 : 0;
    cliff(t, fl);
    bolt(900, 0, 1000, 3, fl);
    toon(t, 420, GY, k(KING, { s: .95, mood: 'calm', wind: 1.2, ra: [.1, .05], la: [.1, .05] }));
    softGlow(440, GY - 320, 420, .25 + .2 * prog(t, A.person - .2, .6));
    rain(t, .5);
    vignette(.6); grain();
  }],
  // If you want to become dangerously educated, then this Things Explained page is for you, so follow along.
  [at('If', 1, 58), t => {
    anchors();
    camPath(t, [[A.if2, 480, 1300, 1.3], [END() - .2, 560, 1250, .8, END() - A.if2 - .4]]);
    sunrise(t, () => { const w = prog(t, A.if2, 5); toon(t, lerp(300, 760, w), GY - 40, k(KING, { s: .9, walk: t * 6, mood: 'smile' })); }, { extra: () => { ctx.fillStyle = '#4a3e44'; ctx.fillRect(700, GY - 420, 500, 380); for (const tx of [700, 1100]) ctx.fillRect(tx, GY - 560, 100, 520); ctx.fillRect(880, GY - 640, 140, 600); stroke('rgba(230,226,216,.3)', 3); ctx.strokeRect(700, GY - 420, 500, 380); } });
    vignette(.45); grain();
  }],
]);
function A_(f) { return f(); }
