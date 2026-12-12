// Reel 6 — Appeal to Authority (v2: literal per-line visuals)
const FL = 1600, YOU = '#4a5240', WHITE = '#d8d4ca', EXEC = '#26262b';
const CROWD = ['#3a3c42', '#5a4a5a', '#3e4a58', '#4a3e36'];
let A;
function anchors() { if (A) return; A = {
  millions: at('millions'), saw: at('saw'), ad: at('ad'), more: at('More'), smoke: at('smoke'), cigarette: at('cigarette'),
  doctors2: at('Doctors', 2), trust: at('trust'), lives: at('lives'), so1: at('So', 1), smoked: at('smoked'), how: at('how', 1), bad: at('bad'),
  very: at('Very'), turned: at('turned'), cigs: at('Cigarettes'), killing: at('killing'), tobacco: at('tobacco'), knew: at('knew'), sell: at('sell'), anyway: at('anyway'),
  borrow: at('Borrow'), authority1: at('authority', 1), this2: at('This', 2), believing: at('believing'), important: at('important'), said: at('said'),
  white: at('white'), title: at('title'), verified: at('verified'), famous: at('famous'), but: at('But'), wrong: at('wrong'), paid: at('paid'), they3: at('They', 3), outside: at('outside'), know: at('know'),
  real: at('real'), evidence1: at('evidence', 1), weak: at('weak'), badge2: at('badge', 2), so2: at('So', 2), experts2: at('experts', 2), agree: at('agree'), ask: at('ask'), two: at('two'),
  which: at('Which'), whats: at("what's"), evidence2: at('evidence', 2), because: at('Because', 2), lab: at('lab'), proof: at('proof') }; }

function steth(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke('#555', 5); ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-20, 60, 0, 70); ctx.quadraticCurveTo(20, 60, 18, 0); ctx.stroke(); circle(0, 78, 9); fillOut('#888', 2); ctx.restore(); }
function doctor(x, y, o = {}) { person(x, y, { coat: WHITE, long: true, ...o }); if (!o.a || o.a > .5) { const s = o.s || 1; steth(x + (o.flip ? -1 : 1) * 0, y - 300 * s, s); } }
function badgeIcon(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 40 : 48; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); fillOut('#3a7ac0', 3, INK); stroke('#fff', 8); ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-5, 14); ctx.lineTo(20, -12); ctx.stroke(); ctx.restore(); }
function diploma(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-60, -30, 120, 60, 8); fillOut('#f2eee4', 3, INK); stroke('#8a8a8a', 4); line(-40, -10, 40, -10); line(-40, 6, 20, 6); circle(36, 14, 12); fillOut('#c0504a', 2, INK); ctx.restore(); }
function star(x, y, r, col = '#e0b050') { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } ctx.closePath(); fillOut(col, 3, INK); }
function adPoster(t, n) { poster(540, 1000, 560, 420, () => { ctx.fillStyle = '#c9b48a'; ctx.fillRect(-280, -210, 560, 420); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 120, sc = n > 1 ? .55 : .8; person(x, 200, { s: sc, coat: WHITE, long: true, ra: [1.9, 2.5], itemR: () => cigarette(0, 0, 40, -.3, t, .8) }); } }); }
function lightRays(x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6 + T * .2; stroke('rgba(240,220,170,.5)', 6); line(x + Math.cos(an) * 80, y + Math.sin(an) * 80, x + Math.cos(an) * 120, y + Math.sin(an) * 120); } ctx.restore(); }

