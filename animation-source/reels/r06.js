// Reel 6 — Appeal to Authority
const WHITE = '#d8d4ca', TOP = '#2a2a30';
function labCoat(x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  stroke(OUT, LW / s); ctx.beginPath(); ctx.moveTo(-70, -150); ctx.lineTo(0, -185); ctx.lineTo(70, -150); ctx.stroke(); line(0, -185, 0, -205); ctx.beginPath(); ctx.arc(8, -210, 9, Math.PI, Math.PI * 2.3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -160); ctx.lineTo(40, -160); ctx.lineTo(95, -110); ctx.lineTo(80, 60); ctx.lineTo(55, 60); ctx.lineTo(60, -60); ctx.lineTo(52, 150); ctx.lineTo(-52, 150); ctx.lineTo(-60, -60); ctx.lineTo(-55, 60); ctx.lineTo(-80, 60); ctx.lineTo(-95, -110); ctx.closePath(); fillOut(WHITE, LW / s);
  stroke('rgba(40,40,45,.5)', 2 / s); line(0, -160, 0, 150); line(-20, -160, 0, -100); line(20, -160, 0, -100);
  ctx.restore();
}
function vBadge(x, y, r = 60, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath();
  for (let i = 0; i < 24; i++) { const ang = i * Math.PI / 12, rr2 = i % 2 ? r * .86 : r; ctx.lineTo(x + Math.cos(ang) * rr2, y + Math.sin(ang) * rr2); }
  ctx.closePath(); fillOut('#3a5a8a'); stroke(OUT, 7); ctx.beginPath(); ctx.moveTo(x - r * .4, y); ctx.lineTo(x - r * .1, y + r * .3); ctx.lineTo(x + r * .45, y - r * .3); ctx.stroke(); ctx.restore();
}
function plaque(x, y, txt, a = 1) { ctx.save(); ctx.globalAlpha *= a; rr(x - 110, y - 50, 220, 100, 8); fillOut('#6a5a3a'); ctx.restore(); label(txt, x, y, 46, 'rgba(240,230,200,.95)', a, 4, 800); }
function starFace(x, y, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; cone(x, y - 260, 30, 260, 330, .18);
  circle(x, y, 52); fillOut(SKIN); ctx.beginPath(); for (let i = 0; i < 10; i++) { const ang = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 14 : 34; ctx.lineTo(x + 70 + Math.cos(ang) * r, y - 60 + Math.sin(ang) * r); } ctx.closePath(); fillOut('#c9a24a', 2.5); ctx.restore();
}
function chart(x, y, a = 1) { ctx.save(); ctx.globalAlpha *= a; rr(x - 80, y - 110, 160, 130, 6); fillOut('#d8d4ca'); ctx.fillStyle = '#3a3d45'; [40, 70, 55, 95].forEach((h, i) => ctx.fillRect(x - 60 + i * 32, y + 5 - h, 20, h)); ctx.restore(); }
const doc = (x, y, o = {}) => person(x, y, Object.assign({ coat: WHITE, long: true }, o));

