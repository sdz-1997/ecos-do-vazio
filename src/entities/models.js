import * as THREE from 'three';
import { sdf, tube, place, merge, evalField } from '../render/geo.js';
import { makeSkeleton, createSculpt, creatureMaterial, alongChain, drape, noise3, mix, mix3, step01 } from './sculpt.js';

/**
 * Five creature archetypes. Geometry is sculpted once per archetype and shared by
 * every instance; each instance owns its bones and a light material clone.
 * All rigs face +Z, stand on y = 0 and render in one draw call.
 */

const L = (side, x) => side * x;
const lerp = THREE.MathUtils.lerp;
const named = (p, bone) => ({ ...p, bone });
const cone = (bone, a, b, r0, r1, k = 0.05) => named(sdf.cone(a, b, r0, r1, 0, k), bone);
const ball = (bone, c, r, k = 0.05, rx = 0) => named(sdf.ellipsoid(c, r, 0, k, false, rx), bone);
const carve = (c, r, k = 0.03, rx = 0) => named(sdf.ellipsoid(c, r, 0, k, true, rx), 'root');
const spike = (a, b, r) => tube([[...a, r], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r * 0.62], [...b, 0.0008]], { sides: 6, cap: false });
const digit = (pts, sides = 7) => tube(pts, { sides, cap: true, smooth: 2 });

/** Arms and legs shared by the upright creatures: joint table rows for both sides. */
function mirror(rows) {
  const out = {};
  for (const [n, x, y, z, parent] of rows)
    for (const s of [-1, 1]) {
      const tag = s < 0 ? 'L' : 'R';
      out[n + tag] = [x * s, y, z, parent.endsWith('*') ? parent.slice(0, -1) + tag : parent];
    }
  return out;
}

// ---------------------------------------------------------------------------
// 1. SLENDER — 3.4 m, black suit, blank stretched face, back tendrils
// ---------------------------------------------------------------------------
const TENDRILS = [
  [[-0.10, 2.62, -0.10], [-0.36, 2.98, -0.34], [-0.74, 3.22, -0.38], [-1.10, 3.10, -0.22], [-1.36, 2.72, -0.04], [-1.44, 2.26, 0.10]],
  [[0.10, 2.62, -0.10], [0.34, 3.02, -0.36], [0.66, 3.38, -0.44], [1.06, 3.46, -0.30], [1.40, 3.18, -0.10], [1.58, 2.76, 0.06]],
  [[-0.12, 2.40, -0.12], [-0.46, 2.52, -0.42], [-0.90, 2.46, -0.52], [-1.24, 2.14, -0.42], [-1.40, 1.68, -0.24], [-1.36, 1.22, -0.10]],
  [[0.12, 2.40, -0.12], [0.44, 2.46, -0.44], [0.84, 2.34, -0.58], [1.18, 1.98, -0.50], [1.32, 1.50, -0.30], [1.24, 1.06, -0.16]],
];

function slenderRig() {
  const defs = {
    root: [0, 0, 0, null],
    hips: [0, 1.76, 0, 'root'],
    spine: [0, 2.08, 0, 'hips'],
    chest: [0, 2.42, 0, 'spine'],
    neck: [0, 2.78, 0, 'chest'],
    head: [0, 2.98, 0.01, 'neck'],
    ...mirror([
      ['arm', 0.255, 2.68, 0, 'chest'], ['fore', 0.325, 1.96, -0.03, 'arm*'], ['hand', 0.345, 1.22, 0.05, 'fore*'],
      ['thigh', 0.105, 1.72, 0, 'hips'], ['shin', 0.125, 0.92, 0.02, 'thigh*'], ['foot', 0.130, 0.10, -0.02, 'shin*'],
    ]),
  };
  TENDRILS.forEach((pts, t) => pts.slice(0, 5).forEach((p, i) => (defs[`t${t}_${i}`] = [...p, i ? `t${t}_${i - 1}` : 'chest'])));
  return makeSkeleton(defs);
}

