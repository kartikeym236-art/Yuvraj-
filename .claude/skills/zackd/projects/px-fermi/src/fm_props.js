// Fermi paradox props: earth (day map + city lights + clouds + atmosphere), procedural planets, a radio telescope dish,
// a control-room monitor with a live (flat) signal trace, a colour-able overlay on the galaxy.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rnd, galaxy } from './px_kit.js';

const ctex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { t, c, x }; };

function atmosphere(r, col) {
  return new THREE.Mesh(new THREE.SphereGeometry(r * 1.04, 96, 48), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uCol: { value: new THREE.Color(col) }, uK: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 uCol; uniform float uK; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2); gl_FragColor = vec4(uCol, f * 0.6 * uK); }' }));
}

/** Earth: E.lights(k) sets the night-side city lights (0..1.6) */
export function earth(A) {
  const g = new THREE.Group();
  const day = A.tex.earthDay; day.colorSpace = THREE.SRGBColorSpace; day.anisotropy = 8;
  const li = A.tex.earthLights; li.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: day, roughness: 0.8, emissiveMap: li, emissive: '#ffcf8a', emissiveIntensity: 1.2 });
  // lights only on the night side
  mat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>',
    '#include <emissivemap_fragment>\n float nd = dot(normal, normalize((viewMatrix * vec4(-1.0, 0.25, 0.4, 0.0)).xyz)); totalEmissiveRadiance *= smoothstep(-0.05, 0.35, nd);'); };
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 64), mat); g.add(m);
  const cl = new THREE.Mesh(new THREE.SphereGeometry(1.012, 96, 48), new THREE.MeshStandardMaterial({ map: A.tex.clouds, alphaMap: A.tex.clouds, transparent: true, opacity: 0.8, depthWrite: false })); g.add(cl);
  g.add(atmosphere(1, '#5fb4ff'));
  return { group: g, mesh: m, clouds: cl, lights(k) { mat.emissiveIntensity = k; }, update(t) { m.rotation.y = t * 0.03; cl.rotation.y = t * 0.036; } };
}

/** procedural planet (bands / continents) with optional night cities in `city` colour; P.lights(k), P.cityWave(fn) */
export function planet({ seed = 1, r = 1, sea = '#1d4f8a', land = '#5f8a3a', ice = '#eef4ff', band = false, city = null, atm = '#8fc8ff', blobs = 70, blobR = 70 } = {}) {
  const W = 1024, H = 512;
  const { t } = ctex(W, H, (x) => { x.fillStyle = sea; x.fillRect(0, 0, W, H);
    if (band) { for (let i = 0; i < 40; i++) { x.fillStyle = `hsla(${25 + rnd(seed + i) * 20}, ${40 + rnd(i * 2) * 30}%, ${35 + rnd(i * 3 + seed) * 35}%, 0.6)`; const y = rnd(i * 7 + seed) * H; x.fillRect(0, y, W, 6 + rnd(i) * 40); } }
    else { for (let i = 0; i < blobs; i++) { x.fillStyle = land; x.globalAlpha = 0.85; x.beginPath(); const cx = rnd(seed * 3 + i) * W, cy = H * 0.2 + rnd(seed + i * 1.3) * H * 0.6;
      for (let k = 0; k < 12; k++) { const a = k / 12 * 7, rr = 20 + rnd(i * 13 + k) * blobR; k ? x.lineTo(cx + Math.cos(a) * rr * 1.6, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr * 1.6, cy + Math.sin(a) * rr); } x.fill(); }
      x.globalAlpha = 1; x.fillStyle = ice; x.fillRect(0, 0, W, 26); x.fillRect(0, H - 26, W, 26); } });
  const mat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 });
  const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 48), mat); g.add(m); if (atm) g.add(atmosphere(r, atm));
  const P = { group: g, mesh: m, lights() {} };
  if (city) { // little glowing city dots (instanced), switch-off-able one by one
    const N = 420, dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.008 * r, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(city).multiplyScalar(2.2), toneMapped: false }), N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(); const pos = [];
    for (let i = 0; i < N; i++) { const u = rnd(i * 1.1 + seed) * 2 - 1, th = rnd(i * 2.3 + seed) * Math.PI * 2, sq = Math.sqrt(1 - u * u) * r * 1.002;
      const cl = Math.floor(i / 12), jit = 0.06; const u2 = Math.max(-0.95, Math.min(0.95, (rnd(cl * 5.1 + seed) * 2 - 1) * 0.8 + (rnd(i) - 0.5) * jit)), th2 = rnd(cl * 3.7 + seed) * 7 + (rnd(i + 9) - 0.5) * jit * 2.4;
      const sq2 = Math.sqrt(1 - u2 * u2) * r * 1.002; pos.push(new THREE.Vector3(sq2 * Math.cos(th2), u2 * r * 1.002, sq2 * Math.sin(th2))); }
    m.add(dots);
    P.cityWave = (fn) => { for (let i = 0; i < N; i++) { const k = fn(i, pos[i]); dots.setMatrixAt(i, m4.compose(pos[i], q, s.setScalar(Math.max(0.0001, k)))); } dots.instanceMatrix.needsUpdate = true; };
    P.cityWave(() => 1);
  }
  return P;
}

