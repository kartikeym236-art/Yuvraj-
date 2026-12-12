// Reel 4 — Slippery Slope (v2: literal per-line visuals)
const FL = 1600, SPK = '#26262b', YOU = '#4a5240';
const sy = x => 1180 + x * .42; // slope height
const DX = [170, 370, 570, 770];
let A;
function anchors() { if (A) return; A = {
  retake: at('retake', 1), every: at('every', 1), nobody: at('nobody', 1), grades: at('grades'), collapse: at('collapse'), sounds: at('Sounds'), now: at('Now'), closer: at('closer'),
  guess: at('guess'), nobody2: at('Nobody', 2), proved: at('proved'), next1: at('next', 1), lined: at('lined'), pushed: at('pushed'), this: at('This'), slippery: at('slippery'),
  claims: at('claims'), small: at('small'), slide: at('slide'), disaster: at('disaster'), without: at('without'), why: at('why'), its: at("It's"), stopping: at('stopping'), change: at('change'),
  fear: at('fear'), faster: at('faster'), evidence1: at('evidence', 1), parents: at('Parents'), politicians: at('Politicians'), brain: at('brain'), iff: at('If', 2), fail: at('fail'), life: at('life'), over: at('over'),
  beat: at('beat'), evidence2: at('evidence', 2), most: at('Most', 1, 39), standing: at('standing') }; }
const ICONS = [() => iconDoc(0, 0, .75), () => { iconDoc(-18, 8, .6); iconDoc(0, 0, .6); iconDoc(18, -8, .6); }, () => { iconBook(0, 0, .8); iconX(0, 0, 26, 1); }, () => { iconGrade(0, 0, .75, 1); iconX(0, 0, 30, 1); }];
function slopeBG() { night(); stars(50, .6); ctx.fillStyle = '#24262c'; ctx.beginPath(); ctx.moveTo(-1200, sy(-1200)); ctx.lineTo(2200, sy(2200)); ctx.lineTo(2200, 3000); ctx.lineTo(-1200, 3000); ctx.closePath(); ctx.fill(); stroke('#3a3d45', 3); line(-1200, sy(-1200), 2200, sy(2200)); }
function domi(i, fall, a = 1, flat = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const x = DX[i]; ctx.translate(x, sy(x)); ctx.rotate(fall * 1.25); ctx.scale(1, 1 - flat * .85); rr(-26, -200, 52, 200, 8); fillOut('#2c2e34'); stroke('rgba(230,226,216,.6)', 2); line(-18, -100, 18, -100); ctx.fillStyle = OUT; circle(0, -150, 7); ctx.fill(); circle(0, -50, 7); ctx.fill(); ctx.restore(); }
function schoolAt(cr) { ctx.save(); const x = 980; ctx.translate(x, sy(x)); ctx.rotate(cr * .3); iconSchool(0, -10, 1.5, cr); ctx.restore(); }

