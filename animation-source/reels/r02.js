// Reel 2 — Ad Hominem (Semmelweis)
const SEM = '#3e4a58';
function lantern(x, y, glow = 1, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { const g = ctx.createRadialGradient(0, 0, 5, 0, 0, 220); g.addColorStop(0, `rgba(235,200,140,${.35 * glow})`); g.addColorStop(1, 'rgba(235,200,140,0)'); ctx.fillStyle = g; circle(0, 0, 220); ctx.fill(); }
  stroke(OUT, 3); line(0, -70, 0, -50); rr(-26, -50, 52, 70, 8); fillOut('#2c2e34');
  ctx.fillStyle = `rgba(235,205,150,${.2 + .75 * glow})`; rr(-16, -40, 32, 50, 6); ctx.fill(); ctx.restore();
}
function ward(t, lit = 1) {
  room(1450, '#16171b', '#1d1e22');
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#0d0e11'; ctx.fillRect(150 + i * 300, 420, 120, 200); stroke('#3a3d45', 4); ctx.strokeRect(150 + i * 300, 420, 120, 200); }
  for (let i = 0; i < 3; i++) { const x = 200 + i * 340; bed(x, 1450, 1, true, 1); const c = clamp(lit * 3 - i); ctx.fillStyle = `rgba(235,200,140,${.9 * c})`; ctx.fillRect(x + 150, 1300, 10, 22); if (c > 0) cone(x + 155, 1300, 10, 160, 150, .12 * c, '235,210,160'); }
}

