// "The Ship of Theseus" - Things Explained paradox reel (voice: data/voiceover.mp3).
// A plank-built ship at sunrise; planks rot and get replaced one by one; a second ship rebuilt from the old planks on the
// beach; then the same question asked about a person (cells replaced, you ten years ago).
import * as THREE from 'three';
import { add, cue, cut, Wd, V3, eio, eo, ei, seg, pulse, lerp } from './core/timeline.js';
import { actor, ACTOR_MODELS } from './core/actors.js';
import { shot } from './core/camera.js';
import { nameTag } from './core/devices.js';
import { room } from './core/rooms.js';
import * as FX from './core/fx.js';
import { glowSprite } from './core/materials.js';
import { A } from './core/assets.js';
import { ocean, skyScene, camPin, pop, rnd } from './px_kit.js';
import { ship, loosePlank, plankPile, shore, cradle } from './theseus_props.js';

export const PRELOAD = { hdri: { sunrise: 'assets/hdri/blouberg_sunrise_2_1k.hdr', studio: 'assets/hdri/studio_small_09_2k.hdr' },
  models: { rpm: ACTOR_MODELS.rpm, xbot: ACTOR_MODELS.xbot, soldier: ACTOR_MODELS.soldier, michelle: ACTOR_MODELS.michelle } };

