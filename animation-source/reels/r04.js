// Reel 4 — Slippery Slope
const SLOPE = [[60, 1050], [1020, 1560]];               // a downhill ledge
const slopeY = x => lerp(SLOPE[0][1], SLOPE[1][1], (x - SLOPE[0][0]) / (SLOPE[1][0] - SLOPE[0][0]));
const SL = Math.atan2(SLOPE[1][1] - SLOPE[0][1], SLOPE[1][0] - SLOPE[0][0]);
function slopeBG(t) {
  night(); stars(60); moon(860, 300);
  ctx.fillStyle = '#25272d'; ctx.beginPath(); ctx.moveTo(-400, SLOPE[0][1]); ctx.lineTo(SLOPE[0][0], SLOPE[0][1]); ctx.lineTo(SLOPE[1][0], SLOPE[1][1]); ctx.lineTo(W + 400, SLOPE[1][1]); ctx.lineTo(W + 400, H + 400); ctx.lineTo(-400, H + 400); ctx.closePath(); ctx.fill();
  stroke('#4a4d55', 4); ctx.beginPath(); ctx.moveTo(-400, SLOPE[0][1]); ctx.lineTo(SLOPE[0][0], SLOPE[0][1]); ctx.lineTo(SLOPE[1][0], SLOPE[1][1]); ctx.lineTo(W + 400, SLOPE[1][1]); ctx.stroke();
}
const DOM = [['RETAKE ONE TEST', 'retake'], ['EVERY TEST', 'every'], ['NOBODY STUDIES', 'nobody'], ['GRADES MEAN NOTHING', 'grades'], ['SYSTEM COLLAPSES', 'collapse']];
function dominoes(t, fallT = 1e9, qa = 0, flat = 0) {
  DOM.forEach(([txt, w], i) => {
    const x = 210 + i * 175, y = slopeY(x);
    const fall = eio(prog(t, fallT + i * .28, .35));
    const ang = SL + fall * (Math.PI / 2 - .25) - flat * (Math.PI / 2 + .3);
    const appear = prog(t, at(w === 'retake' ? 'students' : w === 'every' ? 'every' : w), .35);
    ctx.save(); ctx.globalAlpha = appear; domino(x, y, ang, null, .9); ctx.restore();
    if (fall < .3 && flat < .3) label(txt, x, y + 46, 20, 'rgba(230,226,216,.85)', appear * (1 - Math.max(fall, flat) * 3), 2, 800);
    if (qa > 0 && i < 4) label('?', x + 88, slopeY(x + 88) - 120, 48, 'rgba(230,180,140,.95)', qa * prog(t, at('step') + i * .25, .3), 0, 800);
  });
}

