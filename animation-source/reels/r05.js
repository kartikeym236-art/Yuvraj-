// Reel 5 — Bandwagon (v2: literal per-line visuals, Asch conformity experiment)
const FL = 1600, YOU = '#4a5240', ACT = '#3a3c42', DOC = '#3e4a58', WENT = '#7a5a3a';
const SEATS = [120, 260, 400, 540, 680, 820, 960], P = 5; // participant = seat 5
const BAR_H = [150, 200, 95]; // right-card lines; B (index 1) matches the reference
const CROWD = [ACT, '#5a4a5a', '#3e4a58', '#4a3e36'];
let A;
function anchors() { if (A) return; A = {
  showed: at('showed'), picture: at('picture'), three: at('three', 1), fourth: at('fourth'), obvious: at('obvious'), child: at('child'),
  trick: at('trick'), everyone1: at('Everyone', 1), actor: at('actor'), by: at('by'), wrong1: at('wrong', 1), real: at('real'), turn: at('turn'),
  three2: at('three', 2), went: at('went'), wrong2: at('wrong', 2), saw: at('saw'), chose: at('chose'), crowd: at('crowd', 1),
  instinct: at('instinct'), bandwagon: at('bandwagon'), everyone2: at('Everyone', 2), millions: at('Millions'), bought: at('bought'), good: at('good'),
  popularity: at('popularity'), proof: at('proof'), crowds: at('Crowds'), medicine: at('medicine'), science: at('science'), people3: at('people', 3),
  next: at('next'), feels: at('feels'), everyone3: at('everyone', 3), says: at('says'), ask: at('ask'), would: at('Would'), believe: at('believe'), alone: at('alone') }; }

// the Asch card: reference line left, three lines right; `pick` highlights a choice
function linesCard(x, y, s, a, o = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  rr(-330, -200, 300, 400, 10); fillOut('#d8d2c4', 4); rr(30, -200, 300, 400, 10); fillOut('#d8d2c4', 4);
  stroke(o.refHl ? `rgba(196,115,58,${.5 + .5 * o.refHl})` : '#1b1c20', 14); line(-180, 130, -180, 130 - 200);
  BAR_H.forEach((h, i) => { const g = o.grow == null ? 1 : clamp((o.grow - i * .33) * 3); if (g <= 0) return;
    stroke(o.pick === i ? (o.pickCol || '#c4733a') : '#1b1c20', 14); line(90 + i * 90, 130, 90 + i * 90, 130 - h * g); });
  if (o.check) iconCheck(180, 170, 30, o.check);
  ctx.restore();
}
// compact version for speech bubbles
function miniLines(pick, col) { BAR_H.forEach((h, i) => { stroke(i === pick ? col : '#2a2a2e', 10); line(-50 + i * 50, 34, -50 + i * 50, 34 - h * .4); }); }
function mask(x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.beginPath(); ctx.ellipse(0, 0, 30, 22, 0, 0, 7); fillOut('#c0504a', 3, INK); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(-12, -3, 7, 5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(12, -3, 7, 5, 0, 0, 7); ctx.fill(); ctx.restore(); }
function labRoom(t, o = {}) {
  room(FL, '#141518', '#1b1c20');
  linesCard(540, 980, .8, 1, {});
  rr(40, FL - 120, 1000, 22, 4); fillOut('#3b302a');
  SEATS.forEach((x, i) => { const isP = i === P;
    person(x, FL, { s: .62, coat: isP ? YOU : ACT, sit: 1, lean: isP ? (o.pLean || 0) : 0 });
    if (!isP) mask(x, FL - 300, o.mask || 0);
    if (!isP && o.say != null) { const k = i < P ? i : i - 1; bubble(x, FL - 420, 120, 110, x, FL - 340, prog(t, o.say + k * .38, .3), () => miniLines(2, '#c0504a')); }
  });
}
function wagon(x, y, ang, riders, t) {
  ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < riders; i++) mini(-150 + i * 70, -110, 1.6, CROWD[i % 4], SKIN, .6 + .4 * Math.sin(t * 5 + i));
  rr(-200, -120, 400, 90, 8); fillOut('#6a3a2e'); stroke('#d8b070', 4); line(-200, -90, 200, -90);
  for (const wx of [-130, 130]) { ctx.save(); ctx.translate(wx, -30); ctx.rotate(ang); circle(0, 0, 44); fillOut('#3b302a'); stroke('#8a7a5a', 4); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; line(-Math.cos(a) * 40, -Math.sin(a) * 40, Math.cos(a) * 40, Math.sin(a) * 40); } ctx.restore(); }
  ctx.restore();
}
function crowdRow(t, y, n, x0, dx, s, o = {}) { for (let i = 0; i < n; i++) person(x0 + i * dx, y, { s, coat: CROWD[i % 4], lean: o.nod ? Math.sin(t * 6 + i) * .04 : 0, ra: o.point ? [lerp(.12, 1.9, o.point), lerp(.1, 2.0, o.point)] : undefined, a: o.a ?? 1 }); }
const SIDE = [80, 230, 380, 700, 850, 1000];

