/**
 * Offline sound synthesis. Everything here is plain sample maths with no Web Audio,
 * so it runs in a worker (or Node) and each sound can be as detailed as it needs to be.
 *
 * The recipes model causes, not tones: grit grains under a boot, stick-slip friction in
 * timber, a glottis driving a throat, a chopper disc driving a horn.
 */
export const RATE = 44100;
const TAU = Math.PI * 2;

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const buf = (sec) => new Float32Array(Math.ceil(sec * RATE));
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const range = (r, a, b) => a + (b - a) * r();

/** Piecewise curve: curve([[t, v], ...]) -> f(t), eased between points. */
export function curve(points) {
  return (t) => {
    if (t <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) {
      const [t1, v1] = points[i];
      if (t < t1) {
        const [t0, v0] = points[i - 1];
        return v0 + (v1 - v0) * smooth(0, 1, (t - t0) / (t1 - t0));
      }
    }
    return points[points.length - 1][1];
  };
}

/** Smooth random signal around 0..1 changing `hz` times per second; loops over `period` seconds if given. */
export function wander(r, hz, period = 0) {
  const n = period ? Math.max(2, Math.round(period * hz)) : 4096;
  const step = period ? n / period : hz;
  const v = Array.from({ length: n }, () => r());
  return (t) => {
    const x = t * step;
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return v[((i % n) + n) % n] * (1 - u) + v[(((i + 1) % n) + n) % n] * u;
  };
}

export function white(sec, r) {
  const o = buf(sec);
  for (let i = 0; i < o.length; i++) o[i] = r() * 2 - 1;
  return o;
}

export function pink(sec, r) {
  const o = buf(sec);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0;
  for (let i = 0; i < o.length; i++) {
    const w = r() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856;
    b4 = 0.55 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.016898;
    o[i] = (b0 + b1 + b2 + b3 + b4 + b5 + w * 0.5362) * 0.16;
  }
  return o;
}

/** Zero-delay state-variable filter. `f` may be a number or f(t); stays stable while swept. */
export function filt(x, mode, f, q = 0.707) {
  const o = new Float32Array(x.length);
  const moving = typeof f === 'function';
  const k = 1 / q;
  let g = 0, a1 = 0, a2 = 0, a3 = 0, s1 = 0, s2 = 0;
  for (let i = 0; i < x.length; i++) {
    if (i === 0 || (moving && (i & 15) === 0)) {
      const fc = clamp(moving ? f(i / RATE) : f, 10, RATE * 0.46);
      g = Math.tan((Math.PI * fc) / RATE);
      a1 = 1 / (1 + g * (g + k));
      a2 = g * a1;
      a3 = g * a2;
    }
    const v3 = x[i] - s2;
    const v1 = a1 * s1 + a2 * v3;
    const v2 = s2 + a2 * s1 + a3 * v3;
    s1 = 2 * v1 - s1;
    s2 = 2 * v2 - s2;
    o[i] = mode === 'lp' ? v2 : mode === 'bp' ? v1 * k : x[i] - k * v1 - v2;
  }
  return o;
}

export function shape(x, env) {
  for (let i = 0; i < x.length; i++) x[i] *= env(i / RATE);
  return x;
}

export function add(dst, src, at = 0, gain = 1) {
  const o = Math.round(at * RATE);
  const n = Math.min(src.length, dst.length - o);
  for (let i = Math.max(0, -o); i < n; i++) dst[o + i] += src[i] * gain;
  return dst;
}

export function drive(x, amount) {
  const n = 1 / Math.tanh(amount);
  for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * amount) * n;
  return x;
}

/** Resonant body: every mode is [hz, seconds to -60 dB, gain]. */
export function modal(x, modes, out = new Float32Array(x.length)) {
  for (const [hz, t60, gain] of modes) {
    if (hz > RATE * 0.45) continue;
    const rad = Math.exp(-6.91 / (t60 * RATE));
    const a1 = 2 * rad * Math.cos((TAU * hz) / RATE);
    const a2 = -rad * rad;
    const b = gain * (1 - rad) * 2;
    let y1 = 0, y2 = 0, x2 = 0, x1 = 0;
    for (let i = 0; i < x.length; i++) {
      const y = b * (x[i] - x2) + a1 * y1 + a2 * y2;
      x2 = x1; x1 = x[i];
      y2 = y1; y1 = y;
      out[i] += y;
    }
  }
  return out;
}

const decay = (t60, attack = 0.001) => (t) => (t < attack ? t / attack : Math.exp((-6.91 * (t - attack)) / t60));

/** Peak-normalise after removing DC, with short fades so nothing clicks at its edges. */
export function finish(x, peak = 0.9, fade = 0.004) {
  const y = filt(x, 'hp', 22, 0.7);
  let m = 1e-9;
  for (let i = 0; i < y.length; i++) m = Math.max(m, Math.abs(y[i]));
  const n = Math.max(1, Math.round(fade * RATE));
  for (let i = 0; i < y.length; i++) {
    y[i] *= (peak / m) * Math.min(1, i / Math.min(n, 40), (y.length - 1 - i) / n);
  }
  return y;
}

/** Turn a take into a seamless loop by folding its tail over its head (equal power). */
export function loop(x, fold = 1.5) {
  const f = Math.round(fold * RATE);
  const n = x.length - f;
  const o = x.slice(0, n);
  for (let i = 0; i < f; i++) {
    const a = (i / f) * Math.PI * 0.5;
    o[i] = x[i] * Math.sin(a) + x[n + i] * Math.cos(a);
  }
  return o;
}

/** First `sec` seconds of a sound, faded so it does not stop dead. */
function part(x, sec) {
  const o = x.slice(0, Math.floor(sec * RATE));
  const n = o.length;
  for (let i = 0; i < n; i++) o[i] *= Math.min(1, (n - i) / (n * 0.45));
  return o;
}

/** The weight of an impact: a body tone that drops as the blow is absorbed. */
function thump(hz, len, drop = 0.9) {
  const o = buf(len * 1.3);
  let ph = 0;
  for (let i = 0; i < o.length; i++) {
    const t = i / RATE;
    ph += (TAU * hz * (1 + drop * Math.exp(-t * 55))) / RATE;
    o[i] = Math.sin(ph) * decay(len, 0.002)(t);
  }
  return o;
}

function level(x, rms) {
  let s = 0;
  for (let i = 0; i < x.length; i++) s += x[i] * x[i];
  const g = rms / Math.sqrt(s / x.length + 1e-12);
  for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * g * 0.9) / 0.9;
  return x;
}

