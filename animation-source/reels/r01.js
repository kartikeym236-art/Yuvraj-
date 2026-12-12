// Reel 1 — Straw Man (v2: every line shown literally, one continuous stage, eased camera)
const YOU = '#4a5240', THEM = '#5a4636', FL = 1600;
const A = {}; // anchors
function anchors() {
  if (A.ok) return; Object.assign(A, {
    winning: at('winning'), someone: at('someone'), trick: at('trick'), say: at('say'), think: at('think'), less: at('less'),
    reply: at('reply'), so1: at('So', 1), def: at('defenseless'), wait: at('Wait'), never: at('never', 1), took: at('took'), real: at('real'),
    arg2: at('argument', 2), swapped: at('swapped'), weaker: at('weaker'), destroyed: at('destroyed'), its: at("It's"),
    the17: at('The', 1, 17), stuffed: at('stuffed'), because1: at('because', 1), fights: at('fights'),
    and22: at('And', 1, 22), watching: at('watching'), sw: at('switch'), losing: at('losing'),
    so2: at('So', 2), happens: at('happens'), dont: at("don't", 2), dummy: at('dummy'), stop: at('Stop'), thats: at("That's"), not1: at('not', 1),
    heres: at("Here's"), then: at('Then'), argue: at('argue'), straw4: at('straw', 4), has: at('Has'), tell: at('Tell'), ok: 1 });
}
function stageBG(dim = 0) { room(FL, '#131417', '#1b1c20'); if (dim > 0) { ctx.fillStyle = `rgba(6,6,8,${.55 * dim})`; ctx.fillRect(-400, -400, W + 800, H + 800); } }
function strawBits(x, y, k, n = 16) { if (k <= 0 || k >= 1) return; ctx.save(); ctx.fillStyle = '#b9a46a'; for (let i = 0; i < n; i++) { ctx.globalAlpha = 1 - k; ctx.save(); ctx.translate(x + (rnd(i) - .5) * 360 * k, y - 120 * Math.sin(k * 2.5) * rnd(i + 3) + k * k * 220); ctx.rotate(rnd(i + 7) * 6 + k * 4); ctx.fillRect(-10, -2, 20, 4); ctx.restore(); } ctx.restore(); }
function dummyYou(x, y, s, rot, a = 1) { strawman(x, y, s, rot, a); cape(x, y, s, rot, YOU, a * .95); }
const tankBubble = (n = 3) => () => { iconTank(-60, 10, .85); iconCoins(95, 40, n, 1); iconArrow(150, -45, 150, 25); };
const shieldBubble = crack => () => { iconHouse(0, 52, .9); iconShield(0, 0, .85, crack); };

