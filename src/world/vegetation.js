import * as THREE from 'three';
import { mulberry32 } from './noise.js';
import { merge, tube } from '../render/geo.js';
import { getPieces } from '../render/assets.js';
import { getSurfaces, surfaceMaterial } from '../render/surfaces.js';
import { atmo, WIND_GLSL } from '../render/atmosphere.js';

// ---------------------------------------------------------------------------
// Fern frond (canvas): the one plant without a scan
// ---------------------------------------------------------------------------
function drawFern(ctx, x0, y0, w, h, rng) {
  const cx = x0 + w / 2;
  const n = 34;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const y = y0 + h - 4 - t * (h - 14);
    const reach = w * 0.47 * Math.sin(Math.min(1, t * 1.9 + 0.22) * Math.PI * 0.5) * Math.pow(1 - t, 0.62);
    for (const s of [-1, 1]) {
      const g = 78 + rng() * 34 + t * 24;
      ctx.fillStyle = `rgb(${g * 0.66 | 0},${g | 0},${g * 0.34 | 0})`;
      const m = 11;
      for (let k = 0; k < m; k++) {
        const u = k / m;
        const px = cx + s * reach * u;
        const py = y - reach * u * 0.30 + u * u * 5;
        const l = 7.5 * (1 - u * 0.75);
        ctx.beginPath();
        ctx.ellipse(px, py - l * 0.4, 2.8 * (1 - u * 0.4), l, s * 0.35, 0, Math.PI * 2);
        ctx.ellipse(px, py + l * 0.4, 2.6 * (1 - u * 0.4), l * 0.8, -s * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.strokeStyle = '#46502a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, y0 + h);
  ctx.lineTo(cx, y0 + 12);
  ctx.stroke();
}


function fernTexture(renderer) {
  const w = 512;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.lineCap = 'round';
  drawFern(ctx, 26, 0, 460, h, mulberry32(90210));
  // Bleed colour into transparent texels so mipmaps do not halo
  const a = ctx.getImageData(0, 0, w, h).data;
  for (let i = 0; i < a.length; i += 4) {
    if (a[i + 3] < 8) {
      a[i] = 58;
      a[i + 1] = 84;
      a[i + 2] = 30;
    }
  }
  const tex = new THREE.DataTexture(a, w, h);
  tex.flipY = true;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Geometry builders
// ---------------------------------------------------------------------------
/**
 * A bough card: roofed strip that rises off the trunk then droops under its own
 * weight. Normals lean outward from the crown so clusters shade as one volume.
 */
function boughCard(out, ox, oy, oz, yaw, pitch, len, width, droop, cell, segs, shade, roof) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const [u0, u1] = cell;
  const rows = [];
  let r = 0;
  let y = 0;
  let a = pitch;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const hw = width * 0.5 * (0.55 + 0.45 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5));
    rows.push([r, y, hw, t]);
    a -= droop / segs;
    r += Math.cos(a) * (len / segs);
    y += Math.sin(a) * (len / segs);
  }
  const P = (row, side) => {
    const [rr, yy, hw] = row;
    const lx = side * hw;
    const drop = Math.abs(side) * hw * roof;
    return [ox + cy * rr - sy * lx, oy + yy - drop, oz + sy * rr + cy * lx];
  };
  const N = (p, t) => {
    const nx = p[0];
    const nz = p[2];
    const l = Math.hypot(nx, nz) || 1;
    const k = 0.55 + t * 0.35;
    const ny = 0.75;
    const m = Math.hypot(k, ny);
    return [(nx / l) * k / m, ny / m, (nz / l) * k / m];
  };
  const sides = roof > 0 ? [[-1, 0], [0, 1]] : [[-1, 1]];
  for (let i = 0; i < segs; i++) {
    for (const [s0, s1] of sides) {
      const quad = [[rows[i], s0], [rows[i], s1], [rows[i + 1], s1], [rows[i], s0], [rows[i + 1], s1], [rows[i + 1], s0]];
      for (const [row, s] of quad) {
        const p = P(row, s);
        const n = N(p, row[3]);
        out.pos.push(...p);
        out.nor.push(...n);
        out.uv.push(u0 + (u1 - u0) * (s * 0.5 + 0.5), row[3] * 0.985 + 0.004);
        const k = shade * (0.42 + 0.58 * row[3]);
        out.col.push(k, k, k);
      }
    }
  }
}

function toGeo(o) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(o.pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(o.nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(o.col, 3));
  return g;
}

function spruce(seed, spec) {
  const rng = mulberry32(seed);
  const { H, r0, crown, width, whorls, per, sparse } = spec;
  const bend = [rng() * 0.5 - 0.25, rng() * 0.5 - 0.25];
  const axis = (y) => {
    const t = y / H;
    return [bend[0] * t * t * 1.6, bend[1] * t * t * 1.6];
  };
  const pts = [];
  const nSeg = 11;
  for (let i = 0; i <= nSeg; i++) {
    const t = Math.pow(i / nSeg, 1.5);
    const y = t * H - (i === 0 ? 0.35 : 0);
    const [ax, az] = axis(Math.max(0, y));
    pts.push([ax, y, az, r0 * Math.pow(1 - t, 0.85) * (1 + 0.5 * Math.exp(-y * 2.2)) + 0.012]);
  }
  const trunk = [tube(pts, { sides: 11, uRep: 2, vLen: 2.6, flare: 0.55, seed: seed % 7 })];
  // Snapped dead limbs below the crown
  const stubs = 11;
  for (let i = 0; i < stubs; i++) {
    const y = 0.9 + rng() * (crown + 1.6);
    const a = rng() * Math.PI * 2;
    const [ax, az] = axis(y);
    const l = 0.35 + rng() * 1.5;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const sag = 0.08 + rng() * 0.35;
    trunk.push(tube([
      [ax, y, az, 0.036],
      [ax + c * l * 0.5, y + 0.05 - sag * 0.2, az + s * l * 0.5, 0.022],
      [ax + c * l + (rng() - 0.5) * 0.2, y - sag, az + s * l + (rng() - 0.5) * 0.2, 0.006],
    ], { sides: 4, vLen: 2 }));
  }

  const near = { pos: [], nor: [], uv: [], col: [] };
  const mid = { pos: [], nor: [], uv: [], col: [] };
  for (let w = 0; w < whorls; w++) {
    const t = (w + rng() * 0.6) / whorls;
    const y = crown + (H - crown - 0.25) * Math.pow(t, 0.92);
    const prof = Math.pow(1 - t, 0.78) * (0.86 + rng() * 0.28) * (0.55 + 0.45 * Math.min(1, t * 6 + 0.3));
    const n = Math.max(3, Math.round(per * (1 - t * 0.45)));
    const spin = rng() * Math.PI * 2;
    const [ax, az] = axis(y);
    for (let i = 0; i < n; i++) {
      if (sparse && rng() < 0.22) continue;
      const yaw = spin + (i / n) * Math.PI * 2 + (rng() - 0.5) * 0.5;
      const len = Math.max(0.35, width * prof * (0.78 + rng() * 0.4));
      const pitch = THREE.MathUtils.lerp(-0.05, 0.75, Math.pow(t, 1.6)) + (rng() - 0.5) * 0.22;
      const cell = sparse || rng() < 0.14 ? CELL.sparse : CELL.bough;
      const wd = len * (cell === CELL.bough ? 0.70 : 0.55) + 0.22;
      const shade = 0.72 + rng() * 0.5;
      boughCard(near, ax, y, az, yaw, pitch, len, wd, 0.62 + rng() * 0.35, cell, 3, shade, 0.42);
      if (i % 2 === 0) boughCard(mid, ax, y, az, yaw, pitch, len * 1.08, wd * 1.75, 0.7, cell, 2, shade, 0.4);
    }
  }
  boughCard(near, axis(H - 1)[0], H - 1.0, axis(H - 1)[1], 0, 1.45, 1.35, 0.55, 0.05, CELL.sparse, 2, 1, 0.3);
  boughCard(near, axis(H - 1)[0], H - 1.0, axis(H - 1)[1], 1.6, 1.45, 1.35, 0.55, 0.05, CELL.sparse, 2, 1, 0.3);

  const foliage = toGeo(near);
  const low = tube(pts.filter((_, i) => i % 3 === 0 || i === nSeg), { sides: 5 }).toNonIndexed();
  const uv = low.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, CELL.bark[0] + 0.01 + (CELL.bark[1] - CELL.bark[0] - 0.02) * (uv.getX(i) % 1.0001), 0.02 + ((uv.getY(i) * 0.12) % 0.95));
  return { trunk: merge(trunk), foliage, mid: merge([toGeo(mid), low]), H, width };
}


