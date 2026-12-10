// Ship of Theseus props: a procedural plank-built sailing ship (every hull plank is its own instance, so planks can rot,
// pop out, be replaced, or appear one by one), a loose plank, a plank pile, a sandy shore.
//   const S = ship();  S.group  S.N (plank count)  S.set(i, {age, rot, out, vis})  S.apply()  S.update(t)  S.plankMatrix(i)
import * as THREE from 'three';
import { woodTex, rnd, signText } from './px_kit.js';

const L = 4.6;                                                     // half length (bow at +x)
const beam = (x) => 1.3 * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(x) / L), 2.2)), 0.5);
const sheer = (x) => 1.7 + 0.35 * (x / 4.5) ** 2;
const P = (x, th, side) => new THREE.Vector3(x, sheer(x) * (1 - Math.cos(th)), side * beam(x) * Math.sin(th));
const OLD = new THREE.Color('#5b4b3b'), NEW = new THREE.Color('#c98f55'), ROT = new THREE.Color('#1c2410');

export function ship({ rows = 10, segs = 22 } = {}) {
  const g = new THREE.Group(), hull = new THREE.Group(); g.add(hull);
  const tex = woodTex(3);
  const plankMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, metalness: 0 });
  const planks = [];
  const th0 = 0.1, th1 = Math.PI / 2, x0 = -L + 0.05, x1 = L - 0.05;
  for (const side of [1, -1]) for (let r = 0; r < rows; r++) for (let j = 0; j < segs; j++) {
    const a = th0 + (th1 - th0) * (r / rows), b = th0 + (th1 - th0) * ((r + 1) / rows);
    const stag = (r % 2) * 0.5 / segs;                             // staggered butt joints like a real hull
    const xa = x0 + (x1 - x0) * Math.max(0, j / segs - stag), xb = x0 + (x1 - x0) * Math.min(1, (j + 1) / segs - stag + (j === segs - 1 ? stag : 0));
    if (xb - xa < 0.05) continue;
    const xm = (xa + xb) / 2, tm = (a + b) / 2;
    const c = P(xa, a, side).add(P(xb, a, side)).add(P(xa, b, side)).add(P(xb, b, side)).multiplyScalar(0.25);
    const u = P(xb, tm, side).sub(P(xa, tm, side)), v = P(xm, b, side).sub(P(xm, a, side));
    const len = u.length(), wid = v.length(); if (wid < 0.02) continue;
    u.normalize(); const n = new THREE.Vector3().crossVectors(u, v).normalize(); if (n.dot(c.clone().sub(new THREE.Vector3(c.x, sheer(c.x), 0))) < 0) n.negate();
    const vv = new THREE.Vector3().crossVectors(n, u).normalize();
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, vv, n));
    planks.push({ c, q, s: new THREE.Vector3(len * 1.03, wid * 1.12, 0.06), n, side, r, j, age: 0, rot: 0, out: 0, vis: 1, tone: rnd(planks.length + 1) });
  }
  const N = planks.length;
  // ribs (frames): visible while the hull is being planked
  const ribMat = new THREE.MeshStandardMaterial({ color: '#4a3826', roughness: 0.85 });
  for (let x = -L + 0.6; x < L - 0.4; x += 0.75) for (const side of [1, -1]) { const pts = []; for (let k = 0; k <= 10; k++) pts.push(P(x, 0.05 + (Math.PI / 2 - 0.05) * k / 10, side).multiplyScalar(0.985));
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.045, 5), ribMat); m.castShadow = true; hull.add(m); }
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), plankMat, N); mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); hull.add(mesh);
  // inner hull skin (dark) so gaps / missing planks read as holes into a dark interior, not see-through
  const inner = new THREE.Mesh(hullSkin(0.995), new THREE.MeshStandardMaterial({ map: woodTex(13), color: '#6a5038', roughness: 0.85, side: THREE.DoubleSide })); hull.add(inner);
  // keel
  const keelPts = []; for (let k = 0; k <= 24; k++) { const x = -L + (2 * L) * k / 24; keelPts.push(new THREE.Vector3(x, 0.02, 0)); }
  const keel = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(keelPts), 32, 0.07, 6), new THREE.MeshStandardMaterial({ color: '#3a2c20', roughness: 0.8 })); hull.add(keel);
  // stem + stern posts
  const postMat = new THREE.MeshStandardMaterial({ color: '#4a3826', roughness: 0.8 });
  for (const s of [1, -1]) { const pts = []; for (let k = 0; k <= 10; k++) { const y = (sheer(L) + 0.35) * k / 10; pts.push(new THREE.Vector3(s * (L - 0.05 + 0.25 * (k / 10) ** 2), y, 0)); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.09, 6), postMat); m.castShadow = true; hull.add(m); }
  // gunwale rails
  const railMat = new THREE.MeshStandardMaterial({ color: '#3b2a1c', roughness: 0.6 });
  for (const side of [1, -1]) { const pts = []; for (let k = 0; k <= 30; k++) { const x = x0 + (x1 - x0) * k / 30; pts.push(P(x, Math.PI / 2, side).add(new THREE.Vector3(0, 0.04, 0))); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.06, 6), railMat); m.castShadow = true; hull.add(m); }
  // deck
  const deckY = 1.45; const sh = new THREE.Shape(); const xs = []; for (let k = 0; k <= 40; k++) xs.push(-L + 0.25 + (2 * L - 0.5) * k / 40);
  const bd = (x) => beam(x) * Math.sin(Math.acos(Math.max(-1, Math.min(1, 1 - deckY / sheer(x))))) * 0.98;
  xs.forEach((x, k) => (k ? sh.lineTo(x, bd(x)) : sh.moveTo(x, bd(x)))); [...xs].reverse().forEach((x) => sh.lineTo(x, -bd(x)));
  const dtex = woodTex(9); dtex.wrapS = dtex.wrapT = THREE.RepeatWrapping; dtex.repeat.set(0.5, 3); dtex.rotation = Math.PI / 2;
  const deck = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ map: dtex, color: '#a07a55', roughness: 0.8 }));
  deck.rotation.x = -Math.PI / 2; deck.position.y = deckY; deck.receiveShadow = true; deck.castShadow = true; g.add(deck);
  // mast, yard, sail
  const mastMat = new THREE.MeshStandardMaterial({ color: '#6b4c30', roughness: 0.7 });
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 6.4, 12), mastMat); mast.position.set(0.4, deckY + 3.2, 0); mast.castShadow = true; g.add(mast);
  const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 10), mastMat); yard.rotation.x = Math.PI / 2; yard.position.set(0.55, deckY + 5.8, 0); yard.castShadow = true; g.add(yard);
  const sailGeo = new THREE.PlaneGeometry(3.3, 3.9, 16, 16); sailGeo.rotateY(Math.PI / 2); const sailBase = sailGeo.attributes.position.array.slice();
  const sail = new THREE.Mesh(sailGeo, new THREE.MeshStandardMaterial({ color: '#efe6d2', roughness: 0.9, side: THREE.DoubleSide })); sail.position.set(0.6, deckY + 3.85, 0); sail.castShadow = true; g.add(sail);
  // rigging lines (stays)
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#3a3026', roughness: 0.9 });
  const rope = (a, b) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, d.length(), 4), ropeMat); m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(m); };
  const top = new THREE.Vector3(0.4, deckY + 6.3, 0);
  rope(top, new THREE.Vector3(L + 1.9, sheer(L) + 0.85, 0)); rope(top, new THREE.Vector3(-L + 0.3, sheer(L) + 0.3, 0));
  for (const s of [1, -1]) for (const x of [-0.4, 1.0]) rope(top, P(x, Math.PI / 2, s).add(new THREE.Vector3(0, 0.05, 0)));
  // bowsprit
  const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.4, 8), mastMat); bs.position.set(L + 0.9, sheer(L) + 0.45, 0); bs.rotation.z = -Math.PI / 2 + 0.35; bs.castShadow = true; g.add(bs);
  // stern cabin
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 1.35), new THREE.MeshStandardMaterial({ map: woodTex(5), color: '#8a6a4a', roughness: 0.8 })); cab.position.set(-3.0, deckY + 0.42, 0); cab.castShadow = true; g.add(cab);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.07, 1.5), railMat); roof.position.set(-3.0, deckY + 0.88, 0); roof.castShadow = true; g.add(roof);
  for (const s of [1, -1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.25), new THREE.MeshStandardMaterial({ color: '#ffd28a', emissive: '#ffb050', emissiveIntensity: 0.6 })); w.position.set(-3.0, deckY + 0.5, s * 0.68); w.rotation.y = s > 0 ? 0 : Math.PI; g.add(w); }
  // name on the hull, near the bow (both sides)
  const names = [1, -1].map((side) => { const x = 2.9, th = 1.25, p = P(x, th, side); const n = P(x, th + 0.01, side).sub(P(x, th - 0.01, side)); const u = P(x + 0.01, th, side).sub(P(x - 0.01, th, side)).normalize();
    const nn = new THREE.Vector3().crossVectors(u, n).normalize(); if (nn.z * side < 0) nn.negate();
    const m = signText('THESEUS', { w: 1.5, h: 0.3, color: '#f3e3b8', font: '800', px: 170 }); m.material.depthWrite = false; m.material.transparent = true;
    const vv = new THREE.Vector3().crossVectors(nn, side > 0 ? u : u.clone().negate()).normalize();
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side > 0 ? u : u.clone().negate(), vv, nn)); m.position.copy(p).addScaledVector(nn, 0.045); g.add(m); return m; });

  const extras = g.children.filter((o) => o !== hull); extras.push(inner); hull.children.forEach((o) => { if (o.geometry?.type === 'TubeGeometry' && o.material === railMat) extras.push(o); });
  const m4 = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), col = new THREE.Color(), qt = new THREE.Quaternion(), ax = new THREE.Vector3();
  const S = {
    group: g, N, planks, mesh, sail, names, deckY,
    set(i, o) { Object.assign(planks[i], o); return S; },
    /** show the finished-ship parts (deck, mast, sail, cabin, rails, name) - false while it is still being built */
    finished(on = true) { extras.forEach((o) => (o.visible = on)); return S; },
    all(o) { planks.forEach((p) => Object.assign(p, o)); return S; },
    /** matrix of plank i in ship-local space with an outward offset */
    plankMatrix(i, out = 0, target = new THREE.Matrix4()) { const p = planks[i]; return target.compose(v.copy(p.c).addScaledVector(p.n, out), p.q, p.s); },
    plankWorld(i) { g.updateMatrixWorld(true); return planks[i].c.clone().applyMatrix4(g.matrixWorld); },
    apply() {
      planks.forEach((p, i) => {
        const o = p.out; v.copy(p.c).addScaledVector(p.n, o * 0.9); v.y -= o * o * 1.6;
        ax.set(p.n.y, -p.n.x, 0.3).normalize(); qt.setFromAxisAngle(ax, o * 0.9); q.copy(qt).multiply(p.q);
        s.copy(p.s).multiplyScalar(p.vis <= 0 ? 0.0001 : 1); if (p.vis > 0 && p.vis < 1) s.multiplyScalar(p.vis);
        mesh.setMatrixAt(i, m4.compose(v, q, s));
        col.copy(OLD).lerp(NEW, p.age).multiplyScalar(0.85 + p.tone * 0.3); if (p.rot) col.lerp(ROT, p.rot * 0.85);
        mesh.setColorAt(i, col);
      });
      // the skin under the planks takes the hull's average wood colour, so seams at the curved bow read as wood, not holes
      const av = new THREE.Color(0, 0, 0); planks.forEach((p) => av.add(col.copy(OLD).lerp(NEW, p.age))); inner.material.color.copy(av.multiplyScalar(1 / N));
      mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; return S;
    },
    update(t, wind = 1) {                                          // sail billow
      const P2 = sailGeo.attributes.position;
      for (let k = 0; k < P2.count; k++) { const z = sailBase[k * 3 + 2], y = sailBase[k * 3 + 1];
        const u = (z / 3.3) + 0.5, w = 1 - ((y / 3.9) + 0.5);
        const b = Math.sin(Math.PI * u) * Math.sin(Math.PI * (0.15 + w * 0.8)) * (0.55 + 0.05 * Math.sin(t * 2.2 + u * 3)) * wind;
        P2.setX(k, sailBase[k * 3] + b); }
      P2.needsUpdate = true; sailGeo.computeVertexNormals(); return S; },
  };
  S.apply(); S.update(0); return S;
}