/** Many tiny impacts with a power-law spread of sizes: grit, embers, paper, bone. */
function grains(out, r, { count, at, f, q = 2.5, len = [0.0004, 0.002], gain = 1, skew = 3 }) {
  for (let k = 0; k < count; k++) {
    const t = at(r);
    const g = gain * Math.pow(r(), skew) * (r() < 0.5 ? -1 : 1);
    const fc = range(r, f[0], f[1]);
    const w = TAU * fc / RATE;
    const d = Math.exp(-1 / (range(r, len[0], len[1]) * RATE * q));
    const start = Math.floor(t * RATE);
    let e = g, ph = r() * TAU;
    for (let i = start; i < out.length && Math.abs(e) > 1e-5; i++) {
      if (i >= 0) out[i] += e * Math.sin(ph) * (0.7 + 0.6 * r());
      ph += w; e *= d;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Ground and timber
// ---------------------------------------------------------------------------

export function stepDirt(seed) {
  const r = rng(seed);
  const o = buf(0.42);
  const toe = range(r, 0.085, 0.125);
  for (const [at, g] of [[0.002, 1], [toe, 0.55]]) {
    const hit = shape(white(0.2, r), decay(range(r, 0.03, 0.05), 0.003));
    const thump = filt(hit, 'lp', range(r, 95, 135), 1.3);
    add(o, thump, at, 9 * g);
    add(o, filt(shape(white(0.2, r), decay(0.09, 0.008)), 'bp', range(r, 320, 520), 0.8), at, 0.85 * g);
  }
  // Soil compresses under the heel, then litter shears as the foot rolls off
  grains(o, r, { count: 210, at: (q) => 0.004 + Math.pow(q(), 1.7) * 0.11, f: [900, 5200], gain: 0.5 });
  grains(o, r, { count: 170, at: (q) => toe + (q() + q()) * 0.075, f: [1500, 8200], gain: 0.42 });
  grains(o, r, { count: 7, at: (q) => toe + q() * 0.13, f: [700, 2400], len: [0.0006, 0.0016], gain: 0.7, skew: 2 });
  return finish(filt(o, 'lp', 8200), 0.85, 0.05);
}

const PLANK = [[78, 0.16, 1], [131, 0.2, 0.9], [204, 0.15, 0.75], [318, 0.12, 0.55], [467, 0.09, 0.4], [702, 0.07, 0.28], [1130, 0.05, 0.18], [1890, 0.03, 0.1]];
const detune = (modes, r, k = 0.05, scale = 1) => modes.map(([f, t, g]) => [f * scale * (1 + (r() - 0.5) * 2 * k), t * range(r, 0.8, 1.25), g * range(r, 0.6, 1.2)]);

/** Stick-slip friction: a train of irregular slips ringing the timber it happens in. */
function stickSlip(sec, r, rate, modes, env) {
  const ex = buf(sec);
  let t = 0.005;
  while (t < sec - 0.02) {
    const g = range(r, 0.45, 1) * env(t);
    const i = Math.floor(t * RATE);
    const w = Math.floor(range(r, 6, 26));
    for (let k = 0; k < w && i + k < ex.length; k++) ex[i + k] += g * (1 - k / w) * (r() * 0.7 + 0.5);
    t += (1 / Math.max(3, rate(t))) * range(r, 0.72, 1.3);
  }
  return modal(ex, modes);
}

export function creak(seed, scale = 1) {
  const r = rng(seed);
  const sec = range(r, 0.9, 1.9);
  const peak = range(r, 55, 120);
  const rate = curve([[0, peak * 0.3], [sec * 0.35, peak], [sec * 0.6, peak * 0.62], [sec * 0.8, peak * 0.9], [sec, 14]]);
  const env = curve([[0, 0], [sec * 0.12, 0.7], [sec * 0.5, 1], [sec * 0.8, 0.55], [sec, 0]]);
  const modes = detune([[410, 0.05, 0.6], [690, 0.06, 1], [1060, 0.045, 0.9], [1580, 0.035, 0.6], [2350, 0.025, 0.4], [3400, 0.018, 0.22]], r, 0.12, scale);
  return finish(stickSlip(sec + 0.15, r, rate, modes, env), 0.7, 0.05);
}

export function stepWood(seed) {
  const r = rng(seed);
  const o = buf(0.55);
  const modes = detune(PLANK, r, 0.08);
  const ex = buf(0.55);
  for (const [at, g, len] of [[0.002, 1, 0.006], [range(r, 0.09, 0.13), 0.42, 0.009]]) {
    add(ex, filt(shape(white(0.05, r), decay(len, 0.0008)), 'lp', 2600), at, g);
  }
  modal(ex, modes, o);
  let m = 0;
  for (const v of o) m = Math.max(m, Math.abs(v));
  for (let i = 0; i < o.length; i++) o[i] /= m;
  grains(o, r, { count: 60, at: (q) => 0.003 + q() * 0.17, f: [1200, 5200], gain: 0.09 });
  if (r() < 0.45) add(o, part(creak(seed + 91, 0.8), 0.45), 0.06, 0.13);
  return finish(o, 0.85, 0.08);
}

export function branchSnap(seed) {
  const r = rng(seed);
  const o = buf(0.7);
  const n = 3 + Math.floor(r() * 4);
  let t = 0.004;
  for (let k = 0; k < n; k++) {
    const hit = shape(white(0.12, r), decay(range(r, 0.004, 0.012), 0.0002));
    const big = k === 1 ? 1 : range(r, 0.15, 0.5);
    add(o, modal(hit, detune([[520, 0.05, 1], [1240, 0.04, 1], [2300, 0.025, 0.8], [4100, 0.015, 0.6]], r, 0.2)), t, big * 9);
    add(o, hit, t, big * 0.5);
    t += range(r, 0.012, 0.09);
  }
  grains(o, r, { count: 120, at: (q) => 0.05 + Math.pow(q(), 2) * 0.5, f: [1100, 6000], gain: 0.16 });
  return finish(o, 0.85, 0.1);
}

// ---------------------------------------------------------------------------
// Beds (stereo loops)
// ---------------------------------------------------------------------------

export function windBed(seed) {
  const sec = 21, fold = 3;
  const gr = rng(seed);
  const gustA = wander(gr, 0.33, sec);
  const gustB = wander(gr, 1.4, sec);
  const gust = (t) => clamp(gustA(t) * 0.8 + gustB(t) * 0.3 - 0.08, 0, 1);
  return [0, 1].map((ch) => {
    const r = rng(seed + 7 + ch * 31);
    const lag = ch * 0.35; // the gust crosses the head from left to right
    const g = (t) => gust((t - lag + sec) % sec);
    const n = pink(sec + fold, r);
    const n2 = white(sec + fold, r);
    const o = shape(filt(n, 'lp', (t) => 110 + g(t) * 260, 0.7), (t) => 0.16 + g(t) * 0.5);
    add(o, shape(filt(n, 'bp', (t) => 260 + g(t) * 430, 0.9), (t) => 0.3 + Math.pow(g(t), 1.5) * 1.9));
    // Needles: hiss that only wakes once the gust is strong enough to shake them
    const flutter = wander(r, 9);
    add(o, shape(filt(filt(n2, 'hp', 1500), 'lp', (t) => 2600 + g(t) * 4200, 0.6), (t) => 0.012 + Math.pow(g(t), 2.2) * (0.20 + 0.16 * flutter(t))));
    add(o, shape(filt(filt(n, 'bp', (t) => 520 + g(t) * 330 + ch * 40, 14), 'bp', (t) => 520 + g(t) * 330 + ch * 40, 6), (t) => Math.pow(g(t), 3) * 0.7));
    return level(filt(loop(o, fold), 'hp', 70), 0.13);
  });
}

export function nightBed(seed) {
  const sec = 18;
  const L = buf(sec), R = buf(sec);
  const r = rng(seed);
  const place = (src, t, pan, g) => {
    const n = L.length, o = Math.floor(t * RATE);
    const l = Math.cos(pan * Math.PI * 0.5) * g, rr = Math.sin(pan * Math.PI * 0.5) * g;
    const itd = Math.floor((pan - 0.5) * 26);
    for (let i = 0; i < src.length; i++) {
      L[(o + i + Math.max(0, itd) + n) % n] += src[i] * l;
      R[(o + i + Math.max(0, -itd) + n) % n] += src[i] * rr;
    }
  };
  // Field crickets: 3-4 wing strokes per chirp, each singer with its own pitch and patience
  for (let c = 0; c < 9; c++) {
    const f = range(r, 3900, 5100), pan = r(), g = Math.pow(range(r, 0.16, 0.8), 2);
    const period = sec / Math.round(sec / range(r, 0.42, 0.95));
    const strokes = 3 + Math.floor(r() * 2);
    const rest = wander(r, 0.35, sec);
    for (let t = r() * period; t < sec; t += period) {
      if (rest(t) < 0.32) continue;
      const chirp = buf(0.024 * strokes + 0.03);
      for (let s = 0; s < strokes; s++) {
        const st = Math.floor(s * 0.0225 * RATE);
        for (let i = 0; i < 0.016 * RATE; i++) {
          const u = i / (0.016 * RATE);
          const e = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.7)), 2) * (0.55 + 0.2 * s);
          chirp[st + i] += e * Math.sin(TAU * (f - 260 * u) * (i / RATE)) * (0.85 + 0.3 * r());
        }
      }
      place(chirp, t + (r() - 0.5) * 0.03, pan, g);
      place(filt(chirp, 'lp', 3600), t + 0.021 + r() * 0.01, 1 - pan * 0.8, g * 0.22);
    }
  }
  // Tree crickets far off: a soft trill, almost a texture
  for (const [f, pan] of [[2870, 0.22], [3120, 0.81]]) {
    const amp = wander(r, 0.4, sec);
    const o = buf(sec);
    let ph = 0;
    for (let i = 0; i < o.length; i++) {
      const t = i / RATE;
      ph += (TAU * (f + 14 * Math.sin(TAU * t * (5 / sec)))) / RATE;
      o[i] = Math.sin(ph) * Math.pow(0.5 + 0.5 * Math.sin((TAU * t * Math.round(47 * sec)) / sec), 2) * (0.25 + amp(t));
    }
    place(o, 0, pan, 0.03);
  }
  // Cururu toads by the well, low and pulsing
  for (const [t0, len, f, pan] of [[2.4, 3.6, 590, 0.12], [9.1, 4.8, 545, 0.18], [6.7, 2.2, 640, 0.9], [14.8, 2.5, 612, 0.86]]) {
    const o = buf(len);
    let ph = 0;
    for (let i = 0; i < o.length; i++) {
      const t = i / RATE;
      ph += (TAU * f) / RATE;
      const pulse = Math.pow(Math.max(0, Math.sin(TAU * t * 15.5)), 1.5);
      o[i] = (Math.sin(ph) + 0.3 * Math.sin(2 * ph + 0.4)) * pulse * smooth(0, 0.5, t) * smooth(len, len - 0.25, t);
    }
    place(filt(o, 'lp', 1100), t0, pan, 0.075);
  }
  return [level(L, 0.05), level(R, 0.05)];
}

