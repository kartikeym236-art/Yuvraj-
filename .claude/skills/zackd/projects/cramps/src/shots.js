// "Why Period Cramps Hurt So Much" - zackd health format: glass body on the sky-blue void, real BodyParts3D anatomy,
// a sculpted anatomical uterus (uterus.js), slow eased camera (no handheld on anatomy), soft glows.
import * as THREE from 'three';
import { add, cue, cut, Wd, V3, eio, eo, seg, pulse, lerp, lineStart, lineEnd, TL } from './core/timeline.js';
import { actor, ACTOR_MODELS } from './core/actors.js';
import { shot, frame } from './core/camera.js';
import { nameTag } from './core/devices.js';
import * as SETS from './core/sets.js';
import * as FX from './core/fx.js';
import { bodyAnatomy, PARTS_PRELOAD } from './core/anatomy_body.js';
import { organMat, glowSprite } from './core/materials.js';
import { A } from './core/assets.js';
import { uterus, tablet } from './uterus.js';

const ORG = ['pelvis', 'spine', 'ribcage', 'bladder', 'smallint', 'largeint', 'stomach', 'liver', 'heartwall', 'heart'];
export const PRELOAD = { hdri: { studio: 'assets/hdri/studio_small_09_2k.hdr' }, models: { xbot: ACTOR_MODELS.xbot, michelle: ACTOR_MODELS.michelle, soldier: ACTOR_MODELS.soldier }, obj: PARTS_PRELOAD(ORG) };
const SKY = '#5BC4F0';

