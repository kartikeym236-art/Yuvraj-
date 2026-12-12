// Reel 7 — Post Hoc (v2: literal per-line visuals)
const FL = 1600, YOU = '#4a5240', SEA = 1500;
const CROWD = ['#3a3c42', '#5a4a5a', '#3e4a58', '#4a3e36'];
let A;
function anchors() { if (A) return; A = {
  rooster: at('rooster', 1), crows: at('crows'), sun1: at('sun', 1), so: at('So'), believes: at('believes'), makes: at('makes'), sounds: at('Sounds'), silly: at('silly'),
  but: at('But'), time: at('time'), wore: at('wore'), lucky: at('lucky'), won: at('won'), drank: at('drank'), tea: at('tea'), cold1: at('cold', 1), away1: at('away', 1),
  your: at('Your'), anyway: at('anyway'), this3: at('This', 1, 14), post: at('post'), after1: at('After'), therefore: at('therefore'), because1: at('because', 1),
  just: at('Just'), happens: at('happens'), caused: at('caused'), heres: at("Here's"), when: at('When'), sales: at('sales'), shark: at('shark'), does: at('Does'), attract: at('attract'), no: at('No'),
  summer: at('Summer'), both: at('both'), buy: at('buy'), swim: at('swim'), leaders: at('Leaders'), gurus: at('gurus'), since: at('Since'), better: at('better'),
  maybe: at('Maybe'), summer2: at('summer', 2), before: at('Before'), ask: at('ask'), else: at('else'), rooster3: at('rooster', 3), never: at('never') }; }

function sky(k) { // k: 0 night .. 1 morning
  const g = ctx.createLinearGradient(0, -400, 0, FL); g.addColorStop(0, `rgb(${lerp(14, 70, k)},${lerp(15, 90, k)},${lerp(22, 120, k)})`); g.addColorStop(1, `rgb(${lerp(20, 200, k)},${lerp(20, 140, k)},${lerp(26, 100, k)})`);
  ctx.fillStyle = g; ctx.fillRect(-2000, -1000, W + 4000, FL + 1000);
}
function sunDisc(x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const g = ctx.createRadialGradient(x, y, r * .6, x, y, r * 2.6); g.addColorStop(0, 'rgba(240,190,110,.55)'); g.addColorStop(1, 'rgba(240,190,110,0)'); ctx.fillStyle = g; circle(x, y, r * 2.6); ctx.fill(); circle(x, y, r); fillOut('#f0b860', 3, '#c07a3a'); ctx.restore(); }
function hills() { ctx.fillStyle = '#23261f'; ctx.beginPath(); ctx.moveTo(-2000, FL); ctx.lineTo(-2000, 1420); ctx.quadraticCurveTo(200, 1300, 540, 1420); ctx.quadraticCurveTo(900, 1520, 3000, 1380); ctx.lineTo(3000, FL); ctx.closePath(); ctx.fill(); ground(FL, '#1e2119', '#2e3228'); }
function fence(x0, x1) { stroke('#5a4632', 10); line(x0, FL - 120, x1, FL - 120); line(x0, FL - 60, x1, FL - 60); for (let x = x0; x <= x1; x += 90) { rr(x - 8, FL - 160, 16, 160, 3); fillOut('#5a4632', 2); } }
function crowAmt(t, times) { let c = 0; for (const tt of times) { const d = t - tt; if (d > 0 && d < .9) c = Math.max(c, Math.sin(d / .9 * Math.PI)); } return c; }
function notes(x, y, t, a) { if (a <= 0) return; for (let i = 0; i < 3; i++) { const k = (t * 1.2 + i / 3) % 1; ctx.save(); ctx.globalAlpha = a * (1 - k); stroke('#e6e2d8', 4); line(x + i * 30 + k * 60, y - k * 120, x + i * 30 + k * 60, y - k * 120 - 30); ctx.fillStyle = '#e6e2d8'; circle(x + i * 30 + k * 60 - 6, y - k * 120, 8); ctx.fill(); ctx.restore(); } }
function chart(x, y, w, h, k, col, icon) { stroke('rgba(230,226,216,.6)', 4); line(x, y, x + w, y); line(x, y, x, y - h); stroke(col, 9); ctx.beginPath(); for (let i = 0; i <= 20 * k; i++) { const u = i / 20; ctx.lineTo(x + u * w, y - h * (.15 + .7 * u * u) - Math.sin(u * 13) * 10); } ctx.stroke(); if (icon) icon(); }
function sea(t) { ctx.fillStyle = '#20344a'; ctx.fillRect(-2000, SEA, W + 4000, 800); stroke('rgba(200,220,240,.35)', 4); for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let x = -200; x < 1300; x += 20) ctx.lineTo(x, SEA + 40 + r * 60 + Math.sin(x * .02 + t * 2 + r) * 8); ctx.stroke(); } }
function cloudHead(x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; iconCloud(x, y, .8, true); ctx.restore(); }

