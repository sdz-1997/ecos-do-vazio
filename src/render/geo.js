import * as THREE from 'three';
import { mulberry32 } from '../world/noise.js';

const UP = new THREE.Vector3(0, 1, 0);

/** Merge geometries into one non-indexed buffer with position/normal/uv/color. */
export function merge(list) {
  let n = 0;
  const gs = list.map((src) => {
    const g = src.index ? src.toNonIndexed() : src;
    if (!g.attributes.normal) g.computeVertexNormals();
    n += g.attributes.position.count;
    return g;
  });
  const out = {
    position: new Float32Array(n * 3),
    normal: new Float32Array(n * 3),
    uv: new Float32Array(n * 2),
    color: new Float32Array(n * 3).fill(1),
  };
  let o = 0;
  for (const g of gs) {
    const c = g.attributes.position.count;
    out.position.set(g.attributes.position.array.subarray(0, c * 3), o * 3);
    out.normal.set(g.attributes.normal.array.subarray(0, c * 3), o * 3);
    if (g.attributes.uv) out.uv.set(g.attributes.uv.array.subarray(0, c * 2), o * 2);
    if (g.attributes.color) out.color.set(g.attributes.color.array.subarray(0, c * 3), o * 3);
    o += c;
    g.dispose();
  }
  const m = new THREE.BufferGeometry();
  m.setAttribute('position', new THREE.BufferAttribute(out.position, 3));
  m.setAttribute('normal', new THREE.BufferAttribute(out.normal, 3));
  m.setAttribute('uv', new THREE.BufferAttribute(out.uv, 2));
  m.setAttribute('color', new THREE.BufferAttribute(out.color, 3));
  m.computeBoundingSphere();
  return m;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

export function place(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz));
  g.applyMatrix4(_m);
  return g;
}

export function tint(g, hex, jitter = 0) {
  const src = g.index ? g.toNonIndexed() : g;
  const n = src.attributes.position.count;
  const c = new THREE.Color(hex);
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = jitter ? 1 + (Math.sin(i * 12.9898) * 0.5) * jitter : 1;
    a[i * 3] = c.r * k;
    a[i * 3 + 1] = c.g * k;
    a[i * 3 + 2] = c.b * k;
  }
  src.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return src;
}

/** World-scale box UVs so tiling textures keep a constant density. */
export function boxUV(g, scale = 0.5, rotate = false) {
  const src = g.index ? g.toNonIndexed() : g;
  src.computeVertexNormals();
  const p = src.attributes.position;
  const n = src.attributes.normal;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i));
    const ay = Math.abs(n.getY(i));
    const az = Math.abs(n.getZ(i));
    let u;
    let v;
    if (ax >= ay && ax >= az) {
      u = p.getZ(i);
      v = p.getY(i);
    } else if (ay >= az) {
      u = p.getX(i);
      v = p.getZ(i);
    } else {
      u = p.getX(i);
      v = p.getY(i);
    }
    uv[i * 2] = (rotate ? v : u) * scale;
    uv[i * 2 + 1] = (rotate ? u : v) * scale;
  }
  src.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return src;
}

/** Box with softened, slightly irregular edges: nothing hand-made is razor sharp. */
export function roughBox(w, h, d, wear = 0.03, seg = 3, seed = 1) {
  const g = new THREE.BoxGeometry(w, h, d, seg, Math.max(1, Math.round((seg * h) / Math.max(w, d, 0.01))) || 1, seg);
  const p = g.attributes.position;
  const seen = new Map();
  const rng = mulberry32(seed * 7919 + 13);
  const hw = w / 2;
  const hh = h / 2;
  const hd = d / 2;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const k = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
    let o = seen.get(k);
    if (!o) {
      const edge = (Math.abs(x) > hw - 1e-3) + (Math.abs(y) > hh - 1e-3) + (Math.abs(z) > hd - 1e-3);
      const pull = edge >= 2 ? wear * (0.6 + rng() * 0.9) * (edge - 1) * 0.5 : 0;
      o = [
        x - Math.sign(x) * pull + (rng() - 0.5) * wear * 0.6,
        y - Math.sign(y) * pull + (rng() - 0.5) * wear * 0.6,
        z - Math.sign(z) * pull + (rng() - 0.5) * wear * 0.6,
      ];
      seen.set(k, o);
    }
    p.setXYZ(i, o[0], o[1], o[2]);
  }
  g.computeVertexNormals();
  return g;
}

