// The Monkey and the Crocodile — literal per-line visuals, river world
// World layout: left bank + jamun tree (x < 380), river (x 380..2500), far bank with the crocodiles' den (x > 2500)
const WY = 1520, BANK = 1470, HOME = 2700, BR = 1200; // water surface, near-bank top, den x, branch y
const MB = '#4a3a2e', MF = SKIN, CG = '#2f3a2e', CG2 = '#3e4b3b', WG = '#38432f', BERRY = '#6a4a78';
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
  move: at('move'), carefully: at('carefully'), sooner: at('sooner'), play: at('play'), follow: at('Follow'), lessons: at('lessons') }; }

// ---------------- world (noir: night palette, cream outlines, one muted accent) ----------------
function sky(t, k = 0) { // k darkens towards a heavier night
  { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, BG1); g.addColorStop(1, BG2); ctx.fillStyle = g; ctx.fillRect(-3000, -2000, 12000, 6000); } ctx.save(); stars(90, .8 - .3 * k, 1400); ctx.restore(); moon(860, 560, 46, 1 - .4 * k);
  // distant hills
  ctx.fillStyle = '#1b1d22'; ctx.beginPath(); ctx.moveTo(-3000, WY); for (let x = -3000; x <= 6000; x += 200) ctx.lineTo(x, WY - 120 - Math.sin(x * .003) * 70 - Math.sin(x * .011) * 25); ctx.lineTo(6000, WY); ctx.closePath(); ctx.fill();
  stroke('#2c2f36', 3); ctx.stroke();
  if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${.25 * k})`; ctx.fillRect(-3000, -2000, 9000, 6000); }
}
function river(t) {
  const g = ctx.createLinearGradient(0, WY, 0, WY + 700); g.addColorStop(0, '#1c2530'); g.addColorStop(1, '#0e1218');
  ctx.fillStyle = g; ctx.fillRect(-3000, WY, 9000, 1500);
  stroke('rgba(230,226,216,.16)', 3); for (let r = 0; r < 5; r++) { ctx.beginPath(); for (let x = -1500; x < 4500; x += 30) ctx.lineTo(x, WY + 30 + r * 70 + Math.sin(x * .015 + t * 1.6 + r * 2) * 7); ctx.stroke(); }
  // moon glitter on the water
  ctx.fillStyle = 'rgba(230,226,216,.18)'; for (let i = 0; i < 9; i++) { const w = 60 - i * 5 + Math.sin(t * 2 + i) * 10; ctx.fillRect(860 - w / 2, WY + 20 + i * 26, w, 4); }
}
function waterFront(t) { // translucent water drawn over submerged parts
  ctx.fillStyle = 'rgba(20,28,36,.78)'; ctx.fillRect(-3000, WY + 4, 9000, 1500);
  stroke('rgba(230,226,216,.55)', 3); ctx.beginPath(); for (let x = -1500; x < 4500; x += 30) ctx.lineTo(x, WY + 4 + Math.sin(x * .02 + t * 2) * 4); ctx.stroke();
}
function nearBank() { ctx.fillStyle = '#212328'; ctx.beginPath(); ctx.moveTo(-3000, BANK); ctx.lineTo(330, BANK); ctx.quadraticCurveTo(400, BANK + 10, 430, WY + 80); ctx.lineTo(430, 3000); ctx.lineTo(-3000, 3000); ctx.closePath(); ctx.fill(); stroke('#3a3d45', 3); ctx.stroke();
  stroke('#33363d', 3); for (let x = -1400; x < 320; x += 46) { line(x, BANK, x - 8, BANK - 26); line(x + 10, BANK, x + 16, BANK - 22); } }
function farBank() { ctx.fillStyle = '#212328'; ctx.beginPath(); ctx.moveTo(2550, WY + 60); ctx.quadraticCurveTo(2600, BANK, 2700, BANK - 10); ctx.lineTo(6000, BANK - 10); ctx.lineTo(6000, 3000); ctx.lineTo(2550, 3000); ctx.closePath(); ctx.fill(); stroke('#3a3d45', 3); ctx.stroke();
  // den: a dark mud cave
  ctx.beginPath(); ctx.ellipse(HOME + 260, BANK - 10, 300, 230, 0, Math.PI, 0); fillOut('#2a2c32'); ctx.fillStyle = '#0b0b0d'; ctx.beginPath(); ctx.ellipse(HOME + 260, BANK - 10, 150, 120, 0, Math.PI, 0); ctx.fill();
  stroke('#3a3d45', 5); for (let i = 0; i < 9; i++) { const x = 2600 + i * 40; line(x, BANK, x + Math.sin(i) * 20, BANK - 120 - (i % 3) * 30); } }
function tree(t, o = {}) {
  ctx.save(); const x = 160;
  ctx.beginPath(); ctx.moveTo(x - 50, BANK); ctx.lineTo(x - 30, 760); ctx.lineTo(x + 30, 760); ctx.lineTo(x + 55, BANK); ctx.closePath(); fillOut('#2c2622');
  // the long branch over the water
  ctx.lineCap = 'round'; stroke(OUT, 40); ctx.beginPath(); ctx.moveTo(x, BR + 40); ctx.quadraticCurveTo(x + 220, BR - 10, 560, BR); ctx.stroke(); stroke('#2c2622', 33); ctx.stroke(); stroke(OUT, 28); line(x, 980, x - 220, 900); stroke('#2c2622', 22); line(x, 980, x - 220, 900);
  const blobs = [[x, 680, 260], [x - 220, 780, 190], [x + 210, 760, 200], [x + 40, 520, 200], [x + 360, 1050, 140], [x + 470, 1110, 100]];
  for (const [bx, by, r] of blobs) { circle(bx, by, r); stroke(OUT, LW * 2); ctx.stroke(); }
  for (const [bx, by, r] of blobs) { ctx.fillStyle = '#1f2622'; circle(bx, by, r); ctx.fill(); }
  for (const [bx, by, r] of blobs) { ctx.fillStyle = '#262f29'; circle(bx - r * .2, by - r * .25, r * .6); ctx.fill(); }
  // berries — the one muted accent
  for (let i = 0; i < 46; i++) { const b = blobs[i % blobs.length]; if (o.picked && i < o.picked) continue; const a = rnd(i) * 7, r = rnd(i + 9) * b[2] * .8; const bx = b[0] + Math.cos(a) * r, by = b[1] + Math.sin(a) * r * .8; circle(bx, by, 10); fillOut(BERRY, 1.6, 'rgba(230,226,216,.6)'); }
  if (o.heart) { ctx.save(); ctx.globalAlpha = o.heart; iconHeart(x + 220, 820, 1.1 + .08 * Math.sin(t * 6)); ctx.restore(); }
  ctx.restore();
}
function cp(t, keys) { camPath(t, keys.map(k => [k[0], k[1], k[2] - 60, k[3] * 1.25, k[4]])); }
function world(t, o = {}) { sky(t, o.eve || 0); river(t); nearBank(); farBank(); tree(t, o); }

// ---------------- characters ----------------
function berry(x, y, s = 1) { ctx.fillStyle = BERRY; circle(x, y, 12 * s); ctx.fill(); stroke(OUT, 2); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; circle(x - 4 * s, y - 4 * s, 3 * s); ctx.fill(); }
function monkey(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.rot || 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const sit = o.sit ?? 0, by = -70 - (1 - sit) * 25, bob = o.bob || 0;
  // tail
  const dl = (w, f) => { stroke(OUT, w + 6); f(); stroke(MB, w); f(); };
  dl(11, () => { ctx.beginPath(); ctx.moveTo(-26, by + 20); ctx.bezierCurveTo(-90, by + 40, -110, by - 40, -80, by - 70 + Math.sin(T * 2) * 6); ctx.quadraticCurveTo(-60, by - 90, -66, by - 60); ctx.stroke(); });
  // legs
  dl(15, () => { if (sit) { line(-14, by + 30, 30, by + 40); line(30, by + 40, 34, by + 76); line(14, by + 30, 50, by + 30); line(50, by + 30, 52, by + 70); }
  else { const w = o.walk != null ? Math.sin(o.walk) * 14 : 0; line(-14, by + 30, -18 - w, 0); line(14, by + 30, 18 + w, 0); } });
  ctx.fillStyle = MB; ctx.beginPath(); ctx.ellipse(0, by, 40, 52, 0, 0, 7); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = MF; ctx.beginPath(); ctx.ellipse(6, by + 8, 24, 34, 0, 0, 7); ctx.fill();
  // arms: angle 0 = hanging down, + = forward/up
  const arm = (sx, a, item) => { const ex = sx + Math.sin(a) * 62, ey = by - 30 + Math.cos(a) * 62; dl(13, () => line(sx, by - 30, ex, ey)); ctx.fillStyle = MF; circle(ex, ey, 9); ctx.fill(); if (item) { ctx.save(); ctx.translate(ex, ey); item(); ctx.restore(); } };
  arm(-22, -(o.la ?? .3), o.itemL);
  // head
  const hy = by - 86 + bob; ctx.save(); ctx.translate(0, hy); ctx.rotate(o.tilt || 0);
  ctx.fillStyle = MB; circle(-40, -4, 15); ctx.fill(); circle(40, -4, 15); ctx.fill(); ctx.fillStyle = MF; circle(-40, -4, 8); ctx.fill(); circle(40, -4, 8); ctx.fill();
  ctx.fillStyle = MB; circle(0, 0, 40); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = MF; ctx.beginPath(); ctx.ellipse(-12, -6, 14, 15, 0, 0, 7); ctx.ellipse(12, -6, 14, 15, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(6, 14, 26, 18, 0, 0, 7); ctx.fill();
  const mood = o.mood || 'smile';
  ctx.fillStyle = INK; const eh = mood === 'scared' ? 7 : 5; ctx.beginPath(); ctx.ellipse(-10, -6, 4.5, eh, 0, 0, 7); ctx.ellipse(14, -6, 4.5, eh, 0, 0, 7); ctx.fill();
  if (mood === 'angry') { stroke(INK, 4); line(-20, -20, -4, -14); line(24, -20, 8, -14); }
  stroke(INK, 3.5); ctx.beginPath();
  if (mood === 'scared') { ctx.ellipse(8, 18, 7, 9, 0, 0, 7); } else if (mood === 'laugh') { ctx.moveTo(-6, 12); ctx.quadraticCurveTo(8, 34, 24, 12); ctx.closePath(); ctx.fillStyle = '#7a2e30'; ctx.fill(); }
  else if (mood === 'angry') { ctx.moveTo(-4, 22); ctx.quadraticCurveTo(8, 14, 22, 22); } else if (mood === 'chew') { const m = Math.abs(Math.sin(T * 9)) * 5; ctx.ellipse(8, 18, 9, 2 + m, 0, 0, 7); } else { ctx.moveTo(-4, 16); ctx.quadraticCurveTo(8, 26, 22, 16); }
  ctx.stroke(); ctx.restore();
  arm(22, o.ra ?? .3, o.itemR);
  ctx.restore();
}
// crocodile: side view facing right, origin at the waterline under its belly
function croc(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.rot || 0); ctx.lineJoin = 'round';
  const G = o.wife ? WG : CG, G2 = o.wife ? '#4a5a40' : CG2, mouth = o.mouth || 0, sw = Math.sin((o.swim ?? 0)) * .12;
  // tail
  ctx.save(); ctx.translate(-150, -10); ctx.rotate(sw); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(0, -36); ctx.quadraticCurveTo(-140, -30, -260, 0); ctx.quadraticCurveTo(-140, 20, 0, 30); ctx.closePath(); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = G2; for (let i = 0; i < 6; i++) { const px = -20 - i * 38; ctx.beginPath(); ctx.moveTo(px, -32 + i * 4); ctx.lineTo(px - 14, -50 + i * 5); ctx.lineTo(px - 26, -30 + i * 4); ctx.closePath(); ctx.fill(); } ctx.restore();
  // legs
  ctx.fillStyle = G; for (const lx of [-90, 70]) { ctx.save(); ctx.translate(lx, 26); ctx.rotate(Math.sin((o.swim ?? 0) + lx) * .4); rr(-14, 0, 28, 46, 10); ctx.fill(); stroke(OUT, LW); ctx.stroke(); ctx.restore(); }
  // body
  ctx.fillStyle = G; ctx.beginPath(); ctx.ellipse(0, -10, 185, 58, 0, 0, 7); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = '#4a4a3e'; ctx.beginPath(); ctx.ellipse(10, 22, 150, 22, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = G2; for (let i = 0; i < 8; i++) { const px = -140 + i * 36; ctx.beginPath(); ctx.moveTo(px, -62); ctx.lineTo(px + 12, -82); ctx.lineTo(px + 24, -62); ctx.closePath(); ctx.fill(); stroke(OUT, 2); ctx.stroke(); }
  // head
  ctx.save(); ctx.translate(160, -30);
  // lower jaw (rotates open)
  ctx.save(); ctx.rotate(mouth * .45); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(190, 10); ctx.quadraticCurveTo(205, 24, 180, 30); ctx.lineTo(0, 34); ctx.closePath(); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = '#f2eee4'; for (let i = 0; i < 6; i++) { const px = 40 + i * 24; ctx.beginPath(); ctx.moveTo(px, 10); ctx.lineTo(px + 7, 0); ctx.lineTo(px + 14, 10); ctx.closePath(); ctx.fill(); } ctx.restore();
  if (mouth > .05) { ctx.fillStyle = '#7a2e30'; ctx.beginPath(); ctx.moveTo(10, 4); ctx.lineTo(180, 8); ctx.lineTo(Math.cos(mouth * .45) * 180, Math.sin(mouth * .45) * 180 + 8); ctx.closePath(); ctx.fill(); }
  // upper jaw
  ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(-10, -40); ctx.quadraticCurveTo(60, -46, 200, -8); ctx.quadraticCurveTo(215, 4, 196, 10); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); stroke(OUT, LW); ctx.stroke();
  ctx.fillStyle = '#f2eee4'; for (let i = 0; i < 6; i++) { const px = 40 + i * 24; ctx.beginPath(); ctx.moveTo(px, 6); ctx.lineTo(px + 7, 18); ctx.lineTo(px + 14, 6); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = INK; circle(186, -10, 4); ctx.fill();
  // eye bump
  ctx.fillStyle = G; circle(20, -46, 24); ctx.fill(); stroke(OUT, LW); ctx.stroke(); ctx.fillStyle = '#d8d4ca'; circle(24, -50, 13); ctx.fill();
  const mood = o.mood || 'happy';
  ctx.fillStyle = INK; if (mood === 'shame') { stroke(INK, 4); ctx.beginPath(); ctx.arc(24, -46, 9, .2, Math.PI - .2); ctx.stroke(); } else { ctx.beginPath(); ctx.ellipse(28, -50, 4, mood === 'sly' ? 3 : 8, 0, 0, 7); ctx.fill(); }
  if (mood === 'sly' || mood === 'angry') { stroke(INK, 5); line(4, -70, 40, -58); }
  if (o.wife) { stroke(INK, 3); for (let i = 0; i < 3; i++) line(10 + i * 10, -62, 4 + i * 12, -76); ctx.fillStyle = '#a8667a'; for (let i = 0; i < 5; i++) { const a = i * 1.256; circle(-10 + Math.cos(a) * 12, -64 + Math.sin(a) * 12, 9); ctx.fill(); } ctx.fillStyle = '#c4733a'; circle(-10, -64, 7); ctx.fill(); }
  if (o.snout) { ctx.save(); ctx.translate(120, -30); o.snout(); ctx.restore(); }
  ctx.restore();
  ctx.restore();
}
function ripples(x, t, a = 1) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const k = (t * .8 + i / 3) % 1; stroke(`rgba(240,250,255,${.6 * (1 - k)})`, 4); ctx.beginPath(); ctx.ellipse(x, WY + 6, 120 + k * 260, 14 + k * 26, 0, 0, 7); ctx.stroke(); } ctx.restore(); }
function sparkles(x, y, t, a = 1, n = 5) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < n; i++) { const k = (t * 1.3 + i / n) % 1, an = i * 2.4; const px = x + Math.cos(an) * (40 + k * 60), py = y + Math.sin(an) * (30 + k * 40) - k * 40; ctx.save(); ctx.globalAlpha = a * (1 - k); ctx.translate(px, py); ctx.rotate(k * 3); stroke('#f6e08a', 5); line(-12, 0, 12, 0); line(0, -12, 0, 12); ctx.restore(); } ctx.restore(); }
function heartGlow(x, y, s, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, 5, x, y, 90 * s); g.addColorStop(0, 'rgba(255,170,190,.7)'); g.addColorStop(1, 'rgba(255,170,190,0)'); ctx.fillStyle = g; circle(x, y, 90 * s); ctx.fill(); iconHeart(x, y, s * (1 + .06 * Math.sin(t * 7))); ctx.restore(); }
const mIcon = (s = .35, mood) => monkey(0, 50, s, { sit: 1, mood });
const cIcon = (s = .22, o = {}) => croc(-10, 14, s, o);
function balloons(x, y, t) { const c = ['#7a2e30', '#c4733a', '#3e4a58']; for (let i = 0; i < 3; i++) { const bx = x + (i - 1) * 34, by = y - 30 + Math.sin(t * 3 + i) * 5; stroke(INK, 2); line(bx, by + 24, x, y + 40); ctx.fillStyle = c[i]; ctx.beginPath(); ctx.ellipse(bx, by, 18, 24, 0, 0, 7); ctx.fill(); stroke(INK, 2.5); ctx.stroke(); } }
function plate(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 10, 56, 16, 0, 0, 7); fillOut('#f2eee4', 3, INK); for (let i = 0; i < 6; i++) berry(-24 + (i % 3) * 22, 2 - Math.floor(i / 3) * 14, .9); ctx.restore(); }


SEQ([
  // on the bank of a river, a monkey lived in a jamun tree
  [0, t => {
    anchors();
    cp(t, [[0, 900, 1100, .55], [A.monkey1, 420, 1250, 1.0, 1.4], [A.jamun1, 330, 1180, 1.15, .8]]);
    world(t);
    const j = eio(prog(t, A.monkey1 - .4, .8));
    monkey(lerp(220, 430, j), BR - 16 - Math.sin(j * Math.PI) * 90, .9, { sit: j >= 1 ? 1 : 0, ra: j >= 1 ? 1.5 : .3, mood: 'smile', itemR: j >= 1 ? () => berry(0, 0) : null });
    sparkles(260, 820, t, prog(t, A.jamun1, .4) * (1 - prog(t, A.tree1 + .4, .4)));
    waterFront(t);
  }],
  // in that same river lived a huge crocodile
  [at('In', 1, 3), t => {
    anchors();
    const up = eio(prog(t, A.huge - .6, 1.0));
    cp(t, [[A.huge - .8, 700, 1350, 1.0], [A.croc1, 760, 1400, .85, .8]]);
    world(t);
    monkey(430, BR - 16, .9, { sit: 1, mood: t > A.croc1 ? 'scared' : 'smile', la: .2, ra: .2 });
    croc(lerp(980, 820, up), WY + lerp(120, 20, up), 1.25, { swim: t * 3, mood: 'happy' }); ripples(900, t, up);
    waterFront(t);
  }],
  // slowly, the monkey and the crocodile became close friends
  [at('Slowly'), t => {
    anchors();
    cp(t, [[A.slowly, 560, 1330, 1.05]]);
    world(t);
    const f = eio(prog(t, A.slowly, 2.4));
    croc(lerp(900, 650, f), WY + 20, 1.0, { swim: t * 2, mood: 'happy', mouth: .15 + .1 * Math.sin(t * 5) });
    monkey(lerp(330, 470, f), BR - 16, .9, { sit: 1, mood: 'smile', ra: lerp(.3, 1.6, prog(t, A.friends1 - .4, .4)) + .2 * Math.sin(t * 6) });
    bubble(560, 1090, 200, 140, 560, 1150, prog(t, A.friends1 - .4, .3), () => { iconHeart(0, 0, .8); });
    waterFront(t);
  }],
  // every day, the monkey picked sweet jamun berries and fed them to the crocodile
  [at('Every', 1), t => {
    anchors();
    cp(t, [[A.every1, 420, 1300, 1.05], [A.fed, 560, 1340, 1.1, .7]]);
    const days = prog(t, A.every1, .9); world(t, { picked: Math.floor(prog(t, A.picked, 1.5) * 8) });
    // sun arcs over: "every day"
    if (days < 1) { ctx.save(); ctx.globalAlpha = Math.sin(days * Math.PI); iconSun(lerp(-100, 1100, days), 620 - Math.sin(days * Math.PI) * 160, 1.4, t); ctx.restore(); }
    croc(700, WY + 20, 1.0, { swim: t * 2, mood: 'happy', mouth: prog(t, A.fed - .5, .3) * (1 - prog(t, A.fed + 1.4, .4)) * .9 });
    const pk = prog(t, A.picked - .2, .5);
    monkey(470, BR - 16, .9, { sit: 1, mood: 'smile', ra: pk > 0 && t < A.fed ? 2.6 : lerp(1.0, 1.6, prog(t, A.fed - .3, .3)), itemR: t < A.fed + .2 && pk > 0 ? () => berry(0, 0) : null });
    for (let i = 0; i < 5; i++) { const k = prog(t, A.fed - .1 + i * .22, .45); if (k > 0 && k < 1) berry(lerp(520, 880, k), lerp(BR - 40, WY - 40, k) - Math.sin(k * Math.PI) * 80); }
    sparkles(880, WY - 80, t, prog(t, A.fed + .4, .3) * (1 - prog(t, A.took - .6, .3)));
    waterFront(t);
  }],
  // one day the crocodile took some berries home to his wife
  [at('One'), t => {
    anchors();
    const sw = eio(prog(t, A.took, 2.6));
    const cx = lerp(700, HOME - 120, sw);
    cp(t, [[A.took - .4, 700, 1340, 1.0], [A.wife1, HOME - 40, 1320, .95, 2.0]]);
    world(t);
    croc(cx, WY + 20, 1.0, { swim: t * 6, mood: 'happy', snout: () => { for (let i = 0; i < 4; i++) berry(-20 + i * 22, -10 - (i % 2) * 14); } });
    if (sw > 0 && sw < 1) ripples(cx - 80, t, .7);
    const w = prog(t, A.wife1 - .5, .5); if (w > 0) { ctx.save(); ctx.globalAlpha = w; croc(HOME + 300, WY - 30, 1.0, { wife: true, flip: true, mood: 'happy', swim: 0 }); ctx.restore(); }
    waterFront(t);
  }],
  // "these are from my friend. look how sweet they are. that monkey has become a really good friend. he brings me berries like this every day."
  [at('These', 1), t => {
    anchors();
    cp(t, [[A.these1, HOME + 60, 1330, 1.15]]);
    world(t);
    croc(HOME - 100, WY + 20, 1.0, { swim: t, mood: 'happy', mouth: .2 + .15 * Math.abs(Math.sin(t * 8)) });
    croc(HOME + 300, WY - 30, 1.0, { wife: true, flip: true, mood: 'happy' });
    for (let i = 0; i < 5; i++) berry(HOME + 120 + i * 24, BANK - 8 - (i % 2) * 14);
    const pop = (a, b) => prog(t, a - .2, .3) * (1 - prog(t, b - .3, .3));
    bubble(HOME + 40, 1100, 230, 150, HOME + 40, 1350, pop(A.these1, A.look), () => { berry(-50, 0, 1.4); iconArrow(-20, 0, 20, 0, '#2a2a2e', 5); mIcon(.32); });
    bubble(HOME + 40, 1100, 230, 150, HOME + 40, 1350, pop(A.look, A.that1), () => { berry(-30, 6, 1.8); sparkles(-30, 0, t, 1, 4); iconHeart(55, 0, .5); });
    bubble(HOME + 40, 1100, 260, 150, HOME + 40, 1350, pop(A.that1, A.brings), () => { mIcon(.3); cIcon(.17); iconHeart(0, -46, .35); });
    bubble(HOME + 40, 1100, 260, 150, HOME + 40, 1350, pop(A.brings, A.his + .3), () => { mIcon(.3); for (let i = 0; i < 3; i++) berry(20 + i * 22, 10); iconSun(90, -30, .35, t); });
    waterFront(t);
  }],
  // his wife tasted them. they were very sweet.
  [at('His', 1, 24), t => {
    anchors();
    cp(t, [[A.his, HOME + 220, 1340, 1.35]]);
    world(t);
    croc(HOME - 100, WY + 20, 1.0, { swim: t, mood: 'happy' });
    const eat = prog(t, A.tasted - .2, .5);
    croc(HOME + 300, WY - 30, 1.0, { wife: true, flip: true, mood: t > A.very - .2 ? 'sly' : 'happy', mouth: eat > 0 && eat < 1 ? .8 : .1 + .1 * Math.abs(Math.sin(t * 10)) * prog(t, A.tasted + .3, .2) });
    for (let i = 0; i < 5; i++) { if (eat > .5 && i < 3) continue; berry(HOME + 120 + i * 24, BANK - 8 - (i % 2) * 14); }
    sparkles(HOME + 140, 1360, t, prog(t, A.very - .3, .3), 7);
    waterFront(t);
  }],
  // "if these berries are this sweet, and your friend eats them every day, imagine how sweet his heart must be."
  [at('And', 1, 27), t => {
    anchors();
    cp(t, [[A.and3, HOME + 120, 1320, 1.15]]);
    world(t, { eve: prog(t, A.imagine, 2) * .5 });
    croc(HOME - 100, WY + 20, 1.0, { swim: t, mood: 'happy' });
    croc(HOME + 300, WY - 30, 1.0, { wife: true, flip: true, mood: 'sly', mouth: .15 + .12 * Math.abs(Math.sin(t * 8)) });
    const p1 = prog(t, A.if1 - .2, .3) * (1 - prog(t, A.imagine - .3, .3));
    bubble(HOME + 160, 1090, 300, 160, HOME + 250, 1350, p1, () => { berry(-100, 0, 1.4); sparkles(-100, 0, t, 1, 3); iconArrow(-70, 0, -30, 0, '#2a2a2e', 5); ctx.save(); ctx.globalAlpha = prog(t, A.eats - .2, .3); mIcon(.32, 'chew'); iconSun(90, -20, .3, t); ctx.restore(); });
    const p2 = prog(t, A.imagine - .2, .3);
    bubble(HOME + 160, 1090, 260, 170, HOME + 250, 1350, p2, () => { mIcon(.36); heartGlow(4, -4, .32, t, prog(t, A.heart1 - .3, .3)); });
    waterFront(t);
  }],
  // "I don't care how you do it. I want that monkey's heart."
  [at('I', 1, 33.5), t => {
    anchors();
    const z = eio(prog(t, A.want - .2, 1.4));
    cp(t, [[A.dont - .3, HOME + 80, 1320, 1.1], [A.want, HOME + 260, 1360, 1.55, 1.4]]);
    world(t, { eve: .5 + .3 * z });
    croc(HOME - 100, WY + 20, 1.0, { swim: t, mood: t < A.want ? 'shame' : 'happy', rot: Math.sin(t * 20) * .006 * prog(t, A.dont, .3) });
    croc(HOME + 300, WY - 30, 1.0, { wife: true, flip: true, mood: 'angry', mouth: .1 + .2 * Math.abs(Math.sin(t * 7)) });
    ctx.fillStyle = `rgba(120,20,30,${.25 * z})`; ctx.fillRect(-3000, -2000, 9000, 6000);
    bubble(HOME + 230, 1120, 200, 150, HOME + 280, 1350, prog(t, A.want - .1, .3), () => heartGlow(0, 0, .65, t));
    for (let i = 0; i < 3; i++) { const k = (t * 1.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = prog(t, A.dont, .3) * (1 - prog(t, A.want, .3)) * (1 - k); iconDrop(HOME - 10 + i * 30, 1380 + k * 50, .45); ctx.restore(); }
    waterFront(t);
  }],
  // the next day the crocodile went to the monkey: "brother, your sister-in-law misses you a lot..."
  [at('The', 1, 36.8), t => {
    anchors();
    const sw = eio(prog(t, A.next - .2, 2.0)), cx = lerp(HOME - 160, 680, sw);
    cp(t, [[A.next - .2, HOME - 200, 1340, .9], [A.went + .4, 560, 1330, 1.0, 2.0], [A.brother1, 540, 1300, 1.1, .6]]);
    world(t); 
    croc(cx, WY + 20, 1.0, { flip: true, swim: t * 6, mood: 'sly', mouth: t > A.brother1 ? .15 + .12 * Math.abs(Math.sin(t * 8)) : 0 });
    if (sw > 0 && sw < 1) ripples(cx + 80, t, .7);
    monkey(470, BR - 16, .9, { sit: 1, mood: 'smile', ra: lerp(.3, 1.8, prog(t, A.went + .2, .4)) + .3 * Math.sin(t * 7) * prog(t, A.went + .2, .4) * (1 - prog(t, A.brother1, .3)) });
    bubble(700, 1090, 220, 150, 760, 1350, prog(t, A.misses - .3, .3), () => { cIcon(.2, { wife: true, flip: true }); heartGlow(60, -30, .3, t); });
    waterFront(t);
  }],
  // "last night I told her about our friendship, and she said, if he's such a good friend, bring him to meet me. so come with me today. she's throwing a party for you."
  [at('Last'), t => {
    anchors();
    cp(t, [[A.last, 580, 1310, 1.1]]);
    world(t); 
    croc(680, WY + 20, 1.0, { flip: true, swim: t, mood: 'sly', mouth: .15 + .12 * Math.abs(Math.sin(t * 8)) });
    monkey(470, BR - 16, .9, { sit: 1, mood: t > A.party - .2 ? 'laugh' : 'smile', ra: .4 + .9 * prog(t, A.party, .3) });
    const pop = (a, b) => prog(t, a - .2, .3) * (1 - prog(t, b - .3, .3));
    bubble(700, 1090, 260, 160, 760, 1350, pop(A.last, A.if2), () => { ctx.fillStyle = '#1e2240'; rr(-120, -56, 70, 100, 12); ctx.fill(); moon(-85, -20, 16); mIcon(.28); cIcon(.14); });
    bubble(700, 1090, 260, 160, 760, 1350, pop(A.if2, A.so1), () => { cIcon(.18, { wife: true, flip: true }); iconArrow(0, 0, 40, 0, '#2a2a2e', 5); mIcon(.28); });
    bubble(700, 1090, 260, 160, 760, 1350, prog(t, A.so1 - .2, .3), () => { mIcon(.3, 'laugh'); ctx.save(); ctx.globalAlpha = prog(t, A.party - .3, .3); balloons(70, -10, t); ctx.restore(); });
    waterFront(t);
  }],
  // the poor monkey trusted him, jumped straight onto the crocodile's back: "let's go. today we eat from her own hands."
  [at('The', 1, 49.5), t => {
    anchors();
    const j = eio(prog(t, A.jumped - .1, .7)), CX = 680;
    cp(t, [[A.poor - .2, 560, 1320, 1.1], [A.lets1, 700, 1360, 1.05, .6]]);
    world(t);
    const leave = eio(prog(t, A.today, 2.2));
    croc(CX + leave * 400, WY + 20, 1.0, { swim: t * 3, mood: 'sly', flip: false });
    const mx = lerp(470, CX + 20, j) + leave * 400, my = lerp(BR - 16, WY - 66, j) - Math.sin(j * Math.PI) * 160;
    monkey(mx, my, .9, { sit: j >= 1 ? 1 : 0, mood: t < A.jumped ? 'smile' : 'laugh', ra: t > A.lets1 - .1 ? 2.8 : .6, la: j > 0 && j < 1 ? 2.6 : .3 });
    bubble(560, 1090, 180, 140, 480, 1150, prog(t, A.trusted1 - .2, .3) * (1 - prog(t, A.jumped, .3)), () => { iconHeart(0, 0, .7); iconCheck(40, 30, 18, 1); });
    bubble(mx + 60, 1090, 220, 150, mx + 20, 1350, prog(t, A.today - .2, .3), () => { plate(0, 10, 1.3); });
    waterFront(t);
  }],
  // in the middle of the water, the crocodile told the truth: "your sister-in-law wants to eat your heart."
  [at('In', 1, 56), t => {
    anchors();
    cp(t, [[A.middle - .3, 1500, 1300, .6], [A.truth, 1600, 1360, 1.05, 1.2], [A.brother2, 1620, 1370, 1.2, .6]]);
    world(t);
    croc(1600, WY + 20, 1.0, { swim: t * (t < A.truth ? 3 : .6), mood: 'sly', mouth: t > A.brother2 ? .15 + .15 * Math.abs(Math.sin(t * 8)) : 0 });
    const shock = prog(t, A.heart3 - .2, .3);
    monkey(1620, WY - 66, .9, { sit: 1, mood: shock > .5 ? 'scared' : 'smile', la: shock * .4, ra: shock * .4, tilt: -shock * .1 });
    bubble(1800, 1150, 240, 160, 1800, 1400, prog(t, A.brother2 + .4, .3), () => { cIcon(.18, { wife: true, flip: true }); iconArrow(-10, 0, 30, 0, '#2a2a2e', 5); ctx.save(); ctx.globalAlpha = prog(t, A.eat2 - .2, .3); heartGlow(75, 0, .38, t); ctx.restore(); });
    waterFront(t);
  }],
  // the monkey was scared, but he didn't panic
  [at('The', 1, 64.3), t => {
    anchors();
    cp(t, [[A.scared - .3, 1620, 1360, 1.45]]);
    world(t);
    croc(1600, WY + 20, 1.0, { swim: t * .6, mood: 'sly' });
    const calm = prog(t, A.panic - .4, .6);
    monkey(1620 + Math.sin(t * 40) * 3 * (1 - calm), WY - 66, .9, { sit: 1, mood: calm > .5 ? 'smile' : 'scared', la: .3, ra: .3, tilt: (calm > .5 ? .05 : 0) });
    for (let i = 0; i < 3; i++) { const k = (t * 1.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - calm) * (1 - k) * prog(t, A.scared - .2, .3); iconDrop(1560 + i * 40, 1290 + k * 40, .4); ctx.restore(); }
    // a slow breath: a soft ring
    if (calm > 0) { ctx.save(); ctx.globalAlpha = calm * .5 * (1 - ((t * .6) % 1)); stroke('#f2eee4', 4); circle(1630, 1290, 50 + ((t * .6) % 1) * 90); ctx.stroke(); ctx.restore(); }
    waterFront(t);
  }],
  // he laughed: "that's all? why didn't you say so earlier? I left my heart back on the tree. for a fearless friend like you, it's yours. let's go back and get it."
  [at('He', 1, 66.5), t => {
    anchors();
    cp(t, [[A.laughed - .2, 1620, 1350, 1.2], [A.left, 1500, 1320, 1.0, .8]]);
    world(t);
    croc(1600, WY + 20, 1.0, { swim: t * .6, mood: t > A.left ? 'happy' : 'sly' });
    monkey(1620, WY - 66, .9, { sit: 1, mood: 'laugh', bob: Math.abs(Math.sin(t * 9)) * 6 * (1 - prog(t, A.left - .3, .3)), ra: lerp(.3, 2.2, prog(t, A.left, .3)), la: lerp(.3, 1.5, prog(t, A.yours - .3, .3)) });
    const pop = (a, b) => prog(t, a - .2, .3) * (1 - prog(t, b - .3, .3));
    bubble(1420, 1100, 220, 150, 1600, 1380, pop(A.thats2, A.left), () => { iconQuestion(-40, 0, .6); mIcon(.28, 'laugh'); });
    bubble(1420, 1100, 260, 170, 1600, 1380, pop(A.left, A.fearless), () => { rr(-58, -10, 16, 56, 3); ctx.fillStyle = '#5a3a24'; ctx.fill(); ctx.fillStyle = '#2e5a2e'; circle(-50, -24, 42); ctx.fill(); for (let i = 0; i < 5; i++) berry(-70 + i * 10, -40 + (i % 2) * 22, .6); heartGlow(50, -6, .38, t); });
    bubble(1420, 1100, 260, 160, 1600, 1380, prog(t, A.fearless - .2, .3), () => { heartGlow(-50, 0, .4, t); iconArrow(-10, 0, 30, 0, '#2a2a2e', 5); cIcon(.17, { mood: 'happy' }); });
    waterFront(t);
  }],
  // the crocodile fell for it and turned around
  [at('The', 1, 74.9), t => {
    anchors();
    const turn = eio(prog(t, A.turned1 - .3, .7)), back = eio(prog(t, A.turned1 + .3, 1.6));
    cp(t, [[A.fell - .2, 1500, 1330, 1.0], [A.turned1 + 1.6, 900, 1320, .8, 1.6]]);
    world(t);
    const cx = lerp(1600, 1000, back), fl = turn > .5;
    ctx.save(); ctx.translate(cx, WY + 20); ctx.scale(Math.cos(turn * Math.PI), 1); croc(0, 0, 1.0, { swim: t * 4, mood: 'happy' }); monkey(20, -86, .9, { sit: 1, mood: 'smile', flip: false, ra: .5 }); ctx.restore();
    ripples(cx, t, turn * (1 - back * .5));
    waterFront(t);
  }],
  // the moment they reached the riverbank, the monkey leapt onto the tree: "get lost, you cheat! I called you my friend. I trusted you. and you turned out to be this big a traitor."
  [at('And', 1, 77), t => {
    anchors();
    const ar = eio(prog(t, A.moment - .4, 1.4)), cx = lerp(1000, 680, ar);
    const lp = eio(prog(t, A.leapt - .2, .7));
    cp(t, [[A.moment - .2, 800, 1330, .9], [A.leapt + .4, 520, 1280, 1.1, .8], [A.cheat, 520, 1280, 1.15, .4]]);
    world(t);
    croc(cx, WY + 20, 1.0, { flip: true, swim: t * (ar < 1 ? 4 : 1), mood: t > A.cheat ? 'shame' : t > A.leapt ? 'angry' : 'happy', mouth: t > A.leapt && t < A.get ? .6 : 0 });
    const mx = lerp(cx - 20, 430, lp), my = lerp(WY - 66, BR - 16, lp) - Math.sin(lp * Math.PI) * 220;
    monkey(mx, my, .9, { sit: lp >= 1 ? 1 : 0, mood: lp >= 1 ? 'angry' : 'smile', ra: lp >= 1 ? 1.6 + .2 * Math.sin(t * 10) * prog(t, A.get, .2) : 2.4, la: lp > 0 && lp < 1 ? 2.6 : .3 });
    const pop = (a, b) => prog(t, a - .2, .3) * (1 - prog(t, b - .3, .3));
    bubble(740, 1090, 220, 150, 540, 1130, pop(A.get, A.called), () => { cIcon(.17, { mood: 'sly' }); iconArrow(40, 0, 90, 0, '#c0504a', 6); });
    bubble(740, 1090, 240, 150, 540, 1130, pop(A.called, A.traitor), () => { mIcon(.28); cIcon(.15); ctx.save(); ctx.translate(0, -44); iconHeart(0, 0, .4); stroke('#f2eee4', 5); line(0, -18, -4, 0); line(-4, 0, 4, 14); ctx.restore(); });
    bubble(740, 1090, 200, 150, 540, 1130, prog(t, A.traitor - .2, .3), () => { cIcon(.2, { mood: 'sly' }); iconX(0, 0, 44, prog(t, A.traitor, .4)); });
    waterFront(t);
  }],
  // the crocodile swam away in shame
  [at('The', 1, 86.5), t => {
    anchors();
    const sw = eio(prog(t, A.swam - .2, 2.4)), cx = lerp(680, 1500, sw);
    cp(t, [[A.swam - .3, 640, 1330, 1.0], [A.shame + .5, 1000, 1330, .9, 1.6]]);
    world(t, { eve: .3 });
    monkey(430, BR - 16, .9, { sit: 1, mood: 'smile', la: .2, ra: -.2 });
    croc(cx, WY + 40, 1.0, { swim: t * 2, mood: 'shame', rot: .06 });
    ripples(cx - 120, t, .5);
    waterFront(t);
  }],
  // these days there's a trap at every step. if you don't learn to move carefully, sooner or later, someone will play you.
  [at('These', 2), t => {
    anchors();
    cp(t, [[A.these2, 400, 1500, .85], [A.trap + .2, 240, 1500, 1.15, .8], [A.trap + 4.4, 760, 1500, 1.15, 4.2]]);
    sky(t); ground(1520);
    // a path with snap traps at every step
    const sp = (x) => { ctx.save(); ctx.translate(x, 1600); rr(-46, -12, 92, 12, 3); fillOut('#5a4632', 2, INK); stroke('#9a9a9a', 5); ctx.beginPath(); ctx.arc(0, -12, 36, Math.PI, 0); ctx.stroke(); for (let i = 0; i < 7; i++) line(-30 + i * 10, -12, -30 + i * 10, -24); ctx.restore(); };
    for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = prog(t, A.trap - .3 + i * .1, .3); sp(120 + i * 170); ctx.restore(); }
    // tiptoeing between them
    const w = prog(t, A.trap - .2, 4.6), px = lerp(40, 900, w);
    const puppet = prog(t, A.play - .4, .5);
    monkey(px, 1600 - Math.abs(Math.sin(w * 18)) * 30, 1, { mood: puppet > .5 ? 'scared' : 'smile', walk: t * 8, la: 1.2 + puppet * .8, ra: 1.2 + puppet * .8 });
    // "someone will play you": a hand with puppet strings
    if (puppet > 0) { ctx.save(); ctx.globalAlpha = puppet; const hx = px, hy = 1300; ctx.fillStyle = SKIN; rr(hx - 60, hy - 30, 120, 50, 18); ctx.fill(); stroke(INK, 3); ctx.stroke(); stroke('#efe9dc', 4); line(hx - 50, hy + 20, hx - 30, 1600 - 130); line(hx + 50, hy + 20, hx + 30, 1600 - 130); line(hx, hy + 20, hx, 1600 - 260); ctx.restore(); }
  }],
  // follow our page for more reels on life lessons
  [at('Follow'), t => {
    anchors();
    cp(t, [[A.follow, 400, 1260, 1.05]]);
    world(t, { eve: .2 });
    monkey(430, BR - 16, .9, { sit: 1, mood: 'laugh', ra: 2.6 + .35 * Math.sin(t * 9), la: .3 });
    bubble(520, 1090, 220, 150, 470, 1110, prog(t, A.follow, .3), () => { iconCheck(-40, 0, 26, 1); ctx.save(); ctx.translate(40, 0); stroke(INK, 5); ctx.beginPath(); ctx.arc(0, -6, 22, Math.PI, 0); ctx.lineTo(26, 18); ctx.lineTo(-26, 18); ctx.closePath(); ctx.fillStyle = '#e0b050'; ctx.fill(); ctx.stroke(); circle(0, 26, 6); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); });
    waterFront(t);
  }],
]);