// Atlas column of each bark inside `barks`: [u0, width]
const BARK_COL = [0, 1, 2].map((i) => [(i + 64 / 1024) / 3, 896 / 1024 / 3]);

function barkUv(g, col, phase = 0) {
  const uv = g.attributes.uv;
  const [u0, w] = BARK_COL[col];
  for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + w * Math.min(1, uv.getX(i)), uv.getY(i) + phase);
  return g;
}

/**
 * Trunk as a radial height field: buttressed foot, slow bulges, slight sweep.
 * `f(a, y)` is the radius, so normals follow every swelling.
 */
function trunk(axis, radius, H, ys, sides, vLen) {
  const pos = [];
  const nor = [];
  const uv = [];
  const idx = [];
  const e = 0.02;
  for (const y of ys) {
    const [ax, az] = axis(y);
    const [bx, bz] = axis(y + 0.05);
    for (let s = 0; s <= sides; s++) {
      const a = (s / sides) * Math.PI * 2;
      const c = Math.cos(a);
      const n = Math.sin(a);
      const r = radius(a, y);
      const da = (radius(a + e, y) - radius(a - e, y)) / (2 * e) / Math.max(r, 1e-3);
      const dy = (radius(a, y + e) - radius(a, y - e)) / (2 * e);
      let nx = c + n * da;
      let nz = n - c * da;
      let ny = -dy - ((bx - ax) * c + (bz - az) * n) / 0.05;
      const l = Math.hypot(nx, ny, nz);
      pos.push(ax + c * r, y, az + n * r);
      nor.push(nx / l, ny / l, nz / l);
      uv.push(1 - s / sides, y / vLen);
    }
  }
  const row = sides + 1;
  for (let i = 0; i < ys.length - 1; i++) {
    for (let s = 0; s < sides; s++) {
      const a = i * row + s;
      idx.push(a, a + row, a + 1, a + 1, a + row, a + row + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/** Centre line and radius of a hardwood trunk, in its own space. */
function trunkShape(rng, { H, r0, sweep = 0.5 }) {
  const o = rng() * 40;
  const o2 = rng() * 6.28;
  const axis = (y) => {
    const t = Math.max(0, y) / H;
    return [Math.sin(t * 2.6 + o) * sweep - Math.sin(o) * sweep, Math.cos(t * 2.1 + o2) * sweep * 0.8 - Math.cos(o2) * sweep * 0.8];
  };
  const lobes = 4 + Math.floor(rng() * 3);
  const radius = (a, y) => {
    const t = Math.min(1, Math.max(0, y) / H);
    const foot = Math.exp(-Math.max(0, y + 0.1) * 2.1);
    const ridge = 0.5 + 0.5 * Math.cos(a * lobes + o + Math.sin(a * 2 + o2) * 0.8);
    const swell = 1 + 0.055 * Math.sin(a * 2 + y * 0.7 + o) + 0.045 * Math.sin(a * 3 - y * 1.3 + o2) + 0.03 * Math.sin(y * 2.9 + a + o);
    return r0 * (1 - t * 0.72) * swell * (1 + foot * (0.35 + 1.15 * ridge * ridge));
  };
  return { axis, radius };
}

/** A sheet of paper lying on the bark of a placed tree, facing `yaw` (world). */
export function sheetOnTrunk(tree, yaw, y, w, h) {
  const [seed, spec] = TREES[tree.kind];
  const { axis, radius } = trunkShape(mulberry32(seed), spec);
  const g = new THREE.PlaneGeometry(1, 1, 14, 8);
  const p = g.attributes.position;
  const m = new THREE.Matrix4().compose(new THREE.Vector3(tree.x, tree.y, tree.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(tree.rx, tree.rotY, tree.rz, 'YXZ')), new THREE.Vector3(tree.sx, tree.sy, tree.sz));
  const v = new THREE.Vector3();
  const mid = Math.PI / 2 - yaw + tree.rotY;
  for (let i = 0; i < p.count; i++) {
    const ty = (y + p.getY(i) * h) / tree.sy;
    const [ax, az] = axis(ty);
    const a = mid - (p.getX(i) * w) / (radius(mid, ty) * tree.sx);
    const curl = 0.014 + Math.pow(Math.abs(p.getX(i) * p.getY(i)) * 4, 3) * 0.035;
    const r = radius(a, ty) + curl / tree.sx;
    v.set(ax + Math.cos(a) * r, ty, az + Math.sin(a) * r).applyMatrix4(m);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/** Tall bare hardwood: the canopy is out of reach of any light in the game. */
function hardwood(seed, { H, r0, col, sweep, fork = false }) {
  const rng = mulberry32(seed);
  const { axis, radius } = trunkShape(rng, { H, r0, sweep });
  const vLen = r0 * 6.283 * 1.15;
  const near = [trunk(axis, radius, H, [-0.5, -0.15, 0.05, 0.22, 0.42, 0.7, 1.05, 1.5, 2.1, 2.9, 3.9, 5.1, 6.6, 8.4, 10.4, 12.6, H], 22, vLen)];
  const mid = [trunk(axis, radius, H, [-0.5, 0.05, 0.45, 1.2, 3, 6, 10, H], 9, vLen)];

  const limb = (y, a, len, r, up, depth, lod) => {
    const [ax, az] = axis(y);
    const pts = [[ax, y, az, r]];
    let dx = Math.cos(a);
    let dz = Math.sin(a);
    let dy = up;
    let [x, yy, z] = [ax, y, az];
    const n = depth ? 5 : 8;
    const kids = [];
    for (let i = 1; i <= n; i++) {
      dx += (rng() - 0.5) * 0.5;
      dz += (rng() - 0.5) * 0.5;
      dy += (rng() - 0.42) * 0.35;
      const l = Math.hypot(dx, dy, dz);
      x += (dx / l) * (len / n);
      yy += (dy / l) * (len / n);
      z += (dz / l) * (len / n);
      pts.push([x, yy, z, r * (1 - (i / n) * 0.85) + 0.004]);
      if (!depth && i > 2 && rng() < 0.7) kids.push([x, yy, z, i / n]);
    }
    near.push(tube(pts, { sides: depth ? 4 : 6, uRep: 0.35, vLen: 1.6 }));
    if (lod) mid.push(tube(pts.filter((_, i) => i % 2 === 0), { sides: 3, uRep: 0.35, vLen: 1.6 }));
    for (const [kx, ky, kz, t] of kids) {
      const b = rng() * 6.283;
      const twig = [[kx, ky, kz, r * (1 - t) * 0.6 + 0.006]];
      let [px, py, pz] = [kx, ky, kz];
      const kl = len * (0.25 + rng() * 0.25);
      for (let i = 1; i <= 4; i++) {
        px += (Math.cos(b) + (rng() - 0.5) * 0.8) * kl * 0.25;
        pz += (Math.sin(b) + (rng() - 0.5) * 0.8) * kl * 0.25;
        py += (0.25 + rng() * 0.5) * kl * 0.25;
        twig.push([px, py, pz, (r * (1 - t) * 0.6 + 0.006) * (1 - i * 0.22)]);
      }
      near.push(tube(twig, { sides: 3, uRep: 0.2, vLen: 1.6 }));
    }
  };
  // Dead snags low down, real limbs up in the dark
  for (let i = 0; i < 4; i++) limb(1.7 + rng() * 3.4, rng() * 6.283, 0.35 + rng() * 1.5, 0.022 + rng() * 0.018, 0.05 + rng() * 0.3, 1, false);
  for (let i = 0; i < 8; i++) limb(5.2 + i * 1.15 + rng(), rng() * 6.283, 2.2 + rng() * 2.4, r0 * (0.30 - i * 0.018), 0.55 + rng() * 0.6, 0, i % 2 === 0);
  if (fork) {
    const b = rng() * 6.283;
    limb(2.6, b, 7.5, r0 * 0.62, 2.6, 0, true);
  }
  return { near: barkUv(merge(near), col), mid: barkUv(merge(mid), col) };
}

/** Whippy understorey stem, all elbows. */
function sapling(seed, H, r0, col) {
  const rng = mulberry32(seed);
  const parts = [];
  const grow = (p, d, len, r, depth) => {
    const pts = [[...p, r]];
    let [x, y, z] = p;
    let [dx, dy, dz] = d;
    const n = depth ? 5 : 11;
    const kids = [];
    for (let i = 1; i <= n; i++) {
      dx += (rng() - 0.5) * (depth ? 0.8 : 0.42);
      dz += (rng() - 0.5) * (depth ? 0.8 : 0.42);
      dy += (rng() - 0.35) * (depth ? 0.4 : 0.16);
      const l = Math.hypot(dx, dy, dz);
      dx /= l;
      dy /= l;
      dz /= l;
      x += (dx * len) / n;
      y += (dy * len) / n;
      z += (dz * len) / n;
      pts.push([x, y, z, r * (1 - (i / n) * 0.8) + 0.002]);
      if (depth < 2 && i > (depth ? 1 : 3) && rng() < 0.62) kids.push([[x, y, z], [dx, dy, dz], i / n]);
    }
    parts.push(tube(pts, { sides: depth === 0 ? 7 : 3, uRep: 0.3, vLen: 0.9 }));
    for (const [kp, kd, t] of kids) {
      const a = rng() * 6.283;
      grow(kp, [kd[0] + Math.cos(a) * 1.1, kd[1] * 0.45 + rng() * 0.35, kd[2] + Math.sin(a) * 1.1], len * (0.22 + rng() * 0.2), r * (1 - t * 0.6) * 0.5, depth + 1);
    }
  };
  grow([0, -0.12, 0], [0.12, 1, 0.05], H, r0, 0);
  return barkUv(merge(parts), col);
}

/** Recursive gnarled dead tree. */
function deadTree(seed) {
  const rng = mulberry32(seed);
  const parts = [];
  const grow = (p, dir, len, r, depth) => {
    const pts = [[p[0], p[1], p[2], r]];
    let [x, y, z] = p;
    let [dx, dy, dz] = dir;
    const n = depth === 0 ? 8 : 5;
    const kids = [];
    for (let i = 1; i <= n; i++) {
      dx += (rng() - 0.5) * (depth ? 0.55 : 0.24);
      dy += (rng() - 0.35) * (depth ? 0.35 : 0.1);
      dz += (rng() - 0.5) * (depth ? 0.55 : 0.24);
      const l = Math.hypot(dx, dy, dz);
      dx /= l; dy /= l; dz /= l;
      x += dx * (len / n); y += dy * (len / n); z += dz * (len / n);
      const t = i / n;
      pts.push([x, y, z, r * (1 - t * 0.82) + 0.004]);
      if (depth < 3 && t > (depth ? 0.25 : 0.38) && rng() < (depth ? 0.6 : 0.95)) kids.push([[x, y, z], [dx, dy, dz], t]);
    }
    parts.push(tube(pts, { sides: depth === 0 ? 10 : depth === 1 ? 6 : 4, uRep: depth === 0 ? 2 : 1, vLen: 2, flare: depth === 0 ? 0.8 : 0, seed }));
    for (const [kp, kd, t] of kids) {
      const a = rng() * Math.PI * 2;
      const s = 0.75 + rng() * 0.6;
      grow(kp, [kd[0] + Math.cos(a) * s, kd[1] * 0.5 + 0.18 + rng() * 0.3, kd[2] + Math.sin(a) * s], len * (0.44 + rng() * 0.2) * (1.15 - t * 0.5), r * (1 - t * 0.75) * 0.62, depth + 1);
    }
  };
  grow([0, -0.3, 0], [0.06, 1, 0.02], 6.4, 0.30, 0);
  return merge(parts);
}


// ---------------------------------------------------------------------------
// Batches: every tree in one draw, every scanned prop in another
// ---------------------------------------------------------------------------

/**
 * One BatchedMesh whose instances switch on and off by distance to the viewer.
 * items: { x, y, z, rotY, rx, rz, scale|sx,sy,sz, tone, lod: [[geoId, minD, maxD], ...] }
 */
function distanceBatch(parent, geos, mat, items, { cast = true } = {}) {
  let nv = 0;
  let ni = 0;
  for (const g of geos) {
    nv += g.attributes.position.count;
    ni += g.index ? g.index.count : g.attributes.position.count;
  }
  const slots = items.reduce((n, t) => n + t.lod.length, 0);
  const mesh = new THREE.BatchedMesh(slots, nv, ni, mat);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.sortObjects = false;
  const ids = geos.map((g) => mesh.addGeometry(g));
  const o = new THREE.Object3D();
  const c = new THREE.Color();
  for (const t of items) {
    o.position.set(t.x, t.y, t.z);
    o.rotation.set(t.rx || 0, t.rotY || 0, t.rz || 0, 'YXZ');
    o.scale.set(t.sx ?? t.scale ?? 1, t.sy ?? t.scale ?? 1, t.sz ?? t.scale ?? 1);
    o.updateMatrix();
    t.slot = t.lod.map(([g]) => {
      const id = mesh.addInstance(ids[g]);
      mesh.setMatrixAt(id, o.matrix);
      mesh.setColorAt(id, c.setScalar(t.tone ?? 1));
      mesh.setVisibleAt(id, false);
      return id;
    });
    t.on = -1;
  }
  parent.add(mesh);
  let lx = 1e9;
  let lz = 1e9;
  let limit = Infinity;
  function update(x, z, force = false) {
    if (!force && Math.hypot(x - lx, z - lz) < 2) return;
    lx = x;
    lz = z;
    for (let i = 0; i < items.length; i++) {
      const t = items[i];
      const d = Math.hypot(t.x - x, t.z - z);
      let on = -1;
      if (i < limit) for (let k = 0; k < t.lod.length; k++) if (d >= t.lod[k][1] && d < t.lod[k][2]) on = k;
      if (on === t.on) continue;
      if (t.on >= 0) mesh.setVisibleAt(t.slot[t.on], false);
      if (on >= 0) mesh.setVisibleAt(t.slot[on], true);
      t.on = on;
    }
  }
  return {
    mesh,
    update,
    setLimit(n) {
      limit = n;
      update(lx === 1e9 ? 0 : lx, lz === 1e9 ? 0 : lz, true);
    },
  };
}

const TREES = [
  [11, { H: 17, r0: 0.30, col: 0 }],
  [23, { H: 19, r0: 0.40, col: 1, sweep: 0.35 }],
  [37, { H: 16, r0: 0.24, col: 2, sweep: 0.8 }],
  [41, { H: 18, r0: 0.34, col: 0, sweep: 0.7, fork: true }],
  [59, { H: 20, r0: 0.46, col: 2, sweep: 0.3 }],
  [67, { H: 15, r0: 0.20, col: 1, sweep: 1.0 }],
];
const SAPLINGS = [[5, 4.2, 0.030, 2], [8, 5.6, 0.040, 0], [13, 3.0, 0.022, 2], [21, 6.4, 0.050, 1]];
export const TREE_KINDS = TREES.length;
export const SAPLING_KINDS = SAPLINGS.length;
/** Radius at chest height, for colliders. */
export const treeRadius = (kind) => TREES[kind][1].r0 * 1.12;

const LOD = 17;
const FAR = 62;

export function createForest(parent, trees, saplings) {
  const geos = [];
  for (const [seed, spec] of TREES) {
    const t = hardwood(seed, spec);
    geos.push(t.near, t.mid);
  }
  for (const [seed, H, r, col] of SAPLINGS) geos.push(sapling(seed, H, r, col));
  const mat = surfaceMaterial('barks', { normal: 1.9 });
  // Deep furrows and pale lichen, which is what a flashlight picks out at night
  const base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s) => {
    base(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBark;').replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vBark = position + batchingMatrix[3].xyz * vec3(1.7, 0.0, 1.3);`
    );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vBark;
        float bh(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
        float bn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(bh(i), bh(i + vec3(1,0,0)), f.x), mix(bh(i + vec3(0,1,0)), bh(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(bh(i + vec3(0,0,1)), bh(i + vec3(1,0,1)), f.x), mix(bh(i + vec3(0,1,1)), bh(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        { float l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
          float furrow = clamp(l / 0.17, 0.0, 2.2);
          diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, 0.72) * mix(0.30, 1.0, furrow * furrow * 0.5) ;
          float big = bn(vBark * vec3(1.6, 0.8, 1.6)), fine = bn(vBark * vec3(19.0, 12.0, 19.0)) * 0.6 + bn(vBark * 47.0) * 0.4;
          float lichen = smoothstep(0.50, 0.62, big * 0.75 + fine * 0.42 - 0.04) * smoothstep(0.35, 0.9, furrow);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.225, 0.20) * (0.5 + 0.6 * fine), lichen * 0.62);
          float foot = smoothstep(0.9, 0.0, vBark.y) * smoothstep(0.45, 0.62, big * 0.7 + fine * 0.4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.060, 0.075, 0.022) * (0.4 + fine), foot * 0.7); }`);
  };
  for (const t of trees) t.lod = [[t.kind * 2, 0, LOD], [t.kind * 2 + 1, LOD, FAR]];
  for (const t of saplings) t.lod = [[TREES.length * 2 + t.kind, 0, 24]];
  const big = distanceBatch(parent, geos.slice(0, TREES.length * 2), mat, trees);
  for (const t of saplings) t.lod[0][0] -= TREES.length * 2;
  const small = distanceBatch(parent, geos.slice(TREES.length * 2), mat, saplings);
  return {
    update(x, z) {
      big.update(x, z);
      small.update(x, z);
    },
    setLimit: (n, f) => {
      big.setLimit(n);
      small.setLimit(Math.floor(saplings.length * f));
    },
  };
}

/** Scanned rocks, stumps, logs, branches and bark. items carry { group, piece }. */
export function createProps(parent, items) {
  const groups = ['rock', 'stump', 'log', 'branch', 'chip'];
  const reach = { rock: 46, stump: 40, log: 46, branch: 26, chip: 12 };
  const geos = [];
  const first = {};
  for (const g of groups) {
    first[g] = geos.length;
    geos.push(...getPieces(g).map((p) => p.geo));
  }
  for (const t of items) t.lod = [[first[t.group] + t.piece, 0, reach[t.group]]];
  return distanceBatch(parent, geos, surfaceMaterial('props', { normal: 1.2 }), items);
}

/** Leafy shrubs and nettles from the plants atlas. */
export function createBushes(parent, items) {
  const groups = ['bush', 'scrub', 'nettle'];
  const reach = { bush: 24, scrub: 24, nettle: 15 };
  const geos = [];
  const first = {};
  for (const g of groups) {
    first[g] = geos.length;
    geos.push(...getPieces(g).map((p) => p.geo));
  }
  for (const t of items) t.lod = [[first[t.group] + t.piece, 0, reach[t.group]]];
  const s = getSurfaces().plants;
  const mat = new THREE.MeshStandardMaterial({ map: s.map, normalMap: s.normalMap, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.62, color: 0xa9ad95 });
  mat.customProgramCacheKey = () => 'bushes';
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = atmo.uTime;
    sh.uniforms.uWind = atmo.uWind;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${WIND_GLSL}`).replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      #ifdef USE_BATCHING
        transformed.xz += windAt(batchingMatrix[3].xz + position.xz) * position.y * 0.035;
      #endif`
    );
    // The atlas normals keep roughness in blue: rebuild z
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `
      { vec2 nx = texture2D(normalMap, vNormalMapUv).xy * 2.0 - 1.0;
        normal = normalize(tbn * vec3(nx, sqrt(max(1.0 - dot(nx, nx), 0.05)))); }`);
  };
  return distanceBatch(parent, geos, mat, items);
}

export const pieceCount = (group) => getPieces(group).length;
export const pieceSize = (group, i) => getPieces(group)[i].size;

// ---------------------------------------------------------------------------
// Ground cover: a toroidal patch of instances that follows the viewer on the GPU
// ---------------------------------------------------------------------------
function foliageMaterial(tex, { wind = true, backlight = 1, card = false } = {}) {
  const mat = new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.78, metalness: 0 });
  mat.alphaToCoverage = true;
  mat.customProgramCacheKey = () => `foliage${wind}${backlight}${card}`;
  mat.onBeforeCompile = (s) => {
    s.uniforms.uTime = atmo.uTime;
    s.uniforms.uWind = atmo.uWind;
    s.uniforms.uTexSize = { value: new THREE.Vector2(tex.image.width, tex.image.height) };
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${WIND_GLSL}`).replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      ${
        wind
          ? `vec3 ip = instanceMatrix[3].xyz;
        float reachW = length(transformed.xz);
        vec2 wv = windAt(ip.xz + transformed.xz * 0.4);
        transformed.xz += wv * (0.010 * reachW + 0.0011 * transformed.y * transformed.y * 0.35);
        transformed.y += (wv.x + wv.y) * 0.014 * reachW;`
          : ''
      }`
    );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec2 uTexSize;')
      .replace(
        '#include <alphatest_fragment>',
        `{ vec2 tx = vMapUv * uTexSize; float ml = max(0.0, 0.5 * log2(max(dot(dFdx(tx), dFdx(tx)), dot(dFdy(tx), dFdy(tx)))));
          diffuseColor.a = min(diffuseColor.a * (1.0 + ml * 0.13), 1.0); }
        #include <alphatest_fragment>`
      )
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        ${
          card // flat cards take the shading of the round crown they stand for
            ? 'normal = normalize(normalize(vViewPosition) * 0.80 + mat3(viewMatrix) * vec3(0.0, 0.22, 0.0) + normalize(vNormal) * 0.12);'
            : 'normal = normalize(vNormal);'
        }`)
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        { // Moonlight bleeding through the needles when looking toward the moon
          float thru = pow(max(dot(-geometryViewDir, directionalLights[0].direction), 0.0), 3.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * (thru * ${(0.24 * backlight).toFixed(3)} + 0.02);
        }
        #endif`
      );
  };
  return mat;
}

