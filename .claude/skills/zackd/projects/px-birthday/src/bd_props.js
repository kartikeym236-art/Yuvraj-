// Birthday paradox props: pawns (simple people tokens), pair lines, a 365-day calendar wall, a gauge card, a growth graph,
// party dressing (balloons, cake).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { glowSprite } from './core/materials.js';
import { rnd } from './px_kit.js';

const PAL = ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6', '#e67e22', '#1abc9c', '#ff6fa8', '#34495e', '#95a5a6'];

/** n pawns (capsule body + head). P.set(i, pos, scale, color?) then P.commit(); P.pos[i] world feet position */
export function pawns(n = 70) {
  const g = new THREE.Group();
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.11, 0.26, 6, 16), new THREE.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.6 }), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 24, 16), new THREE.MeshPhysicalMaterial({ color: '#f1c9a5', roughness: 0.5 }), n);
  body.castShadow = head.castShadow = true; g.add(body, head);
  const base = Array.from({ length: n }, (_, i) => new THREE.Color(PAL[i % PAL.length]));
  base.forEach((c, i) => { body.setColorAt(i, c); head.setColorAt(i, new THREE.Color('#f1c9a5').multiplyScalar(0.7 + rnd(i) * 0.35)); });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), pos = Array.from({ length: n }, () => new THREE.Vector3());
  const P = { group: g, n, pos,
    set(i, p, sc = 1, color = null) { pos[i].copy(p); const k = Math.max(0.0001, sc);
      body.setMatrixAt(i, m4.compose(v.set(p.x, p.y + 0.24 * k, p.z), q, s.setScalar(k))); head.setMatrixAt(i, m4.compose(v.set(p.x, p.y + 0.56 * k, p.z), q, s.setScalar(k)));
      body.setColorAt(i, color ? new THREE.Color(color) : base[i]); },
    commit() { body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true; body.instanceColor.needsUpdate = true; head.instanceColor.needsUpdate = true; },
    hideAll() { for (let i = 0; i < n; i++) P.set(i, v.set(0, -10, 0), 0.0001); P.commit(); } };
  P.hideAll(); return P;
}
export const circle = (i, n, r, y = 0) => { const a = (i / n) * Math.PI * 2 + Math.PI / 2; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); };

/** up to `max` straight links between pawn chest points. L.set(j, a, b, k, color) / L.clear() / L.commit() */
export function links(max = 260, { r = 0.007 } = {}) {
  const m = new THREE.InstancedMesh(new THREE.CylinderGeometry(r, r, 1, 5), new THREE.MeshBasicMaterial({ toneMapped: false }), max);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  const L = { mesh: m, max,
    set(j, a, b, k = 1, color = '#ffffff') { const d = b.clone().sub(a), len = d.length() * Math.max(0, Math.min(1, k)); if (len < 1e-4) { m.setMatrixAt(j, m4.makeScale(0, 0, 0)); return; }
      q.setFromUnitVectors(up, d.clone().normalize()); v.copy(a).addScaledVector(d.normalize(), len / 2); m.setMatrixAt(j, m4.compose(v, q, s.set(1, len, 1))); m.setColorAt(j, c.set(color)); },
    clear() { for (let j = 0; j < max; j++) m.setMatrixAt(j, m4.makeScale(0, 0, 0)); },
    commit() { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } };
  L.set(0, new THREE.Vector3(), new THREE.Vector3(0, 1, 0), 0); L.clear(); L.commit(); return L;
}

/** 365 day tiles on a wall (x right, y up), 19 x 20 grid. C.update(appear 0..1, highlight count, hk 0..1) */
export function calendar({ cols = 19, size = 0.16, gap = 0.03 } = {}) {
  const n = 365, rows = Math.ceil(n / cols), m = new THREE.InstancedMesh(new RoundedBoxGeometry(size, size, 0.03, 2, 0.015), new THREE.MeshStandardMaterial({ roughness: 0.5 }), n);
  m.castShadow = true; const W = cols * (size + gap), H = rows * (size + gap);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  const MONTH = ['#5dade2', '#48c9b0', '#58d68d', '#f4d03f', '#f5b041', '#eb984e', '#ec7063', '#af7ac5', '#5d6d7e', '#85c1e9', '#76d7c4', '#f7dc6f'];
  const mon = (d) => Math.min(11, Math.floor(d / 30.42));
  return { mesh: m, W, H, update(ap = 1, hl = 0, hk = 0) {
    for (let i = 0; i < n; i++) { const col = i % cols, row = Math.floor(i / cols); const k = Math.max(0, Math.min(1, ap * 1.6 - (i / n) * 0.6) * 1);
      const fl = (1 - k) * Math.PI * 0.5; e.set(fl, 0, 0); q.setFromEuler(e);
      v.set(-W / 2 + (col + 0.5) * (size + gap), H / 2 - (row + 0.5) * (size + gap), 0); m.setMatrixAt(i, m4.compose(v, q, s.setScalar(k > 0 ? 1 : 0.0001)));
      c.set(MONTH[mon(i)]); if (i < hl) c.lerp(new THREE.Color('#ffd23f'), hk).multiplyScalar(1 + 0.4 * hk); else if (hk > 0) c.multiplyScalar(1 - 0.55 * hk); m.setColorAt(i, c); }
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } };
}

