import * as THREE from 'three';
import { mulberry32 } from './noise.js';
import { roughBox, boxUV, tint, tube, place, cylinderBetween, merge } from '../render/geo.js';
import { candle, chain, rope, skullGeo, hdr } from './batch.js';

/**
 * The Casebre: a notched-log cabin around the fixed gameplay footprint
 * (walls at x ±3.5, z ±3.0 local; doorway x ±1.2 on the south side).
 */
export function buildCabin(b, cx, cz, colliders, parent) {
  const rng = mulberry32(4107);
  b.at(cx, 0, cz);
  const box = (minX, maxX, minZ, maxZ) => colliders.push({ type: 'box', minX: cx + minX, maxX: cx + maxX, minZ: cz + minZ, maxZ: cz + maxZ });

  const LOG = [0x9c7f63, 0x8a7058, 0xa38a70, 0x7d6652];
  const pick = (a) => a[Math.floor(rng() * a.length)];
  const log = (x0, y, z0, x1, z1, r) => {
    const n = 5;
    const pts = [];
    const j = () => (rng() - 0.5) * 0.022;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      pts.push([x0 + (x1 - x0) * t + j(), y + j(), z0 + (z1 - z0) * t + j(), r * (1.04 - t * 0.08)]);
    }
    b.add('wood', tint(tube(pts, { sides: 10, uRep: 1, vLen: 1.7, cap: true }), pick(LOG)));
  };
  const plank = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, c = 0xffffff, along = 'x', wear = 0.012) =>
    b.add('planks', tint(boxUV(roughBox(w, h, d, wear, 3, Math.floor(rng() * 1e5)), 0.72, along !== 'x'), c), x, y, z, rx, ry, rz);

  // --- Log walls, alternating courses overlap at the corners ----------------
  const R = 0.158;
  const step = 0.292;
  const rows = 11;
  for (let i = 0; i < rows; i++) {
    const y = 0.17 + i * step;
    const e = 0.34 + rng() * 0.10;
    const yS = y + step * 0.5;
    // North wall with a single window over the table
    if (y > 1.30 && y < 2.25) {
      log(-3.5 - e, y, -3, -0.72, -3, R);
      log(0.72, y, -3, 3.5 + e, -3, R);
    } else log(-3.5 - e, y, -3, 3.5 + e, -3, R);
    // South wall with doorway
    if (y < 2.36) {
      log(-3.5 - e, y, 3, -1.22, 3, R);
      log(1.22, y, 3, 3.5 + e, 3, R);
    } else log(-3.5 - e, y, 3, 3.5 + e, 3, R);
    if (i === rows - 1) continue;
    for (const s of [-1, 1]) {
      if (yS > 1.35 && yS < 2.2) {
        log(s * 3.5, yS, -3 - e, s * 3.5, s < 0 ? -1.95 : -0.95, R);
        log(s * 3.5, yS, s < 0 ? -0.55 : 0.35, s * 3.5, 3 + e, R);
      } else log(s * 3.5, yS, -3 - e, s * 3.5, 3 + e, R);
    }
  }
  box(-3.68, 3.68, -3.2, -2.82);
  box(-3.68, -3.32, -3.2, 3.2);
  box(3.32, 3.68, -3.2, 3.2);
  box(-3.68, -1.22, 2.82, 3.2);
  box(1.22, 3.68, 2.82, 3.2);

  // Window frames, mullions, half-broken boards
  const frame = (x, y, z, w, h, ry) => {
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    const put = (ww, hh, dx, dy, rz = 0, d = 0.34, col = 0x6d5644) => plank(ww, hh, d, x + dx * c, y + dy, z - dx * s, 0, ry, rz, col);
    put(w + 0.22, 0.09, 0, h / 2 + 0.03);
    put(w + 0.30, 0.08, 0, -h / 2 - 0.03, 0, 0.42);
    put(0.09, h + 0.1, -w / 2 - 0.04, 0);
    put(0.09, h + 0.1, w / 2 + 0.04, 0);
    put(0.035, h, 0, 0, 0, 0.05);
    put(w, 0.035, 0, 0.02, 0, 0.05);
  };
  frame(0, 1.78, -3, 1.36, 0.92, 0);
  frame(-3.5, 1.78, -1.25, 1.36, 0.86, Math.PI / 2);
  frame(3.5, 1.78, -0.30, 1.26, 0.86, Math.PI / 2);
  for (const [s, z] of [[-1, -1.25], [1, -0.3]]) {
    plank(0.05, 0.17, 1.75, s * 3.70, 1.62, z, 0.16, 0, 0, 0xb8a894, 'z');
    plank(0.05, 0.15, 1.70, s * 3.72, 1.96, z, -0.11, 0, 0, 0xa09080, 'z');
  }

  // --- Floor boards and porch ------------------------------------------------
  for (let i = 0; i < 17; i++) {
    const x = -3.28 + i * 0.41;
    plank(0.40, 0.09, 6.0, x, 0.018 + rng() * 0.006, 0.0, 0, 0, (rng() - 0.5) * 0.008, pick([0x9d8468, 0x8d765d, 0xb09678]), 'z', 0.008);
  }
  for (let i = 0; i < 9; i++) {
    plank(7.3 + rng() * 0.12, 0.09, 0.255, (rng() - 0.5) * 0.08, 0.015 + rng() * 0.008, 3.24 + i * 0.262, 0, (rng() - 0.5) * 0.008, 0, pick([0xa09586, 0x8b8275, 0xb3a898]), 'x', 0.012);
  }
  plank(2.8, 0.12, 0.42, 0, -0.06, 5.74, 0, 0.02, 0, 0x9a8f80);
  // Threadbare rug
  const rug = new THREE.PlaneGeometry(2.7, 1.8, 22, 14);
  const rp = rug.attributes.position;
  for (let i = 0; i < rp.count; i++) rp.setZ(i, 0.075 + Math.abs(Math.sin(rp.getX(i) * 3 + rp.getY(i) * 4)) * 0.012);
  rug.rotateX(-Math.PI / 2);
  rug.computeVertexNormals();
  const rc = new Float32Array(rp.count * 3);
  for (let i = 0; i < rp.count; i++) {
    const x = Math.abs(rp.getX(i)) / 1.35;
    const z = Math.abs(rp.getZ(i)) / 0.9;
    const e = Math.max(x, z);
    const k = e > 0.84 ? [0.30, 0.22, 0.13] : e > 0.72 ? [0.05, 0.035, 0.03] : [0.24, 0.035, 0.028];
    rc.set(k, i * 3);
  }
  rug.setAttribute('color', new THREE.BufferAttribute(rc, 3));
  b.add('cloth', rug, 0.1, 0, 0.62, 0, 0.06, 0);

  // --- Roof ------------------------------------------------------------------
  const pitch = 0.62;
  const ridgeY = 5.42;
  const slope = 5.05;
  for (const s of [-1, 1]) {
    const g = new THREE.PlaneGeometry(9.6, slope, 24, 12);
    const p = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / 9.6;
      const v = 0.5 - p.getY(i) / slope;
      p.setZ(i, -Math.sin((u + 0.5) * Math.PI) * 0.09 * (0.4 + v) + Math.sin(u * 23 + v * 9) * 0.014 + ((v * 12) % 1) * 0.0);
      uv.setXY(i, u * 4.2, (1 - v) * 2.3);
    }
    const under = g.clone();
    const idx = under.index.array;
    for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
    under.computeVertexNormals();
    g.computeVertexNormals();
    // Plane local x -> world z (depth), local y -> up the slope
    const orient = (q, lift) => {
      q.rotateZ(0);
      q.translate(0, -slope / 2, lift);
      q.rotateX(-(Math.PI / 2 - pitch));
      q.rotateY((s * Math.PI) / 2);
      return q;
    };
    b.add('shingles', tint(orient(g, 0.06), 0xffffff), s * 0.0, ridgeY, 1.05);
    b.add('planks', tint(orient(under, -0.04), 0x8a7a68), 0, ridgeY, 1.05);
    // Eave and barge boards
    const ex = s * Math.cos(pitch) * slope;
    const ey = ridgeY - Math.sin(pitch) * slope;
    plank(0.07, 0.17, 9.6, ex, ey, 1.05, 0, 0, 0, 0x6a5a4c, 'z');
    for (const z of [-3.78, 5.88]) plank(slope, 0.20, 0.06, (s * Math.cos(pitch) * slope) / 2, ridgeY - (Math.sin(pitch) * slope) / 2 - 0.02, z, 0, 0, -s * pitch, 0x6a5a4c);
    for (let i = 0; i < 8; i++) {
      const z = -3.3 + i * 1.24;
      cylinderRafter(b, [0, ridgeY - 0.14, z], [ex * 0.99, ey - 0.10, z], 0.055, pick(LOG));
    }
  }
  log(0, ridgeY - 0.08, -3.9, 0, 6.0, 0.11);
  for (const s of [-1, 1]) log(s * 3.5, 3.40, -3.9, s * 3.5, 5.7, 0.13);
  // Gable cladding, vertical boards with gaps
  for (const z of [-3.02, 3.02]) {
    for (let i = 0; i < 25; i++) {
      const x = -3.66 + i * 0.305;
      const h = Math.max(0.1, ridgeY - 0.10 - Math.abs(x) * Math.tan(pitch) - 3.20);
      if (h < 0.16) continue;
      plank(0.285, h, 0.05, x, 3.20 + h / 2, z, 0, 0, (rng() - 0.5) * 0.012, pick([0x9a8c7c, 0x857868, 0xab9d8c]), 'z', 0.008);
    }
  }
  // Interior tie beams
  for (const z of [-1.4, 1.2]) log(-3.5, 3.08, z, 3.5, z, 0.12);

  // --- Porch structure ---------------------------------------------------------
  for (const x of [-3.2, 3.2]) {
    b.add('wood', tint(tube([[x, -0.2, 5.15, 0.14], [x + 0.03, 1.2, 5.15, 0.115], [x, 2.85, 5.15, 0.11]], { sides: 9, vLen: 1.7 }), pick(LOG)));
    b.add('wood', tint(cylinderBetween([x, 2.25, 5.15], [x - Math.sign(x) * 0.6, 2.82, 5.15], 0.06, 0.055, 7), pick(LOG)));
    colliders.push({ type: 'cylinder', x: cx + x, z: cz + 5.15, r: 0.17 });
    // Railing from post to wall and toward the steps
    log(x, 0.92, 3.1, x, 5.15, 0.055);
    log(x, 0.50, 3.1, x, 5.15, 0.045);
    log(x, 0.92, 5.15, x - Math.sign(x) * 1.55, 5.15, 0.055);
    b.add('wood', tint(cylinderBetween([x - Math.sign(x) * 1.55, 0, 5.15], [x - Math.sign(x) * 1.55, 1.02, 5.15], 0.06, 0.055, 7), pick(LOG)));
    box(Math.min(x, x - Math.sign(x) * 1.6) - 0.06, Math.max(x, x - Math.sign(x) * 1.6) + 0.06, 5.08, 5.22);
    box(x - 0.08, x + 0.08, 3.1, 5.2);
  }
  log(-3.7, 2.94, 5.15, 3.7, 5.15, 0.12);

  // --- Door ----------------------------------------------------------------------
  for (const x of [-1.24, 1.24]) plank(0.13, 2.42, 0.40, x, 1.21, 3.0, 0, 0, 0, 0x6d5644, 'z');
  plank(2.66, 0.15, 0.42, 0, 2.46, 3.0, 0, 0, 0.012, 0x6d5644);
  const da = 1.98;
  const dx = -1.18;
  const dz = 3.18;
  const doorAt = (g, u, y, w = 0) => place(place(g, u, y, w), dx, 0, dz, 0, -da, 0.02);
  for (let i = 0; i < 5; i++) {
    b.add('planks', tint(boxUV(doorAt(roughBox(0.215, 2.22, 0.05, 0.012, 2, i + 60), 0.12 + i * 0.222, 1.16 + (i === 3 ? -0.03 : 0)), 0.72, true), pick([0x8f7a66, 0x7d6b5a])));
  }
  for (const y of [0.42, 1.85]) b.add('iron', tint(doorAt(new THREE.BoxGeometry(1.0, 0.07, 0.066), 0.55, y), 0x8d8580));
  b.add('iron', tint(doorAt(new THREE.TorusGeometry(0.06, 0.011, 6, 14), 0.98, 1.12, 0.05), 0xaaa29a));

  // --- Hearth and chimney (west wall) -----------------------------------------------
  const hz = 1.25;
  const stone = (w, h, d, x, y, z, ry = 0) => b.add('masonry', tint(roughBox(w, h, d, 0.06, 5, Math.floor(rng() * 1e5)), 0xffffff), x, y, z, 0, ry, 0);
  stone(0.98, 6.1, 1.5, -4.08, 3.0, hz);
  stone(1.14, 0.24, 1.66, -4.08, 6.1, hz);
  stone(0.44, 1.3, 0.34, -3.14, 0.65, hz - 0.70);
  stone(0.44, 1.3, 0.34, -3.14, 0.65, hz + 0.70);
  stone(0.52, 0.30, 1.82, -3.12, 1.40, hz);
  stone(0.40, 1.5, 1.10, -3.18, 2.30, hz);
  stone(0.95, 0.10, 1.6, -3.0, 0.08, hz);
  b.add('iron', tint(new THREE.BoxGeometry(0.03, 1.2, 1.1), 0x121110), -3.33, 0.7, hz);
  plank(0.44, 0.09, 1.95, -3.06, 1.60, hz, 0, 0, 0, 0x7a6350, 'z');
  for (let i = 0; i < 4; i++) {
    b.add('wood', tint(cylinderBetween([-3.12 + i * 0.03, 0.18 + (i % 2) * 0.07, hz - 0.32 + i * 0.05], [-2.98, 0.20 + (i % 2) * 0.08, hz + 0.30 - i * 0.05], 0.05, 0.045, 7), 0x2a211c));
  }
  for (let i = 0; i < 26; i++) {
    const g = new THREE.IcosahedronGeometry(0.018 + rng() * 0.03, 0);
    const k = rng();
    b.add('glow', tint(g, hdr(2.6 * k + 0.10, 0.50 * k + 0.02, 0.05 * k)), -3.08 + (rng() - 0.5) * 0.26, 0.15 + rng() * 0.07, hz + (rng() - 0.5) * 0.7);
  }
  box(-3.42, -2.72, hz - 0.95, hz + 0.95);
  box(-4.7, -3.5, hz - 0.85, hz + 0.85);
  for (const [z, h] of [[-0.65, 0.12], [-0.52, 0.07], [0.5, 0.16], [0.63, 0.09]]) candle(b, -3.0, 1.645, hz + z, h);
  b.add('bone', skullGeo(), -3.02, 1.70, hz - 0.02, -0.1, Math.PI / 2 + 0.3, 0, 1.15);

  // --- Table ---------------------------------------------------------------------------
  const tz = -1.45;
  for (let i = 0; i < 4; i++) plank(2.92, 0.055, 0.262, (rng() - 0.5) * 0.04, 0.845, tz - 0.40 + i * 0.268, 0, 0, 0, pick([0x8d7257, 0x7b634b, 0x9b8064]), 'x', 0.010);
  for (const x of [-1.26, 1.26]) {
    for (const z of [-0.42, 0.42]) plank(0.10, 0.82, 0.10, x, 0.42, tz + z, 0, 0, 0, 0x6b5442, 'z');
    plank(0.05, 0.10, 0.84, x, 0.72, tz, 0, 0, 0, 0x6b5442, 'z');
  }
  box(-1.46, 1.46, tz - 0.56, tz + 0.56);
  // Oil lamp
  b.add('iron', tint(new THREE.CylinderGeometry(0.075, 0.095, 0.07, 14), 0xb08a5a), 1.18, 0.905, tz - 0.25);
  b.add('iron', tint(new THREE.CylinderGeometry(0.028, 0.055, 0.05, 12), 0xb08a5a), 1.18, 0.965, tz - 0.25);
  const lampFlame = new THREE.SphereGeometry(0.02, 8, 8);
  lampFlame.scale(1, 2.2, 1);
  b.add('glow', tint(lampFlame, hdr(11, 4.6, 1.2)), 1.18, 1.03, tz - 0.25);
  candle(b, -1.28, 0.872, tz - 0.32, 0.17, 0.028);
  candle(b, -1.18, 0.872, tz - 0.38, 0.08, 0.026);
  candle(b, -1.33, 0.872, tz - 0.20, 0.05, 0.030);
  // Books, a bowl, spent matches
  const books = [[0x5a1f18, 0.20], [0x22343a, 0.18], [0x4b3a1c, 0.21]];
  books.forEach(([c, w], i) => b.add('cloth', tint(roughBox(w, 0.035, 0.14, 0.004, 1, i + 9), c), -0.42 + i * 0.01, 0.89 + i * 0.037, tz - 0.36, 0, 0.3 - i * 0.28, 0));

  // --- Bed (north-west) -------------------------------------------------------------------
  plank(0.98, 0.10, 1.96, -2.72, 0.34, -1.88, 0, 0, 0, 0x6f5946, 'z');
  plank(0.98, 0.72, 0.07, -2.72, 0.52, -2.82, 0, 0, 0, 0x6f5946);
  for (const x of [-3.15, -2.29]) for (const z of [-2.8, -0.96]) plank(0.08, 0.5, 0.08, x, 0.27, z, 0, 0, 0, 0x5f4a39, 'z');
  const quilt = new THREE.PlaneGeometry(0.98, 1.86, 18, 30);
  const qp = quilt.attributes.position;
  for (let i = 0; i < qp.count; i++) {
    const x = qp.getX(i);
    const y = qp.getY(i);
    const lump = Math.exp(-((x * 2.4) ** 2) - ((y + 0.1) * 1.3) ** 2) * 0.17;
    qp.setZ(i, 0.12 + lump + Math.sin(x * 9 + y * 5) * 0.013 + Math.sin(y * 13 - x * 4) * 0.011 - (Math.abs(x) > 0.46 ? 0.17 : 0));
  }
  quilt.rotateX(-Math.PI / 2);
  quilt.computeVertexNormals();
  b.add('cloth', tint(quilt, 0x5c5548), -2.72, 0.36, -1.88);
  const pillow = new THREE.SphereGeometry(0.2, 14, 10);
  pillow.scale(1.5, 0.42, 0.85);
  b.add('cloth', tint(pillow, 0x8b8272), -2.74, 0.52, -2.56, 0.12, 0.08, 0);
  box(-3.32, -2.18, -2.9, -0.88);

  // --- Workbench with whetstone and battery (east) ---------------------------------------------
  const wx = 2.65;
  const wz = 0.6;
  for (let i = 0; i < 3; i++) plank(0.355, 0.055, 1.80, wx - 0.355 + i * 0.36, 0.815, wz, 0, 0, 0, pick([0x8d7257, 0x9b8064]), 'z', 0.010);
  for (const x of [-0.44, 0.44]) for (const z of [-0.8, 0.8]) plank(0.09, 0.80, 0.09, wx + x, 0.40, wz + z, 0, 0, 0, 0x6b5442, 'z');
  plank(0.86, 0.04, 1.6, wx, 0.26, wz, 0, 0, 0, 0x7b634b, 'z');
  box(wx - 0.56, wx + 0.56, wz - 0.92, wz + 0.92);
  crate(b, wx + 0.08, 0.28, wz - 0.42, 0.42, 0.2, rng);
  for (let i = 0; i < 5; i++) bottle(b, wx - 0.1 + rng() * 0.4, 0.28, wz + 0.15 + i * 0.13, 0.17 + rng() * 0.12, rng);
  // Tool wall
  plank(0.05, 0.10, 1.5, 3.30, 2.38, 1.9, 0, 0, 0, 0x6b5442, 'z');
  for (let i = 0; i < 4; i++) {
    const z = 1.35 + i * 0.36;
    b.add('iron', tint(new THREE.TorusGeometry(0.02, 0.005, 5, 8, 4.2), 0xb0a89f), 3.25, 2.32, z);
    if (i % 2) chain(b, 3.22, 2.28, 1.45 + i * 0.1, z, 0.8);
    else {
      b.add('wood', tint(cylinderBetween([3.24, 2.28, z], [3.24, 1.72, z], 0.014, 0.016, 6), 0x7a5f48));
      b.add('iron', tint(new THREE.BoxGeometry(0.02, 0.16, 0.10), 0xbab2aa), 3.24, 1.68, z + 0.03, 0.1, 0, 0);
    }
  }
  // Shelf with jars on the north wall
  for (const [x, y] of [[2.35, 1.55], [2.35, 2.05]]) {
    plank(1.5, 0.045, 0.26, x, y, -2.70, 0, 0, 0, 0x7b634b);
    for (let i = 0; i < 7; i++) bottle(b, x - 0.62 + i * 0.2 + rng() * 0.05, y + 0.02, -2.70 + (rng() - 0.5) * 0.06, 0.12 + rng() * 0.16, rng);
  }
  // Stool knocked over by the table
  b.add('planks', tint(boxUV(new THREE.CylinderGeometry(0.19, 0.18, 0.05, 14), 1.4), 0x8d7257), 1.95, 0.25, -0.55, 1.35, 0.4, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * 6.283;
    b.add('wood', tint(cylinderBetween([1.95 + Math.cos(a) * 0.11, 0.25 + Math.sin(a) * 0.11, -0.55], [2.02 + Math.cos(a) * 0.19, 0.27 + Math.sin(a) * 0.17, -0.12], 0.018, 0.014, 6), 0x7a5f48));
  }

  // --- Porch dressing ------------------------------------------------------------------------------
  // Hanging lantern: bracket, chain, cage, glowing glass
  const lx = 1.95;
  const lz = 3.98;
  chain(b, lx, 2.86, 2.52, lz, 0.9);
  b.add('iron', tint(new THREE.CylinderGeometry(0.02, 0.12, 0.09, 8), 0x8d8580), lx, 2.44, lz);
  b.add('iron', tint(new THREE.CylinderGeometry(0.105, 0.115, 0.03, 8), 0x8d8580), lx, 2.12, lz);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    b.add('iron', tint(new THREE.CylinderGeometry(0.007, 0.007, 0.28, 5), 0x8d8580), lx + Math.cos(a) * 0.092, 2.27, lz + Math.sin(a) * 0.092);
  }
  const core = new THREE.SphereGeometry(0.038, 10, 10);
  core.scale(1, 1.9, 1);
  b.add('glow', tint(core, hdr(16, 6.0, 1.3)), lx, 2.25, lz);
  // Firewood stack
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 8 - r; i++) {
      const x = -3.0 + i * 0.185 + r * 0.09;
      if (x > -1.65) continue;
      b.add('wood', tint(cylinderBetween([x, 0.15 + r * 0.155, 3.28], [x + (rng() - 0.5) * 0.03, 0.15 + r * 0.155, 3.70 + rng() * 0.12], 0.078 + rng() * 0.012, 0.075, 8), pick(LOG)));
    }
  box(-3.2, -1.6, 3.2, 3.85);
  barrel(b, 2.85, 0.06, 4.55, rng);
  colliders.push({ type: 'cylinder', x: cx + 2.85, z: cz + 4.55, r: 0.36 });
  // Stag skull and charms above the door
  b.add('bone', skullGeo(), 0, 2.74, 3.24, 0.25, 0, 0, 1.7);
  for (const s of [-1, 1]) {
    const antler = (pts) => b.add('bone', tint(tube(pts.map(([x, y, z, r]) => [s * x, y, z, r]), { sides: 6 }), 0xc8b89a));
    antler([[0.07, 2.98, 3.20, 0.022], [0.24, 3.10, 3.24, 0.020], [0.42, 3.32, 3.30, 0.014], [0.46, 3.58, 3.30, 0.005]]);
    antler([[0.24, 3.10, 3.24, 0.016], [0.22, 3.30, 3.34, 0.004]]);
    antler([[0.36, 3.24, 3.28, 0.014], [0.58, 3.34, 3.36, 0.004]]);
  }
  for (const [x, l] of [[-0.85, 0.5], [-0.62, 0.36], [0.78, 0.55]]) {
    rope(b, [x, 2.86, 5.15], [x, 2.86 - l, 5.15], 0.006);
    for (let i = 0; i < 3; i++) b.add('bone', tint(cylinderBetween([x - 0.05, 2.86 - l - i * 0.05, 5.15], [x + 0.05, 2.88 - l - i * 0.05, 5.16], 0.008, 0.006, 5), 0xd8ccb0));
  }
  // Chopping stump with a leaning axe beside the path
  b.add('wood', tint(tube([[3.9, -0.15, 7.0, 0.42], [3.9, 0.12, 7.0, 0.33], [3.9, 0.46, 7.0, 0.31]], { sides: 13, uRep: 2, vLen: 1.7, flare: 0.3, cap: true }), 0x8a7058));
  b.add('wood', tint(cylinderBetween([3.98, 0.48, 7.02], [4.42, 1.08, 7.18], 0.017, 0.021, 6), 0x9a7a5a));
  b.add('iron', tint(roughBox(0.05, 0.19, 0.11, 0.01, 1, 3), 0xc0b8b0), 3.95, 0.50, 7.0, 0, 0.3, 0.6);
  colliders.push({ type: 'cylinder', x: cx + 3.9, z: cz + 7.0, r: 0.45 });
  // Collapsed fence leading in from the south
  for (let i = 0; i < 9; i++) {
    for (const s of [-1, 1]) {
      const x = s * (3.4 + Math.sin(i * 0.9 + s) * 0.35);
      const z = 9.0 + i * 1.75;
      const h = 0.95 + rng() * 0.3;
      const lean = (rng() - 0.5) * 0.45;
      if (rng() < 0.18) continue;
      b.add('wood', tint(tube([[x, -0.2, z, 0.062], [x + lean * 0.4, h * 0.5, z, 0.055], [x + lean, h, z + (rng() - 0.5) * 0.15, 0.045]], { sides: 7, vLen: 1.7, cap: true }), pick(LOG)));
      if (i < 8 && rng() < 0.7) {
        const drop = rng() < 0.3 ? -0.55 : 0;
        b.add('wood', tint(cylinderBetween([x, 0.72, z], [s * (3.4 + Math.sin((i + 1) * 0.9 + s) * 0.35), 0.74 + drop, z + 1.8], 0.036, 0.030, 6), pick(LOG)));
      }
    }
  }

  parent.add(wallScrawl(cx, cz));

  return {
    tableZ: tz,
    benchX: wx,
    benchZ: wz,
    lantern: new THREE.Vector3(cx + lx, 2.2, cz + lz + 0.12),
    lamp: new THREE.Vector3(cx + 0.75, 1.72, cz + tz + 0.35),
    hearth: new THREE.Vector3(cx - 2.65, 0.55, cz + hz),
  };
}

