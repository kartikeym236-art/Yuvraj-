// Reel 7 — Post Hoc
function dawnSky(k) { // k 0 night .. 1 dawn
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, `rgb(${lerp(20, 34, k)},${lerp(21, 30, k)},${lerp(25, 40, k)})`);
  g.addColorStop(.75, `rgb(${lerp(31, 92, k)},${lerp(33, 58, k)},${lerp(39, 44, k)})`);
  ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
}
function sun(x, y, r = 80, a = 1) { ctx.save(); ctx.globalAlpha *= a; const g = ctx.createRadialGradient(x, y, r * .8, x, y, r * 3.5); g.addColorStop(0, 'rgba(230,150,80,.35)'); g.addColorStop(1, 'rgba(230,150,80,0)'); ctx.fillStyle = g; circle(x, y, r * 3.5); ctx.fill(); circle(x, y, r); ctx.fillStyle = '#d98e55'; ctx.fill(); ctx.restore(); }
function hill(y, col = '#1c1d22') { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-400, H); ctx.lineTo(-400, y + 60); ctx.quadraticCurveTo(540, y - 140, 1480, y + 60); ctx.lineTo(1480, H); ctx.fill(); stroke('#3a3d45', 3); ctx.beginPath(); ctx.moveTo(-400, y + 60); ctx.quadraticCurveTo(540, y - 140, 1480, y + 60); ctx.stroke(); }
function fence(y) { stroke(OUT, LW); for (let x = 60; x < 640; x += 110) { rr(x, y - 160, 22, 160, 3); fillOut('#3b302a'); } rr(40, y - 130, 620, 16, 3); fillOut('#4a3d33'); rr(40, y - 70, 620, 16, 3); fillOut('#4a3d33'); }
function crowPulse(t, times) { let c = 0; for (const tt of times) { const d = t - tt; if (d > 0 && d < .9) c = Math.max(c, Math.sin(d / .9 * Math.PI)); } return c; }
function arrow(x1, y1, x2, y2, a = 1, col = OUT) { ctx.save(); ctx.globalAlpha *= a; stroke(col, 5); line(x1, y1, x2, y2); const an = Math.atan2(y2 - y1, x2 - x1); line(x2, y2, x2 - Math.cos(an - .5) * 26, y2 - Math.sin(an - .5) * 26); line(x2, y2, x2 - Math.cos(an + .5) * 26, y2 - Math.sin(an + .5) * 26); ctx.restore(); }
function cross(x, y, r, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; stroke('#c0675e', 10); line(x - r, y - r, x + r, y + r); line(x + r, y - r, x - r, y + r); ctx.restore(); }
function swimmer(x, y, i) { const b = Math.sin(T * 3 + i) * 5; circle(x, y + b, 16); fillOut(SKIN, 2.5); stroke(OUT, 3); line(x - 26, y + 12 + b, x - 8, y + 4 + b); line(x + 8, y + 4 + b, x + 26, y + 12 - b); }