export function fireBed(seed) {
  const sec = 11, fold = 1;
  const r = rng(seed);
  const flick = wander(r, 7);
  const swell = wander(r, 0.8, sec);
  const o = shape(filt(pink(sec + fold, r), 'lp', (t) => 220 + swell(t) * 420, 0.7), (t) => (0.4 + flick(t) * 0.8) * 0.5);
  add(o, shape(filt(white(sec + fold, r), 'bp', 3800, 0.5), (t) => 0.03 + 0.05 * swell(t)));
  const pops = buf(sec + fold);
  grains(pops, r, { count: 420, at: (q) => q() * (sec + fold), f: [600, 6500], len: [0.0005, 0.003], gain: 0.9, skew: 7 });
  for (let k = 0; k < 9; k++) {
    // A log splits: a knock followed by a spray of sparks
    const t = r() * sec;
    add(pops, modal(shape(white(0.1, r), decay(0.006, 0.0003)), detune([[340, 0.05, 1], [820, 0.04, 1], [1700, 0.03, 0.7]], r, 0.2)), t, 5);
    grains(pops, r, { count: 24, at: (q) => t + q() * q() * 0.35, f: [1800, 7000], gain: 0.3 });
  }
  add(o, pops, 0, 0.8);
  return level(filt(loop(o, fold), 'hp', 90), 0.07);
}

/** The Void: air pushed through a huge rusted structure. No pitch you could hum. */
export function voidBed(seed) {
  const sec = 24, fold = 3;
  return [0, 1].map((ch) => {
    const r = rng(seed + ch * 17);
    const src = pink(sec + fold, r);
    const o = buf(sec + fold);
    const modes = [31.3, 44.9, 58.1, 83.7, 97.3, 139, 187, 263, 341, 487, 733, 1019];
    modes.forEach((f, i) => {
      const a = wander(r, 0.16 + i * 0.03, sec);
      const bend = wander(r, 0.1, sec);
      const y = filt(src, 'bp', (t) => f * (0.97 + 0.06 * bend(t)) * (1 + ch * 0.006), 26 + i * 3);
      add(o, shape(y, (t) => Math.pow(a(t), 2.2)), 0, i < 3 ? 2.6 : 5.5 + i * 0.9);
    });
    const rumble = wander(r, 0.7, sec);
    add(o, shape(filt(src, 'lp', 75, 1), (t) => 0.35 + 0.7 * rumble(t)));
    const gr = stickSlip(sec + fold, r, (t) => 7 + 16 * rumble(t), [[118, 0.5, 1], [277, 0.4, 0.8], [619, 0.3, 0.45], [1370, 0.2, 0.2]], (t) => Math.pow(rumble(t), 4));
    add(o, gr, 0, 2.2);
    return level(filt(drive(loop(o, fold), 1.2), 'hp', 38), 0.15);
  });
}

