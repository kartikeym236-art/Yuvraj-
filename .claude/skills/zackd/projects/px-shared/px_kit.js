// Shared props for the "Things Explained" paradox reels (copied into each px-* project's src/).
//   ocean({size, seg, color})      animated sea surface (vertex waves in the shader): O.update(t), O.height(x, z, t)
//   outdoorScene(hdr, env, o)     scene with an HDRI sky, sun + fill, optional fog
//   starfield(n, r)               points on a big sphere (space backdrop)
//   galaxy(n)                     spiral galaxy points (cores + arms), G.update(t)
//   camPin(obj, cam, x, y, z)     place an object in front of the camera (call AFTER shot())
//   pop(k)                        overshoot scale curve 0..1 -> 0..1.12..1
//   woodTex(tone)                 plank texture (grain), grey so instance colours tint it
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

export const pop = (k) => (k <= 0 ? 0.0001 : k < 0.7 ? (k / 0.7) * 1.12 : 1.12 - 0.12 * ((k - 0.7) / 0.3));
export const rnd = (s) => { const x = Math.sin(s * 78.233 + 1.3) * 43758.5453; return x - Math.floor(x); };

export function camPin(obj, cam, x = 0, y = 0, z = -1.5) {
  obj.position.copy(cam.position).add(new THREE.Vector3(x, y, z).applyQuaternion(cam.quaternion)); obj.quaternion.copy(cam.quaternion); return obj;
}

export function woodTex(seed = 1) {
  const W = 512, H = 64, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = '#d8d2c8'; x.fillRect(0, 0, W, H);
  for (let k = 0; k < 26; k++) { x.strokeStyle = `rgba(70,50,30,${0.06 + rnd(k + seed) * 0.12})`; x.lineWidth = 1 + rnd(k * 3 + seed) * 2.5; x.beginPath();
    const y0 = rnd(k * 7 + seed) * H; x.moveTo(0, y0); for (let s = 0; s <= W; s += 32) x.lineTo(s, y0 + Math.sin(s * 0.013 + k) * 3); x.stroke(); }
  for (let k = 0; k < 3; k++) { x.fillStyle = 'rgba(60,40,25,0.25)'; x.beginPath(); x.ellipse(rnd(k + seed * 9) * W, rnd(k + 4) * H, 7, 4, 0, 0, 7); x.fill(); }
  x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(0, 0, W, 2); x.fillRect(0, H - 2, W, 2); x.fillRect(W - 3, 0, 3, H);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function ocean({ size = 1200, seg = 260, color = '#0f4d66', amp = 1 } = {}) {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.12, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.08, ior: 1.33, reflectivity: 0.6 });
  const U = { uTime: { value: 0 }, uAmp: { value: amp } };
  const WAVES = `
    vec3 gw(vec2 p, vec2 d, float A, float L, float t){ float k = 6.2831/L; float f = k*dot(d,p) - sqrt(9.8*k)*t; return vec3(d.x*A*cos(f)*0.5, A*sin(f), d.y*A*cos(f)*0.5); }
    vec3 sea(vec2 p, float t){ vec3 s = vec3(0.0);
      s += gw(p, normalize(vec2(1.0,0.3)), 0.22*uAmp, 9.0, t); s += gw(p, normalize(vec2(0.6,1.0)), 0.12*uAmp, 5.3, t);
      s += gw(p, normalize(vec2(-0.4,1.0)), 0.06*uAmp, 2.7, t); s += gw(p, normalize(vec2(1.0,-0.7)), 0.035*uAmp, 1.6, t); return s; }
`;
  mat.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
    sh.vertexShader = 'uniform float uTime; uniform float uAmp;\n' + WAVES + sh.vertexShader
      .replace('#include <beginnormal_vertex>', `vec3 pw = (modelMatrix*vec4(position,1.0)).xyz; float e = 0.15;
        vec3 h0 = sea(pw.xz,uTime), hx = sea(pw.xz+vec2(e,0.0),uTime), hz = sea(pw.xz+vec2(0.0,e),uTime);
        vec3 objectNormal = normalize(cross(vec3(0.0,hz.y-h0.y,e), vec3(e,hx.y-h0.y,0.0)));`)
      .replace('#include <begin_vertex>', 'vec3 transformed = position + h0;'); };
  const m = new THREE.Mesh(geo, mat); m.receiveShadow = true;
  // CPU copy of the same waves (for bobbing boats)
  const gw = (x, z, dx, dz, A, L, t) => { const n = Math.hypot(dx, dz); dx /= n; dz /= n; const k = 6.2831 / L; return A * Math.sin(k * (dx * x + dz * z) - Math.sqrt(9.8 * k) * t); };
  const O = { mesh: m, U,
    update(t) { U.uTime.value = t; },
    height(x, z, t) { const a = U.uAmp.value; return gw(x, z, 1, 0.3, 0.22 * a, 9, t) + gw(x, z, 0.6, 1, 0.12 * a, 5.3, t) + gw(x, z, -0.4, 1, 0.06 * a, 2.7, t); } };
  return O;
}

