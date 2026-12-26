import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
import { createCreatureModel } from '../entities/models.js';
import { surfaceMaterial } from '../render/surfaces.js';
import { merge, tint, tube, displace } from '../render/geo.js';

/**
 * Everything that frightens without being able to hurt: figures that are not creatures, things that
 * fall, lights that go out, sounds where nobody is. One act at a time, spaced apart, never during a
 * real chase, and often nothing at all happens. That is what makes the next one work.
 */

const between = (a, b) => a + (b - a) * Math.random();
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** Where the face is on each body: height, how far it sticks out, and how close it gets to the lens. */
const FACE = {
  slender: { y: 3.02, z: 0.06, near: 0.60, pose: 'CHASE' },
  rake: { y: 0.97, z: 0.62, near: 0.36, pose: 'CHASE' },
  siren: { y: 6.33, z: 0.1, x: 0.30, near: 2.15, pose: 'CHASE' },
  smile: { y: 1.72, z: 0.12, near: 0.40, pose: 'CHASE' },
  eyeless: { y: 1.72, z: 0.10, near: 0.40, pose: 'CHASE' },
};
const SHOUT = { slender: 'presence', rake: 'scream', siren: 'siren', smile: 'laugh', eyeless: 'rasp' };
const LIES = ['Atrás de você', 'Volta', 'Não olha pra cima', 'Ela está te chamando', 'Já são dez', 'Apaga a luz'];

/** A shrouded shape on a rope, hanging from y = 0 down. */
function hangingBody() {
  // Feet, shins, hips, waist, shoulders, neck, head: a sheet tied over each of them
  const outline = [[0.001, 0], [0.075, 0.01], [0.085, 0.07], [0.068, 0.14], [0.095, 0.38], [0.115, 0.50], [0.150, 0.78], [0.168, 0.92], [0.140, 1.08], [0.178, 1.26], [0.205, 1.38], [0.170, 1.46], [0.078, 1.53], [0.072, 1.56], [0.100, 1.62], [0.112, 1.71], [0.098, 1.80], [0.050, 1.86], [0.001, 1.875]];
  const curve = new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y)));
  const g = new THREE.LatheGeometry(curve.getPoints(70), 40);
  displace(g, (x, y, z) => {
    const a = Math.atan2(z, x);
    const folds = Math.sin(a * 7 + y * 5) * 0.5 + Math.sin(a * 13 - y * 9 + Math.sin(y * 6) * 2) * 0.35;
    return folds * 0.0085 * Math.min(1, y * 4) + Math.sin(y * 31 + a * 2) * 0.003;
  });
  g.scale(1.16, 1, 0.80);
  g.translate(0, -8.78, 0);
  const rope = [];
  for (let i = 0; i <= 14; i++) rope.push([Math.sin(i * 0.9) * 0.01, -i * 0.517, 0, 0.012]);
  const bands = [[-7.235, 0.082], [-7.62, 0.176], [-8.02, 0.160], [-8.42, 0.098]].map(([y, r], i) => tint(new THREE.TorusGeometry(r, 0.011, 5, 24).rotateX(Math.PI / 2 + 0.07 * (i - 1)).scale(1.17, 1, 0.82).translate(0, y, 0), 0x3d2f20));
  return merge([tint(g, 0x6e6352), tint(tube(rope, { sides: 6 }), 0x6a563c), ...bands]);
}

/** Pairs of eyes that only shine back when light reaches them. */
function eyeshine(count) {
  const pos = new Float32Array(count * 6);
  const glow = new Float32Array(count * 2);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aGlow', new THREE.BufferAttribute(glow, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uScale: { value: 600 } },
    vertexShader: `attribute float aGlow; varying float vG; uniform float uScale;
      void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vG = aGlow; gl_Position = projectionMatrix * mv; gl_PointSize = max(2.0, 0.055 * uScale / -mv.z); }`,
    fragmentShader: `varying float vG;
      void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.2, d) * vG; if (a < 0.004) discard; gl_FragColor = vec4(vec3(1.0, 0.82, 0.42) * a * 1.5, a); }`,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.visible = false;
  return { points, pos, glow, geo, mat };
}