export function portalBed(seed) {
  const sec = 12, fold = 1.5;
  return [0, 1].map((ch) => {
    const r = rng(seed + ch * 5);
    const n = pink(sec + fold, r);
    const spin = (t) => 0.5 + 0.5 * Math.sin(TAU * t * (8 / sec) + ch * Math.PI * 0.5);
    const o = shape(filt(n, 'lp', (t) => 150 + spin(t) * 420, 1.3), () => 0.9);
    add(o, shape(filt(n, 'bp', (t) => 420 + spin(t) * 900, 2.2), (t) => 0.8 + 2 * spin(t)));
    // Voices that are not there: noise pushed through open-mouthed formants
    const a = wander(r, 0.5, sec);
    for (const [f, q, g] of [[610, 18, 1.6], [980, 20, 1], [2450, 16, 0.4]]) {
      add(o, shape(filt(n, 'bp', (t) => f * (0.94 + 0.12 * a(t)), q), (t) => a(t) * a(t)), 0, g * 2.4);
    }
    return level(filt(loop(o, fold), 'hp', 50), 0.18);
  });
}

export function staticBed(seed) {
  const sec = 7, fold = 0.5;
  const r = rng(seed);
  const n = white(sec + fold, r);
  const gate = wander(r, 23);
  const tune = wander(r, 1.7, sec);
  const o = shape(filt(filt(n, 'hp', 500), 'lp', 5200), (t) => 0.25 + 0.75 * smooth(0.35, 0.6, gate(t)));
  grains(o, r, { count: 700, at: (q) => q() * (sec + fold), f: [700, 4200], gain: 2.2, skew: 4 });
  let ph = 0;
  for (let i = 0; i < o.length; i++) {
    const t = i / RATE;
    ph += (TAU * (500 + 2300 * Math.pow(tune(t), 2))) / RATE;
    o[i] += Math.sin(ph) * 0.14 * smooth(0.4, 0.8, tune(t + 1.3));
  }
  // Someone almost speaking under the noise
  const babble = voice({ sec: sec + fold, seed: seed + 3, f0: (t) => 105 + 30 * tune(t * 2), jitter: 0.03, breath: 0.3, formants: talk(rng(seed + 9), sec + fold), env: (t) => smooth(0.45, 0.6, tune(t * 1.9 + 2)) });
  add(o, filt(babble, 'bp', 1300, 0.8), 0, 0.5);
  return level(drive(loop(o, fold), 1.6), 0.13);
}

// ---------------------------------------------------------------------------
// Body and gear
// ---------------------------------------------------------------------------

export function heartbeat() {
  const r = rng(5);
  const o = buf(0.62);
  for (const [at, f, g, len] of [[0.01, 48, 1, 0.13], [0.235, 63, 0.72, 0.09]]) {
    const x = buf(0.3);
    let ph = 0;
    for (let i = 0; i < x.length; i++) {
      const t = i / RATE;
      ph += (TAU * f * (1 + 0.9 * Math.exp(-t * 45))) / RATE;
      x[i] = Math.sin(ph) * decay(len * 2.4, 0.007)(t);
    }
    add(x, filt(shape(white(0.3, r), decay(0.05, 0.004)), 'lp', 170, 1), 0, 1.6);
    add(o, x, at, g);
  }
  // Slight overload adds the overtones that let small speakers carry it
  return finish(filt(drive(o, 5), 'lp', 520), 0.9, 0.05);
}

export function breath(seed, inhale) {
  const r = rng(seed);
  const sec = inhale ? range(r, 0.5, 0.62) : range(r, 0.62, 0.8);
  const n = white(sec, r);
  const env = inhale ? curve([[0, 0], [sec * 0.6, 1], [sec * 0.86, 0.7], [sec, 0]]) : curve([[0, 0], [sec * 0.13, 1], [sec * 0.45, 0.5], [sec, 0]]);
  const flutter = wander(r, 26);
  const o = buf(sec);
  const F = inhale ? [[850, 5, 0.6], [1750, 6, 1], [3300, 5, 0.75], [5600, 3, 0.35]] : [[560, 4, 1], [1250, 5, 0.9], [2500, 5, 0.45], [4300, 3, 0.16]];
  for (const [f, q, g] of F) add(o, filt(n, 'bp', (t) => f * (inhale ? 0.92 + 0.2 * (t / sec) : 1.08 - 0.2 * (t / sec)), q), 0, g);
  add(o, filt(n, 'lp', 900), 0, 0.08);
  return finish(shape(filt(o, 'lp', inhale ? 5200 : 3600), (t) => env(t) * (0.75 + 0.4 * flutter(t))), 0.6, 0.03);
}

export function switchClick(on) {
  const r = rng(on ? 41 : 42);
  const o = buf(0.16);
  const body = [[430, 0.02, 0.8], [1480, 0.014, 0.8], [2350, 0.012, 1], [3900, 0.009, 0.9], [6100, 0.006, 0.6]];
  // Spring loads, then the contact lands
  for (const [at, g] of on ? [[0.002, 0.35], [0.031, 1]] : [[0.002, 0.8], [0.024, 0.4]]) {
    const hit = shape(white(0.05, r), decay(0.0022, 0.0001));
    add(o, modal(hit, detune(body, r, 0.1, on ? 1 : 0.9)), at, g * 8);
    add(o, hit, at, g * 0.12);
  }
  return finish(o, 0.7, 0.03);
}

export function swing(seed) {
  const r = rng(seed);
  const sec = 0.42;
  const c = range(r, 0.13, 0.17);
  const speed = (t) => Math.exp(-Math.pow((t - c) / 0.058, 2));
  const n = white(sec, r);
  // Vortex shedding: both pitch and loudness follow blade speed
  const o = shape(filt(n, 'bp', (t) => 240 + 1500 * speed(t), 2.2), (t) => Math.pow(speed(t), 1.6));
  add(o, shape(filt(n, 'bp', (t) => 700 + 3600 * speed(t), 5), (t) => Math.pow(speed(t), 3)), 0, 0.35);
  add(o, shape(filt(n, 'lp', 300), (t) => speed(t - 0.02)), 0, 0.6);
  return finish(o, 0.7, 0.05);
}

