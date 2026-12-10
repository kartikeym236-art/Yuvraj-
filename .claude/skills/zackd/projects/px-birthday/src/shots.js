// "The Birthday Paradox" - Things Explained paradox reel (voice: data/voiceover.mp3).
// A birthday party, then a studio of people tokens: 365-day calendar, 23 people -> 50.7 %, 70 -> 99.9 %, the 253 pairs,
// people vs pairs growth, back to the party: two guests, same birthday.
import * as THREE from 'three';
import { add, cue, cut, Wd, V3, eio, eo, ei, seg, pulse, lerp } from './core/timeline.js';
import { actor, ACTOR_MODELS } from './core/actors.js';
import { shot } from './core/camera.js';
import { nameTag } from './core/devices.js';
import { room } from './core/rooms.js';
import * as FX from './core/fx.js';
import { glowSprite } from './core/materials.js';
import { A } from './core/assets.js';
import { camPin, pop, rnd, signText } from './px_kit.js';
import { pawns, circle, links, calendar, gauge, chart, party } from './bd_props.js';

export const PRELOAD = { hdri: { studio: 'assets/hdri/studio_small_09_2k.hdr' },
  models: { rpm: ACTOR_MODELS.rpm, xbot: ACTOR_MODELS.xbot, soldier: ACTOR_MODELS.soldier, michelle: ACTOR_MODELS.michelle } };

