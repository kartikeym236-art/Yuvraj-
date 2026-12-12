// Reel 10 — Red Herring (v2: literal per-line visuals)
const FL = 1600, POL = '#2a2a30', REP = '#3e4a58', YOU = '#4a5240', FR = '#5a4636';
const CROWD = ['#3a3c42', '#5a4a5a', '#3e4a58', '#4a3e36'];
let A;
function anchors() { if (A) return; A = {
  reporter: at('reporter'), asks: at('asks'), question1: at('question', 1), where: at('Where'), missing: at('missing'), answers: at('answers'),
  poor: at('poor'), father: at('father'), jobs: at('jobs'), struggle: at('struggle'), audience: at('audience'), claps: at('claps'), nobody: at('nobody'), never: at('never'), answered: at('answered'),
  this: at('This'), herring1: at('herring', 1), throwing: at('throwing'), emotional: at('emotional'), drag: at('drag'), real: at('real'), issue: at('issue'),
  name: at('name'), story: at('story'), dragging: at('dragging'), smelly: at('smelly'), fish: at('fish'), trail: at('trail'), throw: at('throw'), dogs: at('dogs'), scent: at('scent'),
  people: at('people'), you2: at('You', 1, 28), friend: at('friend'), lied: at('lied'), say: at('say'), late: at('late'), suddenly: at('Suddenly'), defending: at('defending'),
  so: at('So'), calm: at('calm'), bring: at('bring'), thats: at("That's"), separate: at('separate'), question3: at('question', 3), then: at('Then'), again: at('again'),
  which: at('Which'), explain: at('explain'), next: at('next') }; }

const qIcon = () => { iconCoins(-40, 20, 3, 1); iconQuestion(40, 0, .75); };
function stage(t) { room(FL, '#141518', '#1b1c20'); cone(760, 500, 40, 420, FL - 500, .16); podium(760, FL, 1.05); person(760, FL - 50, { s: .95, coat: POL, hat: 'top', la: [-.5, -1.8 + Math.sin(t * 3) * .2], ra: [.5, 1.8] }); }
function reporter(x, o = {}) { person(x, FL, { coat: REP, ra: [1.4, 2.6], itemR: () => { rr(-18, -50, 36, 46, 3); fillOut('#d8d4ca', 2); }, ...o }); }
function redFish(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 80, 26, 0, 0, 7); fillOut('#a8322c'); ctx.beginPath(); ctx.moveTo(-72, 0); ctx.lineTo(-118, -28); ctx.lineTo(-118, 28); ctx.closePath(); fillOut('#a8322c'); ctx.fillStyle = INK; circle(52, -6, 6); ctx.fill(); ctx.restore(); }
function stink(x, y, t, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a * .7; stroke('#8aa060', 5); for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let k = 0; k < 8; k++) ctx.lineTo(x - 40 + i * 40 + Math.sin(t * 4 + k + i) * 10, y - k * 14); ctx.stroke(); } ctx.restore(); }