export function outdoorScene(hdr, env, { sun = '#ffd9a8', sunI = 3, sunPos = [-40, 30, -60], fog = null, envI = 0.8, bgI = 1 } = {}) {
  const s = new THREE.Scene();
  if (hdr) { hdr.mapping = THREE.EquirectangularReflectionMapping; s.background = hdr; s.backgroundIntensity = bgI; }
  if (env) { s.environment = env; s.environmentIntensity = envI; }
  const L = new THREE.DirectionalLight(sun, sunI); L.position.set(...sunPos); L.castShadow = true; L.shadow.mapSize.set(2048, 2048);
  const sc = L.shadow.camera; sc.left = sc.bottom = -14; sc.right = sc.top = 14; sc.near = 1; sc.far = 200; L.shadow.bias = -0.0004; L.shadow.normalBias = 0.03;
  s.add(L, L.target); s.add(new THREE.HemisphereLight('#cfe6ff', '#5a4a3a', 0.5));
  if (fog) s.fog = new THREE.Fog(fog[0], fog[1], fog[2]);
  return { scene: s, sun: L };
}

export function starfield(n = 4000, r = 400, { size = 1.6, color = '#ffffff' } = {}) {
  const p = new Float32Array(n * 3), c = new Float32Array(n * 3), col = new THREE.Color();
  for (let i = 0; i < n; i++) { const u = rnd(i) * 2 - 1, th = rnd(i + 0.5) * Math.PI * 2, s = Math.sqrt(1 - u * u);
    p.set([r * s * Math.cos(th), r * u, r * s * Math.sin(th)], i * 3);
    col.set(color).offsetHSL((rnd(i + 3) - 0.5) * 0.15, 0, (rnd(i + 7) - 0.5) * 0.3); const b = 0.35 + rnd(i + 9) ** 3 * 0.9; c.set([col.r * b, col.g * b, col.b * b], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, toneMapped: false }));
}

