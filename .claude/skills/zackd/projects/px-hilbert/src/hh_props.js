// Hilbert's hotel props: an endless corridor of numbered doors (lamp over each: warm = taken, green = free), guest tokens,
// an endless tower, a reception desk, an endless bus.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rnd, signText } from './px_kit.js';

export const DX = 1.7;                                   // door spacing
export const doorX = (n) => (n - 1) * DX;                // room n (1-based) along +x
const ctex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

/** corridor along +x: back wall z = -1.1 with doors, front wall z = 1.7. C.lamps(fn(n) -> 0 taken | 1 free | 2 off) */
export function corridor({ n = 160, plates = 40 } = {}) {
  const g = new THREE.Group(), L = n * DX + 20;
  const carpetT = ctex(256, 256, (x, W, H) => { x.fillStyle = '#7a1f2b'; x.fillRect(0, 0, W, H); x.strokeStyle = '#c9a24a'; x.lineWidth = 6; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(W / 2, H / 2, 30 + i * 28, 0, 7); x.stroke(); }
    x.fillStyle = '#5a1520'; x.fillRect(0, 0, W, 14); x.fillRect(0, H - 14, W, 14); });
  carpetT.wrapS = carpetT.wrapT = THREE.RepeatWrapping; carpetT.repeat.set(L / 1.4, 2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(L, 2.8), new THREE.MeshStandardMaterial({ map: carpetT, roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.position.set(L / 2 - 10, 0, 0.3); floor.receiveShadow = true; g.add(floor);
  const wallT = ctex(512, 512, (x, W, H) => { x.fillStyle = '#e9dcc3'; x.fillRect(0, 0, W, H); for (let i = 0; i < W; i += 32) { x.fillStyle = i % 64 ? 'rgba(160,130,90,0.08)' : 'rgba(160,130,90,0.16)'; x.fillRect(i, 0, 16, H); }
    x.fillStyle = '#5b3a24'; x.fillRect(0, H * 0.62, W, 14); x.fillStyle = '#c9b89a'; x.fillRect(0, H * 0.62 + 14, W, H); });
  wallT.wrapS = THREE.RepeatWrapping; wallT.repeat.set(L / 2, 1);
  const wm = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.85 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(L, 2.9), wm); back.position.set(L / 2 - 10, 1.45, -1.1); back.receiveShadow = true; g.add(back);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(L, 2.9), wm); front.position.set(L / 2 - 10, 1.45, 1.7); front.rotation.y = Math.PI; g.add(front);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(L, 2.8), new THREE.MeshStandardMaterial({ color: '#f2ece0', roughness: 0.9 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(L / 2 - 10, 2.9, 0.3); g.add(ceil);
  const endW = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.9), wm); endW.position.set(-3, 1.45, 0.3); endW.rotation.y = Math.PI / 2; g.add(endW);
  // doors (instanced slabs + frames), lamps, ceiling lights
  const slab = new THREE.InstancedMesh(new RoundedBoxGeometry(0.92, 2.05, 0.06, 2, 0.02), new THREE.MeshStandardMaterial({ color: '#6b3f22', roughness: 0.45 }), n);
  const frame = new THREE.InstancedMesh(new THREE.BoxGeometry(1.08, 2.16, 0.04), new THREE.MeshStandardMaterial({ color: '#f7f1e6', roughness: 0.5 }), n);
  const knob = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshStandardMaterial({ color: '#d9b45a', metalness: 1, roughness: 0.25 }), n);
  const lamp = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 16, 10), new THREE.MeshBasicMaterial({ toneMapped: false }), n);
  const cl = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24), new THREE.MeshBasicMaterial({ color: '#fff4dc', toneMapped: false }), n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  for (let i = 0; i < n; i++) { const x = doorX(i + 1);
    frame.setMatrixAt(i, m4.compose(v.set(x, 1.08, -1.09), q, one)); slab.setMatrixAt(i, m4.compose(v.set(x, 1.04, -1.06), q, one)); knob.setMatrixAt(i, m4.compose(v.set(x + 0.34, 1.0, -1.02), q, one));
    lamp.setMatrixAt(i, m4.compose(v.set(x, 2.32, -1.04), q, one)); cl.setMatrixAt(i, m4.compose(v.set(x + DX / 2, 2.88, 0.3), q, one)); }
  [slab, frame, knob].forEach((m) => { m.castShadow = true; m.receiveShadow = true; g.add(m); }); g.add(lamp, cl);
  const lampC = new Float32Array(n * 3); lamp.instanceColor = new THREE.InstancedBufferAttribute(lampC, 3);
  const plateM = []; for (let i = 0; i < plates; i++) { const p = signText(String(i + 1), { w: 0.34, h: 0.17, color: '#2a1a0c', bg: '#d9b45a', px: 150 }); p.material.depthWrite = true; p.material.transparent = false;
    p.position.set(doorX(i + 1), 1.62, -1.02); g.add(p); plateM.push(p); }
  const TAKEN = new THREE.Color('#ffb54a').multiplyScalar(2.2), FREE = new THREE.Color('#3dff7a').multiplyScalar(2.4), OFF = new THREE.Color('#222');
  const c = new THREE.Color();
  const C = { group: g, n,
    lamps(fn) { for (let i = 0; i < n; i++) { const s = fn(i + 1); if (typeof s === 'number') c.copy(s === 0 ? TAKEN : s === 1 ? FREE : OFF); else c.copy(TAKEN).lerp(FREE, s.k); lamp.setColorAt(i, c); } lamp.instanceColor.needsUpdate = true; } };
  C.door = (num, k) => { const i = num - 1, x = doorX(num), a = k * 1.45, hx = x - 0.46;
    slab.setMatrixAt(i, m4.compose(v.set(hx + 0.46 * Math.cos(a), 1.04, -1.06 - 0.46 * Math.sin(a)), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), a), one));
    knob.setMatrixAt(i, m4.compose(v.set(hx + 0.8 * Math.cos(a), 1.0, -1.02 - 0.8 * Math.sin(a)), q.identity(), one)); q.identity();
    slab.instanceMatrix.needsUpdate = knob.instanceMatrix.needsUpdate = true; };
  C.lamps(() => 0);
  // warm fill lights along the first stretch
  for (let i = 0; i < 6; i++) { const p = new THREE.PointLight('#ffd9a0', 6, 7, 1.6); p.position.set(doorX(1 + i * 3) + DX / 2, 2.6, 0.3); g.add(p); }
  return C;
}