export function hitFlesh(seed) {
  const r = rng(seed);
  const o = buf(0.6);
  add(o, filt(shape(white(0.3, r), decay(0.07, 0.0015)), 'lp', (t) => 900 * Math.exp(-t * 30) + 110, 1.1), 0.002, 3.4);
  add(o, thump(range(r, 74, 92), 0.17), 0.002, 1.1);
  const wet = wander(r, 48);
  const slide = wander(r, 17);
  add(o, shape(filt(white(0.34, r), 'bp', (t) => 380 + 1500 * slide(t), 4), (t) => Math.pow(wet(t), 3) * decay(0.3, 0.012)(t)), 0.022, 1.15);
  grains(o, r, { count: 22, at: (q) => 0.004 + q() * 0.05, f: [900, 3400], len: [0.001, 0.003], gain: 0.8 });
  modal(shape(white(0.6, r), decay(0.004, 0.0002)), [[1870, 0.12, 0.12], [3240, 0.09, 0.1], [5150, 0.06, 0.07]], o);
  return finish(filt(drive(o, 1.8), 'lp', 6500), 0.95, 0.08);
}

const STEEL = [[617, 0.5, 0.5], [1093, 0.8, 0.7], [1871, 1.1, 1], [2963, 0.9, 0.85], [4337, 0.65, 0.6], [6151, 0.45, 0.4], [8237, 0.3, 0.25]];

export function bladeBreak() {
  const r = rng(77);
  const o = buf(1.9);
  const hit = shape(white(1.9, r), decay(0.005, 0.0001));
  modal(hit, detune(STEEL, r, 0.03), o);
  let m = 0;
  for (const v of o) m = Math.max(m, Math.abs(v));
  for (let i = 0; i < o.length; i++) o[i] = (o[i] / m) * 0.8;
  add(o, filt(shape(white(0.2, r), decay(0.03, 0.0003)), 'lp', 3200), 0, 1.1);
  // The broken half tumbles into the litter
  for (const [at, g] of [[0.46, 0.4], [0.61, 0.24], [0.7, 0.12]]) {
    const k = shape(white(0.5, r), decay(0.003, 0.0002));
    add(o, modal(k, detune(STEEL, r, 0.02, 1.62).map(([f, t, a]) => [f, t * 0.16, a])), at, g * 6);
    grains(o, r, { count: 50, at: (q) => at + q() * 0.09, f: [900, 5000], gain: 0.14 * g * 4 });
  }
  return finish(o, 0.9, 0.3);
}

export function sharpen() {
  const r = rng(301);
  const o = buf(2.1);
  for (const [at, len] of [[0.03, 0.5], [0.72, 0.46], [1.36, 0.6]]) {
    const n = white(len + 0.25, r);
    const env = (t) => smooth(0, 0.07, t) * smooth(len, len - 0.09, t);
    const chatter = wander(r, 170);
    const scrape = shape(filt(n, 'bp', (t) => 2700 + 2600 * (t / len), 1.4), (t) => env(t) * (0.45 + 0.8 * chatter(t)));
    add(o, scrape, at, 0.5);
    add(o, modal(scrape, detune(STEEL, r, 0.01)), at, 1.5);
    add(o, filt(scrape, 'lp', 900), at, 0.5);
  }
  return finish(o, 0.6, 0.15);
}

export function rustle(seed, paper) {
  const r = rng(seed);
  const sec = paper ? 0.7 : 0.45;
  const o = buf(sec);
  const move = wander(r, paper ? 15 : 11);
  const env = (t) => smooth(0, 0.04, t) * smooth(sec, sec * 0.45, t);
  add(o, shape(filt(white(sec, r), 'bp', paper ? 3900 : 1500, 0.6), (t) => env(t) * Math.pow(move(t), 2.2)), 0, paper ? 0.4 : 0.9);
  const bursts = Array.from({ length: paper ? 9 : 4 }, () => Math.pow(r(), 1.3) * sec * 0.8);
  grains(o, r, { count: paper ? 420 : 90, at: (q) => bursts[Math.floor(q() * bursts.length)] + q() * q() * 0.08, f: paper ? [1700, 9000] : [500, 2600], gain: paper ? 0.42 : 0.2 });
  if (!paper) add(o, filt(shape(white(0.1, r), decay(0.03, 0.002)), 'lp', 420), 0.05, 1.4);
  return finish(o, 0.6, 0.06);
}

export function metalGrab() {
  const r = rng(19);
  const o = buf(0.9);
  add(o, rustle(20, false), 0, 0.5);
  const k = shape(white(0.8, r), decay(0.003, 0.0002));
  add(o, modal(k, STEEL.map(([f, t, g]) => [f * 1.04, t * 0.35, g])), 0.11, 5);
  const n = white(0.3, r);
  add(o, modal(shape(filt(n, 'hp', 2500), (t) => smooth(0, 0.05, t) * smooth(0.3, 0.1, t)), STEEL.map(([f, t, g]) => [f, t * 0.4, g])), 0.17, 1.2);
  return finish(o, 0.65, 0.2);
}

// ---------------------------------------------------------------------------
// The other side
// ---------------------------------------------------------------------------

export function shard() {
  const r = rng(88);
  const o = buf(4.2);
  // Glass under tension: close, beating partials that never settle into a chord
  const partials = [[611, 2.4, 0.4], [1187, 3.2, 1], [1193.4, 3, 0.9], [1931, 2.6, 0.7], [1940, 2.2, 0.6], [2777, 2, 0.5], [3643, 1.5, 0.4], [5179, 1, 0.3], [7013, 0.6, 0.2]];
  const ring = modal(shape(white(3.4, r), decay(0.006, 0.0003)), partials);
  let m = 0;
  for (const v of ring) m = Math.max(m, Math.abs(v));
  const rev = buf(0.75);
  for (let i = 0; i < rev.length; i++) rev[i] = (ring[rev.length - 1 - i] / m) * Math.pow(i / rev.length, 2.4);
  add(o, rev, 0, 0.5);
  add(o, ring, 0.75, 0.75 / m);
  grains(o, r, { count: 90, at: (q) => 0.75 + q() * q() * 0.5, f: [3000, 9500], len: [0.002, 0.006], gain: 0.12 });
  add(o, filt(shape(white(1.4, r), decay(0.9, 0.01)), 'lp', 85, 1.4), 0.75, 3);
  return finish(o, 0.7, 0.4);
}

