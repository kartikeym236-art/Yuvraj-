// Social Conditioning — the boy who stopped asking why (flat-vector reference look)
let A;
function anchors() { if (A) return; A = {
  asked1: at('asked', 1), touched: at('touched'), feet: at('feet'), people1: at('people', 1), his: at('His', 1, 4), because1: at('Because'), behave: at('behave'), the1: at('The', 1, 7.9), accepted1: at('accepted', 1), years: at('Years'),
  at1: at('At', 1, 10), successful: at('successful'), grades: at('grades'), doctor: at('doctor'), engineer: at('engineer'), job: at('job'), married: at('married'), children2: at('children', 2), never: at('Never'), question1: at('question', 1), above: at('above'),
  and1: at('And', 1, 21.9), followed: at('followed'), rule: at('rule'),
  he2: at('He', 1, 23.8), career: at('career'), parents: at('parents'), approved: at('approved'),
  he3: at('He', 1, 26.7), opinions: at('opinions'), friends: at('friends'), laugh: at('laugh'),
  he4: at('He', 1, 29.6), bought: at('bought'), everyone: at('everyone'), them1: at('them', 1, 32),
  one: at('One', 1, 33), friend: at('friend'), are: at('Are'), happy: at('happy'), he5: at('He', 1, 38.8), confidently: at('confidently'), course: at('course'),
  but1: at('But', 1, 40.9), returned: at('returned'), thinking1: at('thinking', 1),
  he6: at('He', 1, 44), decisions: at('decisions'), hardly: at('hardly'), truly: at('truly'),
  he7: at('He', 1, 50.2), inherited: at('inherited'), copied: at('copied'), accepted2: at('accepted', 2), rules: at('rules'), why2: at('why', 2),
  and2: at('And', 1, 57.6), frightening: at('frightening'), stopped: at('stopped'), himself: at('himself'),
  this1: at('This', 1, 62), conditioning: at('Conditioning'), shapes: at('shapes'), feel: at('feel'), own: at('own'),
  remember2: at('Remember', 1, 72), invisible: at('invisible'), prison: at('prison'), free: at('free'), if1: at('If', 1, 76) }; }

// ---------- cast ----------
const SKD = { skin: '#b4866a', skin2: '#946650', skinHi: '#c4967a' };
const KID = Object.assign({ s: .6, hs: 1.2, top: 'shirt', col: '#c9a24a', col2: '#b08a3a', pants: '#3a4a5a', hair: 'short', hairCol: '#1d1d21' }, SKD);
const TEEN = Object.assign({ s: .8, hs: 1.08, top: 'shirt', col: '#e6e2d8', col2: '#c8c4b8', pants: '#2e3a5a', hair: 'short', hairCol: '#1d1d21', shirt: '#e6e2d8' }, SKD);
const HE = Object.assign({ top: 'shirt', col: '#5a6a7e', col2: '#4a5868', pants: '#2e3240', hair: 'short', hairCol: '#1d1d21' }, SKD);
const DAD = Object.assign({ top: 'shirt', col: '#6a5a44', col2: '#5a4a36', pants: '#3a3630', hair: 'short', hairCol: '#2b2420', beard: null }, SKD);
const MOM = { top: 'dress', col: '#a03a4a', col2: '#802e3c', hair: 'bun', hairCol: '#1d1d21', skin: '#c4967a', skin2: '#a07660', skinHi: '#d4a68a' };
const GRAN = { top: 'robe', col: '#e6e0d0', col2: '#c8c2b2', hair: 'side', hairCol: '#d8d4ca', beard: '#d8d4ca', browCol: '#d8d4ca', glasses: 1, skin: '#b4866a', skin2: '#946650', skinHi: '#c4967a' };
const k = (o, extra) => Object.assign({}, o, extra);
const GREY = { top: 'shirt', col: '#6a6e78', col2: '#5a5e68', pants: '#3a3c44', hair: 'short', hairCol: '#2b2420', mood: 'calm' };
const BAG = (c = '#c4473a') => () => { rr(-34, 6, 68, 74, 6); fillOut(c, 2.5); stroke(OUT, 3); ctx.beginPath(); ctx.arc(0, 8, 16, Math.PI, 0); ctx.stroke(); };
const PHONE = () => { rr(-12, -30, 24, 40, 5); fillOut('#2a2c34', 2); ctx.fillStyle = 'rgba(150,200,240,.8)'; ctx.fillRect(-8, -26, 16, 30); };

