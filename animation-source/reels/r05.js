// Reel 5 — Bandwagon (Asch conformity experiment)
function board(x, y, s, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-330, -200, 300, 400, 8); fillOut('#d8d2c4', 4); rr(30, -200, 300, 400, 8); fillOut('#d8d2c4', 4);
  stroke('#1b1c20', 12); line(-180, -110, -180, 130);
  [[90, 170, 'A'], [180, 240, 'B'], [270, 110, 'C']].forEach(([lx, h, c], i) => {
    stroke(i === 1 && hl > 0 ? `rgba(196,115,58,${.4 + .6 * hl})` : '#1b1c20', 12); line(lx, 130 - h, lx, 130);
    label(c, lx, 165, 30, '#1b1c20', 1, 0, 800);
  });
  ctx.restore();
}
const ROW = [150, 280, 410, 540, 670, 800, 930];   // participant = index 5 (second to last)
function lab(t, o = {}) {
  room(1450, '#141518', '#1b1c20');
  board(540, 640, .9, o.hl || 0);
  rr(80, 1300, 920, 26, 4); fillOut('#3b302a');
  ROW.forEach((x, i) => {
    const isP = i === 5;
    const lean = isP ? (o.pLean || 0) : 0;
    person(x, 1450, { s: .62, coat: isP ? '#4a5240' : '#3a3c42', sit: 1, lean, flip: isP && o.pLook ? true : false });
    if (!isP && o.actor) label('ACTOR', x, 1080, 20, 'rgba(200,120,110,.9)', o.actor, 2, 800);
    if (!isP && o.say != null) { const k = i < 5 ? i : i - 1; const a = prog(t, o.say + k * .45, .25); if (a > 0) { ctx.save(); ctx.globalAlpha = a; rr(x - 30, 1060, 60, 56, 12); fillOut('#2c2e34', 2.5); ctx.restore(); label('A', x, 1089, 30, 'rgba(240,236,228,.95)', a, 0, 800); } }
  });
  if (o.spot) cone(ROW[5], -40, 50, 260, 1490, .2 * o.spot);
}

