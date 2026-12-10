// "The Fermi Paradox" - Things Explained paradox reel (voice: data/voiceover.mp3).
// The galaxy (hundreds of billions of stars), planets, older suns, a civilization spreading across the galaxy in a blink,
// then silence: a radio astronomer, a flat signal, an empty sky, four answers (rare / self-destruct / silent / first).
import * as THREE from 'three';
import { add, cue, cut, Wd, V3, eio, eo, ei, seg, pulse, lerp } from './core/timeline.js';
import { actor, ACTOR_MODELS } from './core/actors.js';
import { shot } from './core/camera.js';
import { nameTag } from './core/devices.js';
import { room } from './core/rooms.js';
import * as FX from './core/fx.js';
import { glowSprite } from './core/materials.js';
import { A } from './core/assets.js';
import { sun } from './core/tech_props.js';
import { camPin, pop, rnd, starfield, galaxy } from './px_kit.js';
import { earth, planet, dish, console_, galaxyOverlay } from './fm_props.js';

export const PRELOAD = { hdri: { studio: 'assets/hdri/studio_small_09_2k.hdr' },
  tex: { earthDay: 'assets/earth/earth_day_4096.jpg', earthLights: 'assets/earth/earth_lights_2048.png', clouds: 'assets/earth/earth_clouds_1024.png' },
  models: { rpm: ACTOR_MODELS.rpm, xbot: ACTOR_MODELS.xbot, soldier: ACTOR_MODELS.soldier, michelle: ACTOR_MODELS.michelle } };

