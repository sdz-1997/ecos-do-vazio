import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
import { mulberry32 } from './noise.js';
import { getHeightAt } from './terrain.js';
import { roughBox, tint, tube, cylinderBetween, displace, boxUV, meshSDF, sdf } from '../render/geo.js';
import { candle, chain, rope, skullGeo, hdr } from './batch.js';

const STONE = [0xffffff, 0xd9d6cf, 0xc4c6c4, 0xe8e2d6];

/** Weathered block of masonry whose top edge can be ruined. */
function wall(w, h, d, ruin, seed) {
  const sx = Math.max(3, Math.round(w / 0.45));
  const sy = Math.max(3, Math.round(h / 0.45));
  const g = new THREE.BoxGeometry(w, h, d, sx, sy, 2);
  g.translate(0, h / 2, 0);
  const p = g.attributes.position;
  const rng = mulberry32(seed);
  const o = rng() * 40;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const t = y / h;
    const cut = ruin * (0.5 + 0.5 * Math.sin(x * 1.9 + o) * Math.sin(x * 0.73 + o * 2) + 0.18 * Math.sin(x * 7 + o));
    p.setY(i, y - cut * h * t * t);
  }
  g.computeVertexNormals();
  return displace(g, (x, y, z) => (Math.sin(x * 4.1 + o) * Math.sin(y * 3.7 + o) + Math.sin(z * 9 + x * 6)) * 0.022);
}

/** Tapered standing stone / monolith. */
function monolith(w, h, d, seed, lean = 0) {
  const g = new THREE.BoxGeometry(w, h, d, 6, 14, 5);
  g.translate(0, h / 2, 0);
  const p = g.attributes.position;
  const rng = mulberry32(seed);
  const o = rng() * 60;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) / h;
    const k = 1 - t * 0.34 - Math.pow(t, 7) * 0.4;
    p.setX(i, p.getX(i) * k + lean * t * t);
    p.setZ(i, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return displace(g, (x, y, z) => (Math.sin(x * 2.3 + y * 1.1 + o) * 0.05 + Math.sin(y * 3.4 + z * 2.6 + o) * 0.045 + Math.sin(x * 8 + z * 7 + y * 5) * 0.012) * Math.min(1, w));
}

function pebble(r, seed) {
  const g = new THREE.IcosahedronGeometry(r, 1);
  return displace(g, (x, y, z) => (Math.sin(x * 9 / r * 0.3 + seed) * Math.sin(y * 8 / r * 0.3 + seed * 2) * Math.sin(z * 7 / r * 0.3 + 1)) * r * 0.32);
}

/** Emissive engraved glyph: short bars laid on a surface. */
function glyph(b, x, y, z, s, seed, col, ry = 0) {
  const rng = mulberry32(seed);
  const c = Math.cos(ry);
  const sn = Math.sin(ry);
  const pts = Array.from({ length: 5 }, () => [Math.round(rng() * 2 - 1) * 0.5, Math.round(rng() * 4 - 2) * 0.35]);
  for (let i = 0; i < 4; i++) {
    const [a, d] = [pts[i], pts[i + 1]];
    const l = Math.hypot(d[0] - a[0], d[1] - a[1]);
    if (l < 0.05) continue;
    const g = new THREE.BoxGeometry((l + 0.05) * s, 0.055 * s, 0.03);
    b.add('glow', tint(g, col), x + ((a[0] + d[0]) / 2) * s * c, y + ((a[1] + d[1]) / 2) * s, z - ((a[0] + d[0]) / 2) * s * sn, 0, ry, Math.atan2(d[1] - a[1], d[0] - a[0]));
  }
}

let ribBase = null;
function vertebra() {
  if (!ribBase) {
    ribBase = meshSDF([
      sdf.ellipsoid([0, 0, 0], [0.16, 0.13, 0.15], 0, 0.05),
      sdf.cone([0, 0.06, -0.05], [0, 0.42, -0.18], 0.06, 0.02, 0, 0.07),
      sdf.cone([-0.08, 0.02, 0], [-0.30, 0.08, -0.06], 0.05, 0.02, 0, 0.06),
      sdf.cone([0.08, 0.02, 0], [0.30, 0.08, -0.06], 0.05, 0.02, 0, 0.06),
    ], [-0.36, -0.18, -0.26], [0.36, 0.48, 0.2], 0.045);
  }
  return ribBase.clone();
}

