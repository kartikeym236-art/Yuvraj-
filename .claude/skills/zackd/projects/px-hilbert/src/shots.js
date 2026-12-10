// "Hilbert's Infinite Hotel" - Things Explained paradox reel (voice: data/voiceover.mp3).
// An endless hotel tower at dusk, a lobby with a calm manager, an endless corridor of numbered doors (lamp over each:
// warm = taken, green = free), guests hopping one room up, an endless line of buses, everyone doubling, odd rooms free.
import * as THREE from 'three';
import { add, cue, cut, Wd, V3, eio, eo, ei, seg, pulse, lerp } from './core/timeline.js';
import { actor, ACTOR_MODELS } from './core/actors.js';
import { shot } from './core/camera.js';
import { room } from './core/rooms.js';
import * as FX from './core/fx.js';
import { glowSprite } from './core/materials.js';
import { A } from './core/assets.js';
import { bus } from './core/tech_props.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { skyScene, camPin, pop, rnd, signText } from './px_kit.js';
import { DX, doorX, corridor, guests, tower, reception } from './hh_props.js';

export const PRELOAD = { hdri: { studio: 'assets/hdri/studio_small_09_2k.hdr' },
  models: { rpm: ACTOR_MODELS.rpm, xbot: ACTOR_MODELS.xbot, soldier: ACTOR_MODELS.soldier, michelle: ACTOR_MODELS.michelle } };