function sculptSlender(skel) {
  const S = createSculpt(skel);
  const prims = [
    ball('chest', [0, 2.48, 0.0], [0.190, 0.30, 0.118], 0.05),
    cone('chest', [-0.235, 2.665, -0.005], [0.235, 2.665, -0.005], 0.070, 0.070, 0.12),
    cone('spine', [0, 2.30, 0], [0, 1.98, 0], 0.128, 0.118, 0.10),
    cone('hips', [0, 1.98, 0], [0, 1.60, 0], 0.125, 0.168, 0.08),
    ball('hips', [0, 1.55, 0], [0.185, 0.10, 0.135], 0.05),
  ];
  for (const s of [-1, 1]) {
    const t = s < 0 ? 'L' : 'R';
    prims.push(
      cone(`arm${t}`, [L(s, 0.262), 2.66, 0], [L(s, 0.325), 1.96, -0.03], 0.066, 0.050, 0.05),
      cone(`fore${t}`, [L(s, 0.325), 1.96, -0.03], [L(s, 0.345), 1.30, 0.04], 0.050, 0.043, 0.03),
      cone(`thigh${t}`, [L(s, 0.098), 1.66, 0], [L(s, 0.125), 0.92, 0.02], 0.088, 0.060, 0.03),
      cone(`shin${t}`, [L(s, 0.125), 0.92, 0.02], [L(s, 0.130), 0.13, -0.02], 0.060, 0.056, 0.03),
      ball(`foot${t}`, [L(s, 0.135), 0.055, 0.075], [0.052, 0.050, 0.165], 0.03)
    );
  }
  S.flesh(prims, [-0.5, -0.02, -0.3], [0.5, 2.84, 0.34], 0.0205, (x, y, z, nx, ny, nz) => {
    const n = noise3(x * 5, y * 4, z * 5) * 0.3 + 1;
    if (y < 0.105 && z > -0.1) return [0.010, 0.010, 0.011, 0, 0.28, 0.1]; // shoes
    const seam = z > 0.03 && y > 1.5 && y < 2.27 && Math.abs(x - 0.012) < 0.012 ? 0.4 : 1;
    const button = z > 0.05 && Math.hypot(x - 0.035, y - 2.18) < 0.02 ? 3 : 1;
    const k = 0.021 * n * seam * button;
    return [k, k * 1.02, k * 1.12, 0, 0.85, 1];
  }, {
    detail: (x, y, z) => {
      const elbow = Math.exp(-(((y - 1.96) / 0.17) ** 2)) * step01(0.24, 0.29, Math.abs(x));
      const knee = Math.exp(-(((y - 0.90) / 0.22) ** 2)) * (y < 1.3 ? 1 : 0);
      const d = Math.sin(y * 46 + noise3(x * 9, y * 5, z * 9) * 5) * 0.0055 * (elbow + knee * 0.8 + 0.12);
      return d + noise3(x * 7, y * 5, z * 7) * 0.006;
    },
  });
  // Shirt, tie and lapels are laid over the torso so their edges stay razor sharp
  const front = (x, y) => {
    let z = 0.30;
    for (let i = 0; i < 40; i++) {
      const d = evalField(prims, x, y, z);
      if (d < 0.002) break;
      z -= d * 0.8;
      if (z < -0.02) return -0.02; // the ray passed over the shoulder: tuck the edge behind the collar
    }
    return z;
  };
  const panel = (outline, y0, y1, lift, cols = 8, rows = 16) => {
    const pos = [];
    const idx = [];
    for (let r = 0; r <= rows; r++) {
      const y = mix(y0, y1, r / rows);
      const [a, b] = outline(y);
      for (let c = 0; c <= cols; c++) {
        const x = mix(a, b, c / cols);
        pos.push(x, y, front(x, y) + lift);
        if (r < rows && c < cols) {
          const q = r * (cols + 1) + c;
          idx.push(q, q + 1, q + cols + 1, q + 1, q + cols + 2, q + cols + 1);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };
  const open = (y) => (y - 2.27) * 0.17;
  S.part(panel((y) => [-open(y), open(y)], 2.27, 2.785, 0.012), 'chest', (x, y) => {
    const k = 0.40 + noise3(x * 20, y * 9, 1) * 0.05;
    return [k, k * 0.98, k * 0.93, 0, 0.8, 0.25];
  });
  S.part(panel((y) => (y > 2.70 ? [-0.022, 0.022] : [-0.014 - (2.70 - y) * 0.035, 0.014 + (2.70 - y) * 0.035]), 2.285, 2.78, 0.019, 4, 14), 'chest', [0.060, 0.004, 0.006, 0, 0.45, 0.4]);
  for (const s of [-1, 1])
    S.part(panel((y) => {
      const e = [L(s, open(y)), L(s, open(y) + 0.012 + Math.max(0, y - 2.27) * 0.16 * (y > 2.62 ? 1 - (y - 2.62) * 3.2 : 1))];
      return s > 0 ? e : [e[1], e[0]];
    }, 2.265, 2.755, 0.020, 5, 16), 'chest', (x, y) => {
      const k = 0.030 + noise3(x * 20, y * 9, 1) * 0.004;
      return [k, k, k * 1.1, 0, 0.42, 0.5];
    });
  // Head: no eyes, no mouth, only the suggestion of them under the skin
  S.flesh([
    cone('neck', [0, 2.72, -0.020], [0, 3.02, -0.022], 0.056, 0.043, 0.03),
    ball('head', [0, 3.200, -0.006], [0.112, 0.150, 0.132], 0.04),
    ball('head', [0, 3.085, 0.036], [0.070, 0.105, 0.078], 0.09),
    carve([-0.045, 3.185, 0.134], [0.030, 0.024, 0.024], 0.07), carve([0.045, 3.185, 0.134], [0.030, 0.024, 0.024], 0.07),
    ball('head', [0, 3.145, 0.110], [0.012, 0.040, 0.018], 0.05),
    carve([0, 3.062, 0.128], [0.040, 0.006, 0.013], 0.035),
    carve([-0.090, 3.09, 0.055], [0.020, 0.050, 0.040], 0.06), carve([0.090, 3.09, 0.055], [0.020, 0.050, 0.040], 0.06),
  ], [-0.17, 2.72, -0.18], [0.17, 3.42, 0.18], 0.0125, (x, y, z) => {
    const v = Math.abs(noise3(x * 17, y * 13, z * 17));
    const vein = step01(0.07, 0.0, v) * 0.22 * step01(3.12, 3.30, y);
    const eye = Math.exp(-(((Math.abs(x) - 0.045) / 0.030) ** 2) - ((y - 3.185) / 0.026) ** 2) * step01(0.05, 0.10, z);
    const mouth = Math.exp(-((x / 0.040) ** 2) - ((y - 3.062) / 0.010) ** 2) * step01(0.05, 0.09, z);
    const k = (0.50 + noise3(x * 8, y * 8, z * 8) * 0.06) * (1 - vein) * (1 - eye * 0.62) * (1 - mouth * 0.45) * mix(0.62, 1, step01(2.78, 2.98, y));
    return [k, k * 0.965, k * 0.89, 0.012, 0.46, 0];
  }, { soft: 0.05 });
  S.part(place(tube([[-0.066, 2.80, 0.01, 0.016], [0, 2.775, 0.070, 0.018], [0.066, 2.80, 0.01, 0.016], [0, 2.835, -0.066, 0.016], [-0.066, 2.80, 0.01, 0.016]], { sides: 6 }), 0, 0, 0), 'chest', [0.46, 0.45, 0.42, 0, 0.8, 0]);
  const skin = (x, y) => {
    const k = mix(0.20, 0.52, step01(0.80, 1.22, y));
    return [k, k * 0.95, k * 0.87, 0, 0.5, 0];
  };
  for (const s of [-1, 1]) {
    const t = s < 0 ? 'L' : 'R';
    S.part(place(new THREE.CylinderGeometry(0.049, 0.050, 0.05, 14), L(s, 0.345), 1.285, 0.042), `fore${t}`, [0.42, 0.41, 0.39, 0, 0.8, 0]);
    S.part(digit([[L(s, 0.345), 1.30, 0.042, 0.027], [L(s, 0.347), 1.21, 0.055, 0.031], [L(s, 0.349), 1.13, 0.066, 0.034], [L(s, 0.349), 1.09, 0.070, 0.020]], 10), `hand${t}`, skin);
    for (let f = 0; f < 5; f++) {
      const thumb = f === 4;
      const zz = thumb ? 0.105 : 0.032 + f * 0.024;
      const len = thumb ? 0.20 : [0.30, 0.36, 0.38, 0.33][f];
      const y0 = thumb ? 1.18 : 1.115;
      const x0 = L(s, 0.349);
      const spread = (f - 1.5) * 0.020;
      S.part(digit([[x0, y0, zz, 0.013], [x0 + L(s, 0.012), y0 - len * 0.38, zz + spread * 0.7 + (thumb ? 0.05 : 0), 0.0105], [x0 + L(s, 0.004), y0 - len * 0.72, zz + spread + (thumb ? 0.055 : 0.01), 0.0085], [x0 - L(s, 0.020), y0 - len, zz + spread + 0.03, 0.002]]), `hand${t}`, skin);
    }
  }
  TENDRILS.forEach((pts, t) => {
    const g = tube(pts.map((p, i) => [...p, 0.046 * (1 - (i / 5) * 0.93) + 0.002]), { sides: 8, cap: true, smooth: 5 });
    S.part(g, alongChain(skel, [0, 1, 2, 3, 4].map((i) => `t${t}_${i}`)), (x, y, z) => {
      const k = 0.012 + Math.max(0, noise3(x * 12, y * 12, z * 12)) * 0.015;
      return [k * 1.25, k, k * 1.1, 0, 0.24, 0.15];
    });
  });
  return S.build();
}

function animSlender(b, u, t, state, speed) {
  const chase = state === 'CHASE';
  const wind = state === 'WINDUP' || state === 'ATTACK';
  const hurt = state === 'STAGGERED' || state === 'FLEEING';
  const stride = Math.min(1.3, speed * 0.32);
  const w = t * (chase ? 4.6 : 2.3);
  b.hips.position.y = b.hips.userData.rest.y + Math.sin(w * 2) * 0.03 * stride;
  b.spine.rotation.set(wind ? 0.22 : hurt ? -0.24 : chase ? 0.16 : 0.03, 0, Math.sin(w) * 0.02);
  b.chest.rotation.set(wind ? 0.12 : 0.02 + Math.sin(t * 1.1) * 0.012, 0, 0);
  // The head never settles: slow tilt punctuated by sudden snaps
  const snap = Math.sin(t * 0.7) > 0.86 ? Math.sin(t * 34) * 0.10 : 0;
  b.neck.rotation.set(hurt ? -0.35 : wind ? -0.22 : 0.02, Math.sin(t * 0.45) * 0.14, Math.sin(t * 0.31) * 0.12);
  b.head.rotation.set(chase ? -0.12 : 0.05, Math.sin(t * 0.9) * 0.08, Math.sin(t * 0.55) * 0.20 + snap);
  for (const s of [-1, 1]) {
    const q = s < 0 ? 'L' : 'R';
    const ph = Math.sin(w + (s < 0 ? 0 : Math.PI));
    b[`thigh${q}`].rotation.set(-ph * 0.40 * stride, 0, 0);
    b[`shin${q}`].rotation.set(Math.max(0, Math.sin(w + (s < 0 ? 0 : Math.PI) + 1.9)) * 0.75 * stride, 0, 0);
    b[`foot${q}`].rotation.set(ph * 0.12 * stride, 0, 0);
    if (wind) {
      b[`arm${q}`].rotation.set(-1.55 + Math.sin(t * 13 + s) * 0.05, 0, s * 0.42);
      b[`fore${q}`].rotation.set(-0.45, 0, -s * 0.30);
      b[`hand${q}`].rotation.set(-0.55 + Math.sin(t * 17 + s) * 0.12, 0, 0);
    } else if (hurt) {
      b[`arm${q}`].rotation.set(-0.5, 0, s * 0.75);
      b[`fore${q}`].rotation.set(-0.9, 0, 0);
      b[`hand${q}`].rotation.set(0.3, 0, 0);
    } else {
      b[`arm${q}`].rotation.set((chase ? -0.75 : 0) + ph * 0.22 * stride, 0, s * (chase ? 0.16 : 0.03));
      b[`fore${q}`].rotation.set((chase ? -0.55 : -0.10) + ph * 0.10 * stride, 0, 0);
      b[`hand${q}`].rotation.set(-0.06 + Math.sin(t * 1.3 + s) * 0.05, 0, 0);
    }
  }
  const amp = wind ? 0.34 : chase ? 0.27 : hurt ? 0.36 : 0.14;
  const sp = wind ? 5.5 : chase ? 3.4 : hurt ? 6.5 : 1.15;
  for (let k = 0; k < 4; k++) {
    const side = k % 2 ? 1 : -1;
    for (let i = 0; i < 5; i++) {
      const q = b[`t${k}_${i}`];
      const p = t * sp + k * 1.7 - i * 0.85;
      q.rotation.set(Math.sin(p) * amp + (wind ? 0.14 : 0), Math.cos(p * 0.8) * amp * 0.7 - (wind || chase ? side * 0.16 : 0), Math.sin(p * 0.63 + 1) * amp);
    }
  }
}

// ---------------------------------------------------------------------------
// 2. RAKE — starved crawler, vertebrae through the skin, hooked claws
// ---------------------------------------------------------------------------
function rakeRig() {
  return makeSkeleton({
    root: [0, 0, 0, null],
    hips: [0, 0.86, -0.46, 'root'],
    spine: [0, 1.00, -0.18, 'hips'],
    chest: [0, 1.02, 0.12, 'spine'],
    neck: [0, 1.00, 0.36, 'chest'],
    head: [0, 0.98, 0.54, 'neck'],
    jaw: [0, 0.915, 0.60, 'head'],
    ...mirror([
      ['arm', 0.20, 0.98, 0.24, 'chest'], ['fore', 0.40, 0.66, 0.00, 'arm*'], ['hand', 0.35, 0.115, 0.36, 'fore*'],
      ['thigh', 0.115, 0.84, -0.46, 'hips'], ['shin', 0.28, 0.66, -0.06, 'thigh*'], ['foot', 0.245, 0.13, -0.46, 'shin*'],
    ]),
  });
}

function sculptRake(skel) {
  const S = createSculpt(skel);
  const prims = [
    ball('chest', [0, 0.95, 0.12], [0.165, 0.150, 0.215], 0.05, 0.10),
    ball('chest', [0, 0.985, 0.26], [0.150, 0.095, 0.105], 0.06),
    cone('spine', [0, 0.985, 0.02], [0, 0.93, -0.32], 0.085, 0.062, 0.09),
    ball('hips', [0, 0.855, -0.45], [0.118, 0.088, 0.105], 0.07),
    cone('neck', [0, 0.995, 0.30], [0, 0.99, 0.50], 0.058, 0.047, 0.06),
  ];
  // Vertebrae
  const spineY = (z) => (z > 0.30 ? 1.055 : z > -0.05 ? 1.085 - (z - 0.12) ** 2 * 0.6 : 1.06 - (-0.05 - z) * 0.30);
  for (let i = 0; i < 15; i++) {
    const z = 0.46 - i * 0.068;
    prims.push(ball(z > 0.30 ? 'neck' : z > 0 ? 'chest' : z > -0.32 ? 'spine' : 'hips', [0, spineY(z) - 0.004, z], [0.013, 0.027, 0.017], 0.028));
  }
  for (const s of [-1, 1]) {
    const t = s < 0 ? 'L' : 'R';
    prims.push(
      ball('chest', [L(s, 0.105), 1.060, 0.12], [0.050, 0.020, 0.095], 0.045), // scapula
      ball(`arm${t}`, [L(s, 0.200), 0.985, 0.235], [0.056, 0.055, 0.060], 0.05),
      cone(`arm${t}`, [L(s, 0.200), 0.98, 0.24], [L(s, 0.400), 0.66, 0.00], 0.043, 0.028, 0.03),
      ball(`fore${t}`, [L(s, 0.404), 0.662, -0.008], [0.034, 0.036, 0.036], 0.03),
      cone(`fore${t}`, [L(s, 0.400), 0.66, 0.00], [L(s, 0.372), 0.40, 0.17], 0.036, 0.027, 0.03),
      cone(`fore${t}`, [L(s, 0.372), 0.40, 0.17], [L(s, 0.350), 0.125, 0.35], 0.027, 0.021, 0.03),
      ball(`hand${t}`, [L(s, 0.348), 0.075, 0.395], [0.044, 0.026, 0.056], 0.03),
      ball(`thigh${t}`, [L(s, 0.125), 0.845, -0.455], [0.066, 0.066, 0.070], 0.05),
      cone(`thigh${t}`, [L(s, 0.125), 0.84, -0.45], [L(s, 0.280), 0.66, -0.06], 0.054, 0.034, 0.04),
      ball(`shin${t}`, [L(s, 0.284), 0.665, -0.045], [0.038, 0.042, 0.038], 0.03),
      cone(`shin${t}`, [L(s, 0.280), 0.66, -0.06], [L(s, 0.262), 0.38, -0.28], 0.037, 0.028, 0.03),
      cone(`shin${t}`, [L(s, 0.262), 0.38, -0.28], [L(s, 0.245), 0.12, -0.47], 0.026, 0.021, 0.03),
      cone(`foot${t}`, [L(s, 0.245), 0.11, -0.47], [L(s, 0.270), 0.045, -0.30], 0.029, 0.023, 0.03)
    );
  }
  const grime = [0.090, 0.060, 0.045];
  const paint = (x, y, z) => {
    const n = noise3(x * 9, y * 9, z * 9);
    const vein = step01(0.06, 0, Math.abs(noise3(x * 14 + 5, y * 14, z * 14))) * 0.35;
    let c = mix3([0.62, 0.60, 0.565], [0.50, 0.44, 0.415], step01(-0.3, 0.5, n));
    c = mix3(c, [0.30, 0.20, 0.23], vein);
    c = mix3(c, grime, step01(0.50, 0.08, y) * 0.80); // caked hands and feet
    const rib = Math.abs(x) > 0.05 && z > -0.1 && z < 0.28 && y < 1.03 ? step01(0.2, -0.9, Math.cos((z - y * 0.35) * 118)) * 0.45 : 0;
    return [...mix3(c, [0.17, 0.11, 0.105], rib), 0, 0.92, 0.85];
  };
  S.flesh(prims, [-0.5, 0.0, -0.62], [0.5, 1.16, 0.56], 0.0165, paint, {
    soft: 0.07,
    detail: (x, y, z) => {
      let d = noise3(x * 16, y * 16, z * 16) * 0.0035;
      const side = step01(0.03, 0.09, Math.abs(x)) * step01(1.04, 0.98, y);
      if (z > -0.10 && z < 0.28 && Math.abs(x) < 0.19) d += -Math.cos((z - y * 0.35) * 118) * 0.0075 * side;
      return d;
    },
  });
  // Head: too long, jaw unhinged
  const H = 0.0098;
  S.flesh([
    ball('head', [0, 1.025, 0.585], [0.083, 0.088, 0.118], 0.03),
    ball('head', [0, 0.985, 0.675], [0.058, 0.060, 0.070], 0.05),
    cone('neck', [0, 0.99, 0.46], [0, 1.00, 0.55], 0.050, 0.050, 0.04),
    cone('head', [-0.068, 0.995, 0.655], [0.068, 0.995, 0.655], 0.019, 0.019, 0.03),
    ball('jaw', [0, 0.880, 0.660], [0.050, 0.022, 0.070], 0.02, 0.36),
    cone('jaw', [-0.056, 0.960, 0.585], [-0.044, 0.885, 0.650], 0.015, 0.013, 0.02),
    cone('jaw', [0.056, 0.960, 0.585], [0.044, 0.885, 0.650], 0.015, 0.013, 0.02),
    carve([-0.036, 1.010, 0.735], [0.026, 0.021, 0.040], 0.016), carve([0.036, 1.010, 0.735], [0.026, 0.021, 0.040], 0.016),
    carve([0, 0.965, 0.745], [0.011, 0.013, 0.020], 0.010),
    carve([0, 0.915, 0.690], [0.042, 0.027, 0.075], 0.012),
  ], [-0.13, 0.81, 0.44], [0.13, 1.14, 0.80], H, (x, y, z) => {
    const c = paint(x, y, z);
    const eye = Math.exp(-(((Math.abs(x) - 0.036) / 0.027) ** 2) - ((y - 1.010) / 0.024) ** 2) * step01(0.66, 0.70, z);
    const mouth = Math.exp(-((x / 0.046) ** 2) - ((y - 0.915) / 0.040) ** 2) * step01(0.58, 0.66, z);
    const m = mix3(mix3([c[0], c[1], c[2]], [0.035, 0.014, 0.014], Math.min(1, eye * 1.15)), [0.070, 0.006, 0.006], Math.min(1, mouth * 1.25));
    return [...m, 0, mouth > 0.4 ? 0.35 : 0.85, 0.7 * (1 - mouth)];
  }, { soft: 0.03, detail: (x, y, z) => noise3(x * 30, y * 30, z * 30) * 0.0018 });
  for (const s of [-1, 1]) {
    S.part(place(new THREE.SphereGeometry(0.0088, 10, 8), L(s, 0.036), 1.009, 0.715), 'head', [1.0, 0.72, 0.36, 5.0, 0.2, 0]);
    for (let i = 0; i < 6; i++) {
      const a = 0.12 + i * 0.24;
      const tx = L(s, Math.sin(a) * 0.043);
      const tz = 0.668 + Math.cos(a) * 0.058;
      const h = 0.021 + ((i * 7) % 3) * 0.006 + (i === 1 ? 0.012 : 0);
      S.part(spike([tx, 0.945, tz], [tx * 0.92, 0.945 - h, tz + 0.004], 0.0052), 'head', [0.52, 0.44, 0.28, 0, 0.35, 0]);
      S.part(spike([tx * 0.94, 0.888, tz - 0.012], [tx * 0.9, 0.888 + h * 0.95, tz - 0.004], 0.0050), 'jaw', [0.50, 0.42, 0.27, 0, 0.35, 0]);
    }
    const t = s < 0 ? 'L' : 'R';
    const claw = (x, y, z) => {
      const k = step01(0.40, 0.56, z);
      return [mix(0.15, 0.028, k), mix(0.105, 0.022, k), mix(0.085, 0.020, k), 0, mix(0.8, 0.28, k), 0];
    };
    for (let f = 0; f < 4; f++) {
      const o = (f - 1.5) * 0.026;
      const x0 = L(s, 0.348) + o;
      const len = [0.21, 0.26, 0.255, 0.20][f];
      S.part(digit([[x0, 0.078, 0.415, 0.0135], [x0 + o * 0.55, 0.108, 0.415 + len * 0.36, 0.0115], [x0 + o * 0.9, 0.070, 0.415 + len * 0.70, 0.0088], [x0 + o * 1.1, 0.006, 0.415 + len * 1.12, 0.0015]]), `hand${t}`, claw);
      S.part(digit([[L(s, 0.268) + o * 0.7, 0.045, -0.31, 0.0125], [L(s, 0.275) + o * 1.1, 0.050, -0.235, 0.010], [L(s, 0.280) + o * 1.3, 0.008, -0.165, 0.002]]), `foot${t}`, [0.085, 0.058, 0.045, 0, 0.7, 0]);
    }
    S.part(digit([[L(s, 0.318), 0.085, 0.375, 0.012], [L(s, 0.268), 0.075, 0.425, 0.009], [L(s, 0.246), 0.012, 0.485, 0.0015]]), `hand${t}`, claw);
  }
  return S.build();
}

function animRake(b, u, t, state, speed) {
  const chase = state === 'CHASE';
  const wind = state === 'WINDUP' || state === 'ATTACK';
  const hurt = state === 'STAGGERED';
  const g = Math.min(1.35, speed * 0.36);
  const w = t * (chase ? 10.5 : 4.4);
  const h = b.hips;
  const breath = Math.sin(t * 2.6) * 0.02;
  if (wind) {
    // Rears up on its hind legs, arms spread
    h.position.y = h.userData.rest.y - 0.02;
    h.rotation.set(-0.62, 0, 0);
    b.spine.rotation.set(-0.30, 0, 0);
    b.chest.rotation.set(-0.12, 0, Math.sin(t * 20) * 0.03);
    b.neck.rotation.set(0.62, 0, 0);
    b.head.rotation.set(0.42, Math.sin(t * 23) * 0.10, Math.sin(t * 17) * 0.12);
    b.jaw.rotation.x = 0.55;
  } else {
    h.position.y = h.userData.rest.y + Math.abs(Math.sin(w)) * 0.09 * g - (hurt ? 0.10 : 0);
    h.rotation.set(hurt ? -0.22 : Math.sin(w) * 0.11 * g, 0, Math.sin(w * 0.5) * 0.05 * g);
    b.spine.rotation.set(-Math.sin(w + 0.7) * 0.16 * g + breath, Math.sin(w * 0.5) * 0.08, 0);
    b.chest.rotation.set(Math.sin(w + 1.1) * 0.10 * g + breath, 0, 0);
    b.neck.rotation.set(hurt ? -0.5 : -0.08 - Math.sin(w) * 0.08 * g, Math.sin(t * 1.4) * 0.22 * (chase ? 0.2 : 1), 0);
    const tick = Math.sin(t * 0.9) > 0.8 ? Math.sin(t * 41) * 0.12 : 0;
    b.head.rotation.set(-0.06, Math.sin(t * 1.1) * 0.12, Math.sin(t * 0.7) * 0.22 + tick);
    b.jaw.rotation.x = chase ? 0.30 + Math.sin(t * 9) * 0.10 : 0.02 + Math.max(0, Math.sin(t * 1.9)) * 0.14;
  }
  for (const s of [-1, 1]) {
    const q = s < 0 ? 'L' : 'R';
    const p = w + (s < 0 ? 0 : chase ? 0.7 : Math.PI);
    if (wind) {
      b[`arm${q}`].rotation.set(-0.85 + Math.sin(t * 15 + s) * 0.05, 0, s * 0.75);
      b[`fore${q}`].rotation.set(-0.85, 0, s * 0.25);
      b[`hand${q}`].rotation.set(-0.35, 0, 0);
      b[`thigh${q}`].rotation.set(0.58, 0, 0);
      b[`shin${q}`].rotation.set(0.02, 0, 0);
      b[`foot${q}`].rotation.set(0.02, 0, 0);
    } else {
      const a = Math.sin(p);
      b[`arm${q}`].rotation.set(-a * 0.55 * g - (hurt ? 0.5 : 0), 0, hurt ? s * 0.4 : 0);
      b[`fore${q}`].rotation.set(-Math.max(0, Math.cos(p)) * 0.70 * g, 0, 0);
      b[`hand${q}`].rotation.set(Math.max(0, Math.cos(p)) * 0.60 * g, 0, 0);
      const l = Math.sin(p + (chase ? 2.4 : Math.PI * 0.8));
      b[`thigh${q}`].rotation.set(-l * 0.50 * g, 0, 0);
      b[`shin${q}`].rotation.set(Math.max(0, Math.cos(p + 2.4)) * 0.55 * g, 0, 0);
      b[`foot${q}`].rotation.set(l * 0.25 * g, 0, 0);
    }
  }
  u.uGlow.value = wind ? 2.2 : chase ? 1.5 : 1;
  u.uGlowTint.value.setRGB(1, wind ? 0.35 : chase ? 0.65 : 1, wind ? 0.2 : 1);
}

// ---------------------------------------------------------------------------
// 3. SIREN — 7.5 m of mummified sinew carrying two tooth-lined horns
// ---------------------------------------------------------------------------
function sirenRig() {
  return makeSkeleton({
    root: [0, 0, 0, null],
    hips: [0, 3.68, 0, 'root'],
    spine: [0, 4.25, 0.02, 'hips'],
    chest: [0, 4.95, 0.0, 'spine'],
    neck: [0, 5.75, -0.02, 'chest'],
    head: [0, 6.85, 0.05, 'neck'],
    ...mirror([
      ['arm', 0.56, 5.52, 0, 'chest'], ['fore', 0.76, 3.92, -0.10, 'arm*'], ['hand', 0.80, 2.12, 0.14, 'fore*'],
      ['thigh', 0.24, 3.62, 0, 'hips'], ['shin', 0.33, 1.92, 0.10, 'thigh*'], ['foot', 0.36, 0.20, -0.06, 'shin*'],
    ]),
  });
}

function hornGeo(bell, len, seed) {
  // Opens toward +Z; double-walled so the dark throat has depth
  const pts = [];
  const N = 16;
  for (let i = 0; i <= N; i++) {
    const v = i / N;
    pts.push(new THREE.Vector2(0.075 + (bell - 0.075) * Math.pow(v, 2.3) + (i === N ? 0.012 : 0), v * len));
  }
  for (let i = N; i >= 2; i--) {
    const v = i / N;
    pts.push(new THREE.Vector2((0.075 + (bell - 0.075) * Math.pow(v, 2.3)) * 0.93 - 0.004, v * len - 0.004));
  }
  pts.push(new THREE.Vector2(0.0, 0.12 * len));
  const g = new THREE.LatheGeometry(pts, 30);
  g.rotateX(Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 1 + noise3(p.getX(i) * 3 + seed, p.getY(i) * 3, p.getZ(i) * 3) * 0.05;
    p.setXY(i, p.getX(i) * k, p.getY(i) * k);
  }
  g.computeVertexNormals();
  return g;
}

function sculptSiren(skel) {
  const S = createSculpt(skel);
  const prims = [
    ball('chest', [0, 5.08, 0.02], [0.44, 0.60, 0.30], 0.12),
    cone('chest', [-0.50, 5.52, -0.02], [0.50, 5.52, -0.02], 0.125, 0.125, 0.22),
    cone('spine', [0, 4.60, -0.03], [0, 3.95, -0.03], 0.150, 0.135, 0.22),
    ball('hips', [0, 3.72, 0], [0.30, 0.19, 0.19], 0.16),
    cone('neck', [0, 5.60, -0.02], [0, 6.05, -0.02], 0.155, 0.095, 0.20),
    cone('neck', [0, 6.05, -0.02], [0, 6.95, 0.04], 0.090, 0.100, 0.06),
  ];
  for (let i = 0; i < 12; i++) {
    const y = 5.62 - i * 0.155;
    prims.push(ball(y > 4.6 ? 'chest' : y > 4.0 ? 'spine' : 'hips', [0, y, y > 4.55 ? -0.27 + Math.abs(y - 5.05) * 0.10 : -0.17], [0.040, 0.050, 0.065], 0.06));
  }
  for (const s of [-1, 1]) {
    const t = s < 0 ? 'L' : 'R';
    prims.push(
      ball(`arm${t}`, [L(s, 0.56), 5.50, 0], [0.155, 0.165, 0.150], 0.10),
      cone(`arm${t}`, [L(s, 0.57), 5.50, 0], [L(s, 0.76), 3.92, -0.10], 0.105, 0.068, 0.06),
      ball(`fore${t}`, [L(s, 0.76), 3.92, -0.11], [0.092, 0.11, 0.095], 0.06),
      cone(`fore${t}`, [L(s, 0.76), 3.92, -0.10], [L(s, 0.775), 3.20, 0.0], 0.086, 0.070, 0.05),
      cone(`fore${t}`, [L(s, 0.775), 3.20, 0.0], [L(s, 0.80), 2.14, 0.14], 0.066, 0.050, 0.05),
      ball(`hand${t}`, [L(s, 0.805), 1.96, 0.17], [0.060, 0.170, 0.110], 0.06),
      cone(`thigh${t}`, [L(s, 0.22), 3.62, 0], [L(s, 0.33), 1.92, 0.10], 0.140, 0.082, 0.10),
      ball(`shin${t}`, [L(s, 0.33), 1.93, 0.13], [0.100, 0.125, 0.095], 0.06),
      cone(`shin${t}`, [L(s, 0.33), 1.92, 0.10], [L(s, 0.345), 1.20, 0.0], 0.092, 0.080, 0.06),
      cone(`shin${t}`, [L(s, 0.345), 1.20, 0.0], [L(s, 0.36), 0.18, -0.06], 0.074, 0.056, 0.06),
      cone(`foot${t}`, [L(s, 0.36), 0.12, -0.10], [L(s, 0.385), 0.055, 0.40], 0.088, 0.062, 0.07)
    );
  }
  const paint = (x, y, z) => {
    const n = noise3(x * 2.4, y * 2.0, z * 2.4);
    const s = noise3(x * 14, y * 1.8, z * 14);
    let c = mix3([0.40, 0.255, 0.185], [0.21, 0.120, 0.095], step01(-0.4, 0.4, n));
    c = mix3(c, [0.075, 0.040, 0.034], step01(0.1, 0.55, s) * 0.8);
    c = mix3(c, [0.055, 0.040, 0.032], step01(1.4, 0.1, y) * 0.7);
    return [...c, 0, 0.95, 1];
  };
  S.flesh(prims, [-1.0, -0.02, -0.42], [1.0, 7.0, 0.50], 0.045, paint, {
    soft: 0.22,
    detail: (x, y, z) => {
      let d = Math.sin(Math.atan2(z, x) * 7 + noise3(x * 2, y * 0.9, z * 2) * 5) * 0.010 + noise3(x * 5, y * 3, z * 5) * 0.014;
      if (y > 4.5 && y < 5.42 && Math.abs(x) < 0.5) d += -Math.cos((y - Math.abs(x) * 0.35) * 48) * 0.024 * step01(0.03, 0.14, Math.abs(x)) * step01(4.5, 4.65, y);
      return d;
    },
  });
  // Exposed cables strangling the pole neck
  for (let i = 0; i < 5; i++) {
    const a0 = i * 1.27;
    const pts = [];
    for (let j = 0; j <= 9; j++) {
      const v = j / 9;
      const a = a0 + v * (i % 2 ? 3.4 : -2.8);
      const r = mix(0.20, 0.115, step01(0, 0.35, v)) + Math.sin(v * Math.PI * 3 + i) * 0.018;
      pts.push([Math.cos(a) * r, 5.55 + v * 1.28, -0.02 + v * 0.05 + Math.sin(a) * r, 0.019]);
    }
    S.part(tube(pts, { sides: 6 }), 'neck', [0.030, 0.026, 0.025, 0, 0.5, 0.2]);
  }
  const iron = (x, y, z) => {
    const n = noise3(x * 5, y * 5, z * 5) + noise3(x * 15, y * 15, z * 15) * 0.4;
    const c = mix3([0.215, 0.205, 0.175], [0.150, 0.058, 0.026], step01(-0.25, 0.35, n));
    return [...c, 0, mix(0.55, 0.95, step01(-0.2, 0.4, n)), 0.25];
  };
  const horns = [
    { bell: 0.46, len: 0.98, m: new THREE.Matrix4().compose(new THREE.Vector3(-0.10, 7.10, 0.10), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.10, -0.42, 0.06)), new THREE.Vector3(1, 1, 1)) },
    { bell: 0.40, len: 0.90, m: new THREE.Matrix4().compose(new THREE.Vector3(0.12, 6.78, 0.06), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.06, 0.62, -0.05)), new THREE.Vector3(1, 1, 1)) },
  ];
  horns.forEach(({ bell, len, m }, h) => {
    const inv = m.clone().invert();
    const v = new THREE.Vector3();
    S.part(hornGeo(bell, len, h * 9).applyMatrix4(m), 'head', (x, y, z, nx, ny, nz) => {
      v.set(x, y, z).applyMatrix4(inv);
      const n = new THREE.Vector3(nx, ny, nz).transformDirection(inv);
      const inside = n.x * v.x + n.y * v.y < 0 || v.z < len * 0.14;
      if (!inside) return iron(x, y, z);
      const deep = step01(len, len * 0.25, v.z);
      return [mix(0.16, 0.24, deep), mix(0.045, 0.012, deep), mix(0.030, 0.008, deep), deep * 0.55, 0.32, 0.4];
    });
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + h;
      const r = bell * 0.90;
      const l = 0.085 + ((i * 5) % 4) * 0.022;
      const g = spike([Math.cos(a) * r, Math.sin(a) * r, len - 0.035], [Math.cos(a) * (r - l), Math.sin(a) * (r - l), len + 0.02], 0.017);
      S.part(g.applyMatrix4(m), 'head', [0.50, 0.43, 0.29, 0, 0.4, 0]);
    }
    S.part(place(new THREE.TorusGeometry(bell * 1.01, 0.018, 7, 34), 0, 0, len).applyMatrix4(m), 'head', iron);
  });
  S.part(merge([
    place(new THREE.CylinderGeometry(0.135, 0.150, 0.72, 14), 0, 6.96, 0.03),
    place(new THREE.CylinderGeometry(0.165, 0.165, 0.05, 14), 0, 6.66, 0.03),
    place(new THREE.CylinderGeometry(0.165, 0.165, 0.05, 14), 0, 7.30, 0.03),
    place(new THREE.CylinderGeometry(0.010, 0.022, 0.62, 6), 0.03, 7.60, 0.0, 0.05, 0, -0.10),
  ]), 'head', iron);
  for (const s of [-1, 1]) {
    const t = s < 0 ? 'L' : 'R';
    const nail = (x, y) => {
      const k = step01(1.55, 1.05, y);
      return [mix(0.24, 0.035, k), mix(0.14, 0.026, k), mix(0.105, 0.022, k), 0, mix(0.9, 0.4, k), mix(0.6, 0, k)];
    };
    for (let f = 0; f < 4; f++) {
      const z0 = 0.09 + f * 0.060;
      const l = [0.80, 0.98, 0.95, 0.76][f];
      const x0 = L(s, 0.805);
      const sp = (f - 1.5) * 0.07;
      S.part(digit([[x0, 1.90, z0, 0.036], [x0 + L(s, 0.05), 1.86 - l * 0.38, z0 + sp * 0.6 + 0.03, 0.030], [x0 + L(s, 0.02), 1.86 - l * 0.70, z0 + sp + 0.04, 0.024], [x0 - L(s, 0.07), 1.86 - l, z0 + sp + 0.10, 0.003]]), `hand${t}`, nail);
    }
    S.part(digit([[L(s, 0.79), 2.02, 0.24, 0.034], [L(s, 0.74), 1.82, 0.40, 0.027], [L(s, 0.69), 1.56, 0.45, 0.003]]), `hand${t}`, nail);
    for (let f = 0; f < 3; f++) {
      const o = (f - 1) * 0.075;
      S.part(digit([[L(s, 0.385) + o * 0.7, 0.07, 0.36, 0.045], [L(s, 0.395) + o * 1.3, 0.09, 0.52, 0.036], [L(s, 0.400) + o * 1.6, 0.012, 0.70, 0.004]]), `foot${t}`, [0.055, 0.036, 0.030, 0, 0.7, 0.3]);
    }
  }
  return S.build();
}

