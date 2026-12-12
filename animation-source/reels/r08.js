// Reel 8 — Sunk Cost (v2: literal per-line visuals, the Concorde)
const FL = 1600, YOU = '#4a5240', GOV = '#26262b', GOV2 = '#2e3a4e';
let A;
function anchors() { if (A) return; A = {
  britain: at('Britain'), france: at('France'), building: at('building'), jet: at('jet'), faster: at('faster'), sound: at('sound'),
  costs: at('costs'), exploded: at('exploded'), experts: at('Experts'), never1: at('never', 1), money1: at('money', 1), but1: at('But', 1), kept: at('kept'), why: at('Why'),
  because: at('Because'), spent: at('spent'), much: at('much'), stopping: at('Stopping'), admitting: at('admitting'), wasted: at('wasted'),
  so: at('So', 1, 14), poured: at('poured'), never2: at('never', 2), earned: at('earned'), cost1: at('cost', 1), economists: at('Economists'), nicknamed: at('nicknamed'), concord2: at('Concord', 2),
  today1: at('Today'), sunk: at('sunk'), continuing: at('continuing'), put: at('put'), you: at('You'), finishing: at('Finishing'), terrible: at('terrible'), paid: at('paid'), ticket: at('ticket'),
  staying: at('Staying'), relationship: at('relationship'), five: at('five'), years1: at('years', 1), but2: at('But', 2), money2: at('money', 2), time: at('time'), years2: at('years', 2), gone: at('gone'),
  only2: at('only', 2), question: at('question'), knowing: at('Knowing'), start: at('start'), today2: at('today', 2), iff: at('If'), no: at('no'), smartest: at('smartest'), stop: at('stop') }; }

function flagUK(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(INK, 5); line(-44, -46, -44, 60); ctx.fillStyle = '#2a3a6a'; ctx.fillRect(-40, -46, 90, 56); stroke('#e6e2d8', 8); line(-40, -46, 50, 10); line(50, -46, -40, 10); stroke('#e6e2d8', 14); line(5, -46, 5, 10); line(-40, -18, 50, -18); stroke('#a03030', 7); line(5, -46, 5, 10); line(-40, -18, 50, -18); ctx.restore(); }
function flagFR2(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(INK, 5); line(-44, -46, -44, 60); ['#2a3a7a', '#e6e2d8', '#a03030'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-40 + i * 30, -46, 30, 56); }); ctx.restore(); }
function coinPile(x, y, n) { // triangular pile: rows shrink by one going up
  const base = Math.max(1, Math.ceil((Math.sqrt(8 * n + 1) - 1) / 2)); let i = 0;
  for (let row = 0; row < base && i < n; row++) { const cnt = base - row; for (let k = 0; k < cnt && i < n; k++, i++) { ctx.beginPath(); ctx.ellipse(x + (k - (cnt - 1) / 2) * 40, y - row * 18, 24, 9, 0, 0, 7); fillOut('#c9a24a', 2.5, '#6a5420'); } } }