SEQ([
  // "retake one test → every test → nobody studies → grades mean nothing → the whole system collapses"
  [0, t => {
    anchors();
    camPath(t, [[0, 360, 1250, 1.15], [A.every, 460, 1300, 1.05, .8], [A.grades, 640, 1380, 1.05, 1.0], [A.collapse, 820, 1450, 1.12, .8], [A.sounds + .2, 560, 1380, .9, .8], [A.closer, 470, 1330, 1.15, .7]]);
    slopeBG();
    const ts = [A.retake, A.every, A.nobody, A.grades];
    for (let i = 0; i < 4; i++) { const a = prog(t, ts[i] - .2, .35); domi(i, 0, a); bubble(DX[i] + 10, sy(DX[i]) - 300, 140, 130, DX[i] + 30, sy(DX[i]) - 222, a, ICONS[i]); }
    if (t > A.collapse - .4) schoolAt(eio(prog(t, A.collapse, .8)));
    // fear: thunder flash on "sounds scary"
    const fl = lightning(t, [A.sounds + .1]); if (fl > 0) { ctx.fillStyle = `rgba(230,230,240,${fl * .25})`; ctx.fillRect(-2000, -1000, 5000, 4000); }
    person(-40, sy(-40), { s: 1, coat: SPK, hat: 'top', long: true, ra: [1.3, 1.6], lean: breathe(t) });
    // look closer: the magnifier
    const m = prog(t, A.now - .1, .4); if (m > 0) { ctx.save(); ctx.globalAlpha = m; iconMagnifier(lerp(120, 280, eio(prog(t, A.closer, .8))), 1150, 1.1, -.5); ctx.restore(); }
  }],
  // every step is a guess; nobody proved one leads to the next
  [at('Every', 1, 10), t => {
    anchors();
    camPath(t, [[A.guess - .6, 470, 1320, 1.0], [A.proved, 470, 1330, 1.05, .8]]);
    slopeBG();
    for (let i = 0; i < 4; i++) domi(i, 0);
    schoolAt(0);
    for (let i = 0; i < 4; i++) { const x = (DX[i] + (DX[i + 1] ?? 980)) / 2; const y = sy(x) - 260;
      ctx.save(); ctx.globalAlpha = prog(t, A.guess - .2 + i * .12, .3); iconQuestion(x, y, .9, '#e6e2d8'); ctx.restore();
      ctx.save(); ctx.globalAlpha = prog(t, A.nobody2 + i * .2, .3); ctx.setLineDash([10, 10]); iconArrow(x - 60, y + 120, x + 50, y + 160, '#8a8a8a', 5); ctx.setLineDash([]); ctx.restore();
      iconX(x, y + 140, 24, prog(t, A.next1 - .2 + i * .1, .3)); }
  }],
  // they lined up fears like dominoes and pushed the first one
  [at('They'), t => {
    anchors();
    camPath(t, [[A.lined - .4, 380, 1300, 1.1], [A.pushed, 560, 1400, 1.0, .9]]);
    slopeBG();
    const pt = A.pushed + .2;
    for (let i = 0; i < 4; i++) { const k = eio(prog(t, pt + i * .28, .35)); domi(i, k, prog(t, A.lined - .3 + i * .12, .3)); }
    schoolAt(eio(prog(t, pt + 1.2, .6)));
    const push = eio(prog(t, A.pushed - .2, .3));
    person(lerp(-40, 40, push), sy(lerp(-40, 40, push)), { s: 1, coat: SPK, hat: 'top', long: true, ra: [lerp(.3, 1.4, push), lerp(.3, 1.5, push)] });
  }],
  // slippery slope: one small step slides all the way down to disaster — without showing why
  [at('This'), t => {
    anchors();
    const st = eio(prog(t, A.small - .1, .5)), sl = eio(prog(t, A.slide - .1, 1.8));
    const x = sl > 0 ? lerp(60, 900, sl) : lerp(-60, 60, st);
    camPath(t, [[A.this, 160, 1260, 1.1], [A.slide - .1, 160, 1260, 1.1], [A.disaster, 820, 1500, 1.05, 1.8], [A.why, 760, 1450, .95, .5]]);
    slopeBG();
    // disaster pit glowing at the bottom
    const g = ctx.createRadialGradient(1000, sy(1000), 10, 1000, sy(1000), 260); g.addColorStop(0, 'rgba(200,70,50,.65)'); g.addColorStop(1, 'rgba(200,70,50,0)'); ctx.fillStyle = g; circle(1000, sy(1000), 260); ctx.fill();
    ctx.save(); ctx.translate(x, sy(x)); ctx.rotate(.42 * (sl > 0 ? 1 : 0)); ctx.translate(-x, -sy(x));
    person(x, sy(x), { coat: YOU, walk: st > 0 && st < 1 ? t * 7 : null, lean: sl > 0 && sl < 1 ? -.3 : 0, la: sl > 0 ? [-2.4, -2.8] : undefined, ra: sl > 0 ? [2.4, 2.8] : undefined, a: 1 - prog(t, A.disaster + .4, .4) });
    ctx.restore();
    const q = prog(t, A.without, .3); if (q > 0) { ctx.save(); ctx.globalAlpha = q; iconQuestion(780, 1300, 1.6, '#e6e2d8'); ctx.restore(); }
  }],
  // it's a powerful tool for stopping change, because fear moves faster than evidence
  [at("It's"), t => {
    anchors();
    camPath(t, [[A.its, 540, 1300, 1.0], [A.fear, 540, 1320, 1.05, .6]]);
    night(); stars(60, .7); ground(FL);
    // a walker heading to a bright new path; a barrier drops
    const bar = eio(prog(t, A.stopping - .1, .4)) * (1 - prog(t, A.fear - .3, .3));
    const w = eio(prog(t, A.its, 1.2)) * (1 - 0);
    const ga = 1 - prog(t, A.fear - .3, .3);
    if (ga > 0) { ctx.save(); ctx.globalAlpha = ga; iconSun(900, 1300, 1.5, t); rr(640, FL - 220, 18, 220, 3); fillOut('#3b302a'); ctx.save(); ctx.translate(649, FL - 200); ctx.rotate(-1.3 * (1 - bar)); rr(0, -10, 300, 20, 6); fillOut('#7a2e30'); ctx.restore();
      person(lerp(160, 520, w), FL, { coat: YOU, walk: w < 1 ? t * 6 : null, lean: bar * -.1 }); ctx.restore(); }
    // fear races past evidence
    const r = prog(t, A.fear - .2, 3.2);
    if (r > 0) { const fx = lerp(-300, 1400, eio(r)), ex = lerp(-100, 420, r);
      ctx.save(); ctx.globalAlpha = prog(t, A.fear - .2, .3); person(ex, FL, { coat: '#3e4a58', walk: t * 3, itemR: () => iconDoc(0, -20, .5) });
      ctx.fillStyle = '#0a0a0c'; ctx.beginPath(); ctx.ellipse(fx, 1420, 160, 120, 0, 0, 7); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(fx - 120 - i * 60, 1420 + Math.sin(t * 9 + i) * 20, 70 - i * 10, 40, 0, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#c0504a'; circle(fx + 50, 1390, 10); ctx.fill(); circle(fx + 90, 1390, 10); ctx.fill(); ctx.restore(); }
  }],
  // parents use it; politicians use it; your own brain uses it: "fail this exam → my life is over"
  [at('Parents'), t => {
    anchors();
    camPath(t, [[A.parents, 300, 1300, 1.1], [A.politicians, 760, 1300, 1.1, .6], [A.brain - .2, 540, 1300, 1.0, .6]]);
    room(FL, '#141518', '#1b1c20');
    const chain = () => { for (let i = 0; i < 4; i++) iconDomino(-54 + i * 36, 26, .8, .3 + i * .15 * Math.max(0, Math.sin(T * 3))); };
    const p1 = 1 - prog(t, A.brain - .4, .4);
    ctx.save(); ctx.globalAlpha = p1;
    person(240, FL, { coat: '#5a4a5a', ra: [1.2, 1.6] }); person(380, FL, { s: .6, coat: '#4a6a7a' });
    bubble(260, 1060, 220, 150, 250, 1196, prog(t, A.parents, .3), chain);
    person(800, FL - 0, { coat: SPK, hat: 'top', flip: true, ra: [1.3, 1.7] }); podium(800, FL, 1);
    bubble(800, 1060, 220, 150, 800, 1196, prog(t, A.politicians, .3), chain);
    ctx.restore();
    // your own brain
    const b = prog(t, A.brain - .2, .4);
    if (b > 0) { ctx.save(); ctx.globalAlpha = b; chair(560, FL, 1); rr(620, FL - 160, 260, 18, 4); fillOut('#3b302a'); person(560, FL, { coat: YOU, sit: 1, la: [-1.6, -2.9], ra: [1.6, 2.9] }); ctx.restore();
      bubble(560, 1040, 340, 170, 560, 1196, prog(t, A.iff - .1, .3), () => { iconGrade(-110, 0, .8, 1); iconArrow(-60, 0, -10, 0); const o = prog(t, A.life - .2, .4); ctx.save(); ctx.globalAlpha = o; iconSkull(60, 0, .95); ctx.restore(); }); }
  }],
  // ask at every step: what's the evidence this leads to the next? — most of those dominoes aren't even standing
  [at('To', 1, 35), t => {
    anchors();
    camPath(t, [[A.beat - .3, 470, 1330, 1.0], [A.evidence2, 470, 1320, 1.08, .8], [A.standing, 560, 1360, .95, 1.0]]);
    slopeBG();
    const flat = eio(prog(t, A.most + .1, 1.4));
    for (let i = 0; i < 4; i++) domi(i, 0, 1, flat * (i === 0 ? .2 : 1));
    schoolAt(0);
    const mx = lerp(120, 840, eio(prog(t, A.evidence2 - .6, 2.4)));
    ctx.save(); ctx.globalAlpha = prog(t, A.beat - .2, .4) * (1 - prog(t, A.most + .4, .4)); iconMagnifier(mx, 1150, 1, -.5); ctx.restore();
    for (let i = 0; i < 3; i++) { const x = (DX[i] + DX[i + 1]) / 2; iconQuestion(x, sy(x) - 260, .8 * prog(t, A.evidence2 - .6 + i * .6, .3), '#e6e2d8'); }
    const me = eio(prog(t, A.beat, .9));
    person(lerp(-100, 40, me), sy(lerp(-100, 40, me)), { coat: YOU, walk: me > 0 && me < 1 ? t * 6 : null, ra: [lerp(.2, 1.4, prog(t, A.evidence2 - .6, .4)), 1.6] });
  }],
]);