SEQ([
  [0, t => {
    night(); cam(540, 1250, 1 + t * .015); stars(50, .6);
    label('1940s', 540, 560, 30, 'rgba(230,180,140,.95)', prog(t, .3, .6), 10, 800);
    ctx.save(); cone(540, 760, 60, 640, 860, .13); ctx.restore();
    poster(540, 1260, 540, 640, () => {
      label('MORE DOCTORS', 0, -250, 44, 'rgba(240,230,200,.95)', 1, 3, 800);
      label('SMOKE CAMELS', 0, -195, 44, 'rgba(230,180,140,.95)', 1, 3, 800);
      label('THAN ANY OTHER CIGARETTE', 0, -145, 18, 'rgba(240,230,200,.7)', 1, 3, 600);
      doc(0, 330, { s: .78, ra: [.9, 2.6], itemR: () => cigarette(0, 0, 55, -.5, t) });
    });
    const cr = prog(t, at('millions'), .8);
    for (let i = 0; i < 18; i++) { const x = 40 + i * 58 + (i % 2) * 14, y = 1760 + (i % 3) * 40; ctx.save(); ctx.globalAlpha = clamp(cr * 2 - i / 18); mini(x, y, 1.6, ['#3a3d45', '#4a4036', '#3d4a40'][i % 3]); ctx.restore(); }
  }],
  [at('doctors', 2), t => {
    const t0 = at('doctors', 2);
    night(); cam(540, 1300, 1.05 + (t - t0) * .02);
    cone(540, 500, 40, 520, 1200, .18); ground(1700);
    doc(540, 1700, { s: 1.25, ra: [.9, 2.6], itemR: () => cigarette(0, 0, 60, -.5, t, prog(t, at('smoked'), .5)) });
    label('THE PEOPLE WE TRUST', 540, 560, 30, undefined, prog(t, at('trust'), .5) * (1 - prog(t, at('So'), .3)));
    quote('If doctors smoke them, how bad could they be?', 540, 580, prog(t, at('So'), .4), 32);
  }],
  [at('Very'), t => {
    const t0 = at('Very');
    room(1500, '#141518', '#1b1c20'); cam(540, 1250, 1 + (t - t0) * .015);
    bed(330, 1500, 1.3);
    for (let i = 0; i < 5; i++) { ctx.save(); stroke(`rgba(200,200,205,${.18})`, 6); ctx.beginPath(); for (let k = 0; k < 20; k++) ctx.lineTo(150 + i * 90 + Math.sin(t * 1.5 + k * .6 + i) * 30, 1380 - k * 30); ctx.stroke(); ctx.restore(); }
    label('VERY BAD.', 540, 560, 36, 'rgba(200,120,110,.95)', prog(t, at('Very'), .4), 8, 800);
    const k = prog(t, at('tobacco'), .5);
    ctx.save(); ctx.globalAlpha = k; person(820, 1500, { s: 1, coat: TOP, hat: 'top', long: true, la: [-.6, -2.4], ra: [.6, 2.4] }); ctx.restore();
    const nc = Math.floor(clamp((t - at('tobacco')) * 6, 0, 10)); for (let i = 0; i < nc; i++) coin(820, 1450 - i * 14, 26);
    label('THEY KNEW', 820, 1060, 28, undefined, prog(t, at('knew'), .4), 6);
  }],
  [at('Borrow'), t => {
    const t0 = at('Borrow');
    night(); cam(540, 1300, 1.08 + (t - t0) * .03); cone(540, 600, 40, 520, 1100, .15); ground(1700);
    const w = eio(prog(t, t0 + .2, 1));
    person(540, 1700, { s: 1.25, coat: TOP, hat: 'top', long: true, a: 1 - w });
    person(540, 1700, { s: 1.25, coat: WHITE, hat: 'top', long: true, a: w });
    label('BORROWED AUTHORITY', 540, 560, 32, 'rgba(230,180,140,.95)', prog(t, at('authority'), .5), 8, 800);
  }],
  [at('This', 1, 18), t => {
    const t0 = at('This', 1, 18);
    night(); cam(540, 1350, 1 + (t - t0) * .015); ground(1700);
    nameCard('APPEAL TO AUTHORITY', t, at('appeal'));
    cone(540, 900, 40, 340, 800, .2);
    doc(540, 1700, { s: 1.1, la: [-.4, -2.2] });
    const nod = prog(t, at('believing'), .5);
    for (let i = 0; i < 8; i++) { const x = 80 + i * 130 + (i > 3 ? 120 : 0); if (x > 960) continue; ctx.save(); ctx.globalAlpha = nod; ctx.translate(x, 1820); ctx.rotate(Math.sin(t * 5 + i) * .06 * nod); mini(0, 0, 1.8, '#3a3d45'); ctx.restore(); }
    label('“IMPORTANT-SOUNDING”', 540, 1050, 26, undefined, prog(t, at('important'), .4), 4);
  }],
  [at('A', 1, 24), t => {
    const t0 = at('A', 1, 24);
    room(1700, '#131417', '#1a1b1f'); cam(540, 1250, 1 + (t - t0) * .015);
    labCoat(300, 1200, .9, prog(t, at('coat'), .35));
    plaque(780, 1150, 'DR.', prog(t, at('title'), .35));
    vBadge(300, 1530, 70, prog(t, at('badge'), .35));
    starFace(780, 1560, prog(t, at('face'), .35));
    label('LOOKS LIKE TRUTH', 540, 560, 30, undefined, prog(t, at('famous') + .3, .5));
  }],
  [at('But', 1), t => {
    const t0 = at('But', 1);
    night(); cam(540, 1300, 1.02 + (t - t0) * .015); ground(1700);
    ctx.save(); ctx.setLineDash([14, 12]); stroke('rgba(230,226,216,.4)', 3); ctx.beginPath(); ctx.ellipse(330, 1700, 230, 50, 0, 0, 7); ctx.stroke(); ctx.restore();
    label('THEIR FIELD', 330, 1790, 22, undefined, prog(t, at('outside') - .5, .4), 4);
    const out = eio(prog(t, at('outside'), 1));
    doc(lerp(330, 790, out), 1700, { s: 1.1, walk: out > 0 && out < 1 ? t * 6 : null, la: [-.5, -2.3] });
    label('CAN BE WRONG', 540, 1020, 30, 'rgba(200,120,110,.95)', prog(t, at('wrong'), .4), 6);
    label('CAN BE PAID', 540, 1110, 30, 'rgba(230,180,140,.95)', prog(t, at('paid'), .4), 6);
    label('CAN TALK OUTSIDE WHAT THEY KNOW', 540, 1200, 26, undefined, prog(t, at('outside'), .4), 4);
    const p = prog(t, at('paid'), 1.2); for (let i = 0; i < 7; i++) { const k = clamp(p * 1.8 - i * .12); if (k > 0) coin(150 + (i % 2) * 8, lerp(1250, 1680 - i * 12, k), 22); }
  }],
  [at('real') - .3, t => {
    const t0 = at('real') - .3;
    room(1700, '#131417', '#1a1b1f'); cam(540, 1300, 1 + (t - t0) * .015);
    doc(290, 1700, { s: 1.05, ra: [2.2, 2.4] }); chart(440, 1240, prog(t, at('evidence'), .4));
    label('EVIDENCE', 290, 1020, 30, 'rgba(160,200,160,.95)', prog(t, at('evidence'), .4), 6);
    const w = prog(t, at('weak'), .4);
    ctx.save(); ctx.globalAlpha = w; person(790, 1700, { s: 1.05, coat: TOP, hat: 'top', long: true, la: [-2.2, -2.4] }); ctx.restore();
    vBadge(650, 1250, 46, w);
    label('JUST A BADGE', 790, 1020, 30, 'rgba(200,120,110,.95)', prog(t, at('badge', 2), .4), 6);
  }],
  [at('So', 2), t => {
    const t0 = at('So', 2), q = at('Which'), e = at("what's"), f = at('Because', 2);
    night(); cam(540, 1300, 1 + (t - t0) * .015); stars(40, .5);
    quote('Experts agree.', 540, 580, prog(t, at('experts', 2), .3) * (1 - prog(t, at('ask'), .3)), 40);
    label('ASK TWO QUESTIONS', 540, 660, 32, 'rgba(230,180,140,.95)', prog(t, at('ask'), .3) * (1 - prog(t, f, .3)), 8, 800);
    label('1. WHICH EXPERTS?', 540, 1080, 34, 'rgba(240,236,228,.95)', prog(t, q, .3) * (1 - prog(t, f, .3)), 4, 800);
    label("2. WHAT'S THE EVIDENCE?", 540, 1180, 34, 'rgba(240,236,228,.95)', prog(t, e, .3) * (1 - prog(t, f, .3)), 4, 800);
    const c = prog(t, f, .5);
    labCoat(540, 1450, 1.1, c);
    label('A LAB COAT IS NOT A PROOF', 540, 1720, 30, 'rgba(230,180,140,.95)', prog(t, at('proof') - .2, .4), 6, 800);
  }],
]);