function hullSkin(f = 0.97) {
  const nx = 40, nt = 12, pos = [], idx = [];
  for (const side of [1, -1]) { const base = pos.length / 3;
    for (let i = 0; i <= nx; i++) for (let k = 0; k <= nt; k++) { const x = (-L + 0.06) + (2 * L - 0.12) * i / nx, th = 0.02 + (Math.PI / 2 - 0.02) * k / nt; const p = P(x, th, side);
      pos.push(p.x, p.y + (1 - f) * 0.5, p.z * f); }
    for (let i = 0; i < nx; i++) for (let k = 0; k < nt; k++) { const a = base + i * (nt + 1) + k, b = a + nt + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); return geo;
}

/** one free plank (for the hero rot / fall / fly moments) */
export function loosePlank(color = '#5b4b3b') {
  const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ map: woodTex(7), color, roughness: 0.75 })); m.castShadow = true; return m;
}

/** a heap of old planks on the ground: P.group, P.take(k) shrinks the heap as planks are used (0 full .. 1 gone) */
export function plankPile(n = 70) {
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1.1, 0.06, 0.2), new THREE.MeshStandardMaterial({ map: woodTex(11), roughness: 0.8 }), n); m.castShadow = true; m.receiveShadow = true;
  const items = Array.from({ length: n }, (_, i) => { const layer = Math.floor(i / 12), a = rnd(i) * Math.PI;
    return { p: new THREE.Vector3((rnd(i + 1) - 0.5) * (1.6 - layer * 0.25), 0.04 + layer * 0.065, (rnd(i + 2) - 0.5) * (1.4 - layer * 0.22)), q: new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd(i + 3) - 0.5) * 0.15, a, (rnd(i + 4) - 0.5) * 0.12)), layer }; });
  const c = new THREE.Color(); items.forEach((it, i) => m.setColorAt(i, c.copy(OLD).multiplyScalar(0.8 + rnd(i + 9) * 0.35)));
  const m4 = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1), z = new THREE.Vector3(1e-4, 1e-4, 1e-4);
  const P = { group: m, take(k) { const gone = Math.floor(k * n); items.forEach((it, i) => m.setMatrixAt(i, m4.compose(it.p, it.q, n - 1 - i < gone ? z : one))); m.instanceMatrix.needsUpdate = true; } };
  P.take(0); return P;
}