function animSiren(b, u, t, state, speed) {
  const chase = state === 'CHASE';
  const wind = state === 'WINDUP' || state === 'ATTACK';
  const hurt = state === 'STAGGERED';
  const stride = Math.min(1.2, speed * 0.34);
  const w = t * (chase ? 3.1 : 1.7);
  b.hips.position.y = b.hips.userData.rest.y + Math.sin(w * 2) * 0.10 * stride - (wind ? 0.18 : 0);
  b.hips.rotation.set(0, Math.sin(w) * 0.06 * stride, 0);
  b.spine.rotation.set(wind ? 0.32 : hurt ? -0.20 : chase ? 0.16 : 0.08, 0, Math.sin(w) * 0.04 * stride);
  b.chest.rotation.set(wind ? 0.26 : 0.06 + Math.sin(t * 0.9) * 0.015, Math.sin(w) * 0.05 * stride, 0);
  b.neck.rotation.set(wind ? 0.10 : -0.08 + Math.sin(t * 0.5) * 0.05, 0, Math.sin(t * 0.37) * 0.07);
  // Horns sweep the forest like a lighthouse and lock on during a chase
  if (wind) b.head.rotation.set(0.45 + Math.sin(t * 30) * 0.03, Math.sin(t * 27) * 0.04, 0);
  else if (hurt) b.head.rotation.set(-0.30, Math.sin(t * 10) * 0.4, 0.3);
  else b.head.rotation.set(chase ? 0.28 : 0.10, Math.sin(t * (chase ? 1.4 : 0.42)) * (chase ? 0.35 : 1.25), Math.sin(t * 0.61) * 0.14);
  for (const s of [-1, 1]) {
    const q = s < 0 ? 'L' : 'R';
    const p = w + (s < 0 ? 0 : Math.PI);
    b[`thigh${q}`].rotation.set(-Math.sin(p) * 0.46 * stride - (wind ? 0.22 : 0), 0, 0);
    b[`shin${q}`].rotation.set(Math.max(0, Math.sin(p + 1.9)) * 0.80 * stride + (wind ? 0.36 : 0), 0, 0);
    b[`foot${q}`].rotation.set(Math.sin(p) * 0.16 * stride - (wind ? 0.14 : 0), 0, 0);
    if (wind) {
      b[`arm${q}`].rotation.set(-1.25, 0, s * 0.42);
      b[`fore${q}`].rotation.set(-0.55, 0, -s * 0.22);
      b[`hand${q}`].rotation.set(-0.35, 0, 0);
    } else {
      b[`arm${q}`].rotation.set(Math.sin(p) * 0.30 * stride - (chase ? 0.30 : 0.04) - (hurt ? 0.4 : 0), 0, s * (hurt ? 0.5 : 0.05));
      b[`fore${q}`].rotation.set(-0.16 - Math.max(0, -Math.sin(p)) * 0.25 * stride, 0, 0);
      b[`hand${q}`].rotation.set(-0.10 + Math.sin(t * 0.8 + s) * 0.07, 0, 0);
    }
  }
  u.uGlow.value = wind ? 9 : chase ? 3 + Math.sin(t * 6) * 1.2 : 0.6;
}

