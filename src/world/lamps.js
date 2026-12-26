import * as THREE from 'three';
import { mulberry32 } from './noise.js';
import { getHeightAt } from './terrain.js';
import { tint, tube, cylinderBetween } from '../render/geo.js';
import { atmo } from '../render/atmosphere.js';
import { hdr } from './batch.js';

/** Real lights shared by every flame and bulb in the world; the nearest ones win. */
export const POOL = 4;
const FIRE = new THREE.Color(1.0, 0.46, 0.15);

/** Leaning stick wrapped in burnt cloth. Returns the flame's base position. */
function torch(b, x, z, seed) {
  const rng = mulberry32(seed);
  const y = getHeightAt(x, z);
  const h = 1.45 + rng() * 0.35;
  const lx = (rng() - 0.5) * 0.22;
  const lz = (rng() - 0.5) * 0.22;
  b.at(0, 0, 0, 0);
  const pts = [];
  for (let i = 0; i <= 7; i++) {
    const t = i / 7;
    pts.push([x + lx * t + Math.sin(t * 7 + seed) * 0.012, y - 0.25 + (h + 0.25) * t, z + lz * t + Math.cos(t * 6 + seed) * 0.012, 0.022 - t * 0.005]);
  }
  b.add('wood', tint(tube(pts, { sides: 7, vLen: 0.8 }), 0xa08468));
  const top = [x + lx, y + h, z + lz];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.TorusGeometry(0.030, 0.016, 5, 9);
    b.add('cloth', tint(g, i > 1 ? 0x0c0806 : 0x2a1c12), top[0], top[1] - 0.10 + i * 0.030, top[2], Math.PI / 2 + (rng() - 0.5) * 0.5, 0, rng() * 3);
  }
  return new THREE.Vector3(top[0], top[1] + 0.02, top[2]);
}

/** Wooden utility pole with a bracket and one bare bulb. */
function lampPost(b, x, z, yaw) {
  const y = getHeightAt(x, z);
  b.at(x, y, z, yaw);
  const H = 5.3;
  const pts = [];
  for (let i = 0; i <= 10; i++) pts.push([Math.sin(i * 0.5) * 0.02 + i * 0.008, -0.4 + ((H + 0.4) * i) / 10, 0, 0.115 - i * 0.0028]);
  b.add('wood', tint(tube(pts, { sides: 14, vLen: 1.4, cap: true }), 0x8d745c));
  b.add('iron', tint(cylinderBetween([0.06, H - 0.45, 0], [0.75, H - 0.05, 0], 0.022, 0.020, 7), 0x6a605a));
  b.add('iron', tint(cylinderBetween([0.75, H - 0.05, 0], [1.42, H - 0.02, 0], 0.020, 0.018, 7), 0x6a605a));
  b.add('iron', tint(cylinderBetween([0.07, H - 1.05, 0], [0.70, H - 0.1, 0], 0.012, 0.012, 5), 0x5a504a));
  const shade = new THREE.CylinderGeometry(0.05, 0.24, 0.14, 18, 1, true);
  b.add('iron', tint(shade, 0x4a4440), 1.44, H - 0.10, 0);
  const bulb = new THREE.SphereGeometry(0.062, 12, 10);
  b.add('glow', tint(bulb, hdr(30, 19, 8.5)), 1.44, H - 0.19, 0);
  // Slack wire disappearing into the trees
  const [wx, wz] = b.world(1.44, 0);
  b.at(0, 0, 0, 0);
  const wire = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    wire.push([x + (-26 - 0) * t, y + H - 0.15 + t * 1.5 - Math.sin(t * Math.PI) * 1.3, z + 15 * t, 0.006]);
  }
  b.add('iron', tint(tube(wire, { sides: 4 }), 0x050505));
  return new THREE.Vector3(wx, y + H - 0.26, wz);
}

/**
 * spots: torch positions; post: lamp post { x, z, yaw }.
 * Call before the static batch is built, then `finish(parent)`.
 */