/** gauge card (camera HUD): ring + percent text. G.mesh, G.set(fraction, label) */
export function gauge({ size = 0.55, color = '#ff5a5f' } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); m.renderOrder = 60;
  let last = '';
  return { mesh: m, set(f, label = '') { const key = f.toFixed(4) + label; if (key === last) return; last = key; x.clearRect(0, 0, 512, 512);
    x.fillStyle = 'rgba(10,14,22,0.72)'; x.beginPath(); x.arc(256, 256, 250, 0, 7); x.fill();
    x.lineWidth = 34; x.strokeStyle = 'rgba(255,255,255,0.15)'; x.beginPath(); x.arc(256, 256, 196, 0, 7); x.stroke();
    x.strokeStyle = color; x.lineCap = 'round'; x.beginPath(); x.arc(256, 256, 196, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.001, f)); x.stroke();
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 118px Inter, sans-serif'; x.fillText(label || `${(f * 100).toFixed(1)}%`, 256, 246);
    x.font = '800 40px Inter, sans-serif'; x.fillStyle = 'rgba(255,255,255,0.75)'; x.fillText('SHARED BIRTHDAY', 256, 340); t.needsUpdate = true; } };
}

/** growth chart: people (straight line) vs pairs (curve). G.update(k). Axes 0..70 people, curve n(n-1)/2 scaled */
export function chart({ w = 2.4, h = 2.6 } = {}) {
  const g = new THREE.Group(), ax = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
  const a1 = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, 0.02), ax); a1.position.set(w / 2, 0, 0); const a2 = new THREE.Mesh(new THREE.BoxGeometry(0.02, h, 0.02), ax); a2.position.set(0, h / 2, 0); g.add(a1, a2);
  const N = 40, mk = (fn, col) => { const pts = []; for (let i = 0; i <= N; i++) { const u = i / N; pts.push(new THREE.Vector3(u * w, fn(u) * h, 0)); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.025, 8), new THREE.MeshBasicMaterial({ color: col, toneMapped: false })); g.add(m); return m; };
  const lin = mk((u) => u * 0.32, '#5fd8ff'), cur = mk((u) => Math.min(1, u * u * 0.98), '#ffd23f');
  const nl = lin.geometry.index.count, nc = cur.geometry.index.count;
  const tipL = glowSprite('#5fd8ff', 0.25), tipC = glowSprite('#ffd23f', 0.3); g.add(tipL, tipC);
  return { group: g, update(k1, k2) { lin.geometry.setDrawRange(0, Math.floor(nl * k1 / 6) * 6); cur.geometry.setDrawRange(0, Math.floor(nc * k2 / 6) * 6);
    tipL.position.set(k1 * w, k1 * 0.32 * h, 0); tipC.position.set(k2 * w, Math.min(1, k2 * k2 * 0.98) * h, 0); tipL.material.opacity = k1 > 0 ? 1 : 0; tipC.material.opacity = k2 > 0 ? 1 : 0; } };
}

/** party dressing: balloons (with strings) + a table with a cake. returns { group, cake, flames[] } */
export function party() {
  const g = new THREE.Group();
  const cols = ['#ff4d6d', '#ffd23f', '#3ec1d3', '#9b5de5', '#f15bb5', '#00bbf9'];
  for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), new THREE.MeshPhysicalMaterial({ color: cols[i % cols.length], roughness: 0.18, clearcoat: 1 }));
    b.scale.y = 1.18; const x = -2.8 + rnd(i) * 5.6, z = -2.3 + rnd(i + 1) * 0.6 + (i % 3 === 0 ? 0 : 0), y = 2.15 + rnd(i + 2) * 0.45; b.position.set(x, y, i % 2 ? -2.3 : -2.0 - rnd(i + 3) * 0.3); b.castShadow = true; g.add(b);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 1.2, 4), new THREE.MeshBasicMaterial({ color: '#dddddd' })); s.position.set(b.position.x, y - 0.8, b.position.z); g.add(s); }
  // bunting
  for (let i = 0; i < 18; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 3), new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: 0.6 }));
    const x = -3 + i * (6 / 17); f.position.set(x, 2.55 - Math.sin((i / 17) * Math.PI) * 0.25, -2.45); f.rotation.z = Math.PI; f.scale.z = 0.15; g.add(f); }
  const table = new THREE.Group(); const tm = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.6 });
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.05, 40), tm); top.position.y = 0.76; top.castShadow = top.receiveShadow = true; table.add(top);
  const cloth = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.72, 40, 1, true), new THREE.MeshStandardMaterial({ color: '#f7d6e6', roughness: 0.8, side: THREE.DoubleSide })); cloth.position.y = 0.4; table.add(cloth);
  const cake = new THREE.Group(); const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 40), new THREE.MeshStandardMaterial({ color: '#f3e1c4', roughness: 0.6 })); c1.position.y = 0.07;
  const icing = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.03, 40), new THREE.MeshStandardMaterial({ color: '#ff8fb1', roughness: 0.4 })); icing.position.y = 0.15; cake.add(c1, icing);
  const flames = []; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; const cd = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.07, 8), new THREE.MeshStandardMaterial({ color: cols[k % 6] })); cd.position.set(Math.cos(a) * 0.13, 0.2, Math.sin(a) * 0.13); cake.add(cd);
    const fl = glowSprite('#ffb347', 0.07); fl.material.opacity = 1; fl.position.set(cd.position.x, 0.25, cd.position.z); cake.add(fl); flames.push(fl); }
  cake.position.y = 0.79; table.add(cake); table.position.set(0, 0, -1.4); g.add(table);
  return { group: g, cake, flames, table };
}
