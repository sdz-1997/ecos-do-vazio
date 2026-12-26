/**
 * What creatures can know about the player: a spatial index of everything solid, sight lines
 * through it, and the trail of footprints the player leaves. Nothing here allocates per step.
 */

const CELL = 4;
const HALF = 148;
const N = Math.ceil((HALF * 2) / CELL);

/** Uniform grid over world.colliders; rebuilt by itself when the quality preset swaps them. */
export function createSolidIndex(world) {
  let cells = [];
  let stamps = new Int32Array(0);
  let tick = 1;
  let built = null;
  const cellOf = (v) => Math.min(N - 1, Math.max(0, Math.floor((v + HALF) / CELL)));

  function sync() {
    const list = world.colliders;
    const key = `${list.length}|${list[list.length - 1]?.x ?? 0}`;
    if (key === built) return;
    built = key;
    cells = Array.from({ length: N * N }, () => []);
    stamps = new Int32Array(list.length);
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      const box = c.type === 'box';
      if (box && (c.maxX - c.minX > 60 || c.maxZ - c.minZ > 60)) continue; // the map edge is clamped separately
      const x0 = cellOf(box ? c.minX : c.x - c.r);
      const x1 = cellOf(box ? c.maxX : c.x + c.r);
      const z0 = cellOf(box ? c.minZ : c.z - c.r);
      const z1 = cellOf(box ? c.maxZ : c.z + c.r);
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) cells[z * N + x].push(i);
    }
  }

  /** Slides a circle out of everything it touches. Writes the result back into `body` (x, z). */
  function push(body, r, thin = 1) {
    const list = world.colliders;
    const x0 = cellOf(body.x - r - 1.2);
    const x1 = cellOf(body.x + r + 1.2);
    const z0 = cellOf(body.z - r - 1.2);
    const z1 = cellOf(body.z + r + 1.2);
    tick++;
    for (let cz = z0; cz <= z1; cz++)
      for (let cx = x0; cx <= x1; cx++) {
        const cell = cells[cz * N + cx];
        for (let k = 0; k < cell.length; k++) {
          const i = cell[k];
          if (stamps[i] === tick) continue;
          stamps[i] = tick;
          const c = list[i];
          if (c.type === 'box') {
            const qx = Math.min(c.maxX, Math.max(c.minX, body.x));
            const qz = Math.min(c.maxZ, Math.max(c.minZ, body.z));
            const dx = body.x - qx;
            const dz = body.z - qz;
            const d2 = dx * dx + dz * dz;
            if (d2 >= r * r) continue;
            if (d2 > 1e-6) {
              const d = Math.sqrt(d2);
              body.x += (dx / d) * (r - d);
              body.z += (dz / d) * (r - d);
            } else {
              const l = body.x - c.minX;
              const g = c.maxX - body.x;
              const n = body.z - c.minZ;
              const s = c.maxZ - body.z;
              const m = Math.min(l, g, n, s);
              if (m === l) body.x = c.minX - r;
              else if (m === g) body.x = c.maxX + r;
              else if (m === n) body.z = c.minZ - r;
              else body.z = c.maxZ + r;
            }
          } else {
            const min = r * thin + c.r;
            const dx = body.x - c.x;
            const dz = body.z - c.z;
            const d2 = dx * dx + dz * dz;
            if (d2 >= min * min) continue;
            const d = Math.sqrt(d2);
            if (d > 1e-4) {
              body.x += (dx / d) * (min - d);
              body.z += (dz / d) * (min - d);
            } else body.x += min;
          }
        }
      }
  }

  /** True when something at least `thick` wide stands on the segment (grown by `pad`). */
  function blocked(ax, az, bx, bz, thick = 0.16, pad = 0) {
    const list = world.colliders;
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) return false;
    const steps = Math.ceil(len / (CELL * 0.5));
    tick++;
    let last = -1;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const at = cellOf(az + dz * t) * N + cellOf(ax + dx * t);
      if (at === last) continue;
      last = at;
      const cell = cells[at];
      for (let k = 0; k < cell.length; k++) {
        const i = cell[k];
        if (stamps[i] === tick) continue;
        stamps[i] = tick;
        const c = list[i];
        if (c.type === 'box') {
          let t0 = 0;
          let t1 = 1;
          for (let axis = 0; axis < 2; axis++) {
            const o = axis ? az : ax;
            const d = axis ? dz : dx;
            const lo = (axis ? c.minZ : c.minX) - pad;
            const hi = (axis ? c.maxZ : c.maxX) + pad;
            if (Math.abs(d) < 1e-6) {
              if (o < lo || o > hi) t1 = -1;
            } else {
              const u = (lo - o) / d;
              const v = (hi - o) / d;
              t0 = Math.max(t0, Math.min(u, v));
              t1 = Math.min(t1, Math.max(u, v));
            }
          }
          if (t0 < t1) return true;
        } else if (c.r >= thick) {
          const u = ((c.x - ax) * dx + (c.z - az) * dz) / (len * len);
          if (u <= 0 || u >= 1) continue;
          const ex = ax + dx * u - c.x;
          const ez = az + dz * u - c.z;
          const r = c.r + pad;
          if (ex * ex + ez * ez < r * r) return true;
        }
      }
    }
    return false;
  }

  /** How much of a standing body can be seen from a point: 0, 1/3, 2/3 or 1. */
  function exposure(ax, az, bx, bz, halfWidth = 0.26) {
    const d = Math.hypot(bx - ax, bz - az) || 1;
    const nx = (-(bz - az) / d) * halfWidth;
    const nz = ((bx - ax) / d) * halfWidth;
    let seen = 0;
    if (!blocked(ax, az, bx, bz)) seen++;
    if (!blocked(ax, az, bx + nx, bz + nz)) seen++;
    if (!blocked(ax, az, bx - nx, bz - nz)) seen++;
    return seen / 3;
  }

  /** Nearest trunk wide enough to stand behind, within `reach`. Returns the collider or null. */
  function cover(x, z, reach, minR = 0.2, accept = null) {
    const list = world.colliders;
    let best = null;
    let bestD = reach;
    const x0 = cellOf(x - reach);
    const x1 = cellOf(x + reach);
    const z0 = cellOf(z - reach);
    const z1 = cellOf(z + reach);
    for (let cz = z0; cz <= z1; cz++)
      for (let cx = x0; cx <= x1; cx++) {
        const cell = cells[cz * N + cx];
        for (let k = 0; k < cell.length; k++) {
          const c = list[cell[k]];
          if (c.type === 'box' || c.r < minR || c.r > 1.2) continue;
          const d = Math.hypot(c.x - x, c.z - z);
          if (d < bestD && (!accept || accept(c))) {
            bestD = d;
            best = c;
          }
        }
      }
    return best;
  }

  sync();
  return { sync, push, blocked, exposure, cover };
}