export function pulse() {
  const r = rng(9);
  const o = buf(3.4);
  const at = 0.16;
  // Air is dragged in, then the ground answers
  add(o, shape(filt(white(at, r), 'bp', (t) => 300 + 2400 * (t / at), 1.4), (t) => Math.pow(t / at, 3)), 0, 0.5);
  const boom = buf(2.4);
  let ph = 0;
  for (let i = 0; i < boom.length; i++) {
    const t = i / RATE;
    ph += (TAU * (27 + 60 * Math.exp(-t * 9))) / RATE;
    boom[i] = Math.sin(ph) * decay(2, 0.004)(t);
  }
  add(o, drive(boom, 2.4), at, 0.8);
  add(o, shape(filt(pink(3, r), 'lp', (t) => 140 + 3000 * Math.exp(-t * 2.4), 0.8), decay(2.6, 0.004)), at, 3.6);
  // The front combs through trunks on its way out
  for (let k = 0; k < 26; k++) {
    const t = Math.pow(r(), 0.8) * 1.7;
    const tick = modal(shape(white(0.12, r), decay(0.004, 0.0003)), detune([[330, 0.05, 1], [760, 0.04, 0.8], [1500, 0.02, 0.4]], r, 0.25));
    add(o, tick, at + 0.08 + t, 1.6 * Math.exp(-t * 1.5));
  }
  return finish(o, 0.95, 0.5);
}

export function rupture(seed, sec, stone) {
  const r = rng(seed);
  const o = buf(sec);
  const push = curve([[0, 0], [sec * 0.12, 0.8], [sec * 0.3, 0.45], [sec * 0.52, 1], [sec, 0]]);
  add(o, shape(filt(pink(sec, r), 'lp', (t) => 90 + 330 * push(t), 0.9), (t) => 1.7 * push(t)));
  const modes = stone
    ? [[92, 0.12, 1], [173, 0.1, 1], [340, 0.07, 0.8], [690, 0.05, 0.5], [1500, 0.03, 0.25]]
    : [[61, 0.8, 1], [97, 0.9, 1], [163, 0.8, 0.9], [283, 0.7, 0.8], [457, 0.5, 0.5], [811, 0.4, 0.3], [1429, 0.3, 0.15]];
  const speed = wander(r, 1.3);
  add(o, stickSlip(sec, r, (t) => (stone ? 26 : 13) + 60 * push(t) * speed(t), modes, push), 0, stone ? 11 : 16);
  if (stone) grains(o, r, { count: 900, at: (q) => q() * sec * 0.85, f: [300, 3200], len: [0.001, 0.004], gain: 0.5, skew: 4 });
  return finish(drive(o, 1.5), 0.9, sec * 0.2);
}

export function wound(seed) {
  const r = rng(seed);
  const o = buf(0.95);
  add(o, hitFlesh(seed + 1), 0, 0.9);
  const rip = wander(r, 130);
  add(o, shape(filt(white(0.25, r), 'bp', (t) => 1500 + 5000 * t, 0.9), (t) => (rip(t) > 0.45 ? 1 : 0.1) * smooth(0, 0.01, t) * smooth(0.25, 0.05, t)), 0.01, 0.6);
  add(o, breath(seed + 5, true), 0.27, 0.5);
  return finish(o, 0.95, 0.05);
}

// ---------------------------------------------------------------------------
// Throats
// ---------------------------------------------------------------------------

/** Slowly changing vowel targets, as if words were being formed. */
function talk(r, sec) {
  const V = [[730, 1090, 2440], [530, 1840, 2480], [270, 2290, 3010], [570, 840, 2410], [300, 870, 2240], [640, 1190, 2390]];
  const pts = [[], [], []];
  for (let t = 0; t < sec + 0.3; t += range(r, 0.09, 0.24)) {
    const v = V[Math.floor(r() * V.length)];
    for (let k = 0; k < 3; k++) pts[k].push([t, v[k]]);
  }
  return [[curve(pts[0]), 7, 1], [curve(pts[1]), 9, 0.7], [curve(pts[2]), 9, 0.35]];
}

/**
 * Source-filter voice. `rough` alternates pulse size (period doubling) and `jitter`
 * unsettles timing: that is what separates an animal from an organ pipe.
 */
export function voice({ sec, seed, f0, jitter = 0.02, rough = 0, breath: br = 0.2, formants, env, open = 0.62 }) {
  const r = rng(seed);
  const src = buf(sec);
  const tremor = wander(r, 31);
  const drift = wander(r, 5);
  let ph = 0, amp = 1, k = 0, per = 1, prev = 0;
  for (let i = 0; i < src.length; i++) {
    const t = i / RATE;
    ph += (f0(t) * per * (1 + (tremor(t) - 0.5) * jitter * 3 + (drift(t) - 0.5) * jitter * 4)) / RATE;
    if (ph >= 1) {
      ph -= 1;
      k++;
      per = 1 + (r() - 0.5) * 2 * jitter;
      amp = (k & 1 ? 1 - rough : 1) * (1 - r() * jitter * 4);
    }
    // Rosenberg glottal flow; its slope is what the throat hears
    const flow = ph < open ? 0.5 * (1 - Math.cos((Math.PI * ph) / open)) : ph < open + 0.16 ? Math.cos((Math.PI * (ph - open)) / 0.32) : 0;
    const buzz = (flow - prev) * amp * Math.min(14, 1300 / Math.max(f0(t), 30));
    prev = flow;
    src[i] = (buzz * (1 - br) + (r() * 2 - 1) * br * (0.25 + 0.75 * flow)) * env(t);
  }
  const o = buf(sec);
  for (const [f, q, g] of formants) add(o, filt(src, 'bp', f, q), 0, g);
  return o;
}

const wetEnv = (r, sec, hz) => {
  const w = wander(r, hz);
  return (t) => smooth(0, 0.05, t) * smooth(sec, sec * 0.72, t) * (0.55 + 0.6 * w(t));
};

export function rakeScream(seed) {
  const r = rng(seed);
  const sec = range(r, 1.15, 1.6);
  const top = range(r, 760, 980);
  const f0 = curve([[0, 260], [0.09, top * 0.8], [sec * 0.4, top], [sec * 0.62, top * 0.72], [sec * 0.75, top * 0.95], [sec, 170]]);
  const o = voice({ sec, seed, f0, jitter: 0.075, rough: 0.55, breath: 0.34, env: wetEnv(r, sec, 34), open: 0.45, formants: [[(t) => 900 + 380 * Math.sin((Math.PI * t) / sec), 4, 1], [(t) => 1750 + 500 * Math.sin((Math.PI * t) / sec), 5, 0.95], [3150, 5, 0.7], [4700, 4, 0.4]] });
  const low = voice({ sec, seed: seed + 1, f0: (t) => f0(t) * 0.247, jitter: 0.12, rough: 0.7, breath: 0.2, env: wetEnv(r, sec, 21), formants: [[420, 3, 1], [1100, 4, 0.7]] });
  add(o, low, 0.02, 0.8);
  return finish(drive(finish(o, 1), 2.6), 0.9, 0.12);
}

