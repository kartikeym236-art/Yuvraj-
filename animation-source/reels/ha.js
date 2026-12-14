// The Halo Effect — narrative scenes, no symbols.
let A;
function anchors() { if (A) return; A = {
  teacher1: at('teacher', 1), two: at('two'), one1: at('One', 1), handsome1: at('handsome', 1), confident1: at('confident', 1), dressed1: at('dressed', 1), other: at('other'), quiet1: at('quiet', 1), poorly: at('poorly'), rarely: at('rarely'),
  one2: at('One', 2), submitted: at('submitted'), handsome2: at('handsome', 2), mistakes: at('mistakes'), quiet2: at('quiet', 2), almost: at('almost'), perfect: at('perfect'), answer: at('answer'),
  but1: at('But', 1), checked: at('checked'), gave: at('gave'), higher: at('higher'), marks: at('marks'),
  she2: at('She', 1, 23), believed1: at('believed', 1), intelligent: at('intelligent'), talented: at('talented'), meanwhile: at('Meanwhile'), lazy: at('lazy'), careless: at('careless'),
  weeks: at('Weeks'), strange: at('strange'), receiving: at('receiving'), opportunities: at('opportunities'), praise: at('praise'), attention: at('attention'), quiet4: at('quiet', 4), stopped: at('stopped'), nobody: at('nobody'), expected: at('expected'),
  but2: at('But', 2), truth: at('truth'), never: at('never'), judged1: at('judged', 1), fairly: at('fairly'), judged2: at('judged', 2), appearances: at('appearances'),
  and1: at('And', 1, 50.5), disturbing: at('disturbing'), genuinely: at('genuinely'), fair: at('fair'),
  psych: at('Psychologists'), halo: at('Halo'), its: at("It's"), positive: at('positive'), beauty: at('beauty'), confidence: at('confidence'), assume: at('assume'), everything1: at('everything', 1),
  sometimes: at('Sometimes'), really: at('really'), they2: at('They', 1, 66), like2: at('like', 2), judge: at('judge'), through: at('through'), if1: at('If') }; }

const SCARF = hy => { stroke('#7a2e30', 10); line(-18, hy + 36, 18, hy + 36); };
function handsome(x, y, o = {}) { const extra = o.head; person(x, y, Object.assign({ s: .8, coat: '#3e4658', pants: '#24262c', lean: -.04 }, o, { head: both(hair('#1d1d21', 1), SCARF, extra) })); }
function quiet(x, y, o = {}) { const extra = o.head; person(x, y, Object.assign({ s: .74, coat: '#4a3a2e', pants: '#2a2622', lean: .14 }, o, { head: both(hair('#3a2a1e'), patches, extra) })); }
function teacher(x, y, o = {}) { person(x, y, Object.assign({ s: 1.0, coat: '#3a3a40', long: true, hair: 'tail' }, o)); }
function seatH(x, o = {}) { chair(x, GY); handsome(x, GY - 34, Object.assign({ sit: 1, ra: [1.3, 1.7], la: [1.2, 1.6] }, o)); deskTop(x); }
function seatQ(x, o = {}) { chair(x, GY); quiet(x, GY - 26, Object.assign({ sit: 1, ra: [1.3, 1.7], la: [1.2, 1.6], lean: .25 }, o)); deskTop(x); }
function deskTop(x) { rr(x + 40, GY - 160, 170, 16, 3); fillOut('#3a2c22', 2.5); stroke(OUT, 7); line(x + 60, GY - 146, x + 60, GY); line(x + 190, GY - 146, x + 190, GY); stroke('#3a2c22', 3.5); line(x + 60, GY - 146, x + 60, GY); line(x + 190, GY - 146, x + 190, GY); }
function twoPapers(t, rh, rq, o = {}) {
  ctx.fillStyle = '#2a2420'; ctx.fillRect(-600, -600, 2400, 3200); stroke('rgba(230,226,216,.08)', 4); for (let i = 0; i < 12; i++) line(-200 + i * 140, 0, -200 + i * 140, 2000);
  pool(300, 1300, 420, 380, o.hl ?? .25); pool(790, 1300, 420, 380, o.ql ?? .25);
  paperSheet(300, 1300, 1.15, -.06, [-1, -1, 1, -1, -1, -1], { reveal: rh, circle: o.hc, good: 1, seed: 3 });
  paperSheet(790, 1300, 1.15, .05, [1, 1, 1, 1, 1, 1], { reveal: rq, circle: o.qc, good: 0, seed: 11 });
  if (o.qdark) { ctx.fillStyle = `rgba(8,10,18,${o.qdark})`; ctx.fillRect(560, 900, 480, 800); }
}