/** Footprints: one every metre and a bit, oldest overwritten. */
export function createTrail(size = 90, gap = 1.3) {
  const xs = new Float32Array(size);
  const zs = new Float32Array(size);
  const ts = new Float32Array(size).fill(-1e9);
  let head = 0;
  let count = 0;
  let lx = 1e9;
  let lz = 1e9;
  return {
    drop(x, z, t, faint) {
      if (Math.hypot(x - lx, z - lz) < gap) return;
      lx = x;
      lz = z;
      // Crouching barely disturbs the leaves: those prints go cold early
      xs[head % size] = x;
      zs[head % size] = z;
      ts[head % size] = faint ? t - 24 : t;
      head++;
      count = Math.min(size, count + 1);
    },
    /** Serial number of the freshest print within `reach` that is younger than `age` seconds; -1 if none. */
    find(x, z, t, reach, age) {
      for (let s = head - 1; s >= head - count; s--) {
        const i = s % size;
        if (t - ts[i] > age) continue;
        if (Math.hypot(xs[i] - x, zs[i] - z) < reach) return s;
      }
      return -1;
    },
    has: (s) => s >= head - count && s < head,
    x: (s) => xs[s % size],
    z: (s) => zs[s % size],
    clear() {
      head = count = 0;
      lx = lz = 1e9;
      ts.fill(-1e9);
    },
  };
}