export async function buildShots(E) {
  const cam = E.camera(34); cam.far = 9000; cam.updateProjectionMatrix();
  const LOOK_TW = { exposure: 0.5, aperture: 0.0004, maxblur: 0.006, bloom: 0.3, bloomThreshold: 0.7, ao: 0.4, vignette: 0.34, warm: 0.12, grain: 0.02 };
  const LOOK_IN = { aperture: 0.0016, maxblur: 0.009, bloom: 0.25, bloomThreshold: 0.8, ao: 0.6, vignette: 0.34, warm: 0.08 };
  const LOOK_C = { aperture: 0.001, maxblur: 0.008, bloom: 0.35, bloomThreshold: 0.75, ao: 0.55, vignette: 0.4, warm: 0.1, contrast: 1.04 };

  // ---------- sets ----------
  // tower at dusk, road with the endless bus line
  const TW = skyScene(E, { elev: 2.5, azim: 235, sunI: 2.4, turbidity: 6, rayleigh: 2.2 }); TW.scene.fog = new THREE.Fog('#7d7486', 160, 1400);
  const TWR = tower(); TW.scene.add(TWR.group);
  const vac = signText('VACANCY', { w: 3.4, h: 0.8, color: '#3dff7a', bg: '#08160c', px: 140 }); vac.material.color.setScalar(2); vac.position.copy(TWR.sign.position); TW.scene.add(vac);
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ color: '#4a4744', roughness: 1 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; TW.scene.add(g);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(6000, 9), new THREE.MeshStandardMaterial({ color: '#232326', roughness: 0.85 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, 19); road.receiveShadow = true; TW.scene.add(road);
    const walk = new THREE.Mesh(new THREE.PlaneGeometry(40, 5.5), new THREE.MeshStandardMaterial({ color: '#8d877e', roughness: 0.9 })); walk.rotation.x = -Math.PI / 2; walk.position.set(0, 0.02, 11.8); walk.receiveShadow = true; TW.scene.add(walk);
    const dash = new THREE.InstancedMesh(new THREE.PlaneGeometry(3, 0.18), new THREE.MeshStandardMaterial({ color: '#d9d2b0', roughness: 0.7 }), 300); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    for (let i = 0; i < 300; i++) dash.setMatrixAt(i, m4.compose(V3(-40 + i * 7, 0.02, 19), q, V3(1, 1, 1))); TW.scene.add(dash);
    for (const x of [-9, 9]) { const l = new THREE.PointLight('#ffc27a', 30, 16, 1.6); l.position.set(x, 3, 11.5); TW.scene.add(l); } }
  const BUS_N = 26, buses = Array.from({ length: BUS_N }, () => { const b = bus(); b.group.rotation.y = Math.PI; TW.scene.add(b.group); return b; });
  const busLights = buses.map((b) => { const s = glowSprite('#fff2c8', 0.9); s.position.set(-6.9, 1.2, 0); b.group.add(s); return s; });

  // lobby
  const LOB = room(E, { w: 7, d: 6, h: 3.2, wall: '#e6d6bc', env: A.env.studio, sun: 1.8 }); const REC = reception(); REC.group.position.set(0, 0, -1.2); LOB.scene.add(REC.group);
  { const lamp = new THREE.PointLight('#ffd9a0', 8, 8, 1.6); lamp.position.set(0, 2.8, 0); LOB.scene.add(lamp); }

  // the endless corridor
  const COR = new THREE.Scene(); COR.background = new THREE.Color('#140d08'); COR.environment = A.env.studio; COR.environmentIntensity = 0.32; COR.fog = new THREE.Fog('#1c130c', 9, 70);
  const C = corridor({ n: 170, plates: 44 }); COR.add(C.group); COR.add(new THREE.HemisphereLight('#ffe8c8', '#3a2414', 0.5));
  { const k = new THREE.DirectionalLight('#ffe2b8', 1.2); k.position.set(-6, 9, 5); k.target.position.set(4, 0, -0.5); k.castShadow = true; k.shadow.mapSize.set(2048, 2048);
    const sc = k.shadow.camera; sc.left = -14; sc.right = 14; sc.top = 10; sc.bottom = -10; sc.far = 60; COR.add(k, k.target); }
  const G = guests(90); COR.add(G.group);
  const G2 = guests(90); COR.add(G2.group); { const gold = new THREE.Color('#ffd23f'); for (let i = 0; i < 90; i++) G2.group.children[0].setColorAt(i, gold); G2.group.children[0].instanceColor.needsUpdate = true; }
  const glow1 = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 2.05), new THREE.MeshBasicMaterial({ color: new THREE.Color('#e89a4a').multiplyScalar(0.75), toneMapped: false })); glow1.position.set(doorX(1), 1.04, -1.066); COR.add(glow1);
  const arcs = [1, 2, 3].map((n) => { const a = V3(doorX(n), 1.25, -0.25), b = V3(doorX(2 * n), 1.25, -0.25), c = a.clone().lerp(b, 0.5).setY(2.55);
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, c, b), 64, 0.025, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd23f').multiplyScalar(1.6), toneMapped: false }));
    COR.add(m); return m; });
  const plus = Array.from({ length: 12 }, () => { const s = signText('+1', { w: 0.6, h: 0.32, color: '#ffd23f', px: 160 }); s.material.depthTest = false; s.renderOrder = 40; COR.add(s); return s; });
  const lab = Array.from({ length: 4 }, () => { const s = signText('1 → 2', { w: 0.9, h: 0.24, color: '#ffffff', bg: '#1b1b1bcc', px: 150 }); s.material.depthTest = false; s.renderOrder = 41; COR.add(s); return s; });

  // ---------- people ----------
  const traveller = actor('rpm', { shirt: '#c0392b', pants: '#2c3440', skin: 0.85 }).hair('short', { color: '#1a120c', seed: 3 }).part('Beard', false);
  const manager = actor('rpm', { shirt: '#1d2230', pants: '#1d2230', skin: 0.95 }).face({ age: 0.35, stubble: 0.15, browColor: '#2a1d15' }).hair('neat', { color: '#2a1d15', seed: 7 }).part('Beard', false);
  const people = [traveller, manager];
  const suitcase = new THREE.Group(); { const b = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.55, 0.18, 4, 0.03), new THREE.MeshPhysicalMaterial({ color: '#2f6fb5', roughness: 0.4, clearcoat: 0.5 }));
    b.position.y = -0.3; b.castShadow = true; suitcase.add(b); const h = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.01, 8, 16, Math.PI), new THREE.MeshStandardMaterial({ color: '#222' })); h.position.y = -0.02; suitcase.add(h); }

  // ---------- emphasis ----------
  const H = (T, boost = 1) => { T.group.traverse((o) => { if (o.material) { o.material.depthTest = false; o.renderOrder = 50 + (o.renderOrder || 0); if (boost !== 1 && o.material.color) o.material.color.multiplyScalar(boost); } }); return T; };
  const infRooms = H(FX.bigText('∞ ROOMS', { height: 0.26, color: '#ffffff', depthColor: '#00000088' }), 2.2);
  const busCnt = H(FX.counter({ from: 0, to: 1e6, fmt: (v) => (v >= 999999 ? '∞ GUESTS' : `${Math.round(v).toLocaleString('en-US')} GUESTS`), height: 0.2, color: '#ffd23f', depthColor: '#00000088' }), 2.2);
  const endT = H(FX.bigText('Things Explained', { height: 0.42, color: '#ffffff', depthColor: '#00000088' }), 2.2);
  const times2 = H(FX.bigText('× 2', { height: 0.5, color: '#ffd23f', depthColor: '#00000099' }));
  const freeCnt = H(FX.bigText('∞ FREE ROOMS', { height: 0.22, color: '#3dff7a', depthColor: '#00000099' }));
  const eqA = H(FX.bigText('∞', { height: 0.62, color: '#ffffff', depthColor: '#00000099' })), eqB = H(FX.bigText('+ 1', { height: 0.5, color: '#ffd23f', depthColor: '#00000099' }));
  const eqC = H(FX.bigText('=', { height: 0.5, color: '#ffffff', depthColor: '#00000099' })), eqD = H(FX.bigText('∞', { height: 0.62, color: '#3dff7a', depthColor: '#00000099' }));
  const noProb = FX.stamp('NO PROBLEM', '#1f9d55', { w: 0.92 }); noProb.group.material.depthTest = false; noProb.group.renderOrder = 60;
  const sparks = Array.from({ length: 10 }, (_, i) => { const s = glowSprite(i % 2 ? '#3dff7a' : '#ffffff', 0.14); s.material.depthTest = false; s.renderOrder = 45; return s; });
  const huds = [infRooms, busCnt, endT, times2, freeCnt, eqA, eqB, eqC, eqD].map((h) => h.group);

  // ---------- helpers ----------
  const place = (scene, ...objs) => objs.forEach((o) => { const g = o.group || o.mesh || o; if (g.parent !== scene) scene.add(g); g.visible = true; });
  const hideAll = () => { people.forEach((p) => (p.group.visible = false)); [...huds, noProb.group, suitcase, ...sparks, ...plus, ...lab, ...arcs, glow1].forEach((o) => (o.visible = false));
    buses.forEach((b) => (b.group.visible = false)); TWR.sign.visible = true; vac.visible = false; TWR.sign.material.color.setScalar(2); C.door(1, 0); };
  const hud = (T, scene, x, y, z = -3) => { place(scene, T.group); camPin(T.group, cam, x, y, z); return T; };
  const R = (scene, look, focus) => E.render(scene, cam, { ...look, focus });
  const aimFrom = (pos, target, fov = 34) => { const o = pos.clone().sub(target), d = o.length(); return { target, dist: d, yaw: Math.atan2(o.x, o.z), pitch: Math.asin(-o.y / d), fov }; };
  const walk = (a, from, to, t0, t1, t, face = null) => { const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0))); a.group.position.copy(from).lerp(to, k);
    const dd = to.clone().sub(from); a.group.rotation.set(0, k < 1 || face === null ? Math.atan2(dd.x, dd.z) : face, 0); a.play(k > 0 && k < 1 ? 'walk' : 'idle', t); return k; };
  const holdCase = (a, scene, ry) => { suitcase.position.copy(a.at('RightHand')).add(V3(0, -0.04, 0)); suitcase.rotation.set(0, ry + Math.PI / 2, 0); place(scene, suitcase); };
  // guests: DOOR(n) = standing in front of room n, LANE(n) = stepped out into the corridor
  const DOOR = (n) => V3(doorX(n), 0, -0.55), LANE = (n) => V3(doorX(n), 0, 0.0);
  const hop = (a, b, k, h = 0.4) => { const p = a.clone().lerp(b, eio(k)); p.y += Math.sin(Math.PI * k) * h; return p; };
  const setG = (fn, GG = G, n = 90) => { G.group.visible = true; for (let i = 0; i < n; i++) { const r = fn(i); if (r) GG.set(i, r.p || r, r.s ?? 1); else GG.set(i, V3(0, -20, 0), 0.0001); } GG.commit(); };
  const noG2 = () => { G2.group.visible = false; };
  const face = (o) => o.quaternion.copy(cam.quaternion);
  const corCam = (xA, xB, lt, d, t, { dist = 4.4, yaw = -1.15, pitch = -0.08, y = 1.15, fov = 40 } = {}) =>
    shot(cam, { target: V3(xA, y, -0.5), dist, yaw, pitch, fov }, { target: V3(xB, y, -0.5), dist: dist * 0.96, yaw: yaw + 0.04, pitch, fov }, lt, d, t);
  const busesAt = (t, k) => buses.forEach((b, i) => { b.group.visible = true; b.group.position.set(16 + i * 13.5 + (1 - eo(k)) * 60, 0, 18.4 + (i % 2) * 0.1); busLights[i].material.opacity = 0.9; });

  // ===== L0 "Imagine a hotel | with infinite rooms, | and every single room | is full." tilt up the endless tower, then the sign
  const EYE = V3(10, 1.7, 46);
  add({ id: 'A01', at: 0, note: 'tower tilt-up into the haze', draw(lt, d, t, blit) { hideAll(); TW.aim(V3(0, 0, 10));
    const f = shot(cam, aimFrom(EYE, V3(0, 0.6, 9), 40), aimFrom(EYE.clone().add(V3(0, 0, 4)), V3(0, 260, 8), 40), lt, d, t);
    hud(infRooms, TW.scene, 0, 0.62, -3); infRooms.slam(eo(seg(t, Wd('infinite', 0) - 0.1, Wd('infinite', 0) + 0.25)));
    R(TW.scene, LOOK_TW, f); blit(); } });
  cue(Wd('infinite', 0) - 0.1, 'slam', { gain: 0.3 });
  add({ id: 'A02', at: Wd('every', 0) - 0.15, transition: { type: 'dissolve', dur: 0.25 }, note: 'NO VACANCY sign lights up', draw(lt, d, t, blit) { hideAll(); TW.aim(V3(6, 0, 10));
    const on = t > Wd('full', 0) - 0.05 ? 1 : (Math.sin(t * 40) > 0.6 ? 0.6 : 0.08); TWR.sign.material.color.setScalar(2 * on + 0.15);
    const sp = TWR.sign.position; const f = shot(cam, { target: sp.clone().add(V3(0, 0.3, 0)), dist: 12.5, yaw: -0.26, pitch: 0.05, fov: 36 }, { target: sp.clone().add(V3(0, 0.2, 0)), dist: 11, yaw: -0.18, pitch: 0.04, fov: 36 }, lt, d, t);
    R(TW.scene, LOOK_TW, f); blit(); } });
  cue(Wd('full', 0) - 0.05, 'thud', { gain: 0.35 });

  // ===== L1 "A new guest arrives." traveller with a suitcase walks up to the entrance
  add({ id: 'B01', at: cut(1), transition: { type: 'whip', dur: 0.3 }, note: 'guest arrives with suitcase', draw(lt, d, t, blit) { hideAll(); TW.aim(V3(1, 0, 12));
    place(TW.scene, traveller); traveller.carry('R'); const k = walk(traveller, V3(3.6, 0, 16.2), V3(1.0, 0, 11.4), cut(1) - 0.4, cut(2) + 0.4, t); traveller.carry(null);
    holdCase(traveller, TW.scene, traveller.group.rotation.y);
    const f = shot(cam, { target: V3(2.2, 2.0, 13.2), dist: 8.6, yaw: 0.62, pitch: 0.03, fov: 36 }, { target: V3(1.4, 2.2, 12.0), dist: 8.0, yaw: 0.5, pitch: 0.02, fov: 36 }, lt, d, t);
    R(TW.scene, LOOK_TW, f); blit(); } });

  // ===== L2 "The manager says, | no problem." lobby: guest at the desk, manager nods
  const lobby = (t, { nod = 0, talk = 0 } = {}) => { place(LOB.scene, traveller, manager);
    traveller.group.position.set(-0.15, 0, -0.42); traveller.group.rotation.set(0, Math.PI - 0.08, 0); traveller.carry('R').play('idle', t + 3); traveller.carry(null); holdCase(traveller, LOB.scene, Math.PI);
    manager.group.position.set(0.05, 0, -1.8); manager.group.rotation.set(0, 0.05, 0); manager.blend('idle', 'agree', nod, t).talk(talk, 0.7); manager.lookAt(traveller.at('Head'), 0.6); traveller.lookAt(manager.at('Head'), 0.5); };
  add({ id: 'C01', at: cut(2), transition: { type: 'dissolve', dur: 0.3 }, note: 'lobby: manager says no problem', draw(lt, d, t, blit) { hideAll();
    lobby(t, { nod: 0.85 * pulse(t, Wd('no', 2) - 0.2, cut(3) + 0.2), talk: pulse(t, Wd('says', 2), Wd('problem', 2) + 0.5) * 0.8 });
    const f = shot(cam, { target: V3(-0.12, 1.4, -1.1), dist: 5.3, yaw: 0.6, pitch: -0.05, fov: 34 }, { target: V3(-0.08, 1.45, -1.25), dist: 4.6, yaw: 0.5, pitch: -0.04, fov: 34 }, lt, d, t);
    hud(noProb, LOB.scene, 0, 0.62, -3); noProb.slam(seg(t, Wd('no', 2) - 0.05, Wd('no', 2) + 0.35));
    R(LOB.scene, LOOK_IN, f); blit(); } });
  cue(Wd('no', 2) - 0.05, 'slam', { gain: 0.3 });

  // ===== L3 "He asks every guest | to move one room up." the corridor: every door has a guest; they step out, +1 above each
  add({ id: 'D01', at: cut(3), transition: { type: 'whip', dur: 0.3 }, note: 'corridor full, +1 wave', draw(lt, d, t, blit) { hideAll(); noG2(); C.lamps(() => 0);
    const so = seg(t, Wd('move', 3) - 0.3, Wd('up', 3) + 0.3);
    setG((i) => DOOR(i + 1).lerp(LANE(i + 1), eio(Math.min(1, Math.max(0, so * 3 - i * 0.04)))));
    plus.forEach((s, i) => { s.visible = true; s.position.set(doorX(i + 1), 1.8, 0); face(s); s.scale.setScalar(Math.max(0.001, pop(seg(t, Wd('one', 3) - 0.2 + i * 0.07, Wd('one', 3) + 0.15 + i * 0.07)))); });
    const f = corCam(2.2, 3.4, lt, d, t, { dist: 4.6 }); R(COR, LOOK_C, f); blit(); } });
  cue(Wd('one', 3) - 0.2, 'pop', { gain: 0.25 });

  // ===== L4 "Room one goes to room two, | room two to room three, | forever." the hop wave
  const S4 = (i) => (i === 0 ? Wd('goes', 4) - 0.1 : i === 1 ? Wd('two', 4, 1) : Wd('forever', 4) - 0.35 + (i - 2) * 0.07);
  add({ id: 'E01', at: cut(4), transition: { type: 'dissolve', dur: 0.2 }, note: 'everyone hops one room up', draw(lt, d, t, blit) { hideAll(); noG2();
    C.lamps((n) => (n === 1 ? { k: seg(t, S4(0) + 0.3, S4(0) + 0.7) } : 0));
    setG((i) => hop(LANE(i + 1), DOOR(i + 2), seg(t, S4(i), S4(i) + 0.6)));
    [[0, '1 → 2', Wd('one', 4)], [1, '2 → 3', Wd('room', 4, 2)]].forEach(([i, s, t0], j) => { const L = lab[j]; L.userData.set(s); L.visible = t > t0 - 0.1; const gp = hop(LANE(i + 1), DOOR(i + 2), seg(t, S4(i), S4(i) + 0.6));
      L.position.set(gp.x, gp.y + 1.62, gp.z); face(L); L.scale.setScalar(Math.max(0.001, pop(seg(t, t0 - 0.1, t0 + 0.2)) * (1 - seg(t, Wd('forever', 4) - 0.2, Wd('forever', 4) + 0.1)))); });
    const f = shot(cam, { target: V3(1.6, 1.15, -0.5), dist: 4.4, yaw: -1.15, pitch: -0.08, fov: 40 }, { target: V3(14, 1.15, -0.5), dist: 4.2, yaw: -1.08, pitch: -0.08, fov: 40 }, lt, d, t, { hand: 0 });
    R(COR, LOOK_C, f); blit(); } });
  cue(S4(0), 'boing', { gain: 0.2 }); cue(S4(1), 'boing', { gain: 0.2 }); cue(Wd('forever', 4) - 0.35, 'zip', { gain: 0.28 });

  // ===== L5 "Now room one is empty, | and the new guest walks in." room 1 lamp green, door opens, the traveller walks in
  add({ id: 'F01', at: cut(5), transition: { type: 'dissolve', dur: 0.25 }, note: 'room 1 free, guest walks in', draw(lt, d, t, blit) { hideAll(); noG2();
    const inT = Wd('in', 5) + 0.5; C.lamps((n) => (n === 1 ? (t < inT ? 1 : { k: 1 - seg(t, inT, inT + 0.3) }) : 0)); setG((i) => DOOR(i + 2));
    const dk = eio(seg(t, Wd('walks', 5) - 0.5, Wd('walks', 5) + 0.2)); C.door(1, dk); glow1.visible = dk > 0;
    place(COR, traveller); traveller.carry('R');
    if (t < Wd('walks', 5) + 0.1) walk(traveller, V3(4.4, 0, 0.45), V3(0.05, 0, 0.1), cut(5) - 0.3, Wd('walks', 5) + 0.1, t);
    else walk(traveller, V3(0.05, 0, 0.1), V3(0.0, 0, -0.92), Wd('walks', 5) + 0.1, Wd('in', 5) + 0.8, t);
    traveller.carry(null); holdCase(traveller, COR, traveller.group.rotation.y);
    sparks.forEach((s, i) => { place(COR, s); const m = Wd('empty', 5), r = (t - m) * 0.9; s.position.set(doorX(1) + Math.cos(i * 2.1) * r * 0.4, 2.32 + r * 0.5 + Math.sin(i * 1.3) * 0.1, -0.9); s.material.opacity = t > m ? Math.max(0, 1 - (t - m) / 1.1) : 0; });
    const f = shot(cam, aimFrom(V3(-2.45, 1.6, 1.45), V3(0.7, 1.25, -0.75), 40), aimFrom(V3(-2.3, 1.55, 1.35), V3(0.3, 1.2, -0.85), 40), lt, d, t);
    R(COR, LOOK_C, f); blit(); } });
  cue(Wd('empty', 5) - 0.05, 'sparkle', { gain: 0.3 }); cue(Wd('walks', 5) - 0.4, 'pop', { gain: 0.2 });

  // ===== L6 "Then, | a bus arrives | with infinitely many new guests." an endless line of buses pulls up
  add({ id: 'G01', at: cut(6), transition: { type: 'whip', dur: 0.3 }, note: 'endless bus line', draw(lt, d, t, blit) { hideAll(); TW.aim(V3(20, 0, 18));
    busesAt(t, seg(t, cut(6) - 0.6, Wd('arrives', 6) + 1.2));
    const f = shot(cam, aimFrom(V3(7, 2.4, 27.5), V3(30, 2.6, 18.6), 36), aimFrom(V3(6, 2.0, 26.5), V3(34, 2.4, 18.6), 36), lt, d, t);
    hud(busCnt, TW.scene, 0, 0.66, -3); busCnt.at(Math.pow(seg(t, Wd('with', 6), Wd('infinitely', 6) + 0.3), 3)); busCnt.slam(eo(seg(t, Wd('bus', 6) - 0.1, Wd('bus', 6) + 0.2)));
    if (t > Wd('infinitely', 6) + 0.3) busCnt.slam(eo(seg(t, Wd('infinitely', 6) + 0.3, Wd('infinitely', 6) + 0.6)));
    R(TW.scene, LOOK_TW, f); blit(); } });
  cue(Wd('bus', 6) - 0.1, 'thud', { gain: 0.3 }); cue(Wd('infinitely', 6) + 0.3, 'slam', { gain: 0.32 });

  // ===== L7 "Still no problem." manager close, smiling nod
  add({ id: 'H01', at: cut(7), transition: { type: 'dissolve', dur: 0.25 }, note: 'manager: still no problem', draw(lt, d, t, blit) { hideAll();
    lobby(t + 9, { nod: 0.85 * pulse(t, cut(7), cut(8) + 0.1), talk: pulse(t, Wd('still', 7) - 0.1, Wd('problem', 7) + 0.5) * 0.8 });
    const hp = manager.at('Head'); const f = shot(cam, { target: hp.clone().add(V3(0, -0.12, 0)), dist: 1.9, yaw: 0.32, pitch: -0.02, fov: 32 }, { target: hp.clone().add(V3(0, -0.1, 0)), dist: 1.6, yaw: 0.22, pitch: -0.02, fov: 32 }, lt, d, t);
    hud(noProb, LOB.scene, 0, 0.7, -3); noProb.slam(seg(t, Wd('no', 7) - 0.05, Wd('no', 7) + 0.35));
    R(LOB.scene, LOOK_IN, f); blit(); } });
  cue(Wd('no', 7) - 0.05, 'slam', { gain: 0.3 });

  // ===== L8 "Everyone moves | to double their room number." x2, everyone steps out, n -> 2n labels
  const DBL = [['1 → 2', 1], ['2 → 4', 2], ['3 → 6', 3], ['4 → 8', 4]];
  const showLabs = (t, k, posOf) => DBL.forEach(([s, n], j) => { const L = lab[j]; L.userData.set(s); L.visible = true; const p = posOf(n - 1); L.position.set(p.x, p.y + 1.75, p.z - 0.25); face(L);
    L.scale.setScalar(Math.max(0.001, pop(seg(t, k + j * 0.12, k + 0.3 + j * 0.12)))); });
  add({ id: 'I01', at: cut(8), transition: { type: 'whip', dur: 0.3 }, note: 'x2: everyone steps out', draw(lt, d, t, blit) { hideAll(); noG2(); C.lamps(() => 0);
    const so = seg(t, Wd('moves', 8) - 0.2, Wd('double', 8) + 0.2); const P = (i) => DOOR(i + 1).lerp(LANE(i + 1), eio(Math.min(1, Math.max(0, so * 2.5 - i * 0.03))));
    setG(P); showLabs(t, Wd('number', 8) - 0.2, P); lab[0].visible = false;
    const f = shot(cam, aimFrom(V3(-2.3, 2.45, 1.4), V3(3.0, 1.1, -0.7), 48), aimFrom(V3(-2.0, 2.4, 1.35), V3(3.3, 1.05, -0.7), 48), lt, d, t);
    hud(times2, COR, 0, 0.62, -3); times2.slam(eo(seg(t, Wd('double', 8) - 0.1, Wd('double', 8) + 0.25)));
    R(COR, LOOK_C, f); blit(); } });
  cue(Wd('double', 8) - 0.1, 'slam', { gain: 0.32 });

  // ===== L9 "One goes to two, | two goes to four, | three goes to six." arcs n -> 2n, then everyone
  const S9 = (i) => (i === 0 ? Wd('one', 9) : i === 1 ? Wd('two', 9, 1) : i === 2 ? Wd('three', 9) : Wd('six', 9) + 0.25 + (i - 3) * 0.06);
  const P9 = (t, i) => hop(LANE(i + 1), DOOR(2 * (i + 1)), seg(t, S9(i), S9(i) + 0.75), 0.5 + 0.12 * i);
  add({ id: 'J01', at: cut(9), transition: { type: 'dissolve', dur: 0.2 }, note: 'arcs 1->2, 2->4, 3->6', draw(lt, d, t, blit) { hideAll(); noG2();
    C.lamps((n) => (n % 2 === 1 && n <= 180 ? { k: seg(t, S9(n - 1) + 0.4, S9(n - 1) + 0.7) } : 0));
    setG((i) => P9(t, i)); showLabs(t, cut(9) - 5, (i) => P9(t, i)); lab[3].visible = false;
    arcs.forEach((a, j) => { const k = seg(t, S9(j) - 0.15, S9(j) + 0.45); a.visible = k > 0; a.geometry.setDrawRange(0, Math.floor(k * 64) * 8 * 6); });
    const f = shot(cam, aimFrom(V3(-2.0, 2.4, 1.35), V3(3.3, 1.05, -0.7), 48), aimFrom(V3(-1.6, 2.5, 1.35), V3(5.6, 1.0, -0.7), 48), lt, d, t);
    R(COR, LOOK_C, f); blit(); } });
  cue(S9(0), 'boing', { gain: 0.2 }); cue(S9(1), 'boing', { gain: 0.2 }); cue(S9(2), 'boing', { gain: 0.2 }); cue(Wd('six', 9) + 0.25, 'zip', { gain: 0.25 });

  // ===== L10 "Now every odd room is empty, | and there are infinitely many of them." odd lamps go green down the corridor; the bus guests pour in
  add({ id: 'K01', at: cut(10), transition: { type: 'dissolve', dur: 0.25 }, note: 'odd rooms green, infinitely many', draw(lt, d, t, blit) { hideAll();
    const g0 = Wd('odd', 10) - 0.2, f0 = Wd('many', 10);
    const fill = (n) => Math.min(1, Math.max(0, (t - f0) * 9 - (n - 1) / 2) / 1.0);
    C.lamps((n) => (n % 2 ? (fill(n) > 0.9 ? 0 : t > g0 + n * 0.012 ? 1 : 0) : 0));
    setG((i) => DOOR(2 * (i + 1)));
    G2.group.visible = true; for (let i = 0; i < 90; i++) { const n = 2 * i + 1, k = fill(n); G2.set(i, k > 0 ? V3(doorX(n), 0, -0.55 + (1 - eo(k)) * 0.5) : V3(0, -20, 0), k > 0 ? pop(k) : 0.0001); } G2.commit();
    const f = shot(cam, { target: V3(3, 1.1, -0.5), dist: 4.8, yaw: -1.2, pitch: -0.1, fov: 44 }, { target: V3(22, 1.1, -0.5), dist: 4.6, yaw: -1.16, pitch: -0.08, fov: 44 }, lt, d, t);
    hud(freeCnt, COR, 0, 0.66, -3); freeCnt.slam(eo(seg(t, Wd('infinitely', 10) - 0.1, Wd('infinitely', 10) + 0.25)));
    R(COR, LOOK_C, f); blit(); } });
  cue(Wd('odd', 10) - 0.2, 'sparkle', { gain: 0.28 }); cue(Wd('infinitely', 10) - 0.1, 'slam', { gain: 0.3 });

  // ===== L11 "The hotel is always full, | and it always has room." the sign flips between NO VACANCY and VACANCY
  add({ id: 'L01', at: cut(11), transition: { type: 'whip', dur: 0.3 }, note: 'sign flips NO VACANCY / VACANCY', draw(lt, d, t, blit) { hideAll(); TW.aim(V3(4, 0, 10));
    const sw = Wd('room', 11) - 0.1, flick = t > sw - 0.5 && t < sw ? Math.sin(t * 50) > 0 : t >= sw;
    TWR.sign.visible = !flick; vac.visible = flick;
    const sp = TWR.sign.position; const f = shot(cam, { target: sp.clone().add(V3(-0.6, 1.4, 0)), dist: 15, yaw: -0.36, pitch: 0.06, fov: 36 }, { target: sp.clone().add(V3(0, 0.35, 0)), dist: 11.5, yaw: -0.24, pitch: 0.04, fov: 36 }, lt, d, t);
    R(TW.scene, LOOK_TW, f); blit(); } });
  cue(Wd('full', 11) - 0.05, 'thud', { gain: 0.3 }); cue(Wd('room', 11) - 0.1, 'sparkle', { gain: 0.32 });

  // ===== L12 "Because infinity plus one | is still infinity." the equation builds over the blurred corridor
  add({ id: 'M01', at: cut(12), transition: { type: 'dissolve', dur: 0.3 }, note: 'infinity + 1 = infinity', draw(lt, d, t, blit) { hideAll(); noG2(); C.lamps(() => 0); setG((i) => DOOR(i + 1));
    const f = shot(cam, { target: V3(4, 1.3, -0.6), dist: 4.6, yaw: -1.18, pitch: -0.04, fov: 40 }, { target: V3(6, 1.3, -0.6), dist: 4.4, yaw: -1.12, pitch: -0.04, fov: 40 }, lt, d, t);
    hud(eqA, COR, -0.2, 0.5, -3); eqA.slam(eo(seg(t, Wd('infinity', 12) - 0.1, Wd('infinity', 12) + 0.2)));
    hud(eqB, COR, 0.24, 0.48, -3); eqB.slam(eo(seg(t, Wd('plus', 12) - 0.05, Wd('one', 12) + 0.15)));
    hud(eqC, COR, -0.22, 0.02, -3); eqC.slam(eo(seg(t, Wd('is', 12) - 0.1, Wd('is', 12) + 0.15)));
    hud(eqD, COR, 0.18, 0.04, -3); eqD.slam(eo(seg(t, Wd('infinity', 12, 1) - 0.15, Wd('infinity', 12, 1) + 0.2)));
    R(COR, { ...LOOK_C, aperture: 0.008, maxblur: 0.02 }, 1.2); blit(); } });
  cue(Wd('infinity', 12) - 0.1, 'slam', { gain: 0.28 }); cue(Wd('plus', 12) - 0.05, 'pop', { gain: 0.25 }); cue(Wd('infinity', 12, 1) - 0.15, 'slam', { gain: 0.32 });

  // ===== L13 "If you want more paradoxes ... | Things Explained." crane up the endless tower, title
  add({ id: 'N01', at: cut(13), transition: { type: 'dissolve', dur: 0.35 }, note: 'end: crane up the tower + title', draw(lt, d, t, blit) { hideAll(); TW.aim(V3(0, 0, 10));
    const k = eio(lt / d), eye = V3(10, lerp(1.8, 60, k), lerp(46, 70, k)), tg = V3(0, lerp(0.6, 420, k), 8);
    const f = shot(cam, aimFrom(eye, tg, 40), aimFrom(eye, tg, 40), lt, d, t);
    hud(endT, TW.scene, 0, 0.6, -5.2); endT.slam(eo(seg(t, Wd('things', 13) - 0.15, Wd('things', 13) + 0.2)));
    R(TW.scene, LOOK_TW, f); blit(); } });
  cue(Wd('things', 13) - 0.15, 'slam', { gain: 0.3 });
}