/** spiral galaxy in the xz plane, radius ~R */
export function galaxy(n = 60000, R = 10, { arms = 4, core = '#ffe0b0', arm = '#9fc4ff', hii = '#ff8fb0' } = {}) {
  const p = new Float32Array(n * 3), c = new Float32Array(n * 3), cc = new THREE.Color(), ca = new THREE.Color(), ch = new THREE.Color(hii);
  cc.set(core); ca.set(arm);
  for (let i = 0; i < n; i++) {
    const r = Math.pow(rnd(i * 1.7), 1.6) * R, a0 = (i % arms) * (Math.PI * 2 / arms), sw = r * 0.55;
    const spread = (rnd(i + 0.3) - 0.5) * (0.35 + 1.2 / (1 + r)) * (1.2 - r / R * 0.5);
    const a = a0 + sw + spread, h = (rnd(i + 0.9) - 0.5) * 0.35 * Math.exp(-r / (R * 0.35)) * 2 + (rnd(i + 2.2) - 0.5) * 0.08;
    const jr = r + (rnd(i + 5.5) - 0.5) * 0.4;
    p.set([Math.cos(a) * jr, h, Math.sin(a) * jr], i * 3);
    const k = Math.min(1, r / (R * 0.45)); const col = cc.clone().lerp(ca, k); if (rnd(i + 8.8) < 0.025 && r > R * 0.25) col.copy(ch);
    const b = (0.4 + rnd(i + 4.4) * 0.6) * (1.4 - r / R * 0.8); c.set([col.r * b, col.g * b, col.b * b], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  const grp = new THREE.Group(); grp.add(pts);
  return { group: grp, points: pts, update(t) { pts.rotation.y = -t * 0.02; } };
}

/** text on a plane (canvas), for signs / labels that sit IN the world (not camera cards) */
export function signText(str, { w = 1, h = 0.25, color = '#ffffff', bg = null, font = '900', px = 180, stroke = null } = {}) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); const x = c.getContext('2d');
  const draw = (s) => { x.clearRect(0, 0, c.width, c.height); if (bg) { x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); }
    let f = px; x.font = `${font} ${f}px Inter, sans-serif`; while (x.measureText(s).width > c.width * 0.92 && f > 20) { f -= 6; x.font = `${font} ${f}px Inter, sans-serif`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; if (stroke) { x.lineWidth = f * 0.12; x.strokeStyle = stroke; x.strokeText(s, c.width / 2, c.height / 2 + f * 0.04); }
    x.fillStyle = color; x.fillText(s, c.width / 2, c.height / 2 + f * 0.04); t.needsUpdate = true; };
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false }));
  let cur = null; m.userData.set = (s) => { if (s !== cur) { cur = s; draw(s); } }; m.userData.set(str); return m;
}

/** physical sky (no city in the background) + matching environment light + sun. elev / azim in degrees (azim 0 = +z, 90 = +x).
 *  Use exposure ~0.5 in the look. Returns { scene, sun, sunDir, sky, aim(p) } - aim(p) keeps the shadow box on p. */
export function skyScene(E, { elev = 7, azim = 63, turbidity = 4, rayleigh = 1.6, mie = 0.004, sunI = 3.2, envI = 1, shadowElev = 24 } = {}) {
  const s = new THREE.Scene(), sky = new Sky(); sky.scale.setScalar(4500); const u = sky.material.uniforms;
  u.turbidity.value = turbidity; u.rayleigh.value = rayleigh; u.mieCoefficient.value = mie; u.mieDirectionalG.value = 0.86;
  const d2r = Math.PI / 180, sunDir = new THREE.Vector3().setFromSphericalCoords(1, (90 - elev) * d2r, azim * d2r); u.sunPosition.value.copy(sunDir);
  const tmp = new THREE.Scene(); tmp.add(sky); const pm = new THREE.PMREMGenerator(E.renderer); const env = pm.fromScene(tmp, 0, 0.1, 5000).texture; pm.dispose();
  s.add(sky); s.environment = env; s.environmentIntensity = envI;
  const L = new THREE.DirectionalLight('#ffd9b0', sunI); L.castShadow = true; L.shadow.mapSize.set(2048, 2048);
  const sc = L.shadow.camera; sc.left = sc.bottom = -16; sc.right = sc.top = 16; sc.near = 1; sc.far = 200; L.shadow.bias = -0.0004; L.shadow.normalBias = 0.03;
  s.add(L, L.target); s.add(new THREE.HemisphereLight('#bcd4f0', '#4a3a2a', 0.35));
  const ld = new THREE.Vector3().setFromSphericalCoords(1, (90 - shadowElev) * d2r, azim * d2r);
  return { scene: s, sun: L, sunDir, sky, aim(p) { L.position.copy(p).addScaledVector(ld, 70); L.target.position.copy(p); } };
}