// ---------------------------------------------------------------------------
// 4. SMILE — hooded wraith, porcelain face split by an impossible grin
// ---------------------------------------------------------------------------
function smileRig() {
  return makeSkeleton({
    root: [0, 0, 0, null],
    hips: [0, 0.86, 0, 'root'],
    chest: [0, 1.34, 0.0, 'hips'],
    neck: [0, 1.58, 0.05, 'chest'],
    head: [0, 1.70, 0.11, 'neck'],
    ...mirror([['arm', 0.21, 1.50, 0.01, 'chest'], ['fore', 0.33, 1.10, 0.00, 'arm*'], ['hand', 0.33, 0.70, 0.14, 'fore*']]),
  });
}

function sculptSmile(skel) {
  const S = createSculpt(skel);
  const cloth = (x, y, z, nx, ny, nz) => {
    const n = noise3(x * 6, y * 3, z * 6);
    const k = 0.026 * (1 + n * 0.5) * mix(0.55, 1, step01(0.0, 0.6, y));
    const mud = step01(0.45, 0.02, y) * 0.02;
    return [k + mud, k * 0.94 + mud * 0.72, k * 0.98 + mud * 0.5, 0, 1, 1, step01(0.75, 0.05, y) * 0.9];
  };
  const weigh = (x, y) => {
    const a = step01(0.75, 1.30, y);
    const r = step01(0.65, 0.15, y);
    return [['chest', a], ['hips', (1 - a) * (1 - r) + 0.001], ['root', (1 - a) * r]];
  };
  S.part(drape([[1.60, 0.10, 0.09, 0.02], [1.53, 0.235, 0.150, 0.0], [1.36, 0.265, 0.175, -0.01], [1.0, 0.245, 0.185, -0.01], [0.55, 0.330, 0.270, -0.03], [0.02, 0.470, 0.400, -0.05]], { folds: 8, depth: 0.050, tear: 0.42, seed: 3, rows: 34, seg: 84 }), weigh, cloth);
  // Second, shorter torn layer over the shoulders
  S.part(drape([[1.63, 0.105, 0.095, 0.02], [1.55, 0.262, 0.172, 0.0], [1.34, 0.318, 0.210, -0.01], [1.05, 0.330, 0.235, -0.02]], { folds: 11, depth: 0.030, tear: 0.24, seed: 8, rows: 18, seg: 84 }), weigh, (x, y, z) => {
    const k = 0.034 * (1 + noise3(x * 7, y * 4, z * 7) * 0.45);
    return [k, k * 0.93, k * 0.95, 0, 1, 1, step01(1.35, 1.05, y) * 0.35];
  });
  // Hood: a thick shell with a deep cavity
  S.flesh([
    ball('head', [0, 1.755, 0.035], [0.170, 0.205, 0.185], 0.04),
    cone('head', [0, 1.86, -0.03], [0, 1.80, -0.22], 0.110, 0.030, 0.10),
    cone('neck', [0, 1.60, 0.02], [0, 1.52, 0.0], 0.125, 0.150, 0.08),
    carve([0, 1.735, 0.190], [0.128, 0.168, 0.190], 0.020),
  ], [-0.25, 1.46, -0.28], [0.25, 2.02, 0.28], 0.0155, (x, y, z) => {
    const c = cloth(x, y + 1, z, 0, 0, 0);
    const inside = step01(0.142, 0.118, Math.hypot(x / 1.0, (y - 1.735) / 1.31)) * step01(0.0, 0.05, z);
    return [c[0] * mix(1.2, 0.25, inside), c[1] * mix(1.2, 0.25, inside), c[2] * mix(1.2, 0.25, inside), 0, 1, 1, 0];
  }, { soft: 0.08, detail: (x, y, z) => Math.sin(y * 34 + noise3(x * 5, y * 4, z * 5) * 6) * 0.0045 + noise3(x * 9, y * 9, z * 9) * 0.006 });
  // Face
  const grin = (x) => 1.628 + x * x * 7.4; // centre line of the smile
  S.flesh([
    ball('head', [0, 1.745, 0.080], [0.093, 0.128, 0.100], 0.03),
    ball('head', [0, 1.655, 0.108], [0.066, 0.068, 0.070], 0.05),
    ball('head', [0, 1.725, 0.180], [0.010, 0.030, 0.012], 0.03),
    ball('head', [-0.052, 1.705, 0.148], [0.024, 0.020, 0.022], 0.03), ball('head', [0.052, 1.705, 0.148], [0.024, 0.020, 0.022], 0.03),
    carve([-0.037, 1.772, 0.182], [0.023, 0.021, 0.034], 0.014), carve([0.037, 1.772, 0.182], [0.023, 0.021, 0.034], 0.014),
    named(sdf.fn((x, y, z) => Math.max(Math.abs(y - grin(x)) - 0.029 * Math.sqrt(Math.max(0, 1 - (x / 0.082) ** 2)), Math.abs(x) - 0.082, 0.085 - z), 0, 0.006, true), 'root'),
  ], [-0.13, 1.56, -0.04], [0.13, 1.90, 0.22], 0.0078, (x, y, z) => {
    const eye = Math.exp(-(((Math.abs(x) - 0.037) / 0.026) ** 2) - ((y - 1.772) / 0.025) ** 2) * step01(0.10, 0.14, z);
    const lip = step01(0.020, 0.0, Math.abs(y - grin(x)) - 0.029 * Math.sqrt(Math.max(0, 1 - (x / 0.084) ** 2))) * step01(0.094, 0.080, Math.abs(x));
    const crack = step01(0.035, 0.0, Math.abs(noise3(x * 22 + 3, y * 16, 4.4))) * 0.55;
    let c = mix3([0.66, 0.645, 0.60], [0.40, 0.36, 0.34], step01(0, 0.6, noise3(x * 14, y * 14, z * 14)));
    c = mix3(c, [0.10, 0.05, 0.05], crack);
    c = mix3(c, [0.020, 0.008, 0.008], Math.min(1, eye * 1.4));
    c = mix3(c, [0.085, 0.004, 0.005], Math.min(1, lip * 1.1));
    return [...c, 0.03 * (1 - eye) * (1 - lip), lip > 0.4 ? 0.3 : 0.42, 0];
  }, { soft: 0.03 });
  for (const s of [-1, 1]) {
    S.part(place(new THREE.SphereGeometry(0.0070, 10, 8), L(s, 0.037), 1.771, 0.158), 'head', [1.0, 0.95, 0.85, 6, 0.2, 0]);
  }
  for (const row of [1, -1])
    for (let i = 0; i < 15; i++) {
      const j = noise3(i * 3.7, row * 5.1, 2.2);
      const x = (i - 7) * 0.0106 + j * 0.0018;
      const half = 0.029 * Math.sqrt(Math.max(0, 1 - (x / 0.083) ** 2)) * (0.94 + j * 0.22) - 0.001;
      const z = 0.158 - x * x * 7.5 - (row < 0 ? 0.005 : 0);
      const g = new THREE.CylinderGeometry(row > 0 ? 0.0054 : 0.0034, row > 0 ? 0.0034 : 0.0054, half, 7, 1);
      S.part(place(g, x, grin(x) + row * (half / 2 + 0.0006), z, 0, 0, x * 5 + j * 0.16), 'head', [0.66 + j * 0.10, 0.56 + j * 0.10, 0.36 + j * 0.08, 0.30, 0.25, 0]);
    }
  for (const s of [-1, 1]) {
    const t = s < 0 ? 'L' : 'R';
    const chain = alongChain(skel, [`arm${t}`, `fore${t}`, `hand${t}`]);
    // Sleeves end in rags, the hand is all bone
    S.part(tube([[L(s, 0.17), 1.50, 0.0, 0.080], [L(s, 0.27), 1.32, -0.01, 0.078], [L(s, 0.33), 1.10, 0.0, 0.074], [L(s, 0.335), 0.94, 0.05, 0.084], [L(s, 0.335), 0.80, 0.11, 0.100]], { sides: 14, cap: false, smooth: 3 }), chain, cloth);
    const bony = (x, y) => {
      const k = step01(0.62, 0.36, y);
      return [mix(0.46, 0.05, k), mix(0.42, 0.036, k), mix(0.38, 0.032, k), 0, mix(0.6, 0.3, k), 0];
    };
    S.part(digit([[L(s, 0.332), 0.98, 0.04, 0.026], [L(s, 0.333), 0.78, 0.115, 0.019], [L(s, 0.332), 0.69, 0.145, 0.028], [L(s, 0.332), 0.62, 0.165, 0.022]], 9), `hand${t}`, bony);
    for (let f = 0; f < 5; f++) {
      const th = f === 4;
      const z0 = th ? 0.185 : 0.125 + f * 0.020;
      const l = th ? 0.17 : [0.25, 0.31, 0.32, 0.27][f];
      const y0 = th ? 0.69 : 0.64;
      const x0 = L(s, 0.332);
      const sp = (f - 1.5) * 0.020;
      S.part(digit([[x0, y0, z0, 0.0105], [x0 + L(s, 0.018), y0 - l * 0.36, z0 + sp * 0.6 + (th ? 0.05 : 0.012), 0.0085], [x0 + L(s, 0.006), y0 - l * 0.68, z0 + sp + (th ? 0.06 : 0.03), 0.0066], [x0 - L(s, 0.028), y0 - l, z0 + sp + 0.055, 0.001]], 6), `hand${t}`, bony);
    }
  }
  return S.build();
}

