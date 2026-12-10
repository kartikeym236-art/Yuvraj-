// Grandfather paradox props: time portal, park, family-tree cards, the causal loop ring, a branching timeline, a train.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { glowSprite } from './core/materials.js';
import { rnd } from './px_kit.js';

const ctex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

/** standing ring portal (radius r, centre at y = r + 0.15). P.update(t, open 0..1) */
export function portal({ r = 1.15, c1 = '#38d6ff', c2 = '#8a5cff' } = {}) {
  const g = new THREE.Group(), y0 = r + 0.15;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.11, 24, 96), new THREE.MeshPhysicalMaterial({ color: '#2b3038', metalness: 0.9, roughness: 0.3, clearcoat: 0.6 }));
  ring.position.y = y0; ring.castShadow = true; g.add(ring);
  const glowR = new THREE.Mesh(new THREE.TorusGeometry(r - 0.1, 0.025, 12, 96), new THREE.MeshBasicMaterial({ color: c1, toneMapped: false })); glowR.position.y = y0; g.add(glowR);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.24, 0.26), new THREE.MeshStandardMaterial({ color: '#59606b', metalness: 0.8, roughness: 0.35 }));
    b.position.set(Math.cos(a) * (r + 0.08), y0 + Math.sin(a) * (r + 0.08), 0); b.rotation.z = a; b.castShadow = true; g.add(b); }
  const base = new THREE.Mesh(new RoundedBoxGeometry(1.4, 0.18, 0.7, 3, 0.05), new THREE.MeshStandardMaterial({ color: '#22262c', metalness: 0.6, roughness: 0.4 })); base.position.y = 0.09; base.castShadow = true; g.add(base);
  const U = { uT: { value: 0 }, uK: { value: 1 }, uC1: { value: new THREE.Color(c1) }, uC2: { value: new THREE.Color(c2) } };
  const disc = new THREE.Mesh(new THREE.CircleGeometry(r - 0.1, 96), new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform float uT, uK; uniform vec3 uC1, uC2; varying vec2 vUv;
      void main(){ vec2 p = vUv*2.0-1.0; float r = length(p), a = atan(p.y,p.x);
        float sw = 0.5+0.5*sin(a*5.0 + r*14.0 - uT*5.0); float sw2 = 0.5+0.5*sin(a*3.0 - r*9.0 + uT*3.0);
        vec3 c = mix(uC2, uC1, sw) * (0.35 + 0.9*sw*sw2) + vec3(1.0)*pow(max(0.0,1.0-r),3.0)*1.4;
        float m = smoothstep(uK, uK-0.25, r) * uK; gl_FragColor = vec4(c*m*1.4, m); }` }));
  disc.position.y = y0; disc.renderOrder = 12; g.add(disc);
  const sparks = Array.from({ length: 26 }, (_, i) => { const s = glowSprite(i % 2 ? c1 : '#ffffff', 0.12); g.add(s); return s; });
  const light = new THREE.PointLight(c1, 0, 9, 1.6); light.position.set(0, y0, 0.6); g.add(light);
  return { group: g, y0, update(t, k = 1) { U.uT.value = t; U.uK.value = Math.max(0.001, k); disc.visible = k > 0.01; glowR.material.color.set(c1).multiplyScalar(0.3 + 2.2 * k);
    light.intensity = 14 * k;
    sparks.forEach((s, i) => { const a = rnd(i) * 6.28 + t * (0.8 + rnd(i + 1)), rr = (r - 0.1) * (0.2 + 0.85 * ((rnd(i + 2) + t * 0.4) % 1)); s.position.set(Math.cos(a) * rr, y0 + Math.sin(a) * rr, 0.05);
      s.material.opacity = k * (0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i))); }); } };
}

/** a park at golden hour: grass, a path, trees, a bench, lamp posts. Returns { group, bench } */
export function park() {
  const g = new THREE.Group();
  const gt = ctex(512, 512, (x, W, H) => { x.fillStyle = '#5d7d35'; x.fillRect(0, 0, W, H); for (let i = 0; i < 9000; i++) { x.fillStyle = `hsla(${80 + rnd(i) * 30},${40 + rnd(i + 1) * 20}%,${22 + rnd(i + 2) * 22}%,0.5)`; x.fillRect(rnd(i + 3) * W, rnd(i + 4) * H, 2, 5); } });
  gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(80, 80);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.95 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
  const pt = ctex(256, 256, (x, W, H) => { x.fillStyle = '#c9b38c'; x.fillRect(0, 0, W, H); for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${rnd(i) > 0.5 ? 240 : 120},${rnd(i) > 0.5 ? 220 : 100},${rnd(i) > 0.5 ? 190 : 80},0.25)`; x.fillRect(rnd(i + 1) * W, rnd(i + 2) * H, 3, 3); } });
  pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(30, 1);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(120, 2.4), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.9 })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.005, 0); path.receiveShadow = true; g.add(path);
  // trees
  const trunkM = new THREE.MeshStandardMaterial({ color: '#4a3826', roughness: 0.9 });
  const leafM = [new THREE.MeshStandardMaterial({ color: '#3f6b2a', roughness: 0.85, flatShading: true }), new THREE.MeshStandardMaterial({ color: '#5a8030', roughness: 0.85, flatShading: true }), new THREE.MeshStandardMaterial({ color: '#7a8a30', roughness: 0.85, flatShading: true })];
  for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1, x = -40 + (i / 46) * 80 + (rnd(i) - 0.5) * 3, z = side * (5 + rnd(i + 1) * 14) - (side < 0 ? 4 : 0), s = 0.8 + rnd(i + 2) * 0.7;
    if (side > 0 && Math.abs(x) < 11) continue;                      // keep the camera side of the bench clear
    const tr = new THREE.Group(); const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.2 * s, 2.6 * s, 7), trunkM); tk.position.y = 1.3 * s; tk.castShadow = true; tr.add(tk);
    for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry((0.9 + rnd(i * 5 + k) * 0.6) * s, 1), leafM[(i + k) % 3]); b.position.set((rnd(i * 7 + k) - 0.5) * 1.6 * s, (2.8 + rnd(i * 3 + k) * 1.2) * s, (rnd(i * 9 + k) - 0.5) * 1.6 * s); b.castShadow = true; tr.add(b); }
    tr.position.set(x, 0, z); g.add(tr); }
  // bench (faces +z, at z = -1.9)
  const bench = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: '#8a5a32', roughness: 0.7 }), iron = new THREE.MeshStandardMaterial({ color: '#1e2226', metalness: 0.7, roughness: 0.45 });
  for (let k = 0; k < 4; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.04, 0.1), wood); s.position.set(0, 0.45, -0.18 + k * 0.12); s.castShadow = true; bench.add(s); }
  for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 0.035), wood); s.position.set(0, 0.62 + k * 0.13, -0.27 - k * 0.03); s.rotation.x = -0.18; s.castShadow = true; bench.add(s); }
  for (const x of [-0.82, 0.82]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.5), iron); l.position.set(x, 0.225, -0.02); bench.add(l); const a = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.5), iron); a.position.set(x, 0.64, -0.02); bench.add(a); }
  bench.position.set(0, 0, -1.9); g.add(bench);
  // lamp posts
  for (const x of [-6, 6, -18, 18]) { const lp = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 3.2, 10), iron); p.position.y = 1.6; p.castShadow = true; lp.add(p);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), new THREE.MeshStandardMaterial({ color: '#fff2cc', emissive: '#ffcf80', emissiveIntensity: 1.2 })); h.position.y = 3.3; lp.add(h); lp.position.set(x, 0, -1.8); g.add(lp); }
  return { group: g, bench };
}

