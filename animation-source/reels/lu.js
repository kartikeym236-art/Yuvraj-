// The Lucifer Effect — narrative scenes, no symbols.
let A;
function anchors() { if (A) return; A = {
  prison1: at('prison', 1), kind1: at('kind', 1), on: at('On'), director: at('director'), uniform: at('uniform'), keys: at('keys'), one1: at('one', 1), charge: at('charge'), obey: at('obey'),
  at1: at('At', 1), treated: at('treated'), but1: at('But', 1), laughing: at('laughing'), weak: at('weak'), told: at('told'), fear: at('fear'),
  slowly: at('Slowly'), changed1: at('changed', 1), he27: at('He', 1, 27), shouting: at('shouting'), then: at('Then'), humiliating: at('humiliating'), eventually: at('Eventually'), beg: at('beg'), mercy: at('mercy'),
  one2: at('One', 1, 35), asked: at('asked'), why: at('Why'), animals: at('animals'), before: at('before'),
  the2: at('The', 1, 40.3), looked: at('looked'), replied: at('replied'), job1: at('job', 1),
  but2: at('But', 1, 44), changed2: at('changed', 2), longer: at('longer'), kind2: at('kind', 2), job2: at('job', 2), saw2: at('saw', 2), control: at('control'),
  and2: at('And', 1, 54), believed: at('believed'), bad: at('bad'),
  psych: at('Psychologist'), stanford: at('Stanford'), assigned: at('assigned'), roles: at('roles'), disturbing: at('disturbing'),
  this2: at('This', 1, 67), lucifer: at('Lucifer'), ordinary1: at('ordinary', 1), cruel: at('cruel'), situations: at('situations'), authority: at('authority'), power: at('power'),
  sometimes: at('Sometimes'), monster: at('monster'), ordinary2: at('ordinary', 2), wrong: at('wrong'), if1: at('If') }; }

// ---------- cast ----------
const UNI = '#2c3442', PLAIN = '#5a4a36';
const CAP = hy => { ctx.beginPath(); ctx.arc(0, hy - 8, 31, Math.PI, 0); ctx.closePath(); fillOut('#20242c', 2.5); ctx.beginPath(); ctx.ellipse(22, hy - 8, 24, 6, 0, 0, 7); fillOut('#20242c', 2.5); stroke('#b8893a', 3); line(-22, hy - 14, 22, hy - 14); circle(-8, hy + 86, 6); fillOut('#b8893a', 2); };
const STRIPES = hy => { stroke('rgba(20,20,24,.45)', 5); for (const d of [80, 115, 150, 185]) line(-30, hy + d, 30, hy + d); };
const BATON = (r = 0) => () => { ctx.rotate(r); rr(-6, -10, 12, 112, 5); fillOut('#17181c', 2.5); };
const KEYS = () => { stroke('#c9a35a', 3); ctx.beginPath(); ctx.arc(0, 18, 12, 0, 7); ctx.stroke(); line(-4, 28, -8, 52); line(6, 28, 10, 50); line(-8, 46, -14, 46); line(10, 44, 16, 44); };
const CLOTH = () => { rr(-40, -6, 80, 34, 4); fillOut(UNI, 2.5); stroke('#b8893a', 2); line(-30, 4, 30, 4); };
const TRAY = () => { rr(-10, -10, 110, 14, 3); fillOut('#6a6a66', 2.5); circle(40, -18, 14); fillOut('#d8d2c2', 2); };
function kindMan(x, y, o = {}) { const ex = o.head; person(x, y, Object.assign({ s: .82, coat: PLAIN, pants: '#2a2622' }, o, { head: both(hair('#2a2622'), ex) })); }
function guard(x, y, o = {}) { const ex = o.head; person(x, y, Object.assign({ s: .82, coat: UNI, pants: '#1b1e26' }, o, { head: both(hair('#2a2622'), CAP, ex) })); }
function oldGuard(i, x, y, o = {}) { const ex = o.head; person(x, y, Object.assign({ s: .86, coat: i ? '#30363e' : '#2a3038', pants: '#1b1e26', lean: -.06 }, o, { head: both(hair(i ? '#1d1d21' : '#4a3a2e'), CAP, ex) })); }
function prisoner(i, x, y, o = {}) { const ex = o.head; person(x, y, Object.assign({ s: .74, coat: ['#6e6a5e', '#66625a', '#74705f'][i % 3], pants: '#4a473f' }, o, { head: both(STRIPES, ex) })); }
function director(x, y, o = {}) { person(x, y, Object.assign({ s: .92, coat: '#24252b', long: true, head: hy => { hair('#8a8a86', 1)(hy); stroke('#d8d4ca', 3); circle(18, hy - 2, 9); ctx.stroke(); } }, o)); }
const talk = (t, t0, t1) => (t > t0 && t < t1 && Math.sin(t * 17) > -.2) ? mouthO(.7 + .3 * Math.abs(Math.sin(t * 11))) : null;