export async function buildShots(E) {
  const cam = E.camera(34); cam.far = 9000; cam.updateProjectionMatrix();
  const LOOK = { exposure: 0.5, aperture: 0.0005, maxblur: 0.006, bloom: 0.16, bloomThreshold: 0.85, ao: 0.45, vignette: 0.32, warm: 0.1, grain: 0.02 };
  const LOOK_IN = { aperture: 0.0016, maxblur: 0.009, bloom: 0.1, bloomThreshold: 0.9, ao: 0.6, vignette: 0.32, warm: 0.12 };

  // ---------- sets ----------
  const SEA = skyScene(E, { elev: 6, azim: 63 }); const O1 = ocean({ amp: 1 }); SEA.scene.add(O1.mesh);
  const BCH = skyScene(E, { elev: 9, azim: 63 }); const O2 = ocean({ amp: 0.45 }); O2.mesh.position.y = -0.08; BCH.scene.add(O2.mesh);
  const sand = shore(); BCH.scene.add(sand); const crad = cradle(); crad.position.set(0, 0.3, -6); BCH.scene.add(crad);
  const pile = plankPile(80); pile.group.position.set(-6.2, 0.3, -2.6); BCH.scene.add(pile.group);
  const RM = room(E, { w: 6, d: 5, h: 2.8, wall: '#9cc7e4', env: A.env.studio });

  // ---------- ships ----------
  const SA = ship(), SB = ship(); SB.all({ age: 0 }).apply();
  const hero = SA.planks.findIndex((p) => p.side === 1 && p.r === 7 && p.j === 12);
  const order = SA.planks.map((_, i) => i).sort((a, b) => rnd(a * 3.1) - rnd(b * 3.1));        // random replacement order
  const rank = new Array(SA.N); order.forEach((i, k) => (rank[i] = k));
  const buildOrder = SB.planks.map((_, i) => i).sort((a, b) => (SB.planks[a].r - SB.planks[b].r) * 100 + (Math.abs(SB.planks[a].j - 7) - Math.abs(SB.planks[b].j - 7)) + (rnd(a) - rnd(b)) * 0.5);
  const brank = new Array(SB.N); buildOrder.forEach((i, k) => (brank[i] = k));
  const newPl = loosePlank('#c98f55'), fly = Array.from({ length: 6 }, () => loosePlank('#5b4b3b'));
  const shipX = (t) => -8 + t * 0.55;
  const float = (S, O, x, z, t, heading = 0, sink = 0.55) => { const h = O.height(x, z, t), hx = O.height(x + 2.5, z, t) - O.height(x - 2.5, z, t), hz = O.height(x, z + 1.2, t) - O.height(x, z - 1.2, t);
    S.group.position.set(x, h * 0.55 - sink, z); S.group.rotation.set(-hz * 0.25, heading, hx * 0.12); };
  const sunAt = (set, p) => set.aim(p);

  // ---------- people ----------
  const worker = actor('rpm', { shirt: '#7a5a3a', pants: '#3a3a3a', skin: 0.85 }).hair('short', { color: '#1a120c', seed: 4 });
  const you = actor('rpm', { shirt: '#2f6fb5', pants: '#2c3440', skin: 0.95 }).hair('neat', { color: '#2a1d15', seed: 2 }).part('Beard', false);
  const old = actor('rpm', { shirt: '#2f6fb5', pants: '#2c3440', skin: 0.92 }).face({ age: 0.7, stubble: 0.5, browColor: '#6a6460' }).hair('neat', { color: '#7d7670', seed: 2 }).part('Beard', false);
  const people = [worker, you, old];
  const mini = ship(); mini.group.scale.setScalar(0.055); mini.all({ age: 0.6 }).apply(); mini.finished(true);
  const table = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: '#6b4a32', roughness: 0.5 }); const top = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.7), m); top.position.y = 0.78; top.castShadow = top.receiveShadow = true; table.add(top);
    for (const [x, z] of [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.78, 0.05), m); l.position.set(x, 0.39, z); l.castShadow = true; table.add(l); } }
  table.position.set(0.9, 0, -1.2); RM.scene.add(table); mini.group.position.set(0.9, 0.81, -1.2); mini.group.rotation.y = 0.5; RM.scene.add(mini.group);
  // cells: glow points spread along the body's bones
  const PAIRS = [['Hips', 'Spine'], ['Spine', 'Neck'], ['Neck', 'Head'], ['LeftShoulder', 'LeftArm'], ['LeftArm', 'LeftForeArm'], ['LeftForeArm', 'LeftHand'], ['RightShoulder', 'RightArm'], ['RightArm', 'RightForeArm'],
    ['RightForeArm', 'RightHand'], ['LeftUpLeg', 'LeftLeg'], ['LeftLeg', 'LeftFoot'], ['RightUpLeg', 'RightLeg'], ['RightLeg', 'RightFoot'], ['Hips', 'LeftUpLeg'], ['Hips', 'RightUpLeg'], ['Spine', 'Spine']];
  const cells = Array.from({ length: 220 }, (_, i) => { const s = glowSprite('#ffb347', 0.06); s.material.depthTest = false; s.renderOrder = 35; RM.scene.add(s);
    const pr = PAIRS[i % PAIRS.length]; const w = pr[0] === 'Spine' && pr[1] === 'Spine' ? 0.16 : pr[0].includes('Spine') || pr[1] === 'Spine' ? 0.13 : 0.05;
    return { s, a: pr[0], b: pr[1], k: rnd(i + 0.3), off: V3((rnd(i + 1) - 0.5) * 2 * w, (rnd(i + 2) - 0.5) * 0.06, (rnd(i + 3) - 0.5) * w), sw: rnd(i + 4) }; });
  const OLDC = new THREE.Color('#ffb347'), NEWC = new THREE.Color('#5fd8ff');

  // ---------- emphasis ----------
  const yrs = FX.counter({ from: 0, to: 100, fmt: (v) => `${Math.round(v)} YEARS`, height: 0.2, color: '#ffffff', depthColor: '#00000088' });
  const orig = FX.counter({ from: SA.N, to: 0, fmt: (v) => `${Math.round(v)}`, height: 0.3, color: '#ffd28a', depthColor: '#00000088' });
  const origL = FX.bigText('ORIGINAL PLANKS', { height: 0.13, color: '#ffffff', depthColor: '#00000088' });
  const built = FX.counter({ from: 0, to: SB.N, fmt: (v) => `${Math.round(v)} OLD PLANKS`, height: 0.16, color: '#ffffff', depthColor: '#00000088' });
  const qm = FX.bigText('?', { height: 0.5, color: '#ffffff', depthColor: '#00000088' }), qm2 = FX.bigText('?', { height: 0.5, color: '#ffffff', depthColor: '#00000088' });
  const two = FX.bigText('2 SHIPS', { height: 0.2, color: '#ffffff', depthColor: '#00000088' });
  const tagA = nameTag('HISTORY', { color: '#1f6fd6', w: 1.4 }), tagB = nameTag('ORIGINAL WOOD', { color: '#b5542a', w: 1.9 });
  const tagY1 = nameTag('2016', { color: '#1f6fd6', w: 0.5 }), tagY2 = nameTag('2026', { color: '#c0392b', w: 0.5 });
  const ten = FX.bigText('10 YEARS LATER', { height: 0.12, color: '#ffffff', depthColor: '#00000088' });
  const endT = FX.bigText('Things Explained', { height: 0.42, color: '#ffffff', depthColor: '#00000088' });
  const huds = [yrs, orig, origL, built, qm, qm2, two, ten, endT].map((h) => h.group);
  huds.forEach((g) => g.traverse((o) => { if (o.material) { o.material.depthTest = false; o.material.color.setScalar(2.2); o.renderOrder = 50 + (o.renderOrder || 0); } }));   // x2.2: survives the post tone-map at exposure 0.5

  // ---------- helpers ----------
  const place = (scene, ...objs) => objs.forEach((o) => { const g = o.group || o; if (g.parent !== scene) scene.add(g); g.visible = true; });
  const hideAll = () => { people.forEach((p) => (p.group.visible = false)); [...huds, newPl, ...fly, tagA.group, tagB.group, tagY1.group, tagY2.group].forEach((o) => (o.visible = false));
    cells.forEach((c) => (c.s.visible = false)); };
  const hud = (T, scene, x, y, z = -3) => { place(scene, T.group); camPin(T.group, cam, x, y, z); return T; };
  const R = (scene, look, focus) => E.render(scene, cam, { ...look, focus });
  const tick = (t) => { O1.update(t); O2.update(t); SA.update(t); SB.update(t, 0.9); };
  const sea = (t) => { tick(t); place(SEA.scene, SA); float(SA, O1, shipX(t), 0, t); sunAt(SEA, SA.group.position); return SA.group.position.clone(); };
  // plank state of ship A at time t (hero replaced in L1, everything else replaced during L2)
  const T1 = cut(2) + 0.25, T2 = Wd('left', 2) - 0.1;
  const stateA = (t) => { SA.planks.forEach((p, i) => { if (i === hero) return; const ti = lerp(T1, T2, rank[i] / SA.N); p.age = eo(seg(t, ti, ti + 0.18)); p.rot = 0; p.out = 0; p.vis = 1; }); };
  const heroState = (t) => { const p = SA.planks[hero], tr = Wd('replaced', 1); const tn = Wd('brand', 1);
    p.rot = seg(t, cut(1) + 0.2, Wd('rots', 1) + 0.4); p.out = 1.6 * ei(seg(t, tr - 0.05, tr + 0.75)); p.age = 0;
    if (t > tn + 0.55) { p.rot = 0; p.out = 0; p.age = 1; } return { tr, tn }; };
  const planksOf = (t) => { stateA(t); heroState(t); SA.apply(); };

  // ===== L0 "Imagine a wooden ship | that sails for a hundred years." wide: the ship on the sea at sunrise
  add({ id: 'A01', at: 0, note: 'ship at sunrise + 100 years', draw(lt, d, t, blit) { hideAll(); const p = sea(t); planksOf(0); SA.finished(true);
    const f = shot(cam, { target: p.clone().add(V3(0.5, 2.6, 0)), dist: 22, yaw: 0.95, pitch: -0.08, fov: 34 }, { target: p.clone().add(V3(0.5, 2.4, 0)), dist: 17, yaw: 0.75, pitch: -0.06, fov: 34 }, lt, d, t);
    const k = seg(t, Wd('hundred', 0) - 0.15, Wd('years', 0) + 0.4); hud(yrs, SEA.scene, 0, 0.62, -3); yrs.at(eo(k)); yrs.slam(eo(seg(t, Wd('hundred', 0) - 0.15, Wd('hundred', 0) + 0.2)));
    R(SEA.scene, LOOK, f); blit(); } });
  cue(Wd('hundred', 0) - 0.15, 'slam', { gain: 0.3 });

  // ===== L1 "Every time a plank rots, | it's replaced | with a brand new one." close on one plank: rots, falls out, new one slides in
  add({ id: 'B01', at: cut(1), transition: { type: 'dissolve', dur: 0.3 }, note: 'one plank rots, replaced', draw(lt, d, t, blit) { hideAll(); sea(t); planksOf(t);
    const { tn } = heroState(t); SA.apply();
    const hw = SA.plankWorld(hero), n = SA.planks[hero].n.clone().transformDirection(SA.group.matrixWorld);
    const side = n.clone().setY(0).normalize(), yaw = Math.atan2(side.x, side.z);
    const f = shot(cam, { target: hw.clone().add(V3(0, 0.1, 0)), dist: 5.2, yaw: yaw + 0.5, pitch: -0.1, fov: 30 }, { target: hw.clone().add(V3(0, 0.05, 0)), dist: 4.0, yaw: yaw + 0.38, pitch: -0.08, fov: 30 }, lt, d, t);
    const k = eo(seg(t, tn - 0.05, tn + 0.5)); if (t > tn - 0.05 && t <= tn + 0.55) { place(SEA.scene, newPl); SA.group.updateMatrixWorld(true);
      const m = SA.plankMatrix(hero, (1 - k) * 1.4).premultiply(SA.group.matrixWorld); m.decompose(newPl.position, newPl.quaternion, newPl.scale); }
    R(SEA.scene, { ...LOOK, exposure: 0.72, aperture: 0.0012 }, f); blit(); } });
  cue(Wd('replaced', 1) - 0.05, 'thud', { gain: 0.35 }); cue(Wd('brand', 1) - 0.05, 'zip', { gain: 0.25 }); cue(Wd('brand', 1) + 0.45, 'pop', { gain: 0.3 });

  // ===== L2 "Until one day, | not a single original piece | is left." time-lapse: every plank replaced, counter to 0
  add({ id: 'B02', at: cut(2), transition: { type: 'dissolve', dur: 0.25 }, note: 'all planks replaced, counter', draw(lt, d, t, blit) { hideAll(); const p = sea(t); planksOf(t);
    const f = shot(cam, { target: p.clone().add(V3(0, 1.6, 0)), dist: 13, yaw: 1.35, pitch: -0.12, fov: 34 }, { target: p.clone().add(V3(0, 1.7, 0)), dist: 12, yaw: 0.6, pitch: -0.1, fov: 34 }, lt, d, t);
    const left = SA.planks.filter((q, i) => i !== hero && q.age < 0.5).length;
    hud(orig, SEA.scene, 0, 0.66, -3); orig.set(`${left}`); orig.slam(eo(seg(t, cut(2) + 0.1, cut(2) + 0.4)) * (1 + 0.15 * pulse(t, Wd('left', 2), Wd('left', 2) + 0.35)));
    hud(origL, SEA.scene, 0, 0.47, -3); origL.slam(eo(seg(t, cut(2) + 0.2, cut(2) + 0.5)));
    R(SEA.scene, LOOK, f); blit(); } });
  cue(Wd('left', 2) - 0.05, 'slam', { gain: 0.3 });

  // ===== L3 "So, | is it still the same ship?" low hero shot from the water, question mark
  add({ id: 'C01', at: cut(3), transition: { type: 'dissolve', dur: 0.3 }, note: 'low hero, ?', draw(lt, d, t, blit) { hideAll(); const p = sea(t); planksOf(t);
    const f = shot(cam, { target: p.clone().add(V3(2.2, 2.6, 0)), dist: 9.5, yaw: 1.05, pitch: 0.12, fov: 34 }, { target: p.clone().add(V3(2.2, 2.8, 0)), dist: 8.2, yaw: 0.9, pitch: 0.16, fov: 34 }, lt, d, t);
    hud(qm, SEA.scene, 0, 0.55, -3.2); qm.slam(eo(seg(t, Wd('ship', 3) - 0.1, Wd('ship', 3) + 0.25)));
    R(SEA.scene, LOOK, f); blit(); } });
  cue(Wd('ship', 3) - 0.1, 'boing', { gain: 0.25 });

  // ===== beach: ship B on a cradle, the pile of old planks, a worker
  const beach = (t, k) => { tick(t); place(BCH.scene, SB); SB.group.position.set(0, 0.82, -6); SB.group.rotation.set(0, 0.25, 0);
    const nb = Math.floor(k * SB.N); SB.planks.forEach((p, i) => { const r = brank[i]; p.vis = r < nb ? Math.min(1, pop(Math.min(1, (nb - r) / 6))) : 0; p.age = 0; p.out = 0; p.rot = 0; });
    SB.apply(); SB.finished(k >= 0.999); pile.take(Math.min(0.92, k * 0.95));
    worker.group.position.set(-4.4, 0.3, -1.4); worker.group.rotation.set(0, 2.3, 0); place(BCH.scene, worker); worker.play('idle', t + 2);
    // the ship anchored out in the bay
    place(BCH.scene, SA); float(SA, O2, 14, 38, t, -0.3, 0.6); sunAt(BCH, V3(0, 0, -4)); };
  const BUILD0 = Wd('rebuilt', 5) - 0.1, BUILD1 = Wd('piece', 5, 1) + 0.45;

  // ===== L4 "Now here's the twist." whip to the beach: the pile of old planks
  add({ id: 'D01', at: cut(4), transition: { type: 'whip', dur: 0.3 }, note: 'pile of old planks on the beach', draw(lt, d, t, blit) { hideAll(); planksOf(t); beach(t, 0);
    const pp = pile.group.position; const f = shot(cam, { target: pp.clone().add(V3(0.4, 0.4, 0)), dist: 4.2, yaw: 0.35, pitch: -0.3, fov: 32 }, { target: pp.clone().add(V3(0.3, 0.35, 0)), dist: 3.3, yaw: 0.25, pitch: -0.26, fov: 32 }, lt, d, t);
    R(BCH.scene, { ...LOOK, aperture: 0.001 }, f); blit(); } });
  cue(cut(4) + 0.05, 'zip', { gain: 0.25 });

  // ===== L5 "Someone collected | every old plank | and rebuilt the original ship, | piece by piece." ship B grows plank by plank
  add({ id: 'D02', at: cut(5), transition: { type: 'dissolve', dur: 0.25 }, note: 'rebuild ship B from the old planks', draw(lt, d, t, blit) { hideAll(); planksOf(t);
    const k = eio(seg(t, BUILD0, BUILD1)); beach(t, k);
    // a few planks fly from the pile to their spot
    SB.group.updateMatrixWorld(true); const nb = k * SB.N;
    fly.forEach((m, j) => { const target = Math.floor(nb) + 4 + j * 9; const id = buildOrder[target]; if (id === undefined || k <= 0 || k >= 1) return;
      const u = ((nb + 4 + j * 9) - target) % 1; const from = pile.group.position.clone().add(V3(0, 0.3, 0)), M = SB.plankMatrix(id, 0).premultiply(SB.group.matrixWorld);
      M.decompose(m.position, m.quaternion, m.scale); const to = m.position.clone(); const a = 1 - (j / 6 + (1 - u)) % 1; m.position.copy(from).lerp(to, a); m.position.y += Math.sin(a * Math.PI) * 1.5; place(BCH.scene, m); });
    const f = shot(cam, { target: V3(-1.2, 1.6, -5), dist: 14, yaw: 0.75, pitch: -0.24, fov: 34 }, { target: V3(-0.9, 1.5, -5.2), dist: 12, yaw: 0.55, pitch: -0.2, fov: 34 }, lt, d, t);
    hud(built, BCH.scene, 0, 0.64, -3); built.at(k); built.slam(eo(seg(t, Wd('every', 5) - 0.1, Wd('every', 5) + 0.25)));
    R(BCH.scene, LOOK, f); blit(); } });
  cue(Wd('every', 5) - 0.1, 'pop', { gain: 0.3 }); for (let k = 0; k < 6; k++) cue(lerp(BUILD0, BUILD1, k / 6) + 0.2, 'thud', { gain: 0.12 });

  // ===== two ships at sea: A (new wood) and B (old wood), side by side
  const twoShips = (t) => { tick(t); planksOf(t); place(SEA.scene, SA, SB); SB.planks.forEach((p) => { p.vis = 1; p.age = 0; p.out = 0; p.rot = 0; }); SB.apply(); SB.finished(true);
    const x = shipX(t); float(SA, O1, x, -3.2, t); float(SB, O1, x - 5, 3.4, t + 0.7); sunAt(SEA, V3(x - 2.5, 0, 0)); return V3(x - 2.5, 0, 0); };

  // ===== L6 "Now there are two ships." 3/4 view, new ship in front, old ship behind
  const V2 = (p) => [{ target: p.clone().add(V3(0, 2.6, 0)), dist: 30, yaw: 0.95, pitch: -0.08, fov: 34 }, { target: p.clone().add(V3(0, 2.5, 0)), dist: 26, yaw: 0.82, pitch: -0.07, fov: 34 }];
  const above = (S, dy = 8.4) => S.group.position.clone().add(V3(0.4, dy, 0));
  add({ id: 'E01', at: cut(6), transition: { type: 'dissolve', dur: 0.3 }, note: 'two ships side by side', draw(lt, d, t, blit) { hideAll(); const p = twoShips(t);
    const f = shot(cam, ...V2(p), lt, d, t);
    hud(two, SEA.scene, 0, 0.66, -3); two.slam(eo(seg(t, Wd('two', 6) - 0.1, Wd('two', 6) + 0.25)));
    R(SEA.scene, LOOK, f); blit(); } });
  cue(Wd('two', 6) - 0.1, 'slam', { gain: 0.3 });

  // ===== L7 "Which one is the real one?" a ? pops over each ship
  add({ id: 'E02', at: cut(7), note: 'which is real', draw(lt, d, t, blit) { hideAll(); const p = twoShips(t);
    const [a, b] = V2(p); const f = shot(cam, { ...b, dist: 25, yaw: 0.78 }, { ...b, dist: 23, yaw: 0.7 }, lt, d, t);
    place(SEA.scene, qm, qm2); [[qm, SA, 0], [qm2, SB, 0.2]].forEach(([q, S, o]) => { q.group.position.copy(above(S, 4.6)); q.group.quaternion.copy(cam.quaternion); q.group.scale.setScalar(1);
      q.slam(eo(seg(t, Wd('real', 7) - 0.1 + o, Wd('real', 7) + 0.2 + o))); q.group.scale.multiplyScalar(4); });
    R(SEA.scene, LOOK, f); blit(); } });
  cue(Wd('real', 7) - 0.1, 'boing', { gain: 0.22 });

  // ===== L8 "The one with the history, | or the one | with the original wood?" tags over each ship
  add({ id: 'E03', at: cut(8), transition: { type: 'dissolve', dur: 0.25 }, note: 'history vs original wood', draw(lt, d, t, blit) { hideAll(); const p = twoShips(t);
    const [a, b] = V2(p); const f = shot(cam, { ...b, dist: 23, yaw: 0.7 }, { ...b, dist: 22, yaw: 0.62 }, lt, d, t);
    place(SEA.scene, tagA, tagB); tagA.group.position.copy(above(SA, 3.4).lerp(p, 0.4)).setY(above(SA, 3.4).y); tagA.show(pop(seg(t, Wd('history', 8) - 0.3, Wd('history', 8) + 0.1)), cam); tagA.group.scale.multiplyScalar(2.1);
    tagB.group.position.copy(above(SB, 3.4).lerp(p, 0.4)).setY(above(SB, 3.4).y); tagB.show(pop(seg(t, Wd('original', 8) - 0.3, Wd('original', 8) + 0.1)), cam); tagB.group.scale.multiplyScalar(2.1);
    R(SEA.scene, LOOK, f); blit(); } });
  cue(Wd('history', 8) - 0.3, 'pop', { gain: 0.3 }); cue(Wd('original', 8) - 0.3, 'pop', { gain: 0.3 });

  // ===== L9 "And this isn't just about boats." flip to a room: a model ship on a table, then you
  add({ id: 'F01', at: cut(9), transition: { type: 'flip', dur: 0.35 }, note: 'room: model ship -> you', draw(lt, d, t, blit) { hideAll(); mini.update(t, 0.5);
    you.group.position.set(-0.2, 0, -1.4); you.group.rotation.set(0, 0.35, 0); place(RM.scene, you); you.play('idle', t);
    const m = mini.group.position.clone().add(V3(0, 0.18, 0)), h = you.at('Head');
    const f = shot(cam, { target: m, dist: 1.2, yaw: 0.25, pitch: -0.25, fov: 30 }, { target: m.clone().lerp(h, 0.55), dist: 2.6, yaw: 0.15, pitch: -0.05, fov: 32 }, lt, d, t);
    R(RM.scene, LOOK_IN, f); blit(); } });
  cue(cut(9) + 0.05, 'zip', { gain: 0.22 });

  // ===== L10 "Many of the cells in your body | are replaced | over the years." cells glow and swap colour, one by one
  add({ id: 'F02', at: cut(10), transition: { type: 'dissolve', dur: 0.25 }, note: 'cells replaced', draw(lt, d, t, blit) { hideAll();
    you.group.position.set(-0.2, 0, -1.4); you.group.rotation.set(0, 0.15, 0); place(RM.scene, you); you.play('idle', t);
    const c0 = Wd('cells', 10) - 0.2, c1 = Wd('replaced', 10), c2 = Wd('years', 10) + 0.4;
    cells.forEach((c, i) => { const A1 = you.at(c.a), B1 = you.at(c.b); c.s.position.copy(A1).lerp(B1, c.k).add(c.off); c.s.visible = true;
      const on = pop(seg(t, c0 + c.sw * 0.5, c0 + c.sw * 0.5 + 0.3)); const ts = lerp(c1, c2, c.sw); const sw = seg(t, ts, ts + 0.15);
      c.s.material.color.copy(OLDC).lerp(NEWC, sw); c.s.material.opacity = Math.min(1, on) * (0.85 + 0.6 * pulse(t, ts, ts + 0.3)); c.s.scale.setScalar(0.06 * (1 + 0.8 * pulse(t, ts, ts + 0.3))); });
    const h = you.at('Spine'); const f = shot(cam, { target: h.clone().add(V3(0, 0.1, 0)), dist: 3.6, yaw: 0.2, pitch: -0.04, fov: 34 }, { target: h.clone().add(V3(0, 0.15, 0)), dist: 3.1, yaw: 0.1, pitch: -0.03, fov: 34 }, lt, d, t);
    R(RM.scene, { ...LOOK_IN, exposure: 0.75, bloom: 0.35, bloomThreshold: 0.6 }, f); blit(); } });
  cue(Wd('cells', 10) - 0.2, 'sparkle', { gain: 0.3 }); cue(Wd('replaced', 10), 'sparkle', { gain: 0.25 });

  // ===== L11 "So, | are you still the same person | you were ten years ago?" you (2016) vs you (2026)
  add({ id: 'G01', at: cut(11), transition: { type: 'dissolve', dur: 0.25 }, note: 'you then vs now', draw(lt, d, t, blit) { hideAll();
    you.group.position.set(-1.95, 0, -0.9); you.group.rotation.set(0, 0.2, 0); place(RM.scene, you); you.play('idle', t);
    old.group.position.set(-1.15, 0, -0.9); old.group.rotation.set(0, -0.2, 0); place(RM.scene, old); old.play('idle', t + 1.7);
    const f = shot(cam, { target: V3(-1.55, 1.3, -0.9), dist: 4.6, yaw: -0.08, pitch: -0.02, fov: 32 }, { target: V3(-1.55, 1.35, -0.9), dist: 4.0, yaw: -0.02, pitch: -0.02, fov: 32 }, lt, d, t);
    place(RM.scene, tagY1, tagY2); tagY1.group.position.copy(you.at('Head')).add(V3(0, 0.32, 0)); tagY1.show(pop(seg(t, Wd('person', 11) - 0.3, Wd('person', 11))), cam);
    tagY2.group.position.copy(old.at('Head')).add(V3(0, 0.32, 0)); tagY2.show(pop(seg(t, Wd('ten', 11) - 0.3, Wd('ten', 11))), cam);
    hud(ten, RM.scene, 0, 0.62, -2.6); ten.slam(eo(seg(t, Wd('ten', 11) - 0.1, Wd('ten', 11) + 0.25)));
    R(RM.scene, LOOK_IN, f); blit(); } });
  cue(Wd('person', 11) - 0.3, 'pop', { gain: 0.28 }); cue(Wd('ten', 11) - 0.1, 'slam', { gain: 0.3 });

  // ===== L12 "Or are you just a ship | that kept the same name?" back at sea, push in on THESEUS on the bow
  add({ id: 'H01', at: cut(12), transition: { type: 'dissolve', dur: 0.35 }, note: 'push on the name', draw(lt, d, t, blit) { hideAll(); const p = sea(t); planksOf(t);
    const nm = SA.names[0].getWorldPosition(new THREE.Vector3());
    const f = shot(cam, { target: nm.clone().add(V3(-0.3, 0.6, 0)), dist: 6.5, yaw: 0.55, pitch: -0.12, fov: 32 }, { target: nm, dist: 3.2, yaw: 0.35, pitch: -0.06, fov: 30 }, lt, d, t);
    R(SEA.scene, { ...LOOK, aperture: 0.0012 }, f); blit(); } });

  // ===== L13 "If you want more paradoxes... | Things Explained." the ship sails into the sunrise, end title
  add({ id: 'H02', at: cut(13), transition: { type: 'dissolve', dur: 0.3 }, note: 'end: ship into sunrise + title', draw(lt, d, t, blit) { hideAll(); const p = sea(t); planksOf(t);
    const f = shot(cam, { target: p.clone().add(V3(0, 3, 0)), dist: 18, yaw: -1.9, pitch: -0.08, fov: 38 }, { target: p.clone().add(V3(0, 4.2, 0)), dist: 26, yaw: -1.75, pitch: -0.12, fov: 38 }, lt, d, t);
    hud(endT, SEA.scene, 0, 0.95, -5.2); endT.slam(eo(seg(t, Wd('things', 13) - 0.15, Wd('things', 13) + 0.2)));
    R(SEA.scene, LOOK, f); blit(); } });
  cue(Wd('things', 13) - 0.15, 'slam', { gain: 0.3 });
}
