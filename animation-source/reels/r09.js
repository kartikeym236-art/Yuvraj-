// Reel 9 — Gambler's Fallacy (v2: literal per-line visuals, Monte Carlo 1913)
const FL = 1600, YOU = '#4a5240', FELT = '#1f4a34', RED = '#a8322c', BLK = '#18181b';
const GAMB = ['#26262b', '#3a2e3e', '#2e3a4e', '#3e3326', '#2b2b30'];
let A;
function anchors() { if (A) return; A = {
  monte: at('Monte'), strange: at('strange'), roulette1: at('roulette', 1), ball1: at('ball', 1), black1: at('black', 1), black2: at('black', 2), again1: at('again', 1), again2: at('again', 2), ten: at('10'), fifteen: at('15'),
  crowd: at('crowd'), gamblers1: at('gamblers', 1), betting: at('betting'), huge: at('huge'), red1: at('red', 1), because: at('Because'), blacks: at('blacks'), due1: at('due', 1),
  black3: at('Black', 3), n26: at('26'), row: at('row'), people: at('People'), lost: at('lost'), francs: at('francs'), their: at('Their'), gamblers2: at("gambler's"),
  believing: at('Believing'), past: at('past'), odds: at('odds'), next: at('next'), but: at('But'), roulette2: at('roulette', 2), memory: at('memory'),
  every: at('Every'), spin: at('spin'), coin: at('coin'), red3: at('Red', 3), never: at('never'), due2: at('due', 2), we: at('We'), time: at('time'),
  ive: at("I've"), failed: at('failed'), five: at('five'), win: at('win'), it: at('It'), rained: at('rained'), weeks: at('weeks'), rain: at('rain'),
  chance: at('Chance'), score: at('score'), so: at('So', 1, 37), its: at("it's"), due3: at('due', 3), remember: at('remember'), gamblers3: at('gamblers', 2) }; }

// number of blacks shown at time t
function blacks(t) { if (t < A.black1) return 0; if (t < A.black2) return 1; if (t < A.again2) return 2; if (t < A.ten) return 3; if (t < A.fifteen) return Math.min(10, 3 + Math.floor((t - A.ten) * 14)); if (t < A.black3) return Math.min(15, 10 + Math.floor((t - A.fifteen) * 10)); return Math.min(26, 15 + Math.floor((t - A.black3) * 14)); }
function tally(n, x0, y0, cols = 13, gap = 54, extra) { if (n > 0) { const rows = Math.ceil(n / cols); rr(x0 - 40, y0 - 40, (Math.min(n, cols) - 1) * gap + 80, (rows - 1) * gap + 80, 16); fillOut('#d8d2c4', 3); } for (let i = 0; i < n; i++) { const x = x0 + (i % cols) * gap, y = y0 + Math.floor(i / cols) * gap; circle(x, y, 20); fillOut(BLK, 3, '#555'); } if (extra) extra(x0 + (n % cols) * gap, y0 + Math.floor(n / cols) * gap); }
function table(x, y, w) { ctx.save(); ctx.translate(x, y); rr(-w / 2, -40, w, 80, 30); fillOut(FELT, 5, '#3b302a'); ctx.restore(); }
function chips(x, y, n, col) { for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.ellipse(x, y - i * 10, 30, 11, 0, 0, 7); fillOut(col, 2.5, '#e6e2d8'); } }
function casino(t) {
  night(); stars(60, .7); ground(FL);
  ctx.fillStyle = '#2a2830'; ctx.fillRect(140, 1000, 800, 600); ctx.beginPath(); ctx.ellipse(540, 1000, 170, 150, 0, Math.PI, 0); ctx.fill();
  for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++) { ctx.fillStyle = `rgba(230,200,140,${.5 + .3 * Math.sin(t * 2 + i + r)})`; rr(190 + i * 120, 1080 + r * 170, 60, 100, 26); ctx.fill(); }
  ctx.fillStyle = 'rgba(230,200,140,.85)'; rr(480, 1440, 120, 160, 50); ctx.fill();
  stroke('#55575d', 5); for (let i = 0; i < 6; i++) line(170 + i * 150, 1400, 170 + i * 150, 1600);
}