export async function buildShots(E) {
  const cam = E.camera(34); cam.far = 9000; cam.updateProjectionMatrix();
  const LOOK_SP = { aperture: 0, bloom: 0.55, bloomThreshold: 0.35, ao: 0, vignette: 0.45, warm: 0, contrast: 1.05 };
  const LOOK_IN = { aperture: 0.0016, maxblur: 0.009, bloom: 0.3, bloomThreshold: 0.75, ao: 0.6, vignette: 0.38, warm: 0.02 };
  const LOOK_N = { aperture: 0.0006, maxblur: 0.006, bloom: 0.45, bloomThreshold: 0.5, ao: 0.4, vignette: 0.42, warm: 0, contrast: 1.05 };

  // ---------- sets ----------
  // deep space: galaxy + overlay (colonies / life)
  const SP = new THREE.Scene(); SP.background = new THREE.Color('#010205'); SP.add(starfield(6000, 600, { size: 1.4 }));
  const GX = galaxy(90000, 12); SP.add(GX.group); const OV = galaxyOverlay(9000, 12, 4.5); GX.group.add(OV.points);
  const SEED = V3(9.5, 0, 2.5);
  // star systems
  const SY = new THREE.Scene(); SY.background = new THREE.Color('#010205'); SY.add(starfield(5000, 500, { size: 1.4 })); SY.environment = A.env.studio; SY.environmentIntensity = 0.04;
  const STAR = sun(); STAR.group.scale.setScalar(0.9); SY.add(STAR.group); const starL = new THREE.PointLight('#fff1d8', 60, 0, 1.2); SY.add(starL);
  const OLD = sun(); OLD.group.scale.setScalar(2.2); OLD.group.children[0].material.color.set('#ff7a5a'); SY.add(OLD.group);
  const PL = [planet({ seed: 2, r: 0.18, sea: '#8a6a4a', land: '#6a4a2a', atm: null }), planet({ seed: 5, r: 0.3, sea: '#c9a26a', band: true, atm: '#ffd9a0' }),
    planet({ seed: 7, r: 0.34, sea: '#1d4f8a', land: '#5b7a3a', atm: '#8fc8ff', blobs: 16, blobR: 45 }), planet({ seed: 9, r: 0.6, sea: '#b98a5a', band: true, atm: null })];
  { const tx = A.tex.earthDay.clone(); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = THREE.RepeatWrapping; tx.repeat.set(-1, 1); tx.offset.set(0.3, 0); tx.needsUpdate = true;
    PL[2].mesh.material.map = tx; PL[2].mesh.material.color.set('#d8f0e0'); PL[2].mesh.material.needsUpdate = true; }   // a mirrored, re-tinted Earth: real-looking but not ours
  const ORB = [2.2, 3.3, 4.6, 6.4], PH = [0.5, 2.4, 4.4, 1.2];
  PL.forEach((p) => SY.add(p.group));
  const rings = ORB.map((r) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 6, 200), new THREE.MeshBasicMaterial({ color: '#4a6a8a', transparent: true, opacity: 0.5 })); m.rotation.x = Math.PI / 2; SY.add(m); return m; });
  const plPos = (i, t) => V3(Math.cos(PH[i] + t * (0.22 / (1 + i))) * ORB[i], 0, Math.sin(PH[i] + t * (0.22 / (1 + i))) * ORB[i]);
  // planets up close
  const PE = new THREE.Scene(); PE.background = new THREE.Color('#010205'); PE.add(starfield(6000, 500, { size: 1.5 }));
  { const L = new THREE.DirectionalLight('#fff6e8', 3.2); L.position.set(10, -2.5, -4); PE.add(L); PE.add(new THREE.AmbientLight('#203040', 0.08)); }
  const EA = earth(A); PE.add(EA.group);
  const AL = planet({ seed: 21, r: 1, sea: '#3a5a8a', land: '#8a7aa8', ice: '#e6e0f4', city: '#5fe3ff', atm: '#b88cff' }); AL.group.position.set(0, 0, -400); PE.add(AL.group);
  const flashes = Array.from({ length: 14 }, (_, i) => { const s = glowSprite(i % 3 ? '#ffb347' : '#ffffff', 0.4); s.material.depthTest = true; PE.add(s); return s; });
  // night: the radio telescope
  const NT = new THREE.Scene(); NT.background = new THREE.Color('#03060d'); NT.environment = A.env.studio; NT.environmentIntensity = 0.16;
  NT.add(starfield(7000, 800, { size: 1.6 })); { const band = galaxy(40000, 300, { arms: 2 }); band.group.rotation.set(1.25, 0.0, 0.7); band.group.position.set(-80, 150, -240); band.points.material.size = 1.2; band.points.material.opacity = 0.35; NT.add(band.group); }
  { const g = new THREE.Mesh(new THREE.CircleGeometry(400, 64), new THREE.MeshStandardMaterial({ color: '#1c2228', roughness: 1 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; NT.add(g);
    const moon = new THREE.DirectionalLight('#9fb8ff', 3.0); moon.position.set(-12, 18, 10); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); const sc = moon.shadow.camera; sc.left = sc.bottom = -14; sc.right = sc.top = 14; sc.far = 80; NT.add(moon);
    NT.add(new THREE.HemisphereLight('#3a4a6a', '#0a0c10', 0.5)); const lamp = new THREE.PointLight('#ffcf8a', 6, 9, 1.6); lamp.position.set(2.4, 2.4, 3.2); NT.add(lamp); }
  const DI = dish({ R: 5 }); DI.group.position.set(-3, 0, -6); DI.aim(0.95); NT.add(DI.group);
  const DI2 = dish({ R: 5 }); DI2.group.position.set(14, 0, -16); DI2.aim(1.0); NT.add(DI2.group);
  // control room
  const CR = room(E, { w: 6, d: 5, h: 2.8, wall: '#2c333c', floor: '#2a2d33', env: A.env.studio, sun: 0.6, window: false }); const CON = console_(); CON.group.position.set(0, 0, -1.6); CR.scene.add(CON.group);
  { const l = new THREE.PointLight('#bfe8ff', 3, 4, 1.5); l.position.set(0, 1.4, -0.8); CR.scene.add(l); }

  // ---------- people ----------
  const astro = actor('rpm', { shirt: '#d9dde2', pants: '#2c3440', skin: 0.85 }).face({ age: 0.3, stubble: 0.35, browColor: '#2a1d15' }).hair('neat', { color: '#1a120c', seed: 4 }).part('Beard', false);   // the radio astronomer
  const people = [astro];

  // ---------- emphasis ----------
  const H = (T) => { T.group.traverse((o) => { if (o.material) { o.material.depthTest = false; o.renderOrder = 50 + (o.renderOrder || 0); } }); return T; };
  const cStars = H(FX.counter({ from: 0, to: 4e11, fmt: (v) => `${Math.round(v).toLocaleString('en-US')} STARS`, height: 0.2, color: '#ffffff', depthColor: '#00000088' }));
  const cEarths = H(FX.counter({ from: 0, to: 1e10, fmt: (v) => `${Math.round(v).toLocaleString('en-US')} EARTHS?`, height: 0.2, color: '#7fe0ff', depthColor: '#00000088' }));
  const cOlder = H(FX.counter({ from: 0, to: 5e9, fmt: (v) => `+${Math.round(v).toLocaleString('en-US')} YEARS`, height: 0.2, color: '#ffb36a', depthColor: '#00000088' }));
  const cSpread = H(FX.counter({ from: 0, to: 1e7, fmt: (v) => `${Math.round(v).toLocaleString('en-US')} YEARS`, height: 0.2, color: '#7dff9a', depthColor: '#00000088' }));
  const qm = H(FX.bigText('?', { height: 0.6, color: '#ffffff', depthColor: '#00000099' }));
  const title = H(FX.bigText('THE FERMI PARADOX', { height: 0.24, color: '#ffffff', depthColor: '#00000099' }));
  const c0 = H(FX.bigText('0 SIGNALS', { height: 0.24, color: '#ff5a5a', depthColor: '#00000099' }));
  const onlyHere = H(FX.bigText('ONLY HERE?', { height: 0.22, color: '#7dff9a', depthColor: '#00000099' }));
  const first = H(FX.bigText('#1', { height: 0.62, color: '#ffd23f', depthColor: '#00000099' }));
  const endT = H(FX.bigText('Things Explained', { height: 0.42, color: '#ffffff', depthColor: '#00000088' }));
  const stSig = FX.stamp('NO SIGNAL', '#e0303a', { w: 0.95 }), stVis = FX.stamp('NO VISITORS', '#e0303a', { w: 0.95 });
  [stSig, stVis].forEach((s) => { s.group.material.depthTest = false; s.group.renderOrder = 60; });
  const tagSun = nameTag('OUR SUN: 4.6 BN YRS', { color: '#c98a1a', w: 3.0 }), tagOld = nameTag('THIS ONE: 10 BN YRS', { color: '#c0392b', w: 3.0 }), tagEarth = nameTag('EARTH-LIKE', { color: '#1f7fb5', w: 0.5 });
  const tagHere = nameTag('ONLY HERE?', { color: '#1f9d55', w: 0.9 });
  const huds = [cStars, cEarths, cOlder, cSpread, qm, title, c0, onlyHere, first, endT].map((h) => h.group);
  const tags = [tagSun, tagOld, tagEarth, tagHere].map((t) => t.group);

  // ---------- helpers ----------
  const place = (scene, ...objs) => objs.forEach((o) => { const g = o.group || o.mesh || o; if (g.parent !== scene) scene.add(g); g.visible = true; });
  const hideAll = () => { people.forEach((p) => (p.group.visible = false)); [...huds, ...tags, stSig.group, stVis.group, ...flashes].forEach((o) => (o.visible = false));
    OV.points.visible = false; PL.forEach((p) => (p.group.visible = true)); rings.forEach((r) => (r.visible = true)); OLD.group.visible = false; STAR.group.position.set(0, 0, 0); starL.position.set(0, 0, 0);
    EA.group.visible = true; AL.group.visible = false; EA.lights(1.2); };
  const hud = (T, scene, x, y, z = -3) => { place(scene, T.group); camPin(T.group, cam, x, y, z); return T; };
  const R = (scene, look, focus) => E.render(scene, cam, { ...look, focus });
  const aimFrom = (pos, target, fov = 34) => { const o = pos.clone().sub(target), d = o.length(); return { target, dist: d, yaw: Math.atan2(o.x, o.z), pitch: Math.asin(-o.y / d), fov }; };
  const system = (t) => { STAR.update(t); PL.forEach((p, i) => { p.group.position.copy(plPos(i, t)); p.mesh.rotation.y = t * 0.3; }); };
  const GREEN = [0.35, 2.2, 0.8];
  const spread = (front) => OV.paint((i, x, z) => { const d = Math.hypot(x - SEED.x, z - SEED.z), k = Math.min(1, Math.max(0, (front - d) / 1.6)); return k > 0 ? [GREEN[0] * k, GREEN[1] * k, GREEN[2] * k] : null; });
  const astroAtDish = (t, look = 1) => { place(NT, astro); astro.group.position.set(2.0, 0, 2.6); astro.group.rotation.set(0, -2.5, 0); astro.play('idle', t + 4); astro.lookAt(V3(-30, 60, -60), look); };

  // ===== L0 "Our galaxy has | hundreds of billions of stars." fly over the galaxy, the star counter races
  add({ id: 'A01', at: 0, note: 'galaxy fly-over + 400 bn counter', draw(lt, d, t, blit) { hideAll(); GX.update(t);
    const f = shot(cam, { target: V3(0, 0, 0), dist: 34, yaw: 0.3, pitch: -0.18, fov: 42 }, { target: V3(0, 0, 0), dist: 22, yaw: -0.1, pitch: -0.62, fov: 42 }, lt, d, t);
    hud(cStars, SP, 0, 0.66, -3); cStars.at(eo(seg(t, Wd('hundreds', 0) - 0.1, Wd('stars', 0) + 0.2))); cStars.slam(eo(seg(t, Wd('hundreds', 0) - 0.2, Wd('hundreds', 0) + 0.1)));
    R(SP, LOOK_SP, f); blit(); } });
  cue(Wd('hundreds', 0) - 0.2, 'zip', { gain: 0.28 }); cue(Wd('stars', 0), 'slam', { gain: 0.25 });

  // ===== L1 "Most of them have planets, | and billions could be | a lot like Earth." a star system, push to the blue planet
  add({ id: 'B01', at: cut(1), transition: { type: 'whip', dur: 0.3 }, note: 'star system, earth-like planet', draw(lt, d, t, blit) { hideAll(); system(t);
    const ep = plPos(2, t), k = eio(seg(t, Wd('billions', 1), Wd('like', 1)));
    const fr = { target: V3(0, 0, 0).lerp(ep, k), dist: lerp(lerp(15, 12, eio(lt / d)), 2.3, k), yaw: lerp(lerp(0.4, 0.2, eio(lt / d)), Math.atan2(-ep.x, -ep.z) + 0.75, k), pitch: lerp(-0.5, -0.12, k), fov: lerp(40, 36, k) };
    shot(cam, fr, fr, lt, d, t);
    place(SY, tagEarth); tagEarth.group.position.copy(ep).add(V3(0, 0.44, 0)); tagEarth.show(pop(seg(t, Wd('earth', 1) - 0.2, Wd('earth', 1) + 0.15)), cam);
    hud(cEarths, SY, 0, 0.66, -3); cEarths.at(eo(seg(t, Wd('billions', 1) - 0.1, Wd('like', 1)))); cEarths.slam(eo(seg(t, Wd('billions', 1) - 0.2, Wd('billions', 1) + 0.1)));
    if (t > Wd('earth', 1) - 0.3) cEarths.group.visible = false;
    R(SY, { ...LOOK_SP, bloom: lerp(0.55, 0.12, k), bloomThreshold: lerp(0.35, 0.9, k), exposure: lerp(1, 0.55, k) }, 3); blit(); } });
  cue(Wd('planets', 1) - 0.1, 'sparkle', { gain: 0.25 }); cue(Wd('billions', 1) - 0.2, 'zip', { gain: 0.25 }); cue(Wd('earth', 1) - 0.2, 'pop', { gain: 0.25 });

  // ===== L2 "Many of those stars | are billions of years older | than our Sun." our sun beside an old red giant
  add({ id: 'C01', at: cut(2), transition: { type: 'dissolve', dur: 0.3 }, note: 'old star vs our sun', draw(lt, d, t, blit) { hideAll(); PL.forEach((p) => (p.group.visible = false)); rings.forEach((r) => (r.visible = false));
    STAR.update(t); OLD.update(t * 0.6); STAR.group.position.set(1.5, -2.0, 0); starL.position.copy(STAR.group.position); OLD.group.visible = true; OLD.group.position.set(-0.2, 1.9, -2);
    const f = shot(cam, { target: V3(0.6, 0.4, -0.5), dist: 16, yaw: 0.1, pitch: -0.05, fov: 38 }, { target: V3(0.6, 0.4, -0.5), dist: 14, yaw: -0.08, pitch: -0.05, fov: 38 }, lt, d, t);
    place(SY, tagSun, tagOld); tagSun.group.position.set(0.6, -3.4, 1); tagSun.show(pop(seg(t, Wd('sun', 2) - 0.3, Wd('sun', 2))), cam);
    tagOld.group.position.set(0.6, 4.2, 1); tagOld.show(pop(seg(t, Wd('older', 2) - 0.3, Wd('older', 2))), cam);
    hud(cOlder, SY, 0, 0.02, -3); cOlder.at(eo(seg(t, Wd('billions', 2) - 0.1, Wd('older', 2) + 0.2))); cOlder.slam(eo(seg(t, Wd('billions', 2) - 0.2, Wd('billions', 2) + 0.1)));
    R(SY, LOOK_SP, 16); blit(); } });
  cue(Wd('billions', 2) - 0.2, 'slam', { gain: 0.28 });

  // ===== L3 "Even a slow civilization | could have spread | across the whole galaxy | by now." green spreads over the galaxy
  add({ id: 'D01', at: cut(3), transition: { type: 'whip', dur: 0.3 }, note: 'civilization spreads across the galaxy', draw(lt, d, t, blit) { hideAll(); GX.update(t); OV.points.visible = true;
    const k = seg(t, Wd('civilization', 3) - 0.3, Wd('now', 3) + 0.2); spread(0.4 + eio(k) * 26);
    const f = shot(cam, { target: V3(2, 0, 0), dist: 30, yaw: 0.2, pitch: -1.05, fov: 44 }, { target: V3(0, 0, 0), dist: 33, yaw: -0.1, pitch: -1.2, fov: 44 }, lt, d, t);
    hud(cSpread, SP, 0, 0.7, -3); cSpread.at(k); cSpread.slam(eo(seg(t, Wd('spread', 3) - 0.3, Wd('spread', 3))));
    R(SP, LOOK_SP, f); blit(); } });
  cue(Wd('civilization', 3) - 0.3, 'sparkle', { gain: 0.25 }); cue(Wd('galaxy', 3) - 0.1, 'zip', { gain: 0.25 });

  // ===== L4 "So, | where is everybody?" the radio telescope at night, the astronomer looks up
  add({ id: 'E01', at: cut(4), transition: { type: 'dissolve', dur: 0.35 }, note: 'dish at night, where is everybody', draw(lt, d, t, blit) { hideAll(); astroAtDish(t, eo(seg(t, cut(4), Wd('where', 4))));
    const f = shot(cam, aimFrom(V3(4.4, 1.1, 7.4), V3(-2.2, 5.6, -6), 42), aimFrom(V3(4.0, 1.0, 6.8), V3(-2.4, 6.2, -6), 42), lt, d, t);
    hud(qm, NT, 0, 0.6, -3); qm.slam(eo(seg(t, Wd('everybody', 4) - 0.1, Wd('everybody', 4) + 0.25)));
    R(NT, LOOK_N, 6); blit(); } });
  cue(Wd('everybody', 4) - 0.1, 'boing', { gain: 0.25 });

  // ===== L5 "This is the Fermi Paradox." title over the galaxy
  add({ id: 'F01', at: cut(5), transition: { type: 'whip', dur: 0.3 }, note: 'title', draw(lt, d, t, blit) { hideAll(); GX.update(t);
    const f = shot(cam, { target: V3(0, 0, 0), dist: 26, yaw: 0.8, pitch: -0.35, fov: 42 }, { target: V3(0, 0, 0), dist: 23, yaw: 0.95, pitch: -0.4, fov: 42 }, lt, d, t);
    hud(title, SP, 0, 0.5, -3); title.slam(eo(seg(t, Wd('fermi', 5) - 0.15, Wd('fermi', 5) + 0.2)));
    R(SP, LOOK_SP, f); blit(); } });
  cue(Wd('fermi', 5) - 0.15, 'slam', { gain: 0.32 });

  // ===== L6 "The universe | should be full of life, | but we've heard nothing." life lights up everywhere, then goes dark
  add({ id: 'G01', at: cut(6), transition: { type: 'dissolve', dur: 0.3 }, note: 'full of life -> nothing', draw(lt, d, t, blit) { hideAll(); GX.update(t); OV.points.visible = true;
    const on = seg(t, Wd('full', 6) - 0.4, Wd('life', 6) + 0.3), off = seg(t, Wd('heard', 6) - 0.2, Wd('nothing', 6) + 0.2);
    OV.paint((i) => { if (rnd(i * 3.3) > 0.12) return null; const k = Math.min(1, Math.max(0, on * 3 - rnd(i) * 2)) * (1 - off) * (0.7 + 0.3 * Math.sin(t * 6 + i));
      return k > 0 ? [GREEN[0] * k * 1.4, GREEN[1] * k * 1.4, GREEN[2] * k * 1.4] : null; });
    const f = shot(cam, { target: V3(0, 0, 0), dist: 23, yaw: 0.95, pitch: -0.4, fov: 42 }, { target: V3(0, 0, 0), dist: 27, yaw: 1.15, pitch: -0.55, fov: 42 }, lt, d, t);
    hud(c0, SP, 0, 0.62, -3); c0.slam(eo(seg(t, Wd('nothing', 6) - 0.1, Wd('nothing', 6) + 0.25)));
    R(SP, LOOK_SP, f); blit(); } });
  cue(Wd('full', 6) - 0.4, 'sparkle', { gain: 0.25 }); cue(Wd('nothing', 6) - 0.05, 'thud', { gain: 0.32 });

  // ===== L7 "Not a signal. | Not a visitor." the control room: flat trace; then the empty sky over the dish
  add({ id: 'H01', at: cut(7), transition: { type: 'whip', dur: 0.3 }, note: 'flat signal, NO SIGNAL', draw(lt, d, t, blit) { hideAll(); CON.draw(t, { text: t > Wd('signal', 7) - 0.1 ? 'NO SIGNAL' : 'LISTENING…', red: t > Wd('signal', 7) - 0.1 });
    place(CR.scene, astro); astro.group.position.set(-0.05, 0, -0.8); astro.group.rotation.set(0, Math.PI, 0); astro.play('idle', t + 8); astro.lookAt(CON.screen.getWorldPosition(V3(0, 0, 0)), 0.8);
    const f = shot(cam, aimFrom(V3(0.75, 1.75, 0.9), V3(0.12, 1.25, -1.8), 38), aimFrom(V3(0.6, 1.7, 0.6), V3(0.12, 1.2, -1.8), 38), lt, d, t);
    hud(stSig, CR.scene, 0, 0.62, -3); stSig.slam(seg(t, Wd('signal', 7) - 0.1, Wd('signal', 7) + 0.3));
    R(CR.scene, LOOK_IN, 2.4); blit(); } });
  cue(Wd('signal', 7) - 0.1, 'thud', { gain: 0.3 });
  add({ id: 'H02', at: Wd('not', 7, 1) - 0.2, transition: { type: 'dissolve', dur: 0.2 }, note: 'empty sky, NO VISITORS', draw(lt, d, t, blit) { hideAll(); astroAtDish(t);
    const f = shot(cam, aimFrom(V3(6, 1.2, 9), V3(-14, 30, -30), 44), aimFrom(V3(6, 1.2, 9), V3(-16, 36, -30), 44), lt, d, t);
    hud(stVis, NT, 0, 0.3, -3); stVis.slam(seg(t, Wd('visitor', 7) - 0.1, Wd('visitor', 7) + 0.3));
    R(NT, LOOK_N, 30); blit(); } });
  cue(Wd('visitor', 7) - 0.1, 'thud', { gain: 0.3 });

  // ===== L8 "Maybe life | is incredibly rare." pull back from Earth until it is one dot in the dark
  add({ id: 'I01', at: cut(8), transition: { type: 'dissolve', dur: 0.3 }, note: 'earth alone, pull back', draw(lt, d, t, blit) { hideAll(); EA.update(t + 30); EA.lights(1.2);
    const k = ei(lt / d); const fr = { target: V3(0, 0, 0), dist: lerp(5.5, 26, k), yaw: 1.35, pitch: -0.15, fov: 36 }; const f = shot(cam, fr, fr, lt, d, t);
    hud(onlyHere, PE, 0, 0.62, -3); onlyHere.slam(eo(seg(t, Wd('rare', 8) - 0.2, Wd('rare', 8) + 0.15)));
    R(PE, LOOK_SP, f); blit(); } });
  cue(Wd('rare', 8) - 0.2, 'pop', { gain: 0.25 });

  // ===== L9 "Maybe civilizations | destroy themselves | before they reach the stars." flashes over the night side, cities go dark
  const FL = Array.from({ length: 14 }, (_, i) => V3(-0.55 + (rnd(i * 4.1) - 0.5) * 0.7, 0.2 + (rnd(i * 2.7) - 0.5) * 0.9, 0.8 + (rnd(i * 1.9) - 0.5) * 0.3).normalize().multiplyScalar(1.02));
  add({ id: 'J01', at: cut(9), transition: { type: 'whip', dur: 0.3 }, note: 'night side flashes, lights out', draw(lt, d, t, blit) { hideAll(); EA.update(0);
    const d0 = Wd('destroy', 9) - 0.15; EA.lights(2.6 * (1 - 0.95 * seg(t, Wd('themselves', 9), Wd('stars', 9))));
    flashes.forEach((s, i) => { const t0 = d0 + i * 0.09, k = (t - t0) / 0.9; s.visible = k > 0 && k < 1; s.position.copy(FL[i]); s.scale.setScalar(0.05 + Math.sin(Math.min(1, Math.max(0, k)) * Math.PI) * 0.35); });
    const f = shot(cam, { target: V3(0, 0, 0), dist: 5.4, yaw: 0.15, pitch: -0.18, fov: 36 }, { target: V3(0, 0, 0), dist: 4.8, yaw: 0.05, pitch: -0.16, fov: 36 }, lt, d, t);
    R(PE, LOOK_SP, f); blit(); } });
  cue(Wd('destroy', 9) - 0.15, 'thud', { gain: 0.32 }); cue(Wd('destroy', 9) + 0.35, 'thud', { gain: 0.22 });

  // ===== L10 "Maybe they're out there, | staying silent | on purpose." an alien world, its cities switch off
  add({ id: 'K01', at: cut(10), transition: { type: 'dissolve', dur: 0.3 }, note: 'alien world goes silent', draw(lt, d, t, blit) { hideAll(); EA.group.visible = false; AL.group.visible = true; AL.group.position.set(0, 0, 0); AL.mesh.rotation.y = t * 0.04 + 1.2;
    const s0 = Wd('staying', 10) - 0.1; AL.cityWave((i, p) => (t < s0 ? 1 : 1 - Math.min(1, Math.max(0, (t - s0) * 1.6 - (p.y + 1) * 0.5))));
    const f = shot(cam, { target: V3(0, 0, 0), dist: 5.4, yaw: 0.5, pitch: -0.2, fov: 36 }, { target: V3(0, 0, 0), dist: 4.8, yaw: 0.42, pitch: -0.18, fov: 36 }, lt, d, t);
    R(PE, LOOK_SP, f); blit(); } });
  cue(Wd('silent', 10) - 0.1, 'zip', { gain: 0.2 });

  // ===== L11 "Or maybe, | we're the first." Earth by day, #1
  add({ id: 'L01', at: cut(11), transition: { type: 'whip', dur: 0.3 }, note: 'we are the first', draw(lt, d, t, blit) { hideAll(); EA.update(t);
    const f = shot(cam, { target: V3(0, -0.2, 0), dist: 3.6, yaw: 0.9, pitch: -0.12, fov: 36 }, { target: V3(0, -0.25, 0), dist: 3.2, yaw: 1.05, pitch: -0.1, fov: 36 }, lt, d, t);
    hud(first, PE, 0, 0.58, -3); first.slam(eo(seg(t, Wd('first', 11) - 0.1, Wd('first', 11) + 0.25)));
    R(PE, LOOK_SP, f); blit(); } });
  cue(Wd('first', 11) - 0.1, 'slam', { gain: 0.32 });

  // ===== L12 "And that might be | the scariest answer of all." the astronomer alone under the stars, crane up
  add({ id: 'M01', at: cut(12), transition: { type: 'dissolve', dur: 0.35 }, note: 'alone under the stars', draw(lt, d, t, blit) { hideAll(); astroAtDish(t, 1);
    const f = shot(cam, aimFrom(V3(3.6, 1.6, 5.2), V3(2.0, 1.5, 2.6), 36), aimFrom(V3(8, 4.5, 13), V3(0, 2.4, -3), 42), lt, d, t);
    R(NT, LOOK_N, f); blit(); } });
  cue(Wd('scariest', 12) - 0.2, 'thud', { gain: 0.2 });

  // ===== L13 "If you want more paradoxes ... | Things Explained." back out to the whole galaxy, title
  add({ id: 'N01', at: cut(13), transition: { type: 'dissolve', dur: 0.4 }, note: 'end: galaxy + title', draw(lt, d, t, blit) { hideAll(); GX.update(t);
    const f = shot(cam, { target: V3(0, 0, 0), dist: 18, yaw: -0.4, pitch: -0.5, fov: 42 }, { target: V3(0, 0, 0), dist: 34, yaw: 0.3, pitch: -0.75, fov: 42 }, lt, d, t);
    hud(endT, SP, 0, 0.6, -5.2); endT.slam(eo(seg(t, Wd('things', 13) - 0.15, Wd('things', 13) + 0.2)));
    R(SP, LOOK_SP, f); blit(); } });
  cue(Wd('things', 13) - 0.15, 'slam', { gain: 0.3 });
}