SEQ([
  // 1940s: millions of Americans saw this ad — "more doctors smoke [this brand] than any other cigarette"
  [0, t => {
    anchors();
    camPath(t, [[0, 540, 1350, .8], [A.ad, 540, 1160, 1.05, 1.0], [A.more + 1.2, 540, 1080, 1.2, 1.4]]);
    night(); stars(40, .5); buildings(1500, 3); ground(FL);
    const n = t < A.more ? 1 : 1 + Math.min(4, Math.floor((t - A.more) / .35));
    ctx.save(); ctx.globalAlpha = prog(t, A.saw - .3, .5); adPoster(t, n); rr(530, 1210, 20, 400, 3); fillOut('#3b302a'); ctx.restore();
    for (let i = 0; i < 9; i++) { const x = -60 + i * 150, w = eio(prog(t, A.millions - .3 + i * .08, 1.0)); person(x + (1 - w) * (i < 4 ? -300 : 300), FL + (i % 2) * 30, { s: .8, coat: CROWD[i % 4], walk: w < 1 ? t * 6 + i : null, la: w >= 1 ? [-1.0, -1.6] : undefined }); }
  }],
  // doctors — the people we trust with our lives
  [at('Doctors', 2), t => {
    anchors();
    camPath(t, [[A.doctors2, 480, 1300, 1.15], [A.lives, 540, 1320, 1.0, .8]]);
    room(FL, '#141518', '#1b1c20');
    bed(640, FL, 1.1, true);
    doctor(360, FL, { ra: [1.2, 1.4] });
    bubble(640, 1100, 180, 150, 640, 1190, prog(t, A.trust - .2, .3), () => iconHeart(0, 0, .8));
  }],
  // so if doctors smoked them, how bad could they be?
  [at('So', 1), t => {
    anchors();
    camPath(t, [[A.so1, 540, 1300, 1.0], [A.how, 600, 1320, 1.15, .7]]);
    room(FL, '#141518', '#1b1c20');
    ctx.save(); ctx.translate(-100, 0); adPoster(t, 1); ctx.restore();
    person(700, FL, { coat: YOU, flip: true, ra: [lerp(.12, 1.8, prog(t, A.how, .4)), 2.2], itemR: () => cigarette(0, 0, 44, -.4, t, prog(t, A.how, .5)) });
    bubble(720, 1110, 220, 160, 720, 1200, prog(t, A.smoked - .2, .3), () => { iconPerson(-55, 0, .9, WHITE); iconArrow(-15, 0, 25, 0, '#2a2a2e', 5); ctx.save(); ctx.globalAlpha = prog(t, A.bad, .3); iconCheck(70, 0, 26, 1); ctx.restore(); });
  }],
  // very bad, it turned out. cigarettes were killing people, and the tobacco companies knew — and sold them anyway
  [at('Very'), t => {
    anchors();
    camPath(t, [[A.very, 400, 1300, 1.05], [A.tobacco, 680, 1300, 1.05, .8]]);
    night(); stars(30, .4); ground(FL);
    // smoke turns into a skull
    const sk = prog(t, A.very, .8);
    person(300, FL, { coat: YOU, lean: lerp(0, .35, eio(prog(t, A.killing, .6))), a: 1 - .6 * prog(t, A.killing + .4, .5) });
    cigarette(380, FL - 330, 44, -.3, t, 1);
    ctx.save(); ctx.globalAlpha = sk; iconSkull(420, 1130 - sk * 40, 1.1); ctx.restore();
    // the company man with the report
    const e = eio(prog(t, A.tobacco - .3, .6));
    ctx.save(); ctx.globalAlpha = e; person(820, FL, { coat: EXEC, hat: 'top', long: true, flip: true, la: [-1.5, -2.0], itemL: () => iconDoc(0, -10, .55) });
    bubble(820, 1080, 200, 160, 820, 1180, prog(t, A.knew - .2, .3), () => { iconDoc(-40, 0, .75); iconSkull(40, 0, .7); });
    for (let i = 0; i < 6; i++) { const k = prog(t, A.sell + i * .15, .5); if (k > 0) coin(lerp(380, 780, eio(k)), FL - 200 - Math.sin(k * Math.PI) * 140, 18, k < 1 ? 1 : .8); }
    ctx.restore();
  }],
  // borrow someone's authority
  [at('Borrow'), t => {
    anchors();
    camPath(t, [[A.borrow, 540, 1300, 1.05]]);
    room(FL, '#141518', '#1b1c20');
    const g = eio(prog(t, A.borrow, 1.2));
    doctor(300, FL, {});
    lightRays(lerp(300, 780, g), lerp(1160, 1200, g), 1);
    ctx.save(); ctx.translate(lerp(300, 780, g), lerp(1160, 1200, g)); iconHalo(0, 0, .9); ctx.restore();
    person(780, FL, { coat: EXEC, hat: 'top', long: true, flip: true, ra: [1.3, 1.6], itemR: () => cigarette(0, 0, 44, -.3, t, .6) });
  }],
  // the appeal to authority fallacy: believing something is true just because an important-sounding person said it
  [at('This', 2), t => {
    anchors();
    camPath(t, [[A.this2, 540, 1300, 1.0], [A.important, 380, 1250, 1.1, .8], [A.said, 540, 1300, 1.0, .6]]);
    room(FL, '#141518', '#1b1c20');
    podium(300, FL, 1); person(300, FL - 40, { coat: EXEC, s: .9, ra: [1.4, 2.4] }); lightRays(300, 1190, prog(t, A.important - .2, .4));
    bubble(380, 1010, 200, 150, 330, 1110, prog(t, A.this2 + .3, .3), () => { iconDots(0, 0, t); });
    for (let i = 0; i < 3; i++) { const x = 640 + i * 150; person(x, FL, { s: .85, coat: CROWD[i], flip: true, lean: Math.sin(t * 5 + i) * .05 * prog(t, A.believing, .4) });
      bubble(x, 1150, 100, 90, x, 1220, prog(t, A.said - .2 + i * .1, .3), () => iconCheck(0, 0, 22, 1)); }
  }],
  // a white coat. a title. a verified badge. a famous face.
  [at('white'), t => {
    anchors();
    camPath(t, [[A.white - .3, 540, 1300, 1.1]]);
    room(FL, '#141518', '#1b1c20');
    const st = A.title, sv = A.verified, sf = A.famous;
    const coat = t < st ? WHITE : t < sv ? '#3e4a58' : t < sf ? '#4a3e36' : '#6a3a5a';
    person(540, FL, { coat, long: t < st, ra: [.3, .5], lean: breathe(t) });
    if (t < st) steth(540, FL - 300, 1);
    const pop = (tt) => prog(t, tt - .15, .3) * (1 - prog(t, tt + 1.0, .3) * .6);
    bubble(300, 1100, 180, 140, 440, 1220, pop(A.white), () => { person(0, 50, { s: .3, coat: WHITE, long: true }); });
    bubble(780, 1100, 200, 140, 640, 1220, pop(st), () => diploma(0, 0, 1));
    bubble(300, 900, 160, 140, 440, 1000, pop(sv), () => badgeIcon(0, 0, 1));
    bubble(780, 900, 160, 140, 640, 1000, pop(sf), () => star(0, 0, 44));
    if (t > sf) lightRays(540, 1250, prog(t, sf, .4) * .7);
  }],
  // but experts can be wrong. they can be paid. they can talk far outside what they actually know.
  [at('But'), t => {
    anchors();
    camPath(t, [[A.but, 540, 1300, 1.05], [A.they3, 540, 1250, .9, .6]]);
    room(FL, '#141518', '#1b1c20');
    doctor(540, FL, { ra: [lerp(.12, 1.5, prog(t, A.paid - .2, .3)), 1.9] });
    bubble(540, 1090, 180, 140, 540, 1180, prog(t, A.wrong - .3, .3) * (1 - prog(t, A.paid - .2, .3)), () => { iconDoc(0, 0, .75); iconX(0, 0, 30, prog(t, A.wrong, .3)); });
    for (let i = 0; i < 5; i++) { const k = prog(t, A.paid - .2 + i * .1, .4); if (k > 0) coin(lerp(1100, 640, eio(k)), FL - 260 - Math.sin(k * Math.PI) * 120, 18); }
    // his field (a circle) and a bubble drifting far outside it
    const o = prog(t, A.they3, .4);
    if (o > 0) { ctx.save(); ctx.globalAlpha = o; ctx.setLineDash([16, 12]); stroke('rgba(230,226,216,.5)', 4); circle(540, 1380, 300); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      const d = eio(prog(t, A.outside - .3, 1.2)); bubble(lerp(540, 900, d), lerp(1090, 860, d), 180, 140, 560, 1180, o, () => { jet(0, 10, .17, 0); }); }
  }],
  // a real expert shows you evidence. a weak argument just shows you the badge.
  [at('A', 1, 33.8), t => {
    anchors();
    camPath(t, [[A.real - .2, 300, 1300, 1.1], [A.weak, 780, 1300, 1.1, .8]]);
    room(FL, '#141518', '#1b1c20');
    doctor(300, FL, { ra: [2.0, 2.4] });
    bubble(300, 1080, 220, 170, 300, 1180, prog(t, A.evidence1 - .3, .3), () => { iconDoc(-40, 0, .8); stroke('#6a9a5a', 6); ctx.beginPath(); ctx.moveTo(20, 30); ctx.lineTo(45, 5); ctx.lineTo(65, 15); ctx.lineTo(90, -30); ctx.stroke(); });
    person(780, FL, { coat: EXEC, hat: 'top', long: true, flip: true, ra: [2.2, 2.6] });
    bubble(780, 1080, 180, 150, 780, 1180, prog(t, A.badge2 - .4, .3), () => badgeIcon(0, 0, 1.1));
  }],
  // so when someone says "experts agree", ask two questions: which experts? and what's the evidence?
  [at('So', 2), t => {
    anchors();
    camPath(t, [[A.so2, 540, 1300, 1.0], [A.which, 540, 1250, 1.05, .6]]);
    room(FL, '#141518', '#1b1c20');
    person(300, FL, { coat: EXEC, ra: [1.5, 2.2] });
    const lit = prog(t, A.experts2 - .2, .3);
    bubble(300, 1080, 260, 150, 300, 1180, lit, () => { for (let i = 0; i < 4; i++) iconPerson(-75 + i * 50, 0, .7, WHITE); iconCheck(0, 0, 30, prog(t, A.agree, .3)); });
    person(780, FL, { coat: YOU, flip: true, ra: [lerp(.12, 1.8, prog(t, A.ask, .4)), 2.2] });
    for (let q = 0; q < 2; q++) { const a = prog(t, A.two + q * .2, .3); bubble(700 + q * 170, 1050, 130, 120, 760, 1180, a, () => { if (q === 0 && t > A.which - .2) { iconMagnifier(0, 0, .55, -.5); } else if (q === 1 && t > A.whats - .2) { iconDoc(0, 0, .7); } else iconQuestion(0, 0, .8); }); }
    const m = prog(t, A.which, .4); if (m > 0) { ctx.save(); ctx.globalAlpha = m * (1 - prog(t, A.whats, .3)); iconMagnifier(lerp(260, 380, (t - A.which) / 1.2), 1080, .9, -.5); ctx.restore(); }
  }],
  // because a lab coat is not a proof
  [at('Because', 2), t => {
    anchors();
    camPath(t, [[A.because, 540, 1250, 1.0], [A.proof, 540, 1250, 1.1, 1.0]]);
    room(FL, '#141518', '#1b1c20');
    // coat on a hanger
    stroke('#8a8a8a', 6); line(300, 900, 300, 940); ctx.beginPath(); ctx.moveTo(220, 990); ctx.lineTo(300, 940); ctx.lineTo(380, 990); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(220, 990); ctx.lineTo(380, 990); ctx.lineTo(400, 1300); ctx.lineTo(200, 1300); ctx.closePath(); fillOut(WHITE); stroke('#9a968c', 4); line(300, 990, 300, 1300); steth(300, 1000, 1);
    ctx.save(); ctx.globalAlpha = prog(t, A.proof - .5, .3); stroke('#e6e2d8', 10); line(500, 1100, 580, 1100); line(500, 1140, 580, 1140); stroke('#c0504a', 10); line(560, 1070, 520, 1170); ctx.restore();
    ctx.save(); ctx.globalAlpha = prog(t, A.proof - .3, .3); iconDoc(780, 1120, 1.6); iconCheck(780, 1120, 40, 1); ctx.restore();
  }],
]);