SEQ([
  // August 18th 1913, the Monte Carlo casino: something strange happened at a roulette table
  [0, t => {
    anchors();
    camPath(t, [[0, 540, 1250, .85], [A.strange, 540, 1480, 1.6, 1.2], [A.roulette1, 540, 1520, 2.4, .7]]);
    casino(t);
  }],
  // the ball landed on black. then black again. and again. 10 times. 15 times.
  [at('The', 1, 5), t => {
    anchors();
    const n = blacks(t);
    camPath(t, [[A.ball1 - .2, 540, 1400, 1.0], [A.ten, 540, 1300, .95, .6]]);
    room(FL, '#141012', '#1b1618'); ctx.fillStyle = 'rgba(230,200,140,.06)'; circle(540, 1400, 700); ctx.fill();
    const spin = t * 3, ball = -t * 6;
    const settle = (t - A.black1 + 10) % 1; // ball wobbles in after each landing
    roulette(540, 1450, 200, spin, ball, 160 - (n ? 40 : 0));
    tally(n, 216, 1000, 13, 54);
  }],
  // a crowd gathered, and gamblers started betting huge amounts on red
  [at('A', 1, 9.5), t => {
    anchors();
    camPath(t, [[A.crowd, 540, 1350, .9], [A.huge, 540, 1380, 1.0, .7]]);
    room(FL, '#141012', '#1b1618');
    tally(15, 216, 1000, 13, 54);
    table(540, 1480, 900); rr(560, 1455, 220, 50, 8); fillOut(RED, 2, '#e6e2d8'); rr(300, 1455, 220, 50, 8); fillOut(BLK, 2, '#e6e2d8');
    roulette(200, 1440, 70, t * 3, -t * 6, 55);
    for (let i = 0; i < 5; i++) { const g = eio(prog(t, A.crowd - .3 + i * .15, .7)); const x = lerp(i < 2 ? -200 : 1300, 200 + i * 170, g); person(x, FL, { s: .85, coat: GAMB[i], hat: i % 2 ? 'top' : null, walk: g > 0 && g < 1 ? t * 6 + i : null, ra: [lerp(.2, 1.4, prog(t, A.betting + i * .1, .4)), 1.6] }); }
    const c = eio(prog(t, A.betting, 1.4)); chips(620, 1470, Math.floor(c * 6), RED); chips(690, 1470, Math.floor(c * 9), RED); chips(740, 1470, Math.floor(eio(prog(t, A.huge, .6)) * 14), RED);
  }],
  // because surely, after so many blacks, red was due
  [at('Because'), t => {
    anchors();
    camPath(t, [[A.because, 540, 1350, 1.0]]);
    room(FL, '#141012', '#1b1618');
    table(540, 1480, 900); chips(620, 1470, 6, RED); chips(690, 1470, 9, RED); chips(740, 1470, 14, RED);
    for (let i = 0; i < 5; i++) person(200 + i * 170, FL, { s: .85, coat: GAMB[i], hat: i % 2 ? 'top' : null, lean: Math.sin(t * 4 + i) * .03 });
    bubble(540, 1040, 520, 190, 540, 1180, prog(t, A.because, .3), () => { for (let i = 0; i < 8; i++) { circle(-210 + (i % 4) * 46, -22 + Math.floor(i / 4) * 46, 18); fillOut(BLK, 2, '#555'); } iconArrow(-10, 0, 50, 0, '#2a2a2e', 6); const r = prog(t, A.due1 - .4, .3); circle(130, 0, 32 * (.6 + .4 * r)); fillOut(RED, 3, INK); iconCheck(200, 0, 22, r); });
  }],
  // black came up 26 times in a row
  [at('Black', 3), t => {
    anchors();
    camPath(t, [[A.black3, 540, 1300, .95], [A.row, 540, 1200, 1.0, .5]]);
    room(FL, '#141012', '#1b1618');
    roulette(540, 1450, 160, t * 3, -t * 6, 120);
    tally(blacks(t), 216, 960, 13, 54);
  }],
  // people lost millions of francs that night
  [at('People'), t => {
    anchors();
    camPath(t, [[A.people, 540, 1350, 1.0]]);
    room(FL, '#141012', '#1b1618');
    table(540, 1480, 900);
    const sw = eio(prog(t, A.lost - .1, 1.0));
    ctx.save(); ctx.translate(sw * 500, 0); ctx.globalAlpha = 1 - sw; chips(620, 1470, 6, RED); chips(690, 1470, 9, RED); chips(740, 1470, 14, RED); ctx.restore();
    // the croupier's rake
    stroke('#8a7a5a', 8); line(1000 - (1 - sw) * 300, 1300, 700 + sw * 200, 1440); stroke('#8a7a5a', 12); line(680 + sw * 200, 1420, 720 + sw * 200, 1460);
    person(1040, FL, { s: .9, coat: BLK, flip: true, ra: [1.3, 1.5] });
    for (let i = 0; i < 4; i++) { const slump = eio(prog(t, A.lost + i * .1, .6)); person(160 + i * 170, FL, { s: .85, coat: GAMB[i], hat: i % 2 ? 'top' : null, lean: .3 * slump, la: [.3, .1], ra: [.3, .1] }); }
  }],
  // their mistake has a name: the gambler's fallacy
  [at('Their'), t => {
    anchors();
    camPath(t, [[A.their, 540, 1320, 1.1], [A.gamblers2, 540, 1320, 1.25, .8]]);
    room(FL, '#0e0c0e', '#151214');
    cone(540, 300, 40, 300, FL - 300, .2);
    chair(540, FL, 1); person(540, FL, { coat: GAMB[0], hat: 'top', sit: 1, lean: .35, la: [.5, .2], ra: [.5, .2] });
    ctx.save(); ctx.globalAlpha = .6; chips(720, FL, 1, RED); ctx.restore();
  }],
  // believing that past random events change the odds of the next one
  [at('Believing'), t => {
    anchors();
    camPath(t, [[A.believing, 540, 1250, 1.0]]);
    night(); stars(40, .5);
    const p = prog(t, A.past - .2, .6);
    ctx.save(); ctx.globalAlpha = p; for (let i = 0; i < 6; i++) { circle(140 + i * 90, 1250, 30); fillOut(BLK, 3, '#8a8a8a'); } ctx.restore();
    const o = prog(t, A.odds - .4, .4); if (o > 0) { ctx.save(); ctx.globalAlpha = o; iconArrow(700, 1250, 790, 1250, '#e6e2d8', 7);
      // the "next" spin as a pie, wrongly tipped towards red
      const tip = eio(prog(t, A.odds - .2, .6)) * .9; ctx.beginPath(); ctx.moveTo(900, 1250); ctx.arc(900, 1250, 80, -Math.PI / 2, Math.PI / 2 + tip); ctx.closePath(); fillOut(RED, 3, INK); ctx.beginPath(); ctx.moveTo(900, 1250); ctx.arc(900, 1250, 80, Math.PI / 2 + tip, Math.PI * 1.5); ctx.closePath(); fillOut(BLK, 3, '#8a8a8a'); ctx.restore(); }
  }],
  // but a roulette ball has no memory
  [at('But'), t => {
    anchors();
    camPath(t, [[A.but, 540, 1300, 1.0], [A.memory, 540, 1350, 1.4, .8]]);
    room(FL, '#141012', '#1b1618');
    roulette(540, 1450, 200, t * 3, -t * 6, 160);
    // the ball's thought bubble — the past blacks fade out of it
    const f = 1 - prog(t, A.memory - .4, .6);
    bubble(640, 1180, 260, 150, 600, 1320, prog(t, A.ball1 && A.roulette2, .3), () => { ctx.save(); ctx.globalAlpha = f; for (let i = 0; i < 5; i++) { circle(-90 + i * 45, 0, 18); fillOut(BLK, 2, '#555'); } ctx.restore(); });
  }],
  // every single spin was still a coin flip. red was never "due".
  [at('Every'), t => {
    anchors();
    camPath(t, [[A.every, 540, 1250, 1.0]]);
    night(); stars(40, .5);
    const k = prog(t, A.coin - .6, 1.2), flip = Math.cos(t * 14);
    if (t < A.red3 - .3) { const y = 1250 - Math.sin(k * Math.PI) * 260; ctx.save(); ctx.translate(540, y); ctx.scale(1, Math.max(.05, Math.abs(flip))); circle(0, 0, 90); fillOut(flip > 0 ? RED : BLK, 5, '#e6e2d8'); ctx.restore(); }
    else { ctx.beginPath(); ctx.moveTo(540, 1250); ctx.arc(540, 1250, 110, -Math.PI / 2, Math.PI / 2); ctx.closePath(); fillOut(RED, 4, '#e6e2d8'); ctx.beginPath(); ctx.moveTo(540, 1250); ctx.arc(540, 1250, 110, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); fillOut(BLK, 4, '#e6e2d8');
      iconClock(760, 1100, .9, t); iconX(760, 1100, 50, prog(t, A.never, .4)); }
  }],
  // we fall for this all the time: "I've failed five times, so I'm bound to win now."
  [at('We'), t => {
    anchors();
    camPath(t, [[A.we, 540, 1300, 1.0], [A.ive, 480, 1300, 1.05, .6]]);
    room(FL, '#141518', '#1b1c20');
    person(380, FL, { coat: YOU, ra: [lerp(.12, 2.0, prog(t, A.win - .3, .4)), 2.4] });
    for (let i = 0; i < 5; i++) { const a = prog(t, A.failed + i * .12, .3); if (a > 0) { ctx.save(); ctx.globalAlpha = a; iconGrade(560 + (i % 3) * 90, FL - 60 - Math.floor(i / 3) * 110, .8, 1); ctx.restore(); } }
    bubble(380, 1060, 200, 150, 380, 1180, prog(t, A.bound ?? A.win - .5, .3), () => { ctx.beginPath(); ctx.moveTo(-40, -50); ctx.lineTo(40, -50); ctx.quadraticCurveTo(40, 10, 0, 20); ctx.quadraticCurveTo(-40, 10, -40, -50); fillOut('#e0b050', 3, INK); rr(-30, 30, 60, 14, 3); fillOut('#5a4632', 3, INK); });
  }],
  // "it hasn't rained in weeks, so it has to rain soon."
  [at('It'), t => {
    anchors();
    camPath(t, [[A.it, 540, 1300, 1.0]]);
    const g = ctx.createLinearGradient(0, 0, 0, FL); g.addColorStop(0, '#5a6a80'); g.addColorStop(1, '#c9a070'); ctx.fillStyle = g; ctx.fillRect(-2000, -1000, 5000, FL + 1000);
    iconSun(800, 950, 1.6, t); ground(FL, '#5a4632', '#7a6040');
    stroke('#3b2e22', 4); for (let i = 0; i < 6; i++) { const x = 100 + i * 170; line(x, FL + 30, x + 40, FL + 70); line(x + 40, FL + 70, x + 20, FL + 110); }
    person(380, FL, { coat: YOU, ra: [2.4, 2.8], itemR: () => { stroke(INK, 5); line(0, 0, 0, -120); ctx.beginPath(); ctx.arc(0, -120, 70, Math.PI, 0); ctx.closePath(); fillOut('#3a5a7a', 3, INK); } });
    bubble(420, 1020, 200, 150, 400, 1130, prog(t, A.rain - .3, .3), () => { iconCloud(-20, -10, .9, true, t); iconQuestion(70, 0, .6); });
  }],
  // chance doesn't keep score
  [at('Chance'), t => {
    anchors();
    camPath(t, [[A.chance, 540, 1250, 1.05]]);
    night(); stars(40, .5);
    rr(300, 1000, 480, 240, 12); fillOut('#1d1e22', 5, '#55575d'); stroke('#3a3c42', 5); line(540, 1000, 540, 1240);
    iconX(540, 1120, 80, prog(t, A.score - .3, .5));
    iconDice(400, 1380, 1.2, 1 + Math.floor(t * 5) % 6); iconDice(680, 1380, 1.2, 1 + Math.floor(t * 4 + 3) % 6);
  }],
  // so if you ever hear yourself say "it's due", remember those gamblers
  [at('So', 1, 37), t => {
    anchors();
    const r = eio(prog(t, A.remember - .3, 1.0));
    camPath(t, [[A.so, 540, 1300, 1.0], [A.remember, 540, 1350, .95, 1.0]]);
    room(FL, '#141012', '#1b1618');
    if (r > 0) { ctx.save(); ctx.globalAlpha = r * .55; table(540, 1480, 900); for (let i = 0; i < 5; i++) person(200 + i * 170, FL, { s: .85, coat: GAMB[i], hat: i % 2 ? 'top' : null, lean: .2 }); tally(26, 216, 960, 13, 54); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = 1 - r * .7; person(540, FL, { coat: YOU, ra: [1.4, 1.8] });
    bubble(540, 1060, 220, 150, 540, 1180, prog(t, A.its - .3, .3), () => { circle(-40, 0, 34); fillOut(RED, 3, INK); iconClock(50, 0, .6, t); }); ctx.restore();
  }],
]);