/** a family-tree card: photo icon + label. C.group, C.show(k), C.gone(k) (greys out, red X) */
export function treeCard(label, { color = '#2f6fb5', w = 0.9 } = {}) {
  const h = w * 0.62, g = new THREE.Group();
  const tex = ctex(640, 400, (x, W, H) => { x.fillStyle = '#fbfaf6'; x.fillRect(0, 0, W, H);
    x.fillStyle = color; x.beginPath(); x.arc(W / 2, 130, 70, 0, 7); x.fill(); x.beginPath(); x.ellipse(W / 2, 300, 125, 90, 0, Math.PI, 0); x.fill();
    x.fillStyle = '#fbfaf6'; x.fillRect(0, 300, W, H); x.fillStyle = '#1b1b1b'; x.font = '900 70px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let f = 70; while (x.measureText(label).width > W - 60) { f -= 4; x.font = `900 ${f}px Inter, sans-serif`; } x.fillText(label, W / 2, 350); });
  const card = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.04, 4, 0.03), [0, 0, 0, 0, 0, 0].map((_, i) => i === 4 ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }) : new THREE.MeshStandardMaterial({ color: '#e9e6df', roughness: 0.5 })));
  card.castShadow = true; g.add(card);
  const xm = new THREE.MeshBasicMaterial({ color: '#e0242c', transparent: true, depthWrite: false, toneMapped: false });
  const X = new THREE.Group(); for (const a of [0.6, -0.6]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w * 1.05, 0.06, 0.02), xm); b.rotation.z = a; X.add(b); } X.position.z = 0.04; g.add(X);
  return { group: g, h, w,
    show(k) { g.visible = k > 0.01; g.scale.setScalar(Math.max(0.001, k < 0.7 ? (k / 0.7) * 1.1 : 1.1 - 0.1 * ((k - 0.7) / 0.3))); },
    gone(k) { X.visible = k > 0.01; X.scale.setScalar(Math.max(0.001, k < 0.5 ? 1.6 - 1.2 * k : 1)); card.material.forEach((m) => m.color.setScalar(1 - 0.55 * k)); } };
}