export function createLamps(b, spots, post) {
  const emitters = [];
  const add = (p, color, power, range, flick, haze = 1) => {
    const e = { x: p.x, y: p.y, z: p.z, color, power, range, flick, haze, seed: emitters.length * 1.7, dist: 0, on: true, k: 1, shown: 1 };
    emitters.push(e);
    return e;
  };
  const flames = spots.map(([x, z], i) => {
    const p = torch(b, x, z, 40 + i * 13);
    add({ x: p.x, y: p.y + 0.16, z: p.z }, FIRE, 17, 17, 0.22).flame = true;
    return p;
  });
  const bulb = lampPost(b, post.x, post.z, post.yaw);
  add({ x: bulb.x, y: bulb.y - 0.05, z: bulb.z }, new THREE.Color(1.0, 0.70, 0.40), 26, 22, 0.02, 0.75).bulb = true;

  // Off until something needs light of its own: a flare, or a face
  const cue = add({ x: 0, y: -50, z: 0 }, new THREE.Color(1, 1, 1), 0, 14, 0.3, 1);
  cue.on = false;
  cue.k = 0;

  const lights = [];
  const slots = [];
  let flames3d = null;
  const place3d = new THREE.Matrix4();

  function finish(parent) {
    for (let i = 0; i < POOL; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 18, 1.9);
      l.userData.haze = 1;
      parent.add(l);
      lights.push(l);
      slots.push({ e: null, level: 0 });
    }
    // Flames: camera-facing cards with a rolling noise body
    const quad = new THREE.PlaneGeometry(0.30, 0.62);
    quad.translate(0, 0.27, 0);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { uTime: atmo.uTime },
      vertexShader: /* glsl */ `
        varying vec2 vUv; varying float vS;
        void main() {
          vUv = uv;
          vec3 c = instanceMatrix[3].xyz; vS = c.x * 3.7 + c.z * 1.9;
          float k = instanceMatrix[1].y;
          vec3 to = cameraPosition - c; vec3 r = normalize(vec3(to.z, 0.0, -to.x));
          gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x * sqrt(k) + vec3(0.0, position.y * k, 0.0), 1.0);
        }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; varying float vS; uniform float uTime;
        float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main() {
          float t = uTime + vS; float y = vUv.y;
          float wob = (n(vec2(y * 3.0 - t * 2.6, vS)) - 0.5) * 0.55 * y + (n(vec2(y * 8.0 - t * 5.5, vS + 9.0)) - 0.5) * 0.26 * y;
          float x = (vUv.x - 0.5) * 2.0 + wob;
          float w = 0.50 * pow(max(1.0 - y, 0.0), 0.55) * smoothstep(-0.05, 0.16, y);
          w *= 0.72 + 0.55 * n(vec2(y * 5.0 - t * 4.2, 3.0 + vS));
          float body = smoothstep(w, w * 0.45, abs(x));
          float tongue = smoothstep(0.38, 0.62, n(vec2(x * 3.2, y * 3.4 - t * 3.6)) + (1.0 - y) * 0.42);
          float a = body * tongue;
          float core = smoothstep(w * 0.8, 0.0, abs(x)) * (1.0 - y * 0.55);
          vec3 c = mix(vec3(6.0, 1.35, 0.14), vec3(17.0, 7.6, 1.9), core);
          gl_FragColor = vec4(c * a, a * 0.7);
        }`,
    });
    const mesh = new THREE.InstancedMesh(quad, mat, flames.length);
    const m = new THREE.Matrix4();
    flames.forEach((p, i) => mesh.setMatrixAt(i, m.makeTranslation(p.x, p.y, p.z)));
    mesh.frustumCulled = false;
    parent.add(mesh);
    flames3d = mesh;
  }

  /** Blows a torch out, or lets it catch again. */
  function setLit(e, on) {
    e.on = on;
  }

  /** The one free light. Call every step it is needed; it fades by itself otherwise. */
  let cueHold = 0;
  function flash(x, y, z, color, power, range = 14, haze = 1) {
    cue.x = x;
    cue.y = y;
    cue.z = z;
    cue.color.copy(color);
    cue.power = power;
    cue.range = range;
    cue.haze = haze;
    cue.on = true;
    cue.k = 1;
    cueHold = 0.06;
  }

  /** Is this spot in somebody's light? */
  function isLit(x, z) {
    for (let i = 0; i < emitters.length; i++) {
      const e = emitters[i];
      if (e.k > 0.4 && Math.hypot(e.x - x, e.z - z) < e.range * 0.36) return true;
    }
    return false;
  }

  const chosen = new Array(POOL).fill(null);
  let px = 1e9;
  let pz = 1e9;

  /** `unease` 0..1 lowers every flame; `gust` makes them lie down for a moment. */
  function update(dt, t, pos, unease = 0, gust = 0) {
    if (cueHold > 0) cueHold -= dt;
    else cue.on = false;
    for (let i = 0; i < emitters.length; i++) {
      const e = emitters[i];
      const goal = e.on ? 1 : 0;
      e.k += (goal - e.k) * Math.min(1, dt * (e.on ? 1.1 : 7));
      if (!e.on && e.k < 0.02) e.k = 0;
      const size = e.k * (1 - gust * 0.45);
      if (e.flame && Math.abs(size - e.shown) > 0.012) {
        e.shown = size;
        const p = flames[i];
        flames3d.setMatrixAt(i, place3d.makeScale(1, Math.max(size, 0.0001), 1).setPosition(p.x, size > 0.02 ? p.y : -60, p.z));
        flames3d.instanceMatrix.needsUpdate = true;
      }
    }
    if (pos) {
      const jumped = Math.hypot(pos.x - px, pos.z - pz) > 12;
      px = pos.x;
      pz = pos.z;
      for (let k = 0; k < POOL; k++) chosen[k] = null;
      for (let i = 0; i < emitters.length; i++) {
        const e = emitters[i];
        e.dist = e === cue ? (e.k > 0 ? -1e6 : 1e9) : e.k > 0 ? Math.hypot(e.x - px, e.z - pz) - e.range * 0.5 : 1e8;
        for (let k = 0; k < POOL; k++) {
          if (chosen[k] && chosen[k].dist <= e.dist) continue;
          for (let j = POOL - 1; j > k; j--) chosen[j] = chosen[j - 1];
          chosen[k] = e;
          break;
        }
      }
      for (const s of slots) {
        if (s.e === cue && cue.k > 0) s.level = 1;
        else if (s.e && chosen.includes(s.e)) s.level = Math.min(1, s.level + dt * 1.6);
        else s.level = jumped || cue.k > 0 ? 0 : Math.max(0, s.level - dt * 2.4);
        if (s.level > 0 && s.e) continue;
        s.e = null;
        for (let k = 0; k < POOL && !s.e; k++) {
          let used = false;
          for (const o of slots) if (o.e === chosen[k]) used = true;
          if (!used) s.e = chosen[k];
        }
        s.level = jumped ? 1 : 0;
      }
    }
    // Walls stop lamplight: from outside, the cabin only shines through its open front
    const inside = pz < 13.2 && pz > 6.8 && Math.abs(px) < 3.8;
    const seen = inside || pz > 13.2 ? 1 : 0;
    for (let i = 0; i < slots.length; i++) {
      const { e, level } = slots[i];
      const l = lights[i];
      if (!e) {
        l.intensity = 0;
        continue;
      }
      const k = t + e.seed;
      const f = Math.sin(k * 7.3) * 0.45 + Math.sin(k * 17.9 + 1.2) * 0.3 + Math.cos(k * 27.1) * 0.25;
      l.position.set(e.x + f * 0.012, e.y + f * 0.02, e.z);
      l.color.copy(e.color);
      l.distance = e.range;
      // The bulb on the post has a bad contact, and it gets worse when something is near
      const bad = e.bulb && Math.sin(t * 1.7) + Math.sin(t * 0.63 + 2) > 1.55 - unease * 1.5 && Math.sin(t * 43) * Math.sin(t * 17.3) > -0.1 ? 0.12 : 1;
      l.intensity = (e.indoor ? seen : 1) * e.power * level * e.k * bad * (1 - gust * 0.35) * (1 + f * (e.flick + unease * (e.flame ? 0.16 : 0)));
      l.userData.haze = e.haze;
    }
  }

  return { add, finish, update, lights, emitters, setLit, flash, isLit };
}