function animSmile(b, u, t, state, speed) {
  const chase = state === 'CHASE';
  const wind = state === 'WINDUP' || state === 'ATTACK';
  const hurt = state === 'STAGGERED';
  const gate = Math.max(0, Math.sin(t * 2.7));
  const twitch = gate * gate * Math.sin(t * (chase || wind ? 31 : 17));
  const lean = Math.min(0.30, speed * 0.07);
  b.root.position.y = Math.sin(t * 1.9) * 0.035 + 0.03;
  b.hips.rotation.set(hurt ? -0.28 : wind ? 0.16 : lean, Math.sin(t * 1.3) * 0.05, twitch * 0.03);
  b.chest.rotation.set(wind ? 0.20 : 0.10 + lean * 0.6, 0, twitch * 0.06);
  b.neck.rotation.set(wind ? -0.30 : -0.10 - lean, twitch * 0.10, 0);
  b.head.rotation.set(hurt ? -0.35 : 0, twitch * 0.12, Math.sin(t * 0.63) * 0.34 + twitch * 0.22);
  for (const s of [-1, 1]) {
    const q = s < 0 ? 'L' : 'R';
    if (wind) {
      b[`arm${q}`].rotation.set(-1.75 + Math.sin(t * 19 + s) * 0.06, 0, s * 0.55);
      b[`fore${q}`].rotation.set(-0.55, 0, -s * 0.25);
      b[`hand${q}`].rotation.set(-0.5, 0, 0);
    } else {
      const reach = chase ? -1.10 : hurt ? -0.5 : -0.12;
      b[`arm${q}`].rotation.set(reach + Math.sin(t * (chase ? 7 : 1.6) + s) * 0.10, 0, s * (hurt ? 0.6 : 0.08));
      b[`fore${q}`].rotation.set(chase ? -0.45 : -0.30, 0, 0);
      b[`hand${q}`].rotation.set(-0.15 + twitch * 0.20, 0, 0);
    }
  }
  u.uGlow.value = wind ? 2.4 : chase ? 1.6 : 1;
}