SEQ([
  // 0 – 17.4 : the argument on stage
  [0, t => {
    anchors();
    camPath(t, [[0, 540, 1300, 1], [A.someone + .2, 690, 1330, 1.22, .9], [A.say, 420, 1300, 1.16, .8], [A.reply, 660, 1300, 1.16, .8],
      [A.wait + .1, 540, 1300, 1.0, .45], [A.swapped + .2, 540, 1320, 1.06, .8], [A.destroyed + .1, 590, 1340, 1.13, .5], [A.its + .6, 520, 1420, 1.42, 1.3]]);
    const dim = prog(t, A.its, .8);
    stageBG();
    cone(300, -40, 70, 360, FL + 40, .14 * (1 - dim)); cone(780, -40, 70, 360, FL + 40, .14 * (1 - dim)); cone(520, -40, 60, 420, FL + 40, .2 * dim);
    // debate meter: you are winning... then you lose
    const ma = prog(t, .05, .4) * (1 - prog(t, A.winning + .6, .4));
    if (ma > 0) { ctx.save(); ctx.globalAlpha = ma; const flip = eio(prog(t, A.winning + .1, .5));
      const hy = lerp(40, 330, eio(prog(t, .2, 1.6))) * (1 - flip) + 20, ht = lerp(30, 90, eio(prog(t, .2, 1.6))) + flip * 300;
      rr(470, FL - hy, 56, hy, 6); fillOut(YOU); rr(554, FL - ht, 56, ht, 6); fillOut(THEM); ctx.restore(); }
    // the trick hidden behind their back
    const peek = prog(t, A.trick - .7, .4) * (1 - prog(t, A.say - .4, .4));
    if (peek > 0) strawman(868, FL, .5, .12, peek);
    const swap = eio(prog(t, A.swapped, .8));
    const youX = lerp(300, 170, swap);
    const shock = eio(prog(t, A.wait, .22)) * (1 - eio(prog(t, A.took, .4)));
    const shake = t > A.never && t < A.never + .7 ? Math.sin(t * 22) * .06 : 0;
    const talk1 = eio(prog(t, A.think - .1, .3)) * (1 - eio(prog(t, A.reply - .2, .3)));
    const fade = 1 - dim;
    person(youX, FL, { coat: YOU, a: fade, lean: shake + breathe(t),
      la: [lerp(-.12, -2.5, shock), lerp(-.05, -2.9, shock)], ra: [lerp(.12, 1.2, talk1) + lerp(0, 1.4, shock), lerp(.1, 1.9, talk1) + lerp(0, 1.0, shock)] });
    // the dummy that replaces you
    const rise = eio(prog(t, A.swapped + .1, .6)), hit = eio(prog(t, A.destroyed + .15, .55));
    if (rise > 0) { const sag = eio(prog(t, A.weaker, .4)) * .06; dummyYou(540, FL, .95, -sag - hit * 1.45, rise); strawBits(520, FL - 300, prog(t, A.destroyed + .15, 1.1)); }
    // them
    const themX = lerp(780, 690, eio(prog(t, A.destroyed - .7, .5)));
    const reach = eio(prog(t, A.took - .1, .4)) * (1 - eio(prog(t, A.swapped + .3, .4)));
    const talk2 = eio(prog(t, A.so1 - .1, .3)) * (1 - eio(prog(t, A.wait, .3)));
    const punch = t > A.destroyed - .1 ? Math.max(0, Math.sin(clamp((t - A.destroyed + .1) / .4) * Math.PI)) : 0;
    const arm = Math.max(talk2, reach, punch);
    person(themX, FL, { coat: THEM, flip: true, hat: 'top', a: fade, lean: breathe(t, 1) - punch * .12,
      la: [lerp(-.12, -1.0, eio(peek)), lerp(-.05, -1.6, eio(peek))], ra: [lerp(.12, 1.3, arm), lerp(.1, lerp(1.6, 1.4, punch), arm)] });
    // your argument: spend less on the military
    bubble(330, 1060, 330, 180, 320, 1196, prog(t, A.think - .15, .35) * (1 - prog(t, A.reply - .2, .3)), tankBubble(3 - Math.floor(eio(prog(t, A.less, .7)) * 2.01)));
    // their version: leave the country defenseless
    bubble(750, 1068, 300, 180, 760, 1196, prog(t, A.so1 - .15, .35) * (1 - prog(t, A.took, .3)), shieldBubble(eio(prog(t, A.def, .8))));
    iconX(750, 1068, 76, prog(t, A.never, .5) * (1 - prog(t, A.took, .3)));
    // they take your real argument and pocket it
    const ra = prog(t, A.real - .25, .3), fly = eio(prog(t, A.arg2 + .15, .65));
    if (ra > 0 && fly < 1) { ctx.save(); const bx = lerp(330, 720, fly), by = lerp(1060, 1340, fly), sc = lerp(1, .2, fly); ctx.translate(bx, by); ctx.scale(sc, sc); ctx.translate(-bx, -by); bubble(bx, by, 330, 180, bx - 10, by + 136, ra, tankBubble(3)); ctx.restore(); }
  }],
  // 17.4 – 22.8 : soldiers training on straw dummies
  [at('The', 1, 17), t => {
    anchors();
    camPath(t, [[A.the17, 540, 1250, 1.0], [A.stuffed + .1, 540, 1300, 1.08, 1.2], [A.because1 + .2, 650, 1330, 1.55, 1.1]]);
    night(); stars(60); moon(860, 300); ground(1450); snow(40, .5);
    for (let k = 0; k < 3; k++) {
      const x = 180 + k * 340, ph = (t * 2.2 + k * 1.3) % 2, strike = ph < .5 ? Math.sin(ph / .5 * Math.PI) : 0;
      strawman(x + 110, 1450, .85, -strike * .04);
      if (t > A.stuffed && ph < .5) strawBits(x + 110, 1200, ph * 2, 8);
      const sword = () => { ctx.rotate(-2.2 + strike * .9); stroke('#bfbfbf', 4); line(0, 0, 0, 120); stroke('#5a3e2c', 6); line(-14, 0, 14, 0); };
      person(x - 50, 1450, { s: .85, coat: '#3a3d36', hat: 'tricorn', long: true, ra: [1.2 + strike * .8, 1.4 + strike], itemR: sword });
    }
  }],
  // 22.8 – 27.0 : the audience never notices the switch
  [at('And', 1, 22), t => {
    anchors(); const S2 = 1330;
    camPath(t, [[A.and22, 540, 1400, 1.0], [A.sw - .2, 540, 1380, 1.12, 1.6], [A.losing, 560, 1380, 1.16, .6]]);
    room(S2, '#131417', '#1b1c20'); cone(380, -40, 60, 300, S2 + 40, .14); cone(720, -40, 60, 300, S2 + 40, .14);
    const sw = eio(prog(t, A.sw - .35, .5)), push = eio(prog(t, A.losing - .2, .5));
    person(lerp(380, -120, sw), S2, { s: .8, coat: YOU, walk: sw > 0 && sw < 1 ? t * 9 : null });
    if (sw > 0) dummyYou(lerp(-120, 380, sw), S2, .76, -push * 1.4, 1);
    strawBits(360, S2 - 220, prog(t, A.losing - .1, 1));
    person(lerp(720, 520, eio(prog(t, A.losing - .8, .6))), S2, { s: .8, coat: THEM, flip: true, hat: 'top', ra: [lerp(.12, 1.5, push), lerp(.1, 1.5, push)] });
    // audience from behind: heads stay still (nobody notices), then cheer
    const cheer = eio(prog(t, A.losing, .4));
    for (let i = 0; i < 9; i++) { const x = 60 + i * 120 + (i % 2) * 20, y = 1770 + (i % 2) * 60; ctx.save(); ctx.translate(x, y);
      if (cheer > 0 && i % 2 === 0) { stroke('#0c0c0e', 22); line(-30, -40, -46, -40 - 90 * cheer); line(30, -40, 46, -40 - 90 * cheer); }
      rr(-62, -40, 124, 200, 50); ctx.fillStyle = '#0c0c0e'; ctx.fill(); circle(0, -78, 44); ctx.fill(); ctx.restore(); }
  }],
  // 27.0 – 34.5 : don't defend the dummy; restate your real argument
  [at('So', 2), t => {
    anchors();
    camPath(t, [[A.so2, 540, 1300, 1.0], [A.dont, 440, 1320, 1.1, .7], [A.stop, 470, 1300, 1.06, .5], [A.thats, 400, 1290, 1.14, .6], [A.then + .2, 520, 1300, 1.04, .9], [A.straw4, 480, 1320, 1.12, .8]]);
    stageBG();
    const go = eio(prog(t, A.then, 1.2));
    cone(lerp(300, 380, go), -40, 70, 360, FL + 40, .15); cone(lerp(780, 640, go), -40, 70, 360, FL + 40, .15);
    const hitP = t > A.happens - .1 ? Math.max(0, Math.sin(clamp((t - A.happens + .1) / .5) * Math.PI)) : 0;
    const wob = t > A.happens ? Math.sin((t - A.happens) * 9) * .1 * Math.exp(-(t - A.happens) * 2) : 0;
    const gone = eio(prog(t, A.then + .1, 1.0));
    dummyYou(lerp(540, 820, gone), FL, .95, -wob + gone * 1.5, 1 - gone);
    const defend = eio(prog(t, A.happens + .2, .5)) * (1 - eio(prog(t, A.dont + .1, .5)));
    const stop = eio(prog(t, A.stop, .3));
    const youX = lerp(lerp(280, 400, defend), 380, go);
    person(youX, FL, { coat: YOU, lean: breathe(t) + defend * .12, walk: defend > .02 && defend < .98 ? t * 7 : null,
      la: [lerp(-.12, -1.4, defend), lerp(-.05, -1.4, defend)], ra: [lerp(.12, 1.55, Math.max(stop, defend)), lerp(.1, lerp(1.5, 2.9, stop), Math.max(stop, defend))] });
    const argueArm = eio(prog(t, A.argue + .2, .4));
    person(lerp(780, 640, go), FL, { coat: THEM, flip: true, hat: 'top', lean: breathe(t, 1) - hitP * .12, walk: go > 0 && go < 1 ? t * 6 : null,
      ra: [lerp(.12, 1.4, Math.max(hitP, argueArm)), lerp(.1, 1.5, Math.max(hitP, argueArm))] });
    const b1 = prog(t, A.thats - .15, .3) * (1 - prog(t, A.heres - .15, .25));
    bubble(380, 1060, 300, 180, 370, 1196, b1, () => { strawman(0, 66, .27, 0); iconX(0, 0, 62, prog(t, A.not1, .5)); });
    const b2 = prog(t, A.heres - .1, .3) * (1 - prog(t, A.then + .1, .3));
    bubble(380, 1060, 330, 180, 370, 1196, b2, () => { tankBubble(1)(); iconCheck(-150, -50, 26, prog(t, A.heres + .3, .4)); });
    const b3 = prog(t, A.argue - .1, .35);
    bubble(390, 1060, 330, 170, 380, 1196, b3, tankBubble(1));
    bubble(660, 1060, 200, 150, 650, 1196, b3, () => iconDots(0, 0, t));
    strawBits(800, FL - 200, prog(t, A.straw4 - .3, 1));
  }],
  // 34.5 – end : has someone done this to you? tell me in the comments
  [at('Has'), t => {
    anchors();
    camPath(t, [[A.has, 540, 1320, 1.04], [A.tell, 540, 1250, 1.12, 1.2]]);
    stageBG(); cone(540, -40, 70, 380, FL + 40, .18);
    strawman(170, FL, .7, -1.45, .5);
    person(540, FL, { coat: YOU, lean: breathe(t), ra: [.2, .4], la: [-.2, -.4] });
    bubble(540, 1050, 300, 170, 560, 1196, prog(t, A.has + .2, .4), () => iconDots(0, 0, t));
  }],
]);