function cylinderRafter(b, a, c, r, col) {
  b.add('wood', tint(cylinderBetween(a, c, r, r * 0.92, 6), col));
}

function bottle(b, x, y, z, h, rng) {
  const r = 0.028 + rng() * 0.022;
  const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(r, 0), new THREE.Vector2(r, h * 0.6), new THREE.Vector2(r * 0.35, h * 0.78), new THREE.Vector2(r * 0.35, h), new THREE.Vector2(0, h)];
  const c = [0x3c4a36, 0x4a3420, 0x2e3a42, 0x57503f][Math.floor(rng() * 4)];
  b.add('iron', tint(new THREE.LatheGeometry(pts, 9), c), x, y, z);
}

function crate(b, x, y, z, w, h, rng) {
  const put = (ww, hh, dd, px, py, pz, along) => b.add('planks', tint(boxUV(roughBox(ww, hh, dd, 0.008, 2, Math.floor(rng() * 1e5)), 0.9, along), 0xa08a70), x + px, y + py, z + pz);
  for (const s of [-1, 1]) {
    put(w, h * 0.46, 0.02, 0, h * 0.25, (s * w) / 2, false);
    put(w, h * 0.46, 0.02, 0, h * 0.77, (s * w) / 2, false);
    put(0.02, h * 0.46, w, (s * w) / 2, h * 0.25, 0, true);
    put(0.02, h * 0.46, w, (s * w) / 2, h * 0.77, 0, true);
  }
}