SEQ([
  // every morning a rooster crows; and every morning, right after, the sun rises
  [0, t => {
    anchors();
    const k = eio(prog(t, A.sun1 - .4, 1.4));
    camPath(t, [[0, 380, 1380, 1.25], [A.sun1 - .3, 540, 1250, .95, 1.0]]);
    sky(k); stars(60, 1 - k); sunDisc(760, lerp(1560, 1120, k), 90, .2 + .8 * k); hills(); fence(60, 700);
    const c = crowAmt(t, [A.crows - .1]);
    rooster(380, FL - 130, 1.1, c); notes(460, FL - 300, t, c);
  }],
  // so the rooster believes he makes the sun rise. sounds silly.
  [at('So'), t => {
    anchors();
    camPath(t, [[A.so, 420, 1320, 1.2], [A.sounds, 540, 1280, 1.0, .6]]);
    sky(1); sunDisc(780, lerp(1120, 1080, prog(t, A.so, 2)), 90); hills(); fence(60, 700);
    const proud = eio(prog(t, A.believes, .5));
    ctx.save(); ctx.translate(380, FL - 130); ctx.scale(1.1 + proud * .1, 1.1 + proud * .1); rooster(0, 0, 1, crowAmt(t, [A.makes - .2]) + proud * .3); ctx.restore();
    bubble(380, 1140, 240, 150, 400, 1260, prog(t, A.believes - .2, .3), () => { rooster(-60, 30, .35, 1); iconArrow(-10, 0, 30, 0, '#2a2a2e', 5); iconSun(75, 0, .5, t); });
    // a chuckle from the sun
    const s = prog(t, A.silly - .2, .4); if (s > 0) { ctx.save(); ctx.globalAlpha = s; ctx.fillStyle = INK; circle(760, 1070, 8); ctx.fill(); circle(800, 1070, 8); ctx.fill(); stroke(INK, 5); ctx.beginPath(); ctx.arc(780, 1090, 22, .2, Math.PI - .2); ctx.stroke(); ctx.restore(); }
  }],
  // but we do this all the time — "I wore my lucky shirt, and we won."
  [at('But'), t => {
    anchors();
    camPath(t, [[A.but, 540, 1300, 1.0], [A.wore, 420, 1300, 1.15, .7], [A.won, 540, 1280, 1.0, .6]]);
    room(FL, '#141518', '#1b1c20');
    const sh = t > A.wore - .3;
    person(420, FL, { coat: sh ? '#c4733a' : YOU, la: t > A.won ? [-2.4, -2.8] : undefined, ra: t > A.won ? [2.4, 2.8] : undefined });
    if (sh) { ctx.save(); ctx.globalAlpha = prog(t, A.lucky - .2, .3); ctx.translate(420, FL - 250); for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -14, 9, 14, 0, 0, 7); fillOut('#6a9a5a', 2, INK); ctx.restore(); } ctx.restore(); }
    // trophy + confetti
    const w = prog(t, A.won - .2, .4);
    bubble(700, 1080, 180, 170, 520, 1220, w, () => { ctx.beginPath(); ctx.moveTo(-40, -50); ctx.lineTo(40, -50); ctx.quadraticCurveTo(40, 10, 0, 20); ctx.quadraticCurveTo(-40, 10, -40, -50); fillOut('#e0b050', 3, INK); rr(-8, 20, 16, 20, 2); fillOut('#e0b050', 3, INK); rr(-30, 40, 60, 14, 3); fillOut('#5a4632', 3, INK); });
    if (w > 0) for (let i = 0; i < 24; i++) { const k = ((t - A.won) * .7 + rnd(i)) % 1; ctx.fillStyle = ['#c4733a', '#6a9a5a', '#d8d4ca', '#3a7ac0'][i % 4]; ctx.fillRect(100 + rnd(i + 5) * 880, 800 + k * 800, 12, 18); }
  }],
  // "I drank this tea, and my cold went away."
  [at('I', 2), t => {
    anchors();
    camPath(t, [[A.drank - .3, 540, 1300, 1.1]]);
    room(FL, '#141518', '#1b1c20');
    const sip = prog(t, A.tea - .2, .4);
    person(540, FL, { coat: YOU, ra: [lerp(.3, 2.6, sip), lerp(.5, 3.0, sip)], itemR: () => { rr(-16, -20, 32, 36, 5); fillOut('#d8d4ca', 2); } });
    for (let i = 0; i < 3; i++) { const k = (t * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = .4 * (1 - k) * (1 - sip * .7); stroke('#d8d4ca', 4); line(600 + Math.sin(k * 6 + i) * 10, 1300 - k * 80, 600 + Math.sin(k * 6 + i + 1) * 10, 1280 - k * 80); ctx.restore(); }
    const cl = 1 - prog(t, A.away1 - .2, .5);
    cloudHead(540, 1110, cl * prog(t, A.cold1 - .3, .3));
    iconCheck(540, 1110, 40, prog(t, A.away1, .4));
  }],
  // your cold would have gone away anyway
  [at('Your'), t => {
    anchors();
    camPath(t, [[A.your, 540, 1300, 1.0]]);
    room(FL, '#141518', '#1b1c20');
    const d = prog(t, A.your + .3, 1.4), clr = prog(t, A.anyway - .2, .4);
    person(320, FL, { coat: YOU, ra: [2.0, 2.4], itemR: () => { rr(-16, -20, 32, 36, 5); fillOut('#d8d4ca', 2); } });
    person(760, FL, { coat: '#5a4a5a', flip: true });
    cloudHead(320, 1110, 1 - clr); cloudHead(760, 1110, 1 - clr);
    iconCheck(320, 1110, 34, clr); iconCheck(760, 1110, 34, clr);
    // days passing
    ctx.save(); ctx.globalAlpha = 1 - clr * .5; iconClock(540, 1250, .8, d * 6); ctx.restore();
  }],
  // the post hoc fallacy — "after this, therefore because of this"
  [at('This', 1, 14), t => {
    anchors();
    camPath(t, [[A.this3, 540, 1250, 1.0], [A.after1, 540, 1250, 1.1, .6]]);
    night(); stars(40, .5);
    stroke('rgba(230,226,216,.5)', 6); line(140, 1300, 940, 1300);
    const a1 = prog(t, A.after1 - .2, .3), a2 = prog(t, A.after1 + .2, .3);
    bubble(300, 1120, 170, 150, 300, 1290, a1, () => rooster(-10, 40, .45, 1));
    bubble(780, 1120, 170, 150, 780, 1290, a2, () => iconSun(0, 0, .65, t));
    ctx.fillStyle = '#e6e2d8'; if (a1 > 0) { circle(300, 1300, 14 * a1); ctx.fill(); } if (a2 > 0) { circle(780, 1300, 14 * a2); ctx.fill(); }
    // "after" dotted arrow, then a hard "because" arrow
    const b = prog(t, A.therefore - .2, .5), c = prog(t, A.because1, .5);
    if (b > 0) { ctx.save(); ctx.globalAlpha = b * (1 - c); ctx.setLineDash([14, 12]); iconArrow(330, 1360, lerp(330, 750, b), 1360, '#e6e2d8', 6); ctx.setLineDash([]); ctx.restore(); }
    if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.beginPath(); ctx.moveTo(330, 1360); ctx.quadraticCurveTo(540, 1520, lerp(330, 750, c), 1360); stroke('#c4733a', 12); ctx.stroke(); iconArrow(720, 1400, 752, 1362, '#c4733a', 12); ctx.restore(); }
  }],
  // just because one thing happens after another doesn't mean it caused it
  [at('Just'), t => {
    anchors();
    camPath(t, [[A.just, 540, 1250, 1.05]]);
    night(); stars(40, .5);
    stroke('rgba(230,226,216,.5)', 6); line(140, 1300, 940, 1300);
    bubble(300, 1120, 170, 150, 300, 1290, 1, () => rooster(-10, 40, .45, 1)); bubble(780, 1120, 170, 150, 780, 1290, 1, () => iconSun(0, 0, .65, t));
    ctx.fillStyle = '#e6e2d8'; circle(300, 1300, 14); ctx.fill(); circle(780, 1300, 14); ctx.fill();
    // a clock ticks between them; the causal arrow gets crossed out
    const h = prog(t, A.happens - .3, .5); if (h > 0) { ctx.save(); ctx.globalAlpha = h; iconClock(540, 1220, .7, (t - A.just) * 3); ctx.restore(); }
    ctx.save(); ctx.beginPath(); ctx.moveTo(330, 1360); ctx.quadraticCurveTo(540, 1520, 750, 1360); stroke('#c4733a', 12); ctx.stroke(); iconArrow(720, 1400, 752, 1362, '#c4733a', 12); ctx.restore();
    iconX(540, 1440, 60, prog(t, A.caused - .3, .5));
  }],
  // a wild one: when ice cream sales go up, shark attacks go up too. does ice cream attract sharks? no.
  [at("Here's"), t => {
    anchors();
    const sw = eio(prog(t, A.does - .3, .5));
    camPath(t, [[A.heres, 540, 1250, 1.0], [A.shark, 540, 1250, 1.0], [A.does, 540, 1450, 1.0, .5]]);
    if (sw < 1) { ctx.save(); ctx.globalAlpha = 1 - sw; room(FL, '#141518', '#1b1c20');
      const k1 = prog(t, A.sales - .3, 1.2), k2 = prog(t, A.shark - .2, 1.2);
      ctx.save(); ctx.globalAlpha *= prog(t, A.when - .3, .3); chart(120, 1400, 360, 320, k1, '#d8b070', () => iceCream(160, 1060, .9)); ctx.restore();
      ctx.save(); ctx.globalAlpha *= prog(t, A.shark - .4, .3); chart(600, 1400, 360, 320, k2, '#6a8aa8', () => { ctx.fillStyle = '#20344a'; ctx.fillRect(600, 1080, 120, 40); sharkFin(660, 1080, .5); }); ctx.restore();
      ctx.restore(); }
    if (sw > 0) { ctx.save(); ctx.globalAlpha = sw; sky(.8); sea(t);
      iceCream(540, SEA + 20 + Math.sin(t * 2) * 6, 1.1);
      const fx = lerp(1100, 700, eio(prog(t, A.attract - .3, 1.0))); sharkFin(fx, SEA + 30, 1);
      iconQuestion(540, 1250, 1.2, '#e6e2d8'); ctx.restore();
      iconX(620, 1420, 90, prog(t, A.no - .1, .4)); }
  }],
  // summer causes both: more people buy ice cream, and more people swim
  [at('Summer'), t => {
    anchors();
    camPath(t, [[A.summer, 540, 1250, .95], [A.buy, 300, 1350, 1.1, .7], [A.swim, 760, 1400, 1.1, .8]]);
    sky(1); sea(t);
    ctx.fillStyle = '#c9b48a'; ctx.beginPath(); ctx.moveTo(-2000, SEA - 40); ctx.lineTo(480, SEA - 40); ctx.lineTo(560, SEA + 800); ctx.lineTo(-2000, SEA + 800); ctx.closePath(); ctx.fill();
    sunDisc(540, 900, 80, prog(t, A.summer - .2, .4));
    const b = prog(t, A.both - .3, .5); if (b > 0) { ctx.save(); ctx.globalAlpha = b; iconArrow(500, 990, 300, 1200, '#f0b860', 8); iconArrow(580, 990, 800, 1240, '#f0b860', 8); ctx.restore(); }
    // ice-cream cart + buyers
    rr(150, SEA - 200, 200, 140, 10); fillOut('#d8d4ca'); iceCream(250, SEA - 230, .8); for (const wx of [190, 310]) { circle(wx, SEA - 50, 16); fillOut('#3b302a'); }
    for (let i = 0; i < 3; i++) { const a = prog(t, A.buy - .3 + i * .15, .4); person(80 + i * 110 - (i === 0 ? 0 : 0) + 300 * (1 - a) * -1, SEA - 40, { s: .55, coat: CROWD[i], a, ra: [1.8, 2.4] }); }
    // swimmers + fin far behind
    for (let i = 0; i < 4; i++) { const a = prog(t, A.swim - .3 + i * .12, .4); if (a <= 0) continue; const x = 640 + i * 110, y = SEA + 70 + (i % 2) * 40; ctx.save(); ctx.globalAlpha = a; circle(x, y, 20); fillOut(SKIN, 3); stroke('#e6e2d8', 4); line(x - 30, y + 14 + Math.sin(t * 5 + i) * 8, x - 10, y + 6); ctx.restore(); }
    sharkFin(lerp(1200, 1080, prog(t, A.swim, 2)), SEA + 160, .7);
  }],
  // leaders and fake gurus use this constantly: "since I took over, things got better." maybe. or maybe it was just summer.
  [at('Leaders'), t => {
    anchors();
    camPath(t, [[A.leaders, 540, 1300, 1.0], [A.since, 420, 1280, 1.05, .6], [A.maybe + .2, 540, 1260, .95, .7]]);
    room(FL, '#141518', '#1b1c20');
    const sm = prog(t, A.summer2 - .5, .6);
    if (sm > 0) { ctx.save(); ctx.globalAlpha = sm; ctx.fillStyle = 'rgba(240,184,96,.12)'; ctx.fillRect(-2000, -1000, 5000, 4000); ctx.restore(); sunDisc(820, 880, 70, sm); }
    podium(300, FL, 1); person(300, FL - 40, { coat: '#26262b', s: .9, ra: [1.4, 2.4] });
    // a sitting guru with sparkles
    const g = prog(t, A.gurus - .2, .4); if (g > 0) { ctx.save(); ctx.globalAlpha = g; person(860, FL, { s: .8, coat: '#7a5a3a', sit: 1, la: [-1.2, -1.9], ra: [1.2, 1.9] }); iconHalo(860, FL - 330, .7); ctx.restore(); }
    bubble(420, 1030, 260, 170, 330, 1150, prog(t, A.since - .2, .3), () => { chart(-100, 60, 200, 110, prog(t, A.since, 1.4), '#6a9a5a'); });
    const q = prog(t, A.maybe - .1, .3); if (q > 0) { ctx.save(); ctx.globalAlpha = q; iconQuestion(600, 1000, .8, '#e6e2d8'); ctx.restore(); }
  }],
  // before you believe any cause, ask: could something else explain this? the rooster never did.
  [at('Before'), t => {
    anchors();
    const k = eio(prog(t, A.rooster3 - .6, 1.6));
    camPath(t, [[A.before, 540, 1300, 1.05], [A.rooster3 - .4, 420, 1340, 1.15, 1.0]]);
    sky(.5 + .5 * k); sunDisc(760, lerp(1450, 1100, k), 90, .4 + .6 * k); hills(); fence(60, 700);
    rooster(380, FL - 130, 1.1, 0);
    // rooster asleep, quiet — the sun rises anyway
    if (k > 0) { ctx.save(); ctx.globalAlpha = k; for (let i = 0; i < 3; i++) { const z = (t * .6 + i / 3) % 1; stroke('#e6e2d8', 4); const zx = 440 + z * 60 + i * 10, zy = 1320 - z * 120; ctx.save(); ctx.globalAlpha *= 1 - z; line(zx, zy, zx + 24, zy); line(zx + 24, zy, zx, zy + 24); line(zx, zy + 24, zx + 24, zy + 24); ctx.restore(); } ctx.restore(); }
    const p = 1 - k; if (p > 0) { ctx.save(); ctx.globalAlpha = p; person(700, FL, { coat: YOU, flip: true, ra: [1.8, 2.2], itemR: () => iconMagnifier(0, -40, .5, .3) });
      bubble(700, 1080, 200, 150, 700, 1200, prog(t, A.ask - .2, .3), () => { rooster(-50, 30, .3, 1); ctx.save(); ctx.globalAlpha = prog(t, A.else - .3, .3); iconQuestion(50, 0, .7); ctx.restore(); }); ctx.restore(); }
  }],
]);
