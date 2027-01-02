// Demo — "fifth dimension" (first 15s), flat-vector look: faces, soft shading, cream outlines, dark rooms.
const GY = 1600;
const HOOD = '#5d677c', HOOD2 = '#4b5367', JEANS = '#2f3545', SK = '#c99a7c', SK2 = '#b07f64', HAIR = '#2b2420';
const sp = (t, a, b) => t >= a && t < b;
function camK(cx, cy, z) { ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-cx, -cy); }
const loglerp = (a, b, p) => Math.exp(lerp(Math.log(a), Math.log(b), p));

// ---------- texture & grain ----------
let NOISE = null;
function noisePat() {
  if (NOISE) return NOISE; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const d = x.createImageData(256, 256);
  for (let i = 0; i < 256 * 256; i++) { const v = (rnd(i * 1.37) * 255) | 0; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
  x.putImageData(d, 0, 0); NOISE = c; return c;
}
function texture(a = .1) { ctx.save(); ctx.clip(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = ctx.createPattern(noisePat(), 'repeat'); ctx.fillRect(-4000, -4000, 9000, 9000); ctx.restore(); }
function grain(a = .06) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'overlay'; const p = ctx.createPattern(noisePat(), 'repeat'); const o = (T * 30 | 0) * 37 % 256; ctx.translate(-o, -(o * 3 % 256)); ctx.fillStyle = p; ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore(); }
function vignette(a = .55) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 1150, 380, 540, 1150, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function softGlow(x, y, r, a, rgb = '255,214,150') { if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.5, `rgba(${rgb},${a * .3})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }

// ---------- room ----------
function room(t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#191b20'); g.addColorStop(1, '#23262d'); ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 5000, GY + 2000);
  ctx.fillStyle = 'rgba(255,255,255,.025)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.ellipse(-400 + rnd(i + 3) * 1900, 100 + rnd(i + 17) * 1400, 40 + rnd(i) * 60, 14 + rnd(i + 5) * 14, 0, 0, 7); ctx.fill(); }
  // round window with night city
  const wx = 800, wy = 640, wr = 190;
  ctx.save(); circle(wx, wy, wr); ctx.clip();
  const sg = ctx.createLinearGradient(0, wy - wr, 0, wy + wr); sg.addColorStop(0, '#10131c'); sg.addColorStop(1, '#272c3c'); ctx.fillStyle = sg; ctx.fillRect(wx - wr, wy - wr, wr * 2, wr * 2);
  ctx.fillStyle = '#c9c9c4'; circle(wx + 80, wy - 100, 20); ctx.fill(); softGlow(wx + 80, wy - 100, 90, .2, '220,220,230');
  for (let i = 0; i < 10; i++) { const bx = wx - wr + i * 40, bh = 90 + rnd(i + 30) * 170; ctx.fillStyle = '#0c0e14'; ctx.fillRect(bx, wy + wr - bh, 36, bh); for (let k = 0; k < 6; k++) if (rnd(i * 9 + k) > .6) { ctx.fillStyle = '#d9a35a'; ctx.fillRect(bx + 6 + (k % 2) * 16, wy + wr - bh + 16 + (k >> 1) * 26, 6, 9); } }
  ctx.restore(); circle(wx, wy, wr); stroke('rgba(230,226,216,.8)', 4); ctx.stroke(); circle(wx, wy, wr + 14); stroke('rgba(230,226,216,.25)', 3); ctx.stroke();
  // shelf with jars
  rr(-200, 900, 460, 14, 3); fillOut('#3a3330', 2.5);
  [['#5f7a8a', 50], ['#8a6a4a', 70], ['#6a5a7a', 56], ['#4a6a5a', 64]].forEach(([c, h], i) => { rr(-170 + i * 100, 900 - h, 60, h, 8); fillOut(c, 2.5); rr(-176 + i * 100, 900 - h - 12, 72, 14, 4); fillOut('#2e2a28', 2.5); });
  // desk
  rr(760, GY - 250, 460, 20, 4); fillOut('#3b302a', 3); stroke(OUT, 9); line(790, GY - 230, 790, GY); line(1190, GY - 230, 1190, GY); stroke('#3b302a', 4.5); line(790, GY - 230, 790, GY); line(1190, GY - 230, 1190, GY);
  rr(860, GY - 290, 120, 40, 6); fillOut('#4a5a70', 2.5); rr(1060, GY - 330, 60, 80, 10); fillOut('#d8d2c2', 2.5);
  // floor
  ctx.fillStyle = '#2a2420'; ctx.fillRect(-2000, GY, 5000, 2000); stroke('rgba(230,226,216,.35)', 3); line(-2000, GY, 3000, GY);
  stroke('rgba(230,226,216,.05)', 3); for (let i = 0; i < 30; i++) line(-1200 + i * 110, GY, -1600 + i * 150, GY + 700);
  // hanging lamp + warm cone
  const lx = o.lampX ?? 470; stroke('rgba(230,226,216,.6)', 3); line(lx, -600, lx, 250);
  ctx.beginPath(); ctx.moveTo(lx - 70, 330); ctx.quadraticCurveTo(lx, 220, lx + 70, 330); ctx.closePath(); fillOut('#3a3836', 3);
  ctx.save(); const cg = ctx.createLinearGradient(0, 330, 0, GY); cg.addColorStop(0, 'rgba(255,214,150,.20)'); cg.addColorStop(1, 'rgba(255,214,150,.04)'); ctx.fillStyle = cg;
  ctx.beginPath(); ctx.moveTo(lx - 60, 330); ctx.lineTo(lx + 60, 330); ctx.lineTo(lx + 380, GY + 40); ctx.lineTo(lx - 380, GY + 40); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#ffe9bf'; ctx.beginPath(); ctx.ellipse(lx, 330, 56, 9, 0, 0, 7); ctx.fill(); softGlow(lx, 340, 160, .35);
  ctx.save(); ctx.translate(lx, GY + 30); ctx.scale(1, .16); softGlow(0, 0, 420, .3); ctx.restore();
}

// ---------- space (drawn around 540,1300 in its own coords) ----------
function tesseract(cx, cy, R, t, a = 1) {
  const V = []; for (let i = 0; i < 16; i++) V.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1]);
  const A = t * .55, B = t * .35, C = t * .22;
  const P = V.map(([x, y, z, w]) => {
    [x, w] = [x * Math.cos(A) - w * Math.sin(A), x * Math.sin(A) + w * Math.cos(A)];
    [y, z] = [y * Math.cos(B) - z * Math.sin(B), y * Math.sin(B) + z * Math.cos(B)];
    [x, z] = [x * Math.cos(C) - z * Math.sin(C), x * Math.sin(C) + z * Math.cos(C)];
    const f = 1 / (2.6 - w); x *= f; y *= f; z *= f; const g = 1 / (3 - z); return [cx + x * g * R * 2.2, cy + y * g * R * 2.2, w];
  });
  ctx.save(); ctx.globalAlpha *= a; softGlow(cx, cy, R * 1.6, .28, '190,170,255');
  for (let i = 0; i < 16; i++) for (let j = i + 1; j < 16; j++) { const d = i ^ j; if (d & (d - 1)) continue; stroke(d === 8 ? 'rgba(240,200,130,.9)' : 'rgba(210,220,255,.85)', R * .022); line(P[i][0], P[i][1], P[j][0], P[j][1]); }
  for (const p of P) { ctx.fillStyle = '#fff3d6'; circle(p[0], p[1], R * .03); ctx.fill(); }
  ctx.restore();
}
function space(t, o = {}) {
  ctx.fillStyle = '#0a0c15'; ctx.fillRect(-3000, -2400, 7100, 7400);
  softGlow(300, 900, 900, .3, '110,70,150'); softGlow(820, 1700, 900, .26, '40,100,140'); softGlow(600, 1250, 600, .12, '200,150,220');
  const wp = 1 + t * .035;
  for (let i = 0; i < 340; i++) { const x = 540 + (-1400 + rnd(i) * 3900 - 540) * wp, y = 1300 + (-1500 + rnd(i + 91) * 5300 - 1300) * wp, tw = .45 + .55 * Math.abs(Math.sin(t * (.6 + rnd(i + 5)) + i)); ctx.globalAlpha = tw; ctx.fillStyle = i % 9 ? '#dfe4f2' : '#f3d9a8'; circle(x, y, 1.3 + rnd(i + 7) * 2.8); ctx.fill(); }
  ctx.globalAlpha = 1;
  // ringed planet + small moon
  const px = 860, py = 560 + Math.sin(t * .3) * 10;
  ctx.save(); ctx.translate(px, py); ctx.rotate(-.35); ctx.beginPath(); ctx.ellipse(0, 0, 190, 40, 0, Math.PI, 0); stroke('rgba(230,200,150,.8)', 8); ctx.stroke(); ctx.restore();
  { const g = ctx.createRadialGradient(px - 30, py - 30, 10, px, py, 100); g.addColorStop(0, '#e0a06a'); g.addColorStop(1, '#8a4a34'); circle(px, py, 95); fillOut(g, 3); }
  ctx.save(); ctx.translate(px, py); ctx.rotate(-.35); ctx.beginPath(); ctx.ellipse(0, 0, 190, 40, 0, 0, Math.PI); stroke('rgba(230,200,150,.9)', 8); ctx.stroke(); ctx.restore();
  { const g = ctx.createRadialGradient(190, 1790, 5, 200, 1800, 60); g.addColorStop(0, '#8fb4d8'); g.addColorStop(1, '#3a5a7a'); circle(200, 1800, 55); fillOut(g, 3); }
  tesseract(540, 1250, o.R ?? 230, t, 1);
}

// ---------- props ----------
function brain(x, y, w, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(w / 100, w / 100);
  ctx.beginPath(); ctx.moveTo(-96, 20); ctx.bezierCurveTo(-110, -40, -60, -78, -10, -70); ctx.bezierCurveTo(40, -86, 104, -50, 98, 6); ctx.bezierCurveTo(104, 40, 70, 62, 30, 56); ctx.bezierCurveTo(0, 70, -40, 66, -60, 54); ctx.bezierCurveTo(-96, 56, -104, 40, -96, 20); ctx.closePath();
  const g = ctx.createRadialGradient(10, -30, 10, 0, 0, 110); g.addColorStop(0, '#ec9ea4'); g.addColorStop(1, '#b85f6e'); fillOut(g, 3 * 100 / w * (o.lw ?? 1));
  stroke('rgba(140,60,80,.75)', 4); for (const [a, b, c, d] of [[-70, -30, -40, 0], [-50, -55, -20, -20], [-10, -60, 10, -10], [20, -60, 50, -25], [50, -40, 80, -5], [-60, 20, -20, 30], [0, 10, 40, 35], [-30, -10, 10, 0], [50, 10, 80, 25]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2 + 14, (b + d) / 2 - 10, c, d); ctx.stroke(); }
  stroke('rgba(255,220,220,.35)', 3); line(-40, -58, -10, -64);
  if (o.neurons) { for (let i = 0; i < 26; i++) { const nx = -80 + rnd(i + 50) * 160, ny = -55 + rnd(i + 80) * 95, f = Math.max(0, Math.sin(t * (2 + rnd(i) * 3) + i * 2)); ctx.fillStyle = `rgba(255,240,200,${.35 + .65 * f})`; circle(nx, ny, 2.2 + f * 2.5); ctx.fill(); softGlow(nx, ny, 14, .5 * f * o.neurons, '255,230,160'); if (i) { const px = -80 + rnd(i + 49) * 160, py = -55 + rnd(i + 79) * 95; stroke(`rgba(255,226,160,${.35 * f * o.neurons})`, 1.2); line(nx, ny, px, py); } } }
  ctx.restore();
}
function triangleGlow(x, y, s, p, a = 1) {
  if (p <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  softGlow(0, 0, 130, .4 * p, '255,214,140');
  const P = [[0, -70], [66, 46], [-66, 46]]; const L = 3; let left = p * L;
  ctx.shadowColor = 'rgba(255,214,140,.9)'; ctx.shadowBlur = 18; stroke('#ffe0a8', 7);
  ctx.beginPath(); ctx.moveTo(...P[0]); for (let i = 0; i < 3 && left > 0; i++) { const a2 = P[i], b = P[(i + 1) % 3], k = Math.min(1, left); ctx.lineTo(lerp(a2[0], b[0], k), lerp(a2[1], b[1], k)); left -= 1; } ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.moveTo(...P[0]); ctx.lineTo(...P[1]); ctx.lineTo(...P[2]); ctx.closePath(); ctx.fillStyle = 'rgba(255,224,168,.12)'; ctx.fill(); }
  ctx.restore();
}
const MAGNIFIER = () => { ctx.save(); ctx.rotate(-.5); rr(-9, -8, 18, 70, 8); fillOut('#5a3e2e', 3); ctx.translate(0, -50); circle(0, 0, 42); ctx.fillStyle = 'rgba(190,220,240,.25)'; ctx.fill(); stroke('#c9c5bb', 9); ctx.stroke(); stroke(OUT, 2); ctx.stroke(); stroke('rgba(255,255,255,.6)', 4); ctx.beginPath(); ctx.arc(0, 0, 28, 3.6, 4.4); ctx.stroke(); ctx.restore(); };

// ---------- the boy ----------
// facing right; y = floor; o: s, flip, sit, la/ra [upper, lower], eyes 'open'|'closed', look [dx,dy], brows, mouth,
// headIn(fn) draws inside the skull (clipped), skin alpha, skull (0..1 lid open), xray (x of scan line in head coords or null)
function head(t, o) {
  const r = 58, skinA = o.skinA ?? 1, featA = o.featA ?? 1;
  ctx.save(); ctx.rotate(o.tilt || 0);
  const lid = eout(clamp(o.skull || 0)) * 1.15 - Math.sin(clamp(o.skull || 0) * Math.PI) * .12;
  const skullPath = () => circle(0, 0, r);
  const drawSkull = part => {
    ctx.save();
    if (part) { ctx.beginPath(); part === 'lo' ? ctx.rect(-200, -16, 400, 300) : ctx.rect(-200, -300, 400, 284); ctx.clip(); }
    ctx.save(); ctx.globalAlpha *= skinA; skullPath(); const g = ctx.createRadialGradient(20, -22, 8, 0, 0, r); g.addColorStop(0, '#d7a98a'); g.addColorStop(1, SK2); ctx.fillStyle = g; ctx.fill(); ctx.restore();
    if (o.headIn) { ctx.save(); skullPath(); ctx.clip(); o.headIn(); ctx.restore(); }
    if (o.xray != null) { ctx.save(); skullPath(); ctx.clip(); ctx.beginPath(); ctx.rect(-200, -200, o.xray + 200, 400); ctx.clip(); ctx.fillStyle = 'rgba(40,110,150,.75)'; ctx.fillRect(-200, -200, 400, 400); circle(0, 0, r - 7); stroke('rgba(220,240,255,.8)', 5); ctx.stroke(); brain(-4, -4, 46, t, { lw: .8 }); ctx.restore(); }
    skullPath(); stroke(OUT, LW); ctx.stroke();
    // hair
    ctx.save(); ctx.globalAlpha *= featA; ctx.beginPath(); ctx.arc(0, 0, r + 3, Math.PI * .86, Math.PI * 1.83); ctx.quadraticCurveTo(44, -34, 20, -26); ctx.quadraticCurveTo(4, -34, -10, -20); ctx.quadraticCurveTo(-26, -6, -40, 14); ctx.closePath(); fillOut(HAIR, LW); stroke('rgba(230,226,216,.25)', 2); line(-20, -46, 8, -50); ctx.restore();
    ctx.restore();
  };
  if (!o.skull) drawSkull(null);
  else {
    drawSkull('lo');
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, -16, r - 4, 14, 0, 0, 7); fillOut('#6a3440', 2); ctx.beginPath(); ctx.rect(-200, -300, 400, 290); ctx.clip(); brain(0, -2 - 8 * eout(clamp(o.skull)), 54, t, { neurons: o.neurons || 0, lw: .7 }); ctx.restore(); ctx.beginPath(); ctx.ellipse(0, -16, r - 4, 14, 0, 0, Math.PI); stroke(OUT, 2.5); ctx.stroke();
    ctx.save(); ctx.translate(-r + 4, -16); ctx.rotate(-lid); ctx.translate(r - 4, 16); drawSkull('up'); ctx.beginPath(); ctx.ellipse(0, -16, r - 4, 10, 0, Math.PI, 0); fillOut('#d8c8b8', 2); ctx.restore();
  }
  // face
  ctx.save(); ctx.globalAlpha *= featA;
  ctx.beginPath(); ctx.ellipse(-12, 8, 11, 15, 0, 0, 7); fillOut(SK, 2.5); stroke(SK2, 2.5); ctx.beginPath(); ctx.arc(-12, 8, 6, -1, 1.6); ctx.stroke();
  ctx.fillStyle = 'rgba(230,120,110,.22)'; circle(32, 18, 10); ctx.fill();
  const [lx, ly] = o.look || [0, 0];
  if (o.eyes === 'closed') { stroke('#1d1a19', 3.5); ctx.beginPath(); ctx.arc(32, -4, 8, .25, Math.PI - .25); ctx.stroke(); }
  else { ctx.fillStyle = '#1d1a19'; ctx.beginPath(); ctx.ellipse(32 + lx, -2 + ly, 6.5, 9, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; circle(34 + lx, -6 + ly, 2.2); ctx.fill(); stroke('#1d1a19', 2.5); line(37 + lx, -9 + ly, 43 + lx, -13 + ly); }
  const br = o.brows || 0; stroke(HAIR, 4); ctx.beginPath(); ctx.moveTo(22, -17 - br * 6); ctx.quadraticCurveTo(32, -23 - br * 8, 42, -18 - br * 5); ctx.stroke();
  ctx.fillStyle = SK; circle(57, 9, 8); ctx.fill(); stroke(OUT, 2.5); ctx.beginPath(); ctx.arc(57, 9, 8, -1.2, 1.5); ctx.stroke();
  if (o.mouth > .05) { ctx.fillStyle = '#5a2a2a'; ctx.beginPath(); ctx.ellipse(38, 30, 6, 2 + 6 * o.mouth, 0, 0, 7); ctx.fill(); }
  else { stroke('#5a2a2a', 3); ctx.beginPath(); ctx.arc(36, 22, 9, .35, Math.PI - .9); ctx.stroke(); }
  ctx.restore(); ctx.restore();
}
function boy(t, x, y, o = {}) {
  const s = o.s || 1; ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(o.sit ? 60 : 0, 0, 120 * s, 16 * s, 0, 0, 7); ctx.fill();
  ctx.scale(s * (o.flip ? -1 : 1), s); ctx.globalAlpha *= (o.a ?? 1);
  const ph = o.walk; const sw = ph != null ? Math.sin(ph) * .4 : 0; const bob = ph != null ? -Math.abs(Math.cos(ph)) * 6 : 0;
  const sit = o.sit || 0, hipY = -215 + bob + sit * 50;
  const shoe = (fx, fy) => { rr(fx - 22, fy - 22, 60, 24, 11); fillOut('#2c2f38', 2.5); stroke('rgba(230,226,216,.7)', 2); line(fx - 16, fy, fx + 32, fy); };
  const leg = (dx, a) => { const k = sit ? [dx + 110, hipY + 6] : [dx + Math.sin(a) * 100, hipY + Math.cos(a) * 100]; const f = sit ? [dx + 112, -14] : [k[0] + Math.sin(a * .3) * 100, Math.min(-14, k[1] + 100)]; limb([[dx, hipY], k, f], 36, JEANS); shoe(f[0], f[1] + 10); };
  // back arm
  const arm = (a, item, front) => { const S = [front ? 14 : -4, hipY - 126]; const e = [S[0] + Math.sin(a[0]) * 80, S[1] + Math.cos(a[0]) * 80], h = [e[0] + Math.sin(a[1]) * 72, e[1] + Math.cos(a[1]) * 72]; limb([S, e, h], 30, front ? HOOD : HOOD2); circle(h[0], h[1], 15); fillOut(SK, 2.5); if (item) { ctx.save(); ctx.translate(h[0], h[1]); item(); ctx.restore(); } };
  arm(o.la || [-.1 - sw * .6, -.05 - sw * .6], o.itemL, false);
  leg(-6, -sw * .9); leg(8, sw * .9);
  // torso (hoodie)
  ctx.save(); ctx.translate(0, hipY); ctx.rotate(o.lean || 0);
  ctx.beginPath(); ctx.moveTo(-50, -140); ctx.quadraticCurveTo(-66, -70, -58, 12); ctx.quadraticCurveTo(0, 26, 60, 12); ctx.quadraticCurveTo(68, -70, 48, -140); ctx.quadraticCurveTo(0, -156, -50, -140); ctx.closePath();
  const tg = ctx.createLinearGradient(-50, 0, 50, 0); tg.addColorStop(0, HOOD2); tg.addColorStop(1, HOOD); ctx.fillStyle = tg; ctx.fill(); texture(.16); stroke(OUT, LW); ctx.stroke();
  stroke('rgba(230,226,216,.35)', 2); ctx.beginPath(); ctx.moveTo(-40, -34); ctx.quadraticCurveTo(8, -24, 50, -34); ctx.stroke(); line(22, -128, 24, -96); line(34, -128, 38, -98);
  rr(-6, -164, 30, 34, 8); fillOut(SK, 2.5);
  ctx.beginPath(); ctx.ellipse(-12, -144, 52, 22, -.1, 0, 7); fillOut(HOOD2, LW);
  ctx.translate(16, -206); head(t, o);
  ctx.restore();
  arm(o.ra || [.1 + sw * .6, .05 + sw * .6], o.itemR, true);
  ctx.restore();
}
// head position in world for a standing boy (no lean)
const headAt = (x, y, s) => [x + 16 * s, y - 421 * s];

// gloved hand holding a torch, pointing toward angle rot
function torchHand(x, y, rot, s, beam) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (beam > 0) { const g = ctx.createLinearGradient(0, 60, 0, 520); g.addColorStop(0, `rgba(255,240,200,${.55 * beam})`); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-28, 60); ctx.lineTo(28, 60); ctx.lineTo(150, 520); ctx.lineTo(-150, 520); ctx.closePath(); ctx.fill(); }
  limb([[0, -700], [0, -120]], 110, '#e8e6e0'); rr(-62, -150, 124, 34, 12); fillOut('#d0cec6', 3);
  rr(-22, -60, 44, 100, 10); fillOut('#3a3c44', 3); rr(-32, 30, 64, 34, 8); fillOut('#4a4c54', 3); ctx.fillStyle = '#fff3d0'; ctx.fillRect(-26, 58, 52, 6);
  ctx.beginPath(); ctx.ellipse(-4, -70, 56, 52, 0, 0, 7); fillOut('#a9cfe0', 3); texture(.12);
  for (let i = 0; i < 3; i++) { rr(14, -92 + i * 30, 46, 26, 13); fillOut('#a9cfe0', 3); }
  ctx.restore();
}

SEQ([
  // What if the fifth dimension isn't somewhere in outer space, but inside your own mind? Hear me out. Imagine a triangle in your head.
  [0, t => {
    const s = 1.1, bx = 470, [hx, hy] = headAt(bx, GY, s);
    const p1 = eio(prog(t, 2.45, 1.6)), p2 = eio(prog(t, 4.35, 1.1)), p3 = eio(prog(t, 6.0, 1.7));
    let z = loglerp(28, 1.6, p1), cx = hx, cy = hy;
    z = lerp(z, 1.3, p2); cx = lerp(cx, 540, p2); cy = lerp(cy, 1330, p2);
    z = lerp(z, 1.75, p3); cx = lerp(cx, 600, p3); cy = lerp(cy, 1180, p3);
    camK(cx, cy, z);
    room(t);
    const q = loglerp(1 / 28, 1 / 3.4, p1) / s, spaceA = 1 - prog(t, 4.3, .8);
    const scratch = prog(t, 4.75, .4) * (1 - prog(t, 5.8, .4)), sc = Math.sin(t * 16) * .12 * scratch;
    const closed = t > 6.15 && t < 7.9;
    boy(t, bx, GY, { s,
      skinA: 1 - spaceA, featA: prog(t, 2.9, .9),
      headIn: spaceA > 0 ? () => { ctx.save(); ctx.globalAlpha = spaceA; ctx.scale(q, q); ctx.translate(-540, -1250); space(t); ctx.restore(); } : null,
      eyes: closed ? 'closed' : 'open', brows: scratch * .8 + (closed ? .2 : 0), look: [lerp(0, 3, scratch), lerp(0, -4, scratch)],
      ra: [lerp(.15, 2.5, scratch) + sc, lerp(.1, 3.6, scratch) + sc], la: [-.12, -.05], tilt: -.08 * scratch + (closed ? -.06 : 0) });
    triangleGlow(hx + 165 * s, hy + 40, 1.0 * s, prog(t, 6.45, .95), 1 - prog(t, 8.0, .4));
    vignette(); grain();
  }],
  // Now tell me, where exactly is that triangle?
  [8.35, t => {
    const s = 1.1, w = prog(t, 8.5, 1.1), back = prog(t, 9.75, .5);
    const bx = lerp(300, 520, w) ;
    camK(lerp(420, 540, w), 1330, 1.3 + .1 * prog(t, 8.4, 2.4));
    room(t);
    const flip = t > 9.2 && t < 9.9, scan = Math.sin(t * 3) * .18;
    boy(t, bx, GY, { s, flip, walk: w > 0 && w < 1 ? t * 7 : null, brows: .6, look: [2, -2 + scan * 10],
      ra: [1.7 + scan, 2.3 + scan], itemR: MAGNIFIER, tilt: -.05 + scan * .3 });
    vignette(); grain();
  }],
  // It can't be inside your head.
  [10.8, t => {
    const s = 1.1, bx = 470, [hx, hy] = headAt(bx, GY, s);
    camK(hx + 10, hy + 60, 2.6 + .25 * prog(t, 10.8, 1.6));
    room(t);
    const sx = lerp(-75, 75, eio(prog(t, 10.95, .9)));
    boy(t, bx, GY, { s, xray: t > 10.95 ? sx : null, look: [-3, 0], brows: .3 });
    if (t > 10.95 && t < 11.95) { ctx.save(); ctx.translate(hx + sx * s, hy); stroke('rgba(150,220,255,.9)', 5); line(0, -100, 0, 100); softGlow(0, 0, 90, .35, '120,200,255'); ctx.restore(); }
    vignette(); grain();
  }],
  // Because if I opened up your skull and looked directly into your brain,
  [12.4, t => {
    const s = 1.1, bx = 470, [hx, hy] = headAt(bx, GY, s);
    const into = eio(prog(t, 14.3, 2.2));
    const bxW = hx, byW = hy - 40 * s;
    const zz = loglerp(2.3, 8, into); camK(lerp(hx + 40, bxW, into), lerp(hy + 40, byW + 180 / zz, into), zz);
    room(t);
    const lid = prog(t, 12.85, .8);
    boy(t, bx, GY, { s, skull: lid, neurons: prog(t, 14.6, 1), look: [1, -5], brows: .9 * lid, mouth: .35 * lid * (1 - into) });
    const hand = eout(prog(t, 13.95, .7));
    torchHand(lerp(hx + 420, hx + 150, hand), lerp(hy - 520, hy - 190, hand), .75, .55, prog(t, 14.2, .4));
    vignette(); grain();
  }],
]);
