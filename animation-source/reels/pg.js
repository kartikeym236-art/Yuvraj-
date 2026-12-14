// The Pygmalion Effect — narrative scenes, no symbols.
let A;
function anchors() { if (A) return; A = {
  boy1: at('boy', 1), school1: at('school', 1), nobody: at('nobody'), intelligent: at('intelligent'),
  his1: at('His', 1), weak: at('weak'), laughed: at('laughed'), answers: at('answers'), failed: at('failed'), everyone1: at('everyone', 1), knew: at('knew'), couldnt: at("couldn't"),
  eventually: at('Eventually'), raising: at('raising'), hand: at('hand'), asking: at('asking'), believing: at('believing'), right: at('right'),
  one1: at('One', 1), teacher: at('teacher'), joined2: at('joined', 2), noticed: at('noticed'), silently: at('silently'), back: at('back'), but1: at('But', 1), ignoring: at('ignoring'), giving: at('giving'), difficult: at('difficult'),
  whenever2: at('Whenever', 2), wrong: at('wrong'), encouraged: at('encouraged'), again: at('again'), extra: at('extra'), praised: at('praised'), improvements: at('improvements'), telling: at('telling'), know: at('know', 1), better: at('better'),
  at1: at('At', 1, 39), struggled: at('struggled'), but2: at('But', 2), studying: at('studying'), confident: at('confident'), participated: at('participated'), scoring: at('scoring'), marks: at('marks'),
  years: at('years'), called: at('called'), stupid: at('stupid'), brightest: at('brightest'), school3: at('school', 3),
  nothing: at('Nothing'), magical: at('magical'), brain: at('brain'), someone: at('Someone'), expecting: at('expecting'), greatness: at('greatness'), expectations2: at('expectations', 1), changed: at('changed'), behaved: at('behaved'),
  psych: at('Psychologists'), pygmalion: at('Pygmalion'), higher2: at('higher', 2), performance: at('performance'),
  sometimes: at('Sometimes'), repeatedly: at('repeatedly'), become2: at('become', 2), if1: at('If') }; }

const specs = hy => { stroke('#d8d4ca', 3); circle(18, hy - 2, 9); ctx.stroke(); circle(-4, hy - 2, 9); ctx.stroke(); line(5, hy - 2, 9, hy - 2); };
function boy(x, y, o = {}) { const extra = o.head; person(x, y, Object.assign({ s: .72, coat: '#4a3a2e', pants: '#2a2622' }, o, { head: both(hair('#2a2622'), patches, extra) })); }
function grown(x, y, o = {}) { const extra = o.head; person(x, y, Object.assign({ s: .95, coat: '#3e4658', long: true }, o, { head: both(hair('#2a2622', 1), extra) })); }
function oldTeacher(x, y, o = {}) { const extra = o.head; person(x, y, Object.assign({ s: 1.05, coat: '#2e3036', long: true }, o, { head: both(hair('#6a6a66', 1), specs, extra) })); }
function miss(x, y, o = {}) { person(x, y, Object.assign({ s: .98, coat: '#5a4a36', long: true, hair: 'tail' }, o)); }
// a seated boy at his desk (back of the class)
function boySeat(x, o = {}) { chair(x, GY); boy(x, GY - 26, Object.assign({ sit: 1, ra: [1.3, 1.7], la: [1.2, 1.6] }, o)); rr(x + 40, GY - 160, 170, 16, 3); fillOut('#3a2c22', 2.5); stroke(OUT, 7); line(x + 60, GY - 146, x + 60, GY); line(x + 190, GY - 146, x + 190, GY); stroke('#3a2c22', 3.5); line(x + 60, GY - 146, x + 60, GY); line(x + 190, GY - 146, x + 190, GY); }
const laughO = t => mouthO(.8 + .3 * Math.abs(Math.sin(t * 14)));