/** sand beach: flat at y = 0.3 for z < 0, sloping under the water towards +z */
export function shore({ color = '#d8c09a' } = {}) {
  const geo = new THREE.PlaneGeometry(400, 220, 200, 110); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 100; p.setZ(i, z); const n = Math.sin(x * 0.21) * 0.05 + Math.sin(x * 0.07 + z * 0.13) * 0.12;
    p.setY(i, 0.3 + n - Math.max(0, z + 2) * 0.12); }
  geo.computeVertexNormals();
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#bbb'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6000; i++) { x.fillStyle = `rgba(${rnd(i) > 0.5 ? 255 : 90},${rnd(i) > 0.5 ? 250 : 80},${rnd(i) > 0.5 ? 240 : 70},0.12)`; x.fillRect(rnd(i + 1) * 256, rnd(i + 2) * 256, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(120, 70); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, map: t, roughness: 0.95 })); m.receiveShadow = true; return m;
}

/** wooden cradle (two trestles) that holds a ship on the beach */
export function cradle() {
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: '#4c3a28', roughness: 0.85 });
  for (const x of [-2.2, 0, 2.2]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.5, 2.4), mat); b.position.set(x, 0.25, 0); b.castShadow = true; g.add(b);
    for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.3, 0.15), mat); p.position.set(x, 0.75, s * 1.0); p.rotation.x = s * 0.25; p.castShadow = true; g.add(p); } }
  return g;
}