SEQ([
  [0, t => {
    const sr = eio(prog(t, at('sun') - .3, 2.2));
    dawnSky(sr * .8); cam(540, 1250, 1.04 - t * .006); stars(60, 1 - sr);
    sun(760, lerp(1520, 1080, sr), 90, sr > 0 ? 1 : 0);
    hill(1500); fence(1540);
    rooster(300, 1340, 1.2, crowPulse(t, [at('crows'), at('morning', 2)]));
    const b = prog(t, at('believes'), .4);
    if (b > 0) { ctx.save(); ctx.globalAlpha = b; for (const [x, y, r] of [[390, 1170, 10], [420, 1120, 16]]) { circle(x, y, r); fillOut('#2a2c32', 2.5); } rr(330, 960, 300, 140, 60); fillOut('#2a2c32', 2.5); ctx.restore(); sun(480, 1030, 34, b); }
    label('“I DID THAT.”', 480, 1000 - 100, 26, undefined, 0);
  }],
  [at('Sounds'), t => {
    const t0 = at('Sounds');
    dawnSky(.8); cam(540, 1250, 1 + (t - t0) * .02); sun(760, 1080, 90); hill(1500); fence(1540);
    rooster(300, 1340, 1.2, 0);
    label('SOUNDS SILLY.', 540, 560, 32, undefined, prog(t, t0, .4) * (1 - prog(t, at('But'), .3)));
    label('WE DO IT ALL THE TIME', 540, 560, 32, 'rgba(230,180,140,.95)', prog(t, at('But'), .4), 8, 800);
  }],
  [at('I', 1), t => {
    const t0 = at('I', 1);
    room(1700, '#141518', '#1b1c20'); cam(540, 1300, 1 + (t - t0) * .015);
    person(330, 1700, { s: 1.2, coat: COPPER, la: [-2.6, -2.9], ra: [2.6, 2.9] });
    label('LUCKY SHIRT', 330, 1060, 26, 'rgba(230,180,140,.95)', prog(t, at('lucky'), .4), 6);
    const w = prog(t, at('won'), .4);
    ctx.save(); ctx.globalAlpha = w; rr(620, 1150, 320, 180, 10); fillOut('#1d1e22'); ctx.restore();
    label('WIN 3 – 1', 780, 1240, 42, 'rgba(240,236,228,.95)', w, 4, 800);
    arrow(450, 1300, 610, 1260, prog(t, at('won') + .3, .3));
    label('?', 530, 1210, 40, 'rgba(230,180,140,.95)', prog(t, at('won') + .5, .3), 0, 800);
  }],
  [at('I', 2), t => {
    const t0 = at('I', 2);
    room(1700, '#141518', '#1b1c20'); cam(540, 1300, 1 + (t - t0) * .015);
    chair(380, 1700, 1.1);
    person(390, 1700, { s: 1.15, coat: '#3d4a40', sit: 1, ra: [1.2, 2.6], itemR: () => { rr(-22, -30, 44, 40, 6); fillOut('#d8d2c4', 2.5); stroke('rgba(200,200,205,.4)', 3); for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i < 8; i++) ctx.lineTo(-10 + k * 10 + Math.sin(T * 3 + i + k) * 5, -36 - i * 12); ctx.stroke(); } } });
    label('TEA', 520, 1180, 26, undefined, prog(t, at('tea'), .4), 6);
    // calendar: days pass
    const d = clamp(Math.floor((t - at('Your')) * 2.2) + 1, 0, 7);
    ctx.save(); ctx.globalAlpha = prog(t, at('Your'), .3); rr(660, 1100, 300, 260, 10); fillOut('#d8d4ca'); ctx.fillStyle = '#7a2e30'; ctx.fillRect(660, 1100, 300, 60); ctx.restore();
    label('DAY ' + Math.max(1, d), 810, 1260, 54, 'rgba(30,30,34,.95)', prog(t, at('Your'), .3), 2, 800);
    label('GONE ANYWAY', 810, 1060, 26, 'rgba(230,180,140,.95)', prog(t, at('anyway'), .4), 6);
  }],
  [at('This', 1, 14), t => {
    const t0 = at('This', 1, 14);
    night(); cam(540, 1300, 1 + (t - t0) * .015); stars(40, .5);
    nameCard('POST HOC FALLACY', t, at('post'));
    quote('After this, therefore because of this.', 540, 720, prog(t, at('After', 1, 16), .4), 30);
    const a = prog(t, at('one') - .2, .4), b = prog(t, at('after', 1, 19), .4);
    ctx.save(); ctx.globalAlpha = a; circle(300, 1300, 110); fillOut('#2a2c32'); ctx.restore(); label('A', 300, 1300, 70, 'rgba(240,236,228,.95)', a, 0, 800);
    ctx.save(); ctx.globalAlpha = b; circle(780, 1300, 110); fillOut('#2a2c32'); ctx.restore(); label('B', 780, 1300, 70, 'rgba(240,236,228,.95)', b, 0, 800);
    arrow(430, 1300, 650, 1300, prog(t, at('caused') - .3, .3), COPPER);
    label('THEN', 540, 1240, 24, undefined, b, 6);
    cross(540, 1300, 70, prog(t, at('caused'), .3));
    label('AFTER ≠ BECAUSE', 540, 1560, 32, 'rgba(230,180,140,.95)', prog(t, at('caused') + .3, .4), 6, 800);
  }],
  [at("Here's"), t => {
    const t0 = at("Here's");
    dawnSky(.5); cam(540, 1250, 1 + (t - t0) * .015); sun(820, 400, 70, .8);
    sea(1450, 12, t); ctx.fillStyle = '#5a5040'; ctx.fillRect(-400, 1650, W + 800, H);
    // two rising lines
    const g = eio(prog(t, at('ice') - .2, 2.6));
    ctx.save(); ctx.globalAlpha = prog(t, at('ice') - .2, .4); rr(140, 960, 800, 360, 12); fillOut('rgba(20,20,24,.85)'); ctx.restore();
    const plot = (col, off, lab, a) => { ctx.save(); ctx.globalAlpha = a; stroke(col, 7); ctx.beginPath(); for (let i = 0; i <= 40 * g; i++) { const x = 190 + i * 17, y = 1280 - off - i * 6 - Math.sin(i * .9) * 10; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); };
    plot('#cfc6b4', 0, '', prog(t, at('ice') - .2, .3)); plot('#7a95b5', 40, '', prog(t, at('shark'), .3));
    label('ICE CREAM SALES', 330, 1020, 20, 'rgba(207,198,180,.95)', prog(t, at('ice') - .2, .3), 3);
    label('SHARK ATTACKS', 760, 1020, 20, 'rgba(122,149,181,.95)', prog(t, at('shark'), .3), 3);
    iceCream(220, 1660, 1.4);
    for (let i = 0; i < 2; i++) sharkFin(600 + i * 260 + Math.sin(t + i) * 30, 1500, 1);
    label('ICE CREAM → SHARKS?', 540, 600, 32, undefined, prog(t, at('Does'), .4), 4, 800);
    label('NO.', 540, 680, 44, 'rgba(200,120,110,.95)', prog(t, at('No.'), .3), 8, 800);
  }],
  [at('Summer'), t => {
    const t0 = at('Summer');
    dawnSky(.6); cam(540, 1300, 1.05 - (t - t0) * .015);
    sun(540, 1120, 110, prog(t, t0, .5));
    label('SUMMER', 540, 1120, 34, 'rgba(30,24,20,.9)', prog(t, t0 + .2, .4), 6, 800);
    sea(1550, 12, t); ctx.fillStyle = '#5a5040'; ctx.fillRect(-400, 1700, W + 800, H);
    arrow(450, 1230, 250, 1450, prog(t, at('causes'), .4), COPPER); arrow(630, 1230, 830, 1450, prog(t, at('causes'), .4), COPPER);
    iceCream(220, 1640, 1.3);
    for (let i = 0; i < 4; i++) swimmer(720 + i * 70, 1560, i);
    label('MORE ICE CREAM', 250, 1800, 24, undefined, prog(t, at('buy'), .4), 4);
    label('MORE SWIMMERS', 820, 1800, 24, undefined, prog(t, at('swim'), .4), 4);
    label('SUMMER CAUSES BOTH', 540, 600, 32, 'rgba(230,180,140,.95)', prog(t, at('both'), .4), 6, 800);
  }],
  [at('Leaders'), t => {
    const t0 = at('Leaders');
    const sr = eio(prog(t, at('Or'), 1.2));
    dawnSky(sr * .7); cam(540, 1300, 1 + (t - t0) * .015); stars(40, .5 * (1 - sr));
    sun(540, lerp(1700, 1260, sr), 120, sr > 0 ? 1 : 0);
    room(1700, 'rgba(0,0,0,0)', '#1b1c20');
    person(540, 1660, { s: 1, coat: '#2a2a30', hat: 'top', la: [-2.4, -2.8] });
    podium(540, 1700, 1.1);
    label('LEADERS & GURUS', 540, 560, 30, undefined, prog(t, t0, .4) * (1 - prog(t, at('Since'), .3)));
    quote('Since I took over, things got better.', 540, 600, prog(t, at('Since'), .4) * (1 - prog(t, at('Or'), .3)), 32);
    label('MAYBE.', 540, 1080, 34, undefined, prog(t, at('Maybe'), .3) * (1 - prog(t, at('Or'), .3)), 8, 800);
    label('OR IT WAS JUST SUMMER', 540, 600, 32, 'rgba(230,180,140,.95)', prog(t, at('summer', 2) - .2, .4), 6, 800);
  }],
  [at('Before'), t => {
    const t0 = at('Before');
    const sr = eio(prog(t, at('rooster', 3) - .4, 1.2));
    dawnSky(.3 + sr * .5); cam(540, 1250, 1.06 - (t - t0) * .015); stars(40, .6 * (1 - sr));
    sun(760, lerp(1400, 1120, sr), 90);
    hill(1500); fence(1540);
    rooster(300, 1340, 1.2, 0);
    quote('Could something else explain this?', 540, 600, prog(t, at('Could'), .4), 34);
  }],
]);