// ---------- sets ----------
function bars(x0, x1, y0, y1, gap = 58, col = '#2a2a30') {
  for (let x = x0; x <= x1 + 1; x += gap) { stroke(OUT, 13); line(x, y0, x, y1); stroke(col, 7); line(x, y0, x, y1); }
  for (const y of [y0, y0 + (y1 - y0) * .18]) { rr(x0 - 10, y - 9, x1 - x0 + 20, 18, 3); fillOut(col, 3); }
}
function stoneWall(x0, x1, y0, y1, col = '#2a2a30') {
  ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  stroke('rgba(230,226,216,.07)', 3);
  for (let r = 0, y = y0; y < y1; r++, y += 70) { line(x0, y, x1, y); for (let x = x0 + (r % 2) * 70; x < x1; x += 140) line(x, y, x, Math.min(y + 70, y1)); }
}
// corridor of cells; inside(cx) draws whoever sits in each cell (behind the bars)
const CELLS = [-420, 60, 540, 1020];
function corridor(t, o = {}) {
  stoneWall(-2000, 3000, -1000, GY, o.wall || '#211f22');
  for (const [x, y1] of o.streaks || [[300, 1000], [780, 900]]) { stroke('rgba(150,176,226,.45)', 3); line(x, -200, x, y1); stroke('rgba(150,176,226,.1)', 14); line(x, -200, x, y1); }
  for (const cx of CELLS) { ctx.fillStyle = '#0f0f12'; ctx.fillRect(cx - 190, 980, 380, GY - 980); glow(cx, 1350, 260, .08, '150,176,226'); }
  ctx.fillStyle = '#1c1a1a'; ctx.fillRect(-2000, GY, 6000, 2000); stroke('rgba(230,226,216,.3)', 3); line(-2000, GY, 4000, GY);
  stroke('rgba(230,226,216,.06)', 4); for (let i = 0; i < 40; i++) { const x = -1600 + i * 120; line(x, GY, x - 320, GY + 520); }
  if (o.inside) CELLS.forEach((cx, i) => o.inside(cx, i));
  for (const cx of CELLS) bars(cx - 190, cx + 190, 980, GY + 6);
  for (const lx of o.lamps || [300, 780]) lantern(lx, 820, .9, t + lx, 240);
  if (o.red) tint(`rgba(120,20,16,${o.red})`);
}
function prisonExt(t, lit = 1) {
  navySky(GY - 260, 260, 380);
  for (const [px, py, hw, c] of [[-400, 760, 700, '#161d31'], [700, 600, 780, '#1d2640'], [1700, 780, 640, '#161d31']]) mountain(px, py, hw, c, GY - 380);
  stoneWall(-2500, 3500, 1000, GY, '#26262c');
  stroke('rgba(230,226,216,.3)', 4); line(-2500, 1000, 3500, 1000);
  for (let x = -2500; x < 3500; x += 90) { rr(x, 968, 50, 34, 2); fillOut('#26262c', 3); }
  // tower with sweeping light
  rr(1050, 560, 200, 440, 4); fillOut('#222228', 3); rr(1030, 520, 240, 50, 4); fillOut('#1c1c22', 3);
  rr(1120, 620, 60, 70, 4); fillOut(`rgba(246,206,110,${.85 * lit})`, 3);
  const sw = Math.sin(t * .5) * .5;
  ctx.save(); ctx.globalAlpha = .12 * lit; ctx.fillStyle = 'rgb(200,214,240)'; ctx.translate(1150, 600); ctx.rotate(.9 + sw);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-180, 1400); ctx.lineTo(180, 1400); ctx.closePath(); ctx.fill(); ctx.restore();
  // gate
  ctx.beginPath(); ctx.moveTo(360, GY); ctx.lineTo(360, 1180); ctx.quadraticCurveTo(540, 1020, 720, 1180); ctx.lineTo(720, GY); ctx.closePath(); fillOut('#0c0c0f', 5);
  ctx.save(); ctx.beginPath(); ctx.moveTo(360, GY); ctx.lineTo(360, 1180); ctx.quadraticCurveTo(540, 1020, 720, 1180); ctx.lineTo(720, GY); ctx.closePath(); ctx.clip();
  glow(540, 1400, 300, .18); bars(370, 710, 1060, GY, 56, '#2a2a30'); stroke(OUT, 10); for (const y of [1250, 1420]) line(360, y, 720, y); ctx.restore();
  lantern(320, 1200, .9, t, 0, lit); lantern(760, 1200, .9, t + 2, 0, lit);
  ctx.fillStyle = '#1a1b20'; ctx.fillRect(-3000, GY, 8000, 3000); stroke('rgba(230,226,216,.3)', 3); line(-3000, GY, 5000, GY);
  ctx.fillStyle = 'rgba(214,220,232,.16)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(-1400 + i * 110 + rnd(i) * 60, GY + 30 + rnd(i + 9) * 200, 50, 8, 0, 0, 7); ctx.fill(); }
}
function snow(t, a = .6) { ctx.save(); ctx.fillStyle = 'rgba(230,234,244,.8)'; for (let i = 0; i < 90; i++) { const x = -800 + ((rnd(i) * 2600 + t * (14 + rnd(i + 5) * 20)) % 2600), y = -400 + ((rnd(i + 40) * 2600 + t * (60 + rnd(i + 3) * 50)) % 2600); ctx.globalAlpha = a * (.4 + rnd(i + 8) * .6); circle(x, y, 2 + rnd(i + 2) * 3); ctx.fill(); } ctx.restore(); }