function groundCover(parent, ground, { geo, count, span, mat, key, minVeg = 0, height = 1, seed, leaf = false }) {
  const rng = mulberry32(seed);
  const g = new THREE.InstancedBufferGeometry();
  for (const k of Object.keys(geo.attributes)) g.setAttribute(k, geo.attributes[k]);
  if (geo.index) g.setIndex(geo.index);
  const a = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    a[i * 4] = rng() * span;
    a[i * 4 + 1] = rng() * span;
    a[i * 4 + 2] = rng() * Math.PI * 2;
    a[i * 4 + 3] = rng();
  }
  g.setAttribute('aInst', new THREE.InstancedBufferAttribute(a, 4));
  g.instanceCount = count;
  const base = mat.onBeforeCompile;
  mat.customProgramCacheKey = () => `cover-${key}`;
  mat.onBeforeCompile = (s) => {
    if (base) base(s);
    Object.assign(s.uniforms, {
      uTime: atmo.uTime, uWind: atmo.uWind, uViewer: atmo.uViewer,
      tHeight: { value: ground.heightTex }, tMask: { value: ground.maskTex },
    });
    if (!s.vertexShader.includes('windAt')) s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${WIND_GLSL}`);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aInst; uniform vec3 uViewer; uniform sampler2D tHeight; uniform sampler2D tMask;
        varying float vTip; varying float vRnd;
        const float SPAN = ${span.toFixed(1)};
        vec2 cvBase; float cvScale; mat2 cvRot;
        float groundY(vec2 p) {
          const float N = ${ground.heightTex.image.width.toFixed(1)};
          return texture2D(tHeight, (p / ${ground.size.toFixed(1)} + 0.5) * ((N - 1.0) / N) + 0.5 / N).r;
        }
        mat3 leafTip() {
          float t = (fract(aInst.w * 43.7) - 0.5) * 1.1, u = (fract(aInst.w * 19.9) - 0.5) * 1.1;
          float ct = cos(t), st = sin(t), cu = cos(u), su = sin(u);
          return mat3(ct, st, 0.0, -st, ct, 0.0, 0.0, 0.0, 1.0) * mat3(1.0, 0.0, 0.0, 0.0, cu, su, 0.0, -su, cu);
        }
        void coverSetup() {
          cvBase = uViewer.xz + mod(aInst.xy - uViewer.xz, SPAN) - SPAN * 0.5;
          float veg = texture2D(tMask, cvBase / ${ground.maskSpan.toFixed(1)} + 0.5).a;
          float edge = 1.0 - smoothstep(SPAN * 0.30, SPAN * 0.49, distance(cvBase, uViewer.xz));
          float keep = smoothstep(${minVeg.toFixed(2)}, ${(minVeg + 0.28).toFixed(2)}, veg - (aInst.w - 0.5) * 0.42);
          float y = groundY(cvBase);
          keep *= step(y, 6.0);
          ${
            leaf
              ? `vec4 mk = texture2D(tMask, cvBase / ${ground.maskSpan.toFixed(1)} + 0.5);
          cvScale = edge * step(aInst.w, mk.b) * mix(0.065, 0.150, fract(aInst.w * 13.7)) * step(y, 9.0);`
              : `cvScale = edge * keep * mix(0.55, 1.25, fract(aInst.w * 13.7)) * ${height.toFixed(2)};`
          }
          float c = cos(aInst.z), s = sin(aInst.z); cvRot = mat2(c, s, -s, c);
        }`
      )
      .replace('#include <beginnormal_vertex>', `coverSetup();
        vec3 objectNormal = normal;
        ${leaf ? 'mat3 tip = leafTip(); objectNormal = tip * objectNormal;' : ''}
        objectNormal.xz = cvRot * objectNormal.xz;`)
      .replace(
        '#include <begin_vertex>',
leaf
          ? `vec3 transformed = tip * (position * vec3(1.0, mix(0.3, 2.2, fract(aInst.w * 71.3)), 1.0) * cvScale);
        transformed.xz = cvRot * transformed.xz; vRnd = aInst.w; vTip = 0.0;
        transformed.xz += cvBase; transformed.y += groundY(cvBase) + cvScale * (0.10 + 0.35 * fract(aInst.w * 29.1));`
          : `vec3 transformed = position * cvScale;
        transformed.xz = cvRot * transformed.xz;
        vTip = clamp(position.y, 0.0, 1.0); vRnd = aInst.w;
        vec2 wv = windAt(cvBase);
        transformed.xz += wv * vTip * vTip * 0.085;
        // Bend away from the walker
        vec2 aw = cvBase - uViewer.xz; float al = length(aw);
        transformed.xz += aw / max(al, 0.05) * smoothstep(1.1, 0.2, al) * vTip * 0.32;
        transformed.xz += cvBase;transformed.y += groundY(cvBase) - 0.02;`
      );
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTip; varying float vRnd;');
  };
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return { mesh, setFraction: (f) => { g.instanceCount = Math.floor(count * f); } };
}


