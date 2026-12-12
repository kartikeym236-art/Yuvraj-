// Reel 1 — Straw Man
const YOU = '#4a5240', THEM = '#5a4636';
function stage(t, z = 1, cx = 540) { room(1420, '#131417', '#1b1c20'); cam(cx, 1150, z); }
function audience(a = 1, n = 26) { ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < n; i++) { const x = 20 + (i % 13) * 82 + (Math.floor(i / 13) % 2) * 40, y = 1720 + Math.floor(i / 13) * 90; mini(x, y, 1.9, ['#4a5240', '#5a4a40', '#555a4c'][i % 3]); } ctx.restore(); }

SEQ([
  [0, t => {
    stage(t, 1 + t * .01);
    cone(300, -40, 70, 360, 1460, .15); cone(780, -40, 70, 360, 1460, .15);
    const g1 = eio(prog(t, at('say'), .4)) * (1 - eio(prog(t, at('reply'), .4)));
    const g2 = eio(prog(t, at('reply'), .4));
    person(300, 1420, { coat: YOU, ra: [lerp(.12, 1.2, g1), lerp(.1, 1.7, g1)] });
    person(780, 1420, { coat: THEM, flip: true, hat: 'top', ra: [lerp(.12, 1.3, g2), lerp(.1, 1.3, g2)] });
    quote('We should spend less on the military.', 540, 520, prog(t, at('think') - .2, .4) * (1 - prog(t, at('reply'), .3)), 36);
    quote('So you want to leave the country defenseless?', 540, 520, prog(t, at('wanna') - .3, .4), 34);
    audience(.8);
  }],
  [at('Wait'), t => {
    const t0 = at('Wait');
    stage(t, 1.02 + (t - t0) * .012);
    cone(300, -40, 70, 360, 1460, .15); cone(780, -40, 70, 360, 1460, .15);
    const sh = eio(prog(t, t0, .3)) * (1 - eio(prog(t, at('took'), .4)));
    const swap = eio(prog(t, at('swapped'), .8));
    person(300, 1420, { coat: YOU, la: [lerp(-.12, -2.6, sh), lerp(-.05, -2.9, sh)], ra: [lerp(.12, 2.6, sh), lerp(.1, 2.9, sh)], a: 1 - swap * .85 });
    // straw dummy slides in where you stood
    if (prog(t, at('destroyed'), .5) <= 0) strawman(300, 1420, 1.05, 0, swap);
    const hit = eio(prog(t, at('destroyed'), .5));
    const push = eio(prog(t, at('destroyed') - .3, .3));
    person(lerp(780, 560, swap), 1420, { coat: THEM, flip: true, hat: 'top', ra: [lerp(.12, 1.6, push), lerp(.1, 1.6, push)] });
    if (hit > 0) { strawman(300, 1420, 1.05, -hit * 1.35, 1); ctx.fillStyle = '#b9a46a'; for (let i = 0; i < 14; i++) { const k = hit; ctx.globalAlpha = 1 - k; ctx.fillRect(230 + rnd(i) * 140 - k * 200 * rnd(i + 3), 1100 - k * 200 * rnd(i + 9) + k * k * 300, 18, 4); } ctx.globalAlpha = 1; }
    label('NEVER SAID THAT', 540, 520, 30, undefined, prog(t, at('never'), .4) * (1 - prog(t, at('took'), .3)));
    audience(.8);
  }],
  [at('It\'s', 1), t => {
    room(1420, '#111215', '#18191c'); cam(540, 1150, 1 + (t - at('It\'s')) * .02);
    cone(540, -40, 80, 440, 1460, .18);
    strawman(540, 1420, 1.25, Math.sin(t * 1.5) * .01);
    nameCard('STRAW MAN FALLACY', t, at('straw', 1));
  }],
  [at('name'), t => {
    night(); cam(540, 1200, 1 + (t - at('name')) * .02); stars(60); moon(860, 300);
    ground(1420); snow(40, .5);
    for (let k = 0; k < 3; k++) {
      const x = 200 + k * 340, ph = (t * 2.4 + k * 1.3) % 2, strike = ph < .5 ? Math.sin(ph / .5 * Math.PI) : 0;
      strawman(x + 90, 1420, .85, -strike * .05);
      const sword = () => { ctx.rotate(-2.2 + strike * .9); stroke('#bfbfbf', 4); line(0, 0, 0, 120); stroke('#5a3e2c', 6); line(-14, 0, 14, 0); };
      person(x - 60, 1420, { s: .85, coat: '#3a3d36', hat: 'tricorn', long: true, ra: [1.2 + strike * .8, 1.4 + strike], itemR: sword });
    }
    label('TRAINING DUMMIES', 540, 640, 30, undefined, prog(t, at('dummies'), .5));
    label('IT NEVER FIGHTS BACK', 540, 1560, 30, undefined, prog(t, at('never', 1, at('name')), .5));
  }],
  [at('And', 1, 22), t => {
    const t0 = at('And', 1, 22);
    room(1300, '#131417', '#1b1c20'); cam(540, 1100, 1 + (t - t0) * .015);
    cone(380, -40, 60, 300, 1340, .14); cone(700, -40, 60, 300, 1340, .14);
    strawman(380, 1300, .85); const lose = eio(prog(t, at('losing') - .4, .5));
    person(700, 1300, { s: .85, coat: THEM, flip: true, hat: 'top', ra: [1.5, 1.5] });
    person(170, 1300, { s: .85, coat: YOU, lean: lose * .35, la: [-.05, .1], ra: [.05, -.1] });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) { const x = c * 80 + (r % 2) * 40 + 10, y = 1480 + r * 110; mini(x, y, 2.1, ['#4a5240', '#5a4a40', '#555a4c'][(r + c) % 3], SKIN, (t > at('watching') && (r * c) % 3 === 0) ? .3 : 0); }
    label('THEY DON\'T SEE THE SWITCH', 540, 520, 30, undefined, prog(t, at('notice'), .5));
  }],
  [at('So', 1, 26), t => {
    const t0 = at('So', 1, 26);
    stage(t, 1 + (t - t0) * .012);
    const fall = eio(prog(t, at('straw', 1, t0) - .3, .6));
    cone(300, -40, 70, 360, 1460, .15 * (1 - eio(prog(t, at('dummy'), .5)) * .8)); cone(780, -40, 70, 360, 1460, .15);
    const step = eio(prog(t, at('dummy') + .2, 1.0));
    cone(lerp(150, 460, step), -40, 70, 360, 1460, .18 * prog(t, at('dummy'), .5));
    strawman(300, 1420, 1.05, fall * 1.4, 1 - fall * .7);
    const stop = eio(prog(t, at('Stop'), .3));
    person(lerp(150, 460, step), 1420, { coat: YOU, walk: step > 0 && step < 1 ? t * 7 : null, ra: [lerp(.12, 1.5, stop), lerp(.1, 2.6, stop)] });
    person(780, 1420, { coat: THEM, flip: true, hat: 'top' });
    quote('That\'s not what I said.', 540, 520, prog(t, at('"That\'s'), .4) * (1 - prog(t, at('Then'), .3)));
    quote('Here\'s what I said.', 540, 580, prog(t, at('Here\'s'), .4) * (1 - prog(t, at('Then'), .3)));
    label('ARGUE WITH YOU, NOT THE STRAW', 540, 520, 30, undefined, prog(t, at('argue'), .5));
  }],
  [at('Has'), t => {
    night(); cam(540, 1200, 1 + (t - at('Has')) * .02); stars(80); moon(820, 340);
    ground(1420); strawman(300, 1420, .9, -1.4, .9);
    person(lerp(560, 800, prog(t, at('Has'), 3)), 1420, { s: .8, coat: YOU, walk: t * 6 });
    label('TELL ME IN THE COMMENTS', 540, 1120, 30, 'rgba(240,236,228,.9)', prog(t, at('Tell'), .6), 8);
    snow(60, .7);
  }],
]);
