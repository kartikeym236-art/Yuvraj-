// Reel 3 — False Dilemma (v2: literal per-line visuals)
const MAN = '#4a5240', GUARD = '#26262b', FL = 1600;
const D1 = 400, D2 = 760, DW = 180, DH = 400; // door x (left edge), width, height
let A;
function anchors() { if (A) return; A = {
  walks: at('walks'), guard: at('guard'), freedom: at('freedom'), death: at('death'), panics: at('panics'), never: at('never'), window: at('window', 1),
  thats: at("That's"), manip: at('manipulators'), trap: at('trap', 1), either: at('Either'), against: at('against'), iff: at('If'), loved: at('love'), dothis: at('do'),
  buy: at('Buy'), miss: at('miss'), only: at('Only', 1), pick: at('Pick'), its: at("It's", 1), feels: at('feels'), real: at('real'), trick: at('trick'), hidden: at('hidden'),
  other: at('other'), erased: at('erased'), life: at('Life'), rarely: at('rarely'), usually: at('usually'), c: at('C'), neither: at('neither'), so: at('So'), hands: at('hands'),
  rushing: at('rushing'), slow: at('slow'), who: at('Who'), decided: at('decided'), then: at('Then'), look: at('look'), window2: at('window', 2), follow: at('Follow') }; }
function doorIcon(i, draw, a) { if (a <= 0) return; const x = (i ? D2 : D1) + DW / 2; bubble(x, FL - DH - 110, 170, 140, x, FL - DH - 20, a, draw); }
function backWindow(x, y, g) { ctx.fillStyle = '#0b0c10'; ctx.fillRect(x, y, 200, 260); if (g > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, 200, 260); ctx.clip(); ctx.globalAlpha = g; stars(30, 1, 2000); moon(x + 140, y + 70, 30); ctx.restore(); cone(x + 100, y + 260, 200, 520, FL - y - 260, .14 * g); }
  stroke('#55575d', 6); ctx.strokeRect(x, y, 200, 260); line(x + 100, y, x + 100, y + 260); line(x, y + 130, x + 200, y + 130); }
function sweat(x, y, t, a) { if (a <= 0) return; for (let i = 0; i < 3; i++) { const k = ((t * 1.6 + i * .33) % 1); ctx.save(); ctx.globalAlpha = a * (1 - k); iconDrop(x + (i - 1) * 34, y + k * 60, .45); ctx.restore(); } }
function lantern3(x, y) { const g = ctx.createRadialGradient(x, y, 2, x, y, 60); g.addColorStop(0, 'rgba(235,205,150,.8)'); g.addColorStop(1, 'rgba(235,205,150,0)'); ctx.fillStyle = g; circle(x, y, 60); ctx.fill(); }
function pathFork(n, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < n; i++) { const ang = lerp(-1, 1, n === 1 ? .5 : i / (n - 1)); const ex = 540 + Math.sin(ang) * 380; ctx.fillStyle = '#34363d'; ctx.beginPath(); ctx.moveTo(440, 2100); ctx.lineTo(640, 2100); ctx.lineTo(ex + 18, 1462); ctx.lineTo(ex - 18, 1462); ctx.closePath(); ctx.fill(); lantern3(ex, 1440); } ctx.restore(); }