// ---------------------------------------------------------------------------
// 5. EYELESS — hooded man, cobalt mask weeping tar, hooked blade
// ---------------------------------------------------------------------------
function eyelessRig() {
  return makeSkeleton({
    root: [0, 0, 0, null],
    hips: [0, 0.96, 0, 'root'],
    spine: [0, 1.16, 0, 'hips'],
    chest: [0, 1.38, 0.0, 'spine'],
    neck: [0, 1.60, 0.02, 'chest'],
    head: [0, 1.70, 0.05, 'neck'],
    ...mirror([
      ['arm', 0.215, 1.52, 0, 'chest'], ['fore', 0.285, 1.20, -0.02, 'arm*'], ['hand', 0.305, 0.90, 0.05, 'fore*'],
      ['thigh', 0.100, 0.94, 0, 'hips'], ['shin', 0.115, 0.50, 0.02, 'thigh*'], ['foot', 0.120, 0.09, -0.02, 'shin*'],
    ]),
  });
}

function sculptEyeless(skel) {
  const S = createSculpt(skel);
  const prims = [
    ball('chest', [0, 1.38, 0.0], [0.205, 0.22, 0.142], 0.06),
    cone('chest', [-0.180, 1.515, -0.005], [0.180, 1.515, -0.005], 0.080, 0.080, 0.12),
    cone('spine', [0, 1.26, 0], [0, 1.04, 0], 0.160, 0.158, 0.10),
    ball('hips', [0, 0.955, 0.0], [0.172, 0.085, 0.135], 0.05),
    ball('hips', [0, 0.885, 0.0], [0.150, 0.085, 0.120], 0.04),
  ];
  for (const s of [-1, 1]) {
    const t = s < 0 ? 'L' : 'R';
    prims.push(
      cone(`arm${t}`, [L(s, 0.215), 1.505, 0], [L(s, 0.285), 1.20, -0.02], 0.074, 0.060, 0.05),
      cone(`fore${t}`, [L(s, 0.285), 1.20, -0.02], [L(s, 0.303), 0.955, 0.038], 0.060, 0.052, 0.03),
      cone(`thigh${t}`, [L(s, 0.096), 0.90, 0], [L(s, 0.115), 0.50, 0.02], 0.086, 0.064, 0.03),
      cone(`shin${t}`, [L(s, 0.115), 0.50, 0.02], [L(s, 0.120), 0.12, -0.015], 0.064, 0.064, 0.03),
      ball(`foot${t}`, [L(s, 0.125), 0.058, 0.055], [0.052, 0.058, 0.142], 0.025)
    );
  }
  S.flesh(prims, [-0.45, -0.02, -0.26], [0.45, 1.64, 0.28], 0.0165, (x, y, z) => {
    const n = 1 + noise3(x * 6, y * 5, z * 6) * 0.35;
    const blood = step01(0.12, 0.45, noise3(x * 5 + 9, y * 5, z * 5)) * step01(0.0, 0.08, z) * step01(0.85, 1.15, y);
    if (y < 0.115) return [0.018 * n, 0.015 * n, 0.013 * n, 0, 0.6, 0.4];
    if (y < 0.955 && Math.abs(x) < 0.24) return [0.020 * n, 0.026 * n, 0.042 * n, 0, 0.95, 1];
    const zip = z > 0.05 && Math.abs(x) < 0.006 ? 3 : 1;
    const c = [0.036 * n * zip, 0.036 * n * zip, 0.040 * n * zip];
    return [...mix3(c, [0.030, 0.0024, 0.0024], blood), 0, mix(1, 0.4, blood), 1];
  }, {
    soft: 0.07,
    detail: (x, y, z) => {
      const f = Math.exp(-(((y - 1.18) / 0.13) ** 2)) * step01(0.2, 0.25, Math.abs(x)) + Math.exp(-(((y - 0.50) / 0.14) ** 2)) + Math.exp(-(((y - 0.16) / 0.07) ** 2)) + Math.exp(-(((y - 1.02) / 0.08) ** 2)) * 0.8 + 0.18;
      return Math.sin(y * 62 + noise3(x * 8, y * 6, z * 8) * 5.5) * 0.0062 * f + noise3(x * 9, y * 7, z * 9) * 0.005;
    },
  });
  // Hood
  S.flesh([
    ball('head', [0, 1.745, 0.000], [0.150, 0.180, 0.165], 0.04),
    cone('head', [0, 1.80, -0.06], [0, 1.72, -0.17], 0.105, 0.050, 0.08),
    cone('neck', [0, 1.62, 0.0], [0, 1.53, 0.0], 0.135, 0.165, 0.08),
    carve([0, 1.715, 0.180], [0.112, 0.146, 0.165], 0.018),
  ], [-0.24, 1.44, -0.26], [0.24, 1.98, 0.22], 0.0150, (x, y, z) => {
    const n = 1 + noise3(x * 7, y * 7, z * 7) * 0.3;
    const inside = step01(0.122, 0.100, Math.hypot(x, (y - 1.715) / 1.30)) * step01(-0.01, 0.04, z);
    const k = 0.036 * n * mix(1, 0.2, inside);
    return [k, k, k * 1.1, 0, 1, 1];
  }, { soft: 0.07, detail: (x, y, z) => Math.sin(y * 40 + noise3(x * 6, y * 5, z * 6) * 6) * 0.0040 + noise3(x * 9, y * 9, z * 9) * 0.005 });
  // Mask
  const socket = (x, y) => Math.exp(-(((Math.abs(x) - 0.036) / 0.024) ** 2) - ((y - 1.742) / 0.026) ** 2);
  const drip = (x, y) => {
    let d = 0;
    for (const [cx, w, end] of [[0.030, 0.0060, 1.612], [0.041, 0.0075, 1.575], [0.051, 0.0050, 1.655]]) {
      const wob = cx + Math.sin(y * 60 + cx * 900) * 0.0018;
      d = Math.max(d, step01(w, w * 0.4, Math.abs(Math.abs(x + (x > 0 ? 0.003 : 0)) - wob)) * step01(end - 0.004, end + 0.006, y) * step01(1.752, 1.735, y));
    }
    return d;
  };
  S.flesh([
    ball('head', [0, 1.725, 0.048], [0.088, 0.120, 0.090], 0.02),
    ball('head', [0, 1.645, 0.070], [0.060, 0.058, 0.064], 0.05),
    ball('head', [0, 1.715, 0.142], [0.010, 0.032, 0.014], 0.03),
    cone('head', [-0.062, 1.782, 0.110], [0.062, 1.782, 0.110], 0.012, 0.012, 0.03),
    carve([-0.036, 1.742, 0.150], [0.022, 0.021, 0.046], 0.010), carve([0.036, 1.742, 0.150], [0.022, 0.021, 0.046], 0.010),
  ], [-0.12, 1.56, -0.05], [0.12, 1.87, 0.20], 0.0085, (x, y, z) => {
    const tar = Math.min(1, socket(x, y) * 1.7 * step01(0.05, 0.09, z) + drip(x, y) * step01(0.04, 0.07, z));
    const wear = step01(0.12, 0.42, noise3(x * 20, y * 20, z * 20));
    const c = mix3([0.030, 0.085, 0.310], [0.060, 0.115, 0.225], wear);
    return [...mix3(c, [0.004, 0.004, 0.005], tar), 0.10 * (1 - tar), mix(0.40, 0.10, tar), 0];
  }, { soft: 0.03, detail: (x, y, z) => (z > 0.05 ? -drip(x, y) * 0.004 : 0) });
  for (const s of [-1, 1]) {
    const t = s < 0 ? 'L' : 'R';
    const glove = [0.022, 0.018, 0.017, 0, 0.55, 0.3];
    S.part(digit([[L(s, 0.303), 0.965, 0.036, 0.034], [L(s, 0.305), 0.90, 0.052, 0.036], [L(s, 0.306), 0.845, 0.064, 0.036], [L(s, 0.306), 0.815, 0.068, 0.022]], 10), `hand${t}`, glove);
    for (let f = 0; f < 4; f++) {
      const z0 = 0.036 + f * 0.0185;
      const curl = s > 0 ? 1 : 0.35;
      S.part(digit([[L(s, 0.310), 0.835, z0, 0.0125], [L(s, 0.316 - curl * 0.002), 0.785, z0 + 0.004, 0.0115], [L(s, 0.300 - curl * 0.016), 0.758 + curl * 0.012, z0 + 0.008, 0.0105], [L(s, 0.284 - curl * 0.012), 0.748 + curl * 0.042, z0 + 0.010, 0.007]], 7), `hand${t}`, glove);
    }
    S.part(digit([[L(s, 0.296), 0.875, 0.090, 0.013], [L(s, 0.284), 0.835, 0.112, 0.012], [L(s, 0.276), 0.800, 0.106, 0.008]], 7), `hand${t}`, glove);
  }
  // Hooked blade gripped in the right fist, pointing forward-down
  const shape = new THREE.Shape();
  shape.moveTo(-0.020, 0);
  shape.lineTo(-0.030, 0.30);
  shape.quadraticCurveTo(-0.032, 0.47, -0.120, 0.535);
  shape.quadraticCurveTo(0.012, 0.53, 0.030, 0.34);
  shape.lineTo(0.024, 0.20);
  shape.lineTo(0.030, 0.17);
  shape.lineTo(0.022, 0);
  const blade = new THREE.ExtrudeGeometry(shape, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.007, bevelSegments: 2, curveSegments: 10 });
  blade.translate(0, 0.075, -0.002);
  const knife = new THREE.Matrix4().compose(new THREE.Vector3(0.290, 0.800, 0.066), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI * 0.60, Math.PI / 2, 0, 'XYZ')), new THREE.Vector3(1, 1, 1));
  S.part(blade.applyMatrix4(knife), 'handR', (x, y, z) => {
    const n = noise3(x * 30, y * 26, z * 26);
    const c = mix3([0.30, 0.31, 0.32], [0.115, 0.040, 0.018], step01(-0.15, 0.45, n + step01(0.45, 0.15, z) * 0.4));
    return [...c, 0, mix(0.22, 0.7, step01(-0.1, 0.4, n)), 0];
  });
  S.part(new THREE.CapsuleGeometry(0.0145, 0.16, 4, 10).applyMatrix4(knife), 'handR', [0.050, 0.030, 0.018, 0, 0.7, 0.4]);
  return S.build();
}

