// Reel 8 — Sunk Cost
const GOV = '#2f3d66', GOV2 = '#4a3236', ME = '#4a5240';
function arrowR(x1, y1, x2, y2, a = 1, col = OUT) { ctx.save(); ctx.globalAlpha *= a; stroke(col, 5); line(x1, y1, x2, y2); const an = Math.atan2(y2 - y1, x2 - x1); line(x2, y2, x2 - Math.cos(an - .5) * 26, y2 - Math.sin(an - .5) * 26); line(x2, y2, x2 - Math.cos(an + .5) * 26, y2 - Math.sin(an + .5) * 26); ctx.restore(); }
function pit(x, y, w, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, w, w * .22, 0, 0, 7); const g = ctx.createRadialGradient(x, y, 4, x, y, w); g.addColorStop(0, '#000'); g.addColorStop(1, '#0e0f12'); ctx.fillStyle = g; ctx.fill(); stroke('#3a3d45', 4); ctx.stroke(); ctx.restore(); }
function fallInto(x, y, t0, t, draw, dur = .9) { const k = prog(t, t0, dur); if (k <= 0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 1 - clamp((k - .8) * 5); draw(x + Math.sin(k * 3) * 20, lerp(y - 520, y, k * k), 1 - k * .5); ctx.restore(); }
function clock(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 40); fillOut('#d8d4ca'); stroke('#222', 4); line(0, 0, 0, -26); line(0, 0, 18, 6); ctx.restore(); }
function cal(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-40, -40, 80, 80, 6); fillOut('#d8d4ca'); ctx.fillStyle = '#7a2e30'; ctx.fillRect(-40, -40, 80, 20); ctx.restore(); }
function screen(x, y, w, h, t, a = 1) { ctx.save(); ctx.globalAlpha *= a; rr(x - w / 2, y - h / 2, w, h, 6); ctx.fillStyle = '#3a3d48'; ctx.fill(); stroke(OUT, 3); ctx.stroke(); ctx.globalAlpha *= .5 + .2 * Math.sin(t * 9); ctx.fillStyle = 'rgba(200,210,230,.25)'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.restore(); }