SEQ([
  [0, t => {
    cam(540, 1100, 1 + t * .015); lab(t);
    label('1951', 540, 330, 40, 'rgba(230,180,140,.95)', prog(t, .2, .5), 12, 800);
    person(1000, 1450, { s: .9, coat: '#2e3036', long: true, flip: true, ra: [2.2, 2.4] });
    label('SOLOMON ASCH', 540, 1600, 28, undefined, prog(t, at('Solomon'), .5));
  }],
  [at('three'), t => {
    const t0 = at('three');
    room(1450, '#141518', '#1b1c20'); cam(540, 760, 1.35 + (t - t0) * .02);
    board(540, 760, 1, eio(prog(t, at('obvious'), .5)));
    label('WHICH LINE MATCHES?', 540, 470, 26, undefined, prog(t, at('asked'), .4));
  }],
  [at('But'), t => {
    const t0 = at('But');
    cam(540, 1100, 1 + (t - t0) * .015); lab(t, { actor: prog(t, at('actor'), .4), say: at('one', 1, t0), spot: prog(t, at('Everyone'), .5) });
    label('SAME WRONG ANSWER', 540, 1600, 28, 'rgba(200,120,110,.95)', prog(t, at('wrong'), .4));
  }],
  [at('When'), t => {
    const t0 = at('When');
    cam(ROW[5], 1380, 1.3 + (t - t0) * .02); lab(t, { actor: 1, say: -10, spot: 1, pLook: Math.sin(t * 3) > 0, pLean: .1 });
    const s3 = prog(t, at('three', 1, t0), .5);
    if (s3 > 0) { ctx.save(); ctx.globalAlpha = s3; for (let i = 0; i < 4; i++) mini(ROW[5] - 150 + i * 100, 1720, 2.2, i < 3 && t > at('went') ? '#3a3c42' : '#4a5240'); ctx.restore(); }
    label('3 OUT OF 4', ROW[5], 1580, 30, 'rgba(230,180,140,.95)', s3, 6, 800);
  }],
  [at('They', 1, 20), t => {
    const t0 = at('They', 1, 20);
    cam(540, 1100, 1.05 + (t - t0) * .01); lab(t, { actor: 1, spot: 1, hl: prog(t, at('truth'), .4) * (1 - prog(t, at('chose'), .3)), pLook: t > at('chose') });
    label('THEY SAW THE TRUTH', 540, 330, 28, undefined, prog(t, at('saw'), .4) * (1 - prog(t, at('chose'), .3)));
    label('THEY CHOSE THE CROWD', 540, 330, 28, 'rgba(200,120,110,.95)', prog(t, at('chose'), .4));
  }],
  [at('That'), t => {
    const t0 = at('That');
    night(); cam(540, 1250, 1 + (t - t0) * .015); stars(70); moon(860, 300); ground(1450);
    const wx = lerp(-200, 520, eio(prog(t, t0, 2.5)));
    // a wagon everyone climbs onto
    ctx.save(); ctx.translate(wx, 1450);
    rr(-230, -170, 460, 110, 6); fillOut('#4a3d33'); for (const k of [-140, 140]) { circle(k, -40, 50); fillOut('#2e2622'); stroke(OUT, 2.5); for (let s = 0; s < 4; s++) { const a = s * Math.PI / 4 + t * 2; line(k, -40, k + Math.cos(a) * 46, -40 + Math.sin(a) * 46); } }
    for (let i = 0; i < 9; i++) mini(-200 + i * 50, -170, 1.8, ['#4a5240', '#5a4a40', '#555a4c'][i % 3], SKIN, Math.sin(t * 6 + i) * .3 + .5);
    ctx.restore();
    for (let i = 0; i < 6; i++) { const x = lerp(-500, wx - 300, eio(prog(t, t0 + .3 + i * .2, 2.4))) - i * 40; person(x, 1450 + (i % 2) * 30, { s: .55, coat: ['#4a5240', '#5a4a40', '#555a4c'][i % 3], walk: t * 8 + i }); }
    nameCard('BANDWAGON FALLACY', t, at('bandwagon'));
  }],
  [at('Everyone', 2), t => {
    const t0 = at('Everyone', 2);
    night(); cam(540, 1300, 1 + (t - t0) * .015);
    ctx.fillStyle = '#1e2026'; ctx.fillRect(-400, 1000, W + 800, H);
    for (let r = 0; r < 18; r++) for (let c = 0; c < 22; c++) { const x = ((c * 52 + (r % 2) * 26 + (t - t0) * 60) % 1200) - 60, y = 1040 + r * 50; mini(x, y, 1, ['#4a5240', '#555a4c', '#5a4a40'][(r + c) % 3]); }
    quote('Everyone believes it, so it must be true.', 540, 560, prog(t, t0, .3) * (1 - prog(t, at('"Millions'), .3)));
    quote('Millions bought it, so it must be good.', 540, 560, prog(t, at('"Millions'), .3));
  }],
  [at('But', 2), t => {
    const t0 = at('But', 2);
    night(); cam(540, 1250, 1 + (t - t0) * .015); stars(50);
    ctx.fillStyle = '#1e2026'; ctx.fillRect(-400, 1300, 1300, H); stroke('#3a3d45', 3); line(-400, 1300, 900, 1300); line(900, 1300, 900, H);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 18; c++) { const x = ((c * 56 + (t - t0) * 70) % 1000) - 150, y = 1330 + r * 60 + (r % 2) * 10; if (x < 880) mini(x, y, 1.3, ['#4a5240', '#555a4c', '#5a4a40'][(r + c) % 3]); }
    label('POPULARITY IS NOT PROOF', 540, 520, 30, undefined, prog(t, at('popularity'), .5));
    label('MEDICINE', 540, 620, 26, 'rgba(200,120,110,.9)', prog(t, at('medicine'), .3));
    label('SCIENCE', 540, 680, 26, 'rgba(200,120,110,.9)', prog(t, at('science'), .3));
    label('PEOPLE', 540, 740, 26, 'rgba(200,120,110,.9)', prog(t, at('people', 3), .3));
  }],
  [at('So', 3), t => {
    const t0 = at('So', 3);
    night(); cam(540, 1250, 1 + (t - t0) * .02); stars(80); moon(860, 300); ground(1450); snow(50, .6);
    const gone = eio(prog(t, at('alone?') - .6, 1.0));
    ctx.save(); ctx.globalAlpha = 1 - gone; for (let i = 0; i < 24; i++) { const x = 60 + (i % 12) * 88 + (Math.floor(i / 12) % 2) * 44; if (Math.abs(x - 540) < 90) continue; person(x, 1520 + Math.floor(i / 12) * 90, { s: .5, coat: ['#4a5240', '#555a4c', '#5a4a40'][i % 3] }); } ctx.restore();
    cone(540, -40, 70, 380, 1490, .18);
    person(540, 1450, { s: 1, coat: '#4a5240' });
    quote('Would I still believe this if I were alone?', 540, 560, prog(t, at('"Would'), .3));
  }],
]);