SEQ([
  [0, t => { slopeBG(t); cam(540, 1250, 1 + t * .012); dominoes(t); label('SOUNDS SCARY?', 540, 520, 30, undefined, prog(t, at('Sounds'), .5)); }],
  [at('Now'), t => {
    const t0 = at('Now');
    slopeBG(t); cam(560, 1250, 1.12 + (t - t0) * .01);
    dominoes(t, at('pushed') + .2, 1);
    const push = eio(prog(t, at('pushed') - .3, .4));
    person(100, SLOPE[0][1], { s: .8, coat: '#26262b', hat: 'top', long: true, ra: [lerp(.12, 1.5, push), lerp(.1, 1.5, push)] });
    label('EVERY STEP IS A GUESS', 540, 520, 30, undefined, prog(t, at('guess') - .5, .5));
  }],
  [at('This'), t => {
    const t0 = at('This');
    ctx.save(); cam(540, 1250, 1 + (t - t0) * .015); ctx.translate(260, 0); slopeBG(t);
    const step = eio(prog(t, at('step', 1, t0) - .2, .5)), slide = eio(prog(t, at('slide'), at('disaster') - at('slide') + .4));
    const x = lerp(lerp(-40, 90, step), 1150, slide);
    person(x, (x <= 60 ? SLOPE[0][1] : slopeY(x)) - 4, { s: .8, coat: '#4a5240', rot: 0, lean: slide > 0 && slide < 1 ? -.35 : 0, la: slide > 0 ? [-2.2, -2.6] : undefined, ra: slide > 0 ? [2.2, 2.6] : undefined, walk: step > 0 && step < 1 ? t * 7 : null });
    ctx.restore();
    nameCard('SLIPPERY SLOPE FALLACY', t, at('slippery'));
    label('ONE SMALL STEP', 540, 700, 28, undefined, prog(t, at('small'), .4) * (1 - prog(t, at('slide'), .3)));
    label('...TO DISASTER?', 540, 700, 28, 'rgba(200,120,110,.95)', prog(t, at('disaster'), .4));
  }],
  [at('It\'s'), t => {
    const t0 = at('It\'s');
    room(1450, '#131417', '#1a1b1f'); cam(540, 1150, 1 + (t - t0) * .015);
    const g = eio(prog(t, at('fear'), 1.4));
    // fear: a giant shadow growing on the wall
    ctx.save(); ctx.globalAlpha = .55; ctx.translate(540, 1450); ctx.scale(1 + g * 2.6, 1 + g * 2.6); person(0, 0, { coat: '#08080a', pants: '#08080a', skin: '#08080a' }); ctx.restore();
    cone(540, -40, 60, 360, 1490, .12);
    const wk = eio(prog(t, t0, 4.5));
    person(lerp(380, 700, wk), 1450, { s: .95, coat: '#4a5240', walk: t * 4, ra: [.9, 1.6], itemR: () => { ctx.fillStyle = 'rgba(235,205,150,.9)'; circle(10, 30, 16); ctx.fill(); } });
    label('STOPS ANY CHANGE', 540, 520, 30, undefined, prog(t, at('stopping'), .5) * (1 - prog(t, at('fear'), .3)));
    label('FEAR', 260, 640, 32, 'rgba(200,120,110,.95)', prog(t, at('fear'), .4), 10, 800);
    label('EVIDENCE', 800, 1300, 26, 'rgba(235,205,150,.95)', prog(t, at('evidence'), .4), 6, 800);
  }],
  [at('Parents'), t => {
    const t0 = at('Parents'), b1 = at('Politicians'), b2 = at('sometimes');
    room(1450, '#131417', '#1a1b1f'); cam(540, 1150, 1 + (t - t0) * .015);
    if (t < b1 + .2) { cone(540, -40, 70, 400, 1490, .14); person(460, 1450, { s: 1.1, coat: '#5a4636', long: true, ra: [1.4, 1.4] }); person(680, 1450, { s: .65, coat: '#4a5240', flip: true }); label('PARENTS', 540, 520, 30); }
    else if (t < b2 + .1) { cone(540, -40, 70, 400, 1490, .14); podium(560, 1450, 1); person(470, 1450, { s: 1.05, coat: '#2e3036', hat: 'top', long: true, ra: [2.2, 2.6] }); label('POLITICIANS', 540, 520, 30); }
    else {
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, 0, W, H);
      rr(300, 1250, 480, 26, 4); fillOut('#3b302a'); rr(330, 1276, 18, 174, 3); fillOut('#2e2622'); rr(730, 1276, 18, 174, 3); fillOut('#2e2622');
      cone(700, 950, 30, 260, 300, .2, '235,210,160'); stroke(OUT, 3); line(700, 950, 700, 880);
      rr(420, 1236, 120, 14, 2); fillOut('#cfc6b4', 2);
      person(470, 1450, { s: 1, coat: '#4a5240', sit: .7, lean: .45, la: [1.1, .3], ra: [1.1, .3] });
      label('YOUR OWN BRAIN', 540, 520, 30, undefined, prog(t, b2, .4) * (1 - prog(t, at('If', 2), .3)));
      quote('If I fail this exam, my life is over.', 540, 560, prog(t, at('If', 2), .3));
    }
  }],
  [at('beat') - .2, t => {
    const t0 = at('beat') - .2;
    slopeBG(t); cam(540, 1250, 1 + (t - t0) * .012);
    dominoes(t, 1e9, 0, eio(prog(t, at('aren\'t'), .9)));
    const wk = eio(prog(t, t0, 4.0));
    const x = lerp(140, 900, wk);
    person(x, slopeY(x) + 8, { s: .7, coat: '#4a5240', walk: wk < 1 ? t * 6 : null, ra: [.9, 1.6], itemR: () => { ctx.fillStyle = 'rgba(235,205,150,.9)'; circle(10, 30, 16); ctx.fill(); } });
    quote('What\'s the evidence this leads to the next?', 540, 560, prog(t, at('"What\'s'), .3) * (1 - prog(t, at('Most'), .3)));
    label('NOT EVEN STANDING', 540, 520, 30, undefined, prog(t, at('aren\'t'), .5));
  }],
]);
