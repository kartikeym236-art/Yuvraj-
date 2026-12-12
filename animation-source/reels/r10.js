// Reel 10 — Red Herring
const POL = '#2a2a30', REP = '#4a5240', YOU = '#4a5240', FR = '#5a4636';
function notepad() { rr(-18, -50, 36, 46, 3); fillOut('#d8d4ca', 2); }
function press(t, t0, qa = 1) {
  room(1700, '#141518', '#1b1c20');
  cone(760, 700, 40, 420, 1000, .16);
  person(760, 1610, { s: 1, coat: POL, hat: 'top', la: [-.5, -1.8 + Math.sin(t * 3) * .2], ra: [.5, 1.8] }); podium(760, 1700, 1.05);
  person(250, 1700, { s: 1.1, coat: REP, ra: [1.4, 2.6], itemR: notepad });
}
function trail(a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([4, 26]); stroke('rgba(230,226,216,.45)', 8); ctx.beginPath(); ctx.moveTo(-100, 1640); ctx.quadraticCurveTo(540, 1560, 1180, 1620); ctx.stroke(); ctx.restore(); }
function spot(x, y, a = .18) { cone(x, 700, 40, 360, y - 700, a); }

SEQ([
  [0, t => {
    press(t, 0); cam(540, 1300, 1 + t * .012);
    label('THE QUESTION', 540, 560, 28, undefined, prog(t, at('simple'), .4) * (1 - prog(t, at('Where'), .3)), 8);
    quote('Where did the missing money go?', 540, 600, prog(t, at('Where'), .3), 34);
    const m = prog(t, at('missing'), .4); for (let i = 0; i < 3; i++) coin(470 + i * 70, 1180, 26, m);
  }],
  [at('answers'), t => {
    const t0 = at('answers');
    press(t, t0); cam(560, 1300, 1.06 + (t - t0) * .01);
    quote('I grew up poor.', 540, 560, prog(t, at('poor') - .5, .3) * (1 - prog(t, at('audience') - .3, .3)), 32);
    quote('My father worked two jobs.', 540, 620, prog(t, at('father') - .2, .3) * (1 - prog(t, at('audience') - .3, .3)), 32);
    quote('I know what struggle means.', 540, 680, prog(t, at('struggle') - .4, .3) * (1 - prog(t, at('audience') - .3, .3)), 32);
    const cl = prog(t, at('claps') - .2, .4);
    for (let i = 0; i < 11; i++) { const x = 60 + i * 96, up = cl * (.5 + .5 * Math.abs(Math.sin(t * 9 + i * 1.7))); ctx.save(); ctx.globalAlpha = cl; mini(x, 1880, 2, ['#3a3d45', '#4a4036', '#3d4a40'][i % 3], SKIN, up); ctx.restore(); }
    label('APPLAUSE', 540, 600, 30, 'rgba(230,180,140,.95)', cl * (1 - prog(t, at('nobody'), .3)), 10, 800);
    const nb = prog(t, at('nobody'), .4), fl = eio(prog(t, at('never'), 1.4));
    quote('Where did the missing money go?', 540, lerp(1180, 480, fl), nb * (1 - fl), 28);
    label('NEVER ANSWERED', 540, 600, 32, 'rgba(200,120,110,.95)', prog(t, at('answered'), .4), 8, 800);
  }],
  [at('This'), t => {
    const t0 = at('This');
    night(); cam(540, 1300, 1 + (t - t0) * .012); stars(40, .5); ground(1700);
    nameCard('RED HERRING', t, at('herring'));
    spot(300, 1700, .16);
    label('THE REAL ISSUE', 300, 1460, 26, undefined, prog(t, t0 + .4, .4), 6, 800);
    const f = eio(prog(t, at('emotional') - .3, 1));
    fish(lerp(1200, 760, f), 1360 + Math.sin(t * 4) * 12, 1.4, Math.sin(t * 3) * .1);
    const pull = eio(prog(t, at('drag'), 1.2));
    for (let i = 0; i < 6; i++) { const x = 140 + i * 160, look = lerp(-1, 1, pull) > (x - 540) / 540 ? 1 : 0; ctx.save(); ctx.translate(x, 1780); ctx.scale(look ? -1 : 1, 1); mini(0, 0, 2, ['#3a3d45', '#4a4036', '#3d4a40'][i % 3]); ctx.restore(); }
    label('EMOTIONAL. INTERESTING.', 760, 1240, 24, 'rgba(230,180,140,.95)', prog(t, at('interesting'), .4), 4);
    label('ATTENTION → AWAY', 540, 1100, 28, undefined, prog(t, at('attention'), .4), 6, 800);
  }],
  [at('name') - .3, t => {
    const t0 = at('name') - .3;
    night(); cam(540, 1350, 1.02 + (t - t0) * .01); stars(60, .7); moon(840, 360);
    pine(80, 1560, .9); pine(980, 1560, 1.1); pine(260, 1540, .7);
    ground(1560, '#1c1e22');
    trail();
    label('AN OLD STORY', 540, 560, 28, undefined, prog(t, at('old'), .4) * (1 - prog(t, at('dragging'), .3)), 8);
    // fish dragged across the trail on a rope
    const d = eio(prog(t, at('dragging'), 2.6));
    const fx = lerp(1150, 420, d), fy = lerp(1500, 1720, d);
    person(fx + 150, fy + 40, { s: .9, coat: '#3b3530', flip: true, walk: d > 0 && d < 1 ? t * 6 : null, la: [-.9, -.9] });
    stroke(OUT, 2.5); line(fx + 70, fy, fx + 100, fy - 140);
    fish(fx, fy, 1, 0);
    if (d > 0) { ctx.save(); ctx.globalAlpha = .25; stroke('#8a3a2e', 16); ctx.beginPath(); ctx.moveTo(1150, 1500); ctx.quadraticCurveTo(800, 1620, fx, fy); ctx.stroke(); ctx.restore(); }
    // hounds
    const off = eio(prog(t, at('throw'), 1.4));
    const dg = prog(t, at('across') - .6, 2.0);
    for (let i = 0; i < 2; i++) { const x = lerp(-200, 380, dg) - i * 230; dog(x, lerp(1630, lerp(1630, 1760, off), clamp((x - 100) / 300)) + i * 30, .75, dg < 1 ? t * 9 + i : null, off); }
    label('A RED HERRING', 540, 600, 30, 'rgba(200,120,110,.95)', prog(t, at('red') - .2, .4) * (1 - prog(t, at('throw'), .3)), 8, 800);
    label('OFF THE SCENT', 540, 600, 30, 'rgba(230,180,140,.95)', prog(t, at('scent') - .4, .4), 8, 800);
  }],
  [at('use') - .5, t => {
    const t0 = at('use') - .5, sd = eio(prog(t, at('Suddenly'), .8));
    room(1700, '#141518', '#1b1c20'); cam(540, 1300, 1 + (t - t0) * .015);
    spot(lerp(780, 300, sd), 1700, .18);
    person(300, 1700, { s: 1.15, coat: YOU, ra: [lerp(.9, .3, sd), lerp(1.8, .2, sd)], la: sd > .5 ? [-1.2, -2.6] : undefined });
    person(780, 1700, { s: 1.15, coat: FR, hair: 'tail', flip: true, ra: [lerp(.1, 1.5, prog(t, at('Well'), .3)), lerp(.1, 1.6, prog(t, at('Well'), .3))] });
    label('THEY USE IT ON YOU', 540, 560, 28, undefined, prog(t, t0 + .2, .4) * (1 - prog(t, at('why'), .3)), 8);
    quote('Why did you lie?', 540, 630, prog(t, at('why'), .3) * (1 - prog(t, at('Well'), .3)), 36);
    quote('Well, what about the time you were late?', 540, 600, prog(t, at('Well'), .3) * (1 - prog(t, at('Suddenly'), .3)), 30);
    fish(780, 1180, .9 * prog(t, at('Well'), .3) + .001, Math.sin(t * 3) * .15);
    label("NOW YOU'RE DEFENDING", 540, 600, 30, 'rgba(200,120,110,.95)', prog(t, at('defending'), .3), 8, 800);
  }],
  [at('stay') - .2, t => {
    const t0 = at('stay') - .2;
    room(1700, '#141518', '#1b1c20'); cam(540, 1300, 1 + (t - t0) * .015);
    spot(540, 1700, .12);
    const toss = eio(prog(t, at('Then') - .2, .9));
    fish(lerp(540, 1300, toss), 1300 - Math.sin(toss * Math.PI) * 300, .9, toss * 6);
    person(300, 1700, { s: 1.15, coat: YOU, ra: [lerp(.1, 1.4, toss), lerp(.1, 1.6, toss)] });
    person(780, 1700, { s: 1.15, coat: FR, hair: 'tail', flip: true });
    label('STAY CALM', 540, 560, 30, 'rgba(160,200,160,.95)', prog(t, t0 + .2, .4) * (1 - prog(t, at("That's"), .3)), 8, 800);
    quote("That's a separate topic.", 540, 580, prog(t, at("That's"), .3) * (1 - prog(t, at('Then'), .3)), 34);
    quote('My question was…', 540, 640, prog(t, at('question', 3) - .3, .3) * (1 - prog(t, at('Then'), .3)), 34);
    label('ASK IT AGAIN', 540, 600, 34, 'rgba(230,180,140,.95)', prog(t, at('again'), .3), 8, 800);
  }],
  [at('Which'), t => {
    const t0 = at('Which');
    night(); cam(540, 1300, 1 + (t - t0) * .02); stars(70, .8);
    fish(540, 1350, 1.6, Math.sin(t * 2) * .08);
    label('WHICH FALLACY', 540, 1080, 40, 'rgba(240,236,228,.95)', prog(t, t0, .4), 8, 800);
    label('NEXT?', 540, 1150, 40, 'rgba(230,180,140,.95)', prog(t, at('next'), .3), 8, 800);
    label('TELL ME IN THE COMMENTS', 540, 1640, 26, undefined, prog(t, at('next') + .3, .4), 6);
  }],
]);