export function barrel(b, x, y, z, rng, h = 0.86) {
  const pts = [];
  for (let i = 0; i <= 8; i++) pts.push(new THREE.Vector2(0.27 + Math.sin((i / 8) * Math.PI) * 0.065, (i / 8) * h));
  const g = new THREE.LatheGeometry(pts, 16);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i) * 0.8, uv.getX(i) * 1.6);
  b.add('planks', tint(g, 0x9a8468), x, y, z);
  b.add('planks', tint(boxUV(new THREE.CylinderGeometry(0.265, 0.265, 0.02, 16), 1), 0x6a5846), x, y + h - 0.04, z);
  for (const t of [0.12, 0.34, 0.68, 0.9]) {
    const r = 0.275 + Math.sin(t * Math.PI) * 0.065;
    b.add('iron', tint(new THREE.CylinderGeometry(r, r, 0.045, 16, 1, true), 0x8d8580), x, y + h * t, z);
  }
}

/** Charcoal scrawl left on the walls by whoever was here before. */
function wallScrawl(cx, cz) {
  const S = 1024;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S / 2;
  const g = c.getContext('2d');
  const rng = mulberry32(66);
  const scratch = (pts, w = 5, col = 'rgba(14,11,9,0.85)') => {
    for (let k = 0; k < 4; k++) {
      g.strokeStyle = col;
      g.globalAlpha = 0.35 + rng() * 0.3;
      g.lineWidth = w * (0.4 + rng() * 0.7);
      g.beginPath();
      pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + (rng() - 0.5) * 4, y + (rng() - 0.5) * 4));
      g.stroke();
    }
    g.globalAlpha = 1;
  };
  // Tally marks
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 5; i++) {
      const x = 30 + i * 74;
      const y = 40 + r * 74;
      for (let k = 0; k < 4; k++) scratch([[x + k * 12, y], [x + k * 12 + 3, y + 46]], 4);
      scratch([[x - 7, y + 38], [x + 46, y + 8]], 4);
    }
  // The tall figure among trees, no face
  const fx = 560;
  scratch([[fx, 130], [fx, 330]], 20);
  scratch([[fx, 330], [fx - 20, 480]], 9);
  scratch([[fx, 330], [fx + 20, 480]], 9);
  scratch([[fx - 6, 165], [fx - 52, 270], [fx - 46, 400]], 7);
  scratch([[fx + 6, 165], [fx + 52, 270], [fx + 46, 400]], 7);
  g.fillStyle = 'rgba(190,180,160,0.5)';
  g.beginPath();
  g.ellipse(fx, 100, 20, 29, 0, 0, 7);
  g.fill();
  for (const x of [430, 470, 655, 700]) scratch([[x, 60 + rng() * 40], [x + 4, 490]], 11);
  // Closing eye spiral
  const sp = [];
  for (let i = 0; i < 150; i++) sp.push([870 + Math.cos(i * 0.21) * i * 0.62, 180 + Math.sin(i * 0.21) * i * 0.62]);
  scratch(sp, 5, 'rgba(72,10,8,0.9)');
  g.fillStyle = 'rgba(60,8,6,0.85)';
  g.font = 'italic 700 50px Georgia, serif';
  g.save();
  g.translate(760, 372);
  g.rotate(-0.05);
  g.fillText('ELE OUVE', 0, 0);
  g.fillText('OS PASSOS', -14, 62);
  g.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  // Inside face of the east half of the south wall and the west wall
  const a = new THREE.PlaneGeometry(2.0, 1.0);
  place(a, cx + 2.35, 1.72, cz + 2.815, 0, Math.PI, 0);
  const d = new THREE.PlaneGeometry(2.0, 1.0);
  place(d, cx - 2.35, 1.72, cz + 2.815, 0, Math.PI, 0);
  const m = new THREE.Mesh(merge([a, d]), mat);
  m.receiveShadow = true;
  return m;
}
