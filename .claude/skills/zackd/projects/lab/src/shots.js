import * as THREE from 'three';
import { add, V3 } from './core/timeline.js';
import { actor, ACTOR_MODELS } from './core/actors.js';
import { frame } from './core/camera.js';
import * as SETS from './core/sets.js';
import { A } from './core/assets.js';
export const PRELOAD = { hdri: { studio: 'assets/hdri/studio_small_09_2k.hdr' }, models: { michelle: ACTOR_MODELS.michelle, xbot: ACTOR_MODELS.xbot, soldier: ACTOR_MODELS.soldier } };
export async function buildShots(E) {
  const cam = E.camera(30); cam.near = 0.01; cam.updateProjectionMatrix(); const V = SETS.studioVoid(A.env.studio, '#5BC4F0'); const her = actor('michelle'); V.scene.add(her.group);
  const p = { upper: [-0.3, -0.6, 0.75], fore: [0.1, 0.95, 0.3], palm: [0, 0, -1] }; const G = [{ axis: 'z', flip: true }, { axis: 'x', flip: false }, { axis: 'x', flip: true }, { axis: 'y', flip: false }];
  G.forEach((gg, i) => { add({ id: 'p' + i, at: i * 3, draw(lt, d, t, blit) { her.play('idle', 0.8).aim('R', p).grip('R', 1, { thumb: 1, ...gg }); const h = her.at('RightHand');
    frame(cam, { target: h, dist: 0.6, yaw: 0.45, pitch: -0.05, fov: 30 }); E.render(V.scene, cam, { ao: 0.4 }); blit(); } });
  });
}
