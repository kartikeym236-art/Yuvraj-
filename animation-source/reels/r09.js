// Reel 9 — Gambler's Fallacy
const FELT = '#1f3a2c';
function chandelier(x, y, a = 1) { ctx.save(); ctx.globalAlpha *= a; stroke('#8a7a5a', 3); line(x, -50, x, y); for (let i = -2; i <= 2; i++) { line(x, y, x + i * 60, y + 40); ctx.save(); ctx.shadowColor = 'rgba(255,220,160,.9)'; ctx.shadowBlur = 25; circle(x + i * 60, y + 46, 9); ctx.fillStyle = '#f0d9a0'; ctx.fill(); ctx.restore(); } ctx.restore(); }
function casino() { room(1700, '#17151a', '#1d1a1e'); for (let x = 60; x < W; x += 240) { rr(x, 380, 120, 420, 60); ctx.fillStyle = '#211d22'; ctx.fill(); stroke('#3a3438', 3); ctx.stroke(); } chandelier(540, 220); }
function counter(n, a = 1, y = 1080) { label('BLACK × ' + n, 540, y, 56, 'rgba(240,236,228,.95)', a, 6, 800); }
function chips(x, y, n, col = '#7a2e30') { for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.ellipse(x, y - i * 9, 30, 10, 0, 0, 7); fillOut(col, 2.5); } }
function wheelAt(t, t0, tl, x = 540, y = 1420, r = 230) { // spins, ball settles on a black pocket at tl
  const k = clamp((t - t0) / Math.max(.1, tl - t0));
  const ang = t * .6, ball = -Math.PI / 2 + (1 - Math.pow(1 - k, 3)) * 14;
  const br = lerp(r + 10, r * .85, k);
  roulette(x, y, r, ang, ball, br);
}
function blackCount(t) { const steps = [[at('black', 1), 1], [at('black', 2), 2], [at('again', 2), 3], [at('10'), 10], [at('15'), 15], [at('black', 3), 26]]; let n = 0; for (const [tt, v] of steps) if (t >= tt) n = v; return n; }

