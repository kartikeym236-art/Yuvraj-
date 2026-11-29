// Anatomical uterus (built in millimetres like BodyParts3D, then group.scale 0.001 -> metres).
// Pear-shaped body (fundus, body, isthmus, cervix), anteverted; fallopian tubes with fimbriae; ovaries with follicles;
// tortuous uterine arteries with arcuate branches; blood cells flowing; prostaglandin "messengers"; coronal cut-away
// showing the myometrium (muscle) and a thick endometrium (lining) that can shed.
//   const U = uterus(E); scene.add(U.group);  U.update(t, { squeeze, pinch, lining, cut, pg, pgCount, flow, pain, oxy })
import * as THREE from 'three';
import { organMat, glowSprite } from './core/materials.js';

const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// outer half-width (x) of the body in the coronal plane, y from cervix tip (-44) to fundus top (+34), mm
const RX = (y) => { if (y < -44 || y > 32) return 0;
  if (y < -22) return (11.5 + (y + 44) * 0.03) * Math.sqrt(Math.min(1, (y + 44) / 4));                                                 // cervix, rounded tip
  if (y < 10) { const t = (y + 22) / 32; return 12.2 + 14.3 * Math.pow(t, 1.15) * (1 + 0.12 * Math.sin(t * Math.PI)); }                // body tapering down to the isthmus
  const k = (y - 10) / 22; return 26.5 * Math.pow(Math.max(0, 1 - k * k), 0.62); };                                                   // broad, slightly flattened fundus
const RZ = (y) => RX(y) * (0.64 + 0.28 * Math.min(1, Math.max(0, (-14 - y) / 14)));   // round cervix -> flat body, gradually              // flatter front-to-back above the isthmus
// cavity (inverted triangle in the coronal plane) half-width, y from internal os (-18) to fundus (+20)
const CX = (y) => (y < -42 || y > 22 ? 0 : y < -18 ? 1.1 : 1.5 + ((y + 18) / 40) * 13 * Math.sin(Math.min(1, (22 - y) / 7) * Math.PI / 2));