export async function buildShots(E) {
  const cam = E.camera(34);
  const LOOK_IN = { aperture: 0.0014, maxblur: 0.008, bloom: 0.2, bloomThreshold: 0.85, ao: 0.6, vignette: 0.32, warm: 0.1 };
  const LOOK_S = { aperture: 0, bloom: 0.35, bloomThreshold: 0.75, ao: 0.4, vignette: 0.38, warm: 0, contrast: 1.05 };

  // ---------- sets ----------
  const PT = room(E, { w: 7, d: 6, h: 2.9, wall: '#f4d4e0', env: A.env.studio }); const PY = party(); PT.scene.add(PY.group);
  const ST = new THREE.Scene(); ST.background = new THREE.Color('#121826'); ST.environment = A.env.studio; ST.environmentIntensity = 0.55;
  { const fl = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshPhysicalMaterial({ color: '#1d2535', roughness: 0.55, clearcoat: 0.15 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; ST.add(fl);
    const k = new THREE.DirectionalLight('#ffffff', 2.4); k.position.set(4, 9, 6); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); const sc = k.shadow.camera; sc.left = sc.bottom = -6; sc.right = sc.top = 6; ST.add(k);
    const rim = new THREE.DirectionalLight('#7fb2ff', 1.2); rim.position.set(-5, 4, -6); ST.add(rim); ST.fog = new THREE.Fog('#121826', 14, 40); }
  const PW = pawns(70); ST.add(PW.group); const LK = links(260); ST.add(LK.mesh);
  const CAL = calendar(); CAL.mesh.position.set(0, 2.2, -1); ST.add(CAL.mesh);
  const CH = chart(); CH.group.position.set(-1.2, 0.9, 0); ST.add(CH.group);
  const chL1 = signText('PEOPLE', { w: 0.9, h: 0.16, color: '#5fd8ff', px: 130 }), chL2 = signText('PAIRS', { w: 0.9, h: 0.16, color: '#ffd23f', px: 130 });
  chL1.position.set(0.85, 1.4, 0); chL2.position.set(0.35, 3.3, 0); ST.add(chL1, chL2);

  // ---------- people ----------
  const guests = [
    actor('rpm', { shirt: '#2f6fb5', pants: '#2c3440' }).hair('neat', { color: '#2a1d15', seed: 2 }).part('Beard', false),
    actor('michelle', {}),
    actor('rpm', { shirt: '#c0392b', pants: '#34495e', skin: 0.8 }).hair('short', { color: '#111', seed: 3 }),
    actor('rpm', { shirt: '#e0a020', pants: '#2c2c2c', skin: 0.7 }).hair('messy', { color: '#0d0d0d', seed: 5 }).part('Beard', false),
    actor('rpm', { shirt: '#27ae60', pants: '#3b3b3b', skin: 0.9 }).hair('swept', { color: '#6b4a2a', seed: 8 }).part('Beard', false),
    actor('michelle', {}),
  ];
  const SPOTS = [[-1.25, -1.0], [1.25, -1.1], [-0.75, -2.15], [0.8, -2.2], [-2.2, -0.2], [2.2, -0.35]].map(([x, z]) => [x, z, Math.atan2(-x, -1.4 - z) * 0.55 + 0.0]);

  // ---------- emphasis ----------
  const H = (T) => { T.group.traverse((o) => { if (o.material) { o.material.depthTest = false; o.renderOrder = 50 + (o.renderOrder || 0); } }); return T; };
  const qm = H(FX.bigText('?', { height: 0.5, color: '#ffffff', depthColor: '#00000088' }));
  const days = H(FX.counter({ from: 0, to: 365, fmt: (v) => `${Math.round(v)} DAYS`, height: 0.2, color: '#ffffff', depthColor: '#00000088' }));
  const guess = H(FX.counter({ from: 0, to: 180, fmt: (v) => `GUESS: ${Math.round(v)}`, height: 0.16, color: '#ffd23f', depthColor: '#00000088' }));
  const n23 = H(FX.bigText('23', { height: 0.62, color: '#ffd23f', depthColor: '#00000099' }));
  const nPeople = H(FX.counter({ from: 0, to: 23, fmt: (v) => `${Math.round(v)} PEOPLE`, height: 0.16, color: '#ffffff', depthColor: '#00000088' }));
  const nComp = H(FX.counter({ from: 0, to: 22, fmt: (v) => `${Math.round(v)} COMPARISONS`, height: 0.13, color: '#ffffff', depthColor: '#00000088' }));
  const nPairs = H(FX.counter({ from: 0, to: 253, fmt: (v) => `${Math.round(v)} PAIRS`, height: 0.22, color: '#ffd23f', depthColor: '#00000088' }));
  const math = H(FX.bigText('JUST MATH', { height: 0.2, color: '#ffffff', depthColor: '#00000088' }));
  const endT = H(FX.bigText('Things Explained', { height: 0.42, color: '#ffffff', depthColor: '#00000088' }));
  const G = gauge();
  const tagYou = nameTag('YOU', { color: '#2f6fb5', w: 0.7 }), tagM1 = nameTag('MAR 14', { color: '#d63a6a', w: 0.55 }), tagM2 = nameTag('MAR 14', { color: '#d63a6a', w: 0.55 });
  const sparks = Array.from({ length: 10 }, (_, i) => { const s = glowSprite(i % 2 ? '#ffd23f' : '#ffffff', 0.12); s.material.depthTest = false; s.renderOrder = 45; return s; });
  const huds = [qm, days, guess, n23, nPeople, nComp, nPairs, math, endT].map((h) => h.group);
  const tags = [tagYou, tagM1, tagM2].map((t) => t.group);

  // ---------- helpers ----------
  const place = (scene, ...objs) => objs.forEach((o) => { const g = o.group || o.mesh || o; if (g.parent !== scene) scene.add(g); g.visible = true; });
  const hideAll = () => { guests.forEach((p) => (p.group.visible = false)); [...huds, ...tags, G.mesh, ...sparks].forEach((o) => (o.visible = false));
    PW.group.visible = false; LK.mesh.visible = false; CAL.mesh.visible = false; CH.group.visible = false; chL1.visible = chL2.visible = false; };
  const hud = (T, scene, x, y, z = -3) => { place(scene, T.group); camPin(T.group, cam, x, y, z); return T; };
  const R = (scene, look, focus) => E.render(scene, cam, { ...look, focus });
  const guestsAt = (t, n = 6) => guests.slice(0, n).forEach((a, i) => { const [x, z, ry] = SPOTS[i]; a.group.position.set(x, 0, z); a.group.rotation.set(0, ry, 0); place(PT.scene, a); a.play('idle', t + i * 1.3); });
  const flick = (t) => PY.flames.forEach((f, i) => f.scale.setScalar(0.07 * (0.85 + 0.25 * Math.sin(t * 13 + i * 2))));
  const PAIRS = []; for (let i = 0; i < 23; i++) for (let j = i + 1; j < 23; j++) PAIRS.push([i, j]);
  const sortedPairs = PAIRS.map((p, k) => [p, rnd(k * 1.7)]).sort((a, b) => a[1] - b[1]).map((a) => a[0]);
  const chest = (i) => PW.pos[i].clone().add(V3(0, 0.33, 0));
  const ring23 = (t, appear = 1, r = 1.5, colorFn = null) => { PW.group.visible = true; for (let i = 0; i < 70; i++) { if (i >= 23) { PW.set(i, V3(0, -10, 0), 0.0001); continue; }
    PW.set(i, circle(i, 23, r), pop(Math.min(1, Math.max(0, appear * 23 - i * 0.6) / 1)), colorFn ? colorFn(i) : null); } PW.commit(); };
  const disc70 = (t, k23 = 1, k70 = 0) => { PW.group.visible = true; for (let i = 0; i < 70; i++) { const r = 0.32 * Math.sqrt(i + 0.5), a = i * 2.39996;
    const p = V3(Math.cos(a) * r, 0, Math.sin(a) * r); const k = i < 23 ? k23 : pop(Math.min(1, Math.max(0, k70 * 47 - (i - 23) * 0.8))); PW.set(i, p, k); } PW.commit(); };
  const STUDIO_CAM = (lt, d, t, dist = 9, yaw = 0.25) => shot(cam, { target: V3(0, 0.3, 0), dist, yaw, pitch: -0.62, fov: 40 }, { target: V3(0, 0.3, 0), dist: dist * 0.92, yaw: yaw - 0.25, pitch: -0.58, fov: 40 }, lt, d, t);

  // ===== L0 "How many people | do you need in a room | for two of them | to share a birthday?" the party
  add({ id: 'A01', at: 0, note: 'party, ?', draw(lt, d, t, blit) { hideAll(); guestsAt(t); flick(t);
    const f = shot(cam, { target: V3(0, 1.15, -1.3), dist: 6.4, yaw: 0.22, pitch: -0.1, fov: 36 }, { target: V3(0, 1.2, -1.4), dist: 5.4, yaw: 0.1, pitch: -0.08, fov: 36 }, lt, d, t);
    hud(qm, PT.scene, 0, 0.62, -3); qm.slam(eo(seg(t, Wd('birthday', 0) - 0.1, Wd('birthday', 0) + 0.25)));
    R(PT.scene, LOOK_IN, f); blit(); } });
  cue(Wd('birthday', 0) - 0.1, 'boing', { gain: 0.25 });

  // ===== L1 "There are 365 days in a year, | so most people guess | around 180." calendar wall, 180 highlighted
  add({ id: 'B01', at: cut(1), transition: { type: 'whip', dur: 0.3 }, note: 'calendar 365, guess 180', draw(lt, d, t, blit) { hideAll(); CAL.mesh.visible = true;
    const a0 = Wd('three', 1) - 0.2; CAL.update(eio(seg(t, a0, Wd('days', 1) + 0.4)), 180, eo(seg(t, Wd('one', 1) - 0.2, Wd('eighty', 1) + 0.2)));
    const f = shot(cam, { target: V3(0, 2.45, -1), dist: 12.4, yaw: 0.14, pitch: -0.02, fov: 38 }, { target: V3(0, 2.4, -1), dist: 11.8, yaw: -0.08, pitch: -0.02, fov: 38 }, lt, d, t);
    hud(days, ST, 0, 0.86, -3); days.at(eo(seg(t, a0, Wd('days', 1) + 0.3))); days.slam(eo(seg(t, a0 - 0.1, a0 + 0.25)));
    if (t > Wd('guess', 1) - 0.3) { hud(guess, ST, 0, 0.66, -3); guess.at(eo(seg(t, Wd('one', 1) - 0.2, Wd('eighty', 1) + 0.1))); guess.slam(eo(seg(t, Wd('guess', 1) - 0.3, Wd('guess', 1)))); }
    R(ST, LOOK_S, f); blit(); } });
  cue(Wd('three', 1) - 0.3, 'slam', { gain: 0.3 }); cue(Wd('guess', 1) - 0.3, 'pop', { gain: 0.3 });

  // ===== L2 "The real answer | is just 23." 23 people pop up in a ring, big 23
  add({ id: 'C01', at: cut(2), transition: { type: 'dissolve', dur: 0.3 }, note: '23', draw(lt, d, t, blit) { hideAll();
    ring23(t, seg(t, Wd('answer', 2), Wd('three', 2) + 0.2));
    const f = STUDIO_CAM(lt, d, t, 9.5, 0.3);
    hud(n23, ST, 0, 0.55, -3); n23.slam(eo(seg(t, Wd('twenty', 2) - 0.1, Wd('twenty', 2) + 0.25)));
    R(ST, LOOK_S, f); blit(); } });
  cue(Wd('twenty', 2) - 0.1, 'slam', { gain: 0.35 });

  // ===== L3 "With 23 people, | the chance is already | over 50 percent." gauge fills to 50.7 %
  add({ id: 'D01', at: cut(3), transition: { type: 'dissolve', dur: 0.25 }, note: '23 -> 50.7%', draw(lt, d, t, blit) { hideAll(); ring23(t, 1);
    const f = STUDIO_CAM(lt, d, t, 9, 0.05);
    place(ST, G.mesh); camPin(G.mesh, cam, 0, 0.55, -3); G.mesh.scale.setScalar(Math.max(0.001, pop(seg(t, Wd('chance', 3) - 0.3, Wd('chance', 3))))); G.set(0.507 * eo(seg(t, Wd('chance', 3), Wd('percent', 3))));
    hud(nPeople, ST, 0, 0.98, -3); nPeople.at(1); nPeople.slam(eo(seg(t, cut(3), cut(3) + 0.3)));
    R(ST, LOOK_S, f); blit(); } });
  cue(Wd('fifty', 3) - 0.1, 'pop', { gain: 0.3 });

  // ===== L4 "With 70 people, | it's 99.9 percent." 47 more pop in, gauge to 99.9 %
  add({ id: 'E01', at: cut(4), transition: { type: 'dissolve', dur: 0.25 }, note: '70 -> 99.9%', draw(lt, d, t, blit) { hideAll(); disc70(t, 1, seg(t, cut(4), Wd('people', 4) + 0.2));
    const f = STUDIO_CAM(lt, d, t, 14, 0.15);
    place(ST, G.mesh); camPin(G.mesh, cam, 0, 0.55, -3); G.mesh.scale.setScalar(1); G.set(lerp(0.507, 0.999, eo(seg(t, Wd('ninety', 4) - 0.3, Wd('percent', 4)))));
    nPeople.set(`${Math.round(lerp(23, 70, eo(seg(t, cut(4), Wd('people', 4) + 0.2))))} PEOPLE`); hud(nPeople, ST, 0, 0.98, -3); nPeople.slam(1);
    R(ST, LOOK_S, f); blit(); } });
  cue(Wd('seventy', 4) - 0.1, 'sparkle', { gain: 0.3 }); cue(Wd('ninety', 4) - 0.1, 'pop', { gain: 0.3 });

  // ===== L5 "The trick is, | you're not comparing yourself | to everyone." YOU: 22 lines out from one person
  const YOU = 0;
  add({ id: 'F01', at: cut(5), transition: { type: 'flip', dur: 0.35 }, note: 'you vs everyone: 22 lines', draw(lt, d, t, blit) { hideAll(); ring23(t, 1, 1.5, (i) => (i === YOU ? '#ffffff' : null));
    LK.mesh.visible = true; LK.clear(); const k = seg(t, Wd('comparing', 5) - 0.2, Wd('everyone', 5) + 0.2);
    for (let j = 1; j < 23; j++) LK.set(j - 1, chest(YOU), chest(j), eo(Math.min(1, Math.max(0, k * 22 - (j - 1) * 0.7) / 2)), '#5fd8ff'); LK.commit();
    const f = shot(cam, { target: V3(0, 0.4, 0.5), dist: 7, yaw: 0.0, pitch: -0.7, fov: 40 }, { target: V3(0, 0.4, 0.3), dist: 7.6, yaw: 0.15, pitch: -0.74, fov: 40 }, lt, d, t);
    place(ST, tagYou); tagYou.group.position.copy(PW.pos[YOU]).add(V3(0, 0.95, 0)); tagYou.show(pop(seg(t, cut(5) + 0.1, cut(5) + 0.4)), cam);
    hud(nComp, ST, 0, 0.75, -3); nComp.at(k); nComp.slam(eo(seg(t, Wd('comparing', 5) - 0.2, Wd('comparing', 5) + 0.1)));
    R(ST, LOOK_S, f); blit(); } });
  cue(Wd('comparing', 5) - 0.2, 'zip', { gain: 0.22 });

  // ===== L6 "You're comparing | everyone to everyone." every pair gets a line   L7 "23 people make 253 different pairs."
  const allLines = (t, k, flicker = 0, gold = -1) => { LK.mesh.visible = true; LK.clear(); const n = k * sortedPairs.length;
    sortedPairs.forEach(([a, b], j) => { const u = Math.min(1, Math.max(0, (n - j) / 6)); if (u <= 0) return; let c = ['#5fd8ff', '#ff6fa8', '#ffd23f', '#9b8cff', '#5fe3a1'][j % 5];
      if (flicker) { const fl = 0.35 + 0.65 * Math.max(0, Math.sin(t * 9 + j * 1.7)); c = new THREE.Color(c).multiplyScalar(lerp(1, fl, flicker)).getStyle(); }
      if (j === gold) c = '#ffd23f'; LK.set(j, chest(a), chest(b), eo(u), c); }); LK.commit(); };
  add({ id: 'G01', at: cut(6), transition: { type: 'dissolve', dur: 0.2 }, note: 'everyone to everyone', draw(lt, d, t, blit) { hideAll(); ring23(t, 1);
    allLines(t, eio(seg(t, Wd('comparing', 6) - 0.1, Wd('everyone', 6, 1) + 0.4)));
    const f = shot(cam, { target: V3(0, 0.4, 0.3), dist: 7.6, yaw: 0.15, pitch: -0.74, fov: 40 }, { target: V3(0, 0.4, 0.2), dist: 8.4, yaw: 0.45, pitch: -0.8, fov: 40 }, lt, d, t);
    R(ST, LOOK_S, f); blit(); } });
  add({ id: 'H01', at: cut(7), note: '253 pairs counter', draw(lt, d, t, blit) { hideAll(); ring23(t, 1); allLines(t, 1);
    const f = shot(cam, { target: V3(0, 0.4, 0.2), dist: 8.4, yaw: 0.45, pitch: -0.8, fov: 40 }, { target: V3(0, 0.3, 0), dist: 9.5, yaw: 0.95, pitch: -0.55, fov: 40 }, lt, d, t);
    hud(nPairs, ST, 0, 0.78, -3); nPairs.at(eo(seg(t, Wd('two', 7) - 0.3, Wd('three', 7, 1) + 0.3))); nPairs.slam(eo(seg(t, Wd('two', 7) - 0.3, Wd('two', 7))));
    R(ST, LOOK_S, f); blit(); } });
  cue(Wd('two', 7) - 0.3, 'slam', { gain: 0.3 });

  // ===== L8 "And every single pair | is another chance | for a match." lines flicker, one pair lights up: same birthday
  const GOLD = sortedPairs.findIndex(([a, b]) => a === 4 && b === 15);
  add({ id: 'I01', at: cut(8), transition: { type: 'dissolve', dur: 0.25 }, note: 'a match', draw(lt, d, t, blit) { hideAll(); const m = Wd('match', 8) - 0.15, mk = seg(t, m, m + 0.3);
    const [ga, gb] = sortedPairs[GOLD]; ring23(t, 1, 1.5, (i) => (mk > 0 && (i === ga || i === gb) ? '#ffd23f' : null)); allLines(t, 1, 1 - mk * 0.5, mk > 0 ? GOLD : -1);
    if (mk > 0) { LK.set(GOLD, chest(ga), chest(gb), 1, '#ffd23f'); LK.mesh.scale.setScalar(1); LK.commit(); }
    const mid = chest(ga).add(chest(gb)).multiplyScalar(0.5);
    const f = shot(cam, { target: V3(0, 0.4, 0), dist: 8.6, yaw: 1.0, pitch: -0.55, fov: 40 }, { target: mid.clone().lerp(V3(0, 0.4, 0), 0.5), dist: 6.8, yaw: 1.15, pitch: -0.5, fov: 40 }, lt, d, t);
    place(ST, tagM1, tagM2); tagM1.group.position.copy(PW.pos[ga]).add(V3(0, 1.0, 0)); tagM2.group.position.copy(PW.pos[gb]).add(V3(0, 1.0, 0)); tagM1.show(pop(mk), cam); tagM2.show(pop(seg(t, m + 0.1, m + 0.4)), cam);
    sparks.forEach((s, i) => { place(ST, s); const p = i % 2 ? PW.pos[ga] : PW.pos[gb]; const r = (t - m) * 1.2; s.position.copy(p).add(V3(Math.cos(i * 2.1) * r * 0.5, 0.5 + r * 0.6, Math.sin(i * 2.1) * r * 0.5)); s.material.opacity = t > m ? Math.max(0, 1 - (t - m) / 1.2) : 0; });
    R(ST, LOOK_S, f); blit(); } });
  cue(Wd('match', 8) - 0.15, 'sparkle', { gain: 0.35 });

  // ===== L9 "Our brains think in straight lines, | but pairs grow much faster | than people." the chart
  add({ id: 'J01', at: cut(9), transition: { type: 'whip', dur: 0.3 }, note: 'people vs pairs chart', draw(lt, d, t, blit) { hideAll(); CH.group.visible = true;
    const k1 = eio(seg(t, Wd('think', 9) - 0.2, Wd('lines', 9) + 0.3)), k2 = eio(seg(t, Wd('pairs', 9) - 0.2, Wd('people', 9) + 0.2)); CH.update(k1, k2);
    chL1.visible = chL2.visible = true; chL1.scale.setScalar(Math.max(0.001, pop(seg(t, Wd('lines', 9) - 0.1, Wd('lines', 9) + 0.2)))); chL2.scale.setScalar(Math.max(0.001, pop(seg(t, Wd('faster', 9) - 0.2, Wd('faster', 9) + 0.1))));
    const f = shot(cam, { target: V3(0, 2.0, 0), dist: 8.2, yaw: -0.15, pitch: -0.02, fov: 38 }, { target: V3(0, 2.05, 0), dist: 7.6, yaw: 0.1, pitch: -0.02, fov: 38 }, lt, d, t);
    chL1.quaternion.copy(cam.quaternion); chL2.quaternion.copy(cam.quaternion);
    R(ST, LOOK_S, f); blit(); } });
  cue(Wd('pairs', 9) - 0.2, 'zip', { gain: 0.25 });

  // ===== L10 "So, that crazy coincidence? | It's often just math." two guests, same birthday, JUST MATH
  add({ id: 'K01', at: cut(10), transition: { type: 'flip', dur: 0.35 }, note: 'two guests same birthday', draw(lt, d, t, blit) { hideAll(); flick(t);
    const a = guests[0], b = guests[1]; a.group.position.set(-0.36, 0, 0.3); a.group.rotation.set(0, 1.25, 0); b.group.position.set(0.36, 0, 0.3); b.group.rotation.set(0, -1.25, 0); place(PT.scene, a, b);
    a.play('idle', t).talk(pulse(t, cut(10), Wd('coincidence', 10) + 0.4) * 0.8, 0.8); b.play('idle', t + 2); a.lookAt(b.at('Head'), 0.7); b.lookAt(a.at('Head'), 0.7);
    [2, 3, 4, 5].forEach((i) => { const [x, z, ry] = SPOTS[i]; guests[i].group.position.set(x * 1.15, 0, z - 0.4); guests[i].group.rotation.set(0, ry, 0); place(PT.scene, guests[i]); guests[i].play('idle', t + i); });
    const f = shot(cam, { target: V3(0, 1.45, 0.3), dist: 3.9, yaw: 0.05, pitch: -0.02, fov: 34 }, { target: V3(0, 1.5, 0.3), dist: 3.4, yaw: -0.05, pitch: -0.02, fov: 34 }, lt, d, t);
    place(PT.scene, tagM1, tagM2); tagM1.group.position.copy(a.at('Head')).add(V3(0, 0.3, 0)); tagM2.group.position.copy(b.at('Head')).add(V3(0, 0.3, 0));
    tagM1.show(pop(seg(t, Wd('crazy', 10) - 0.3, Wd('crazy', 10))), cam); tagM2.show(pop(seg(t, Wd('coincidence', 10) - 0.3, Wd('coincidence', 10))), cam);
    hud(math, PT.scene, 0, 0.66, -3); math.slam(eo(seg(t, Wd('math', 10) - 0.1, Wd('math', 10) + 0.25)));
    R(PT.scene, LOOK_IN, f); blit(); } });
  cue(Wd('crazy', 10) - 0.3, 'pop', { gain: 0.28 }); cue(Wd('coincidence', 10) - 0.3, 'pop', { gain: 0.28 }); cue(Wd('math', 10) - 0.1, 'slam', { gain: 0.3 });

  // ===== L11 "If you want more paradoxes ... | Things Explained." the party, cake candles, title
  add({ id: 'L01', at: cut(11), transition: { type: 'dissolve', dur: 0.3 }, note: 'end: party + title', draw(lt, d, t, blit) { hideAll(); guestsAt(t); flick(t);
    const f = shot(cam, { target: V3(0, 1.0, -1.4), dist: 2.4, yaw: 0.2, pitch: -0.25, fov: 36 }, { target: V3(0, 1.3, -1.0), dist: 6.2, yaw: 0.1, pitch: -0.12, fov: 38 }, lt, d, t);
    hud(endT, PT.scene, 0, 0.95, -5.2); endT.slam(eo(seg(t, Wd('things', 11) - 0.15, Wd('things', 11) + 0.2)));
    R(PT.scene, LOOK_IN, f); blit(); } });
  cue(Wd('things', 11) - 0.15, 'slam', { gain: 0.3 });
}