export async function buildShots(E) {
  const cam = E.camera(30); cam.near = 0.004; cam.far = 80; cam.updateProjectionMatrix();
  const LOOK = { aperture: 0.0009, maxblur: 0.007, bloom: 0.22, bloomThreshold: 0.8, ao: 0, vignette: 0.3, warm: 0.04 };
  // ================= glass body =================
  const V = SETS.studioVoid(A.env.studio, SKY);
  const man = actor('xbot'); man.part('Joints', false); V.scene.add(man.group);
  const glass = SETS.glassMaterial('#EAF6FF', { base: 0.05, rim: 0.7 }); man.root.traverse((o) => { if (o.isMesh) { o.material = glass; o.renderOrder = 6; o.castShadow = false; } });
  for (const b of ['LeftUpLeg', 'RightUpLeg']) if (man.bones[b]) man.bones[b].scale.set(1.08, 1, 1.08);
  if (man.bones.Hips) man.bones.Hips.scale.set(1.1, 1, 1.05);
  const pose = (t) => man.play('idle', 0.6).pose({ spine: [0.02 * Math.sin(t * 0.9), 0, 0] });
  pose(0); man.group.updateMatrixWorld(true);
  const BODY = bodyAnatomy(A); V.scene.add(BODY.group);
  { // fit the (male) BodyParts3D organs into the figure: scale by hips->neck length, put the pelvis on the hips
    const hips = man.at('Hips'), neck = man.at('Neck'); BODY.group.updateMatrixWorld(true);
    const pc = new THREE.Box3().setFromObject(BODY.parts.bones[0].parent.children.find(() => true) ? BODY.pieces.pelvis : BODY.group).getCenter(new THREE.Vector3());
    const sp = new THREE.Box3().setFromObject(BODY.pieces.spine); const s = (neck.y - hips.y) / (sp.max.y - pc.y) * 0.98;
    BODY.group.scale.setScalar(s); BODY.group.updateMatrixWorld(true);
    const pc2 = new THREE.Box3().setFromObject(BODY.pieces.pelvis).getCenter(new THREE.Vector3()); BODY.group.position.add(hips.clone().sub(pc2)).add(V3(0, 0.0, 0.005)); }
  BODY.show(['bones', 'bladder', 'gut', 'stomach', 'liver', 'heart']);
  const fade = (G, o) => (BODY.parts[G] || []).forEach((p) => p.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = o < 1; m.material.opacity = o; m.material.depthWrite = o >= 1; } }));
  fade('gut', 0.22); fade('liver', 0.3); fade('bones', 0.4);
  const stomachMat = (() => { let m = null; (BODY.parts.stomach || []).forEach((p) => p.traverse((q) => { if (q.isMesh) { q.material = q.material.clone(); m = q.material; } })); return m; })();
  const U1 = uterus(E, { detail: 0.6 }); V.scene.add(U1.group);
  BODY.group.updateMatrixWorld(true); const pel = new THREE.Box3().setFromObject(BODY.pieces.pelvis), pelC = pel.getCenter(new THREE.Vector3());
  U1.group.position.copy(pelC).add(V3(0, 0.012, 0.004)); U1.group.rotation.x = 0.55;                       // anteverted, over the bladder
  const stC = BODY.centre('stomach');
  const xBars = [0, 1].map((i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.01), new THREE.MeshBasicMaterial({ color: '#e0262d', toneMapped: false, transparent: true })); m.rotation.z = i ? 0.75 : -0.75; m.renderOrder = 30; m.material.depthTest = false; V.scene.add(m); return m; });
  const tagSt = nameTag('STOMACH', { color: '#7a8796', w: 0.2 }), tagUt = nameTag('UTERUS', { color: '#d0303a', w: 0.2 }); V.scene.add(tagSt.group, tagUt.group);
  const daysC = FX.counter({ from: 1, to: 3, fmt: (v) => `DAY ${Math.min(3, Math.floor(v))}`, height: 0.12, color: '#ffffff', depthColor: '#00000066' }); V.scene.add(daysC.group);
  // ================= close-up studio =================
  const C = SETS.studioVoid(A.env.studio, SKY);
  const U2 = uterus(E); U2.group.scale.setScalar(0.012); U2.group.position.set(0, 1.25, 0); U2.group.rotation.x = 0.12; C.scene.add(U2.group);
  const U3 = uterus(E, { detail: 0.7 }); U3.group.scale.setScalar(0.009); U3.group.position.set(0.55, 1.25, 0); C.scene.add(U3.group);
  const heart = new THREE.Group(); for (const k of ['heartwall', 'heart']) { const g = A.obj[k].clone(); g.traverse((m) => { if (m.isMesh) m.material = organMat(k === 'heart' ? 'artery' : 'heart'); }); heart.add(g); }
  { const b = new THREE.Box3().setFromObject(heart), c = b.getCenter(new THREE.Vector3()); heart.children.forEach((g) => g.position.sub(c)); }
  const heartP = new THREE.Group(); heartP.add(heart); heartP.scale.setScalar(0.0065); C.scene.add(heartP);
  const pgTag = nameTag('PROSTAGLANDINS', { color: '#e08a00', w: 0.62 }), heartTag = nameTag('HEART', { color: '#b3161e', w: 0.34 }), uTag = nameTag('UTERUS', { color: '#d0303a', w: 0.36 }); C.scene.add(pgTag.group, heartTag.group, uTag.group);
  const sq = FX.bigText('SQUEEZE!', { height: 0.2, color: '#ffffff', stroke: '#b3161e', strokeW: 30, depthColor: '#00000066' }); C.scene.add(sq.group);
  const x10 = FX.bigText('×10', { height: 0.22, color: '#ffd23a', stroke: '#6a3a00', strokeW: 24, depthColor: '#00000066' }); C.scene.add(x10.group);
  const noO2 = FX.bigText('NO O₂', { height: 0.12, color: '#ffffff', stroke: '#1d4a63', strokeW: 24, depthColor: '#00000066' }); C.scene.add(noO2.group);
  const pill = tablet(); pill.group.scale.setScalar(0.012); C.scene.add(pill.group);
  const ibuTag = nameTag('IBUPROFEN', { color: '#b5652e', w: 0.46 }); C.scene.add(ibuTag.group);
  // ================= fist =================
  const Fs = SETS.studioVoid(A.env.studio, SKY);
  const her = actor('michelle'); her.gripAxis = 'x'; Fs.scene.add(her.group);
  const timer = FX.counter({ from: 0, to: 60, fmt: (v) => `0:${String(Math.floor(v)).padStart(2, '0')}`, height: 0.09, color: '#ffffff', depthColor: '#00000066' }); Fs.scene.add(timer.group);
  const burn = glowSprite('#ff3a1a', 0.32); Fs.scene.add(burn);

  // ================= helpers =================
  const tagScale = (tg) => { tg.group.scale.multiplyScalar(Math.min(1, cam.position.distanceTo(tg.group.position) / 2.6)); };   // same on-screen size at any distance
  const R = (scene, look = LOOK, f) => E.render(scene, cam, f ? { ...look, focus: f } : look);
  const faceCam = (o) => o.quaternion.copy(cam.quaternion);
  const inFront = (o, x, y, d) => { o.position.copy(cam.position).add(V3(x, y, -d).applyQuaternion(cam.quaternion)); faceCam(o); return o; };
  const ut = U1.group.position, gbHide = () => { xBars.forEach((b) => (b.visible = false)); tagSt.group.visible = tagUt.group.visible = false; daysC.group.visible = false; if (stomachMat) { stomachMat.emissive?.set('#000000'); } };
  const cHide = () => { [U2.group, U3.group, heartP, pgTag.group, heartTag.group, uTag.group, sq.group, x10.group, noO2.group, pill.group, ibuTag.group].forEach((o) => (o.visible = false)); };
  const cramp = (t, base = 0.2, per = 1.6) => { const ph = (t / per) % 1; return base + (1 - base) * Math.pow(Math.max(0, Math.sin(ph * Math.PI)), 1.6); };

  // ===== L0 "Why do period cramps | hurt so much?" - the glass body, slow push into the pelvis, a red glow inside
  add({ id: 'A01', at: 0, note: 'glass body push to pelvis', draw(lt, d, t, blit) { gbHide(); pose(t);
    const k = cramp(t, 0.1, 1.5); U1.update(t, { squeeze: 0.4 * k, pain: 0.6 * k, flow: 1 });
    const f = shot(cam, { target: V3(0, 1.0, 0), dist: 4.6, yaw: 0.35, pitch: -0.02, fov: 32 }, { target: ut.clone().add(V3(0, 0.03, 0)), dist: 1.1, yaw: 0.25, pitch: -0.05, fov: 30 }, lt, d, t, { hand: 0, ease: 'cubic' });
    R(V.scene, LOOK, f); blit(); } });
  // ===== L1 "It's not your stomach, | it's a muscle | choking itself!" - the stomach gets an X, then down to the uterus
  add({ id: 'A02', at: cut(1), transition: { type: 'dissolve', dur: 0.25 }, note: 'not the stomach', draw(lt, d, t, blit) { gbHide(); pose(t);
    U1.update(t, { squeeze: 0.2, flow: 1 });
    const kx = eo(seg(t, Wd('stomach', 1) - 0.1, Wd('stomach', 1) + 0.3)); xBars.forEach((b) => { b.visible = kx > 0; b.position.copy(stC).add(V3(0, 0, 0.12)); faceCam(b); b.rotateZ(b === xBars[0] ? -0.75 : 0.75); b.scale.set(Math.max(0.001, kx), 1, 1); });
    tagSt.group.visible = true; tagSt.group.position.copy(stC).add(V3(0, 0.11, 0.1)); tagSt.show(eo(seg(t, cut(1), cut(1) + 0.3)), cam); tagScale(tagSt);
    if (stomachMat) { stomachMat.emissive.set('#ff2020'); stomachMat.emissiveIntensity = 0.0; }
    const f = shot(cam, { target: stC.clone(), dist: 1.15, yaw: 0.2, pitch: -0.03, fov: 30 }, { target: stC.clone().add(V3(0, -0.02, 0)), dist: 1.0, yaw: 0.15, pitch: -0.03, fov: 30 }, lt, d, t, { hand: 0 });
    R(V.scene, LOOK, f); blit(); } });
  cue(Wd('stomach', 1), 'tock', { gain: 0.35 });
  add({ id: 'A03', at: Wd('muscle', 1) - 0.3, note: 'down to the uterus, it chokes', draw(lt, d, t, blit) { gbHide(); pose(t);
    const kc = eio(seg(t, Wd('choking', 1) - 0.1, Wd('choking', 1) + 0.6)); U1.update(t, { squeeze: kc * (0.85 + 0.15 * Math.sin(t * 9)), pinch: kc, pain: kc, flow: 1 - kc });
    tagUt.group.visible = true; tagUt.group.position.copy(ut).add(V3(0, 0.06, 0.05)); tagUt.show(eo(seg(t, Wd('muscle', 1) - 0.1, Wd('muscle', 1) + 0.25)), cam); tagScale(tagUt);
    const f = shot(cam, { target: stC.clone(), dist: 1.0, yaw: 0.15, pitch: -0.03, fov: 30 }, { target: ut.clone(), dist: 0.55, yaw: 0.1, pitch: -0.08, fov: 30 }, lt, d, t, { hand: 0, ease: 'cubic' });
    R(V.scene, LOOK, f); blit(); } });
  // ===== L2 "Every month, | your uterus builds | a soft, thick lining | ready for a baby." - cut-away, the lining grows
  add({ id: 'B01', at: cut(2), transition: { type: 'zoomblur', dur: 0.35 }, note: 'lining builds (cut-away)', draw(lt, d, t, blit) { cHide(); U2.group.visible = true;
    const g = eio(seg(t, Wd('builds', 2) - 0.3, Wd('baby', 2))); U2.update(t, { cut: 1, lining: 0.15 + 0.85 * g, flow: 1 });
    const f = shot(cam, { target: V3(0, 1.22, 0), dist: 2.4, yaw: 0.3, pitch: 0.02, fov: 30 }, { target: V3(0, 1.28, 0), dist: 1.7, yaw: 0.06, pitch: 0.0, fov: 30 }, lt, d, t, { hand: 0 });
    R(C.scene, LOOK, f); blit(); } });
  // ===== L3 "No baby? | Then that lining | has to come out." - the lining sheds and flows out through the cervix
  add({ id: 'B02', at: cut(3), note: 'lining sheds', draw(lt, d, t, blit) { cHide(); U2.group.visible = true;
    const k = eio(seg(t, Wd('lining', 3) - 0.2, lineEnd(3) + 0.3)); U2.update(t, { cut: 1, lining: 1 - 0.75 * k, shed: Math.min(1, k * 1.6), squeeze: 0.15 * k, flow: 1 });
    const f = shot(cam, { target: V3(0, 1.22, 0), dist: 1.7, yaw: 0.06, pitch: 0, fov: 30 }, { target: V3(0, 1.08, 0), dist: 1.9, yaw: -0.08, pitch: 0.03, fov: 30 }, lt, d, t, { hand: 0 });
    R(C.scene, LOOK, f); blit(); } });
  // ===== L4 "So it floods the uterus | with tiny messengers | called prostaglandins, | and they give one order: | squeeze!"
  add({ id: 'C01', at: cut(4), transition: { type: 'dissolve', dur: 0.3 }, note: 'prostaglandins flood', draw(lt, d, t, blit) { cHide(); U2.group.visible = true;
    const kp = eio(seg(t, Wd('floods', 4) - 0.2, Wd('prostaglandins', 4) + 0.6)), ks = eo(seg(t, Wd('squeeze', 4) - 0.05, Wd('squeeze', 4) + 0.3));
    U2.update(t, { cut: 1, lining: 0.6, pg: kp, pgCount: 0.12 + 0.3 * kp, squeeze: ks * (0.9 + 0.1 * Math.sin(t * 10)), flow: 1 - 0.3 * ks, pain: ks * 0.6 });
    pgTag.group.visible = true; pgTag.show(eo(seg(t, Wd('prostaglandins', 4) - 0.1, Wd('prostaglandins', 4) + 0.25)), cam); pgTag.group.scale.multiplyScalar(0.58); inFront(pgTag.group, 0, 0.3, 1.6);
    sq.group.visible = true; inFront(sq.group, 0, 0.14, 1.6); sq.slam(ks); sq.group.scale.multiplyScalar(0.48);
    const f = shot(cam, { target: V3(0, 1.28, 0), dist: 1.9, yaw: -0.05, pitch: 0, fov: 30 }, { target: V3(0, 1.3, 0), dist: 1.45, yaw: 0.1, pitch: -0.02, fov: 30 }, lt, d, t, { hand: 0 });
    R(C.scene, LOOK, f); blit(); } });
  cue(Wd('squeeze', 4), 'slam', { gain: 0.45 }); cue(Wd('prostaglandins', 4) - 0.1, 'sparkle', { gain: 0.3 });
  // ===== L5 "The uterus squeezes | as hard as your heart | pumps blood, | so hard that it pinches | its own blood vessels shut."
  add({ id: 'D01', at: cut(5), transition: { type: 'whip', dur: 0.3 }, note: 'uterus + heart, same force', draw(lt, d, t, blit) { cHide(); U3.group.visible = true; U3.group.position.set(0.27, 1.22, 0); U3.group.scale.setScalar(0.0062);
    const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 1.3)), 3); U3.update(t, { squeeze: 0.25 + 0.75 * beat, flow: 1, pain: 0.3 * beat });
    const kh = eo(seg(t, Wd('heart', 5) - 0.2, Wd('heart', 5) + 0.3)); heartP.visible = kh > 0; heartP.position.set(-0.27, 1.25, 0); heartP.scale.setScalar(0.0042 * Math.max(0.001, kh) * (1 + 0.08 * beat)); heartP.rotation.y = 0.3;
    heartTag.group.visible = true; heartTag.group.position.set(-0.27, 1.55, 0.1); heartTag.show(kh, cam); uTag.group.visible = true; uTag.group.position.set(0.27, 1.55, 0.1); uTag.show(eo(seg(t, cut(5), cut(5) + 0.3)), cam);
    const f = shot(cam, { target: V3(0, 1.3, 0), dist: 3.5, yaw: 0.02, pitch: -0.02, fov: 30 }, { target: V3(0, 1.3, 0), dist: 3.2, yaw: -0.05, pitch: -0.02, fov: 30 }, lt, d, t, { hand: 0 });
    R(C.scene, LOOK, f); U3.group.scale.setScalar(0.009); blit(); } });
  for (let k = 0; k < 4; k++) cue(Wd('heart', 5) + k * 0.77, 'heartbeat', { gain: 0.3 });
  add({ id: 'D02', at: Wd('pinches', 5) - 0.3, transition: { type: 'zoomblur', dur: 0.3 }, note: 'vessels pinch shut', draw(lt, d, t, blit) { cHide(); U2.group.visible = true;
    const kp = eio(seg(t, Wd('pinches', 5), Wd('shut', 5) + 0.2)); U2.update(t, { squeeze: 0.3 + 0.6 * kp, pinch: kp, flow: 1 - kp, pain: 0.3 * kp, oxy: 1 });
    const side = U2.group.localToWorld(V3(-14, -4, 10)); const f = shot(cam, { target: side.clone(), dist: 1.2, yaw: -0.55, pitch: -0.05, fov: 28 }, { target: side.clone(), dist: 0.95, yaw: -0.45, pitch: -0.05, fov: 28 }, lt, d, t, { hand: 0 });
    R(C.scene, { ...LOOK, aperture: 0.0025 }, f); blit(); } });
  cue(Wd('shut', 5), 'thud', { gain: 0.35 });
  // ===== L6 "No blood | means no oxygen, | and a muscle | without oxygen | hurts." - flow stops, O2 fades, the muscle burns red
  add({ id: 'D03', at: cut(6), note: 'no blood, no oxygen, pain', draw(lt, d, t, blit) { cHide(); U2.group.visible = true;
    const ko = eio(seg(t, Wd('oxygen', 6) - 0.3, Wd('oxygen', 6) + 0.5)), kh = eo(seg(t, Wd('hurts', 6) - 0.15, Wd('hurts', 6) + 0.3));
    U2.update(t, { squeeze: 0.9 + 0.1 * Math.sin(t * 8), pinch: 1, flow: 0.02, oxy: 1 - ko, pain: 0.35 + 0.65 * kh });
    noO2.group.visible = ko > 0; inFront(noO2.group, 0, 0.26, 1.5); noO2.slam(ko) ;
    const f = shot(cam, { target: V3(0, 1.26, 0), dist: 2.4, yaw: 0.25, pitch: -0.02, fov: 30 }, { target: V3(0, 1.26, 0), dist: 2.0, yaw: 0.12, pitch: -0.02, fov: 30 }, lt, d, t, { hand: kh * 0.6 });
    R(C.scene, { ...LOOK, warm: 0.2 * kh }, f); blit(); } });
  cue(Wd('hurts', 6), 'slam', { gain: 0.35 });
  // ===== L7 "Squeeze your fist | as hard as you can | for a minute, | and it starts to burn." - her fist, the timer, the burn
  add({ id: 'E01', at: cut(7), transition: { type: 'flip', dur: 0.3 }, note: 'fist squeeze', draw(lt, d, t, blit) {
    her.group.position.set(0, 0, 0); her.group.rotation.set(0, 0, 0); const kf = eo(seg(t, Wd('fist', 7) - 0.2, Wd('fist', 7) + 0.3)), tr = Math.sin(t * 38) * 0.015 * kf;
    her.play('idle', 0.8).aim('R', { upper: [-0.3, -0.6, 0.75], fore: [0.1 + tr, 0.95, 0.3], palm: [0, 0, -1] }).grip('R', 0.3 + 0.7 * kf, { thumb: 0.4 + 0.6 * kf });
    const hand = her.at('RightHand'), fore = her.at('RightForeArm');
    const kb = eo(seg(t, Wd('burn', 7) - 0.4, Wd('burn', 7) + 0.4)); burn.position.copy(fore).lerp(hand, 0.55); burn.material.opacity = 0.75 * kb * (0.7 + 0.3 * Math.sin(t * 9)); burn.scale.setScalar(0.32 + 0.05 * Math.sin(t * 7));
    timer.group.visible = true; inFront(timer.group, -0.04, 0.2, 1.0); timer.slam(eo(seg(t, Wd('minute', 7) - 0.4, Wd('minute', 7)))); timer.at(seg(t, Wd('minute', 7) - 0.4, lineEnd(7)));
    const f = shot(cam, { target: hand.clone().lerp(fore, 0.3), dist: 0.85, yaw: 0.95, pitch: 0.12, fov: 30 }, { target: hand.clone().lerp(fore, 0.2), dist: 0.62, yaw: 0.8, pitch: 0.1, fov: 30 }, lt, d, t, { hand: 0.3 });
    R(Fs.scene, { ...LOOK, aperture: 0.002, warm: 0.15 * kb }, f); blit(); } });
  // ===== L8 "Now imagine that | deep inside your belly, | again and again, | for days." - back in the glass body, cramp after cramp
  add({ id: 'F01', at: cut(8), transition: { type: 'dissolve', dur: 0.35 }, note: 'again and again, for days', draw(lt, d, t, blit) { gbHide(); pose(t);
    const k = cramp(t, 0.15, 1.1); U1.update(t, { squeeze: 0.9 * k, pinch: 0.8 * k, pain: k, flow: 1 - 0.8 * k });
    daysC.group.visible = t > Wd('days', 8) - 0.5; inFront(daysC.group, 0, 0.12, 0.9); daysC.slam(eo(seg(t, Wd('days', 8) - 0.5, Wd('days', 8) - 0.2))); daysC.at(seg(t, Wd('days', 8) - 0.3, lineEnd(8) + 0.2) * 2.99);
    const f = shot(cam, { target: ut.clone().add(V3(0, 0.08, 0)), dist: 1.6, yaw: -0.4, pitch: -0.02, fov: 30 }, { target: ut.clone(), dist: 0.8, yaw: -0.2, pitch: -0.05, fov: 30 }, lt, d, t, { hand: 0 });
    R(V.scene, { ...LOOK, warm: 0.15 }, f); blit(); } });
  for (let k = 0; k < 4; k++) cue(cut(8) + 0.5 + k * 1.1, 'thud', { gain: 0.2 });
  // ===== L9 "Some bodies make | about 10 times more | prostaglandins, | so their cramps | are way worse." - two uteri, x10
  add({ id: 'G01', at: cut(9), transition: { type: 'whip', dur: 0.3 }, note: 'x10 prostaglandins', draw(lt, d, t, blit) { cHide(); U2.group.visible = U3.group.visible = true;
    U2.group.position.set(-0.19, 1.22, 0); U2.group.scale.setScalar(0.0042); U3.group.position.set(0.19, 1.22, 0); U3.group.scale.setScalar(0.0042);
    const k10 = eio(seg(t, Wd('10', 9) - 0.2, Wd('prostaglandins', 9) + 0.4)), kw = eo(seg(t, Wd('worse', 9) - 0.3, Wd('worse', 9) + 0.3));
    U2.update(t, { cut: 1, lining: 0.5, pg: 1, pgCount: 0.08, squeeze: 0.2 * cramp(t, 0, 1.4), flow: 1 });
    U3.update(t, { cut: 1, lining: 0.5, pg: 1, pgCount: 0.08 + 0.92 * k10, squeeze: (0.3 + 0.6 * kw) * cramp(t, 0.3, 0.9), pinch: 0.7 * kw, pain: 0.3 + 0.7 * kw, flow: 1 - 0.7 * kw });
    x10.group.visible = true; inFront(x10.group, 0.1, 0.2, 1.7); x10.slam(eo(seg(t, Wd('10', 9) - 0.1, Wd('10', 9) + 0.25)));
    const f = shot(cam, { target: V3(0, 1.26, 0), dist: 2.1, yaw: 0, pitch: -0.02, fov: 30 }, { target: V3(0.03, 1.26, 0), dist: 1.85, yaw: 0.04, pitch: -0.02, fov: 30 }, lt, d, t, { hand: 0 });
    R(C.scene, LOOK, f); U2.group.position.set(0, 1.25, 0); U2.group.scale.setScalar(0.012); U3.group.position.set(0.55, 1.25, 0); U3.group.scale.setScalar(0.009); blit(); } });
  cue(Wd('10', 9), 'slam', { gain: 0.35 });
  // ===== L10 "That's why ibuprofen helps, | it stops the messengers | before the squeeze." - the tablet dissolves, messengers vanish, blood flows again
  add({ id: 'H01', at: cut(10), transition: { type: 'flip', dur: 0.3 }, note: 'ibuprofen stops the messengers', draw(lt, d, t, blit) { cHide(); U2.group.visible = true;
    const kd = eio(seg(t, Wd('ibuprofen', 10) + 0.3, Wd('stops', 10) + 0.4)), ko = eio(seg(t, Wd('stops', 10), Wd('before', 10) + 0.6));
    pill.group.visible = true; pill.group.position.set(0.28 - 0.1 * kd, lerp(1.9, 1.55, eo(seg(lt, 0, 0.8))), 0.15); pill.group.rotation.set(0.6 + t * 0.6, t * 0.8, 0.2); pill.dissolve(kd, t);
    ibuTag.group.visible = true; ibuTag.group.position.set(0.28, 1.82, 0.15); ibuTag.show(eo(seg(t, Wd('ibuprofen', 10) - 0.1, Wd('ibuprofen', 10) + 0.25)) * (1 - kd), cam);
    U2.update(t, { cut: 1, lining: 0.5, pg: 1 - ko, pgCount: 0.4 * (1 - ko), squeeze: 0.5 * (1 - ko), pinch: 0.6 * (1 - ko), flow: 0.3 + 0.7 * ko, pain: 0.4 * (1 - ko), oxy: ko });
    const f = shot(cam, { target: V3(0.05, 1.32, 0), dist: 2.1, yaw: 0.2, pitch: -0.03, fov: 30 }, { target: V3(0, 1.28, 0), dist: 1.6, yaw: 0.05, pitch: -0.02, fov: 30 }, lt, d, t, { hand: 0 });
    R(C.scene, LOOK, f); blit(); } });
  cue(Wd('ibuprofen', 10) + 0.3, 'fizz', { gain: 0.35 });
  // ===== L11 "So cramps | aren't your stomach, | they're your uterus | squeezing so hard | it chokes itself." - full body, X on stomach, uterus chokes
  add({ id: 'I01', at: cut(11), transition: { type: 'dissolve', dur: 0.35 }, note: 'summary', draw(lt, d, t, blit) { gbHide(); pose(t);
    const kx = eo(seg(t, Wd('stomach', 11) - 0.1, Wd('stomach', 11) + 0.3)), ku = eo(seg(t, Wd('uterus', 11) - 0.1, Wd('uterus', 11) + 0.3)), kc = eio(seg(t, Wd('squeezing', 11), Wd('chokes', 11) + 0.4));
    xBars.forEach((b) => { b.visible = kx > 0; b.position.copy(stC).add(V3(0, 0, 0.12)); faceCam(b); b.rotateZ(b === xBars[0] ? -0.75 : 0.75); b.scale.set(Math.max(0.001, kx), 1, 1); });
    tagUt.group.visible = true; tagUt.group.position.copy(ut).add(V3(0, 0.085, 0.06)); tagUt.show(ku, cam); tagScale(tagUt);
    U1.update(t, { squeeze: kc * (0.85 + 0.15 * Math.sin(t * 9)), pinch: kc, pain: 0.2 + 0.8 * kc, flow: 1 - kc });
    const f = shot(cam, { target: V3(0, 1.12, 0.02), dist: 2.4, yaw: 0.3, pitch: -0.02, fov: 30 }, { target: ut.clone().add(V3(0, 0.1, 0)), dist: 1.5, yaw: 0.15, pitch: -0.03, fov: 30 }, lt, d, t, { hand: 0 });
    R(V.scene, LOOK, f); blit(); } });
  cue(Wd('chokes', 11), 'heartbeat', { gain: 0.3 });
}