SEQ([
  [0, t => {
    night(); cam(540, 1150, 1 + t * .015); stars(70); moon(860, 300);
    buildings(1420, 7, '#1b1c21', .22);
    ctx.fillStyle = '#202127'; ctx.fillRect(230, 820, 620, 600); stroke('#3a3d45', 4); ctx.strokeRect(230, 820, 620, 600);
    ctx.beginPath(); ctx.moveTo(210, 820); ctx.lineTo(540, 640); ctx.lineTo(870, 820); ctx.closePath(); fillOut('#25262c', 4, '#3a3d45');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { ctx.fillStyle = rnd(r * 5 + c + 3) < .7 ? 'rgba(216,201,160,.7)' : '#2a2c33'; ctx.fillRect(280 + c * 112, 900 + r * 150, 44, 80); }
    ground(1420); snow(50, .6);
    label('VIENNA · 1847', 540, 520, 32, undefined, prog(t, .3, .7), 10);
    label('THOUSANDS OF MOTHERS', 540, 1560, 28, undefined, prog(t, at('thousands'), .6));
  }],
  [at('Ignaz'), t => {
    const t0 = at('Ignaz');
    ward(t, 1 - eio(prog(t, at('dying'), 1.4))); cam(540, 1150, 1 + (t - t0) * .02);
    person(540, 1650, { s: 1.1, coat: SEM, long: true, lean: eio(prog(t, at('dying'), .8)) * .15 });
    label('IGNAZ SEMMELWEIS', 540, 520, 32, undefined, prog(t, t0 + .2, .6), 8);
  }],
  [at('doctors', 1), t => {
    const t0 = at('doctors', 1);
    room(1450); cam(540, 1150, 1 + (t - t0) * .015);
    door(110, 1450, 200, 420, 0, .15, '#26272c'); door(770, 1450, 200, 420, 0, .5, '#26272c');
    label('MORGUE', 210, 960, 26); label('MATERNITY', 870, 960, 26);
    const wp = eio(prog(t, at('went'), at('babies') - at('went')));
    person(lerp(240, 820, wp), 1450, { s: 1.05, coat: '#2e3036', hat: 'top', long: true, walk: wp > 0 && wp < 1 ? t * 7 : null, skin: SKIN });
    cone(870, 1000, 60, 300, 450, .12, '235,210,160');
  }],
  [at('His'), t => {
    const t0 = at('His');
    room(1450, '#121316', '#1a1b1f'); cam(540, 1150, 1 + (t - t0) * .025);
    cone(540, -40, 90, 520, 1490, .17);
    const pour = prog(t, at('Wash'), .3);
    basin(540, 1450, 1.3, pour, t);
    const reach = eio(prog(t, at('Wash') - .3, .4));
    person(360, 1450, { s: 1.05, coat: SEM, long: true, ra: [lerp(.12, 1.2, reach), lerp(.1, 1.9, reach)] });
    label('WASH YOUR HANDS', 540, 640, 34, 'rgba(230,180,140,.95)', prog(t, at('Wash'), .5), 10, 800);
  }],
  [at('other'), t => {
    const t0 = at('other');
    room(1450, '#121316', '#1a1b1f'); cam(540, 1200, 1 + (t - t0) * .02);
    cone(540, -40, 80, 420, 1490, .2);
    person(540, 1450, { s: 1.05, coat: SEM, long: true, lean: eio(prog(t, at('unstable'), .6)) * .2 });
    const pt = eio(prog(t, at('attacked'), .4));
    const doc = (x, fl, s) => person(x, 1450 + (s - 1) * 300, { s, coat: '#2e3036', hat: 'top', long: true, flip: fl, ra: [lerp(.12, 1.5, pt), lerp(.1, 1.5, pt)] });
    doc(140, false, 1.1); doc(310, false, .9); doc(770, true, .9); doc(940, true, 1.1);
    label('ARROGANT', 220, 760, 30, 'rgba(200,120,110,.95)', prog(t, at('arrogant'), .3), 6, 800);
    label('FOREIGN', 860, 700, 30, 'rgba(200,120,110,.95)', prog(t, at('foreign'), .3), 6, 800);
    label('UNSTABLE', 540, 600, 30, 'rgba(200,120,110,.95)', prog(t, at('unstable'), .3), 6, 800);
    quote('Is he right?', 540, 1650, prog(t, at('asking'), .3) * (1 - prog(t, at('asked'), .3)));
    quote('Who does he think he is?', 540, 1650, prog(t, at('asked'), .3));
  }],
  [at('That\'s', 1), t => {
    const t0 = at('That\'s', 1);
    room(1450, '#111215', '#18191c'); cam(540, 1150, 1 + (t - t0) * .02);
    cone(540, -40, 80, 420, 1490, .16);
    person(540, 1450, { s: 1.1, coat: SEM, long: true, ra: [.9, 1.8], itemR: () => lantern(10, 40, 1, .9) });
    const pt = eio(prog(t, at('Attacking'), .5));
    for (let i = 0; i < 8; i++) { const x = i < 4 ? 70 + i * 90 : 650 + (i - 4) * 100, fl = i >= 4; person(x, 1650 + (i % 2) * 40, { s: .7, coat: '#2e3036', flip: fl, a: pt, ra: [1.5, 1.5] }); }
    nameCard('AD HOMINEM FALLACY', t, at('ad'));
    label('ATTACK THE PERSON, NOT THE ARGUMENT', 540, 700, 26, undefined, prog(t, at('Attacking'), .5));
  }],
  [at('Semmelweis', 2), t => {
    const t0 = at('Semmelweis', 2);
    ctx.fillStyle = '#121316'; ctx.fillRect(0, 0, W, H); cam(540, 1100, 1 + (t - t0) * .03);
    bricks(-100, 300, W + 200, 1150);
    const fade = 1 - eio(prog(t, at('died'), 1.2));
    ctx.fillStyle = '#0c0d10'; ctx.fillRect(470, 420, 140, 110); stroke('#55575d', 6); for (let i = 1; i < 4; i++) line(470 + i * 35, 420, 470 + i * 35, 530);
    cone(540, 530, 140, 520, 920, .17 * fade);
    ctx.fillStyle = '#1d1e22'; ctx.fillRect(-100, 1450, W + 200, H); stroke('#3a3d45', 3); line(-100, 1450, W + 100, 1450);
    person(540, 1450, { s: 1.05, coat: SEM, long: true, sit: 1, lean: .35, la: [.8, -.4], ra: [.8, -.4], a: lerp(.25, 1, fade) });
    label('LOST HIS JOB', 540, 1600, 28, undefined, prog(t, at('lost'), .5) * (1 - prog(t, at('asylum'), .4)));
    label('DIED IN AN ASYLUM · 1865', 540, 1600, 28, undefined, prog(t, at('asylum'), .6));
  }],
  [at('Only'), t => {
    const t0 = at('Only');
    ward(t, eio(prog(t, t0 + .3, 1.5))); cam(540, 1150, 1 + (t - t0) * .02);
    basin(540, 1720, .9, 1, t);
    label('HE WAS RIGHT', 540, 520, 36, 'rgba(230,180,140,.95)', prog(t, at('right', 1, t0), .6), 12, 800);
  }],
  [at('You', 1), t => {
    const t0 = at('You', 1);
    room(1450); cam(540, 1150, 1 + (t - t0) * .015);
    cone(300, -40, 60, 320, 1490, .14); cone(780, -40, 60, 320, 1490, .14);
    const say1 = prog(t, at('"You\'re'), .3), say2 = prog(t, at('"Look'), .3);
    person(300, 1450, { s: .8, coat: '#4a5240', ra: [lerp(.12, 1.1, say2), lerp(.1, 1.6, say2)] });
    person(780, 1450, { s: 1.1, coat: '#5a4636', hat: 'top', flip: true, long: true, ra: [lerp(.12, 1.3, say1 * (1 - say2)), lerp(.1, 1.3, say1 * (1 - say2))] });
    quote('You\'re too young to understand.', 640, 560, say1 * (1 - say2));
    quote('Look who\'s talking.', 440, 560, say2);
    label('THAT ANSWERS NOTHING', 540, 1600, 28, undefined, prog(t, at('None'), .5));
  }],
  [at('A', 1, 36), t => {
    const t0 = at('A', 1, 36);
    room(1450, '#111215', '#18191c'); cam(540, 1150, 1 + (t - t0) * .02 + eio(prog(t, at('Judge'), 1.6)) * .25);
    cone(300, -40, 70, 380, 1490, .15); cone(780, -40, 70, 380, 1490, .15);
    person(300, 1450, { s: 1.0, coat: '#26262b', hat: 'bicorne', long: true, ra: [.9, 1.8], itemR: () => lantern(10, 40, 1, .9) });
    person(780, 1450, { s: 1.0, coat: '#8a8678', long: true, flip: true, ra: [.9, 1.8], itemR: () => lantern(10, 40, .05, .9) });
    label('RIGHT', 300, 1560, 28, 'rgba(230,180,140,.95)', prog(t, at('right', 1, t0), .4));
    label('WRONG', 780, 1560, 28, undefined, prog(t, at('wrong'), .4));
    label('JUDGE THE IDEA', 540, 520, 32, 'rgba(240,236,228,.9)', prog(t, at('Judge'), .6), 10);
  }],
]);