SEQ([
  // A teacher once had two students in her classroom.
  [0, t => {
    anchors();
    camPath(t, [[0, 520, 1300, .8], [A.two + .8, 480, 1360, 1.0, 2.0]]);
    classroom(t);
    teacher(1080, GY + 10, { flip: true, la: [-1.4, -1.6], ra: [.1, .05] });
    seatQ(-80); seatH(380);
    vig(.68);
  }],
  // One was handsome, confident, and always dressed perfectly. The other was quiet, poorly dressed, and rarely spoke.
  [at('One', 1), t => {
    anchors();
    camPath(t, [[A.one1, 470, 1400, 1.7], [A.dressed1 + .4, 450, 1380, 1.9, 1.6], [A.other + .5, 20, 1420, 1.8, .9], [A.rarely + .6, 0, 1430, 2.0, 1.6]]);
    classroom(t);
    glow(420, 1330, 380, .3);
    seatQ(-80, { lean: .32 }); seatH(380, { lean: -.06, ra: [1.0, 1.2] });
    ctx.fillStyle = `rgba(8,10,20,${.3 * prog(t, A.other, .6)})`; ctx.fillRect(-500, 0, 700, 2400);
    vig(.7);
  }],
  // One day, both students submitted an assignment. The handsome student had made several mistakes, while the quiet student had written an almost perfect answer.
  [at('One', 2), t => {
    anchors();
    camPath(t, [[A.one2, 600, 1320, .85]]);
    classroom(t);
    desk(1000, GY, 380, true, t); chair(1120, GY, -1); teacher(1130, GY - 60, { sit: 1, flip: true, ra: [1.2, 1.6], la: [1.1, 1.5] });
    const w = prog(t, A.one2 + .2, 1.6), back = prog(t, A.submitted + .4, 1.0);
    const hx = lerp(lerp(380, 760, w), 380, back), qx = lerp(lerp(-80, 640, w), -80, back);
    quiet(qx, GY + 6, { walk: w > 0 && w < 1 || back > 0 && back < 1 ? t * 8 : null, flip: back > 0, ra: [lerp(.1, 1.3, w * (1 - back)), .3] });
    handsome(hx, GY + 6, { walk: w > 0 && w < 1 || back > 0 && back < 1 ? t * 8 + 1 : null, flip: back > 0, ra: [lerp(.1, 1.3, w * (1 - back)), .3] });
    if (w >= 1) for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate(960 + i * 60, GY - 176); ctx.scale(1, .35); rr(-34, -44, 68, 88, 2); fillOut('#e6e0d0', 2); ctx.restore(); }
    vig(.68);
    layer(prog(t, A.handsome2 - .3, .4), () => { camPath(t, [[A.handsome2, 540, 1300, 1.0]]); twoPapers(t, prog(t, A.mistakes - .5, .8), prog(t, A.almost - .4, .8), { hl: .3, ql: .1 + .25 * prog(t, A.almost - .4, .5) }); vig(.68); });
  }],
  // But when the teacher checked their papers, she gave the handsome student higher marks.
  [at('But', 1), t => {
    anchors();
    camPath(t, [[A.but1, 980, 1390, 1.5], [A.checked + .5, 1000, 1400, 1.7, 1.2]]);
    classroom(t, { lamps: [1000] });
    desk(1000, GY, 380, true, t); chair(1120, GY, -1);
    const look = Math.sin(t * 2) > 0;
    teacher(1130, GY - 60, { sit: 1, flip: true, ra: [1.2 + Math.sin(t * 9) * .05, 1.6], la: [1.1, 1.5], lean: -.1 });
    for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate(940 + i * 70, GY - 176); ctx.scale(1, .35); rr(-34, -44, 68, 88, 2); fillOut('#e6e0d0', 2); ctx.restore(); }
    vig(.7);
    layer(prog(t, A.gave - .3, .4), () => { camPath(t, [[A.gave, 540, 1300, 1.0]]); twoPapers(t, 1, 1, { hc: prog(t, A.higher - .3, .5), qc: prog(t, A.marks - .2, .5), hl: .35, ql: .12 }); vig(.68); });
  }],
  // She believed he was intelligent, hardworking, and talented. Meanwhile, she assumed the quiet student was lazy and careless.
  [at('She', 1, 23), t => {
    anchors();
    camPath(t, [[A.she2, 460, 1380, 1.6], [A.talented + .4, 450, 1370, 1.8, 2.6], [A.meanwhile + .7, 30, 1420, 1.7, 1.0]]);
    classroom(t);
    glow(470, 1240, 520, .4 * prog(t, A.believed1, 1.0));
    seatQ(-80, { lean: .34, ra: [.6, .4] }); seatH(380, { lean: -.08, ra: [1.0, 1.2] });
    const cold = prog(t, A.meanwhile, .8);
    ctx.fillStyle = `rgba(10,16,40,${.45 * cold})`; ctx.fillRect(-600, 0, 820, 2400);
    vig(.72);
  }],
  // Weeks passed, and something strange happened. The handsome student started receiving more opportunities, more praise, and more attention. The quiet student slowly stopped participating because nobody expected anything great from him.
  [at('Weeks'), t => {
    anchors();
    camPath(t, [[A.weeks, 560, 1300, .8], [A.opportunities, 640, 1340, 1.25, 1.4], [A.attention + .5, 560, 1330, 1.0, 1.0], [A.stopped + .3, 20, 1420, 1.7, 1.4], [A.expected + .8, 10, 1440, 1.9, 2.0]]);
    classroom(t, { day: prog(t, A.weeks, 1.6) > .5 ? 1 : 0 });
    const op = prog(t, A.opportunities - .4, .5), pr = prog(t, A.praise - .3, .4), at2 = prog(t, A.attention - .5, .8);
    handsome(660, GY + 6, { ra: [lerp(.1, 1.3, op), lerp(.05, 1.6, op)], itemR: op > .5 ? () => books(0, 0, 3, .45) : null });
    teacher(830, GY + 10, { flip: true, ra: [lerp(.1, 1.1, pr), lerp(.05, 1.4, pr)], la: [-.1, -.04] });
    for (let i = 0; i < 4; i++) { const a = prog(t, A.attention - .6 + i * .12, .4); if (a > 0) person(lerp(1100, 980 + i * 70, a) - (i % 2) * 520, GY + 30 + (i % 2) * 30, { s: .74, flip: i % 2 === 0, a, coat: COATS[i + 1], head: hair(['#4a3020', '#1d1d21', '#5a4030', '#2a2622'][i]) }); }
    glow(660, 1300, 420, .3 * pr);
    const st = prog(t, A.quiet4, 2.2);
    seatQ(-80, { lean: .25 + .1 * st, ra: [lerp(2.9, .6, st), lerp(3.1, .4, st)] });
    ctx.fillStyle = `rgba(8,10,20,${.4 * prog(t, A.nobody - .3, 1)})`; ctx.fillRect(-600, 0, 820, 2400);
    vig(.7);
  }],
  // But the truth was simple: the teacher had never judged their abilities fairly. She had judged their appearances.
  [at('But', 2), t => {
    anchors();
    camPath(t, [[A.but2, 540, 1300, 1.0], [A.fairly + .3, 560, 1300, 1.05, 2.0]]);
    twoPapers(t, 1, 1, { hc: 1, qc: 1, hl: .35, ql: .3 });
    vig(.68);
    layer(prog(t, A.judged2 - .2, .5), () => {
      camPath(t, [[A.judged2, 420, 1380, 1.1], [A.appearances + .6, 400, 1360, 1.25, 1.2]]);
      classroom(t, { lamps: [560] });
      glow(560, 1250, 420, .45); handsome(560, GY + 6, { s: .86, lean: -.06 });
      quiet(220, GY + 6, { s: .8, lean: .2 }); ctx.fillStyle = 'rgba(8,10,22,.45)'; ctx.fillRect(-200, 0, 560, 2400);
      teacher(960, GY + 10, { flip: true, la: [-.3, -.2] });
      vig(.72);
    });
  }],
  // And the most disturbing part? She genuinely believed she was being fair.
  [at('And', 1, 50.5), t => {
    anchors();
    camPath(t, [[A.and1, 980, 1380, 1.4], [A.fair + .5, 1000, 1350, 1.9, 3.4]]);
    classroom(t, { lamps: [1000] });
    desk(1000, GY, 380, true, t); chair(1120, GY, -1);
    const nod = Math.max(0, Math.sin(t * 3)) * .06 * prog(t, A.genuinely - .2, .4);
    teacher(1130, GY - 60, { sit: 1, flip: true, ra: [1.2 + Math.sin(t * 9) * .05, 1.6], la: [1.1, 1.5], lean: -.1 + nod });
    pool(1000, GY - 170, 260, 50, .4);
    vig(.72);
  }],
  // Psychologists call this the Halo Effect. It's when one positive quality, like beauty or confidence, makes us assume someone is good at everything else.
  [at('Psychologists'), t => {
    anchors();
    camPath(t, [[A.psych, 620, 1300, 1.0], [A.halo + .6, 520, 1230, 1.3, 1.4]]);
    psychStudy(t, () => { ctx.save(); ctx.translate(300, 980); ctx.scale(.28, .28); ctx.translate(-500, -1300); classroom(t); glow(470, 1240, 520, .4); seatQ(-80); seatH(380); ctx.restore(); });
    vig();
    layer(prog(t, A.its - .3, .5), () => {
      const w = prog(t, A.its, A.if1 - A.its - 7);
      const hx = lerp(-200, 1000, w);
      camTo(lerp(250, 760, w), 1340, 1.0);
      town(t, { lamps: [-300, 500, 1300] });
      glow(hx, GY - 120, 420, .3);
      handsome(hx, GY + 120, { s: 1.0, walk: t * 7, lean: -.05 });
      for (let i = 0; i < 6; i++) { const px = -100 + i * 230, turn = hx > px - 200; folk(i + 3, px, GY + 60 + (i % 2) * 70, .85, { flip: !turn ? false : hx < px, ra: turn && i % 3 === 0 ? [2.2, 2.8] : [.1, .05] }); }
      vig(.7);
    });
  }],
  // Sometimes, people don't see who you really are. They see one thing they like about you and judge everything else through it.
  [at('Sometimes'), t => {
    anchors();
    camPath(t, [[A.sometimes, 40, 1420, 1.6], [A.they2, 300, 1360, 1.0, 1.2], [A.through + .5, 560, 1350, 1.2, 2.4]]);
    classroom(t, { lamps: [] });
    seatQ(-80, { lean: .2, ra: [1.3 + Math.sin(t * 12) * .1, 1.7] });
    const spot = prog(t, A.they2 - .3, .8);
    pool(60, GY - 170, 260, 50, .45 * (1 - spot)); glow(60, 1300, 300, .2 * (1 - spot));
    ctx.fillStyle = `rgba(8,10,20,${.45 * spot})`; ctx.fillRect(-600, 0, 820, 2400);
    if (spot > 0) { ctx.save(); ctx.globalAlpha = spot; ctx.fillStyle = 'rgba(246,206,110,.18)'; ctx.beginPath(); ctx.moveTo(650, 300); ctx.lineTo(730, 300); ctx.lineTo(900, GY + 40); ctx.lineTo(480, GY + 40); ctx.closePath(); ctx.fill(); ctx.restore(); handsome(690, GY + 6, { a: spot }); pool(690, GY + 20, 260, 50, .45 * spot); }
    vig(.75);
  }],
  // If you want to master psychology, then this page is for you. So follow along.
  [at('If'), t => {
    anchors();
    camPath(t, [[A.if1, 520, 1320, 1.5], [END() - .2, 600, 1200, .75, END() - A.if1 - .4]]);
    sunrise(t, () => { const w = prog(t, A.if1, 4); quiet(lerp(380, 760, w), GY - 120, { s: .8, walk: t * 8, lean: lerp(.14, -.02, w) }); });
    vig(.6);
  }],
]);
