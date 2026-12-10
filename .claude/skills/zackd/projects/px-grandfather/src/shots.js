// "The Grandfather Paradox" - Things Explained paradox reel (voice: data/voiceover.mp3).
// A garage time machine (ring portal), a 1960 park where the grandparents meet, a family tree that loses its cards,
// the causal loop, two escape routes (the universe stops you / a new timeline).
import * as THREE from 'three';
import { add, cue, cut, Wd, V3, eio, eo, ei, seg, pulse, lerp } from './core/timeline.js';
import { actor, ACTOR_MODELS } from './core/actors.js';
import { shot } from './core/camera.js';
import { nameTag, whiteboard } from './core/devices.js';
import { room } from './core/rooms.js';
import * as FX from './core/fx.js';
import { glowSprite } from './core/materials.js';
import { A } from './core/assets.js';
import { skyScene, camPin, pop, rnd, starfield, galaxy, signText } from './px_kit.js';
import { portal, park, treeCard, link, loopRing, branch, train, station, peel } from './gf_props.js';

export const PRELOAD = { hdri: { studio: 'assets/hdri/studio_small_09_2k.hdr' },
  models: { rpm: ACTOR_MODELS.rpm, xbot: ACTOR_MODELS.xbot, soldier: ACTOR_MODELS.soldier, michelle: ACTOR_MODELS.michelle } };