export function growl(seed, pitch = 52, dry = 0.2) {
  const r = rng(seed);
  const sec = range(r, 1.3, 2.1);
  const f0 = curve([[0, pitch * 0.7], [sec * 0.3, pitch], [sec * 0.7, pitch * 0.8], [sec, pitch * 0.5]]);
  const o = voice({ sec, seed, f0, jitter: 0.16, rough: 0.6, breath: dry, env: wetEnv(r, sec, 13), open: 0.35, formants: [[(t) => 340 + 120 * Math.sin(t * 3.1), 4, 1], [(t) => 900 + 240 * Math.sin(t * 2.3 + 1), 5, 0.7], [2300, 5, 0.3], [3500, 4, 0.12]] });
  return finish(filt(drive(finish(o, 1), 2), 'lp', 2900), 0.8, 0.2);
}

export function rasp(seed) {
  const r = rng(seed);
  const o = buf(2.9);
  add(o, voice({ sec: 1.25, seed, f0: curve([[0, 34], [1.25, 24]]), jitter: 0.2, rough: 0.4, breath: 0.72, env: curve([[0, 0], [0.35, 0.8], [1.05, 1], [1.25, 0]]), formants: [[620, 4, 0.8], [1550, 5, 1], [2900, 5, 0.6]] }), 0);
  add(o, voice({ sec: 1.45, seed: seed + 1, f0: curve([[0, 47], [1.45, 21]]), jitter: 0.22, rough: 0.5, breath: 0.5, env: curve([[0, 0], [0.12, 1], [0.7, 0.55], [1.45, 0]]), formants: [[430, 4, 1], [1020, 5, 0.85], [2350, 5, 0.35]] }), 1.4, 1.25);
  return finish(filt(drive(finish(o, 1), 1.7), 'lp', 4600), 0.75, 0.15);
}

export function laugh(seed) {
  const r = rng(seed);
  const o = buf(2.8);
  let t = 0.03, p = range(r, 250, 300), gap = 0.215;
  const n = 7 + Math.floor(r() * 3);
  for (let k = 0; k < n; k++) {
    const len = range(r, 0.09, 0.14);
    const f = p;
    add(o, voice({ sec: len + 0.05, seed: seed * 7 + k, f0: (x) => f * (1.13 - 1.6 * x), jitter: 0.035, rough: k > n - 4 ? 0.5 : 0.1, breath: 0.5, env: (x) => smooth(0, 0.02, x) * smooth(len + 0.05, 0.03, x), formants: [[560, 6, 1], [1900, 8, 0.8], [2650, 8, 0.5], [3900, 5, 0.25]] }), t, 1 - k * 0.05);
    t += gap * range(r, 0.85, 1.12);
    gap *= 1.035;
    p *= 0.945;
  }
  // Teeth meeting after the laugh runs out of air
  for (let k = 0; k < 6; k++) {
    add(o, modal(shape(white(0.06, r), decay(0.002, 0.0001)), detune([[1750, 0.014, 1], [2900, 0.011, 0.9], [4600, 0.007, 0.5]], r, 0.08)), t + 0.06 + k * range(r, 0.05, 0.075), 1.6);
  }
  return finish(filt(o, 'lp', 5600), 0.75, 0.1);
}

export function knifeDrag(seed) {
  const r = rng(seed);
  const sec = 1.5;
  const rate = curve([[0, 90], [0.5, 260], [1, 170], [sec, 60]]);
  const o = stickSlip(sec, r, rate, detune(STEEL, r, 0.02, 1.2), (t) => smooth(0, 0.2, t) * smooth(sec, 1, t));
  return finish(o, 0.5, 0.2);
}

/** Slender makes no sound of its own. This is what it does to yours. */
export function presence(seed) {
  const r = rng(seed);
  const sec = 3.6;
  const env = curve([[0, 0], [2.5, 1], [2.72, 0.9], [2.76, 0], [sec, 0]]);
  const o = buf(sec);
  let a = 0, b = 0;
  for (let i = 0; i < o.length; i++) {
    const t = i / RATE;
    a += (TAU * (43 + 5 * t)) / RATE;
    b += (TAU * (6900 + 90 * Math.sin(t * 2.2))) / RATE;
    o[i] = (Math.sin(a) + 0.7 * Math.sin(a * 1.057)) * 0.5 * env(t) + Math.sin(b) * 0.035 * env(t);
  }
  const tear = wander(r, 60);
  add(o, shape(filt(white(sec, r), 'bp', (t) => 700 + 1100 * t, 1.2), (t) => Math.pow(env(t), 2) * (tear(t) > 0.5 ? 1 : 0.12)), 0, 1.3);
  return finish(drive(o, 3.2), 0.8, 0.2);
}

/** Horn on a pole: resonant throat, thin bass, overdriven driver. */
function horn(x, grit = 3) {
  const o = buf(x.length / RATE);
  const y = drive(finish(x, 1), grit);
  for (const [f, q, g] of [[480, 2.2, 0.8], [870, 3.2, 1], [1480, 3.5, 0.8], [2300, 3.5, 0.5], [3400, 3, 0.22]]) add(o, filt(y, 'bp', f, q), 0, g);
  return o;
}

export function sirenWail(seed) {
  const r = rng(seed);
  const sec = 9;
  const f = curve([[0, 60], [2.9, 415], [4.6, 440], [5.4, 428], [sec, 95]]);
  const wow = wander(r, 3.1);
  const x = buf(sec);
  let a = 0, b = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / RATE;
    const hz = f(t) * (0.988 + 0.024 * wow(t));
    a = (a + hz / RATE) % 1;
    b = (b + (hz * 1.2) / RATE) % 1; // two port rings, 5:6, like a real civil-defence siren
    const chop = (p) => smooth(0, 0.12, p) - smooth(0.42, 0.62, p);
    x[i] = (chop(a) + 0.72 * chop(b) - 0.8) * smooth(0, 1.6, t) * smooth(sec, 5.6, t);
  }
  add(x, shape(white(sec, r), (t) => 0.05 * smooth(0, 2, t) * smooth(sec, 6, t)));
  return finish(horn(x, 2.2), 0.9, 0.6);
}

export function sirenSpeak(seed) {
  const r = rng(seed);
  const sec = 4.4;
  const tune = wander(r, 6);
  const x = voice({ sec, seed, f0: (t) => 92 + 46 * tune(t), jitter: 0.02, breath: 0.12, formants: talk(r, sec), env: (t) => smooth(0.3, 0.42, tune(t * 1.3 + 4)) * smooth(0, 0.2, t) * smooth(sec, sec - 0.5, t) });
  finish(x, 1).forEach((v, i) => (x[i] = v));
  // Two alarm tones cut across the voice and drop out
  for (let i = 0; i < x.length; i++) {
    const t = i / RATE;
    const on = (t > 0.25 && t < 0.62) || (t > 2.05 && t < 2.9 && tune(t * 3) > 0.35);
    if (on) x[i] = x[i] * 0.2 + 0.4 * (Math.sin(TAU * 853 * t) + Math.sin(TAU * 960 * t));
  }
  add(x, staticBed(seed + 2).subarray(0, x.length), 0, 0.7);
  return finish(horn(x, 4), 0.85, 0.2);
}