SEQ([
  // A quiet young man joined a prison as a guard. He was kind, respectful, and had never hurt anyone in his life.
  [0, t => {
    anchors();
    camPath(t, [[0, 560, 1200, .62], [A.kind1, 520, 1360, 1.05, 3.0], [A.on, 470, 1380, 1.3, 2.6]]);
    prisonExt(t);
    const w = prog(t, .2, 5.4);
    kindMan(lerp(-420, 380, w), GY + 40, { walk: w < 1 ? t * 7 : null, lean: .06, la: w >= 1 ? [-.1, -.05] : undefined, ra: w >= 1 ? [.1, .05] : undefined });
    pool(lerp(-420, 380, w), GY + 50, 160, 26, .18);
    snow(t, .5); vig(.7);
  }],
  // On his first day, the prison director gave him a uniform, a set of keys, and one simple instruction: "You're in charge of these prisoners now. Make sure they obey."
  [at('On'), t => {
    anchors();
    camPath(t, [[A.on, 540, 1300, .82], [A.uniform + .2, 600, 1340, 1.25, 1.4], [A.charge, 420, 1220, .95, 1.4], [A.obey + .5, 500, 1280, 1.05, 2]]);
    room(t, { wall: '#1c1814', streaks: [[620, 1150], [1000, 1250]] });
    windowView(60, 640, 380, 440, t, () => { ctx.save(); ctx.translate(250, 860); ctx.scale(.3, .3); ctx.translate(-540, -1300); prisonExt(t); ctx.restore(); });
    desk(780, GY, 400, true, t); chair(900, GY, -1);
    const giveU = A.uniform - .3, giveK = A.keys - .2, point = A.charge - .2;
    const dU = t > giveU && t < A.uniform + .5, dK = t > giveK && t < A.keys + .5, pt = prog(t, point, .5) * (1 - prog(t, A.obey + .3, .6));
    director(900, GY - 60, { sit: 1, flip: true,
      ra: pt > 0 ? [lerp(1.2, 2.4, pt), lerp(1.6, 2.5, pt)] : (dU || dK) ? [1.4, 1.5] : [1.2, 1.6], la: [1.1, 1.5],
      itemR: dU ? CLOTH : dK ? KEYS : null });
    const hasU = t >= A.uniform + .5, hasK = t >= A.keys + .5;
    kindMan(560, GY + 10, { lean: .04, ra: (t > A.uniform && t < A.uniform + .7) || (t > A.keys && t < A.keys + .7) ? [1.4, 1.5] : hasU ? [.6, 1.4] : [.1, .05], itemR: hasU ? CLOTH : null, la: hasK ? [.3, .7] : undefined, itemL: hasK ? KEYS : null, head: talk(t, 99, 99) });
    vig(.7);
  }],
  // At first, he treated everyone fairly. But soon, the other guards started laughing at him. They called him weak and told him prisoners only understood fear.
  [at('At', 1), t => {
    anchors();
    camPath(t, [[A.at1, 140, 1320, 1.25], [A.but1 + .6, 600, 1320, .9, 1.6], [A.weak, 900, 1300, 1.25, 1.4], [A.fear, 700, 1300, 1.05, 1.2]]);
    const hand = prog(t, A.treated - .2, .7) * (1 - prog(t, A.treated + 1.6, .6));
    corridor(t, { inside: (cx, i) => { if (i === 1) prisoner(0, cx - 30, GY - 20, { ra: [lerp(.2, 1.3, hand), lerp(.1, 1.4, hand)] }); if (i === 0) prisoner(1, cx + 40, GY - 10, { sit: 1, lean: .2 }); if (i === 2) prisoner(2, cx, GY - 20, { flip: true }); } });
    guard(260, GY + 90, { flip: true, ra: [lerp(.1, 1.45, hand), lerp(.05, 1.5, hand)], itemR: hand > .3 ? TRAY : null, lean: .08 });
    const laugh = prog(t, A.laughing - .3, .4), bang = t > A.fear - .4 && t < A.fear + .6 ? Math.abs(Math.sin((t - A.fear) * 12)) : 0;
    const jig = laugh > 0 ? Math.sin(t * 16) * .06 : 0;
    oldGuard(0, 820, GY + 110, { flip: true, lean: -.14 + jig, la: [.5, 1.8], ra: t > A.weak - .3 && t < A.told + .5 ? [1.7, 1.75] : [.6, 1.9], head: laugh > 0 && t < A.told ? mouthO(.8 + jig * 3) : talk(t, A.told, A.fear + .3) });
    oldGuard(1, 1020, GY + 100, { flip: true, lean: -.1 - jig, la: [.4, .8], ra: [lerp(.6, 2.6, bang), lerp(.4, 2.9, bang)], itemR: BATON(Math.PI), head: laugh > 0 && t < A.fear ? mouthO(.8) : null });
    vig(.72);
  }],
  // Slowly, he changed.
  [at('Slowly'), t => {
    anchors();
    camPath(t, [[A.slowly, 520, 1300, .95], [A.he27, 520, 1230, 1.45, 1.6]]);
    const red = .2 * prog(t, A.changed1 - .3, 1.2);
    corridor(t, { lamps: [780], streaks: [[300, 1000]], red });
    const lx = 300; rr(lx - 120, GY - 150, 240, 16, 3); fillOut('#3a2c22', 2.5); stroke(OUT, 7); line(lx - 100, GY - 134, lx - 100, GY); line(lx + 100, GY - 134, lx + 100, GY);
    const pick = prog(t, A.changed1 - .4, .8);
    if (pick < .5) { ctx.save(); ctx.translate(lx - 40, GY - 160); ctx.rotate(-Math.PI / 2); BATON(0)(); ctx.restore(); }
    guard(560, GY + 60, { flip: true, lean: lerp(.02, .3, pick) * (1 - prog(t, A.changed1 + .5, .6)) + .02, ra: pick < .5 ? [lerp(.1, 1.4, pick * 2), lerp(.05, 1.6, pick * 2)] : [lerp(1.4, .5, (pick - .5) * 2), lerp(1.6, .9, (pick - .5) * 2)], itemR: pick >= .5 ? BATON(-.3) : null });
    pool(560, GY + 70, 200, 36, .3);
    vig(.78);
  }],
  // He began shouting at prisoners.
  [at('He', 1, 27), t => {
    anchors();
    camPath(t, [[A.he27, 300, 1300, 1.1], [A.then, 200, 1320, 1.25, 1.6]]);
    const sh = t > A.shouting - .1 ? Math.sin(t * 40) * 4 : 0; ctx.translate(sh, 0);
    corridor(t, { red: .14, inside: (cx, i) => { if (i === 0) { prisoner(0, cx - 40, GY - 20, { lean: -.22, la: [2.6, 2.9], ra: [2.4, 3.0] }); prisoner(1, cx + 70, GY - 30, { lean: -.18, ra: [2.2, 2.8], flip: true }); } if (i === 1) prisoner(2, cx, GY - 20, { lean: -.2, la: [2.5, 2.9], ra: [2.6, 3.0] }); } });
    const raise = .5 + .5 * Math.sin(t * 6);
    guard(320, GY + 90, { flip: true, lean: .18, ra: [lerp(2.0, 2.6, raise), lerp(2.4, 3.0, raise)], itemR: BATON(Math.PI), head: talk(t, A.shouting - .1, A.then) });
    vig(.75);
  }],
  // Then he started humiliating them for small mistakes.
  [at('Then'), t => {
    anchors();
    camPath(t, [[A.then, 540, 1320, 1.15], [A.eventually, 600, 1300, 1.0, 3.0]]);
    corridor(t, { red: .16, inside: (cx, i) => { if (i < 3) prisoner(i + 1, cx + 40, GY - 20, { flip: i === 2, la: [.8, 1.6], ra: [.8, 1.5], lean: .1, a: .85 }); } });
    // prisoner on his knees scrubbing the corridor floor
    const sc = Math.sin(t * 9);
    prisoner(0, 470, GY + 140, { s: .78, sit: .9, lean: .75, ra: [1.0 + sc * .2, .9 + sc * .2], la: [.9, 1.0] });
    ctx.fillStyle = 'rgba(160,180,210,.18)'; ctx.beginPath(); ctx.ellipse(620, GY + 140, 130, 16, 0, 0, 7); ctx.fill();
    rr(300, GY + 90, 60, 50, 4); fillOut('#5a5a56', 2.5);
    guard(780, GY + 150, { flip: true, lean: -.08, la: [.6, 1.7], ra: [.5, 1.8], head: talk(t, A.humiliating - .2, A.mistakes ?? A.humiliating + 1.6) });
    vig(.74);
  }],
  // Eventually, he enjoyed watching them beg for mercy.
  [at('Eventually'), t => {
    anchors();
    camPath(t, [[A.eventually, 640, 1300, .95], [A.mercy + .4, 560, 1300, 1.2, 2.6]]);
    corridor(t, { red: .22, lamps: [780] });
    chair(900, GY + 120, -1);
    guard(905, GY + 60, { sit: 1, flip: true, lean: -.25, la: [.6, 1.0], ra: [1.0, 1.9], itemR: BATON(-.6) });
    pool(900, GY + 140, 260, 40, .3);
    const beg = prog(t, A.beg - .4, .6), w = Math.sin(t * 7) * .12;
    prisoner(0, 380, GY + 130, { s: .78, sit: .9, lean: .2, la: [2.2 + w, 2.6], ra: [2.3 - w, 2.7], flip: false, a: 1 });
    prisoner(1, 560, GY + 150, { s: .8, sit: .9, lean: .3 * beg, la: [lerp(.2, 2.3, beg), lerp(.1, 2.6, beg)], ra: [lerp(.2, 2.4, beg), lerp(.1, 2.7, beg)] });
    vig(.76);
  }],
  // One day, a prisoner asked him, "Why are you treating us like animals? You weren't like this before."
  [at('One', 1, 35), t => {
    anchors();
    camPath(t, [[A.one2, 300, 1300, .95], [A.why, 330, 1260, 1.45, 1.6], [A.before + .4, 360, 1280, 1.3, 1.2]]);
    corridor(t, { red: .08, inside: (cx, i) => { if (i === 1) prisoner(0, cx + 110, GY - 10, { s: .82, la: [2.3, 2.9], ra: [2.4, 3.0], lean: .1, head: talk(t, A.why - .1, A.before + .5) }); } });
    guard(500, GY + 90, { flip: true, la: [.3, .5], ra: [.3, .7], itemR: BATON(.2) });
    vig(.76);
  }],
  // The guard looked at him and replied, "I'm just doing my job."
  [at('The', 1, 40.3), t => {
    anchors();
    const leave = prog(t, A.job1 - .2, 1.6);
    camPath(t, [[A.the2, 420, 1260, 1.45], [A.replied, 470, 1240, 1.7, 1.2], [A.job1 + 1.2, 700, 1300, 1.2, 1.4]]);
    corridor(t, { red: .08, inside: (cx, i) => { if (i === 1) prisoner(0, cx + 110, GY - 10, { s: .82, la: [2.3, 2.9], ra: [2.4, 3.0], lean: .1 }); } });
    guard(lerp(500, 980, leave), GY + 90, { flip: leave === 0, walk: leave > 0 && leave < 1 ? t * 7 : null, lean: .02, ra: leave > 0 ? undefined : [.3, .7], itemR: BATON(.2), head: talk(t, A.replied + .4, A.job1 + .3) });
    vig(.76);
  }],
  // But deep inside, something had changed. He no longer saw himself as a kind man doing a difficult job. He saw himself as someone who had the right to control others.
  [at('But', 1, 44), t => {
    anchors();
    camPath(t, [[A.but2, 520, 1260, .95], [A.longer, 620, 1180, 1.35, 2.4], [A.saw2, 640, 1180, 1.45, .8], [A.control + .6, 620, 1220, 1.2, 1.6]]);
    room(t, { wall: '#1a1918', streaks: [[200, 1100], [1000, 1150]] });
    const MX = 620, MY = 760, MW = 380, MH = 640;
    rr(MX - MW / 2 - 18, MY - 18, MW + 36, MH + 36, 10); fillOut('#3a2c22', 4);
    ctx.save(); rr(MX - MW / 2, MY, MW, MH, 6); ctx.clip();
    ctx.fillStyle = '#16181e'; ctx.fillRect(MX - MW / 2, MY, MW, MH);
    const old = prog(t, A.longer - .2, .9) * (1 - prog(t, A.job2 - .2, .9)), now = prog(t, A.saw2 - .3, .8);
    if (now > 0) { glow(MX, MY + 300, 380, .35 * now, '190,60,40'); prisoner(0, MX - 110, MY + 650, { s: .42, sit: .9, la: [2.3, 2.7], ra: [2.4, 2.8], a: prog(t, A.control - .3, .6) }); prisoner(1, MX + 120, MY + 650, { s: .42, sit: .9, flip: true, la: [2.3, 2.7], ra: [2.4, 2.8], a: prog(t, A.control - .3, .6) }); }
    guard(MX + 20, MY + 700, { s: .62 + .08 * now, a: (1 - old) * (1 - .0), lean: -.06 * now, ra: [lerp(.3, 2.1, now), lerp(.5, 2.5, now)], itemR: BATON(now > .5 ? Math.PI : .2) });
    if (old > 0) { glow(MX, MY + 320, 300, .3 * old, '150,176,226'); kindMan(MX + 20, MY + 700, { s: .62, a: old }); }
    ctx.fillStyle = 'rgba(200,214,240,.06)'; ctx.beginPath(); ctx.moveTo(MX - MW / 2, MY); ctx.lineTo(MX - MW / 2 + 120, MY); ctx.lineTo(MX - MW / 2, MY + 240); ctx.closePath(); ctx.fill();
    ctx.restore();
    // the man at the mirror, back to us
    guard(360, GY + 120, { s: 1.0, ra: [.2, .3], la: [.3, .2] });
    rr(380, GY - 150, 420, 22, 4); fillOut('#3a3a40', 3);
    vig(.78);
  }],
  // And the frightening part? He never believed he had become a bad person.
  [at('And', 1, 54), t => {
    anchors();
    camPath(t, [[A.and2, 540, 1300, .9], [A.bad + .6, 560, 1300, 1.35, 3.6]]);
    corridor(t, { lamps: [780], red: .06 });
    chair(560, GY + 100, -1);
    const pol = Math.sin(t * 8);
    guard(565, GY + 40, { sit: 1, flip: true, lean: .32, la: [1.1, 1.5], ra: [1.0 + pol * .15, 1.6], head: null });
    ctx.beginPath(); ctx.ellipse(470, GY + 70, 38, 22, 0, 0, 7); fillOut('#121316', 2.5);
    pool(560, GY + 100, 300, 50, .38); glow(560, 1350, 340, .16);
    vig(.78);
  }],
  // Psychologist Philip Zimbardo explored this idea through the famous Stanford Prison Experiment, where assigned roles and the prison environment contributed to disturbing behaviour.
  [at('Psychologist'), t => {
    anchors();
    camPath(t, [[A.psych, 620, 1300, 1.0], [A.stanford - .4, 330, 1000, 1.5, 2.6]]);
    psychStudy(t, () => { ctx.save(); ctx.translate(300, 980); ctx.scale(.3, .3); ctx.translate(-540, -1300); corridor(t, { inside: (cx, i) => i === 1 && prisoner(0, cx, GY - 20) }); guard(300, GY + 90, { flip: true }); ctx.restore(); });
    vig();
    layer(prog(t, A.stanford - .2, .6), () => {
      const k = prog(t, A.assigned - .2, 1.2), d = prog(t, A.disturbing - .4, 1);
      camTo(lerp(540, 520, k), 1300, lerp(.85, 1.0, d));
      corridor(t, { red: .18 * d });
      for (let i = 0; i < 6; i++) {
        const g = i < 3, x0 = 120 + i * 150, x = g ? lerp(x0, 120 + i * 130 + 600 * 0, k) : lerp(x0, CELLS[1] + 280 + (i - 3) * 0 + (i - 3) * 160 - 40, k);
        const fx = g ? lerp(x0, 640 + i * 130, k) : lerp(x0, -40 + (i - 3) * 150, k);
        const y = g ? GY + 120 : lerp(GY + 120, GY - 10, k);
        folk(i, fx, y, .8, { a: 1 - k, ra: [.1, .05] });
        if (g) guard(fx, y, { s: .8, a: k, flip: true, ra: d > 0 ? [lerp(.2, 2.3, d), lerp(.1, 2.7, d)] : [.1, .05], itemR: d > 0 ? BATON(Math.PI) : null, head: d > .5 ? mouthO(.8) : null });
        else prisoner(i, fx, y, { s: .8, a: k, lean: -.2 * d, la: [lerp(.1, 2.5, d), lerp(.05, 2.9, d)] });
      }
      bars(CELLS[0] - 190, CELLS[0] + 190, 980, GY + 6); bars(CELLS[1] - 190, CELLS[1] + 190, 980, GY + 6);
      vig(.72);
    });
  }],
  // This is known as the Lucifer Effect: how ordinary people can become cruel when situations, authority, and power encourage harmful behaviour.
  [at('This', 1, 67), t => {
    anchors();
    camPath(t, [[A.this2, 540, 1340, .9], [A.cruel, 540, 1360, 1.05, 1.4], [A.authority + .4, 540, 1100, .62, 1.6]]);
    town(t, { lamps: [-260, 560, 1340] });
    const c = prog(t, A.cruel - .3, 1.0), au = prog(t, A.authority - .3, .9), pw = prog(t, A.power - .2, .6);
    if (au > 0) { ctx.save(); ctx.globalAlpha = .55 * au; director(540, GY - 40, { s: 3.2, coat: '#0b0c10', ra: [lerp(.2, 2.0, pw), lerp(.1, 2.3, pw)], itemR: pw > .3 ? KEYS : null }); ctx.restore(); }
    for (let i = 0; i < 5; i++) {
      const x = 60 + i * 230, y = GY + 90 + (i % 2) * 50, wk = t * 6 + i;
      folk(i + 1, x, y, .82, { a: 1 - c, walk: wk, flip: i % 2 === 1 });
      if (c > 0) guard(x, y, { s: .82, a: c, flip: i % 2 === 1, ra: [lerp(.2, 2.1, c), lerp(.1, 2.5, c)], itemR: BATON(Math.PI) });
    }
    tint(`rgba(120,20,16,${.22 * c})`);
    vig(.72);
  }],
  // Sometimes, evil doesn't need a monster. It only needs an ordinary person in the wrong situation.
  [at('Sometimes'), t => {
    anchors();
    camPath(t, [[A.sometimes, 540, 1260, .8], [A.ordinary2, 540, 1300, 1.25, 3.0], [A.wrong + .6, 540, 1320, 1.4, 1.4]]);
    const r = prog(t, A.wrong - .3, 1);
    corridor(t, { lamps: [540], streaks: [[300, 1000], [800, 950]], red: .16 * r });
    kindMan(540, GY + 60, { a: prog(t, A.monster + .2, 1) });
    pool(540, GY + 70, 220, 36, .35);
    // we end up looking at him through bars
    const bx = lerp(-900, 0, eio(r));
    if (r > 0) { ctx.save(); ctx.translate(bx, 0); bars(-200, 1300, 600, 2400, 150, '#1a1a1e'); ctx.restore(); }
    vig(.8);
  }],
  // If you want to master psychology, then this page is for you. So follow along.
  [at('If'), t => {
    anchors();
    camPath(t, [[A.if1, 520, 1320, 1.5], [END() - .2, 600, 1200, .75, END() - A.if1 - .4]]);
    sunrise(t, () => { const w = prog(t, A.if1, 4); kindMan(lerp(380, 760, w), GY - 120, { s: .8, walk: t * 8, lean: lerp(.1, -.02, w) }); });
    vig(.6);
  }],
]);
