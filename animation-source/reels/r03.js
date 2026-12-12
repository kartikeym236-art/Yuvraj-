// Reel 3 — False Dilemma
const MAN = '#4a5240';
function twoDoors(t, l1, l2, a1 = 1, a2 = 1, glow = 0) {
  door(170, 1420, 230, 460, 0, glow, '#26272c'); door(680, 1420, 230, 460, 0, glow, '#26272c');
  label(l1, 285, 900, 28, 'rgba(240,236,228,.9)', a1, 6, 800); label(l2, 795, 900, 28, 'rgba(240,236,228,.9)', a2, 6, 800);
}
function windowGlow(x, y, g) {
  ctx.fillStyle = '#0b0c10'; ctx.fillRect(x, y, 170, 220); stroke('#55575d', 5); ctx.strokeRect(x, y, 170, 220); line(x + 85, y, x + 85, y + 220); line(x, y + 110, x + 170, y + 110);
  if (g > 0) { ctx.save(); ctx.globalAlpha = g; moon(x + 120, y + 60, 26); ctx.restore(); cone(x + 85, y + 220, 170, 520, 1200 - y - 220 + 200, .16 * g); }
}

SEQ([
  [0, t => {
    room(1420, '#141518', '#1b1c20'); cam(540, 1150, 1 + t * .012);
    twoDoors(t, 'FREEDOM', 'DEATH', prog(t, at('freedom'), .4), prog(t, at('death'), .4));
    const wp = eio(prog(t, .1, 1.7));
    const pan = eio(prog(t, at('panics'), .3));
    person(540, 1520, { s: .9, coat: '#26262b', hat: 'bicorne', long: true });
    person(lerp(-100, 460, wp), 1700, { s: 1.15, coat: MAN, walk: wp < 1 ? t * 7 : null, la: [lerp(-.12, -2.6, pan), lerp(-.05, -2.9, pan)], ra: [lerp(.12, 2.6, pan), lerp(.1, 2.9, pan)] });
    label('CHOOSE.', 540, 520, 30, undefined, prog(t, at('death') + .4, .4) * (1 - prog(t, at('notices'), .4)));
  }],
  [at('He', 2), t => {
    const t0 = at('He', 2);
    room(1420, '#141518', '#1b1c20'); cam(540, 1150, 1.02 - (t - t0) * .02);
    twoDoors(t, 'FREEDOM', 'DEATH');
    windowGlow(60, 360, eio(prog(t, at('window'), .8)));
    person(540, 1520, { s: .9, coat: '#26262b', hat: 'bicorne', long: true });
    person(460, 1700, { s: 1.15, coat: MAN, la: [-2.6, -2.9], ra: [2.6, 2.9] });
    label('THE WINDOW', 145, 640, 26, undefined, prog(t, at('window') + .3, .5));
  }],
  [at('That\'s'), t => {
    const t0 = at('That\'s');
    room(1420, '#131417', '#1a1b1f'); cam(540, 1150, 1 + (t - t0) * .012);
    const q1 = at('"Either'), q2 = at('"If'), q3 = at('"Buy');
    const k = t < q2 ? 0 : t < q3 ? 1 : 2;
    const labs = [['WITH US', 'AGAINST US'], ['DO THIS', 'NO LOVE'], ['BUY NOW', 'MISS OUT']][k];
    const ka = prog(t, [q1, q2, q3][k], .3);
    twoDoors(t, labs[0], labs[1], ka, ka, .2);
    person(540, 1700, { s: 1.1, coat: '#26262b', hat: 'top', long: true, la: [-1.2, -1.4], ra: [1.2, 1.4] });
    label('MANIPULATORS', 540, 520, 30, undefined, prog(t, at('manipulators'), .5) * (1 - prog(t, q1, .3)));
    quote(['Either you\'re with us, or against us.', 'If you really loved me, you\'d do this.', 'Buy now, or miss out forever.'][k], 540, 560, prog(t, [q1, q2, q3][k], .3));
  }],
  [at('Only', 1), t => {
    const t0 = at('Only', 1);
    room(1420, '#111215', '#18191c'); cam(540, 1100, 1.05 + (t - t0) * .02);
    twoDoors(t, 'A', 'B', 1, 1, .35);
    nameCard('FALSE DILEMMA', t, at('false'));
    label('ONLY TWO OPTIONS?', 540, 1560, 28, undefined, prog(t, t0, .5));
  }],
  [at('The', 1, 23), t => {
    const t0 = at('The', 1, 23);
    room(1420, '#111215', '#18191c'); cam(540, 1150, 1.05 - (t - t0) * .02);
    const show = eio(prog(t, at('all'), .6)), erase = eio(prog(t, at('erased') - .4, .8));
    for (let i = 0; i < 6; i++) { if (i === 1 || i === 4) continue; const x = 40 + i * 175; ctx.save(); ctx.globalAlpha = show * (1 - erase); ctx.setLineDash([12, 10]); door(x, 1420, 140, 380, 0, 0, '#1c1d21'); ctx.setLineDash([]); ctx.restore(); }
    door(215, 1420, 140, 380, 0, .3, '#26272c'); door(740, 1420, 140, 380, 0, .3, '#26272c');
    label('HIDDEN OPTIONS', 540, 640, 30, undefined, show * (1 - erase));
    label('QUIETLY ERASED', 540, 640, 30, 'rgba(200,120,110,.95)', erase);
  }],
  [at('Life'), t => {
    const t0 = at('Life');
    night(); cam(540, 1200, 1 + (t - t0) * .02); stars(70); moon(860, 300);
    ground(1420); snow(40, .5);
    ctx.fillStyle = '#2b2d33'; ctx.beginPath(); ctx.moveTo(470, H); ctx.lineTo(530, 1420); ctx.lineTo(550, 1420); ctx.lineTo(610, H); ctx.fill();
    signpost(260, 1420, 'A', .9); signpost(820, 1420, 'B', .9);
    const more = prog(t, at('usually'), .4);
    if (more > 0) { ctx.save(); ctx.globalAlpha = more; signpost(540, 1300, 'C', .8); ctx.restore(); }
    const nt = prog(t, at('"neither'), .4); if (nt > 0) { ctx.save(); ctx.globalAlpha = nt; signpost(540, 1000, 'NEITHER, THANKS', .9); ctx.restore(); }
    person(540, 1700, { s: 1, coat: MAN, long: false });
  }],
  [at('So'), t => {
    const t0 = at('So');
    room(1420, '#141518', '#1b1c20'); cam(540, 1150, 1 + (t - t0) * .012);
    const slow = prog(t, at('slow'), .5);
    twoDoors(t, 'A', 'B', 1, 1, .2);
    const g = eio(prog(t, at('look'), .8));
    windowGlow(60, 360, Math.max(.15, g));
    const turn = g > .3;
    person(560, 1520, { s: .9, coat: '#26262b', hat: 'bicorne', long: true, ra: [lerp(1.4, .12, slow), lerp(1.4, .1, slow)], la: [lerp(-1.4, -.12, slow), lerp(-1.4, -.05, slow)] });
    const wk = eio(prog(t, at('look') + .3, 1.6));
    person(lerp(420, 200, wk), 1700, { s: 1.15, coat: MAN, flip: turn, walk: wk > 0 && wk < 1 ? t * 6 : null });
    label('SLOW DOWN', 540, 520, 30, undefined, slow * (1 - prog(t, at('"Who'), .3)));
    quote('Who decided there are only two?', 540, 560, prog(t, at('"Who'), .3) * (1 - prog(t, at('look'), .3)));
    label('FOLLOW FOR MORE', 540, 520, 30, 'rgba(240,236,228,.9)', prog(t, at('Follow'), .5), 8);
  }],
]);