// ---------- sets ----------
function home(t, o = {}) {
  wallBG('#221c18', '#2e2620');
  roundWindow(840, 600, 170, t, { sun: o.sun });
  frame2(300, 700, 180, 140);
  floorBG('#2c221c');
  // rug
  ctx.fillStyle = '#6a2e34'; ctx.beginPath(); ctx.ellipse(500, GY + 90, 520, 60, 0, 0, 7); ctx.fill(); stroke('rgba(230,200,150,.5)', 3); ctx.beginPath(); ctx.ellipse(500, GY + 90, 470, 48, 0, 0, 7); ctx.stroke();
  hangLamp(o.lampX ?? 520, 520, t, .9, 900);
}
function frame2(x, y, w, h) { rr(x - w / 2, y - h / 2, w, h, 4); fillOut('#5a3e2e', 3); rr(x - w / 2 + 12, y - h / 2 + 12, w - 24, h - 24, 2); fillOut('#4a5a6a', 2); ctx.fillStyle = '#c99a7c'; circle(x - 20, y - 4, 16); ctx.fill(); circle(x + 24, y, 14); ctx.fill(); }
function chalkboard(x, y, w, h) { rr(x - w / 2 - 14, y - 14, w + 28, h + 28, 6); fillOut('#5a3e2e', 3); rr(x - w / 2, y, w, h, 4); fillOut('#2a3a30', 2.5); texture(.18); }
function chalk(draw, p) { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(p * 1.5); stroke('rgba(236,236,226,.9)', 5); draw(); ctx.restore(); }
function classroom(t) {
  wallBG('#1e2220', '#2a2e2a');
  chalkboard(540, 380, 900, 560);
  floorBG('#2a2420');
  hangLamp(260, 250, t, .6, 700); hangLamp(820, 250, t, .6, 700);
}
function deskS(x, y) { rr(x - 100, y - 160, 200, 16, 3); fillOut('#5a4030', 2.5); stroke(OUT, 7); line(x - 80, y - 144, x - 80, y); line(x + 80, y - 144, x + 80, y); stroke('#5a4030', 3.5); line(x - 80, y - 144, x - 80, y); line(x + 80, y - 144, x + 80, y); }
function street(t, o = {}) {
  const g = ctx.createLinearGradient(0, -400, 0, GY); g.addColorStop(0, '#1a1e2c'); g.addColorStop(1, o.warm ? '#5a4a40' : '#2e3446'); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8000, 8000);
  for (let i = 0; i < 12; i++) { const bx = -900 + i * 260, bh = 500 + rnd(i + 4) * 500; rr(bx, GY - bh, 240, bh, 4); fillOut(['#2e2a2e', '#2a2e36', '#342c28'][i % 3], 2.5); for (let r = 0; r < bh / 120 - 1; r++) for (let c = 0; c < 3; c++) { rr(bx + 24 + c * 72, GY - bh + 40 + r * 120, 44, 60, 4); fillOut(rnd(i * 17 + r * 3 + c) > .45 ? 'rgba(230,170,90,.85)' : '#1a1c22', 2); } }
  ctx.fillStyle = '#24222a'; ctx.fillRect(-3000, GY - 20, 8000, 3000); stroke('rgba(230,226,216,.35)', 3); line(-3000, GY - 20, 5000, GY - 20);
  for (const lx of o.lamps || [-100, 700, 1500]) { stroke(OUT, 12); line(lx, GY - 20, lx, GY - 700); stroke('#2a2a30', 7); line(lx, GY - 20, lx, GY - 700); ctx.beginPath(); ctx.ellipse(lx, GY - 700, 50, 14, 0, 0, 7); fillOut('#3a3836', 2.5); cone(lx, GY - 690, GY + 30, 40, 260, .16); floorPool(lx, GY + 10, 320, .3); }
}
function strings(pts, a, topY) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = 'rgba(255,240,210,.8)'; ctx.shadowBlur = 8; stroke('rgba(240,232,214,.85)', 2); for (const [x, y, tx] of pts) line(tx ?? x, topY, x, y); ctx.restore(); }
function controlBar(x, y, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.3) * .06); rr(-180, -10, 360, 20, 6); fillOut('#5a3e2e', 3); rr(-10, -110, 20, 220, 6); fillOut('#5a3e2e', 3); ctx.restore(); }
function bigHand(x, y, a, rot = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.ellipse(0, 0, 130, 100, 0, 0, 7); fillOut('#2a2226', 3); for (let i = 0; i < 4; i++) { rr(-100 + i * 56, 50, 44, 120, 22); fillOut('#2a2226', 3); } limb([[0, -60], [40, -700]], 150, '#1e1a20'); ctx.restore(); }
function glassCage(cx, top, w, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(180,210,240,.06)'; ctx.fillRect(cx - w / 2, top, w, GY - top); stroke('rgba(210,232,255,.6)', 4); for (let x = cx - w / 2; x <= cx + w / 2 + 1; x += w / 9) line(x, top, x, GY); ctx.strokeRect(cx - w / 2, top, w, GY - top); stroke('rgba(255,255,255,.55)', 6); const sh = ((t * .4) % 1.4) - .2; line(cx - w / 2 + w * sh, top + 40, cx - w / 2 + w * sh - 60, top + 340); ctx.restore(); }
function meadow(t) { const g = ctx.createLinearGradient(0, -400, 0, GY); g.addColorStop(0, '#3a5a80'); g.addColorStop(1, '#e0b884'); ctx.fillStyle = g; ctx.fillRect(-9000, -9000, 20000, 20000); softGlow(300, GY - 300, 900, .5, '255,220,160'); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(-400 + i * 420 + Math.sin(t * .2 + i) * 30, 300 + (i % 3) * 140, 160, 46, 0, 0, 7); ctx.fill(); } ctx.fillStyle = '#4a6a3e'; ctx.fillRect(-9000, GY - 10, 20000, 9000); stroke('rgba(230,226,216,.3)', 3); line(-9000, GY - 10, 9000, GY - 10); stroke('#5a7a48', 4); for (let x = -1400; x < 2400; x += 16) line(x, GY - 10, x + Math.sin(t * 2 + x) * 6, GY - 30 - rnd(x) * 30); for (let i = 0; i < 20; i++) { circle(-600 + rnd(i) * 2200, GY + 30 + rnd(i + 3) * 200, 7); fillOut(i % 2 ? '#e6c84a' : '#e69aa8', 1.5); } }