SEQ([
  [0, t => {
    night(); cam(540, 1300, 1 + t * .012); stars(60);
    ground(1600);
    label('1960s', 540, 560, 30, 'rgba(230,180,140,.95)', prog(t, .2, .6), 10, 800);
    label('BRITAIN', 300, 1100, 28, undefined, prog(t, at('Britain'), .4), 6);
    label('+', 540, 1100, 30, undefined, prog(t, at('France'), .3), 0);
    label('FRANCE', 780, 1100, 28, undefined, prog(t, at('France'), .4), 6);
    const fly = eio(prog(t, at('faster'), 1.4));
    const x = lerp(520, 900, fly), y = lerp(1560, 1280, fly);
    if (fly > 0) { ctx.save(); stroke('rgba(230,226,216,.35)', 3); for (let i = 0; i < 6; i++) line(x - 440 - i * 30 - rnd(i) * 120, y - 80 + i * 26, x - 600 - i * 40, y - 80 + i * 26); ctx.restore(); }
    jet(x, y, .75, -.22 * fly);
    label('FASTER THAN SOUND', 540, 1780, 26, 'rgba(230,180,140,.95)', prog(t, at('sound'), .4), 6, 800);
  }],
  [at('costs') - .2, t => {
    const t0 = at('costs') - .2;
    room(1600, '#141518', '#1b1c20'); cam(540, 1300, 1 + (t - t0) * .015);
    const g = eio(prog(t, t0, 2.2));
    const bars = [.12, .2, .32, .5, .75, 1];
    bars.forEach((h, i) => { const hh = 520 * h * clamp(g * 1.4 - i * .1); rr(170 + i * 130, 1560 - hh, 90, hh, 4); fillOut(i > 3 ? '#7a2e30' : '#3a3d45'); });
    label('COSTS', 540, 1660, 30, undefined, prog(t, t0, .4), 8, 800);
    label('EXPLODED', 540, 1720, 30, 'rgba(200,120,110,.95)', prog(t, at('exploded'), .3), 8, 800);
    quote('It will never make its money back.', 540, 620, prog(t, at('warned'), .4), 32);
    label('EXPERTS', 540, 560, 26, undefined, prog(t, at('Experts'), .4), 8);
  }],
  [at('But', 1), t => {
    const t0 = at('But', 1);
    night(); cam(540, 1300, 1.02 + (t - t0) * .012); stars(40, .5); ground(1600);
    jet(560, 1460, .7);
    const pour = (x, ph) => { for (let i = 0; i < 4; i++) { const k = ((t - t0) * 1.3 + i * .25 + ph) % 1; coin(lerp(x, 560, k), 1380 - Math.sin(k * Math.PI) * 220 + k * 40, 16, 1 - k); } };
    person(150, 1600, { s: 1, coat: GOV, ra: [2.2, 2.6], walk: null }); pour(200, 0);
    person(930, 1600, { s: 1, coat: GOV2, flip: true, ra: [2.2, 2.6] }); pour(880, .5);
    label('KEPT GOING', 540, 560, 30, undefined, prog(t, at('kept'), .4) * (1 - prog(t, at('Why'), .3)), 8, 800);
    label('WHY?', 540, 600, 48, 'rgba(230,180,140,.95)', prog(t, at('Why'), .3) * (1 - prog(t, at('Because'), .3)), 10, 800);
    label('ALREADY SPENT SO MUCH', 540, 600, 32, undefined, prog(t, at('already'), .3) * (1 - prog(t, at('Stopping'), .3)), 6, 800);
    label('STOPPING = ADMITTING WASTE', 540, 600, 30, 'rgba(200,120,110,.95)', prog(t, at('Stopping'), .3), 6, 800);
  }],
  [at('poured') - .4, t => {
    const t0 = at('poured') - .4;
    night(); cam(540, 1300, 1.04 - (t - t0) * .01); stars(40, .5); ground(1600);
    pit(540, 1600, 330);
    for (let i = 0; i < 26; i++) { const k = ((t - t0) * .9 + rnd(i)) % 1; coin(540 + (rnd(i + 9) - .5) * 300, lerp(1050, 1600, k * k), 18, k < .9 ? 1 : (1 - k) * 10); }
    label('MORE.', 540, 600, 40, undefined, prog(t, at('more'), .3) * (1 - prog(t, at('never', 2), .3)), 10, 800);
    label('NEVER EARNED IT BACK', 540, 600, 30, 'rgba(200,120,110,.95)', prog(t, at('never', 2), .3), 6, 800);
  }],
  [at('Economists'), t => {
    const t0 = at('Economists'), td = at('Today');
    night(); cam(540, 1300, 1 + (t - t0) * .012); stars(50, .6); ground(1600);
    pit(540, 1600, 330, .8);
    for (let i = 0; i < 14; i++) { const k = ((t - t0) * .5 + rnd(i)) % 1; coin(540 + (rnd(i + 9) - .5) * 300, lerp(1250, 1600, k * k), 16, k < .9 ? .7 : (1 - k) * 7); }
    label('THE CONCORDE FALLACY', 540, 640, 34, 'rgba(230,180,140,.95)', prog(t, at('Concord', 2), .6) * (1 - prog(t, td, .3)), 10, 800);
    nameCard('SUNK COST FALLACY', t, at('sunk'));
    label('CONTINUING ONLY BECAUSE', 540, 1060, 28, undefined, prog(t, at('continuing'), .4), 4);
    label("OF WHAT YOU'VE ALREADY PUT IN", 540, 1110, 28, undefined, prog(t, at('put'), .4), 4);
  }],
  [at('You', 1), t => {
    const t0 = at('You', 1);
    room(1700, '#0f1013', '#16171a'); cam(540, 1350, 1 + (t - t0) * .015);
    screen(540, 1120, 760, 380, t, 1);
    label('TERRIBLE MOVIE', 540, 1120, 34, 'rgba(240,236,228,.5)', prog(t, at('terrible'), .4), 8, 800);
    for (let i = 0; i < 5; i++) chair(140 + i * 200, 1760, 1);
    person(540, 1760, { s: 1.05, coat: ME, sit: 1, la: [-.4, -2.6], ra: [.4, 2.6] });
    const tk = prog(t, at('ticket'), .4);
    ctx.save(); ctx.globalAlpha = tk; ctx.translate(760, 1460); ctx.rotate(-.15); rr(-80, -38, 160, 76, 6); fillOut('#c9a24a'); ctx.restore();
    label('PAID', 760, 1455, 28, 'rgba(30,24,20,.9)', tk, 6, 800);
  }],
  [at('Staying'), t => {
    const t0 = at('Staying');
    night(); cam(540, 1300, 1 + (t - t0) * .015); stars(50, .6); moon(820, 360); ground(1650);
    rr(250, 1520, 580, 20, 4); fillOut('#3b302a'); rr(280, 1540, 16, 110, 3); fillOut('#3b302a'); rr(784, 1540, 16, 110, 3); fillOut('#3b302a');
    person(420, 1650, { s: 1, coat: ME, sit: 1, flip: true });
    person(660, 1650, { s: 1, coat: '#5a4636', sit: 1, hair: 'tail' });
    label('5 YEARS', 540, 1120, 40, 'rgba(230,180,140,.95)', prog(t, at('five'), .4), 8, 800);
  }],
  [at('But', 2), t => {
    const t0 = at('But', 2);
    night(); cam(540, 1300, 1.03 - (t - t0) * .01); stars(40, .5); ground(1600);
    pit(540, 1600, 330);
    fallInto(400, 1600, at('money', 2), t, (x, y, s) => { for (let i = 0; i < 3; i++) coin(x + i * 30, y - i * 10, 24 * s); });
    fallInto(560, 1600, at('time'), t, (x, y, s) => clock(x, y, s * 1.4));
    fallInto(700, 1600, at('years', 2), t, (x, y, s) => cal(x, y, s * 1.4));
    label('GONE EITHER WAY', 540, 600, 34, undefined, prog(t, at('gone'), .4), 8, 800);
  }],
  [at('question') - .5, t => {
    const t0 = at('question') - .5;
    room(1700, '#141518', '#1b1c20'); cam(540, 1300, 1 + (t - t0) * .012);
    const op = eio(prog(t, at('smartest') - .4, .8));
    door(800, 1700, 200, 380, op, op * .8, '#26272c');
    const wk = eio(prog(t, at('smartest'), 1.4));
    person(lerp(360, 880, wk), 1700, { s: 1.1, coat: ME, walk: wk > 0 && wk < 1 ? t * 6 : null, a: 1 - prog(t, at('stop') + .2, .5) });
    label('THE ONLY QUESTION', 540, 560, 28, undefined, prog(t, t0, .4) * (1 - prog(t, at('Knowing'), .3)), 8);
    quote('Knowing what I know now,', 540, 580, prog(t, at('Knowing'), .3) * (1 - prog(t, at('If'), .3)), 34);
    quote('would I start this today?', 540, 640, prog(t, at('would', 2), .3) * (1 - prog(t, at('If'), .3)), 34);
    label('IF NO —', 540, 580, 34, undefined, prog(t, at('If'), .3), 8, 800);
    label('STOP.', 540, 660, 52, 'rgba(230,180,140,.95)', prog(t, at('stop'), .3), 12, 800);
  }],
]);