SEQ([
  // 1951: a psychologist showed people a simple picture — three lines — which matches the fourth? obvious; a child could get it right
  [0, t => {
    anchors();
    camPath(t, [[0, 300, 1250, 1.15], [A.picture, 540, 1180, 1.05, .8], [A.obvious, 600, 1160, 1.15, .6], [A.child, 600, 1260, 1.0, .6]]);
    room(FL, '#141518', '#1b1c20');
    linesCard(540, 980, .8, prog(t, A.showed, .5), { grow: prog(t, A.three - .1, .9), refHl: clamp(prog(t, A.fourth - .2, .3) - prog(t, A.obvious, .3) * .6), pick: t > A.obvious - .1 ? 1 : -1, pickCol: '#6a9a5a', check: prog(t, A.obvious, .4) });
    const w = eio(prog(t, 0, 1.5));
    person(lerp(-60, 170, w), FL, { coat: DOC, walk: w < 1 ? t * 6 : null, ra: [lerp(.2, 2.0, prog(t, A.showed, .4)), 2.1], itemL: () => iconDoc(0, -10, .5) });
    ctx.save(); ctx.globalAlpha = prog(t, A.showed, .5); person(800, FL, { s: .9, coat: ACT, flip: true }); person(940, FL, { s: .9, coat: '#5a4a5a', flip: true }); ctx.restore();
    const c = eio(prog(t, A.child - .2, .5));
    if (c > 0) { person(lerp(1200, 650, c), FL, { s: .55, coat: '#6a7a4a', flip: true, walk: c < 1 ? t * 7 : null, ra: [1.8, 2.2] }); bubble(650, 1220, 160, 130, 650, 1300, prog(t, A.child + .3, .3), () => miniLines(1, '#6a9a5a')); }
  }],
  // but there was a trick: everyone else was an actor; one by one, out loud, they all gave the same wrong answer
  [at('But', 1), t => {
    anchors();
    camPath(t, [[A.trick - .5, 540, 1180, 1.0], [A.everyone1, 540, 1330, .95, .7], [A.by, 420, 1330, 1.0, .8], [A.wrong1, 640, 1330, 1.0, 2]]);
    labRoom(t, { mask: prog(t, A.actor - .2, .5), say: A.by - .2 });
    const q = prog(t, A.wrong1, .4); if (q > 0) { ctx.save(); ctx.globalAlpha = q; iconQuestion(SEATS[P], FL - 330, .7, '#e6e2d8'); ctx.restore(); }
  }],
  // the real participant's turn — about three out of four went along with the wrong answer at least once
  [at('When'), t => {
    anchors();
    const sw = eio(prog(t, A.three2 - .4, .6));
    camPath(t, [[A.real - .3, SEATS[P], 1350, 1.3], [A.turn, SEATS[P], 1320, 1.5, .8], [A.three2, 540, 1300, 1.0, .6]]);
    if (sw < 1) { ctx.save(); ctx.globalAlpha = 1 - sw; labRoom(t, { pLean: Math.sin(t * 3) * .03 }); cone(SEATS[P], 400, 50, 260, FL - 400, .22 * prog(t, A.real, .4));
      // everyone's eyes turn to the participant
      for (let i = 0; i < 6; i++) { const x = SEATS[i < P ? i : i + 1]; ctx.save(); ctx.globalAlpha *= prog(t, A.turn, .4); ctx.translate(x, FL - 300); ctx.scale(i < P ? 1 : -1, 1); iconArrow(-20, 0, 24, 0, '#e6e2d8', 4); ctx.restore(); }
      bubble(SEATS[P], FL - 440, 160, 130, SEATS[P], FL - 350, prog(t, A.turn + .2, .3), () => { miniLines(1, '#6a9a5a'); iconQuestion(70, -20, .4); });
      ctx.restore(); }
    if (sw > 0) { ctx.save(); ctx.globalAlpha = sw; room(FL, '#141518', '#1b1c20');
      for (let i = 0; i < 4; i++) { const x = 240 + i * 200, go = i < 3 ? eio(prog(t, A.went + i * .15, .6)) : 0;
        person(x + go * 30, FL, { coat: i < 3 && prog(t, A.three2 + i * .15, .3) > .5 ? WENT : YOU, lean: go * .18, s: .95 });
        bubble(x, 1060, 130, 120, x, 1150, prog(t, A.wrong2 - .2 + i * .1, .3), () => miniLines(i < 3 ? 2 : 1, i < 3 ? '#c0504a' : '#6a9a5a')); }
      ctx.restore(); }
  }],
  // they saw the truth. they chose the crowd.
  [at('They', 2), t => {
    anchors();
    camPath(t, [[A.saw - .3, 300, 1250, 1.1], [A.chose, 560, 1320, 1.0, .7]]);
    room(FL, '#141518', '#1b1c20');
    linesCard(300, 980, .55, 1, { pick: 1, pickCol: '#6a9a5a' });
    const m = prog(t, A.saw - .1, .4); if (m > 0) { ctx.save(); ctx.globalAlpha = m * (1 - prog(t, A.chose, .4)); iconMagnifier(320, 1000, 1.3, -.5); ctx.restore(); }
    crowdRow(t, FL, 4, 720, 110, .85, { nod: 1 });
    const c = eio(prog(t, A.chose, .9)), px = lerp(300, 620, c);
    person(px, FL, { coat: YOU, walk: c > 0 && c < 1 ? t * 6 : null, lean: c > 0 && c < 1 ? .1 : 0 });
    bubble(px, 1080, 160, 130, px, 1160, prog(t, A.saw, .3), () => { const s = prog(t, A.crowd - .3, .2) > .5; miniLines(s ? 2 : 1, s ? '#c0504a' : '#6a9a5a'); });
  }],
  // that instinct is exactly what the bandwagon fallacy exploits
  [at('That'), t => {
    anchors();
    const wx = lerp(-100, 760, eio(prog(t, A.instinct - .3, 2.6)));
    camPath(t, [[A.instinct - .4, 360, 1320, 1.0], [A.bandwagon + .6, 640, 1330, 1.0, 1.6]]);
    night(); stars(50, .6); ground(FL);
    wagon(wx, FL, (t - A.instinct) * 3, 5, t);
    const j = eio(prog(t, A.bandwagon - .2, .6));
    person(lerp(400, wx + 120, j), FL - Math.sin(j * Math.PI) * 220 - j * 110, { coat: YOU, la: [-2.4, -2.8], ra: [2.4, 2.8], walk: j < 1 ? t * 8 : null });
  }],
  // "everyone believes it, so it must be true" — "millions bought it, so it must be good"
  [at('Everyone', 2), t => {
    anchors();
    camPath(t, [[A.everyone2, 540, 1300, 1.0], [A.millions, 540, 1260, .85, .6]]);
    room(FL, '#141518', '#1b1c20');
    const m = eio(prog(t, A.millions - .2, .6));
    crowdRow(t, FL, 6, 60, 190, .8, { nod: 1 });
    for (let i = 0; i < 6; i++) bubble(60 + i * 190, FL - 400, 110, 100, 60 + i * 190, FL - 330, prog(t, A.everyone2 + i * .12, .3) * (1 - m), () => iconCheck(0, 0, 26, 1));
    if (m > 0) { ctx.save(); ctx.globalAlpha = m; for (let r = 3; r >= 0; r--) for (let i = 0; i < 14; i++) mini(-120 + i * 100 + (r % 2) * 50, 1250 - r * 60, 1.2 - r * .15, CROWD[(i + r) % 4], SKIN, 1); ctx.restore();
      bubble(540, 980, 240, 170, 540, 1090, prog(t, A.bought - .1, .3), () => { iconCart(-50, 0, .9); iconCheck(60, 0, 28, prog(t, A.good - .2, .3)); }); }
  }],
  // but popularity is not proof
  [at('But', 2), t => {
    anchors();
    camPath(t, [[A.popularity - .3, 540, 1250, .95]]);
    room(FL, '#141518', '#1b1c20');
    const tilt = -.32 * eio(prog(t, A.popularity, .6)) * (1 - 1.25 * eio(prog(t, A.proof - .2, .6)));
    balance(540, FL, tilt, 1, () => { for (let i = 0; i < 6; i++) iconPerson(-60 + (i % 3) * 60, -36 - Math.floor(i / 3) * 70, .8, CROWD[i % 4]); }, () => { ctx.save(); ctx.globalAlpha = prog(t, A.proof - .3, .3); iconDoc(0, -60, 1); iconCheck(0, -60, 22, 1); ctx.restore(); });
  }],
  // crowds have been wrong about medicine, about science, about people
  [at('Crowds'), t => {
    anchors();
    camPath(t, [[A.crowds, 540, 1300, .95]]);
    night(); stars(40, .5); ground(FL);
    crowdRow(t, FL, 7, 60, 160, .75, { point: prog(t, A.crowds, .4) });
    const items = [[A.medicine, 220, () => { rr(-22, -40, 44, 70, 8); fillOut('#7a8a9a', 3, INK); rr(-14, -52, 28, 14, 3); fillOut(INK, 1, INK); iconDrop(0, -4, .5); }],
      [A.science, 540, () => { ctx.beginPath(); ctx.ellipse(0, 20, 62, 14, 0, 0, 7); fillOut('#4a6a7a', 3, INK); iconSun(0, -26, .35, T); }],
      [A.people3, 860, () => { iconPerson(0, 10, 1.1, WENT); }]];
    items.forEach(([tt, x, f]) => { bubble(x, 1060, 220, 180, x, 1170, prog(t, tt - .2, .3), f); iconX(x, 1060, 56, prog(t, tt + .35, .4)); });
  }],
  // next time something feels true only because everyone says so
  [at('So', 1, 34), t => {
    anchors();
    camPath(t, [[A.next - .3, 540, 1300, 1.1], [A.everyone3, 540, 1300, .9, .8]]);
    room(FL, '#141518', '#1b1c20');
    const c = eio(prog(t, A.everyone3 - .4, .6));
    for (let i = 0; i < 6; i++) { const x = SIDE[i]; person(x, FL, { s: .85, coat: CROWD[i % 4], flip: i > 2, a: c });
      bubble(x, 1100, 110, 100, x, 1180, prog(t, A.says + i * .08, .3), () => iconCheck(0, 0, 24, 1)); }
    person(540, FL, { coat: YOU });
    bubble(540, 1050, 170, 140, 540, 1140, prog(t, A.feels - .2, .3), () => { iconCheck(-30, 0, 26, 1); ctx.save(); ctx.globalAlpha = .5 + .5 * Math.sin(t * 5); iconHeart(40, 0, .45); ctx.restore(); });
  }],
  // ask yourself: would I still believe this if I were alone?
  [at('ask'), t => {
    anchors();
    camPath(t, [[A.ask, 540, 1300, 1.0], [A.alone, 540, 1330, 1.2, 1.4]]);
    night(); stars(80, .8); ground(FL);
    const f = 1 - eio(prog(t, A.would, 1.4));
    if (f > 0) for (let i = 0; i < 6; i++) person(SIDE[i] + (i > 2 ? 1 : -1) * (1 - f) * 300, FL, { s: .85, coat: CROWD[i % 4], flip: i > 2, a: f });
    cone(540, 400, 40, 300, FL - 400, .2 * prog(t, A.would, .8));
    person(540, FL, { coat: YOU, ra: [lerp(.12, 2.4, prog(t, A.believe, .4)), 2.9], lean: breathe(t) });
    bubble(540, 1110, 220, 170, 540, 1200, prog(t, A.ask + .2, .3), () => { miniLines(1, '#6a9a5a'); ctx.save(); ctx.globalAlpha = prog(t, A.alone - .4, .3); iconQuestion(80, -10, .6); ctx.restore(); });
  }],
]);