SEQ([
  // A little boy once asked his father why they always touched the feet of older people.
  [0, t => {
    anchors();
    camPath(t, [[0, 360, 1300, 1.6], [A.touched, 520, 1280, 1.05, 1.6]]);
    home(t);
    chair(780, GY + 20, '#5a3e2e', true);
    toon(t, 770, GY - 10, k(GRAN, { sit: 1, flip: true, s: .95, la: [1.0, 1.5], ra: t > A.feet ? [1.3, 2.0] : [1.0, 1.5], mood: 'smile', eyes: 'half' }));
    const bow = prog(t, A.touched - .6, .6);
    toon(t, 480, GY + 60, k(DAD, { lean: .9 * bow, ra: [lerp(.2, .9, bow), lerp(.1, .3, bow)], la: [lerp(-.1, .8, bow), lerp(0, .2, bow)], mood: 'calm', eyes: bow > .5 ? 'closed' : undefined }));
    toon(t, 220, GY + 70, k(KID, { mood: 'worry', look: [2, -4], talk: talking(t, .1, A.people1 + .3), brows: .6 }));
    vignette(); grain();
  }],
  // His father replied, "Because that's how good children behave."
  [at('His', 1, 4), t => {
    anchors();
    camPath(t, [[A.his, 330, 1160, 1.6], [A.behave + .4, 320, 1200, 1.75, 1.6]]);
    home(t, { lampX: 340 });
    toon(t, 470, GY + 60, k(DAD, { flip: true, mood: 'smile', talk: talking(t, A.because1 - .05, A.behave + .4), ra: [1.2, 1.9], la: [.1, .1] }));
    toon(t, 250, GY + 70, k(KID, { mood: 'calm', look: [2, -7] }));
    vignette(); grain();
  }],
  // The boy accepted the answer.
  [at('The', 1, 7.9), t => {
    anchors();
    camPath(t, [[A.the1, 640, 1300, 1.3], [A.years, 660, 1280, 1.45, 1.6]]);
    home(t, { lampX: 700 });
    chair(780, GY + 20, '#5a3e2e', true);
    const bow = prog(t, A.accepted1 - .2, .6), bless = prog(t, A.accepted1 + .4, .5);
    toon(t, 770, GY - 10, k(GRAN, { sit: 1, flip: true, s: .95, la: [1.0, 1.5], ra: [lerp(1.0, 1.9, bless), lerp(1.5, 2.5, bless)], mood: 'smile', eyes: 'closed' }));
    toon(t, 560, GY + 70, k(KID, { lean: .8 * bow, ra: [lerp(.2, .9, bow), lerp(.1, .3, bow)], la: [lerp(-.1, .8, bow), lerp(0, .2, bow)], mood: 'calm', eyes: bow > .5 ? 'closed' : undefined }));
    vignette(); grain();
  }],
  // Years passed.
  [at('Years'), t => {
    anchors();
    const w = prog(t, A.years - .3, A.at1 - A.years + .5);
    camPath(t, [[A.years, lerp(250, 800, w), 1300, 1.0]]);
    street(t);
    const p = Math.abs(Math.sin(t * 2.2)); wash(`rgba(255,200,140,${.12 * p})`);
    toon(t, lerp(150, 900, w), GY + 60, k(KID, { s: lerp(.6, .82, w), hs: lerp(1.2, 1.08, w), col: w > .5 ? '#e6e2d8' : '#c9a24a', col2: w > .5 ? '#c8c4b8' : '#b08a3a', walk: t * 8, mood: 'calm' }));
    vignette(); grain();
  }],
  // At school, he was taught what a successful life looked like. Get good grades. Become a doctor or an engineer. Find a stable job. Get married. Have children. Never question the people above you.
  [at('At', 1, 10), t => {
    anchors();
    camPath(t, [[A.at1, 540, 1250, .85], [A.grades - .3, 540, 900, .95, 1.6], [A.never, 520, 1250, 1.0, 1.0], [A.above, 300, 1330, 1.3, 1.2]]);
    classroom(t);
    chalk(() => { rr(170, 470, 150, 190, 4); ctx.stroke(); line(200, 520, 290, 520); line(200, 560, 290, 560); ctx.beginPath(); ctx.moveTo(210, 610); ctx.lineTo(240, 640); ctx.lineTo(300, 580); ctx.stroke(); }, prog(t, A.grades - .4, .5));
    chalk(() => { circle(440, 520, 40); ctx.stroke(); line(440, 560, 440, 650); ctx.beginPath(); ctx.moveTo(400, 590); ctx.quadraticCurveTo(440, 680, 480, 590); ctx.stroke(); circle(440, 680, 14); ctx.stroke(); }, prog(t, A.doctor - .3, .5));
    chalk(() => { circle(620, 560, 50); ctx.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(620 + Math.cos(a) * 50, 560 + Math.sin(a) * 50, 620 + Math.cos(a) * 72, 560 + Math.sin(a) * 72); } circle(620, 560, 18); ctx.stroke(); }, prog(t, A.engineer - .3, .5));
    chalk(() => { rr(760, 530, 140, 100, 8); ctx.stroke(); rr(800, 505, 60, 26, 6); ctx.stroke(); line(760, 570, 900, 570); }, prog(t, A.job - .4, .5));
    chalk(() => { circle(260, 780, 22); ctx.stroke(); line(260, 802, 260, 860); circle(330, 780, 22); ctx.stroke(); ctx.beginPath(); ctx.moveTo(330, 802); ctx.lineTo(305, 860); ctx.lineTo(355, 860); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(295, 760); ctx.bezierCurveTo(280, 740, 295, 725, 295, 745); ctx.bezierCurveTo(295, 725, 310, 740, 295, 760); ctx.stroke(); }, prog(t, A.married - .3, .5));
    chalk(() => { for (const x of [420, 470]) { circle(x, 810, 14); ctx.stroke(); line(x, 824, x, 862); } }, prog(t, A.children2 - .3, .5));
    chalk(() => { ctx.beginPath(); ctx.moveTo(600, 860); ctx.lineTo(880, 860); ctx.stroke(); for (let i = 0; i < 4; i++) { rr(620 + i * 60, 860 - (i + 1) * 40, 50, (i + 1) * 40, 2); ctx.stroke(); } }, prog(t, A.never - .3, .5));
    const sh = prog(t, A.never - .2, .5);
    toon(t, 940, GY + 40, k({ top: 'jacket', col: '#4a4a52', tie: '#6a2e34', pants: '#2e2e34', hair: 'side', hairCol: '#6a6a66', glasses: 1, skin: '#c4967a', skin2: '#a07660', skinHi: '#d4a68a' }, { flip: true, ra: sh > 0 ? [lerp(1.2, 2.0, sh), lerp(1.2, 3.3, sh)] : [2.4, 2.7], mood: sh > .5 ? 'angry' : 'calm', talk: talking(t, A.at1 + .3, A.above + .3) * .7 }));
    deskS(280, GY + 80);
    const raise = prog(t, A.question1 - .3, .3) * (1 - prog(t, A.above - .1, .4));
    toon(t, 220, GY + 120, k(TEEN, { sit: 1, ra: [lerp(1.3, 2.9, raise), lerp(1.6, 3.0, raise)], la: [1.2, 1.6], mood: raise > .2 ? 'smile' : 'calm', look: [2, -6] }));
    toon(t, 560, GY + 120, k(TEEN, { sit: 1, col: '#e6e2d8', hair: 'curly', skin: '#c99a7c', skin2: '#b07f64', skinHi: '#d7a98a', ra: [1.3, 1.6], la: [1.2, 1.6], mood: 'calm' })); deskS(620, GY + 80);
    vignette(); grain();
  }],
  // And he followed every rule.
  [at('And', 1, 21.9), t => {
    anchors();
    camPath(t, [[A.and1, 540, 1300, .8], [A.rule + .4, 480, 1320, 1.0, 1.4]]);
    street(t);
    const sx = ((t * 80) % 240);
    for (let i = -3; i < 7; i++) toon(t, -200 + i * 240 + sx, GY + 60, k(GREY, { walk: t * 6, a: .95 }));
    toon(t, 480 + sx * 0, GY + 140, k(HE, { walk: t * 6, s: 1.0, mood: 'calm', col: lerp(0, 1, prog(t, A.followed, 1)) > .5 ? '#6a6e78' : '#5a6a7e' }));
    vignette(); grain();
  }],
  // He chose his career because his parents approved of it.
  [at('He', 1, 23.8), t => {
    anchors();
    camPath(t, [[A.he2, 540, 1280, 1.0], [A.approved + .3, 600, 1250, 1.2, 1.6]]);
    home(t, { lampX: 720 });
    const coat = prog(t, A.career - .3, .6), nod = t > A.approved - .2 && t < A.approved + 1 ? Math.sin((t - A.approved) * 12) * .08 : 0;
    toon(t, 360, GY + 60, k(HE, { col: coat > .5 ? '#eeeae2' : '#5a6a7e', col2: coat > .5 ? '#d8d4ca' : '#4a5868', mood: 'calm', look: [2, 0] }));
    toon(t, 700, GY + 40, k(DAD, { flip: true, s: 1.0, hair: 'side', hairCol: '#8a8078', tilt: nod, mood: 'smile', ra: [1.5, 1.6] }));
    toon(t, 880, GY + 40, k(MOM, { flip: true, s: .96, tilt: nod, mood: 'smile', eyes: t > A.approved ? 'closed' : undefined }));
    vignette(); grain();
  }],
  // He hid his opinions because his friends might laugh.
  [at('He', 1, 26.7), t => {
    anchors();
    camPath(t, [[A.he3, 540, 1250, 1.0], [A.laugh + .4, 380, 1220, 1.45, 1.6]]);
    wallBG('#221e1c', '#2e2824'); floorBG(); hangLamp(540, 520, t, 1, 900);
    rr(300, GY - 200, 480, 20, 6); fillOut('#5a4030', 3); stroke(OUT, 9); line(540, GY - 180, 540, GY); stroke('#5a4030', 4.5); line(540, GY - 180, 540, GY);
    for (const [x, c] of [[400, '#c4473a'], [680, '#3e6a8a']]) { rr(x - 14, GY - 236, 28, 34, 5); fillOut(c, 2); }
    const sp = prog(t, A.opinions - .3, .3), stop = prog(t, A.friends - .2, .4), lau = prog(t, A.friends, .5);
    toon(t, 260, GY + 20, k(HE, { sit: 1, ra: [lerp(1.2, 1.9, sp * (1 - stop)), lerp(1.5, 2.6, sp * (1 - stop))], la: [1.2, 1.6], mood: stop > .5 ? 'sad' : 'smile', talk: sp * (1 - stop), look: stop > .5 ? [0, 6] : [2, 0], tilt: .12 * stop }));
    const jig = Math.sin(t * 16) * .05 * lau;
    toon(t, 820, GY + 20, k({ top: 'hoodie', col: '#7a4a3a', hair: 'curly', hairCol: '#1d1d21', skin: '#c99a7c' }, { sit: 1, flip: true, lean: -.1 + jig, mood: lau > .3 ? 'shock' : 'smile', ra: [1.3, 1.9], la: [1.2, 1.6] }));
    toon(t, 1000, GY + 60, k({ top: 'jacket', col: '#3e5a4a', hair: 'short', hairCol: '#4a2e22', skin: '#d2a486' }, { flip: true, lean: -.1 - jig, mood: lau > .3 ? 'shock' : 'smile', ra: [lerp(.3, 1.6, lau), lerp(.2, 1.7, lau)] }));
    vignette(); grain();
  }],
  // He bought things he didn't need because everyone around him had them.
  [at('He', 1, 29.6), t => {
    anchors();
    camPath(t, [[A.he4, 480, 1260, 1.3], [A.everyone + .2, 540, 1250, .85, 1.4]]);
    street(t, { warm: 1 });
    const bags = Math.min(4, Math.floor(prog(t, A.bought, 1.5) * 4) + 1);
    toon(t, 480, GY + 80, k(HE, { ra: [.6, .4], la: [.5, .3], itemR: BAG('#c4473a'), itemL: bags > 1 ? BAG('#3e6a8a') : null, mood: 'smile' }));
    for (let i = 2; i < bags; i++) { ctx.save(); ctx.translate(560 + i * 20, GY + 40 - i * 60); BAG(['#c9a24a', '#5a8a4a'][i % 2])(); ctx.restore(); }
    const ev = prog(t, A.everyone - .4, .6);
    for (const [x, f] of [[100, 0], [820, 1], [1000, 1], [-80, 0]]) toon(t, x, GY + 40, k(GREY, { flip: !!f, a: ev, itemR: BAG('#c4473a'), ra: [.6, .4], la: [1.6, 2.6], itemL: PHONE, mood: 'smile' }));
    vignette(); grain();
  }],
  // One day, he met an old friend who asked him a simple question: "Are you actually happy with your life?" He confidently replied, "Of course."
  [at('One', 1, 33), t => {
    anchors();
    camPath(t, [[A.one, 540, 1250, .95], [A.are, 700, 1180, 1.6, 1.4], [A.confidently, 380, 1180, 1.6, 1.0]]);
    street(t, { lamps: [540] });
    const w = prog(t, A.one - .2, 1.4);
    toon(t, lerp(-100, 380, w), GY + 60, k(HE, { walk: w < 1 ? t * 7 : null, mood: 'smile', talk: talking(t, A.confidently - .1, A.course + .5), ra: t > A.confidently ? [1.2, 2.2] : undefined }));
    toon(t, 700, GY + 60, k({ top: 'jacket', col: '#6a5a3e', tie: null, hair: 'curly', hairCol: '#2b2420', beard: '#2b2420', skin: '#c99a7c' }, { flip: true, mood: t > A.are ? 'worry' : 'smile', talk: talking(t, A.are - .05, A.happy + .9), ra: t < A.friend + .6 ? [1.6, 1.8] : [.2, .1] }));
    vignette(); grain();
  }],
  // But when he returned home, he couldn't stop thinking about it.
  [at('But', 1, 40.9), t => {
    anchors();
    camPath(t, [[A.but1, 540, 1280, 1.0], [A.thinking1 + .6, 420, 1200, 1.6, 2.2]]);
    wallBG('#16181e', '#20232a'); roundWindow(820, 620, 170, t); floorBG(); hangLamp(420, 560, t, .7, 900);
    bed(760, GY, { col: '#3e4a5a' });
    chair(380, GY);
    const th = prog(t, A.thinking1 - .5, .8);
    toon(t, 380, GY - 40, k(HE, { sit: 1, lean: .2 * th, ra: [lerp(1.0, 2.3, th), lerp(1.5, 3.6, th)], la: [1.0, 1.5], mood: 'worry', look: [2, 3] }));
    vignette(.65); grain();
  }],
  // He realised he had spent his entire life making decisions, but hardly any of them were truly his.
  [at('He', 1, 44), t => {
    anchors();
    camPath(t, [[A.he6, 420, 1200, 1.6], [A.hardly, 420, 1000, .95, 1.6], [A.truly + .4, 420, 1050, 1.05, 1.4]]);
    wallBG('#16181e', '#20232a'); floorBG(); hangLamp(420, 560, t, .7, 900);
    chair(380, GY);
    const s = prog(t, A.hardly - .3, 1.0), sw = Math.sin(t * 1.3) * .08 * s;
    const [hx, hy] = headPos(380, GY - 40, 1, { sit: 1 });
    toon(t, 380, GY - 40, k(HE, { sit: 1, ra: [1.6 + sw, 2.3 + sw], la: [1.5 - sw, 2.2 - sw], mood: 'worry', look: [1, -6] }));
    controlBar(440, 300, s, t);
    strings([[hx - 10, hy - 60, 440], [515, 1255 - 160, 620], [500, 1250 - 170, 260]], s, 300);
    vignette(.65); grain();
  }],
  // He had inherited his beliefs, copied other people's ambitions, and accepted society's rules without ever asking why.
  [at('He', 1, 50.2), t => {
    anchors();
    camPath(t, [[A.he7, 420, 1050, 1.05], [A.copied, 430, 900, .82, 1.6], [A.why2 + .3, 430, 900, .8, 2.0]]);
    wallBG('#16181e', '#20232a'); floorBG();
    chair(380, GY);
    const [hx, hy] = headPos(380, GY - 40, 1, { sit: 1 }); const sw = Math.sin(t * 1.3) * .08;
    toon(t, 380, GY - 40, k(HE, { sit: 1, ra: [1.6 + sw, 2.3 + sw], la: [1.5 - sw, 2.2 - sw], mood: 'worry', look: [1, t > A.why2 - .3 ? -8 : -3] }));
    controlBar(440, 300, 1, t);
    strings([[hx - 10, hy - 60, 440], [515, 1095, 620], [500, 1080, 260]], 1, 300);
    // the hands that hold the strings: parents, then friends, then society
    ctx.save(); ctx.globalAlpha = .55 * prog(t, A.inherited - .2, .6); toon(t, -160, 520, k(DAD, { s: 1.3, a: 1, mood: 'calm', noShadow: 1 })); toon(t, 60, 520, k(MOM, { s: 1.25, mood: 'calm', noShadow: 1 })); ctx.restore();
    ctx.save(); ctx.globalAlpha = .55 * prog(t, A.copied - .2, .6); toon(t, 820, 520, k(GREY, { s: 1.3, flip: true, noShadow: 1, itemR: BAG() })); toon(t, 1020, 520, k(GREY, { s: 1.3, flip: true, col: '#7a4a3a', noShadow: 1 })); ctx.restore();
    if (t > A.accepted2 - .3) { ctx.save(); ctx.globalAlpha = .4 * prog(t, A.accepted2 - .3, .8); for (let i = 0; i < 9; i++) toon(t, -600 + i * 240, 300, k(GREY, { s: 1.0, noShadow: 1, flip: i > 4 })); ctx.restore(); }
    wash('rgba(10,12,20,.15)');
    vignette(.65); grain();
  }],
  // And the most frightening part? He couldn't remember when he had stopped thinking for himself.
  [at('And', 1, 57.6), t => {
    anchors();
    camPath(t, [[A.and2, 540, 1200, 1.1], [A.stopped, 660, 1120, 1.45, 2.0], [A.himself + .5, 670, 1100, 1.6, 1.2]]);
    wallBG('#16181e', '#20232a'); floorBG(); hangLamp(360, 560, t, .6, 900);
    // mirror: his reflection is the boy who used to ask why
    const MX = 720, MY = 760, MW = 320, MH = 620;
    rr(MX - MW / 2 - 16, MY - 16, MW + 32, MH + 32, 10); fillOut('#5a3e2e', 4);
    ctx.save(); rr(MX - MW / 2, MY, MW, MH, 6); ctx.clip(); ctx.fillStyle = '#1e2430'; ctx.fillRect(MX - MW / 2, MY, MW, MH); softGlow(MX, MY + 360, 300, .25, '150,176,226');
    const kidA = prog(t, A.frightening - .2, .8) * (1 - prog(t, A.stopped - .2, 1.4));
    toon(t, MX, MY + 640, k(HE, { flip: true, s: .62, mood: 'worry', a: 1 - kidA }));
    if (kidA > 0) toon(t, MX, MY + 640, k(KID, { flip: true, s: .5, mood: 'worry', talk: .6, a: kidA }));
    stroke('rgba(255,255,255,.08)', 30); line(MX - MW / 2 + 40, MY, MX - MW / 2 - 60, MY + 300);
    ctx.restore();
    toon(t, 470, GY + 80, k(HE, { s: 1.05, mood: 'worry', look: [2, -2] }));
    vignette(.7); grain();
  }],
  // This is called Social Conditioning — the process through which society shapes our beliefs, behaviours, and expectations until they begin to feel like our own.
  [at('This', 1, 62), t => {
    anchors();
    camPath(t, [[A.this1, 540, 1400, .8], [A.own + .4, 540, 1380, .9, 8]]);
    street(t, { lamps: [] });
    // a gate: colourful people walk in, everyone walks out the same grey
    rr(440, GY - 620, 200, 640, 8); fillOut('#2a2c34', 4); texture(.18); rr(460, GY - 560, 160, 580, 6); fillOut('#121318', 3);
    const COLS = ['#c4473a', '#3e6a8a', '#c9a24a', '#5a8a4a', '#8a4a7a', '#d07a3a'];
    for (let i = 0; i < 7; i++) {
      const p = ((t * .12 + i / 7) % 1), x = lerp(-400, 1500, p), inside = x > 440 && x < 640;
      if (inside) continue; const grey = x >= 640;
      toon(t, x, GY + 60, k(grey ? GREY : { top: 'shirt', col: COLS[i % 6], hair: ['short', 'curly', 'bun', 'long'][i % 4], hairCol: '#2b2420' }, { walk: t * 7 + i, s: .82, mood: grey ? (t > A.feel - .3 ? 'smile' : 'calm') : 'smile' }));
    }
    rr(430, GY - 640, 220, 40, 8); fillOut('#34363e', 3);
    vignette(.6); grain();
    titleCard('Social', 'CONDITIONING', prog(t, A.conditioning - .4, .6) * (1 - prog(t, A.remember2 - .6, .5)), 470);
  }],
  // Remember: "The most invisible prison is the one that makes you believe you're free."
  [at('Remember', 1, 72), t => {
    anchors();
    const out = eio(prog(t, A.invisible - .2, 2.6));
    camPath(t, [[A.remember2, 460, 1250, 1.5], [A.prison + 1.6, 540, 1200, .75, 2.6], [A.free + .4, 540, 1200, .72, .8]]);
    meadow(t);
    const walk = Math.sin(t * .8);
    toon(t, 480 + walk * 60, GY + 20, k(HE, { walk: t * 6, flip: Math.cos(t * .8) < 0, mood: 'smile', ra: [.4, .3], la: [-.3, -.2] }));
    glassCage(540, 500, 760, prog(t, A.prison - .4, .9), t);
    vignette(.5); grain();
  }],
  // If you want to become dangerously educated, then this Things Explained page is for you, so follow along.
  [at('If', 1, 76), t => {
    anchors();
    camPath(t, [[A.if1, 480, 1300, 1.3], [END() - .2, 560, 1250, .8, END() - A.if1 - .4]]);
    sunrise(t, () => { const w = prog(t, A.if1, 5); toon(t, lerp(300, 760, w), GY - 40, k(HE, { s: .9, walk: t * 6, mood: 'smile' })); });
    vignette(.45); grain();
  }],
]);