function animEyeless(b, u, t, state, speed) {
  const chase = state === 'CHASE';
  const wind = state === 'WINDUP' || state === 'ATTACK';
  const hurt = state === 'STAGGERED';
  const stride = Math.min(1.3, speed * 0.36);
  const w = t * (chase ? 7.6 : 3.4);
  b.hips.position.y = b.hips.userData.rest.y + Math.sin(w * 2) * 0.022 * stride - 0.015;
  b.hips.rotation.set(0, Math.sin(w) * 0.08 * stride, 0);
  b.spine.rotation.set(hurt ? -0.22 : chase ? 0.24 : 0.10, Math.sin(w) * -0.06 * stride + (wind ? 0.35 : 0), 0);
  b.chest.rotation.set(chase ? 0.14 : 0.10 + Math.sin(t * 1.5) * 0.015, wind ? 0.25 : 0, 0);
  b.neck.rotation.set(chase ? -0.26 : -0.02, wind ? -0.45 : 0, 0);
  b.head.rotation.set(hurt ? -0.30 : 0.05, Math.sin(t * 0.7) * 0.12, 0.26 + Math.sin(t * 0.52) * 0.12);
  for (const s of [-1, 1]) {
    const q = s < 0 ? 'L' : 'R';
    const p = w + (s < 0 ? 0 : Math.PI);
    b[`thigh${q}`].rotation.set(-Math.sin(p) * 0.52 * stride - 0.05, 0, 0);
    b[`shin${q}`].rotation.set(Math.max(0, Math.sin(p + 1.9)) * 0.95 * stride + 0.10, 0, 0);
    b[`foot${q}`].rotation.set(Math.sin(p) * 0.18 * stride - 0.05, 0, 0);
    const swing = Math.sin(p) * 0.34 * stride;
    b[`arm${q}`].rotation.set(swing - 0.05, 0, s * (hurt ? 0.6 : 0.10));
    b[`fore${q}`].rotation.set(-0.28 - Math.max(0, -swing) * 0.6, 0, 0);
    b[`hand${q}`].rotation.set(0, 0, 0);
  }
  if (wind) {
    b.armR.rotation.set(-2.55 + Math.sin(t * 21) * 0.03, 0, 0.35);
    b.foreR.rotation.set(-0.75, 0, 0);
    b.armL.rotation.set(-0.95, 0, -0.35);
    b.foreL.rotation.set(-0.5, 0, 0);
  } else if (chase) {
    b.armR.rotation.x = -0.55 + Math.sin(w) * 0.20;
    b.foreR.rotation.x = -0.85;
  }
  u.uGlow.value = wind ? 3 : chase ? 1.8 : 1;
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
const SPECS = {
  slender: { rig: slenderRig, sculpt: sculptSlender, anim: animSlender, surface: 'cloth', triplanar: 2.6, bound: [1.75, 3.0] },
  rake: { rig: rakeRig, sculpt: sculptRake, anim: animRake, surface: 'skin', triplanar: 2.2, bound: [0.8, 1.7] },
  siren: { rig: sirenRig, sculpt: sculptSiren, anim: animSiren, surface: 'flesh', triplanar: 0.75, bound: [3.8, 5.2] },
  smile: { rig: smileRig, sculpt: sculptSmile, anim: animSmile, surface: 'cloth', triplanar: 2.2, bound: [1.0, 1.7] },
  eyeless: { rig: eyelessRig, sculpt: sculptEyeless, anim: animEyeless, surface: 'cloth', triplanar: 2.8, bound: [1.0, 1.8] },
};
const cache = {};

/**
 * Returns { root, parts, animate(elapsed, stateName, moveSpeed), setReveal, setHitFlash, setWindup, setShadow }.
 */
export function createCreatureModel(type) {
  const key = SPECS[type] ? type : 'rake';
  const spec = SPECS[key];
  if (!cache[key]) {
    const skel = spec.rig();
    cache[key] = { skel, geometry: spec.sculpt(skel) };
  }
  const { skel, geometry } = cache[key];
  const material = creatureMaterial(spec.surface, { triplanar: spec.triplanar });
  const u = material.userData.u;

  const root = new THREE.Group();
  const mesh = new THREE.SkinnedMesh(geometry, material);
  const { bones, by } = skel.instantiate();
  mesh.add(bones[0]);
  mesh.updateMatrixWorld(true);
  mesh.bind(new THREE.Skeleton(bones));
  mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, spec.bound[0], 0), spec.bound[1]);
  mesh.receiveShadow = true;
  mesh.name = `creature-${key}`;
  root.add(mesh);

  const setter = (uniform) => (v) => {
    uniform.value = Math.max(0, Math.min(1, v));
  };
  let shown = 0;
  let last = -1;
  const pose = { speed: 0 };
  return {
    root,
    parts: by,
    animate(elapsed, stateName, moveSpeed, dt = 0.016) {
      // Ease gait amplitude so state changes never pop
      pose.speed = lerp(pose.speed, moveSpeed || 0, 1 - Math.exp(-Math.min(0.2, dt) * 6));
      if (last < 0) pose.speed = moveSpeed || 0;
      last = elapsed;
      spec.anim(by, u, elapsed, stateName, pose.speed);
    },
    setReveal: setter(u.uReveal),
    setHitFlash: setter(u.uHit),
    setWindup: setter(u.uWind2),
    setShadow(on) {
      if (shown !== on) mesh.castShadow = shown = on;
    },
  };
}