/** radio telescope: parabolic dish on a yoke. D.aim(elev) tilts the dish (radians above horizon) */
export function dish({ R = 5 } = {}) {
  const g = new THREE.Group(), white = new THREE.MeshStandardMaterial({ color: '#e9ecef', roughness: 0.45, metalness: 0.2, side: THREE.DoubleSide }), steel = new THREE.MeshStandardMaterial({ color: '#b8bec6', roughness: 0.5, metalness: 0.6 });
  const f = R * 0.45, pts = []; for (let i = 0; i <= 32; i++) { const r = (i / 32) * R; pts.push(new THREE.Vector2(r, (r * r) / (4 * f))); }
  const head = new THREE.Group(); const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), white); head.add(bowl);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.06, 8, 96), steel); rim.rotation.x = Math.PI / 2; rim.position.y = (R * R) / (4 * f); head.add(rim);
  const rx = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.9, 20), steel); rx.position.y = f; head.add(rx);
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, p0 = new THREE.Vector3(Math.cos(a) * R * 0.85, (R * 0.85) ** 2 / (4 * f), Math.sin(a) * R * 0.85), p1 = new THREE.Vector3(0, f - 0.4, 0);
    const len = p0.distanceTo(p1), st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, len, 8), steel); st.position.copy(p0).lerp(p1, 0.5); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize()); head.add(st); }
  const back = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.2, 1.2, 16), steel); back.position.y = -0.4; head.add(back);
  const pivot = new THREE.Group(); pivot.position.y = 6.2; pivot.add(head); g.add(pivot);
  const yoke = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, 2.2), steel); yoke.position.y = 5.0; g.add(yoke);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 4.6, 24), white); ped.position.y = 2.3; g.add(ped);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 0.4, 32), new THREE.MeshStandardMaterial({ color: '#7a7d80', roughness: 0.9 })); base.position.y = 0.2; g.add(base);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group: g, aim(elev) { pivot.rotation.x = -(Math.PI / 2 - elev); } };
}

/** control-room desk with a monitor showing a live radio trace; S.draw(t, {signal, text}) */
export function console_() {
  const g = new THREE.Group();
  const desk = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.06, 0.8, 2, 0.02), new THREE.MeshStandardMaterial({ color: '#3a3f46', roughness: 0.5 })); desk.position.y = 0.76; g.add(desk);
  for (const x of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.76, 0.7), new THREE.MeshStandardMaterial({ color: '#2a2d32' })); leg.position.set(x, 0.38, 0); g.add(leg); }
  const { t, c, x } = ctex(1024, 576, () => {});
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5625), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
  const bez = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.62, 0.04, 2, 0.01), new THREE.MeshStandardMaterial({ color: '#111', roughness: 0.4 }));
  const mon = new THREE.Group(); bez.position.z = -0.025; mon.add(bez, scr); mon.position.set(0, 1.18, -0.2); mon.rotation.x = -0.05; g.add(mon);
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.06), new THREE.MeshStandardMaterial({ color: '#222' })); stand.position.set(0, 0.93, -0.22); g.add(stand);
  const mon2 = mon.clone(); mon2.position.set(-1.0, 1.15, -0.05); mon2.rotation.y = 0.5; g.add(mon2);
  const { t: t2 } = ctex(1024, 576, (xx, W, H) => { xx.fillStyle = '#04101a'; xx.fillRect(0, 0, W, H); xx.strokeStyle = '#1f6f8f'; xx.lineWidth = 2; for (let i = 0; i < 12; i++) { xx.beginPath(); xx.arc(W / 2, H / 2, 20 + i * 24, 0, 7); xx.stroke(); }
    xx.fillStyle = '#5fe3ff'; xx.font = '700 40px Inter'; xx.fillText('SKY SURVEY 2,481,903', 30, 60); });
  mon2.children[1].material = new THREE.MeshBasicMaterial({ map: t2, toneMapped: false });
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group: g, screen: scr,
    draw(tt, { signal = 0, text = 'NO SIGNAL', red = 0 } = {}) { const W = 1024, H = 576; x.fillStyle = '#03080c'; x.fillRect(0, 0, W, H);
      x.strokeStyle = '#0f2a33'; x.lineWidth = 2; for (let i = 0; i < W; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 64) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
      x.strokeStyle = '#38ff9a'; x.lineWidth = 4; x.beginPath(); for (let i = 0; i <= W; i += 4) { const n = Math.sin(i * 0.31 + tt * 40) * Math.sin(i * 0.071 - tt * 13) * 6 + (rnd(i + Math.floor(tt * 30) * 7) - 0.5) * 7;
        const y = H * 0.55 + n + signal * Math.exp(-((i - W / 2) ** 2) / 900) * -200; i ? x.lineTo(i, y) : x.moveTo(i, y); } x.stroke();
      x.fillStyle = '#5fe3ff'; x.font = '700 34px Inter'; x.fillText('1420 MHz  ·  HYDROGEN LINE', 28, 50);
      x.fillStyle = red ? '#ff4b4b' : '#5fe3ff'; x.font = '900 72px Inter'; x.textAlign = 'center'; if (text) x.fillText(text, W / 2, H * 0.28); x.textAlign = 'left'; t.needsUpdate = true; } };
}

/** an overlay copy of the galaxy's stars whose colours can be set per point: O.paint(fn(i, p) -> [r,g,b] | null) */
export function galaxyOverlay(n = 9000, R = 12, size = 4.5) {
  const G = galaxy(n, R); const pts = G.points; pts.material.size = size; pts.material.opacity = 1;
  const pos = pts.geometry.attributes.position.array, col = pts.geometry.attributes.color.array;
  return { points: pts, n,
    paint(fn) { for (let i = 0; i < n; i++) { const c = fn(i, pos[i * 3], pos[i * 3 + 2]); col[i * 3] = c ? c[0] : 0; col[i * 3 + 1] = c ? c[1] : 0; col[i * 3 + 2] = c ? c[2] : 0; } pts.geometry.attributes.color.needsUpdate = true; } };
}