function burst(x, y, k, r) { if (k <= 0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 1 - k; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; stroke('#f0b860', 8); line(x + Math.cos(a) * r * k, y + Math.sin(a) * r * k, x + Math.cos(a) * (r * k + 60), y + Math.sin(a) * (r * k + 60)); } ctx.restore(); }
function flyCoin(t, t0, d, x0, y0, x1, y1, hgt = 160) { const k = prog(t, t0, d); if (k <= 0 || k >= 1) return; coin(lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * hgt, 18); }
function hangar() { room(FL, '#16171b', '#1d1e22'); stroke('#2a2c32', 6); for (let x = -600; x < 1800; x += 220) line(x, 400, x + 300, 700); ctx.fillStyle = '#121316'; ctx.fillRect(-2000, 400, 5000, 40); }
function jetRings(x, y, k) { for (let i = 0; i < 3; i++) { const r = ((k * 3 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - r) * .6; stroke('#e6e2d8', 4); ctx.beginPath(); ctx.ellipse(x - 40, y, 40 + r * 200, 30 + r * 140, 0, Math.PI * .5, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } }
function stopBtn(x, y, s, press = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-60, -20, 120, 40, 8); fillOut('#3a3c42'); ctx.beginPath(); ctx.ellipse(0, -20 + press * 10, 46, 18, 0, 0, 7); fillOut('#b03a32'); ctx.restore(); }

SEQ([
  // 1960s: Britain and France started building the Concorde, a passenger jet faster than sound
  [0, t => {
    anchors();
    const fly = eio(prog(t, A.faster - .4, 1.4));
    camPath(t, [[0, 540, 1300, .9], [A.building, 540, 1350, .95, .7], [A.faster - .3, 540, 1350, .95], [A.sound, 700, 1100, .9, 1.0]]);
    if (fly < .5) { hangar();
      ctx.save(); ctx.globalAlpha = prog(t, A.britain - .2, .3); flagUK(180, 1000, 1.4); ctx.restore(); ctx.save(); ctx.globalAlpha = prog(t, A.france - .2, .3); flagFR2(900, 1000, 1.4); ctx.restore();
      const b = eio(prog(t, A.building - .2, 1.0)); ctx.save(); ctx.globalAlpha = .3 + .7 * b; jet(540, FL - 200, .85); ctx.restore();
      for (let i = 0; i < 3; i++) { const x = 220 + i * 320; person(x, FL, { s: .6, coat: '#5a6a4a', ra: [1.6 + Math.sin(t * 8 + i) * .4, 2.0], la: [-.4, -.6] }); }
      for (let i = 0; i < 4; i++) { const k = (t * 1.5 + i / 4) % 1; ctx.save(); ctx.globalAlpha = b * (1 - k); ctx.fillStyle = '#f0b860'; circle(300 + i * 160 + k * 20, FL - 260 - k * 60, 5); ctx.fill(); ctx.restore(); } }
    else { night(); stars(80, .8); ground(FL + 400);
      const x = lerp(-200, 900, (fly - .5) * 2); jet(x, 1100, .8, -.08); jetRings(x - 300, 1100, t); }
  }],
  // the costs exploded. experts warned it would never make its money back.
  [at('The', 1, 5), t => {
    anchors();
    camPath(t, [[A.costs, 540, 1300, .95], [A.experts, 640, 1300, 1.0, .6]]);
    hangar(); ctx.save(); ctx.globalAlpha = .35; jet(540, FL - 200, .85); ctx.restore();
    const g = eio(prog(t, A.costs - .1, 1.0)); coinPile(380, FL - 20, Math.floor(10 + 80 * g));
    burst(380, FL - 200, prog(t, A.exploded - .1, .8), 120);
    const e = prog(t, A.experts - .2, .4);
    ctx.save(); ctx.globalAlpha = e; person(860, FL, { coat: '#3e4a58', flip: true, ra: [1.6, 2.0], itemR: () => iconDoc(0, -20, .5) }); ctx.restore();
    bubble(860, 1080, 220, 160, 860, 1200, prog(t, A.experts, .3), () => { stroke(INK, 4); line(-80, 50, 80, 50); line(-80, 50, -80, -50); stroke('#c0504a', 9); ctx.beginPath(); ctx.moveTo(-70, -40); ctx.lineTo(-20, -10); ctx.lineTo(10, 0); ctx.lineTo(70, 40); ctx.stroke(); iconX(50, -20, 22, prog(t, A.money1 - .3, .3)); });
  }],
  // but the governments kept going. why?
  [at('But', 1), t => {
    anchors();
    camPath(t, [[A.but1, 540, 1300, 1.0], [A.why, 540, 1300, 1.1, .5]]);
    hangar(); jet(640, FL - 200, .85);
    coinPile(160, FL - 20, 90);
    for (let p = 0; p < 2; p++) { const x = 300 + p * 120, k = (t * 1.3 + p * .5) % 1; person(x, FL, { coat: p ? GOV2 : GOV, hat: 'top', ra: [lerp(.4, 2.2, Math.sin(k * Math.PI)), lerp(.6, 2.6, Math.sin(k * Math.PI))] }); flyCoin(t, A.kept - .4 + p * .4 + Math.floor((t - A.kept) / .8) * .8, .8, x + 40, FL - 300, 640, FL - 260); }
    const q = prog(t, A.why - .1, .3); if (q > 0) { ctx.save(); ctx.globalAlpha = q; iconQuestion(540, 1050, 1.3, '#e6e2d8'); ctx.restore(); }
  }],
  // because they had already spent so much. stopping felt like admitting it was all wasted.
  [at('Because'), t => {
    anchors();
    camPath(t, [[A.because, 400, 1300, .9], [A.much, 400, 1250, .75, .8], [A.stopping, 640, 1330, 1.1, .7]]);
    hangar();
    const m = eio(prog(t, A.spent - .2, 1.2)); coinPile(240, FL - 20, Math.floor(90 + 110 * m));
    person(700, FL, { coat: GOV, hat: 'top', flip: true, ra: [lerp(.2, 1.2, prog(t, A.stopping - .2, .4)), lerp(.2, .8, prog(t, A.stopping - .2, .4)) + Math.sin(t * 6) * .05 * prog(t, A.felt ?? A.stopping, .3)] });
    stopBtn(820, FL - 180, 1, 0); rr(780, FL - 160, 80, 160, 4); fillOut('#2a2b30');
    bubble(700, 1060, 240, 160, 700, 1180, prog(t, A.admitting - .2, .3), () => { coinPile(-50, 30, 6); iconArrow(0, 0, 40, 0, '#2a2a2e', 5); ctx.save(); ctx.translate(80, 0); rr(-22, -26, 44, 56, 4); fillOut('#7a7a7a', 3, INK); stroke(INK, 3); line(-30, -26, 30, -26); ctx.restore(); });
  }],
  // so they poured in more, and it never earned back what it cost
  [at('So', 1, 14), t => {
    anchors();
    camPath(t, [[A.so, 540, 1300, .95], [A.earned, 760, 1320, 1.05, .8]]);
    hangar(); jet(700, FL - 200, .85);
    for (let p = 0; p < 2; p++) { const x = 180 + p * 130; person(x, FL, { coat: p ? GOV2 : GOV, hat: 'top', ra: [2.0, 2.4] }); }
    if (t > A.poured - .3) for (let i = 0; i < 18; i++) flyCoin(t, A.poured - .3 + i * .18, .7, 260, FL - 330, 620, FL - 260, 120);
    // a tiny trickle back
    const e = prog(t, A.earned - .2, .3); if (e > 0) { for (let i = 0; i < 2; i++) flyCoin(t, A.earned + i * .6, .9, 900, FL - 260, 1000, FL - 40, 60); ctx.save(); ctx.globalAlpha = e; coinPile(1000, FL - 20, 2); ctx.restore(); }
    bubble(900, 1060, 200, 150, 900, 1180, prog(t, A.cost1 - .4, .3), () => { coinPile(-40, 30, 6); coinPile(55, 30, 1); stroke(INK, 5); line(10, -40, 10, 40); });
  }],
  // economists even nicknamed this mistake the Concorde fallacy
  [at('Economists'), t => {
    anchors();
    camPath(t, [[A.economists, 540, 1300, 1.05]]);
    room(FL, '#141518', '#1b1c20');
    for (let i = 0; i < 3; i++) person(340 + i * 200, FL, { coat: ['#3e4a58', '#4a3e36', '#3a3c42'][i], ra: [1.4 + i * .1, 2.0], itemR: i === 1 ? () => iconDoc(0, -20, .5) : undefined });
    bubble(540, 1000, 300, 170, 540, 1200, prog(t, A.nicknamed - .2, .3), () => { jet(0, 10, .2); iconX(0, 0, 50, prog(t, A.concord2, .4)); });
  }],
  // today we call it the sunk cost fallacy: continuing something only because of what you've already put into it
  [at('Today'), t => {
    anchors();
    camPath(t, [[A.today1, 540, 1250, 1.0], [A.sunk, 540, 1420, 1.0, .8]]);
    night(); stars(60, .6);
    ctx.fillStyle = '#20344a'; ctx.fillRect(-2000, 1380, 5000, 1000);
    ctx.fillStyle = '#25272d'; ctx.fillRect(-2000, 1360, 2500, 40); // dock
    person(380, 1360, { coat: YOU, ra: [lerp(.4, 2.0, Math.abs(Math.sin(t * 2.5))), 2.2] });
    // coins thrown in, sinking slowly
    for (let i = 0; i < 14; i++) { const t0 = A.today1 + i * .4, k = prog(t, t0, .6); if (k <= 0) continue; if (k < 1) coin(lerp(420, 560 + (i % 4) * 60, k), 1300 - Math.sin(k * Math.PI) * 120, 16); else { const s = clamp((t - t0 - .6) / 3); coin(560 + (i % 4) * 60, 1400 + s * 380, 16, 1 - s * .4); } }
    // the boat he's still feeding: a half-sunk hull
    ctx.save(); ctx.translate(820, 1420 + prog(t, A.sunk, 3) * 60); ctx.rotate(.2); ctx.beginPath(); ctx.moveTo(-150, -40); ctx.lineTo(150, -40); ctx.lineTo(110, 40); ctx.lineTo(-110, 40); ctx.closePath(); fillOut('#5a3e2c'); ctx.restore();
    ctx.fillStyle = 'rgba(32,52,74,.65)'; ctx.fillRect(-2000, 1440, 5000, 1000);
  }],
  // you do it too: finishing a terrible movie because you paid for the ticket
  [at('You'), t => {
    anchors();
    camPath(t, [[A.you, 540, 1300, 1.0], [A.terrible, 540, 1200, 1.0, .6], [A.ticket, 540, 1300, 1.1, .6]]);
    room(FL, '#0d0d10', '#141518');
    rr(140, 820, 800, 420, 6); ctx.fillStyle = '#2a2d36'; ctx.fill(); stroke('#55575d', 6); ctx.stroke();
    const m = prog(t, A.terrible - .2, .4); if (m > 0) { ctx.save(); ctx.globalAlpha = m; iconCloud(540, 1000, 2.2, true, t); ctx.restore(); }
    for (let i = 0; i < 4; i++) { const x = 240 + i * 200; chair(x, FL, .8); }
    const yawn = Math.max(0, Math.sin((t - A.finishing) * 2));
    person(440, FL, { coat: YOU, sit: 1, la: [-2.6 * yawn, -2.9 * yawn], ra: [lerp(.2, 1.6, prog(t, A.paid - .2, .3)), 2.0], itemR: () => { rr(-24, -14, 48, 28, 4); fillOut('#d8b070', 2, INK); } });
    bubble(440, 1170, 180, 140, 440, 1260, prog(t, A.paid - .2, .3), () => { rr(-50, -26, 100, 52, 6); fillOut('#d8b070', 3, INK); stroke(INK, 3); ctx.setLineDash([6, 6]); line(20, -26, 20, 26); ctx.setLineDash([]); coin(-15, 0, 14); });
  }],
  // staying in a relationship because "we've been together five years"
  [at('Staying'), t => {
    anchors();
    camPath(t, [[A.staying, 540, 1300, 1.05]]);
    room(FL, '#141518', '#1b1c20');
    chair(380, FL, 1, true); chair(700, FL, 1);
    person(380, FL, { coat: YOU, sit: 1, flip: true, lean: .08 }); person(700, FL, { coat: '#5a4a5a', sit: 1, lean: .08 });
    bubble(540, 1050, 200, 150, 540, 1180, prog(t, A.relationship - .2, .3), () => { ctx.save(); ctx.translate(-8, 0); ctx.rotate(-.15); iconHeart(-8, 0, .7); ctx.restore(); ctx.save(); ctx.translate(8, 0); ctx.rotate(.15); iconHeart(8, 0, .7); ctx.restore(); stroke('#e6e2d8', 6); line(0, -30, -6, -5); line(-6, -5, 6, 10); line(6, 10, 0, 30); });
    const f = prog(t, A.five - .2, .3);
    bubble(540, 860, 220, 120, 540, 960, f, () => { stroke(INK, 7); for (let i = 0; i < 4; i++) line(-60 + i * 30, -30, -60 + i * 30, 30); line(-75, 20, 45, -20); iconClock(80, 0, .5, t); });
  }],
  // but the money, the time, the years — they're gone either way
  [at('But', 2), t => {
    anchors();
    camPath(t, [[A.but2, 540, 1250, 1.0]]);
    night(); stars(60, .6);
    const items = [[A.money2, 280, () => coinPile(0, 30, 10)], [A.time, 540, () => iconClock(0, 0, 1.2, t)], [A.years2, 800, () => { rr(-50, -50, 100, 100, 8); fillOut('#f2eee4', 3, INK); ctx.fillStyle = '#b03a32'; ctx.fillRect(-50, -50, 100, 24); stroke(INK, 3); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { circle(-28 + i * 28, -6 + j * 22, 4); ctx.stroke(); } }]];
    const g = prog(t, A.gone - .2, 1.0);
    items.forEach(([tt, x, f]) => { const a = prog(t, tt - .2, .3) * (1 - g); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, 1250 - g * 200); f(); ctx.restore(); });
    if (g > 0) for (let i = 0; i < 18; i++) { const k = clamp(g * 1.2 - rnd(i) * .2); ctx.save(); ctx.globalAlpha = (1 - k) * .5; ctx.fillStyle = '#8a8a8a'; circle(200 + rnd(i + 3) * 700, 1260 - k * 400, 10 + k * 30); ctx.fill(); ctx.restore(); }
  }],
  // the only question that matters: knowing what I know now, would I start this today?
  [at('The', 1, 36), t => {
    anchors();
    camPath(t, [[A.question - .4, 540, 1300, 1.0], [A.start, 540, 1350, 1.15, .8]]);
    night(); stars(70, .7); ground(FL);
    // a starting line
    stroke('#e6e2d8', 8); line(180, FL + 60, 900, FL + 60);
    person(540, FL, { coat: YOU, ra: [lerp(.12, 2.2, prog(t, A.knowing, .4)), 2.6], lean: breathe(t) });
    bubble(540, 1100, 260, 170, 540, 1220, prog(t, A.question - .2, .3), () => { stroke(INK, 5); line(-80, 40, -80, -40); ctx.fillStyle = '#6a9a5a'; ctx.fillRect(-76, -40, 60, 40); ctx.save(); ctx.globalAlpha = prog(t, A.start - .3, .3); iconQuestion(60, 0, .8); ctx.restore(); });
  }],
  // if the answer is no, the smartest move is to stop
  [at('If'), t => {
    anchors();
    camPath(t, [[A.iff, 540, 1300, 1.0], [A.stop, 540, 1300, 1.1, .8]]);
    night(); stars(70, .7); ground(FL);
    ctx.save(); ctx.globalAlpha = .5; jet(980, FL - 160, .55); ctx.restore();
    iconX(540, 1050, 50, prog(t, A.no - .1, .4) * (1 - prog(t, A.smartest, .3)));
    const s = prog(t, A.stop - .3, .4);
    person(540, FL, { coat: YOU, ra: [lerp(.12, 1.6, s), lerp(.1, 1.6, s)], lean: breathe(t) });
    if (s > 0) { ctx.save(); ctx.globalAlpha = s; ctx.translate(540, 1060); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; ctx.lineTo(Math.cos(a) * 80, Math.sin(a) * 80); } ctx.closePath(); fillOut('#b03a32', 4, '#e6e2d8'); stroke('#e6e2d8', 12); line(-36, 0, 36, 0); ctx.restore(); }
  }],
]);
