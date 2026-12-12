// Reel 2 — Ad Hominem (v2: literal per-line visuals)
const SEM = '#3e4a58', DOC = '#2a2a30', FL = 1600;
let A;
function anchors() { if (A) return; A = {
  disc: at('discovered'), save: at('save'), ignaz: at('Ignaz'), noticed: at('noticed'), women: at('women'), dying: at('dying'),
  doctors2: at('doctors', 1), handling: at('handling'), deliv: at('delivering'), his: at('His'), wash: at('Wash'), hands: at('hands'),
  the14: at('The', 1, 14), test: at('test'), attacked: at('attacked'), arrogant: at('arrogant'), foreign: at('foreign'), unstable: at('unstable'),
  asking: at('asking'), asked: at('asked'), thats: at("That's"), attacking: at('Attacking'), argument: at('argument'),
  sem2: at('Semmelweis', 2), lost: at('lost'), years: at('years'), died: at('died'), asylum: at('asylum'), only: at('Only'), science: at('science'), prove: at('prove'), right3: at('right', 2),
  you: at('You', 1, 32), young: at('young'), look: at('Look'), none: at('None'), point: at('point'), bad: at('bad'), right4: at('right', 3), good: at('good'), wrong: at('wrong'),
  judge: at('Judge'), idea: at('idea'), face: at('face') }; }
function lantern(x, y, glow = 1, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { const g = ctx.createRadialGradient(0, 0, 5, 0, 0, 200); g.addColorStop(0, `rgba(235,200,140,${.32 * glow})`); g.addColorStop(1, 'rgba(235,200,140,0)'); ctx.fillStyle = g; circle(0, 0, 200); ctx.fill(); }
  ctx.fillStyle = `rgba(235,205,150,${.15 + .8 * glow})`; rr(-7, -26, 14, 26, 3); ctx.fill(); ctx.restore(); }
function mother(x, y, s = 1, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); rr(-14, -46, 28, 46, 10); fillOut('#6a5a6a', 2); circle(0, -58, 11); fillOut(SKIN, 2); circle(10, -26, 9); fillOut('#d8d4ca', 2); ctx.restore(); }
const dirtyHand = k => () => { if (k > 0) { circle(0, 0, 12); ctx.fillStyle = `rgba(40,50,35,${.9 * k})`; ctx.fill(); } };
function arrowFly(x0, y0, x1, y1, k) { if (k <= 0) return; const m = Math.min(k, 1), x = lerp(x0, x1, m), y = lerp(y0, y1, m) - Math.sin(m * Math.PI) * 40; const an = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.translate(x, y); ctx.rotate(an); stroke('#8a7a5a', 5); line(-70, 0, 0, 0); ctx.fillStyle = '#c9c5bb'; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-10, -9); ctx.lineTo(-10, 9); ctx.fill(); stroke('#7a2e30', 4); line(-70, 0, -82, -10); line(-70, 0, -82, 10); ctx.restore(); }