export function twigDoll(b, x, y, z, s, rng) {
  const st = (a, c, r = 0.012) => b.add('wood', tint(cylinderBetween([x + a[0] * s, y + a[1] * s, z], [x + c[0] * s, y + c[1] * s, z + (rng() - 0.5) * 0.03], r, r * 0.7, 5), 0x9a836a));
  st([0, 0.5], [0, -0.05]);
  st([-0.32, 0.27], [0.32, 0.30]);
  st([0, -0.02], [-0.22, -0.5]);
  st([0, -0.02], [0.22, -0.5]);
  st([-0.24, 0.5], [0.0, 0.12]);
  st([0.24, 0.5], [0.0, 0.12]);
  for (let i = 0; i < 3; i++) {
    const g = new THREE.TorusGeometry(0.034 * s * 2, 0.007, 5, 8);
    b.add('cloth', tint(g, 0x8f7c5c), x, y + (0.26 + i * 0.02) * s, z, 0.4 * i, 0, 0);
  }
}

/**
 * Ten bespoke locations. Everything stays clear of the pedestal (r < 1.2) and of
 * the pickup ring at ~3 m; solid pieces register colliders.
 */
export function buildLandmarks(b, colliders) {
  const L = CONFIG.LANDMARKS;
  const lights = [];
  const solid = (x, z, r) => {
    const [wx, wz] = b.world(x, z);
    colliders.push({ type: 'cylinder', x: wx, z: wz, r });
  };
  let lm;
  let rng;
  let baseY;
  const begin = (i, yaw = 0) => {
    lm = L[i];
    rng = mulberry32(900 + i * 77);
    baseY = getHeightAt(lm.x, lm.z);
    b.at(lm.x, baseY, lm.z, yaw);
  };
  /** Ground offset relative to the landmark origin. */
  const gy = (x, z) => {
    const [wx, wz] = b.world(x, z);
    return getHeightAt(wx, wz) - baseY;
  };
  const light = (x, y, z, hex, power) => {
    const [wx, wz] = b.world(x, z);
    lights.push({ x: wx, y: baseY + y, z: wz, color: new THREE.Color(hex), power });
  };
  const rubble = (n, r0, r1, size, bin = 'rock') => {
    for (let i = 0; i < n; i++) {
      const a = rng() * 6.283;
      const r = r0 + rng() * (r1 - r0);
      const s = size * (0.35 + rng() * rng() * 1.3);
      b.add(bin, tint(pebble(s, i + 1), STONE[i % 4]), Math.cos(a) * r, gy(Math.cos(a) * r, Math.sin(a) * r) + s * 0.25, Math.sin(a) * r, rng(), rng() * 6, 0);
    }
  };

  // Shared pedestals: a waist-high broken plinth under every shard
  for (let i = 0; i < L.length; i++) {
    begin(i, i * 0.63);
    b.add('masonry', tint(roughBox(1.35, 0.26, 1.35, 0.07, 5, i + 1), 0xd9d6cf), 0, 0.06, 0);
    b.add('masonry', tint(roughBox(1.02, 0.24, 1.02, 0.06, 5, i + 21), 0xe8e2d6), 0, 0.28, 0, 0, 0.12, 0);
    b.add('rock', tint(monolith(0.62, 0.86, 0.62, i + 40), 0xffffff), 0, 0.34, 0);
    b.add('masonry', tint(roughBox(0.84, 0.14, 0.84, 0.05, 5, i + 61), 0xe8e2d6), 0, 1.13, 0, 0, 0.3, 0);
    for (let k = 0; k < 4; k++) glyph(b, Math.sin((k * Math.PI) / 2) * 0.29, 0.74, Math.cos((k * Math.PI) / 2) * 0.29, 0.20, i * 7 + k, hdr(0.45, 0.85, 1.35), (k * Math.PI) / 2);
    colliders.push({ type: 'cylinder', x: lm.x, z: lm.z, r: 0.78 });
  }

  // 0 — Santuário das Cinzas: burned timber shrine, altar wall, votive candles
  begin(0, 0.5);
  b.add('masonry', tint(wall(4.6, 3.3, 0.55, 0.34, 3), 0xffffff), 0, -0.2, -4.4);
  solid(-1.6, -4.4, 0.7); solid(0, -4.4, 0.7); solid(1.6, -4.4, 0.7);
  for (const [x, z, h] of [[-3.7, -3.4, 4.2], [3.7, -3.4, 3.5], [-3.9, 1.9, 2.3], [3.8, 2.2, 3.9]]) {
    b.add('wood', tint(tube([[x, -0.3, z, 0.20], [x + 0.06, h * 0.5, z, 0.17], [x + 0.14, h, z + 0.05, 0.07]], { sides: 9, vLen: 1.7, cap: true }), 0x28221f));
    solid(x, z, 0.24);
  }
  b.add('wood', tint(cylinderBetween([-3.6, 4.05, -3.4], [3.8, 3.4, -3.4], 0.14, 0.12), 0x231e1b));
  b.add('wood', tint(cylinderBetween([-3.6, 4.0, -3.4], [-3.5, 0.2, 3.6], 0.13, 0.10), 0x28221f));
  b.add('wood', tint(cylinderBetween([3.8, 3.5, -3.4], [3.9, 3.75, 2.2], 0.12, 0.11), 0x231e1b));
  for (let i = 0; i < 22; i++) {
    const x = (rng() - 0.5) * 3.8;
    candle(b, x, i % 3 ? gy(x, -3.75) : 0.0 + 0.02, -3.95 + rng() * 0.5, 0.05 + rng() * 0.20, 0.022 + rng() * 0.012);
  }
  for (let i = 0; i < 5; i++) b.add('bone', skullGeo(), -1.4 + i * 0.7, 0.08, -3.72 + rng() * 0.2, 0, (rng() - 0.5) * 0.8, 0, 1.15);
  for (const x of [-1.9, 1.9]) {
    chain(b, x, 3.7, 2.0, -3.4, 1.2);
    b.add('iron', tint(new THREE.CylinderGeometry(0.20, 0.10, 0.14, 12), 0x8d8580), x, 1.93, -3.4);
    b.add('glow', tint(pebble(0.09, 2), hdr(5, 1.5, 0.25)), x, 2.0, -3.4);
  }
  light(0, 1.1, -3.1, 0xff8a3a, 13);

  // 1 — Árvore dos Enforcados: one colossal dead tree reaching over the plinth
  begin(1, -0.8);
  {
    const trunk = [[0, -0.6, -4.6, 1.15], [0.1, 0.8, -4.5, 0.80], [-0.15, 2.6, -4.3, 0.66], [0.25, 4.6, -4.0, 0.56], [0.0, 6.6, -3.9, 0.44], [0.5, 8.6, -4.1, 0.30], [0.3, 10.8, -4.6, 0.10]];
    b.add('wood', tint(tube(trunk, { sides: 16, uRep: 4, vLen: 2.2, flare: 0.9, seed: 2 }), 0x7d7268));
    solid(0, -4.6, 1.05);
    const limb = (pts) => b.add('wood', tint(tube(pts, { sides: 8, uRep: 2, vLen: 2 }), 0x7d7268));
    const ends = [];
    const defs = [[-4.6, 5.3, -1.6, 4.4], [-2.6, 5.9, 1.9, 5.2], [2.9, 5.5, 1.6, 4.8], [5.0, 5.8, -2.0, 5.0], [-4.0, 7.4, -5.8, 6.6], [4.2, 7.7, -6.4, 7.0]];
    for (const [x, y, z, y0] of defs) {
      limb([[0.05, y0, -4.1, 0.36], [x * 0.35, y0 + 0.9, -4.1 + (z + 4.1) * 0.35, 0.24], [x * 0.7, y + 0.35, -4.1 + (z + 4.1) * 0.72, 0.15], [x, y, z, 0.05]]);
      for (let k = 0; k < 6; k++) {
        const t = 0.4 + rng() * 0.6;
        const p = [x * t, y0 + (y - y0) * t + 0.3, -4.1 + (z + 4.1) * t];
        limb([[...p, 0.06], [p[0] + (rng() - 0.5) * 1.3, p[1] + rng() * 0.8, p[2] + (rng() - 0.5) * 1.3, 0.035], [p[0] + (rng() - 0.5) * 2.6, p[1] + 0.3 + rng() * 1.2, p[2] + (rng() - 0.5) * 2.6, 0.006]]);
      }
      ends.push([x * 0.82, y + 0.2, -4.1 + (z + 4.1) * 0.84], [x * 0.55, y + 0.4, -4.1 + (z + 4.1) * 0.55]);
    }
    ends.slice(0, 9).forEach(([x, y, z], i) => {
      const l = 1.5 + rng() * 1.5;
      rope(b, [x, y, z], [x, y - l, z], 0.016);
      const n = new THREE.TorusGeometry(0.15, 0.017, 6, 16);
      n.scale(0.8, 1.3, 1);
      if (i % 3) b.add('cloth', tint(n, 0x8f7c5c), x, y - l - 0.18, z, 0, rng() * 3, 0);
      else {
        // Shrouded bundle, roped at three points
        const g = new THREE.CylinderGeometry(0.15, 0.10, 1.35, 12, 12);
        const o = rng() * 9;
        displace(g, (a, c, d) => 0.07 * Math.exp(-(((c - 0.32) * 3.2) ** 2)) + Math.sin(c * 21 + a * 9 + o) * 0.012 + Math.sin(d * 30) * 0.008);
        b.add('cloth', tint(g, 0x9c8f78), x, y - l - 0.66, z);
      }
    });
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.283;
      limb([[Math.cos(a) * 0.7, 0.35, -4.6 + Math.sin(a) * 0.7, 0.28], [Math.cos(a) * 1.7, 0.10, -4.6 + Math.sin(a) * 1.6, 0.15], [Math.cos(a + 0.3) * 2.9, -0.15, -4.6 + Math.sin(a + 0.3) * 2.7, 0.04]]);
    }
  }
  light(0.6, 2.6, -1.4, 0x86a8d8, 5);

  // 2 — Poço do Silêncio: roofed stone well over black water
  begin(2, 0.9);
  {
    const wx = 0;
    const wz = -4.1;
    for (let r = 0; r < 4; r++)
      for (let i = 0; i < 13; i++) {
        const a = ((i + (r % 2) * 0.5) / 13) * 6.283;
        b.add('masonry', tint(roughBox(0.68, 0.30, 0.40, 0.07, 3, r * 20 + i), STONE[(i + r) % 4]), wx + Math.cos(a) * 1.32, 0.05 + r * 0.29, wz + Math.sin(a) * 1.32, 0, -a + Math.PI / 2, 0);
      }
    b.add('iron', tint(new THREE.CylinderGeometry(1.15, 1.15, 0.05, 24), 0x050607), wx, 0.35, wz);
    solid(wx, wz, 1.55);
    for (const x of [-1.55, 1.55]) b.add('wood', tint(tube([[wx + x, -0.2, wz, 0.12], [wx + x, 1.5, wz, 0.10], [wx + x * 0.98, 3.0, wz, 0.09]], { sides: 8, vLen: 1.7 }), 0x8a7058));
    b.add('wood', tint(cylinderBetween([wx - 1.7, 2.25, wz], [wx + 1.7, 2.25, wz], 0.085, 0.085, 10), 0x8a7058));
    b.add('wood', tint(cylinderBetween([wx - 1.8, 3.35, wz], [wx + 1.8, 3.35, wz], 0.06, 0.06, 7), 0x8a7058));
    for (const s of [-1, 1])
      for (let i = 0; i < 9; i++) {
        if (rng() < 0.2) continue;
        b.add('planks', tint(boxUV(roughBox(0.36, 0.04, 1.35, 0.012, 2, i), 0.8, true), 0x8a7c6c), wx - 1.55 + i * 0.39, 3.02 + (rng() - 0.5) * 0.04, wz + s * 0.60, s * 0.58, 0, (rng() - 0.5) * 0.06);
      }
    rope(b, [wx, 2.2, wz], [wx, 1.30, wz], 0.02);
    b.add('planks', tint(boxUV(new THREE.CylinderGeometry(0.16, 0.13, 0.28, 12, 1, true), 1.2, true), 0x8a7058), wx, 1.18, wz);
    for (const y of [1.08, 1.28]) b.add('iron', tint(new THREE.TorusGeometry(0.155, 0.012, 5, 16), 0x8d8580), wx, y, wz, Math.PI / 2);
    // Drag marks: worn slabs leading to the rim
    for (let i = 0; i < 5; i++) b.add('rock', tint(roughBox(0.9 + rng() * 0.3, 0.12, 0.6, 0.08, 3, i + 90), STONE[i % 4]), (rng() - 0.5) * 0.3, 0.02, -2.6 + i * -0.02 + i * 0.0 - i * 0.05 + i * 0.35, 0, rng() * 0.4, 0);
  }
  rubble(12, 3.6, 5.6, 0.28);
  light(0, 1.9, -3.2, 0x5f9f9a, 5);

  // 3 — Capela Invertida: a chapel hanging upside down above the plinth
  begin(3, 0.35);
  {
    const y0 = 6.6; // eave line; roof and steeple point at the ground
    const W = 5.2;
    const D = 8.0;
    const H = 4.6;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const z = -D / 2 + 1 + i * 2;
        b.add('masonry', tint(roughBox(0.55, H, 0.95, 0.08, 4, i + 5), STONE[i % 4]), (s * W) / 2, y0 + H / 2, z - 0.55);
        b.add('masonry', tint(roughBox(0.45, 1.2, 1.15, 0.08, 4, i + 15), STONE[i % 4]), (s * W) / 2, y0 + 0.55, z + 0.45);
        b.add('masonry', tint(roughBox(0.45, 1.5, 1.15, 0.08, 4, i + 25), STONE[i % 4]), (s * W) / 2, y0 + H - 0.7, z + 0.45);
        // Lit lancet windows
        b.add('glow', tint(new THREE.BoxGeometry(0.06, 1.75, 0.55), hdr(0.95, 0.20, 0.07)), (s * W) / 2, y0 + 2.1, z + 0.45);
        for (const k of [-0.6, 0, 0.6]) b.add('iron', tint(new THREE.BoxGeometry(0.12, 0.04, 0.6), 0x332d2a), (s * W) / 2, y0 + 2.1 + k, z + 0.45);
        b.add('iron', tint(new THREE.BoxGeometry(0.12, 1.8, 0.04), 0x332d2a), (s * W) / 2, y0 + 2.1, z + 0.45);
      }
      // Roof slab, pitched toward the ground
      const g = new THREE.BoxGeometry(3.75, 0.20, D + 0.7, 10, 1, 18);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 2);
      b.add('shingles', tint(g, 0xffffff), s * 1.35, y0 - 1.05, 0, 0, 0, s * 0.82);
    }
    b.add('masonry', tint(roughBox(W, H, 0.5, 0.1, 8, 71), 0xffffff), 0, y0 + H / 2, -D / 2);
    b.add('masonry', tint(roughBox(1.6, H, 0.5, 0.1, 5, 72), 0xffffff), -1.85, y0 + H / 2, D / 2);
    b.add('masonry', tint(roughBox(1.6, H, 0.5, 0.1, 5, 73), 0xffffff), 1.85, y0 + H / 2, D / 2);
    b.add('masonry', tint(roughBox(2.2, 1.6, 0.5, 0.1, 5, 74), 0xffffff), 0, y0 + 0.7, D / 2);
    b.add('rock', tint(roughBox(W + 0.8, 0.7, D + 0.8, 0.35, 9, 75), 0xffffff), 0, y0 + H + 0.25, 0);
    for (let i = 0; i < 26; i++) b.add('rock', tint(pebble(0.35 + rng() * 0.75, i), 0xffffff), (rng() - 0.5) * W, y0 + H + 0.55 + rng() * 0.6, (rng() - 0.5) * D);
    // Steeple stabbing down
    b.add('masonry', tint(roughBox(1.7, 2.2, 1.7, 0.08, 5, 76), 0xffffff), 0, y0 - 2.1, 0);
    const spire = new THREE.ConeGeometry(1.15, 2.9, 8, 6);
    b.add('shingles', tint(spire, 0xd0d0d0), 0, y0 - 4.6 + 0.0, 0, Math.PI, 0, 0, 0.92);
    // Inverted cross below the tip, roots dangling from the torn foundations
    for (let i = 0; i < 16; i++) {
      const x = (rng() - 0.5) * (W + 0.5);
      const z = (rng() - 0.5) * (D + 0.5);
      if (Math.abs(x) < W / 2 - 0.4 && Math.abs(z) < D / 2 - 0.4) continue;
      const l = 1 + rng() * 2.6;
      b.add('wood', tint(tube([[x, y0 + H + 0.2, z, 0.07], [x * 1.08 + (rng() - 0.5) * 0.5, y0 + H - l * 0.5, z * 1.06, 0.04], [x * 1.12 + (rng() - 0.5) * 0.9, y0 + H - l, z * 1.08, 0.006]], { sides: 5 }), 0x6a5a4c));
    }
    for (let i = 0; i < 4; i++) {
      const a = 0.78 + (i / 4) * 6.283;
      chain(b, Math.cos(a) * 3.1, y0 - 0.4, 0.1, Math.sin(a) * 4.2, 1.7);
      b.add('rock', tint(pebble(0.55, i + 4), 0xffffff), Math.cos(a) * 3.1, 0.15, Math.sin(a) * 4.2);
      solid(Math.cos(a) * 3.1, Math.sin(a) * 4.2, 0.55);
    }
  }
  rubble(22, 2.4, 6.4, 0.42, 'masonry');
  light(0, 5.0, 0, 0xff5a2a, 13);

  // 4 — Monólito da Névoa: leaning slab carved with runes
  begin(4, 0.2);
  b.add('rock', tint(monolith(3.0, 10.5, 1.25, 8, 0.7), 0x7a7f88), 0, -0.6, -4.6, 0.07, 0, -0.04);
  solid(-0.8, -4.6, 0.95); solid(0.8, -4.6, 0.95);
  for (let r = 0; r < 6; r++) for (let c = 0; c < (r > 3 ? 1 : 2); c++) glyph(b, (r > 3 ? 0.35 : -0.42 + c * 0.86) + r * 0.05, 1.7 + r * 1.12, -4.02 + r * 0.155, 0.46, r * 9 + c + 300, hdr(0.35, 0.95, 1.5));
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 1.35 - 0.55;
    const x = Math.cos(a) * 5.5;
    const z = Math.sin(a) * 5.0;
    b.add('rock', tint(monolith(0.7 + rng() * 0.4, 1.4 + rng() * 1.6, 0.5, i + 80, (rng() - 0.5) * 0.4), 0x9aa0a6), x, gy(x, z) - 0.3, z, 0, rng() * 3, (rng() - 0.5) * 0.2);
    solid(x, z, 0.48);
  }
  light(0, 3.2, -3.2, 0x74b8ff, 9);

  // 5 — Clareira dos Sussurros: tripods of branches hung with twig effigies
  begin(5, 0);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283 + 0.25;
    const r = 5.0 + rng() * 0.8;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const g0 = gy(x, z);
    const h = 3.0 + rng() * 1.1;
    for (let k = 0; k < 3; k++) {
      const q = (k / 3) * 6.283 + i;
      b.add('wood', tint(tube([[x + Math.cos(q) * 0.85, g0 - 0.2, z + Math.sin(q) * 0.85, 0.065], [x + Math.cos(q) * 0.36, g0 + h * 0.55, z + Math.sin(q) * 0.36, 0.05], [x - Math.cos(q) * 0.25, g0 + h * 1.12, z - Math.sin(q) * 0.25, 0.015]], { sides: 6, vLen: 1.7 }), 0x9a836a));
    }
    solid(x, z, 0.6);
    rope(b, [x, g0 + h * 0.98, z], [x, g0 + h * 0.64, z], 0.009);
    twigDoll(b, x, g0 + h * 0.48, z, 0.85, rng);
    if (i < 6) {
      const a2 = ((i + 1) / 7) * 6.283 + 0.25;
      const e = [Math.cos(a2) * 5.3, gy(Math.cos(a2) * 5.3, Math.sin(a2) * 5.3) + 2.8, Math.sin(a2) * 5.3];
      const s0 = [x, g0 + h * 0.9, z];
      rope(b, s0, e, 0.010, 0.6);
      for (let k = 1; k < 5; k++) {
        const t = k / 5;
        const px = s0[0] + (e[0] - s0[0]) * t;
        const py = s0[1] + (e[1] - s0[1]) * t - Math.sin(t * Math.PI) * 0.6;
        const pz = s0[2] + (e[2] - s0[2]) * t;
        if (k % 2) b.add('bone', tint(cylinderBetween([px, py, pz], [px + 0.03, py - 0.32, pz], 0.012, 0.015, 5), 0xd8ccb0));
        else twigDoll(b, px, py - 0.30, pz, 0.36, rng);
      }
    }
  }
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * 6.283;
    b.add('rock', tint(pebble(0.13 + rng() * 0.09, i), 0xffffff), Math.cos(a) * 1.9, gy(Math.cos(a) * 1.9, Math.sin(a) * 1.9) + 0.04, Math.sin(a) * 1.9);
  }
  light(0, 2.2, -2.0, 0xa8c4a0, 4);

  // 6 — Torre Partida: hollow round tower split open to the south-east
  begin(6, 0.6);
  {
    const R = 5.3;
    const N = 22;
    for (let i = 0; i < N; i++) {
      const u = i / N;
      const a = u * 6.283;
      if (u > 0.16 && u < 0.34) continue;
      const h = 4.2 + 5.6 * Math.pow(Math.abs(Math.sin(a * 0.5 + 2.35)), 1.6) + Math.sin(i * 2.7) * 0.8;
      const x = Math.cos(a) * R;
      const z = Math.sin(a) * R;
      const g = wall(1.72, h, 0.95, 0.16, i + 7);
      const g0 = gy(x, z);
      b.add('masonry', tint(g, STONE[i % 4]), x, g0 - 0.4, z, 0, -a + Math.PI / 2, 0);
      solid(x, z, 0.85);
      if (i % 5 === 2 && h > 5) b.add('glow', tint(new THREE.BoxGeometry(0.16, 1.0, 1.02), hdr(0.05, 0.08, 0.14)), x, g0 + 3.2, z, 0, -a + Math.PI / 2, 0);
      // Remains of a spiral stair
      if (i > 8 && i < 19) b.add('masonry', tint(roughBox(1.3, 0.24, 1.15, 0.06, 3, i), STONE[(i + 1) % 4]), Math.cos(a) * (R - 1.0), 0.5 + (i - 8) * 0.58, Math.sin(a) * (R - 1.0), 0, -a + Math.PI / 2, 0);
    }
    for (const [x, z, y] of [[-2.0, -4.4, 5.4], [1.2, -4.7, 5.7]]) b.add('wood', tint(cylinderBetween([x, y, z], [x + 1.4, y - 2.2, z + 6.2], 0.15, 0.10), 0x5a4c40));
  }
  rubble(34, 1.9, 7.6, 0.44, 'masonry');
  light(0, 3.6, -2.6, 0x8fb0e0, 6);

  // 7 — Ossário da Lua: rib vault of something vast, walls of skulls
  begin(7, -0.5);
  for (let i = 0; i < 6; i++) {
    const z = -5.2 + i * 1.75;
    const big = 1 - Math.abs(i - 2.5) * 0.10;
    for (const s of [-1, 1]) {
      const pts = [];
      for (let k = 0; k <= 11; k++) {
        const t = k / 11;
        const an = t * Math.PI * 0.60;
        pts.push([s * Math.sin(an) * 3.9 * big + s * 0.12, 5.7 * big - (1 - Math.cos(an)) * 4.45 * big, z + t * 0.7, 0.20 * (1 - t * 0.72) + 0.02]);
      }
      pts.reverse();
      b.add('bone', tint(tube(pts, { sides: 9 }), 0xe6dcc6));
      solid(s * 3.75 * big, z + 0.6, 0.3);
    }
    b.add('bone', vertebra(), 0, 5.75 * big, z, 0, 0, 0, 1.7);
    b.add('bone', vertebra(), 0, 5.75 * big - 0.05, z + 0.85, 0, 0, 0, 1.5);
  }
  for (let i = 0; i < 88; i++) {
    const row = i < 34 ? 0 : i < 61 ? 1 : i < 78 ? 2 : 3;
    const n = [34, 27, 17, 10][row];
    const k = i - [0, 34, 61, 78][row];
    const x = (k / (n - 1) - 0.5) * (6.6 - row * 1.4) + (rng() - 0.5) * 0.08;
    b.add('bone', skullGeo(), x, 0.05 + row * 0.24, -5.0 - (rng() - 0.5) * 0.18, (rng() - 0.5) * 0.4, (rng() - 0.5) * 0.8, (rng() - 0.5) * 0.4, 1.5);
  }
  for (let i = 0; i < 40; i++) {
    const a = rng() * 6.283;
    const r = 1.6 + rng() * 3.4;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const q = rng() * 6.283;
    const l = 0.18 + rng() * 0.16;
    b.add('bone', tint(tube([[x - Math.cos(q) * l, gy(x, z) + 0.05, z - Math.sin(q) * l, 0.045], [x - Math.cos(q) * l * 0.7, gy(x, z) + 0.05, z - Math.sin(q) * l * 0.7, 0.024], [x + Math.cos(q) * l * 0.7, gy(x, z) + 0.05, z + Math.sin(q) * l * 0.7, 0.024], [x + Math.cos(q) * l, gy(x, z) + 0.05, z + Math.sin(q) * l, 0.045]], { sides: 6 }), 0xe6dcc6));
  }
  for (let i = 0; i < 12; i++) candle(b, -2.8 + i * 0.5, 0.02, -4.45 + (rng() - 0.5) * 0.25, 0.07 + rng() * 0.14, 0.026);
  light(0, 1.4, -3.7, 0xffb066, 10);

  // 8 — Altar do Purgatório: braziers, impaling stakes, blood-dark slab
  begin(8, 0.78);
  b.add('rock', tint(roughBox(3.4, 0.42, 1.8, 0.14, 7, 5), 0x8a8078), 0, 0.12, -4.3);
  b.add('rock', tint(roughBox(2.5, 0.95, 1.05, 0.12, 6, 6), 0x7a6e68), 0, 0.75, -4.35);
  b.add('rock', tint(roughBox(3.0, 0.22, 1.35, 0.10, 7, 7), 0x5c3a34), 0, 1.30, -4.35);
  solid(-1, -4.3, 0.9); solid(0, -4.3, 0.9); solid(1, -4.3, 0.9);
  b.add('bone', skullGeo(), 0, 1.44, -4.2, 0, 0, 0, 1.5);
  for (const s of [-1, 1]) {
    for (const [x, z] of [[s * 2.9, -3.7], [s * 4.3, 1.3]]) {
      const g0 = gy(x, z);
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * 6.283;
        b.add('iron', tint(cylinderBetween([x + Math.cos(a) * 0.38, g0, z + Math.sin(a) * 0.38], [x - Math.cos(a) * 0.12, g0 + 1.25, z - Math.sin(a) * 0.12], 0.024, 0.02, 6), 0x9a9088));
      }
      b.add('iron', tint(new THREE.CylinderGeometry(0.40, 0.18, 0.28, 14, 1, true), 0x9a9088), x, g0 + 1.32, z);
      for (let k = 0; k < 9; k++) {
        const h = 0.18 + rng() * 0.42;
        const f = new THREE.ConeGeometry(0.05 + rng() * 0.055, h, 6, 3);
        const w = rng();
        b.add('glow', tint(f, hdr(3.8 + w * 5, 0.95 + w * 1.7, 0.12 + w * 0.2)), x + (rng() - 0.5) * 0.38, g0 + 1.38 + h * 0.5, z + (rng() - 0.5) * 0.38, (rng() - 0.5) * 0.3, 0, (rng() - 0.5) * 0.3);
      }
      solid(x, z, 0.42);
    }
  }
  for (let i = 0; i < 15; i++) {
    const a = Math.PI * (1.08 + (i / 14) * 0.84);
    const x = Math.cos(a) * (6.1 + rng() * 0.7);
    const z = Math.sin(a) * (6.1 + rng() * 0.7);
    const h = 2.4 + rng() * 3.0;
    b.add('iron', tint(tube([[x, gy(x, z) - 0.3, z, 0.075], [x * 0.98, gy(x, z) + h * 0.6, z * 0.98, 0.05], [x * 0.93, gy(x, z) + h, z * 0.93, 0.004]], { sides: 6 }), 0x8d8580));
    if (i % 3 === 1) b.add('bone', skullGeo(), x * 0.945, gy(x, z) + h * 0.86, z * 0.945, 0.2, Math.atan2(-x, -z), 0, 1.4);
    solid(x, z, 0.2);
  }
  light(0, 2.4, -2.6, 0xff6a24, 22);

  // 9 — Fenda do Abismo: basalt fangs around a burning rupture
  begin(9, 0.2);
  for (let i = 0; i < 30; i++) {
    const s = i % 2 ? 1 : -1;
    const t = Math.floor(i / 2) / 14;
    const x = -7 + t * 14;
    const mouth = 0.42 + Math.sin(t * Math.PI) * 0.75;
    const z = -4.2 + Math.sin(t * 5) * 0.55 + s * mouth;
    const h = (1.0 + rng() * 2.2) * (0.5 + Math.sin(t * Math.PI) * 0.9);
    b.add('rock', tint(monolith(0.9 + rng() * 0.6, h + 0.6, 0.7, i + 130, 0), 0x5a5658), x, gy(x, z) - 0.6, z, s * (0.30 + rng() * 0.25), rng() * 0.5, (rng() - 0.5) * 0.45);
    if (i % 3 === 0) solid(x, z, 0.7);
  }
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const x = -6.4 + t * 12.8;
    const g = pebble(0.38 + Math.sin(t * Math.PI) * 0.35, i + 2);
    g.scale(1.25, 0.18, 0.8);
    const k = 0.5 + rng();
    b.add('glow', tint(g, hdr(3.4 * k, 0.50 * k, 0.06)), x, gy(x, -4.2) + 0.03, -4.2 + Math.sin(t * 5) * 0.55);
  }
  for (let i = 0; i < 8; i++) b.add('rock', tint(pebble(0.3 + rng() * 0.5, i + 7), 0x5a5658), (rng() - 0.5) * 9, 2.4 + rng() * 3.2, -4.2 + (rng() - 0.5) * 2.4, rng(), rng(), 0);
  light(0, 1.0, -3.4, 0xff3a12, 24);

  return lights;
}