export function createScares({ scene, camera, world, creatures, eventBus, addTrauma }) {
  const ghosts = {};
  for (const type of ['smile', 'rake', 'slender']) {
    const model = createCreatureModel(type);
    model.root.visible = false;
    model.root.name = `figure-${type}`;
    scene.add(model.root);
    ghosts[type] = model;
  }
  const body = new THREE.Mesh(hangingBody(), surfaceMaterial('cloth', { triplanar: 1.1, vertexColors: true, side: THREE.DoubleSide }));
  body.visible = false;
  body.receiveShadow = true;
  scene.add(body);
  const PAIRS = 9;
  const eyes = eyeshine(PAIRS);
  scene.add(eyes.points);
  const pairs = Array.from({ length: PAIRS }, () => ({ x: 0, y: 0, z: 0, level: 0, on: false, wait: between(4, 30), blink: 0 }));

  const PALE = new THREE.Color(1.0, 0.78, 0.55);
  const eye = new THREE.Vector3();
  const look = new THREE.Vector3();
  const want = new THREE.Vector3();
  const cue = (sound, o = {}) => eventBus.emit('scare', { sound, ...o });

  let act = null;
  let rest = 70;
  let clock = 0;
  let mode = { auto: true };
  let windowDone = false;
  let windowIn = -1;
  let walked = false;
  let stepsIn = 20;
  let extra = 0;
  let extraIn = 0;
  let whisperIn = 25;
  let slipLeft = 0;
  let barkIn = 34;
  let gustIn = 22;
  let gustT = -1;
  let dark = [];
  let last = '';
  let drops = 0;
  const p = { x: 0, y: 0, z: 0, fx: 0, fz: -1 };

  const seenAs = (x, z) => {
    const d = Math.hypot(x - p.x, z - p.z) || 1;
    return ((x - p.x) * p.fx + (z - p.z) * p.fz) / d;
  };
  const gone = (g) => {
    g.root.visible = false;
  };
  const stand = (g, x, z, yaw, t, state = 'PATROL', speed = 0, dt = 0.016) => {
    g.root.visible = true;
    g.root.position.set(x, world.getHeightAt(x, z), z);
    g.root.rotation.y = yaw;
    g.animate(t, state, speed, dt);
  };
  const end = (pause) => {
    act = null;
    rest = pause;
  };

  /** Each act: start(state) returns its data or null when the place is wrong; run(a, dt, state) until it calls end(). */
  const ACTS = {
    /** A face behind the glass, over the table where the tools were. */
    window: {
      start() {
        cue('tap', { x: world.window.x, y: 1.8, z: world.window.z });
        return { seen: 0 };
      },
      run(a, dt, state) {
        const w = world.window;
        const inside = world.isInsideCabin(p.x, p.z);
        if (a.out === undefined) {
          stand(ghosts.smile, w.x + 0.12, w.z - 0.50, Math.sin(a.t * 0.7) * 0.05, a.t * 0.35);
          if (seenAs(w.x, w.z) > 0.93 && inside && camera.rotation.x > -0.42) a.seen += dt;
          if (a.seen > 0.5 || (a.t > 9 && a.seen === 0) || !inside) a.out = a.t;
          if (a.out !== undefined && a.seen > 0) {
            for (const e of world.emitters) if (e.indoor) world.lamps.setLit(e, false);
            cue('sting', { gain: state.scares ? 0.5 : 0.2, rate: 1.1 });
            iris = 0.02;
            state.player.sanity = Math.max(20, state.player.sanity - 8);
          }
        } else if (a.t - a.out > 0.16) {
          gone(ghosts.smile);
          if (a.t - a.out > 1.5) {
            for (const e of world.emitters) if (e.indoor) world.lamps.setLit(e, true);
            end(40);
          }
        }
      },
    },

    /** Somebody runs across the path, tree to tree. */
    cross: {
      start() {
        const d = between(11, 15);
        const side = Math.random() < 0.5 ? 1 : -1;
        const rx = -p.fz;
        const rz = p.fx;
        const cx = p.x + p.fx * d;
        const cz = p.z + p.fz * d;
        if (creatures.solid.blocked(p.x, p.z, cx, cz)) return null;
        const g = pick(['rake', 'smile']);
        cue('snap', { x: cx + rx * 7 * side, y: 0.3, z: cz + rz * 7 * side });
        return { g, x0: cx + rx * 7.5 * side, z0: cz + rz * 7.5 * side, x1: cx - rx * 7.5 * side, z1: cz - rz * 7.5 * side, step: 0 };
      },
      run(a, dt) {
        const k = a.t / 1.55;
        if (k >= 1) {
          gone(ghosts[a.g]);
          end(between(45, 80));
          return;
        }
        const x = a.x0 + (a.x1 - a.x0) * k;
        const z = a.z0 + (a.z1 - a.z0) * k;
        stand(ghosts[a.g], x, z, Math.atan2(a.x1 - a.x0, a.z1 - a.z0), a.t, 'CHASE', 8, dt);
        if ((a.step -= dt) <= 0) {
          a.step = 0.17;
          cue('stepDirt', { x, y: 0.2, z, gain: 2.2, rate: 1.1 });
        }
      },
    },

    /** Half a body beside a trunk, watching. Goes behind it when looked at, and is not there afterwards. */
    peek: {
      start() {
        const a = Math.atan2(p.fx, p.fz) + between(-0.4, 0.4);
        const x = p.x + Math.sin(a) * 11;
        const z = p.z + Math.cos(a) * 11;
        const tree = creatures.solid.cover(x, z, 5.5, 0.2, (c) => c.tree && Math.hypot(c.x - p.x, c.z - p.z) > 7 && !creatures.solid.blocked(p.x, p.z, c.x + (p.x - c.x) * 0.1, c.z + (p.z - c.z) * 0.1));
        if (!tree) return null;
        return { g: Math.random() < 0.6 ? 'smile' : 'slender', tree, side: Math.random() < 0.5 ? 1 : -1, stare: 0, slide: 0 };
      },
      run(a, dt) {
        const { tree } = a;
        const d = Math.hypot(tree.x - p.x, tree.z - p.z) || 1;
        const nx = (tree.x - p.x) / d;
        const nz = (tree.z - p.z) / d;
        if (seenAs(tree.x, tree.z) > 0.965) a.stare += dt;
        if (!a.out && (a.stare > 1.3 || d < 6.2 || a.t > 16)) {
          a.out = true;
          cue('rustle', { x: tree.x, y: 0.4, z: tree.z, gain: 1.8 });
        }
        if (a.out) a.slide += dt * 3;
        const off = (tree.r + 0.10) * a.side * (1 - Math.min(1, a.slide));
        const x = tree.x + nx * (tree.r + 0.42) - nz * off;
        const z = tree.z + nz * (tree.r + 0.42) + nx * off;
        stand(ghosts[a.g], x, z, Math.atan2(p.x - x, p.z - z), a.t * 0.4);
        if (a.slide > 1.1) {
          gone(ghosts[a.g]);
          end(between(40, 75));
        }
      },
    },

    /** A whisper at the back of the neck. Turning round is the mistake. */
    behind: {
      strong: true,
      start() {
        cue('whisper', { x: p.x - p.fx * 1.4, y: p.y, z: p.z - p.fz * 1.4, gain: 1.4 });
        return { x: 0, z: 0 };
      },
      run(a, dt, state) {
        if (a.seen === undefined) {
          a.x = p.x - p.fx * 2.2;
          a.z = p.z - p.fz * 2.2;
          if (a.lx !== undefined && seenAs(a.lx, a.lz) > 0.5) {
            a.seen = a.t;
            a.x = p.x + p.fx * 1.9;
            a.z = p.z + p.fz * 1.9;
            cue('sting', { gain: 0.95 });
            addTrauma(0.6);
            state.player.staticIntensity = 1;
            state.player.sanity = Math.max(10, state.player.sanity - 12);
          } else if (a.lx === undefined || a.t < 0.4) {
            a.lx = a.x;
            a.lz = a.z;
          }
          if (a.t > 7) {
            cue('breathOut', { x: a.x, y: p.y, z: a.z, gain: 3 });
            end(between(50, 80));
          }
          return;
        }
        // Eye to eye, bent down
        const k = a.t - a.seen;
        stand(ghosts.slender, a.x, a.z, Math.atan2(p.x - a.x, p.z - a.z), a.t * 3);
        ghosts.slender.root.position.y = p.y - 2.95;
        world.lamps.flash(a.x + (p.x - a.x) * 0.55, p.y - 0.35, a.z + (p.z - a.z) * 0.55, PALE, 1.7 * (0.6 + 0.4 * Math.sin(k * 70)), 6, 0);
        if (k > 0.42) {
          gone(ghosts.slender);
          end(between(80, 120));
        }
      },
    },

    /** A bundle on a rope, straight down in front of the face. */
    drop: {
      start() {
        const x = p.x + p.fx * 2.9;
        const z = p.z + p.fz * 2.9;
        if (creatures.solid.blocked(p.x, p.z, x, z, 0.08, 0.3)) return null;
        drops++;
        cue('snap', { x, y: 6, z, gain: 1.6 });
        return { x, z, y: 7, v: 0, sway: between(0, 6), hit: false };
      },
      run(a, dt, state) {
        a.v -= 16 * dt;
        a.y += a.v * dt;
        if (a.y < 0) {
          a.y = 0;
          if (!a.hit) {
            a.hit = true;
            cue('sting', { gain: state.scares ? 0.7 : 0.25, rate: 0.92 });
            cue('thud', { x: a.x, y: 2, z: a.z });
            cue('rope', { x: a.x, y: 3, z: a.z, gain: 1.6, delay: 0.5 });
            addTrauma(0.35);
          }
          a.v = Math.abs(a.v) > 1 ? Math.abs(a.v) * 0.16 : 0;
        }
        const settle = Math.exp(-a.t * 0.16);
        body.visible = true;
        // The rope is fixed high up, so it swings from there; feet stop at the height of the chest
        body.position.set(a.x, world.getHeightAt(a.x, a.z) + 9.25 + a.y, a.z);
        body.rotation.set(Math.sin(a.t * 1.25 + a.sway) * 0.05 * settle, a.sway + Math.sin(a.t * 0.5) * 1.2 * settle, Math.cos(a.t * 1.1) * 0.06 * settle);
        const far = Math.hypot(a.x - p.x, a.z - p.z);
        if (a.t > 12 && (far > 26 || (seenAs(a.x, a.z) < 0.1 && far > 7))) {
          body.visible = false;
          end(between(30, 60));
        }
      },
    },

    /** The torches go out one after the other, coming closer. */
    torches: {
      start() {
        const near = world.emitters.filter((e) => e.flame && e.on && Math.hypot(e.x - p.x, e.z - p.z) < 30).sort((a, b) => Math.hypot(b.x - p.x, b.z - p.z) - Math.hypot(a.x - p.x, a.z - p.z));
        if (near.length < 1) return null;
        cue('riser', { gain: 0.9 });
        return { near, next: 1.6 };
      },
      run(a, dt) {
        a.next -= dt;
        if (a.next > 0) return;
        const e = a.near.shift();
        if (e) {
          world.lamps.setLit(e, false);
          dark.push({ e, left: between(24, 40) });
          cue('swing', { x: e.x, y: 1.6, z: e.z, gain: 1.8, rate: 0.6 });
          a.next = 0.75;
          return;
        }
        end(between(30, 55));
        if (Math.random() < 0.35) rest = between(3, 6);
      },
    },
  };

  function begin(kind, state) {
    if (act) return false;
    const def = ACTS[kind];
    if (!def || (def.strong && !state.scares)) return false;
    const a = def.start(state);
    if (!a) return false;
    act = Object.assign(a, { kind, t: 0 });
    last = kind;
    return true;
  }

  function choose(state) {
    const calm = state.player.sanity / state.player.maxSanity;
    const list = ['cross', 'peek', 'peek', 'torches'];
    if (state.progression.shardsCollected >= 1 && drops < 3) list.push('drop');
    if (state.progression.shardsCollected >= 2 || calm < 0.6) list.push('behind');
    if (calm < 0.45) list.push('behind', 'cross');
    for (let k = 0; k < 4; k++) {
      const kind = pick(list);
      if (kind !== last && begin(kind, state)) return;
    }
    rest = 6;
  }

  // --- Small things that run by themselves -------------------------------------

  function drift(dt, state, hunted) {
    const pl = state.player;
    const calm = pl.sanity / pl.maxSanity;
    const speed = Math.hypot(pl.vx, pl.vz);
    const cabin = world.isInsideCabin(p.x, p.z);

    // Footsteps that take one step too many
    stepsIn -= dt;
    if (speed > 2) walked = true;
    else if (speed < 0.3 && walked) {
      walked = false;
      if (stepsIn <= 0 && !hunted && !cabin) {
        stepsIn = between(35, 80) * (0.4 + calm * 0.6);
        extra = calm < 0.5 ? 3 : 2;
        extraIn = 0.28;
      }
    }
    if (extra > 0 && (extraIn -= dt) <= 0) {
      const d = 3.2 + extra * 0.8;
      cue('stepDirt', { x: p.x - p.fx * d, y: 0.2, z: p.z - p.fz * d, gain: 2.4 });
      extra--;
      extraIn = 0.42;
    }

    // A mind that is going
    if (calm < 0.55) whisperIn -= dt * (1.6 - calm);
    if (whisperIn <= 0) {
      whisperIn = between(12, 26);
      const a = between(0, 6.28);
      cue('whisper', { x: p.x + Math.cos(a) * 1.3, y: p.y, z: p.z + Math.sin(a) * 1.3, gain: 0.8 });
      if (calm < 0.45) {
        state.progression.slip = pick(LIES);
        slipLeft = 1.5;
      }
    }
    if (slipLeft > 0 && (slipLeft -= dt) <= 0) state.progression.slip = '';

    // The dog never stopped looking. It barks from where the next piece is.
    if (!hunted && !cabin && state.inventory.hasFlashlight && !state.progression.portalOpen) barkIn -= dt;
    if (barkIn <= 0) {
      const t = world.getNearestUncollectedShard(p.x, p.z);
      if (t && t.dist > 20) {
        const k = Math.min(26, t.dist) / t.dist;
        const x = p.x + (t.x - p.x) * k;
        const z = p.z + (t.z - p.z) * k;
        cue('bark', { x, y: 0.5, z });
        cue('bark', { x, y: 0.5, z, delay: between(0.7, 1.1) });
      }
      barkIn = between(42, 75);
    }

    // Gusts
    if (gustT < 0 && (gustIn -= dt) <= 0) {
      gustT = 0;
      // Somewhere, something on a hinge moves with it
      if (!cabin && Math.random() < 0.4) {
        const a = between(0, 6.28);
        cue('gate', { x: p.x + Math.cos(a) * 14, y: 1.5, z: p.z + Math.sin(a) * 14, delay: 1.6 });
      }
    }
    if (gustT >= 0) {
      gustT += dt;
      state.mood.gust = Math.sin(Math.min(1, gustT / 5.5) * Math.PI) ** 1.5;
      if (gustT > 5.5) {
        gustT = -1;
        state.mood.gust = 0;
        gustIn = between(24, 55);
      }
    }

    for (let i = dark.length - 1; i >= 0; i--) {
      const d = dark[i];
      d.left -= dt;
      if (d.left <= 0 && (seenAs(d.e.x, d.e.z) < 0.2 || d.left < -20)) {
        world.lamps.setLit(d.e, true);
        dark.splice(i, 1);
      }
    }
  }

  /** Eyes between the trees: they catch the light, look for a while, and close when approached. */
  function watchers(dt, state) {
    const on = state.inventory.flashlightOn && state.inventory.battery > 0;
    let any = false;
    for (let i = 0; i < PAIRS; i++) {
      const e = pairs[i];
      const d = Math.hypot(e.x - p.x, e.z - p.z);
      const facing = seenAs(e.x, e.z);
      if (e.on) {
        e.blink -= dt;
        if (e.blink < -0.12) e.blink = between(1.5, 6);
        if (d < 13 || d > 40 || (facing > 0.985 && (e.stare += dt) > 1.8)) {
          e.on = false;
          e.wait = between(8, 34) * (1.2 - state.mood.dread * 0.6);
        }
      } else if (e.level < 0.01 && (e.wait -= dt) <= 0) {
        const a = Math.atan2(p.fx, p.fz) + between(-1.1, 1.1);
        const r = between(17, 30);
        e.x = p.x + Math.sin(a) * r;
        e.z = p.z + Math.cos(a) * r;
        e.stare = 0;
        e.blink = between(1, 4);
        e.on = !creatures.solid.blocked(p.x, p.z, e.x, e.z, 0.1, 0.1) && Math.hypot(e.x - CONFIG.CABIN_POS.x, e.z - CONFIG.CABIN_POS.z) > 12;
        e.wait = e.on ? 0 : 0.8;
        e.y = world.getHeightAt(e.x, e.z) + pick([0.45, 0.6, 1.1, 1.68, 1.7, 2.9]);
      }
      const lit = on ? Math.max(0, (facing - 0.80) / 0.20) : 0;
      const goal = e.on && e.blink > 0 ? Math.min(1, lit * 1.3) * Math.exp(-((d * 0.026) ** 2)) : 0;
      e.level += (goal - e.level) * Math.min(1, dt * 14);
      if (e.level > 0.004) any = true;
      const l = d || 1;
      const sx = (-(e.z - p.z) / l) * 0.034;
      const sz = ((e.x - p.x) / l) * 0.034;
      eyes.pos[i * 6] = e.x - sx;
      eyes.pos[i * 6 + 1] = e.y;
      eyes.pos[i * 6 + 2] = e.z - sz;
      eyes.pos[i * 6 + 3] = e.x + sx;
      eyes.pos[i * 6 + 4] = e.y;
      eyes.pos[i * 6 + 5] = e.z + sz;
      eyes.glow[i * 2] = eyes.glow[i * 2 + 1] = e.level;
    }
    eyes.points.visible = any;
    if (!any) return;
    eyes.geo.attributes.position.needsUpdate = true;
    eyes.geo.attributes.aGlow.needsUpdate = true;
    eyes.mat.uniforms.uScale.value = world.pixelHeight || 720;
  }

  /** A cheap camera stops down when something pale fills the beam, or the face would be a white blot. */
  let iris = 1;
  function meter(dt, state) {
    let goal = 1;
    const weigh = (x, z) => {
      const d = Math.hypot(x - p.x, z - p.z);
      if (d < 7 && seenAs(x, z) > 0.75) goal = Math.min(goal, 0.05 + 0.95 * (d / 7) ** 1.5);
    };
    for (const c of creatures.creatures) if (c.mesh.visible) weigh(c.x, c.z);
    for (const g of Object.values(ghosts)) if (g.root.visible) weigh(g.root.position.x, g.root.position.z);
    if (body.visible) weigh(body.position.x, body.position.z);
    iris += (goal - iris) * Math.min(1, dt * (goal < iris ? 14 : 2.5));
    state.mood.iris = iris;
  }

  function sync(state, forward) {
    const pl = state.player;
    p.x = pl.x;
    p.y = pl.y;
    p.z = pl.z;
    const l = Math.hypot(forward.x, forward.z) || 1;
    p.fx = forward.x / l;
    p.fz = forward.z / l;
  }

  function update(dt, state, forward) {
    clock += dt;
    sync(state, forward);
    const hunted = state.mood.hunt > 0.25;
    drift(dt, state, hunted);
    watchers(dt, state);
    meter(dt, state);
    if (windowIn > 0 && !windowDone && (windowIn -= dt) <= 0) windowDone = begin('window', state);
    if (act) {
      act.t += dt;
      ACTS[act.kind].run(act, dt, state);
      return;
    }
    if (hunted || !mode.auto || world.isInsideCabin(p.x, p.z)) return;
    rest -= dt * (1 + state.progression.shardsCollected * 0.04 + (1 - state.player.sanity / 100) * 0.5);
    if (rest <= 0) choose(state);
  }

  // --- The end of a run ----------------------------------------------------------

  /** Death takes the camera: turned round, held by the face, gone. Seconds it lasts. */
  const CATCH = 1.45;
  let caught = null;
  function seize(creature, state) {
    clearAct();
    caught = { c: creature, t: 0, yaw: 0 };
    state.mood.caught = CATCH;
    cue('sting', { gain: 1.25 });
    cue(SHOUT[creature.type], { gain: 1.2 });
  }

  function hold(dt, state) {
    const { c } = caught;
    const f = FACE[c.type];
    caught.t += dt;
    const k = caught.t;
    state.mood.caught = Math.max(0, CATCH - k);
    camera.getWorldPosition(eye);
    // First 0.14 s: the head is wrenched towards it, level
    want.set(c.x - eye.x, 0, c.z - eye.z);
    if (want.lengthSq() < 0.01) want.set(p.fx, 0, p.fz);
    want.normalize();
    if (caught.dx === undefined) {
      caught.dx = want.x;
      caught.dz = want.z;
      camera.getWorldDirection(look);
      caught.from = look.clone();
    }
    want.set(caught.dx, 0, caught.dz);
    const turn = Math.min(1, k / 0.14);
    const shake = 0.012 + k * 0.022;
    look.copy(caught.from).lerp(want, turn * turn * (3 - 2 * turn)).normalize();
    look.x += Math.sin(k * 91) * shake;
    look.y += Math.sin(k * 77 + 1) * shake;
    const near = f.near * (1 + 0.55 * Math.max(0, 1 - k / 0.3) - Math.min(0.16, k * 0.11));
    const yaw = Math.atan2(-caught.dx, -caught.dz);
    c.mesh.visible = true;
    const side = f.x || 0;
    c.mesh.position.set(eye.x + caught.dx * (near + f.z) - caught.dz * side, eye.y - f.y - 0.03 + Math.sin(k * 60) * 0.006, eye.z + caught.dz * (near + f.z) + caught.dx * side);
    c.mesh.rotation.y = yaw;
    c._model.setWindup(0);
    c._model.setHitFlash(0);
    c._model.setReveal(0);
    c._model.animate(k * 2.4, f.pose, 0, dt);
    const flicker = Math.sin(k * 83) * Math.sin(k * 31) > -0.35 ? 1 : 0.1;
    world.lamps.flash(eye.x + caught.dx * near * 0.35, eye.y - 0.22, eye.z + caught.dz * near * 0.35, PALE, (c.type === 'siren' ? 1.7 : 0.62) * flicker, 7, 0);
    camera.rotation.order = 'YXZ';
    camera.lookAt(eye.x + look.x, eye.y + look.y, eye.z + look.z);
    camera.rotation.z = Math.sin(k * 53) * shake * 1.6;
    if (k >= CATCH) {
      caught = null;
      return true;
    }
    return false;
  }
  /** Last moments of it are black. */
  const blackout = () => Boolean(caught && caught.t > CATCH - 0.30);

  function clearAct() {
    if (act?.kind === 'window') for (const e of world.emitters) if (e.indoor) world.lamps.setLit(e, true);
    act = null;
    for (const g of Object.values(ghosts)) gone(g);
    body.visible = false;
  }

  function reset(full = true) {
    clearAct();
    caught = null;
    rest = full ? 70 : 45;
    for (const d of dark) world.lamps.setLit(d.e, true);
    dark = [];
    for (const e of pairs) {
      e.on = false;
      e.level = 0;
      e.wait = between(4, 30);
    }
    eyes.points.visible = false;
    if (full) {
      windowDone = false;
      windowIn = -1;
      drops = 0;
      last = '';
      barkIn = 34;
      stepsIn = 20;
      whisperIn = 25;
    }
    slipLeft = extra = 0;
    iris = 1;
  }

  const offs = [
    eventBus.on('item:pickup', (d) => {
      if (d?.type === 'weapon' && !windowDone) windowIn = 1.2;
      // Taking a piece is when the forest answers
      if (d?.type === 'shard') rest = Math.min(rest, between(2.5, 9));
    }),
    eventBus.on('player:damage', () => {
      if (act) clearAct();
      rest = Math.max(rest, 25);
    }),
  ];

  return {
    update, seize, hold, blackout, reset, begin,
    get active() { return act?.kind || (caught ? 'caught' : null); },
    setAuto: (v) => { mode.auto = v; },
    dispose: () => offs.forEach((off) => off()),
  };
}