SEQ([
  // Vienna 1847: a discovery that could save thousands of mothers
  [0, t => {
    anchors();
    camPath(t, [[0, 540, 1300, 1.0], [A.disc + .3, 540, 1180, 1.35, 1.6], [A.save + .2, 540, 1320, 1.0, 1.0]]);
    night(); stars(70); moon(860, 360); buildings(1500, 7, '#1b1c21', .2);
    ctx.fillStyle = '#202127'; ctx.fillRect(250, 900, 580, 600); stroke('#3a3d45', 4); ctx.strokeRect(250, 900, 580, 600);
    ctx.beginPath(); ctx.moveTo(230, 900); ctx.lineTo(540, 730); ctx.lineTo(850, 900); ctx.closePath(); fillOut('#25262c', 4, '#3a3d45');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { ctx.fillStyle = rnd(r * 5 + c + 3) < .6 ? 'rgba(216,201,160,.45)' : '#2a2c33'; ctx.fillRect(296 + c * 106, 960 + r * 150, 44, 80); }
    const d = eio(prog(t, A.disc - .2, .6)); ctx.fillStyle = `rgba(250,220,150,${.5 + .5 * d})`; ctx.fillRect(508, 1110, 44, 80); if (d > 0) iconBulb(530, 1050, .5 * d, d);
    ground(1500); snow(40, .5);
    const m = prog(t, A.save + .1, 1.4);
    for (let i = 0; i < 22; i++) mother(40 + (i % 11) * 100 + (i > 10 ? 50 : 0), 1600 + (i > 10 ? 70 : 0), 1.2, clamp(m * 3 - i * .1));
  }],
  // women dying after childbirth — doctors walk straight from the morgue to the maternity ward
  [at('Ignaz'), t => {
    anchors();
    const walk = eio(prog(t, A.deliv - .7, 1.6));
    camPath(t, [[A.ignaz, 640, 1300, 1.0], [A.women, 560, 1310, 1.08, .8], [A.doctors2 + .3, -260, 1320, 1.12, 1.0], [A.deliv - .7, -260, 1320, 1.12], [A.deliv + .9, 420, 1320, 1.08, 1.6]]);
    room(FL, '#16171b', '#1d1e22');
    ctx.fillStyle = '#101114'; ctx.fillRect(-760, -400, 640, FL + 400); stroke('#3a3d45', 4); line(-120, 0, -120, FL);
    rr(-520, FL - 170, 300, 26, 5); fillOut('#3a3c42'); rr(-500, FL - 144, 14, 144, 3); fillOut('#2c2e34'); rr(-254, FL - 144, 14, 144, 3); fillOut('#2c2e34');
    ctx.beginPath(); ctx.ellipse(-370, FL - 186, 140, 26, 0, 0, 7); fillOut('#8a8a86');
    const out = prog(t, A.dying, 1.6);
    for (let i = 0; i < 3; i++) { const x = 60 + i * 300; bed(x, FL, 1, true, 1); lantern(x + 170, FL - 160, 1 - clamp(out * 3 - i)); }
    person(980, FL, { coat: SEM, long: true, flip: true, lean: eio(prog(t, A.noticed, .6)) * .1 + breathe(t) });
    const bend = eio(prog(t, A.handling - .2, .4)) * (1 - eio(prog(t, A.deliv - .8, .3)));
    person(lerp(-370, 230, walk), FL, { coat: DOC, long: true, hat: 'top', walk: walk > 0 && walk < 1 ? t * 6 : null, lean: bend * .3,
      ra: [lerp(.2, 1.2, bend), lerp(.2, 1.3, bend)], la: [-.2, -.2], itemR: dirtyHand(1), itemL: dirtyHand(1) });
  }],
  // His solution was simple: wash your hands
  [at('His'), t => {
    anchors();
    camPath(t, [[A.his, 540, 1320, 1.15], [A.wash, 540, 1360, 1.4, .9]]);
    room(FL, '#16171b', '#1d1e22'); cone(540, -40, 60, 420, FL + 40, .16);
    basin(640, FL, 1.3, prog(t, A.wash, .3), t);
    const scrub = eio(prog(t, A.wash - .3, .4));
    const k = 1 - eio(prog(t, A.wash + .2, 1.2));
    const rub = Math.sin(t * 14) * .15 * scrub;
    person(470, FL, { coat: SEM, long: true, ra: [lerp(.2, 1.5, scrub) + rub, lerp(.2, 1.9, scrub)], la: [lerp(-.2, .9, scrub) - rub, lerp(-.2, 1.9, scrub)], itemR: dirtyHand(k), itemL: dirtyHand(k) });
    iconCheck(760, 1150, 40, k < .05 ? prog(t, A.hands + .5, .3) : 0);
  }],
  // the other doctors attack him, not his idea
  [at('The', 1, 14), t => {
    anchors();
    camPath(t, [[A.the14, 560, 1300, 1.0], [A.arrogant, 680, 1300, 1.08, .6], [A.asking, 540, 1300, 1.0, .6], [A.asked + .2, 420, 1300, 1.12, .6]]);
    room(FL, '#15161a', '#1c1d21'); cone(260, -40, 60, 330, FL + 40, .15);
    const turnAway = t > A.test && t < A.attacked, att = eio(prog(t, A.attacked, .3));
    shakeCam(t, A.attacked, .4, 8);
    person(250, FL, { coat: SEM, long: true, lean: -att * .08 + breathe(t), ra: [lerp(1.4, .3, att), lerp(2.4, .4, att)] });
    bubble(250, 1060, 250, 170, 260, 1196, prog(t, A.the14 + .1, .3) * (1 - prog(t, A.asked + .3, .3)), () => { iconHands(-30, 10, 1); iconDrop(-30, -52, .7); iconDrop(10, -40, .5); iconCheck(70, -10, 26, 1); });
    const icons = [(x, y) => iconCrown(x, y, 1), (x, y) => iconFlag(x, y, .9), (x, y) => iconSpiral(x, y, 1, t)];
    const wt = [A.arrogant, A.foreign, A.unstable];
    for (let i = 0; i < 3; i++) { const x = 620 + i * 160;
      person(x, FL, { coat: DOC, long: true, hat: 'top', flip: !turnAway, s: .95, lean: breathe(t, i), ra: [lerp(.12, 1.5, att), lerp(.1, 1.55, att)] });
      bubble(x, 1060, 150, 140, x + 6, 1190, prog(t, wt[i] - .1, .25) * (1 - prog(t, A.asking - .2, .3)), () => icons[i](0, 0)); }
    const q1 = prog(t, A.asking, .3) * (1 - prog(t, A.asked, .3));
    if (q1 > 0) { ctx.save(); ctx.globalAlpha = q1; iconMagnifier(330, 1030, .9, -.6); ctx.restore(); }
    const q2 = prog(t, A.asked, .3);
    if (q2 > 0) { ctx.save(); ctx.globalAlpha = q2; iconMagnifier(lerp(330, 250, eio(q2)), lerp(1030, 1230, eio(q2)), 1, -.6); ctx.restore(); }
  }],
  // ad hominem: attacking the person instead of the argument
  [at("That's"), t => {
    anchors();
    camPath(t, [[A.thats, 540, 1300, 1.0], [A.attacking, 600, 1300, 1.06, .8]]);
    room(FL, '#131417', '#1b1c20'); cone(300, -40, 60, 300, FL + 40, .14); cone(780, -40, 60, 300, FL + 40, .14);
    rr(290, FL - 260, 16, 260, 3); fillOut('#3b302a'); iconDoc(298, FL - 330, 1.3);
    person(780, FL, { coat: SEM, long: true, flip: true, la: [-.6, -2.2], ra: [.6, 2.2] });
    for (let i = 0; i < 7; i++) { const k = prog(t, A.attacking + i * .28, .35); arrowFly(-150, 1200 + i * 30, 700 + rnd(i) * 160, 1150 + rnd(i + 4) * 380, k); }
    iconCheck(298, FL - 460, 34, prog(t, A.argument, .4));
  }],
  // he lost his job; years later he died in an asylum
  [at('Semmelweis', 2), t => {
    anchors();
    camPath(t, [[A.sem2, 360, 1300, 1.05], [A.years + .3, 1500, 1260, 1.05, 1.4], [A.asylum + .3, 1500, 1200, 1.25, .8]]);
    night(); stars(50, .6);
    ctx.fillStyle = '#202127'; ctx.fillRect(-200, 700, 700, 900); stroke('#3a3d45', 4); ctx.strokeRect(-200, 700, 700, 900);
    const shut = eio(prog(t, A.lost + .5, .4));
    door(250, FL, 170, 400, 0, 0, '#2a2b30'); if (shut < 1) { ctx.fillStyle = 'rgba(235,205,150,.7)'; ctx.fillRect(250 + 170 * shut, 1200, 170 * (1 - shut), 400); }
    ctx.fillStyle = '#1c1d22'; ctx.fillRect(1250, 850, 520, 750); stroke('#3a3d45', 4); ctx.strokeRect(1250, 850, 520, 750);
    const lit = 1 - eio(prog(t, A.asylum + .4, .9));
    ctx.fillStyle = `rgba(235,205,150,${.15 + .6 * lit})`; ctx.fillRect(1460, 1000, 100, 140); stroke('#5a5c62', 6); for (let i = 1; i < 4; i++) line(1460 + i * 25, 1000, 1460 + i * 25, 1140);
    ground(FL); rain(.5);
    const w = eio(prog(t, A.lost + .3, 2.6));
    person(lerp(430, 1100, w), FL, { coat: SEM, long: true, lean: .18, walk: w > 0 && w < 1 ? t * 4 : null, a: 1 - prog(t, A.died - .3, .6), la: [-.05, -.05], ra: [.05, .05] });
  }],
  // only after his death did science prove he was right
  [at('Only'), t => {
    anchors();
    camPath(t, [[A.only, 540, 1300, 1.0], [A.prove, 540, 1260, 1.1, 1]]);
    room(FL, '#15161a', '#1c1d21'); cone(540, -40, 60, 420, FL + 40, .16);
    ctx.save(); ctx.translate(300, FL); rr(-80, -30, 160, 30, 6); fillOut('#3a3c42'); rr(-14, -250, 28, 220, 6); fillOut('#555a62'); ctx.save(); ctx.translate(0, -250); ctx.rotate(-.4); rr(-22, -110, 44, 120, 8); fillOut('#6a6e76'); ctx.restore(); ctx.restore();
    const v = prog(t, A.science - .2, .5);
    if (v > 0) { ctx.save(); ctx.globalAlpha = v; circle(700, 1160, 160); fillOut('#d8e0d0', 5); ctx.clip(); for (let i = 0; i < 16; i++) { const gx = 700 + Math.sin(t * .8 + i * 2.1) * 110, gy = 1160 + Math.cos(t * .7 + i * 1.3) * 110; ctx.beginPath(); ctx.ellipse(gx, gy, 16, 9, i, 0, 7); fillOut('#6a8a5a', 2.5, INK); } ctx.restore(); }
    basin(700, FL, 1, 1, t);
    iconCheck(840, 1400, 44, prog(t, A.right3, .4));
  }],
  // "too young", "look who's talking" — none of it answers the point
  [at('You', 1, 32), t => {
    anchors();
    camPath(t, [[A.you, 540, 1300, 1.0], [A.young, 640, 1300, 1.12, .6], [A.none, 420, 1300, 1.12, .7]]);
    room(FL, '#17181c', '#1e1f24'); cone(330, -40, 60, 330, FL + 40, .15); cone(780, -40, 60, 330, FL + 40, .15);
    person(330, FL, { coat: '#4a6a7a', s: .9, ra: [1.2, 1.9], lean: breathe(t) });
    const pt = eio(prog(t, A.look, .3));
    person(780, FL, { coat: '#3a3d36', flip: true, hat: 'top', ra: [lerp(.12, 1.5, pt), lerp(.1, 1.5, pt)] });
    bubble(330, 1090, 200, 160, 340, 1235, prog(t, A.you + .1, .3), () => iconBulb(0, 6, .9, 1));
    const fall = eio(prog(t, A.none + .2, .8));
    ctx.save(); ctx.translate(0, fall * 700); ctx.globalAlpha = 1 - fall;
    bubble(780, 1050, 220, 150, 780, 1190, prog(t, A.young - .25, .25) * (1 - prog(t, A.look - .1, .25)), () => { iconPerson(-20, 18, .8, '#4a6a7a'); iconArrow(50, -40, 50, 20); });
    bubble(780, 1050, 220, 150, 780, 1190, prog(t, A.look - .05, .25), () => { iconPerson(-40, 18, 1, '#4a6a7a'); iconArrow(80, 0, 20, 0); });
    ctx.restore();
    const p = prog(t, A.point - .1, .4); if (p > 0) { ctx.save(); ctx.globalAlpha = p; iconQuestion(470, 1060, 1.0, '#e6e2d8'); ctx.restore(); }
  }],
  // a bad person can still be right; a good person can still be wrong
  [at('A', 1, 36.5), t => {
    anchors();
    camPath(t, [[A.bad - .3, 300, 1300, 1.12], [A.good, 780, 1300, 1.12, .9], [A.wrong + .4, 540, 1320, 1.0, .6]]);
    room(FL, '#131417', '#1b1c20'); cone(300, -40, 60, 300, FL + 40, .15); cone(780, -40, 60, 300, FL + 40, .15);
    person(300, FL, { coat: '#2a2226' }); iconHorns(300, 1222, 1.2, prog(t, A.bad, .3));
    bubble(300, 1040, 170, 140, 310, 1170, prog(t, A.right4 - .2, .3), () => iconCheck(0, 0, 36, prog(t, A.right4, .4)));
    person(780, FL, { coat: '#6a7a8a', flip: true }); iconHalo(780, 1180, 1.2, prog(t, A.good, .3));
    bubble(780, 1040, 170, 140, 770, 1170, prog(t, A.wrong - .2, .3), () => iconX(0, 0, 34, prog(t, A.wrong, .4)));
  }],
  // judge the idea, not the face that said it
  [at('Judge'), t => {
    anchors();
    camPath(t, [[A.judge, 540, 1300, 1.0], [A.face, 560, 1260, 1.12, 1.0]]);
    room(FL, '#131417', '#1b1c20'); cone(540, -40, 60, 420, FL + 40, .18);
    const f = eio(prog(t, A.face - .2, .7));
    person(760, FL, { coat: '#3a3d36', flip: true, a: 1 - f * .75 });
    iconBulb(400, 1280, 1.6, 1);
    iconMagnifier(lerp(560, 420, eio(prog(t, A.idea - .3, .6))), 1290, 1.2, -.7);
    iconX(760, 1230, 50, prog(t, A.face, .4));
  }],
]);