SEQ([
  // a man walks into a room with two doors; a guard: freedom or death; he panics, never sees the window behind him
  [0, t => {
    anchors();
    camPath(t, [[0, 540, 1300, 1.0], [A.guard, 600, 1300, 1.05, .6], [A.panics, 280, 1330, 1.3, .5], [A.never + .2, 60, 1300, 1.0, 1.2]]);
    room(FL, '#141518', '#1b1c20');
    backWindow(-420, 950, eio(prog(t, A.window - .4, .8)));
    const o1 = eio(prog(t, A.freedom - .2, .5)), o2 = eio(prog(t, A.death - .2, .5));
    if (o1 > 0) { ctx.save(); ctx.globalAlpha = o1; ctx.fillStyle = 'rgba(230,215,170,.8)'; ctx.fillRect(D1, FL - DH, DW, DH); ctx.restore(); cone(D1 + 90, FL - DH, DW, 380, DH, .14 * o1, '235,220,170'); }
    if (o2 > 0) { ctx.save(); ctx.globalAlpha = o2; ctx.fillStyle = 'rgba(150,40,40,.8)'; ctx.fillRect(D2, FL - DH, DW, DH); ctx.restore(); }
    door(D1, FL, DW, DH, o1 * .8, 0, '#26272c'); door(D2, FL, DW, DH, o2 * .8, 0, '#26272c');
    doorIcon(0, () => { iconSun(0, 0, .7, t); }, o1);
    doorIcon(1, () => iconSkull(0, 0, 1), o2);
    const g = eio(prog(t, A.guard - .3, .5));
    const pt1 = eio(prog(t, A.freedom - .2, .3)) * (1 - eio(prog(t, A.death - .2, .3))), pt2 = eio(prog(t, A.death - .2, .3));
    person(lerp(1200, 640, g), FL, { s: .95, coat: GUARD, hat: 'bicorne', long: true, flip: true, walk: g > 0 && g < 1 ? t * 6 : null,
      ra: [lerp(.12, 1.6, pt1), lerp(.1, 1.6, pt1)], la: [lerp(-.12, -1.6, pt2), lerp(-.05, -1.6, pt2)] });
    const w = eio(prog(t, .1, 1.7)), pan = eio(prog(t, A.panics, .3));
    person(lerp(-300, 220, w), FL, { s: 1.05, coat: MAN, walk: w < 1 ? t * 7 : null, lean: Math.sin(t * 18) * .03 * pan,
      la: [lerp(-.12, -2.6, pan), lerp(-.05, -2.9, pan)], ra: [lerp(.12, 2.6, pan), lerp(.1, 2.9, pan)] });
    sweat(220, 1130, t, pan);
  }],
  // that's exactly how manipulators trap you
  [at("That's"), t => {
    anchors();
    camPath(t, [[A.thats, 420, 1300, 1.05], [A.trap, 300, 1330, 1.2, .6]]);
    room(FL, '#131417', '#1a1b1f');
    door(D1, FL, DW, DH, 0, .15, '#26272c'); door(D2, FL, DW, DH, 0, .15, '#26272c');
    person(220, FL, { s: 1.05, coat: MAN, la: [-.4, -.6], ra: [.4, .6] });
    const bars = eio(prog(t, A.trap - .2, .5));
    stroke('#8a8a8a', 8); for (let i = 0; i < 6; i++) { const x = 90 + i * 52; line(x, lerp(700, 1150, bars) - 400, x, lerp(700, 1150, bars) + 450); }
    const m = eio(prog(t, A.manip - .3, .7));
    person(lerp(1200, 620, m), FL, { s: 1.2, coat: '#26262b', hat: 'top', long: true, flip: true, walk: m > 0 && m < 1 ? t * 6 : null, ra: [lerp(.12, 1.4, bars), lerp(.1, 1.4, bars)] });
  }],
  // "with us or against us" / "if you loved me" / "buy now or miss out" — only two options, pick one
  [at('Either'), t => {
    anchors();
    camPath(t, [[A.either, 580, 1280, 1.0], [A.only, 580, 1300, 1.12, .8], [A.pick + .2, 580, 1320, 1.2, .5]]);
    room(FL, '#131417', '#1a1b1f');
    const k = t < A.iff - .2 ? 0 : t < A.buy - .2 ? 1 : 2, t0 = [A.either, A.iff, A.buy][k] - .2;
    const a = prog(t, t0, .3) * (k === 2 ? 1 : 1 - prog(t, [A.iff, A.buy][k] - .3, .2));
    const pulse = t > A.pick ? 1 + Math.sin(t * 10) * .02 : 1;
    ctx.save(); ctx.translate(580, FL); ctx.scale(pulse, pulse); ctx.translate(-580, -FL);
    door(D1, FL, DW, DH, 0, .2, '#26272c'); door(D2, FL, DW, DH, 0, .2, '#26272c'); ctx.restore();
    const left = [() => { iconPerson(-34, 10, .8); iconPerson(0, 10, .8); iconPerson(34, 10, .8); }, () => iconHeart(0, 4, 1), () => iconCart(0, 0, 1)][k];
    const right = [() => { iconPerson(0, 10, 1, '#7a2e30'); iconX(0, 0, 40, 1); }, () => { iconHeart(0, 4, 1, '#555'); stroke(INK, 5); line(-6, -26, 8, 0); line(8, 0, -4, 24); }, () => { iconClock(0, 0, 1, t * 4); }][k];
    doorIcon(0, left, a); doorIcon(1, right, a * prog(t, [A.against, A.dothis, A.miss][k] - .2, .3));
    const pt = prog(t, A.only, .3);
    person(160, FL, { s: 1.15, coat: '#26262b', hat: 'top', long: true, ra: [lerp(1.2, 1.7, pt), lerp(1.6, 1.7, pt)], la: [-.2, -.3], lean: breathe(t) });
  }],
  // false dilemma: it feels like logic, because the choices are real; the trick is the erased options
  [at("It's", 1), t => {
    anchors();
    camPath(t, [[A.its, 580, 1300, 1.1], [A.feels, 580, 1300, 1.0, .8], [A.hidden, 540, 1300, .8, 1.0]]);
    room(FL, '#111215', '#18191c'); cone(580, -40, 60, 520, FL + 40, .14);
    const show = eio(prog(t, A.other - .3, .7)), erase = eio(prog(t, A.erased - .4, 1));
    for (let i = 0; i < 8; i++) { if (i === 2 || i === 4) continue; const x = -300 + i * 200 + (i > 4 ? 40 : 0); ctx.save(); ctx.globalAlpha = show * (1 - clamp(erase * 3 - Math.abs(i - 3) * .5)); ctx.setLineDash([14, 10]); door(x, FL, 150, 360, 0, 0, '#1c1d21'); ctx.setLineDash([]); ctx.restore(); }
    door(D1, FL, DW, DH, 0, .25, '#26272c'); door(D2, FL, DW, DH, 0, .25, '#26272c');
    const r = prog(t, A.real - .2, .4) * (1 - prog(t, A.trick, .3));
    iconCheck(D1 + 90, FL - 470, 36, r); iconCheck(D2 + 90, FL - 470, 36, r);
    // an eraser hand wipes the hidden doors
    if (erase > 0 && erase < 1) { const ex = lerp(-300, 1400, erase); rr(ex - 60, 1180, 120, 60, 10); fillOut('#c97a7a'); rr(ex - 60, 1180, 120, 22, 8); fillOut('#5a6a80'); }
  }],
  // life is rarely A or B — usually A, B, C, or "neither, thanks"
  [at('Life'), t => {
    anchors();
    camPath(t, [[A.life, 540, 1400, 1.0], [A.usually, 540, 1380, .95, 1.0], [A.neither, 540, 1400, 1.05, .6]]);
    night(); stars(70); moon(860, 360); ground(1460);
    pathFork(2, 1 - prog(t, A.usually, .4)); pathFork(3, prog(t, A.usually, .4));
    const walkAway = eio(prog(t, A.neither + .2, 1.4));
    person(lerp(540, 980, walkAway), 1700, { coat: MAN, flip: false, walk: walkAway > 0 && walkAway < 1 ? t * 6 : null,
      ra: [lerp(.12, 1.8, prog(t, A.neither, .3) * (1 - walkAway)), lerp(.1, 2.6, prog(t, A.neither, .3) * (1 - walkAway))] });
    bubble(560, 1150, 180, 140, 560, 1290, prog(t, A.neither - .1, .3) * (1 - prog(t, A.neither + 1, .3)), () => { iconCheck(0, 0, 34, 1); });
  }],
  // when someone hands you two doors and rushes you: slow down and ask "who decided there are only two?"
  [at('So'), t => {
    anchors();
    camPath(t, [[A.so, 560, 1300, 1.0], [A.rushing, 640, 1300, 1.1, .6], [A.slow, 340, 1300, 1.12, .6], [A.who, 400, 1300, 1.08, .6]]);
    room(FL, '#141518', '#1b1c20');
    const rush = prog(t, A.rushing - .3, .4) * (1 - prog(t, A.slow + .3, .6));
    const sp = lerp(1, 14, rush);
    // the manipulator holds out two tiny doors and a racing clock
    person(780, FL, { s: 1.1, coat: '#26262b', hat: 'top', long: true, flip: true, ra: [1.5, 1.6], la: [-1.3, -1.4],
      itemR: () => { rr(-36, -70, 30, 60, 3); fillOut('#26272c', 2.5); rr(6, -70, 30, 60, 3); fillOut('#26272c', 2.5); } });
    if (rush > 0) { ctx.save(); ctx.globalAlpha = rush; iconClock(780, 1080, 1.2, t * sp); ctx.restore(); }
    const stop = eio(prog(t, A.slow, .3));
    person(300, FL, { s: 1.05, coat: MAN, lean: breathe(t), ra: [lerp(.12, 1.55, stop), lerp(.1, 2.9, stop)] });
    bubble(310, 1060, 260, 170, 300, 1196, prog(t, A.who - .1, .3), () => { iconQuestion(-60, -4, .9); rr(10, -44, 36, 76, 4); fillOut('#26272c', 3, INK); rr(58, -44, 36, 76, 4); fillOut('#26272c', 3, INK); });
  }],
  // then look for the window
  [at('Then'), t => {
    anchors();
    camPath(t, [[A.then, 300, 1300, 1.0], [A.window2 + .3, 80, 1250, 1.15, 1.2], [A.follow + .4, 80, 1180, 1.3, 1.4]]);
    room(FL, '#141518', '#1b1c20');
    door(D1, FL, DW, DH, 0, 0, '#26272c'); door(D2, FL, DW, DH, 0, 0, '#26272c');
    const g = eio(prog(t, A.look - .2, .8));
    backWindow(-20, 950, Math.max(.2, g));
    const w = eio(prog(t, A.window2, 1.8));
    person(lerp(420, 100, w), FL, { s: 1.05, coat: MAN, flip: true, walk: w > 0 && w < 1 ? t * 6 : null, la: [lerp(-.12, -2.3, prog(t, A.follow, .5)), lerp(-.05, -2.6, prog(t, A.follow, .5))] });
  }],
]);