export function uterus(E, { detail = 1 } = {}) {
  E.renderer.localClippingEnabled = true;
  const group = new THREE.Group(), body = new THREE.Group(); group.add(body);
  group.scale.setScalar(0.001);
  const cutPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);   // keeps z < 0 (back half) when cut is on
  // ---- outer body: lathe then elliptic in z ----
  const pts = []; for (let i = 120; i >= 0; i--) { const y = -44 + (i / 120) * 78; pts.push(new THREE.Vector2(Math.max(0.01, RX(y)), y)); }   // top -> bottom = outward normals
  const lg = new THREE.LatheGeometry(pts, 128); const P = lg.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x, z) || 1, rx = RX(y), rz = RZ(y);
    const nx = x / r, nz = z / r; P.setXYZ(i, nx * rx, y, nz * rz); }
  { const ix = lg.index.array; for (let i = 0; i < ix.length; i += 3) { const a = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = a; } }   // wind outward
  lg.computeVertexNormals();
  const myo = new THREE.MeshPhysicalMaterial({ color: '#C8666C', roughness: 0.34, clearcoat: 0.85, clearcoatRoughness: 0.2, sheen: 0.6, sheenColor: new THREE.Color('#ff9a90'), sheenRoughness: 0.45, emissive: '#000000' }); myo.clippingPlanes = []; myo.clipShadows = true;
  const outer = new THREE.Mesh(lg, myo); outer.castShadow = true; body.add(outer);
  // ---- coronal cut faces (z = 0): myometrium ring + endometrium lining + cavity ----
  const outline = (f, n = 80) => { const L = [], R = []; for (let i = 0; i <= n; i++) { const y = -44 + (i / n) * 78; const w = f(y); if (w > 0.05) { L.push(new THREE.Vector2(-w, y)); R.push(new THREE.Vector2(w, y)); } } return [...R, ...L.reverse()]; };
  const outerW = (y) => RX(y) - 0.15;
  const capM = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshPhysicalMaterial({ color: '#B8565F', roughness: 0.45, clearcoat: 0.5, sheen: 0.5, sheenColor: new THREE.Color('#ff9a90') })); capM.position.z = 0.2; body.add(capM);
  const capL = new THREE.Mesh(new THREE.BufferGeometry(), organMat('gut', { color: '#A3202E' })); capL.position.z = 0.4; body.add(capL);
  const capC = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ color: '#3a070c', roughness: 0.4 })); capC.position.z = 0.6; body.add(capC);
  let lastLining = -1;
  const rebuildCut = (lining) => { const q = Math.round(lining * 40); if (q === lastLining) return; lastLining = q; const th = 1 + lining * 7;   // lining thickness mm
    const linW = (y) => (CX(y) > 0 ? Math.min(outerW(y) - 3, CX(y) + (y < -18 ? 1.4 : th)) : 0);
    const sM = new THREE.Shape(outline(outerW)); sM.holes.push(new THREE.Path(outline(linW)));
    const sL = new THREE.Shape(outline(linW)); sL.holes.push(new THREE.Path(outline((y) => CX(y) * (0.35 + 0.65 * (1 - lining * 0.6)))));
    const sC = new THREE.Shape(outline((y) => CX(y) * (0.35 + 0.65 * (1 - lining * 0.6))));
    capM.geometry.dispose(); capM.geometry = new THREE.ShapeGeometry(sM, 6); capL.geometry.dispose(); capL.geometry = new THREE.ShapeGeometry(sL, 6); capC.geometry.dispose(); capC.geometry = new THREE.ShapeGeometry(sC, 6); };
  rebuildCut(1);
  // spiral arteries inside the lining (visible in the cut)
  const spiralM = organMat('artery'); const spirals = new THREE.Group(); body.add(spirals);
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, y = -10 + (i >> 1) * 4.2, x0 = side * (CX(y) + 7.5), x1 = side * (CX(y) + 0.8); const pts2 = [];
    for (let k = 0; k <= 24; k++) { const u = k / 24; pts2.push(new THREE.Vector3(x0 + (x1 - x0) * u, y + Math.sin(u * 14) * 0.9, 0.75 + Math.cos(u * 14) * 0.15)); }
    spirals.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2), 40, 0.32, 6), spiralM)); }
  // ---- fallopian tubes, fimbriae, ovaries ----
  const tubeM = new THREE.MeshPhysicalMaterial({ color: '#D98C8E', roughness: 0.38, clearcoat: 0.7, sheen: 0.5, sheenColor: new THREE.Color('#ffc0b8') }); const ovM = new THREE.MeshPhysicalMaterial({ color: '#D9918A', roughness: 0.42, clearcoat: 0.6, sheen: 0.5, sheenColor: new THREE.Color('#ffd0c8') });
  for (const s of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([[s * 24, 24, 0], [s * 40, 27, 2], [s * 58, 24, 6], [s * 72, 14, 10], [s * 78, 0, 12], [s * 72, -8, 14], [s * 62, -10, 15]].map((p) => new THREE.Vector3(...p)));
    const tg = new THREE.TubeGeometry(c, 120, 1, 14); const TP = tg.attributes.position, N = 121, R0 = 2.2;
    for (let i = 0; i < TP.count; i++) { const seg = Math.floor(i / 15), u = seg / (N - 1), pnt = c.getPointAt(Math.min(1, u)), rr = R0 * (u < 0.5 ? 1 : 1 + (u - 0.5) * 3.2) * (1 + 0.08 * Math.sin(u * 60));
      const v = new THREE.Vector3(TP.getX(i), TP.getY(i), TP.getZ(i)).sub(pnt).normalize(); TP.setXYZ(i, pnt.x + v.x * rr, pnt.y + v.y * rr, pnt.z + v.z * rr); }
    tg.computeVertexNormals(); const tube = new THREE.Mesh(tg, tubeM); tube.castShadow = true; body.add(tube);
    const end = c.getPointAt(1), dir = c.getTangentAt(1);
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2, fm = new THREE.Mesh(new THREE.ConeGeometry(0.8, 7 + rnd(k) * 4, 6), tubeM);
      fm.position.copy(end).add(new THREE.Vector3(Math.cos(a) * 4, Math.sin(a) * 4, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir)));
      fm.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.clone().add(new THREE.Vector3(Math.cos(a), Math.sin(a), 0).multiplyScalar(0.5)).normalize()); body.add(fm); }
    const ov = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), ovM); ov.scale.set(14, 8.5, 7); ov.position.set(s * 50, -6, 8); ov.rotation.z = s * 0.4; ov.castShadow = true; body.add(ov);
    for (let k = 0; k < 9; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.9 + rnd(k + s) * 1.2, 16, 12), new THREE.MeshPhysicalMaterial({ color: '#f0c8b8', roughness: 0.2, transmission: 0.4, thickness: 2, clearcoat: 1 }));
      const a = rnd(k * 3 + s) * 6.28, b = rnd(k * 5 + s) * 3.14; f.position.set(s * 50 + Math.cos(a) * Math.sin(b) * 12.5, -6 + Math.cos(b) * 7.5, 8 + Math.sin(a) * Math.sin(b) * 6.2); body.add(f); }
    const lig = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 24, 10), ovM); lig.position.set(s * 36, 6, 4); lig.rotation.z = s * 1.0; body.add(lig);
  }
  // ---- uterine arteries (tortuous, up the sides) + arcuate branches over the front ----
  const art = organMat('artery'); art.userData.inflate.value = 0; const vessels = [], curves = [];
  for (const s of [-1, 1]) {
    const pts3 = []; for (let k = 0; k <= 40; k++) { const y = -46 + k * 1.9, w = RX(Math.min(30, Math.max(-43, y))) + 2.5; pts3.push(new THREE.Vector3(s * (w + Math.sin(k * 1.1 + Math.sin(k * 0.37) * 2) * 1.0), y, Math.cos(k * 0.9 + Math.sin(k * 0.5)) * 1.6 - 1)); }
    pts3.unshift(new THREE.Vector3(s * 48, -60, -8)); const main = new THREE.CatmullRomCurve3(pts3); curves.push(main);
    const m = new THREE.Mesh(new THREE.TubeGeometry(main, 260, 1.05, 10), art); vessels.push(m); body.add(m);
    for (let b = 0; b < 5; b++) { const y = -14 + b * 8.5 + rnd(b + s) * 2; const bp = [], reach = 0.55 + rnd(b * 3 + s) * 0.3;
      for (let k = 0; k <= 30; k++) { const u = (k / 30) * reach, ang = s > 0 ? (1 - u) * Math.PI * 0.5 : Math.PI - (1 - u) * Math.PI * 0.5; const yy = y + Math.sin(u * 7 + b) * 2.2 + u * (rnd(b + 9) - 0.5) * 6;
        bp.push(new THREE.Vector3(Math.cos(ang) * (RX(yy) + 0.8), yy, Math.sin(ang) * (RZ(yy) + 0.8) * (u < 0.98 ? 1 : 1))); }
      const bc = new THREE.CatmullRomCurve3(bp); curves.push(bc); const bm = new THREE.Mesh(new THREE.TubeGeometry(bc, 80, 0.5, 8), art); vessels.push(bm); body.add(bm); }
  }
  // ---- blood cells along the vessels, O2 molecules, prostaglandins ----
  const NB = 200 * detail, cells = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshPhysicalMaterial({ color: '#d0202a', roughness: 0.3, clearcoat: 1, emissive: '#600008', emissiveIntensity: 0.4 }), NB); body.add(cells); cells.frustumCulled = false;
  const NO = 28, oxy = new THREE.InstancedMesh(new THREE.SphereGeometry(0.42, 10, 8), new THREE.MeshBasicMaterial({ color: '#9fe3ff', toneMapped: false }), NO * 2); body.add(oxy); oxy.frustumCulled = false;
  const NP = 420, pgs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.9, 0), new THREE.MeshStandardMaterial({ color: '#ffb020', emissive: '#ff8a00', emissiveIntensity: 1.4, roughness: 0.4 }), NP); body.add(pgs); pgs.frustumCulled = false;
  const pgGlow = Array.from({ length: 40 }, () => { const s = glowSprite('#ffb030', 6); s.material.opacity = 0; body.add(s); return s; });
  const NS = 160, shedM = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1.1, 0), new THREE.MeshPhysicalMaterial({ color: '#7a0e18', roughness: 0.3, clearcoat: 1 }), NS); body.add(shedM); shedM.frustumCulled = false;
  const pain = glowSprite('#ff2a2a', 160); pain.material.opacity = 0; body.add(pain); pain.position.set(0, 0, -10);
  const o = new THREE.Object3D(), base = { myoE: 0 };
  const U = { group, body, outer, myo, art, cutPlane, curves,
    /** squeeze 0..1, pinch 0..1 (vessels close), lining 0..1 (thickness), cut 0/1, pg 0..1 (messenger spread), pgCount 0..1 of NP,
     *  flow 0..1 (blood speed), pain 0..1, oxy 0..1, shed 0..1 (lining pieces flowing out the cervix) */
    update(t, { squeeze = 0, pinch = 0, lining = 1, cut = 0, pg = 0, pgCount = 0.1, flow = 1, pain: pn = 0, oxy: ox = 1, shed = 0 } = {}) {
      const sq = squeeze; body.scale.set(1 - 0.12 * sq, 1 - 0.07 * sq, 1 - 0.12 * sq); body.rotation.y = Math.sin(t * 0.4) * 0.0;
      myo.emissive.set('#ff2020'); myo.emissiveIntensity = 0.05 + 0.35 * pn * (0.6 + 0.4 * Math.sin(t * 7));
      if (cut) { body.updateWorldMatrix(true, false); const q = new THREE.Quaternion(); body.getWorldQuaternion(q); const c0 = new THREE.Vector3(); body.getWorldPosition(c0);
        cutPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, -1).applyQuaternion(q), c0); }
      if (cut !== U._cut) { U._cut = cut; const cp = cut ? [cutPlane] : []; body.traverse((m) => { if (m.material && m !== capM && m !== capL && m !== capC && !spirals.children.includes(m) && m !== shedM && m !== pgs && !m.isSprite) { m.material.clippingPlanes = cp; m.material.needsUpdate = true; } }); } [capM, capL, capC, spirals].forEach((m) => (m.visible = !!cut)); if (cut) rebuildCut(lining);
      art.userData.inflate.value = -0.75 * pinch; art.color.set('#B3161E').lerp(new THREE.Color('#4a1018'), pinch * 0.7);
      // blood cells: travel along curves, slower as the vessels pinch
      for (let i = 0; i < NB; i++) { const c = curves[i % curves.length], u = (rnd(i) + t * (0.08 + rnd(i + 3) * 0.05) * flow) % 1; const p = c.getPointAt(u);
        o.position.copy(p); o.scale.setScalar(1 - 0.6 * pinch); o.updateMatrix(); cells.setMatrixAt(i, o.matrix); }
      cells.instanceMatrix.needsUpdate = true; cells.visible = flow > 0.02 || pinch < 0.95;
      for (let i = 0; i < NO * 2; i++) { const j = i >> 1, c = curves[(j * 3) % curves.length], u = (rnd(j + 50) + t * 0.1 * flow) % 1, p = c.getPointAt(u);
        o.position.copy(p).add(new THREE.Vector3((i % 2 ? 0.7 : -0.7), 1.6, 0.6)); o.scale.setScalar(Math.max(0.0001, ox)); o.updateMatrix(); oxy.setMatrixAt(i, o.matrix); }
      oxy.instanceMatrix.needsUpdate = true;
      // prostaglandins: born in the lining, spread out through the muscle
      const n = Math.floor(NP * pgCount);
      for (let i = 0; i < NP; i++) { if (i >= n || pg <= 0) { o.scale.setScalar(0.0001); o.updateMatrix(); pgs.setMatrixAt(i, o.matrix); continue; }
        const y = -16 + rnd(i) * 36, side = rnd(i + 1) < 0.5 ? -1 : 1, d = Math.min(1, pg * (0.6 + rnd(i + 2) * 0.8)), w = CX(y) + 1 + d * (RX(y) - CX(y) - 1);
        o.position.set(side * w * (0.4 + 0.6 * rnd(i + 4)) + Math.sin(t * 3 + i) * 0.6, y + Math.sin(t * 2 + i) * 0.6, (rnd(i + 5) - 0.5) * RZ(y) * 1.4 * d);
        o.rotation.set(t + i, t * 1.3 + i, 0); o.scale.setScalar(Math.min(1, pg * 3)); o.updateMatrix(); pgs.setMatrixAt(i, o.matrix); }
      pgs.instanceMatrix.needsUpdate = true;
      pgGlow.forEach((s, i) => { s.material.opacity = 0.5 * Math.min(1, pg * 2) * (i < 40 * pgCount + 6 ? 1 : 0); const y = -14 + rnd(i + 70) * 32; s.position.set((rnd(i + 71) - 0.5) * 2 * RX(y) * 0.8, y, (rnd(i + 72) - 0.5) * 10); });
      pain.material.opacity = 0.35 * pn * (0.6 + 0.4 * Math.sin(t * 7));
      // shedding: lining pieces drift down the cavity, through the cervical canal and out
      for (let i = 0; i < NS; i++) { const ph = shed > 0 ? ((t * 0.35 + rnd(i + 200)) % 1) * Math.min(1, shed * 1.5) : -1;
        if (ph < 0 || i > NS * shed) { o.scale.setScalar(0.0001); } else { const y0 = 18 - rnd(i + 201) * 30, y = y0 - ph * (y0 + 62), w = CX(Math.max(-42, y)) * (rnd(i + 202) - 0.5) * 1.6;
          o.position.set(y < -42 ? (rnd(i + 203) - 0.5) * 6 * (1 + (-42 - y) * 0.1) : w, y, 1.2 + (rnd(i + 204) - 0.5) * 1.5); o.rotation.set(t + i, i, t * 0.7); o.scale.setScalar(0.6 + rnd(i + 205) * 0.9); }
        o.updateMatrix(); shedM.setMatrixAt(i, o.matrix); }
      shedM.instanceMatrix.needsUpdate = true; shedM.visible = shed > 0;
    } };
  U.update(0);
  return U;
}