SEQ([
  [0, t => {
    casino(); cam(540, 1300, 1 + t * .01);
    label('AUGUST 18, 1913', 540, 560, 30, 'rgba(230,180,140,.95)', prog(t, at('August'), .5), 8, 800);
    label('MONTE CARLO CASINO', 540, 620, 26, undefined, prog(t, at('Monte'), .5), 8);
    ctx.save(); ctx.beginPath(); ctx.ellipse(540, 1430, 470, 200, 0, 0, 7); fillOut(FELT); ctx.restore();
    const lt = at('landed');
    wheelAt(t, at('roulette') - .3, lt, 540, 1420, 220);
    const n = blackCount(t); if (n > 0) counter(n, 1, 1060);
  }],
  [at('crowd') - .2, t => {
    const t0 = at('crowd') - .2;
    casino(); cam(540, 1350, 1 + (t - t0) * .012);
    ctx.save(); ctx.beginPath(); ctx.ellipse(540, 1450, 470, 170, 0, 0, 7); fillOut(FELT); ctx.restore();
    rr(300, 1380, 200, 110, 8); fillOut('#7a2e30'); rr(580, 1380, 200, 110, 8); fillOut('#151518');
    label('RED', 400, 1435, 30, 'rgba(240,236,228,.9)', 1, 6, 800); label('BLACK', 680, 1435, 30, 'rgba(240,236,228,.9)', 1, 6, 800);
    const bet = prog(t, at('betting'), 2.2), lost = prog(t, at('lost'), .6);
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 1 - lost; chips(340 + i * 40, 1470 - (i % 2) * 20, Math.floor(bet * (6 + i * 2))); ctx.restore(); }
    const gather = prog(t, t0, 1.2);
    const P = [[110, 1720, false, '#2a2a30'], [260, 1760, false, '#4a3236'], [830, 1760, true, '#2f3d66'], [970, 1720, true, '#3d4a40']];
    P.forEach(([x, y, f, c], i) => { ctx.save(); ctx.globalAlpha = clamp(gather * 1.6 - i * .2); person(x, y, { s: 1, coat: c, flip: f, hat: i % 2 ? null : 'top', long: true, lean: lost * .25 * (f ? -1 : 1), ra: [lerp(.3, 1.4, bet * (1 - lost)), lerp(.2, 1.6, bet * (1 - lost))] }); ctx.restore(); });
    counter(blackCount(t), 1, 1060);
    label('RED IS DUE', 540, 600, 34, 'rgba(200,120,110,.95)', prog(t, at('due'), .3) * (1 - prog(t, at('black', 3), .3)), 8, 800);
    label('26 IN A ROW', 540, 600, 34, 'rgba(240,236,228,.95)', prog(t, at('row'), .3) * (1 - prog(t, at('lost'), .3)), 8, 800);
    label('MILLIONS OF FRANCS, LOST', 540, 600, 30, 'rgba(230,180,140,.95)', prog(t, at('lost'), .3), 6, 800);
  }],
  [at('Their'), t => {
    const t0 = at('Their');
    night(); cam(540, 1300, 1 + (t - t0) * .012); stars(40, .5);
    nameCard("GAMBLER'S FALLACY", t, at("gambler's"));
    const r = prog(t, at('past'), 1.4);
    for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = clamp(r * 6 - i); circle(160 + i * 110, 1250, 40); fillOut('#151518'); ctx.restore(); }
    const q = prog(t, at('next'), .4);
    ctx.save(); ctx.globalAlpha = q; circle(540, 1480, 70); fillOut('#2a2c32'); ctx.restore(); label('?', 540, 1480, 64, 'rgba(230,180,140,.95)', q, 0, 800);
    label('PAST SPINS', 540, 1160, 24, undefined, r > 0 ? 1 : 0, 6);
    label('CHANGE THE ODDS?', 540, 1600, 28, undefined, prog(t, at('odds'), .4), 6, 800);
  }],
  [at('But', 1), t => {
    const t0 = at('But', 1);
    night(); cam(540, 1300, 1.05 - (t - t0) * .01); stars(40, .5);
    const cf = prog(t, at('coin') - .4, .4);
    ctx.save(); ctx.globalAlpha = 1 - cf; wheelAt(t, t0 - 5, t0 - 4, 540, 1350, 260); ctx.restore();
    label('NO MEMORY', 540, 1700, 34, 'rgba(230,180,140,.95)', prog(t, at('memory'), .4) * (1 - cf), 8, 800);
    if (cf > 0) { const fl = Math.cos((t - at('coin')) * 14); ctx.save(); ctx.globalAlpha = cf; ctx.translate(540, 1300 - Math.abs(Math.sin((t - at('coin')) * 3)) * 160); ctx.scale(1, Math.abs(fl) < .08 ? .08 : fl); circle(0, 0, 110); fillOut(fl > 0 ? '#7a2e30' : '#151518', 5); ctx.restore(); }
    label('50 / 50', 540, 1600, 44, 'rgba(240,236,228,.95)', prog(t, at('flip'), .3), 8, 800);
    label('RED WAS NEVER DUE', 540, 600, 32, 'rgba(200,120,110,.95)', prog(t, at('never'), .3), 6, 800);
  }],
  [at('We'), t => {
    const t0 = at('We'), q2 = at('It');
    night(); cam(540, 1300, 1 + (t - t0) * .012); stars(40, .5); ground(1700);
    label('WE DO IT TOO', 540, 560, 30, undefined, prog(t, t0, .4) * (1 - prog(t, at("I've"), .3)), 8, 800);
    quote("I've failed five times, so I'm bound to win now.", 540, 600, prog(t, at("I've"), .3) * (1 - prog(t, q2, .3)), 30);
    quote("It hasn't rained in weeks, so it has to rain soon.", 540, 600, prog(t, q2, .3), 30);
    const k = prog(t, q2, .4);
    ctx.save(); ctx.globalAlpha = 1 - k; for (let i = 0; i < 5; i++) { const x = 140 + i * 90; stroke(i < 5 ? '#c0675e' : OUT, 6); line(x - 22, 1150 - 22, x + 22, 1150 + 22); line(x + 22, 1150 - 22, x - 22, 1150 + 22); } ctx.restore();
    ctx.save(); ctx.globalAlpha = 1 - k; rr(640, 1100, 300, 110, 10); fillOut('#2a2c32'); ctx.restore(); label('NEXT: WIN?', 790, 1155, 30, undefined, 1 - k, 4, 800);
    ctx.save(); ctx.globalAlpha = k; moon(760, 1120, 60); ctx.restore();
    label('NO RAIN… YET', 760, 1250, 24, undefined, k, 6);
    const up = 1 - k; person(420, 1700, { s: 1.1, coat: '#4a5240', la: [lerp(-.15, -2.6, up), lerp(-.1, -2.9, up)], ra: [lerp(.15, 2.6, up), lerp(.1, 2.9, up)] });
  }],
  [at('Chance'), t => {
    const t0 = at('Chance');
    casino(); cam(540, 1350, 1.02 + (t - t0) * .01);
    ctx.save(); ctx.beginPath(); ctx.ellipse(540, 1430, 470, 200, 0, 0, 7); fillOut(FELT); ctx.restore();
    wheelAt(t, t0, t0 + 30, 540, 1420, 220);
    label("CHANCE DOESN'T KEEP SCORE", 540, 600, 30, 'rgba(230,180,140,.95)', prog(t, t0 + .2, .4) * (1 - prog(t, at('hear') - .3, .3)), 6, 800);
    quote("It's due.", 540, 600, prog(t, at("it's"), .3), 44);
    const x = prog(t, at('remember'), .3); if (x > 0) { ctx.save(); ctx.globalAlpha = x; stroke('#c0675e', 8); line(400, 600, 680, 600); ctx.restore(); }
    label('REMEMBER 1913', 540, 1780, 30, undefined, prog(t, at('gamblers', 2), .4), 8, 800);
  }],
]);