export async function buildShots(E) {
  const cam = E.camera(34); cam.far = 9000; cam.updateProjectionMatrix();
  const LOOK = { exposure: 0.55, aperture: 0.0008, maxblur: 0.007, bloom: 0.18, bloomThreshold: 0.85, ao: 0.5, vignette: 0.32, warm: 0.14, grain: 0.02 };
  const LOOK_IN = { aperture: 0.0016, maxblur: 0.009, bloom: 0.25, bloomThreshold: 0.8, ao: 0.6, vignette: 0.34, warm: 0.06 };
  const LOOK_V = { aperture: 0, bloom: 0.45, bloomThreshold: 0.55, ao: 0, vignette: 0.4, warm: 0 };

  // ---------- sets ----------
  const LAB = room(E, { w: 7, d: 6, h: 2.9, wall: '#56606e', floor: '#3a3d42', env: A.env.studio, sun: 1.6 });
  const PK = skyScene(E, { elev: 9, azim: 230, sunI: 3.4 }); const P = park(); PK.scene.add(P.group);
  const VOID = new THREE.Scene(); VOID.background = new THREE.Color('#070b14'); VOID.environment = A.env.studio; VOID.environmentIntensity = 0.7;
  { const k = new THREE.DirectionalLight('#ffffff', 2); k.position.set(2, 3, 5); VOID.add(k); VOID.add(starfield(3000, 300, { size: 1.5 })); }
  const UNI = new THREE.Scene(); UNI.background = new THREE.Color('#03050a'); UNI.add(starfield(5000, 400, { size: 1.4 })); const GX = galaxy(70000, 12); UNI.add(GX.group);
  const STN = skyScene(E, { elev: 14, azim: 200 }); const ST = station(); STN.scene.add(ST.group); const TR = train(); STN.scene.add(TR.group);
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: '#6a6a58', roughness: 1 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; STN.scene.add(g); }

  const tmLab = portal(), tmPark = portal();
  tmLab.group.position.set(0, 0, -2.2); LAB.scene.add(tmLab.group);
  tmPark.group.position.set(0, 0, -1.2); PK.scene.add(tmPark.group);
  const board = whiteboard(1.3, 0.85, { ink: '#1f3fa0', strokes: [[[0.2, 0.3], [0.8, 0.3]]],
    texts: [{ text: 'ESCAPE ROUTES', x: 0.5, y: 0.22, size: 92 }, { text: '1. The universe says no', x: 0.5, y: 0.52, size: 60 }, { text: '2. A new timeline', x: 0.5, y: 0.77, size: 60 }] });
  board.group.position.set(1.75, 1.5, -2.96); LAB.scene.add(board.group);

  // ---------- people ----------
  const you = actor('rpm', { shirt: '#2f6fb5', pants: '#2c3440', skin: 0.95 }).hair('neat', { color: '#2a1d15', seed: 2 }).part('Beard', false);
  you.group.traverse((o) => { if (o.material) o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone(); });
  const youMats = []; you.group.traverse((o) => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => youMats.push(m)); });
  const fade = (k) => youMats.forEach((m) => { m.transparent = k < 1; m.opacity = k; m.depthWrite = k > 0.5; });
  const gpa = actor('rpm', { shirt: '#d9cfb8', pants: '#5a4632', skin: 0.9 }).hair('short', { color: '#1a120c', seed: 6 }).part('Beard', false);
  const gma = actor('michelle', { shirt: '#b5423a' });
  const prof = actor('rpm', { shirt: '#f2f2ee', pants: '#3a3d44', skin: 0.85 }).face({ age: 0.6, stubble: 0.3, browColor: '#8a8580' }).hair('messy', { color: '#9a958e', seed: 4 });
  const people = [you, gpa, gma, prof];
  const dust = Array.from({ length: 70 }, (_, i) => { const s = glowSprite(i % 3 ? '#9fe6ff' : '#ffffff', 0.05); s.material.depthTest = false; PK.scene.add(s); return s; });
  const BONES = ['Hips', 'Spine', 'Neck', 'Head', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand', 'LeftLeg', 'RightLeg', 'LeftFoot', 'RightFoot', 'LeftUpLeg', 'RightUpLeg'];

  // ---------- void props ----------
  const cards = { gpa: treeCard('GRANDPA', { color: '#8a6a3a', w: 0.66 }), gma: treeCard('GRANDMA', { color: '#b5423a', w: 0.66 }), par: treeCard('PARENT', { color: '#3a8a5a', w: 0.66 }), you: treeCard('YOU', { color: '#2f6fb5', w: 0.66 }) };
  const CP = { gpa: V3(-0.42, 1.0, 0), gma: V3(0.42, 1.0, 0), par: V3(0, 0.3, 0), you: V3(0, -0.4, 0) };
  Object.entries(cards).forEach(([k, c]) => { c.group.position.copy(CP[k]); VOID.add(c.group); });
  const links = [link(), link(), link()]; links.forEach((l) => VOID.add(l.mesh));
  const ring = loopRing(0.85); VOID.add(ring.group); ring.group.position.set(0, 0.3, 0);
  const ringLabels = ['YOU TRAVEL BACK', 'YOU STOP THEM', 'YOU ARE NEVER BORN', 'NOBODY STOPS THEM'].map((s, i) => { const m = signText(s, { w: 0.78, h: 0.11, color: '#ffffff', px: 120 }); VOID.add(m);
    const P4 = [[0, 1.17], [0.85, 0], [0, -1.17], [-0.85, 0]][i]; m.position.set(P4[0], 0.3 + P4[1], 0.05); return m; });
  const BR = branch({ len: 1.3 }); BR.group.position.set(0, 0.2, 0); VOID.add(BR.group);
  const brL1 = signText('ORIGINAL TIMELINE', { w: 0.9, h: 0.13, color: '#ffd28a', px: 110 }), brL2 = signText('NEW TIMELINE', { w: 0.9, h: 0.13, color: '#7fe3ff', px: 110 });
  brL1.position.set(0.55, 0.02, 0); brL2.position.set(0.45, 2.05, 0); VOID.add(brL1, brL2);

  // ---------- emphasis ----------
  const H = (T) => { T.group.traverse((o) => { if (o.material) { o.material.depthTest = false; o.material.color?.setScalar?.(2); o.renderOrder = 50 + (o.renderOrder || 0); } }); return T; };
  const yr = H(FX.counter({ from: 2026, to: 1960, fmt: (v) => `${Math.round(v)}`, height: 0.3, color: '#ffffff', depthColor: '#00000088' }));
  const yr60 = nameTag('1960', { color: '#b5542a', w: 0.55 });
  const stNever = FX.stamp('NEVER MET', '#d0202a', { w: 0.9 }), stBlock = FX.stamp('BLOCKED', '#d0202a', { w: 0.8 }), stNo = FX.stamp('NOT ALLOWED', '#d0202a', { w: 1.0 });
  const qm = H(FX.bigText('?', { height: 0.5, color: '#ffffff', depthColor: '#00000088' }));
  const inf = H(FX.bigText('∞', { height: 0.55, color: '#ffffff', depthColor: '#00000088' }));
  const endT = H(FX.bigText('Things Explained', { height: 0.42, color: '#ffffff', depthColor: '#00000088' }));
  const pl = peel(); P.group.add(pl);
  const huds = [yr, qm, inf, endT].map((h) => h.group), stamps = [stNever, stBlock, stNo].map((s) => s.group);
  stamps.forEach((g) => { g.material.depthTest = false; g.renderOrder = 60; });

  // ---------- helpers ----------
  const place = (scene, ...objs) => objs.forEach((o) => { const g = o.group || o; if (g.parent !== scene) scene.add(g); g.visible = true; });
  const hideAll = () => { people.forEach((p) => (p.group.visible = false)); [...huds, ...stamps, yr60.group].forEach((o) => (o.visible = false)); dust.forEach((d) => (d.visible = false));
    Object.values(cards).forEach((c) => (c.group.visible = false)); links.forEach((l) => (l.mesh.visible = false)); ring.group.visible = false; ringLabels.forEach((m) => (m.visible = false));
    BR.group.visible = false; brL1.visible = brL2.visible = false; fade(1); tmLab.group.visible = true; pl.visible = false; };
  const hud = (T, scene, x, y, z = -3) => { place(scene, T.group); camPin(T.group, cam, x, y, z); return T; };
  const stampAt = (S, scene, k, x = 0, y = 0.35, z = -2.4, rot = 0.08) => { place(scene, S.group); camPin(S.group, cam, x, y, z); S.group.rotateZ(rot); S.slam(k); };
  const R = (scene, look, focus) => E.render(scene, cam, { ...look, focus });
  const walk = (a, from, to, t0, t1, t, idleFace = null) => { const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0))); a.group.position.copy(from).lerp(to, k);
    const d = to.clone().sub(from); a.group.rotation.set(0, k < 1 || idleFace === null ? Math.atan2(d.x, d.z) : idleFace, 0); a.play(k > 0 && k < 1 ? 'walk' : 'idle', t); return k; };
  const tree = (show, gone = {}) => { Object.entries(cards).forEach(([k, c]) => { c.show(show[k] ?? 0); c.gone(gone[k] ?? 0); });
    const b = (c) => CP[c].clone().add(V3(0, -cards[c].h / 2, 0)), tp = (c) => CP[c].clone().add(V3(0, cards[c].h / 2, 0));
    const lk = Math.min(show.gpa ?? 0, show.par ?? 0); links[0].set(b('gpa'), tp('par'), lk); links[1].set(b('gma'), tp('par'), lk); links[2].set(b('par'), tp('you'), Math.min(show.par ?? 0, show.you ?? 0)); };
  const TREE_CAM = (lt, d, t, a = 0) => shot(cam, { target: V3(0, 0.08, 0), dist: 6.8, yaw: 0.12 + a, pitch: 0, fov: 32 }, { target: V3(0, 0.05, 0), dist: 6.2, yaw: -0.05 + a, pitch: 0, fov: 32 }, lt, d, t);
  const MEET = V3(0, 0, 0.4);

  // ===== L0 "Imagine you build a time machine | and travel back | to before your grandparents met." lab -> year counter
  add({ id: 'A01', at: 0, note: 'lab: you + portal, year counter', draw(lt, d, t, blit) { hideAll(); tmLab.update(t, eo(seg(t, 0.6, 1.6)));
    you.group.position.set(0.35, 0, 0.2); you.group.rotation.set(0, Math.PI - 0.15, 0); place(LAB.scene, you); you.play('idle', t);
    const f = shot(cam, { target: V3(0.1, 1.35, -1.2), dist: 4.4, yaw: 0.35, pitch: -0.05, fov: 34 }, { target: V3(0.05, 1.4, -1.6), dist: 3.6, yaw: 0.22, pitch: -0.04, fov: 34 }, lt, d, t);
    const k = seg(t, Wd('travel', 0) - 0.05, Wd('before', 0) + 0.2); hud(yr, LAB.scene, 0, 0.66, -3); yr.at(eio(k)); yr.slam(eo(seg(t, Wd('travel', 0) - 0.15, Wd('travel', 0) + 0.2)));
    R(LAB.scene, LOOK_IN, f); blit(); } });
  cue(1.0, 'zip', { gain: 0.2 }); cue(Wd('travel', 0) - 0.15, 'slam', { gain: 0.3 });
  // 1960 park: the grandparents walk towards each other
  const gpaA = V3(-3.8, 0, 0.4), gmaA = V3(3.8, 0, 0.4), gpaM = V3(-0.45, 0, 0.4), gmaM = V3(0.45, 0, 0.4);
  add({ id: 'A02', at: Wd('grandparents', 0) - 0.3, transition: { type: 'dissolve', dur: 0.3 }, note: '1960 park, grandparents walking', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, 0)); tmPark.group.visible = false;
    place(PK.scene, gpa, gma); walk(gpa, gpaA, V3(-1.3, 0, 0.4), Wd('to', 0) - 0.4, cut(1) + 1.6, t); walk(gma, gmaA, V3(1.3, 0, 0.4), Wd('to', 0) - 0.4, cut(1) + 1.6, t);
    const f = shot(cam, { target: V3(0, 1.3, 0), dist: 12, yaw: 0.25, pitch: -0.08, fov: 34 }, { target: V3(0, 1.3, 0), dist: 10.5, yaw: 0.2, pitch: -0.07, fov: 34 }, lt, d, t);
    place(PK.scene, yr60); yr60.group.position.set(0, 2.7, 0); yr60.show(pop(seg(t, Wd('grandparents', 0) - 0.3, Wd('grandparents', 0))), cam); yr60.group.scale.multiplyScalar(2.4);
    R(PK.scene, LOOK, f); blit(); } });
  cue(Wd('grandparents', 0) - 0.3, 'pop', { gain: 0.28 });

  // ===== L1 "And you stop them | from ever meeting." the portal opens between them, you step out, they turn away
  add({ id: 'B01', at: cut(1), note: 'you stop them', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, 0)); place(PK.scene, tmPark); const ts = Wd('you', 1) - 0.6;
    tmPark.update(t, eo(seg(t, ts, ts + 0.5)) * (1 - seg(t, Wd('meeting', 1), Wd('meeting', 1) + 0.6)));
    place(PK.scene, gpa, gma, you);
    const turn = Wd('ever', 1);
    if (t < turn) { walk(gpa, gpaA, V3(-1.3, 0, 0.4), Wd('to', 0) - 0.4, cut(1) + 1.6, t); walk(gma, gmaA, V3(1.3, 0, 0.4), Wd('to', 0) - 0.4, cut(1) + 1.6, t); }
    else { walk(gpa, V3(-1.3, 0, 0.4), V3(-5, 0, 0.9), turn, turn + 3.5, t); walk(gma, V3(1.3, 0, 0.4), V3(5, 0, 0.9), turn, turn + 3.5, t); }
    walk(you, V3(0, 0, -1.2), V3(0, 0, 0.4), ts + 0.2, ts + 1.3, t, 0); you.group.visible = t > ts + 0.2;
    const f = shot(cam, { target: V3(0, 1.2, 0), dist: 9, yaw: 0.1, pitch: -0.06, fov: 34 }, { target: V3(0, 1.25, 0), dist: 8, yaw: 0.05, pitch: -0.05, fov: 34 }, lt, d, t);
    stampAt(stNever, PK.scene, seg(t, Wd('meeting', 1) - 0.1, Wd('meeting', 1) + 0.3), 0, 0.55, -2.4);
    R(PK.scene, LOOK, f); blit(); } });
  cue(Wd('you', 1) - 0.6, 'zip', { gain: 0.25 }); cue(Wd('meeting', 1) - 0.1, 'thud', { gain: 0.35 });

  // ===== L2 "Now your parent | is never born." family tree: parent card crossed out
  add({ id: 'C01', at: cut(2), transition: { type: 'whip', dur: 0.3 }, note: 'tree: parent never born', draw(lt, d, t, blit) { hideAll(); const k0 = cut(2);
    tree({ gpa: pop(seg(t, k0, k0 + 0.35)), gma: pop(seg(t, k0 + 0.1, k0 + 0.45)), par: pop(seg(t, Wd('parent', 2) - 0.3, Wd('parent', 2))), you: pop(seg(t, Wd('parent', 2), Wd('parent', 2) + 0.3)) }, { par: seg(t, Wd('never', 2), Wd('never', 2) + 0.35) });
    const f = TREE_CAM(lt, d, t); R(VOID, LOOK_V, f); blit(); } });
  cue(cut(2) + 0.05, 'zip', { gain: 0.2 }); cue(Wd('never', 2), 'thud', { gain: 0.35 });

  // ===== L3 "Which means | you are never born." you, in the park, dissolve into light
  add({ id: 'C02', at: cut(3), transition: { type: 'dissolve', dur: 0.25 }, note: 'you dissolve', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, 0));
    tmPark.update(t, 0.4); you.group.position.copy(MEET); you.group.rotation.set(0, 0.1, 0); place(PK.scene, you); you.play('idle', t);
    const fk = seg(t, Wd('never', 3) - 0.2, Wd('born', 3) + 0.6); fade(1 - eio(fk));
    dust.forEach((s, i) => { const b = you.at(BONES[i % BONES.length]); const r = (t - (Wd('never', 3) - 0.3) - rnd(i) * 0.5); s.visible = r > 0;
      s.position.copy(b).add(V3((rnd(i + 1) - 0.5) * 0.3, Math.max(0, r) * (0.5 + rnd(i + 2)), (rnd(i + 3) - 0.5) * 0.3)); s.material.opacity = r > 0 ? Math.max(0, 1 - r / 1.6) : 0; s.scale.setScalar(0.05 + 0.04 * rnd(i)); });
    const h = V3(0, 1.25, 0.4); const f = shot(cam, { target: h, dist: 3.4, yaw: 0.25, pitch: -0.03, fov: 32 }, { target: h.clone().add(V3(0, 0.05, 0)), dist: 2.9, yaw: 0.15, pitch: -0.03, fov: 32 }, lt, d, t);
    R(PK.scene, { ...LOOK, aperture: 0.0016 }, f); blit(); } });
  cue(Wd('never', 3) - 0.2, 'sparkle', { gain: 0.35 });

  // ===== L4 "But if you were never born, | who travelled back in time | to stop them?" the empty portal, ?
  add({ id: 'D01', at: cut(4), transition: { type: 'dissolve', dur: 0.3 }, note: 'empty portal, ?', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, 0)); place(PK.scene, tmPark); tmPark.update(t, 0.85 + 0.15 * Math.sin(t * 7));
    const f = shot(cam, { target: V3(0, 1.4, -1.2), dist: 6.5, yaw: -0.3, pitch: -0.04, fov: 34 }, { target: V3(0, 1.4, -1.2), dist: 4.6, yaw: -0.18, pitch: -0.03, fov: 34 }, lt, d, t);
    hud(qm, PK.scene, 0, 0.6, -3); qm.slam(eo(seg(t, Wd('who', 4) - 0.1, Wd('who', 4) + 0.25)));
    R(PK.scene, LOOK, f); blit(); } });
  cue(Wd('who', 4) - 0.1, 'boing', { gain: 0.25 });

  // ===== L5 "And if nobody stopped them, | they meet, | your parent is born, | you are born," they meet -> tree fills back in
  add({ id: 'E01', at: cut(5), transition: { type: 'dissolve', dur: 0.25 }, note: 'grandparents meet', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, 0)); tmPark.group.visible = false;
    place(PK.scene, gpa, gma); walk(gpa, V3(-4.5, 0, 0.4), gpaM, cut(5), Wd('meet', 5), t, Math.PI / 2); walk(gma, V3(4.5, 0, 0.4), gmaM, cut(5), Wd('meet', 5), t, -Math.PI / 2);
    if (t > Wd('meet', 5)) { gpa.play('idle', t).talk(0, 0.8); gma.play('idle', t + 1); gpa.lookAt(gma.at('Head'), 0.6); gma.lookAt(gpa.at('Head'), 0.6); }
    const f = shot(cam, { target: V3(0, 1.35, 0.4), dist: 7, yaw: 0.2, pitch: -0.05, fov: 32 }, { target: V3(0, 1.4, 0.4), dist: 4.2, yaw: 0.12, pitch: -0.04, fov: 32 }, lt, d, t);
    R(PK.scene, LOOK, f); blit(); } });
  cue(Wd('meet', 5), 'sparkle', { gain: 0.3 });
  add({ id: 'E02', at: Wd('your', 5) - 0.15, transition: { type: 'dissolve', dur: 0.2 }, note: 'tree fills back in', draw(lt, d, t, blit) { hideAll();
    tree({ gpa: 1, gma: 1, par: pop(seg(t, Wd('parent', 5) - 0.2, Wd('parent', 5) + 0.15)), you: pop(seg(t, Wd('you', 5) - 0.2, Wd('you', 5) + 0.15)) });
    const f = TREE_CAM(lt, d, t, 0.05); R(VOID, LOOK_V, f); blit(); } });
  cue(Wd('parent', 5) - 0.2, 'pop', { gain: 0.3 }); cue(Wd('you', 5) - 0.2, 'pop', { gain: 0.3 });

  // ===== L6 "and you travel back again." lab: you walk into the portal, flash
  add({ id: 'F01', at: cut(6), transition: { type: 'dissolve', dur: 0.25 }, note: 'into the portal again', draw(lt, d, t, blit) { hideAll(); const fl = pulse(t, Wd('again', 6) - 0.1, Wd('again', 6) + 0.5);
    tmLab.update(t, 1 + fl * 0.3); place(LAB.scene, you); walk(you, V3(0.1, 0, 1.2), V3(0, 0, -2.1), cut(6), Wd('again', 6) + 0.2, t);
    if (t > Wd('again', 6) + 0.1) you.group.visible = false;
    const f = shot(cam, { target: V3(0, 1.3, -1.0), dist: 5.2, yaw: 0.05, pitch: -0.05, fov: 34 }, { target: V3(0, 1.35, -1.4), dist: 4.6, yaw: 0.02, pitch: -0.04, fov: 34 }, lt, d, t);
    R(LAB.scene, { ...LOOK_IN, exposure: 1 + fl * 1.5 }, f); blit(); } });
  cue(Wd('again', 6) - 0.15, 'zip', { gain: 0.3 });

  // ===== L7 "The loop never ends." the causal loop ring with its four steps, infinity
  add({ id: 'G01', at: cut(7), transition: { type: 'flip', dur: 0.35 }, note: 'causal loop', draw(lt, d, t, blit) { hideAll(); ring.group.visible = true; ring.update(t, eo(seg(t, cut(7), cut(7) + 0.5)), 2.2);
    ringLabels.forEach((m, i) => { m.visible = true; m.scale.setScalar(Math.max(0.001, pop(seg(t, cut(7) + 0.15 + i * 0.15, cut(7) + 0.45 + i * 0.15)))); });
    const f = shot(cam, { target: V3(0, 0.3, 0), dist: 8.4, yaw: -0.12, pitch: 0.02, fov: 34 }, { target: V3(0, 0.3, 0), dist: 7.6, yaw: 0.1, pitch: 0, fov: 34 }, lt, d, t);
    ringLabels.forEach((m) => m.quaternion.copy(cam.quaternion));
    place(VOID, inf); inf.group.position.set(0, 0.3, 0); inf.group.quaternion.copy(cam.quaternion); inf.slam(eo(seg(t, Wd('never', 7) - 0.1, Wd('never', 7) + 0.25))); inf.group.scale.multiplyScalar(0.7);
    R(VOID, LOOK_V, f); blit(); } });
  cue(cut(7) + 0.05, 'zip', { gain: 0.2 }); cue(Wd('never', 7) - 0.1, 'slam', { gain: 0.3 });

  // ===== L8 "Physicists have a few escape routes." professor at the whiteboard
  add({ id: 'H01', at: cut(8), transition: { type: 'dissolve', dur: 0.3 }, note: 'physicist, escape routes', draw(lt, d, t, blit) { hideAll(); tmLab.update(t, 0.3);
    board.draw(eo(seg(t, cut(8) + 0.1, lineEndish(8))));
    prof.group.position.set(2.8, 0, -2.45); prof.group.rotation.set(0, -0.35, 0); tmLab.group.visible = false; place(LAB.scene, prof); prof.play('idle', t + 3);
    const f = shot(cam, { target: V3(2.0, 1.3, -2.7), dist: 4.9, yaw: 0.1, pitch: -0.02, fov: 40 }, { target: V3(2.05, 1.32, -2.7), dist: 4.4, yaw: 0.02, pitch: -0.02, fov: 40 }, lt, d, t);
    R(LAB.scene, LOOK_IN, f); blit(); } });
  function lineEndish(i) { return cut(i + 1) - 0.3; }

  // ===== L9 "Maybe the universe | simply won't let it happen." a galaxy, NOT ALLOWED
  add({ id: 'I01', at: cut(9), transition: { type: 'dissolve', dur: 0.3 }, note: 'the universe says no', draw(lt, d, t, blit) { hideAll(); GX.update(t);
    const f = shot(cam, { target: V3(0, 0, 0), dist: 26, yaw: 0.4, pitch: -0.75, fov: 38 }, { target: V3(0, 0, 0), dist: 21, yaw: 0.55, pitch: -0.6, fov: 38 }, lt, d, t);
    stampAt(stNo, UNI, seg(t, Wd("won't", 9) - 0.1, Wd("won't", 9) + 0.3), 0, 0.45, -2.4);
    R(UNI, { ...LOOK_V, bloom: 0.6, bloomThreshold: 0.3 }, f); blit(); } });
  cue(Wd("won't", 9) - 0.1, 'thud', { gain: 0.4 });

  // ===== L10 "You slip, you miss the train, | something always stops you." three quick beats
  const SL = Wd('slip', 10), TRN = Wd('miss', 10) - 0.25, BLK = Wd('something', 10) - 0.15;
  add({ id: 'J01', at: cut(10), transition: { type: 'whip', dur: 0.25 }, note: 'slip on a peel', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, 0)); tmPark.group.visible = false;
    pl.position.set(0.9, 0, 0.5); pl.visible = true; const k = seg(t, SL - 0.05, SL + 0.35);
    place(PK.scene, you); walk(you, V3(-1.6, 0, 0.5), V3(0.95, 0, 0.5), cut(10) - 0.3, SL, t); you.group.position.x += eo(k) * 0.5;
    you.group.rotation.z = 0; if (k > 0) { you.play('walk', SL); you.pose({ legR: [-0.9 * eo(k), 0, 0], spine: [-0.25 * eo(k), 0, 0] }); }
    const f = shot(cam, { target: V3(0.4, 0.45, 0.5), dist: 2.6, yaw: 0.05, pitch: -0.1, fov: 34 }, { target: V3(0.9, 0.55, 0.5), dist: 2.4, yaw: 0.0, pitch: -0.08, fov: 34 }, lt, d, t, { hand: 1 + 6 * pulse(t, SL, SL + 0.4) });
    R(PK.scene, { ...LOOK, aperture: 0.0015 }, f); blit(); } });
  cue(SL - 0.05, 'boing', { gain: 0.3 });
  add({ id: 'J02', at: TRN, note: 'the train leaves', draw(lt, d, t, blit) { hideAll(); STN.aim(V3(0, 0, 0));
    TR.group.position.set(-8 + (t - TRN) * 26, 0.15, -2.4);
    you.group.position.set(0.4, 1.0, 1.3); you.group.rotation.set(0, Math.PI - 0.5, 0); place(STN.scene, you); you.blend('idle', 'headshake', 0.85, t - TRN);
    const f = shot(cam, { target: V3(0.1, 2.0, 0.0), dist: 7.2, yaw: 0.8, pitch: -0.04, fov: 36 }, { target: V3(0.1, 2.0, 0.0), dist: 6.6, yaw: 0.7, pitch: -0.02, fov: 36 }, lt, d, t);
    R(STN.scene, LOOK, f); blit(); } });
  cue(TRN, 'zip', { gain: 0.3 });
  add({ id: 'J03', at: BLK, transition: { type: 'whip', dur: 0.25 }, note: 'portal fizzles, BLOCKED', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, 0)); place(PK.scene, tmPark);
    const off = seg(t, Wd('stops', 10) - 0.2, Wd('stops', 10) + 0.4); tmPark.update(t, (1 - off) * (0.8 + 0.2 * Math.sin(t * 40)));
    you.group.position.set(0.15, 0, 1.6); you.group.rotation.set(0, Math.PI + 0.1, 0); place(PK.scene, you); you.play('idle', t);
    const f = shot(cam, { target: V3(0, 1.3, -0.2), dist: 5.4, yaw: 0.45, pitch: -0.04, fov: 34 }, { target: V3(0, 1.3, -0.4), dist: 4.8, yaw: 0.35, pitch: -0.04, fov: 34 }, lt, d, t);
    stampAt(stBlock, PK.scene, seg(t, Wd('stops', 10) - 0.1, Wd('stops', 10) + 0.3), 0, 0.5, -2.4);
    R(PK.scene, LOOK, f); blit(); } });
  cue(Wd('stops', 10) - 0.1, 'thud', { gain: 0.4 });

  // ===== L11 "Or maybe, | the moment you change the past, you split off | into a new timeline." the timeline branches
  add({ id: 'K01', at: cut(11), transition: { type: 'dissolve', dur: 0.3 }, note: 'timeline splits', draw(lt, d, t, blit) { hideAll(); BR.group.visible = true;
    const sp = Wd('split', 11); BR.update(eio(seg(t, cut(11), Wd('change', 11) + 0.3)), eio(seg(t, sp - 0.2, sp + 0.9)), seg(t, Wd('moment', 11), Wd('timeline', 11) + 0.3));
    brL1.visible = brL2.visible = true; brL1.scale.setScalar(Math.max(0.001, pop(seg(t, Wd('past', 11) - 0.2, Wd('past', 11) + 0.1))));
    brL2.scale.setScalar(Math.max(0.001, pop(seg(t, Wd('new', 11) - 0.2, Wd('new', 11) + 0.1))));
    const f = shot(cam, { target: V3(0, 0.85, 0), dist: 7.4, yaw: -0.2, pitch: -0.04, fov: 34 }, { target: V3(0.05, 0.9, 0), dist: 6.8, yaw: 0.05, pitch: -0.02, fov: 34 }, lt, d, t);
    brL1.quaternion.copy(cam.quaternion); brL2.quaternion.copy(cam.quaternion);
    R(VOID, LOOK_V, f); blit(); } });
  cue(Wd('split', 11) - 0.2, 'zip', { gain: 0.3 }); cue(Wd('new', 11) - 0.2, 'pop', { gain: 0.25 });

  // ===== L12 "Either way, | you might visit the past, | but you can never erase yourself from it." you watch them on the bench
  add({ id: 'L01', at: cut(12), transition: { type: 'dissolve', dur: 0.35 }, note: 'you watch them on the bench', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, -1.9)); tmPark.group.visible = false;
    const bp = P.bench.position; place(PK.scene, gpa, gma, you);
    gpa.group.position.set(bp.x - 0.35, 0, bp.z + 0.1); gpa.group.rotation.set(0, 0.15, 0); gpa.play('idle', t).sit(1, { seat: 0.54 }); gpa.lookAt(V3(bp.x + 0.4, 1.1, bp.z), 0.5);
    gma.group.position.set(bp.x + 0.35, 0, bp.z + 0.1); gma.group.rotation.set(0, -0.15, 0); gma.play('idle', t + 2).sit(1, { seat: 0.54 }); gma.lookAt(V3(bp.x - 0.4, 1.1, bp.z), 0.5);
    you.group.position.set(1.6, 0, 2.4); you.group.rotation.set(0, Math.PI + 0.36, 0); you.play('idle', t);
    const f = shot(cam, { target: V3(0.55, 1.1, -0.3), dist: 5.6, yaw: 0.22, pitch: -0.05, fov: 32 }, { target: V3(0.45, 1.0, -0.6), dist: 5.2, yaw: 0.26, pitch: -0.05, fov: 32 }, lt, d, t);
    R(PK.scene, { ...LOOK, aperture: 0.0012 }, f); blit(); } });

  // ===== L13 "If you want more paradoxes ... | Things Explained." crane up over the park at sunset, title
  add({ id: 'M01', at: cut(13), transition: { type: 'dissolve', dur: 0.3 }, note: 'end: park crane + title', draw(lt, d, t, blit) { hideAll(); PK.aim(V3(0, 0, -1.9)); place(PK.scene, tmPark); tmPark.update(t, 1 - seg(t, cut(13), cut(13) + 1.5));
    const bp = P.bench.position; place(PK.scene, gpa, gma);
    gpa.group.position.set(bp.x - 0.35, 0, bp.z + 0.1); gpa.group.rotation.set(0, 0.15, 0); gpa.play('idle', t).sit(1, { seat: 0.54 });
    gma.group.position.set(bp.x + 0.35, 0, bp.z + 0.1); gma.group.rotation.set(0, -0.15, 0); gma.play('idle', t + 2).sit(1, { seat: 0.54 });
    const f = shot(cam, { target: V3(0, 1.4, -1.5), dist: 7, yaw: 0.2, pitch: -0.1, fov: 38 }, { target: V3(0, 1.8, -1.5), dist: 9.5, yaw: 0.25, pitch: -0.3, fov: 38 }, lt, d, t);
    hud(endT, PK.scene, 0, 0.95, -5.2); endT.slam(eo(seg(t, Wd('things', 13) - 0.15, Wd('things', 13) + 0.2)));
    R(PK.scene, LOOK, f); blit(); } });
  cue(Wd('things', 13) - 0.15, 'slam', { gain: 0.3 });
}
