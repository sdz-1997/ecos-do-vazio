// Deterministic PRNG and 2D procedural noise utilities for Ecos do Vazio.
// Zero per-call allocations in hot terrain/noise paths.

export function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Deterministic 32-bit seeded PRNG (Mulberry32).
 * Returns a function yielding floats in [0, 1).
 */
export function mulberry32(seed = 1337) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministic 2D integer hash returning float in [0, 1).
 */
export function hash2D(ix, iz, seed = 1337) {
  let h = Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263) + Math.imul(seed | 0, 1442695041);
  h = (h ^ (h >>> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function gradDot(ix, iz, dx, dz, seed) {
  const h = hash2D(ix, iz, seed);
  const angle = h * Math.PI * 2;
  return Math.cos(angle) * dx + Math.sin(angle) * dz;
}

/**
 * Smooth 2D value noise in [0, 1].
 */
export function valueNoise2D(x, z, seed = 1337) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const u = fade(fx);
  const v = fade(fz);

  const a = hash2D(ix, iz, seed);
  const b = hash2D(ix + 1, iz, seed);
  const c = hash2D(ix, iz + 1, seed);
  const d = hash2D(ix + 1, iz + 1, seed);

  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

/**
 * Smooth 2D gradient noise in approximately [-1, 1].
 */
export function gradNoise2D(x, z, seed = 1337) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const u = fade(fx);
  const v = fade(fz);

  const n00 = gradDot(ix, iz, fx, fz, seed);
  const n10 = gradDot(ix + 1, iz, fx - 1, fz, seed);
  const n01 = gradDot(ix, iz + 1, fx, fz - 1, seed);
  const n11 = gradDot(ix + 1, iz + 1, fx - 1, fz - 1, seed);

  return lerp(lerp(n00, n10, u), lerp(n01, n11, u), v);
}

/**
 * Fractal Brownian Motion using gradient noise, normalized roughly to [-1, 1].
 */
export function fbm(x, z, octaves = 4, lacunarity = 2.0, gain = 0.5, seed = 1337) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;

  for (let i = 0; i < octaves; i++) {
    sum += gradNoise2D(x * freq, z * freq, seed + i * 97) * amp;
    norm += amp;
    freq *= lacunarity;
    amp *= gain;
  }
  return norm > 0 ? sum / norm : 0;
}

/**
 * Ridged multifractal noise in [0, 1] useful for cliff silhouettes and rock strata.
 */
export function ridgedFbm(x, z, octaves = 3, lacunarity = 2.05, gain = 0.5, seed = 2027) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;

  for (let i = 0; i < octaves; i++) {
    const n = 1.0 - Math.abs(gradNoise2D(x * freq, z * freq, seed + i * 131));
    sum += n * n * amp;
    norm += amp;
    freq *= lacunarity;
    amp *= gain;
  }
  return norm > 0 ? sum / norm : 0;
}

/**
 * Bound noise generator sharing a fixed seed.
 */
export function createNoise2D(seed = 1337) {
  return {
    seed,
    value(x, z) {
      return valueNoise2D(x, z, seed);
    },
    grad(x, z) {
      return gradNoise2D(x, z, seed);
    },
    fbm(x, z, octaves = 4, lacunarity = 2.0, gain = 0.5) {
      return fbm(x, z, octaves, lacunarity, gain, seed);
    },
    ridge(x, z, octaves = 3, lacunarity = 2.05, gain = 0.5) {
      return ridgedFbm(x, z, octaves, lacunarity, gain, seed + 690);
    },
  };
}