export function createGroundCover(renderer, parent, ground) {
  // Dead leaves: curled cards cut from photographs, sixteen kinds
  const leaf = new THREE.PlaneGeometry(1, 1, 2, 2);
  const lp = leaf.attributes.position;
  for (let i = 0; i < lp.count; i++) {
    const u = lp.getX(i) * 2;
    const v = lp.getY(i) * 2;
    lp.setXYZ(i, lp.getX(i), u * u * 0.16 + v * v * 0.12 + v * u * 0.05, lp.getY(i));
  }
  leaf.computeVertexNormals();
  const ln = leaf.attributes.normal;
  for (let i = 0; i < ln.count; i++) if (ln.getY(i) < 0) ln.setXYZ(i, -ln.getX(i), -ln.getY(i), -ln.getZ(i));
  const leafMat = new THREE.MeshStandardMaterial({ map: getSurfaces().plants.map, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.74 });
  leafMat.alphaToCoverage = true;
  leafMat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <uv_vertex>', `
      { float k = floor(fract(aInst.w * 57.31) * 16.0);
        vMapUv = vec2(0.5, 0.0) + (vec2(mod(k, 4.0), 3.0 - floor(k / 4.0)) + clamp(uv, 0.02, 0.98)) * 0.125; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);').replace('#include <map_fragment>', `#include <map_fragment>
      { // Most are long dead, a few still hold colour
        float a = fract(vRnd * 91.7), b = fract(vRnd * 37.9);
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        diffuseColor.rgb = mix(vec3(l) * vec3(1.05, 0.72, 0.50), diffuseColor.rgb * vec3(0.95, 0.72, 0.62), 0.25 + 0.75 * a * a);
        diffuseColor.rgb *= mix(0.10, 1.35, b * b * b); }`);
  };
  const leaves = groundCover(parent, ground, { geo: leaf, count: 34000, span: 20, mat: leafMat, key: 'leaf', leaf: true, seed: 71 });

  // Fern: arching fronds
  const rng = mulberry32(5);
  const o = { pos: [], nor: [], uv: [], col: [] };
  for (let i = 0; i < 9; i++) {
    boughCard(o, 0, 0.02, 0, (i / 9) * Math.PI * 2 + rng() * 0.6, 1.0 - rng() * 0.45, 0.8 + rng() * 0.35, 0.34, 1.5, [26 / 512, 486 / 512], 5, 0.7 + rng() * 0.5, 0.25);
  }
  const fernMat = foliageMaterial(fernTexture(renderer), { wind: false });
  const fern = groundCover(parent, ground, { geo: toGeo(o), count: 420, span: 46, mat: fernMat, key: 'fern', minVeg: 0.52, height: 0.72, seed: 133 });

  return {
    setQuality(f) {
      leaves.setFraction(f);
      fern.setFraction(Math.min(1, f * 1.3));
    },
  };
}

export { deadTree };