export function heavyStep(seed) {
  const r = rng(seed);
  const o = buf(1.3);
  add(o, filt(shape(white(1.1, r), decay(0.5, 0.006)), 'lp', (t) => 50 + 240 * Math.exp(-t * 14), 1.4), 0, 5);
  add(o, stepDirt(seed + 2), 0.01, 0.6);
  add(o, part(creak(seed + 4, 0.55), 0.95), 0.25, 0.22);
  add(o, thump(44, 0.5), 0.003, 0.9);
  return finish(drive(o, 1.6), 0.95, 0.3);
}

export function owl(seed) {
  const r = rng(seed);
  const o = buf(3.4);
  for (const [at, len, f] of [[0.05, 0.28, 395], [0.62, 0.16, 410], [0.88, 0.16, 408], [1.35, 0.62, 388], [2.3, 0.45, 372]]) {
    const x = buf(len);
    let ph = 0;
    for (let i = 0; i < x.length; i++) {
      const t = i / RATE, u = t / len;
      ph += (TAU * f * (0.95 + 0.07 * Math.sin(Math.PI * u))) / RATE;
      x[i] = (Math.sin(ph) + 0.16 * Math.sin(2 * ph) + 0.05 * Math.sin(3 * ph)) * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 1.5);
    }
    add(x, shape(filt(white(len, r), 'bp', f * 1.4, 3), (t) => Math.sin((Math.PI * t) / len)), 0, 0.12);
    add(o, x, at);
  }
  return finish(o, 0.6, 0.1);
}

// ---------------------------------------------------------------------------
// Rooms
// ---------------------------------------------------------------------------

/** Trunks answer first, one by one; the hills answer later, as a dark wash. */
export function forestRoom(seed) {
  return [0, 1].map((ch) => {
    const r = rng(seed + ch * 101);
    const sec = 2.6;
    const o = buf(sec);
    for (let k = 0; k < 70; k++) {
      const t = 0.012 + Math.pow(r(), 1.6) * 0.42;
      const w = 2 + Math.floor(t * 60);
      const g = (Math.exp(-t * 7) * range(r, 0.3, 1) * (r() < 0.5 ? -1 : 1)) / Math.sqrt(w);
      const i0 = Math.floor(t * RATE);
      for (let i = 0; i < w; i++) o[i0 + i] += g;
    }
    add(o, shape(filt(white(sec, r), 'lp', (t) => 400 + 4200 * Math.exp(-t * 3.2), 0.6), (t) => 0.10 * smooth(0.01, 0.12, t) * Math.exp(-t * 2.5)));
    add(o, shape(filt(white(sec, r), 'lp', 700), (t) => 0.07 * Math.exp(-Math.pow((t - 0.85) / 0.22, 2))));
    return finish(o, 0.6, 0.2);
  });
}

export function cabinRoom(seed) {
  return [0, 1].map((ch) => {
    const r = rng(seed + ch * 13);
    const o = shape(filt(white(0.5, r), 'lp', (t) => 900 + 5200 * Math.exp(-t * 16), 0.6), (t) => Math.exp(-t * 17));
    for (let k = 0; k < 14; k++) o[Math.floor(range(r, 0.003, 0.03) * RATE)] += range(r, -1.4, 1.4);
    return finish(o, 0.6, 0.1);
  });
}

/** Loudest 125 ms as a small speaker would carry it, in dB. The mix is set from this. */
export function loudness(x) {
  const y = filt(filt(x, 'hp', 420, 0.5), 'lp', 9000, 0.5);
  const w = Math.min(y.length, Math.floor(0.125 * RATE));
  let sum = 0, top = 1e-12;
  for (let i = 0; i < y.length; i++) {
    sum += y[i] * y[i] - (i >= w ? y[i - w] * y[i - w] : 0);
    if (i >= w - 1) top = Math.max(top, sum / w);
  }
  return 10 * Math.log10(top);
}

const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));

/** Everything the game plays. Values are arrays of takes; a take is mono or [left, right]. */
export const RECIPES = {
  switchOn: () => [switchClick(true)],
  switchOff: () => [switchClick(false)],
  forestRoom: () => [forestRoom(1)],
  cabinRoom: () => [cabinRoom(2)],
  stepDirt: () => many(8, (i) => stepDirt(100 + i * 7)),
  stepWood: () => many(6, (i) => stepWood(200 + i * 7)),
  wind: () => [windBed(11)],
  night: () => [nightBed(12)],
  heart: () => [heartbeat()],
  rustle: () => many(2, (i) => rustle(30 + i, false)),
  metal: () => [metalGrab()],
  paper: () => many(2, (i) => rustle(50 + i, true)),
  swing: () => many(3, (i) => swing(60 + i)),
  hit: () => many(3, (i) => hitFlesh(70 + i * 3)),
  wound: () => many(2, (i) => wound(80 + i * 9)),
  breathIn: () => many(3, (i) => breath(90 + i, true)),
  breathOut: () => many(3, (i) => breath(95 + i, false)),
  creak: () => many(4, (i) => creak(400 + i * 3)),
  treeCreak: () => many(3, (i) => creak(430 + i * 3, 0.42)),
  snap: () => many(3, (i) => branchSnap(450 + i)),
  owl: () => [owl(460)],
  fire: () => [fireBed(13)],
  pulse: () => [pulse()],
  shard: () => [shard()],
  broken: () => [bladeBreak()],
  sharpen: () => [sharpen()],
  static: () => [staticBed(14)],
  growl: () => many(3, (i) => growl(500 + i * 5, 46 + i * 9)),
  scream: () => many(3, (i) => rakeScream(520 + i * 5)),
  rasp: () => many(2, (i) => rasp(540 + i * 5)),
  laugh: () => many(2, (i) => laugh(560 + i * 5)),
  knife: () => many(2, (i) => knifeDrag(580 + i)),
  presence: () => [presence(590)],
  siren: () => [sirenWail(600)],
  sirenSpeak: () => many(2, (i) => sirenSpeak(610 + i * 4)),
  heavyStep: () => many(2, (i) => heavyStep(620 + i * 6)),
  void: () => [voidBed(15)],
  rupture: () => many(2, (i) => rupture(640 + i, 5.5, false)),
  portalOpen: () => [rupture(650, 6.5, true)],
  portal: () => [portalBed(16)],
};