/** glowing connector line between two points */
export function link(color = '#ffffff') {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 6), new THREE.MeshBasicMaterial({ color, toneMapped: false }));
  return { mesh: m, set(a, b, k = 1) { const d = b.clone().sub(a); m.visible = k > 0.01; m.scale.set(1, Math.max(0.001, d.length() * k), 1); m.position.copy(a).addScaledVector(d, 0.5 * k); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); } };
}

/** the causal loop: a glowing ring with arrows and a runner. L.update(t, k) */
export function loopRing(r = 1.4, color = '#38d6ff') {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 16, 160), new THREE.MeshBasicMaterial({ color, toneMapped: false })); g.add(ring);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(r, 0.12, 16, 160), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); g.add(halo);
  const arrows = Array.from({ length: 6 }, () => { const a = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 16), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); g.add(a); return a; });
  const runner = glowSprite('#ffffff', 0.5), runner2 = glowSprite(color, 0.9); g.add(runner, runner2);
  return { group: g, r, update(t, k = 1, speed = 1.6) { ring.scale.setScalar(Math.max(0.001, k)); halo.scale.copy(ring.scale);
    arrows.forEach((a, i) => { const ang = (i / 6) * Math.PI * 2 + t * 0.3; a.position.set(Math.cos(ang) * r * k, Math.sin(ang) * r * k, 0); a.rotation.z = ang; a.visible = k > 0.3; });
    const ang = t * speed; runner.position.set(Math.cos(ang) * r * k, Math.sin(ang) * r * k, 0.02); runner2.position.copy(runner.position); runner.material.opacity = k; runner2.material.opacity = 0.6 * k; } };
}

/** a timeline that splits into two: B.update(grow 0..1, split 0..1, dot 0..1 along the new branch) */
export function branch({ len = 6, color = '#ffd28a', c2 = '#38d6ff' } = {}) {
  const g = new THREE.Group();
  const mk = (pts, col, rad = 0.04) => { const c = new THREE.CatmullRomCurve3(pts); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 120, rad, 8), new THREE.MeshBasicMaterial({ color: col, toneMapped: false })); m.geometry.setDrawRange(0, 0); g.add(m); return { m, c, n: m.geometry.index.count }; };
  const main = mk([new THREE.Vector3(-len, 0, 0), new THREE.Vector3(0, 0, 0), new THREE.Vector3(len * 0.5, 0, 0), new THREE.Vector3(len, 0, 0)], color);
  const nb = mk([new THREE.Vector3(0, 0, 0), new THREE.Vector3(len * 0.3, 0.15, 0), new THREE.Vector3(len * 0.6, 1.2, 0), new THREE.Vector3(len, 1.6, 0)], c2);
  const dot = glowSprite('#ffffff', 0.45), dotC = glowSprite(c2, 0.9); g.add(dot, dotC);
  const node = glowSprite('#ffffff', 0.6); node.position.set(0, 0, 0); g.add(node);
  return { group: g, update(grow, split, d) {
    main.m.geometry.setDrawRange(0, Math.floor(main.n * Math.min(1, grow) / 6) * 6); nb.m.geometry.setDrawRange(0, Math.floor(nb.n * split / 6) * 6); nb.m.visible = split > 0;
    node.material.opacity = split > 0 ? 1 : 0; node.scale.setScalar(0.6 + 0.6 * Math.sin(Math.min(1, split * 3) * Math.PI));
    const p = d < 0.5 ? main.c.getPoint(lerpC(0, 0.5, d * 2)) : nb.c.getPoint((d - 0.5) * 2); dot.position.copy(p); dotC.position.copy(p); dot.material.opacity = dotC.material.opacity = d > 0 ? 1 : 0; dotC.material.opacity *= 0.6; } };
}
const lerpC = (a, b, k) => a + (b - a) * k;