/** coated ibuprofen-style tablet (no brand), dissolves(k) into particles */
export function tablet() {
  const g = new THREE.Group();
  const shape = new THREE.Shape(); const w = 9, h = 4.5; shape.absellipse(0, 0, w, h, 0, Math.PI * 2);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 3, bevelEnabled: true, bevelSize: 1.2, bevelThickness: 1.4, bevelSegments: 8, curveSegments: 48 }); geo.translate(0, 0, -1.5);
  const m = new THREE.MeshPhysicalMaterial({ color: '#b5652e', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1, sheen: 0.4 });
  const tab = new THREE.Mesh(geo, m); tab.castShadow = true; g.add(tab);
  const N = 200, parts = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 0), new THREE.MeshStandardMaterial({ color: '#f4f0ea', emissive: '#9ad8ff', emissiveIntensity: 0.6 }), N), o = new THREE.Object3D(); g.add(parts);
  g.scale.setScalar(0.001);
  return { group: g, dissolve(k, t) { tab.scale.setScalar(Math.max(0.0001, 1 - k)); for (let i = 0; i < N; i++) { const a = rnd(i) * 6.28, b = rnd(i + 1) * 3.14, r = k * (8 + rnd(i + 2) * 30);
      o.position.set(Math.cos(a) * Math.sin(b) * r, Math.cos(b) * r, Math.sin(a) * Math.sin(b) * r); o.scale.setScalar(k > 0 ? Math.min(1, k * 4) * (1 - k * 0.3) : 0.0001); o.updateMatrix(); parts.setMatrixAt(i, o.matrix); } parts.instanceMatrix.needsUpdate = true; } };
}