SEQ([
  // A poor boy joined a new school where nobody believed he was intelligent.
  [0, t => {
    anchors();
    camPath(t, [[0, 520, 1260, .85], [A.intelligent + .5, 560, 1330, 1.2, 3.2]]);
    schoolExt(t, { doorLit: 1 });
    const w = prog(t, 0, A.nobody);
    boy(lerp(-100, 470, w), GY - 120, { walk: w < 1 ? t * 8 : null, ra: [.1, .05] });
    for (let i = 0; i < 3; i++) person(640 + i * 120, GY - 125, { s: .74, coat: COATS[i + 2], flip: t > A.nobody - .3, head: hair(['#4a3020', '#1d1d21', '#5a4030'][i]) });
    vig(.7);
  }],
  // His teachers thought he was weak, his classmates laughed at his answers, and whenever he failed a test, everyone said the same thing: "We knew he couldn't do it."
  [at('His', 1), t => {
    anchors();
    camPath(t, [[A.his1, 480, 1300, .85], [A.laughed + .3, 300, 1330, .95, 1.2], [A.everyone1 + .4, 420, 1300, .8, 1.0]]);
    classroom(t);
    const lg = prog(t, A.laughed - .2, .3) * (1 - prog(t, A.failed - .3, .3)), turn = prog(t, A.everyone1 - .2, .3);
    for (let i = 0; i < 3; i++) student(i, 160 + i * 260, { flip: turn > .5, head: both(hair(['#4a3020', '#1d1d21', '#5a4030'][i]), (lg > 0 || turn > .5) ? laughO(t + i) : null), bob: 0 });
    boy(-120, GY + 6, { ra: [.6, 1.0], la: [-.1, -.04], lean: .1 * prog(t, A.answers, .4) });
    oldTeacher(1060, GY + 10, { flip: true, ra: [.1, .05], la: [lerp(-.1, -1.5, prog(t, A.his1 + .3, .4)), -1.6] });
    vig(.7);
    layer(prog(t, A.failed - .3, .3) * (1 - prog(t, A.everyone1 - .4, .3)), () => {
      camPath(t, [[A.failed, 540, 1300, 1.2]]);
      ctx.fillStyle = '#2a2420'; ctx.fillRect(-500, -500, 2200, 3000); stroke('rgba(230,226,216,.08)', 4); for (let i = 0; i < 12; i++) line(-200 + i * 140, 0, -200 + i * 140, 2000);
      paperSheet(540, 1300, 1.7, -.05, [-1, -1, 1, -1, -1], { reveal: prog(t, A.failed, .8), circle: prog(t, A.failed + .7, .4) });
      pool(540, 1300, 600, 500, .25); vig(.7);
    });
  }],
  // Eventually, the boy stopped raising his hand. He stopped asking questions and started believing that maybe everyone was right about him.
  [at('Eventually'), t => {
    anchors();
    camPath(t, [[A.eventually, 400, 1300, .8], [A.hand + .3, 40, 1420, 1.5, 1.6], [A.right + .5, 30, 1440, 1.9, 2.6]]);
    classroom(t);
    for (let i = 0; i < 3; i++) { const up = prog(t, A.raising - .3 + i * .15, .3); student(i, 260 + i * 260, { ra: [lerp(1.3, 2.9, up), lerp(1.7, 3.1, up)] }); }
    const sink = prog(t, A.asking, 2.2);
    boySeat(-60, { lean: .1 + .28 * sink, ra: [lerp(1.3, .5, sink), lerp(1.7, .3, sink)], la: [1.0, 1.2] });
    tint(`rgba(10,14,28,${.35 * sink})`); vig(.75);
  }],
  // One day, a new teacher joined the school.
  [at('One', 1), t => {
    anchors();
    camPath(t, [[A.one1, 1100, 1300, 1.0], [A.joined2 + .6, 1000, 1310, 1.05, 1.4]]);
    classroom(t, { bx: 380, bw: 560 });
    const op = prog(t, A.one1, .6);
    ctx.save(); rr(1180, 1060, 220, GY - 1060, 4); ctx.clip(); ctx.fillStyle = '#e8c070'; ctx.fillRect(1180, 1060, 220, 600); glow(1290, 1300, 300, .5); ctx.restore(); rr(1180, 1060, 220, GY - 1060, 4); stroke(OUT, 4); ctx.stroke();
    ctx.fillStyle = 'rgba(232,180,90,.25)'; ctx.beginPath(); ctx.moveTo(1180, GY); ctx.lineTo(1400, GY); ctx.lineTo(1200, 2100); ctx.lineTo(700, 2100); ctx.closePath(); ctx.fill();
    const w = prog(t, A.one1 + .4, 1.6);
    miss(lerp(1300, 1020, w), GY + 10, { flip: true, walk: w > 0 && w < 1 ? t * 7 : null, la: [-1.0, -1.6], itemL: () => { ctx.save(); ctx.rotate(.2); books(0, 20, 3, .55); ctx.restore(); } });
    vig(.68);
  }],
  // She noticed the boy sitting silently at the back of the classroom. But instead of ignoring him, she started giving him difficult questions.
  [at('She', 1), t => {
    anchors();
    camPath(t, [[A.noticed, 800, 1300, .85], [A.back + .3, 60, 1420, 1.6, 1.6], [A.giving + .5, 140, 1400, 1.3, 1.2]]);
    classroom(t);
    for (let i = 0; i < 3; i++) student(i, 320 + i * 260, {});
    boySeat(-60, { lean: .35, ra: [.5, .3], la: [1.0, 1.2] });
    const walk = prog(t, A.but1, 1.4), give = prog(t, A.giving - .2, .5);
    miss(lerp(1020, 330, walk), GY + 10, { flip: true, walk: walk > 0 && walk < 1 ? t * 7 : null, ra: [lerp(.1, 1.3, give), lerp(.05, 1.5, give)], la: [-.1, -.04], lean: -.1 * give });
    if (give > .6) { ctx.save(); ctx.translate(120, GY - 168); ctx.scale(1, .35); rr(-40, -50, 80, 100, 2); fillOut('#e6e0d0', 2); ctx.restore(); }
    vig(.7);
  }],
  // Whenever he got something wrong, she encouraged him to try again. She gave him extra assignments, praised his smallest improvements, and kept telling him, "I know you can do better."
  [at('Whenever', 2), t => {
    anchors();
    camPath(t, [[A.whenever2, 150, 1380, 1.5], [A.extra + .3, 150, 1360, 1.35, .8], [A.telling + .4, 120, 1390, 1.75, 1.4]]);
    classroom(t, { lamps: [120] });
    const write = Math.sin(t * 12) * .1, kneel = prog(t, A.telling - .2, .6);
    boySeat(-60, { lean: .15, ra: [1.3 + write, 1.7], la: [1.2, 1.6] });
    const ex = prog(t, A.extra - .2, .6); if (ex > 0) books(130, GY - 164, Math.ceil(ex * 3), .7);
    const pr = prog(t, A.praised - .2, .3) * (1 - prog(t, A.telling - .3, .3)), clap = Math.abs(Math.sin(t * 10)) * pr;
    miss(330, GY + 10, { flip: true, lean: -.15 - kneel * .22, ra: [lerp(lerp(1.2, 1.5, pr), 2.2, kneel), lerp(lerp(1.0, 1.9 - clap * .5, pr), 2.0, kneel)], la: [lerp(-.6, 1.5 - clap * .4, pr), lerp(-.4, 1.9, pr)] });
    glow(120, GY - 300, 380, .2 * kneel + .1);
    vig(.7);
    layer(prog(t, A.wrong - .2, .3) * (1 - prog(t, A.extra - .4, .3)), () => {
      camPath(t, [[A.wrong, 540, 1300, 1.2]]);
      ctx.fillStyle = '#2a2420'; ctx.fillRect(-500, -500, 2200, 3000);
      const again = prog(t, A.again - .2, .5);
      paperSheet(540, 1300, 1.7, .04, [1, -1, again > .5 ? 1 : 0], { reveal: 1 });
      ctx.save(); ctx.globalAlpha = again; stroke('#c9a868', 8); line(560, 1180 + 0, 760, 1180); ctx.restore();
      pool(540, 1300, 600, 500, .25); vig(.7);
    });
  }],
  // At first, the boy struggled. But slowly, he started studying harder. He became more confident, participated in class, and began scoring higher marks.
  [at('At', 1, 39), t => {
    anchors();
    camPath(t, [[A.at1, 520, 1360, 1.4], [A.studying + .5, 540, 1370, 1.55, 1.6]]);
    room(t, { wall: '#161310', streaks: [[200, 1150], [940, 1200]] });
    rr(140, 700, 220, 200, 4); fillOut(NAVY2, 4); starsW(140, 360, 700, 900, 8);
    desk(560, GY, 420, true, t); chair(420, GY);
    const hard = prog(t, A.studying - .3, .5), write = Math.sin(t * 14) * .12 * hard;
    boy(400, GY - 30, { sit: 1, lean: .2, ra: hard ? [1.3 + write, 1.8] : [2.4, 3.0], la: hard ? [1.2, 1.6] : [2.2, 2.9] });
    books(700, GY - 172, 2 + Math.floor(hard * 3), .8);
    vig(.75);
    layer(prog(t, A.confident - .3, .4), () => {
      camPath(t, [[A.confident, 300, 1330, .95], [A.scoring + .3, 200, 1360, 1.3, 1.2]]);
      classroom(t, { day: 1 });
      for (let i = 0; i < 3; i++) student(i, 320 + i * 260, { flip: true });
      const stand = prog(t, A.participated - .2, .4);
      if (stand < .5) boySeat(-60, { ra: [2.9, 3.1] }); else { chair(-60, GY); boy(-40, GY + 6, { ra: [1.5, 1.7], la: [-.1, -.04] }); }
      oldTeacher(1100, GY + 10, { flip: true, la: [-.4, -.3] });
      vig(.65);
    });
    layer(prog(t, A.marks - .3, .3), () => {
      camPath(t, [[A.marks, 540, 1300, 1.2]]);
      ctx.fillStyle = '#2a2420'; ctx.fillRect(-500, -500, 2200, 3000);
      paperSheet(540, 1300, 1.7, -.04, [1, 1, 1, 1, 1], { reveal: prog(t, A.marks - .2, .6), circle: prog(t, A.marks + .3, .4), good: 1 });
      pool(540, 1300, 600, 500, .3); vig(.65);
    });
  }],
  // A few years later, the same boy who was once called stupid became one of the brightest students in his school.
  [at('A', 1, 48.8), t => {
    anchors();
    camPath(t, [[A.years, 700, 1300, .8], [A.brightest + .3, 900, 1280, 1.15, 2.0]]);
    classroom(t, { day: 1, scrib: prog(t, A.years, 3) });
    for (let i = 0; i < 4; i++) student(i, -40 + i * 230, {});
    const dim = prog(t, A.called - .2, .3) * (1 - prog(t, A.stupid + .3, .5));
    grown(880, GY + 10, { ra: [2.2 + Math.sin(t * 6) * .1, 2.6], la: [-.1, -.04] });
    glow(900, 1250, 520, .25 * prog(t, A.brightest - .4, .6));
    tint(`rgba(10,10,20,${.3 * dim})`); vig(.62);
  }],
  // Nothing magical had happened to his brain. Someone had simply started expecting greatness from him, and those expectations changed how he behaved.
  [at('Nothing'), t => {
    anchors();
    camPath(t, [[A.nothing, 420, 1360, 1.5], [A.someone, 800, 1300, .85, .9], [A.behaved + .5, 700, 1320, .95, 2.4]]);
    classroom(t, { day: 1 });
    const ok = prog(t, A.changed - .3, .5);
    student(1, 300, { s: .9, coat: '#3e4658', head: hair('#2a2622', 1), lean: -.05 * ok, ra: [lerp(1.3, 2.9, ok), lerp(1.7, 3.1, ok)] });
    const watch = prog(t, A.someone - .3, .5);
    ctx.save(); rr(1180, 1060, 220, GY - 1060, 4); ctx.clip(); ctx.fillStyle = '#e8c070'; ctx.fillRect(1180, 1060, 220, 600); ctx.restore(); rr(1180, 1060, 220, GY - 1060, 4); stroke(OUT, 4); ctx.stroke();
    if (watch > 0) { ctx.save(); ctx.globalAlpha = watch; miss(1290, GY + 10, { flip: true, la: [-.4, -.6] }); ctx.restore(); glow(1290, 1300, 360, .3 * watch); }
    ctx.fillStyle = `rgba(232,180,90,${.2 * watch})`; ctx.beginPath(); ctx.moveTo(1180, GY); ctx.lineTo(1400, GY); ctx.lineTo(500, 2100); ctx.lineTo(100, 2100); ctx.closePath(); ctx.fill();
    vig(.68);
  }],
  // Psychologists call this the Pygmalion Effect: when higher expectations from others can improve a person's performance.
  [at('Psychologists'), t => {
    anchors();
    camPath(t, [[A.psych, 620, 1300, 1.0], [A.pygmalion + .8, 520, 1230, 1.3, 2.2]]);
    psychStudy(t, () => { ctx.save(); ctx.translate(300, 980); ctx.scale(.28, .28); ctx.translate(-500, -1300); classroom(t, { day: 1 }); grown(880, GY + 10, { ra: [2.2, 2.6] }); miss(1200, GY + 10, { flip: true }); ctx.restore(); });
    vig();
    layer(prog(t, A.higher2 - .3, .5), () => {
      camPath(t, [[A.higher2, 500, 1340, 1.2], [A.performance + .5, 560, 1320, 1.0, 2.0]]);
      classroom(t, { day: 1, lamps: [560] });
      miss(300, GY + 10, { la: [-.1, -.04], ra: [lerp(.3, 1.4, prog(t, A.higher2 + 1, .5)), .4] });
      const up = prog(t, A.higher2 + .4, 2);
      grown(700, GY + 10, { s: lerp(.78, .98, up), ra: [lerp(.3, 2.3, up), lerp(.2, 2.7, up)], la: [-.1, -.04] });
      glow(700, 1250, 460, .3 * up); vig(.65);
    });
  }],
  // Sometimes, people become what others repeatedly believe they can become.
  [at('Sometimes'), t => {
    anchors();
    camPath(t, [[A.sometimes, 480, 1420, 1.4], [A.if1 - .1, 540, 1300, .9, 3.6]]);
    cabinLess(t);
    vig(.72);
  }],
  // If you want to master psychology, then this page is for you. So follow along.
  [at('If'), t => {
    anchors();
    camPath(t, [[A.if1, 520, 1320, 1.5], [END() - .2, 600, 1200, .75, END() - A.if1 - .4]]);
    sunrise(t, () => { const w = prog(t, A.if1, 4); grown(lerp(380, 760, w), GY - 120, { s: .8, walk: t * 8, la: [.9, 1.6], itemL: () => books(0, 40, 2, .45) }); });
    vig(.6);
  }],
]);
// a night path lit by a lamp she carries; he walks in its light and stands a little taller each step
function cabinLess(t) {
  navySky(GY - 160, 900, 420);
  for (const [px, py, hw, c] of [[-200, 760, 640, '#161d31'], [560, 600, 760, '#1d2640'], [1400, 740, 640, '#1b2339']]) mountain(px, py, hw, c, GY - 160);
  ctx.fillStyle = '#191b21'; ctx.fillRect(-3000, GY - 160, 8000, 3000); stroke('rgba(230,226,216,.25)', 3); line(-3000, GY - 160, 5000, GY - 160);
  const w = prog(t, A.sometimes, A.if1 - A.sometimes);
  const mx = lerp(200, 700, w);
  pool(mx + 80, GY - 150, 420, 80, .35);
  miss(mx + 160, GY - 140, { walk: t * 6, ra: [1.4, 1.8], itemR: () => lantern(0, 70, .55, t, 0, 1) });
  person(mx - 40, GY - 140, { s: lerp(.7, .95, prog(t, A.repeatedly - .5, 2)), coat: '#3e4658', walk: t * 6 + 1, head: hair('#2a2622', 1) });
}