/** Catmull-Rom refinement of [x,y,z,r] control points. */
function subdivide(p, n) {
  const out = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)];
    const b = p[i];
    const c = p[i + 1];
    const d = p[Math.min(p.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const q = [0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t));
      out.push([...q, b[3] + (c[3] - b[3]) * t]);
    }
  }
  out.push(p[p.length - 1]);
  return out;
}

/**
 * Tapered tube through points [x,y,z,r]. UV u wraps `uRep` times, v is length / vLen.
 * Used for trunks, branches, roots, ropes, tentacles and fingers.
 */
export function tube(points, { sides = 8, uRep = 1, vLen = 1, flare = 0, cap = false, seed = 0, smooth = 0 } = {}) {
  if (smooth > 1) points = subdivide(points, smooth);
  const pos = [];
  const nor = [];
  const uv = [];
  const idx = [];
  const t = new THREE.Vector3();
  const nrm = new THREE.Vector3(1, 0, 0);
  const bin = new THREE.Vector3();
  let v = 0;
  const pts = points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    t.subVectors(b, a).normalize();
    if (i === 0) {
      nrm.set(Math.abs(t.x) > 0.9 ? 0 : 1, 0, Math.abs(t.x) > 0.9 ? 1 : 0);
    } else v += pts[i].distanceTo(pts[i - 1]) / vLen;
    nrm.addScaledVector(t, -nrm.dot(t)).normalize();
    bin.crossVectors(t, nrm);
    const r = points[i][3];
    for (let s = 0; s <= sides; s++) {
      const an = (s / sides) * Math.PI * 2;
      const f = flare ? 1 + flare * Math.exp(-i * 1.1) * (0.5 + 0.5 * Math.cos(an * 5 + seed)) * 1.4 : 1;
      const c = Math.cos(an);
      const n = Math.sin(an);
      const nx = nrm.x * c + bin.x * n;
      const ny = nrm.y * c + bin.y * n;
      const nz = nrm.z * c + bin.z * n;
      pos.push(pts[i].x + nx * r * f, pts[i].y + ny * r * f, pts[i].z + nz * r * f);
      nor.push(nx, ny, nz);
      uv.push((s / sides) * uRep, v);
    }
  }
  const row = sides + 1;
  for (let i = 0; i < pts.length - 1; i++) {
    for (let s = 0; s < sides; s++) {
      const a = i * row + s;
      idx.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
    }
  }
  if (cap) {
    for (const [ring, flip] of [[0, true], [pts.length - 1, false]]) {
      const c = pos.length / 3;
      const p = pts[ring];
      pos.push(p.x, p.y, p.z);
      t.subVectors(pts[Math.min(pts.length - 1, ring + 1)], pts[Math.max(0, ring - 1)]).normalize();
      if (flip) t.negate();
      nor.push(t.x, t.y, t.z);
      uv.push(0.5, 0.5);
      for (let s = 0; s < sides; s++) {
        const a = ring * row + s;
        if (flip) idx.push(c, a + 1, a);
        else idx.push(c, a, a + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

export function cylinderBetween(a, b, r0, r1 = r0, sides = 8, opts = {}) {
  return tube([[...a, r0], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, (r0 + r1) / 2], [...b, r1]], { sides, cap: true, ...opts });
}

/** Displace vertices along normals by fn(x,y,z); welded by position so no cracks open. */
export function displace(g, fn) {
  const p = g.attributes.position;
  const n = g.attributes.normal;
  const acc = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    const a = acc.get(k) || [0, 0, 0];
    a[0] += n.getX(i);
    a[1] += n.getY(i);
    a[2] += n.getZ(i);
    acc.set(k, a);
  }
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const a = acc.get(`${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`);
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    const d = fn(x, y, z);
    p.setXYZ(i, x + (a[0] / l) * d, y + (a[1] / l) * d, z + (a[2] / l) * d);
  }
  g.computeVertexNormals();
  return g;
}

/** Recompute smooth normals across duplicated vertices of a non-indexed mesh. */
export function smoothNormals(g) {
  g.computeVertexNormals();
  const p = g.attributes.position;
  const n = g.attributes.normal;
  const acc = new Map();
  const key = (i) => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
  for (let i = 0; i < p.count; i++) {
    const k = key(i);
    const a = acc.get(k) || [0, 0, 0];
    a[0] += n.getX(i);
    a[1] += n.getY(i);
    a[2] += n.getZ(i);
    acc.set(k, a);
  }
  for (let i = 0; i < p.count; i++) {
    const a = acc.get(key(i));
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    n.setXYZ(i, a[0] / l, a[1] / l, a[2] / l);
  }
  return g;
}

// ---------------------------------------------------------------------------
// Signed distance field modelling -> surface nets
// ---------------------------------------------------------------------------

/** Primitives return distance; `bone` drives automatic skin weights. */
export const sdf = {
  /** Rounded cone between a and b. */
  cone(a, b, r0, r1, bone = 0, k = 0.05) {
    const bx = b[0] - a[0];
    const by = b[1] - a[1];
    const bz = b[2] - a[2];
    const inv = 1 / (bx * bx + by * by + bz * bz || 1e-9);
    return {
      bone, k,
      d(x, y, z) {
        const px = x - a[0];
        const py = y - a[1];
        const pz = z - a[2];
        let t = (px * bx + py * by + pz * bz) * inv;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const dx = px - bx * t;
        const dy = py - by * t;
        const dz = pz - bz * t;
        return Math.sqrt(dx * dx + dy * dy + dz * dz) - (r0 + (r1 - r0) * t);
      },
    };
  },
  ellipsoid(c, r, bone = 0, k = 0.05, sub = false, rx = 0) {
    const cr = Math.cos(-rx);
    const sr = Math.sin(-rx);
    return {
      bone, k, sub,
      d(x, y, z) {
        const dx = x - c[0];
        let dy = y - c[1];
        let dz = z - c[2];
        if (rx) {
          const t = dy * cr - dz * sr;
          dz = dy * sr + dz * cr;
          dy = t;
        }
        const k0 = Math.hypot(dx / r[0], dy / r[1], dz / r[2]);
        const k1 = Math.hypot(dx / (r[0] * r[0]), dy / (r[1] * r[1]), dz / (r[2] * r[2]));
        return k1 < 1e-6 ? -Math.min(r[0], r[1], r[2]) : (k0 * (k0 - 1)) / k1;
      },
    };
  },
  box(c, b, r = 0.02, bone = 0, k = 0.03, sub = false) {
    return {
      bone, k, sub,
      d(x, y, z) {
        const qx = Math.abs(x - c[0]) - b[0] + r;
        const qy = Math.abs(y - c[1]) - b[1] + r;
        const qz = Math.abs(z - c[2]) - b[2] + r;
        return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
      },
    };
  },
  /** Arbitrary function primitive. */
  fn(d, bone = 0, k = 0.03, sub = false) {
    return { bone, k, sub, d };
  },
};

export function evalField(prims, x, y, z) {
  let d = 1e9;
  for (let i = 0; i < prims.length; i++) {
    const p = prims[i];
    let e = p.d(x, y, z);
    const k = p.k;
    if (p.sub) {
      e = -e;
      const h = Math.max(k - Math.abs(d - e), 0) / k;
      d = Math.max(d, e) + h * h * k * 0.25;
    } else {
      const h = Math.max(k - Math.abs(d - e), 0) / k;
      d = Math.min(d, e) - h * h * k * 0.25;
    }
  }
  return d;
}

/**
 * Polygonise the smooth union of primitives with naive surface nets.
 * detail(x,y,z) adds fine displacement. Returns indexed geometry with
 * skinIndex/skinWeight when `bones` > 0.
 */
export function meshSDF(prims, min, max, cell, { detail = null, bones = 0, soft = 0.09, color = null } = {}) {
  const nx = Math.ceil((max[0] - min[0]) / cell) + 1;
  const ny = Math.ceil((max[1] - min[1]) / cell) + 1;
  const nz = Math.ceil((max[2] - min[2]) / cell) + 1;
  const f = new Float32Array(nx * ny * nz).fill(1);
  const at = (i, j, k) => i + nx * (j + ny * k);
  const field = detail
    ? (x, y, z) => evalField(prims, x, y, z) + detail(x, y, z)
    : (x, y, z) => evalField(prims, x, y, z);

  // Sample blocks, skipping any whose centre is provably far from the surface
  const B = 5;
  const reach = cell * B * 0.9 + 0.03;
  for (let k0 = 0; k0 < nz; k0 += B)
    for (let j0 = 0; j0 < ny; j0 += B)
      for (let i0 = 0; i0 < nx; i0 += B) {
        const c = evalField(prims, min[0] + (i0 + B / 2) * cell, min[1] + (j0 + B / 2) * cell, min[2] + (k0 + B / 2) * cell);
        const far = Math.abs(c) > reach * 1.6;
        for (let k = k0; k < Math.min(k0 + B, nz); k++)
          for (let j = j0; j < Math.min(j0 + B, ny); j++)
            for (let i = i0; i < Math.min(i0 + B, nx); i++)
              f[at(i, j, k)] = far ? c : field(min[0] + i * cell, min[1] + j * cell, min[2] + k * cell);
      }

  const vid = new Int32Array(nx * ny * nz).fill(-1);
  const pos = [];
  const idx = [];
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let mask = 0;
        for (let c = 0; c < 8; c++) if (f[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))] < 0) mask |= 1 << c;
        if (mask === 0 || mask === 255) continue;
        let sx = 0;
        let sy = 0;
        let sz = 0;
        let n = 0;
        for (let c = 0; c < 8; c++)
          for (let ax = 0; ax < 3; ax++) {
            if (c & (1 << ax)) continue;
            const e = c | (1 << ax);
            if (((mask >> c) & 1) === ((mask >> e) & 1)) continue;
            const a = f[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))];
            const b = f[at(i + (e & 1), j + ((e >> 1) & 1), k + (e >> 2))];
            const t = a / (a - b);
            sx += (c & 1) + (ax === 0 ? t : 0);
            sy += ((c >> 1) & 1) + (ax === 1 ? t : 0);
            sz += (c >> 2) + (ax === 2 ? t : 0);
            n++;
          }
        vid[at(i, j, k)] = pos.length / 3;
        pos.push(min[0] + (i + sx / n) * cell, min[1] + (j + sy / n) * cell, min[2] + (k + sz / n) * cell);
      }
  const quad = (a, b, c, d, flip) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) idx.push(a, c, b, a, d, c);
    else idx.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const a = f[at(i, j, k)] < 0;
        if (a !== f[at(i + 1, j, k)] < 0) quad(vid[at(i, j - 1, k - 1)], vid[at(i, j, k - 1)], vid[at(i, j, k)], vid[at(i, j - 1, k)], !a);
        if (a !== f[at(i, j + 1, k)] < 0) quad(vid[at(i - 1, j, k - 1)], vid[at(i - 1, j, k)], vid[at(i, j, k)], vid[at(i, j, k - 1)], !a);
        if (a !== f[at(i, j, k + 1)] < 0) quad(vid[at(i - 1, j - 1, k)], vid[at(i, j - 1, k)], vid[at(i, j, k)], vid[at(i - 1, j, k)], !a);
      }

  const n = pos.length / 3;
  const nor = new Float32Array(n * 3);
  const e = cell * 0.35;
  for (let v = 0; v < n; v++) {
    const x = pos[v * 3];
    const y = pos[v * 3 + 1];
    const z = pos[v * 3 + 2];
    const gx = field(x + e, y, z) - field(x - e, y, z);
    const gy = field(x, y + e, z) - field(x, y - e, z);
    const gz = field(x, y, z + e) - field(x, y, z - e);
    const l = Math.hypot(gx, gy, gz) || 1;
    nor[v * 3] = gx / l;
    nor[v * 3 + 1] = gy / l;
    nor[v * 3 + 2] = gz / l;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  if (color) {
    const col = new Float32Array(n * 3);
    for (let v = 0; v < n; v++) {
      const c = color(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2], nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2]);
      col[v * 3] = c[0];
      col[v * 3 + 1] = c[1];
      col[v * 3 + 2] = c[2];
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  g.setIndex(idx);
  if (bones) {
    const si = new Uint16Array(n * 4);
    const sw = new Float32Array(n * 4);
    const w = new Float32Array(bones);
    for (let v = 0; v < n; v++) {
      w.fill(0);
      let best = 1e9;
      const x = pos[v * 3];
      const y = pos[v * 3 + 1];
      const z = pos[v * 3 + 2];
      const ds = prims.map((p) => (p.sub ? 1e9 : p.d(x, y, z)));
      for (const d of ds) if (d < best) best = d;
      for (let i = 0; i < prims.length; i++) {
        if (prims[i].sub) continue;
        const u = Math.max(0, 1 - (ds[i] - best) / soft);
        w[prims[i].bone] = Math.max(w[prims[i].bone], u * u);
      }
      let sum = 0;
      const top = [];
      for (let q = 0; q < 4; q++) {
        let bi = -1;
        for (let b = 0; b < bones; b++) if (!top.includes(b) && w[b] > 0 && (bi < 0 || w[b] > w[bi])) bi = b;
        if (bi < 0) break;
        top.push(bi);
        sum += w[bi];
      }
      for (let q = 0; q < top.length; q++) {
        si[v * 4 + q] = top[q];
        sw[v * 4 + q] = w[top[q]] / sum;
      }
    }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  }
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}

export { UP };