SEQ([
  // a reporter asks a politician one simple question: "where did the missing money go?"
  [0, t => {
    anchors();
    camPath(t, [[0, 540, 1300, .95], [A.question1, 380, 1300, 1.1, .8]]);
    stage(t); reporter(250);
    bubble(300, 1060, 220, 150, 280, 1180, prog(t, A.asks, .3), qIcon);
  }],
  // the politician answers: "I grew up poor. My father worked two jobs. I know what struggle means."
  [at('And', 1), t => {
    anchors();
    camPath(t, [[A.answers - .4, 700, 1300, 1.1]]);
    stage(t); reporter(250);
    const pop = (tt, n) => prog(t, tt - .3, .3) * (1 - prog(t, n - .3, .3) * .5);
    bubble(520, 1060, 170, 140, 720, 1170, pop(A.poor, A.father), () => { iconHouse(0, 10, 1.1); stroke(INK, 3); line(-10, -10, 0, 10); line(0, 10, -6, 24); });
    bubble(720, 1060, 200, 140, 760, 1170, pop(A.father, A.struggle), () => { iconPerson(-50, 10, .9, '#5a6a4a'); rr(10, -10, 44, 32, 5); fillOut('#5a4632', 3, INK); rr(60, -10, 44, 32, 5); fillOut('#3a3c42', 3, INK); });
    bubble(910, 1060, 160, 140, 800, 1170, pop(A.struggle, A.audience + 1), () => { iconHeart(0, 0, .7); iconDrop(46, -30, .4); });
  }],
  // the audience claps
  [at('The', 1, 9.5), t => {
    anchors();
    camPath(t, [[A.audience, 540, 1350, .85]]);
    stage(t); reporter(250);
    bubble(300, 1060, 220, 150, 280, 1180, 1, qIcon);
    const cl = prog(t, A.claps - .3, .4);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const x = -20 + i * 100 + r * 50, up = cl * (.5 + .5 * Math.abs(Math.sin(t * 9 + i * 1.7 + r))); mini(x, 1880 + r * 70, 2.1, CROWD[(i + r) % 4], SKIN, up); }
  }],
  // and nobody notices that the question was never answered
  [at('And', 2), t => {
    anchors();
    const fl = eio(prog(t, A.never - .2, 1.4));
    camPath(t, [[A.nobody, 400, 1300, 1.05]]);
    stage(t); reporter(250, { ra: [lerp(1.4, .3, prog(t, A.notices ?? A.nobody, .5)), lerp(2.6, .3, prog(t, A.nobody, .5))] });
    for (let i = 0; i < 12; i++) mini(-20 + i * 100, 1880, 2.1, CROWD[i % 4], SKIN, .5 + .5 * Math.abs(Math.sin(t * 9 + i * 1.7)));
    ctx.save(); ctx.globalAlpha = 1 - fl; bubble(lerp(300, 200, fl), lerp(1060, 720, fl), 220, 150, 280, lerp(1180, 820, fl), 1, qIcon); ctx.restore();
  }],
  // the red herring fallacy: throwing in something emotional or interesting to drag attention away from the real issue
  [at('This'), t => {
    anchors();
    camPath(t, [[A.this, 540, 1300, 1.0], [A.drag, 540, 1300, .95, .6]]);
    room(FL, '#141518', '#1b1c20');
    // the real issue (a money bag) and the fish thrown in
    const spotX = lerp(300, 780, eio(prog(t, A.drag - .2, 1.2)));
    cone(spotX, 500, 40, 300, FL - 500, .2);
    iconCoins(300, FL - 40, 6, 1.4); iconQuestion(300, 1260, 1, '#e6e2d8');
    const th = prog(t, A.throwing - .3, .7); if (th > 0) { const fx = lerp(1200, 780, eio(th)), fy = FL - 40 - Math.sin(th * Math.PI) * 300; redFish(fx, fy, 1, th < 1 ? th * 6 : 0); stink(780, FL - 80, t, prog(t, A.emotional, .4)); }
    // everyone's eyes follow the fish
    for (let i = 0; i < 4; i++) { const x = 120 + i * 260; person(x, FL + 160, { s: .9, coat: CROWD[i], flip: x > spotX, a: .9 }); }
    iconArrow(320, 1120, 700, 1180, 'rgba(230,226,216,.6)', 6 * prog(t, A.drag, .4) + .01);
  }],
  // the name comes from an old story: dragging a smelly smoked fish — a red herring — across a trail to throw hunting dogs off the scent
  [at('The', 1, 19.8), t => {
    anchors();
    camPath(t, [[A.name, 540, 1350, .95], [A.dragging, 640, 1380, 1.0, .8], [A.dogs, 420, 1380, .95, .9]]);
    night(); stars(50, .6); ground(FL);
    // the trail runs left→right
    ctx.save(); ctx.setLineDash([4, 26]); stroke('rgba(230,226,216,.4)', 8); line(-400, FL + 60, 1500, FL + 60); ctx.restore();
    // a fox's tracks ahead; a man drags the fish across, up-and-down the screen
    const d = eio(prog(t, A.dragging - .2, 2.2)), mx = lerp(1300, 720, d);
    person(mx, FL, { coat: FR, flip: true, walk: d > 0 && d < 1 ? t * 6 : null, la: [-.6, -.9] });
    stroke('#8a7a5a', 3); line(mx - 60, FL - 200, mx - 160, FL + 40);
    redFish(mx - 200, FL + 40, .7, 0); stink(mx - 200, FL, t, prog(t, A.smelly, .4));
    // the fish's scent trail
    ctx.save(); ctx.globalAlpha = prog(t, A.smelly, .4) * .5; stroke('#8aa060', 6); ctx.setLineDash([12, 14]); ctx.beginPath(); ctx.moveTo(mx - 200, FL + 40); ctx.quadraticCurveTo(lerp(1300, 720, d) + 300, FL + 200, 1500, FL + 220); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    // hounds come along the trail, then veer towards the fish
    const h = prog(t, A.throw - 1.4, 3.2), veer = eio(prog(t, A.throw, .9));
    for (let i = 0; i < 3; i++) { const x = lerp(-500, 380, h) - i * 210, y = FL + 60 + veer * 20; ctx.save(); ctx.translate(x, y); ctx.rotate(veer * .15); dog(0, 0, .7, h > 0 && h < 1 ? t * 10 + i : null, veer * (.5 + .5 * Math.sin(t * 5 + i))); ctx.restore(); }
    bubble(380, 1180, 160, 130, 330, 1500, prog(t, A.scent - .4, .3) * 1, () => { iconQuestion(0, 0, .8); });
  }],
  // and people use it on you all the time
  [at('And', 1, 26.5), t => {
    anchors();
    camPath(t, [[A.people, 540, 1300, 1.05]]);
    room(FL, '#141518', '#1b1c20');
    person(540, FL, { coat: YOU, lean: breathe(t) });
    for (let i = 0; i < 4; i++) { const k = prog(t, A.people + i * .35, .7); if (k > 0 && k < 1) redFish(lerp(i % 2 ? 1200 : -100, 540, k), 1300 - Math.sin(k * Math.PI) * 260, .6, k * 8); }
  }],
  // you ask a friend why they lied, and they say: "well, what about the time you were late?"
  [at('You', 1, 28), t => {
    anchors();
    camPath(t, [[A.you2, 540, 1300, 1.05]]);
    room(FL, '#141518', '#1b1c20');
    person(320, FL, { coat: YOU, ra: [lerp(.12, 1.5, prog(t, A.ask ?? A.friend, .4)), 1.8] });
    person(760, FL, { coat: FR, flip: true, la: [lerp(-.12, -1.6, prog(t, A.say, .4)), -1.8] });
    bubble(320, 1060, 200, 150, 330, 1180, prog(t, A.friend, .3), () => { iconPerson(-40, 10, .9, FR); rr(10, -26, 60, 46, 10); fillOut('#e6e2d8', 3, INK); iconX(40, -4, 14, 1); });
    bubble(760, 1060, 200, 150, 750, 1180, prog(t, A.say + .3, .3), () => { iconClock(-30, 0, .9, t * 3); ctx.save(); ctx.globalAlpha = prog(t, A.late - .2, .3); iconPerson(50, 10, .8, YOU); ctx.restore(); });
    const fl = prog(t, A.say + .2, .6); if (fl > 0 && fl < 1) redFish(lerp(760, 380, fl), 1300 - Math.sin(fl * Math.PI) * 200, .55, fl * 7);
  }],
  // suddenly you're the one defending yourself
  [at('Suddenly'), t => {
    anchors();
    camPath(t, [[A.suddenly, 480, 1300, 1.15]]);
    room(FL, '#141518', '#1b1c20');
    const s = eio(prog(t, A.suddenly, .5));
    person(320 - s * 60, FL, { coat: YOU, lean: -.1 * s, ra: [1.5, 1.9], la: [-1.2, -1.5], itemR: () => iconShield(0, -20, .6, 0) });
    person(760 - s * 80, FL, { coat: FR, flip: true, la: [-1.6, -1.6], lean: .08 * s });
    redFish(420, FL - 20, .5, 0);
  }],
  // so stay calm, and bring it back: "that's a separate topic. my question was..." — then ask it again
  [at('So'), t => {
    anchors();
    camPath(t, [[A.so, 540, 1300, 1.05]]);
    room(FL, '#141518', '#1b1c20');
    person(320, FL, { coat: YOU, lean: breathe(t), ra: [lerp(.12, 1.6, prog(t, A.bring, .4)), lerp(.1, 1.2, prog(t, A.bring, .4))] });
    person(760, FL, { coat: FR, flip: true });
    // the fish gets slid aside
    const aside = eio(prog(t, A.separate - .3, .8)); redFish(lerp(420, -100, aside), FL - 20, .5, 0);
    ctx.save(); ctx.globalAlpha = 1 - aside; bubble(760, 1060, 200, 150, 750, 1180, 1, () => iconClock(0, 0, .9, t)); ctx.restore();
    const q = prog(t, A.question3 - .3, .3), pulse = 1 + .08 * Math.max(0, Math.sin((t - A.again) * 8)) * prog(t, A.again - .2, .2);
    ctx.save(); ctx.translate(330, 1060); ctx.scale(pulse, pulse); ctx.translate(-330, -1060); bubble(330, 1060, 200, 150, 330, 1180, q, () => { iconPerson(-40, 10, .9, FR); rr(10, -26, 60, 46, 10); fillOut('#e6e2d8', 3, INK); iconX(40, -4, 14, 1); }); ctx.restore();
  }],
  // which fallacy should I explain next?
  [at('Which'), t => {
    anchors();
    camPath(t, [[A.which, 540, 1300, 1.0]]);
    night(); stars(80, .8); ground(FL);
    person(540, FL, { coat: YOU, ra: [lerp(.12, 2.0, prog(t, A.explain - .2, .4)), 2.4], lean: breathe(t) });
    const icons = [() => strawman(0, 60, .25), () => iconDomino(0, 30, 1.2, .3), () => iconDice(0, 0, .9, 5), () => iconHalo(0, 0, .8), () => redFish(0, 0, .55, 0)];
    icons.forEach((f, i) => { const a = prog(t, A.which + .2 + i * .15, .3), ang = -Math.PI + i * Math.PI / 4; bubble(540 + Math.cos(ang) * 330, 1180 + Math.sin(ang) * 260, 140, 120, 540 + Math.cos(ang) * 260, 1180 + Math.sin(ang) * 200 + 60, a, f); });
    bubble(540, 1000, 150, 130, 540, 1110, prog(t, A.next - .2, .3), () => iconQuestion(0, 0, .9));
  }],
]);