/** a commuter train: T.group (length ~ 3 cars x 14 m along x) */
export function train(color = '#c8d2dc') {
  const g = new THREE.Group(); const body = new THREE.MeshPhysicalMaterial({ color, metalness: 0.5, roughness: 0.3, clearcoat: 0.8 });
  const winT = ctex(512, 64, (x, W, H) => { x.fillStyle = '#c8d2dc'; x.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { x.fillStyle = '#1b2430'; x.fillRect(16 + i * 62, 10, 46, 40); } x.fillStyle = '#d0202a'; x.fillRect(0, 56, W, 8); });
  const side = new THREE.MeshStandardMaterial({ map: winT, metalness: 0.4, roughness: 0.35 });
  for (let c = 0; c < 3; c++) { const car = new THREE.Mesh(new RoundedBoxGeometry(14, 3.2, 2.9, 4, 0.3), [side, side, body, body, side, side]); car.position.set(c * 14.6, 2.1, 0); car.castShadow = true; g.add(car);
    for (const x of [-5, 5]) for (const z of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.25, 20), new THREE.MeshStandardMaterial({ color: '#222', metalness: 0.6, roughness: 0.5 })); w.rotation.x = Math.PI / 2; w.position.set(c * 14.6 + x, 0.45, z * 1.1); g.add(w); } }
  return { group: g };
}

/** station platform + rails along x (platform edge at z = 0, rails at z = -2.4) */
export function station() {
  const g = new THREE.Group(); const conc = new THREE.MeshStandardMaterial({ color: '#9a9690', roughness: 0.9 });
  const pl = new THREE.Mesh(new THREE.BoxGeometry(80, 1.0, 6), conc); pl.position.set(0, 0.5, 3); pl.receiveShadow = true; pl.castShadow = true; g.add(pl);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(80, 0.02, 0.5), new THREE.MeshStandardMaterial({ color: '#f2c200', roughness: 0.6 })); edge.position.set(0, 1.01, 0.3); g.add(edge);
  const bed = new THREE.Mesh(new THREE.BoxGeometry(80, 0.1, 6), new THREE.MeshStandardMaterial({ color: '#5a524a', roughness: 1 })); bed.position.set(0, 0.05, -2.4); bed.receiveShadow = true; g.add(bed);
  for (const z of [-3.1, -1.7]) { const r = new THREE.Mesh(new THREE.BoxGeometry(80, 0.12, 0.08), new THREE.MeshStandardMaterial({ color: '#8a8f96', metalness: 0.9, roughness: 0.3 })); r.position.set(0, 0.16, z); g.add(r); }
  for (let i = 0; i < 80; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.08, 2.4), new THREE.MeshStandardMaterial({ color: '#4a3c30', roughness: 1 })); s.position.set(-40 + i, 0.1, -2.4); g.add(s); }
  return { group: g };
}

/** banana peel */
export function peel() {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#f2cf3a', roughness: 0.55 });
  for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8, 0, Math.PI * 0.5, 0, Math.PI * 0.5), m); p.scale.set(1, 0.3, 2.2); p.rotation.y = i * Math.PI / 2; p.position.y = 0.012; g.add(p); }
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.05, 8), new THREE.MeshStandardMaterial({ color: '#5a4a20' })); top.position.y = 0.03; g.add(top);
  g.scale.setScalar(2); g.traverse((o) => (o.castShadow = true)); return g;
}