/** guest tokens (capsule body + head), instanced. G.set(i, pos, scale) then G.commit() */
export function guests(n = 80) {
  const PAL = ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6', '#e67e22', '#1abc9c', '#ff6fa8', '#5d6d7e', '#95a5a6'];
  const g = new THREE.Group();
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.17, 0.62, 6, 16), new THREE.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.6 }), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 24, 16), new THREE.MeshPhysicalMaterial({ color: '#f1c9a5', roughness: 0.5 }), n);
  body.castShadow = head.castShadow = true; g.add(body, head);
  for (let i = 0; i < n; i++) { body.setColorAt(i, new THREE.Color(PAL[i % PAL.length])); head.setColorAt(i, new THREE.Color('#f1c9a5').multiplyScalar(0.7 + rnd(i) * 0.35)); }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
  const G = { group: g, n,
    set(i, p, sc = 1) { const k = Math.max(0.0001, sc); body.setMatrixAt(i, m4.compose(v.set(p.x, p.y + 0.48 * k, p.z), q, s.setScalar(k))); head.setMatrixAt(i, m4.compose(v.set(p.x, p.y + 1.02 * k, p.z), q, s.setScalar(k))); },
    commit() { body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true; } };
  for (let i = 0; i < n; i++) G.set(i, v.set(0, -20, 0), 0.0001); G.commit(); return G;
}

/** a hotel tower that never ends (fades into the haze). T.group, T.sign(text) */
export function tower() {
  const g = new THREE.Group(), H = 1600;
  const winT = ctex(256, 256, (x, W, Hh) => { x.fillStyle = '#3a3f4a'; x.fillRect(0, 0, W, Hh); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const lit = rnd(r * 7 + c * 3) > 0.25;
    x.fillStyle = lit ? `hsl(40, 90%, ${55 + rnd(r + c) * 20}%)` : '#1b2230'; x.fillRect(c * 64 + 10, r * 64 + 12, 44, 40); } });
  winT.wrapS = winT.wrapT = THREE.RepeatWrapping;
  const mk = (w, d) => { const t = winT.clone(); t.needsUpdate = true; t.repeat.set(w / 3.2, H / 3.2); return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.55, roughness: 0.5, metalness: 0.2 }); };
  const body = new THREE.Mesh(new THREE.BoxGeometry(24, H, 16), [mk(16), mk(16), new THREE.MeshStandardMaterial({ color: '#333' }), new THREE.MeshStandardMaterial({ color: '#333' }), mk(24), mk(24)]); body.position.y = H / 2 + 4; g.add(body);
  const lobby = new THREE.Mesh(new THREE.BoxGeometry(26, 4, 18), new THREE.MeshStandardMaterial({ color: '#efe6d6', roughness: 0.6 })); lobby.position.y = 2; lobby.castShadow = lobby.receiveShadow = true; g.add(lobby);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), new THREE.MeshStandardMaterial({ color: '#ffd9a0', emissive: '#ffb860', emissiveIntensity: 0.9 })); glass.position.set(0, 1.6, 9.01); g.add(glass);
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(10, 0.3, 3), new THREE.MeshStandardMaterial({ color: '#7a1f2b', roughness: 0.6 })); canopy.position.set(0, 3.4, 10.4); canopy.castShadow = true; g.add(canopy);
  const name = signText('HOTEL ∞', { w: 9, h: 1.6, color: '#ffe2a0', px: 200 }); name.position.set(0, 5.4, 9.05); g.add(name);
  const sign = signText('NO VACANCY', { w: 3.4, h: 0.8, color: '#ff3b3b', bg: '#16080a', px: 140 }); sign.position.set(6.5, 2.6, 10.2); sign.material.color.setScalar(2); g.add(sign);
  return { group: g, sign };
}

/** reception desk + bell + key rack (lobby props) */
export function reception() {
  const g = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: '#5a3520', roughness: 0.5 });
  const desk = new THREE.Mesh(new RoundedBoxGeometry(2.6, 1.08, 0.7, 3, 0.04), wood); desk.position.set(0, 0.54, 0); desk.castShadow = desk.receiveShadow = true; g.add(desk);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.05, 0.8), new THREE.MeshStandardMaterial({ color: '#2a2a2a', roughness: 0.2, metalness: 0.3 })); top.position.set(0, 1.1, 0); g.add(top);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#d9b45a', metalness: 1, roughness: 0.2 })); bell.position.set(0.7, 1.13, 0.15); g.add(bell);
  const rack = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 0.08), wood); rack.position.set(0, 1.9, -1.3); g.add(rack);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) { const k = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.02), new THREE.MeshStandardMaterial({ color: '#d9b45a', metalness: 1, roughness: 0.3 })); k.position.set(-0.95 + c * 0.21, 1.45 + r * 0.27, -1.25); g.add(k); }
  const plate = signText('RECEPTION', { w: 1.2, h: 0.22, color: '#d9b45a', px: 150 }); plate.position.set(0, 0.75, 0.36); g.add(plate);
  return { group: g };
}
