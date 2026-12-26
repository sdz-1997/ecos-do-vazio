import * as THREE from 'three';

/** Tileable GLSL recipes for every PBR surface. All colours are linear. */
const RECIPES = {
  // Forest floor: damp soil under a mat of dead needles and twigs
  litter: [1024, 0.05, /* glsl */ `
    float height(vec2 uv) {
      float h = 0.32 + pfbm(uv, vec2(5.0), 1.0) * 0.45;
      h += strokes(uv, vec2(22.0), 0.42, 0.045, 3.0).x * 0.10;
      h += strokes(uv, vec2(34.0), 0.46, 0.05, 7.0).x * 0.10;
      h += strokes(uv, vec2(52.0), 0.48, 0.06, 11.0).x * 0.12;
      vec2 tw = strokes(uv, vec2(5.0), 0.40, 0.022, 31.0);
      h += tw.x * 0.22;
      vec3 w = pworley(uv, vec2(17.0), 5.0);
      h += smoothstep(0.32, 0.0, w.x) * step(0.8, w.z) * 0.2;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = pfbm(uv, vec2(3.0), 40.0) + 0.5;
      vec3 soil = mix(vec3(0.020, 0.014, 0.009), vec3(0.045, 0.030, 0.018), n);
      vec2 a = strokes(uv, vec2(22.0), 0.42, 0.045, 3.0);
      vec2 b = strokes(uv, vec2(34.0), 0.46, 0.05, 7.0);
      vec2 c = strokes(uv, vec2(52.0), 0.48, 0.06, 11.0);
      vec2 tw = strokes(uv, vec2(5.0), 0.40, 0.022, 31.0);
      vec3 col = soil;
      col = mix(col, mix(vec3(0.085, 0.045, 0.020), vec3(0.15, 0.085, 0.035), c.y), c.x * 0.85);
      col = mix(col, mix(vec3(0.07, 0.035, 0.017), vec3(0.19, 0.11, 0.045), b.y), b.x * 0.9);
      col = mix(col, mix(vec3(0.10, 0.06, 0.028), vec3(0.055, 0.06, 0.025), a.y), a.x * 0.9);
      col = mix(col, vec3(0.075, 0.058, 0.044), tw.x);
      return vec4(col, 0.96 - 0.18 * (1.0 - cav) - 0.12 * smoothstep(0.6, 0.2, n));
    }`],

  moss: [1024, 0.055, /* glsl */ `
    float height(vec2 uv) {
      float h = 0.42 + pfbm(uv, vec2(4.0), 2.0) * 0.7;
      vec3 w = pworley(uv, vec2(26.0), 8.0);
      h += (1.0 - w.x) * 0.16;
      h += pfbm(uv, vec2(48.0), 9.0) * 0.28;
      h += strokes(uv, vec2(26.0), 0.4, 0.04, 13.0).x * 0.07;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(5.0), 60.0) * 1.4 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.020, 0.032, 0.010), vec3(0.060, 0.082, 0.020), n);
      col = mix(col, vec3(0.095, 0.105, 0.030), smoothstep(0.5, 0.9, h) * 0.65);
      vec2 s = strokes(uv, vec2(26.0), 0.4, 0.04, 13.0);
      col = mix(col, vec3(0.13, 0.075, 0.032), s.x * step(0.45, s.y) * 0.8);
      return vec4(col, 0.94);
    }`],

  mud: [1024, 0.04, /* glsl */ `
    float height(vec2 uv) {
      float h = 0.36 + pfbm(uv, vec2(4.0), 3.0) * 0.55;
      vec3 w = pworley(uv, vec2(9.0), 4.0);
      h += smoothstep(0.34, 0.08, w.x) * step(0.55, w.z) * 0.26;
      vec3 w2 = pworley(uv, vec2(30.0), 14.0);
      h += smoothstep(0.42, 0.05, w2.x) * step(0.6, w2.z) * 0.11;
      h += strokes(uv, vec2(18.0), 0.42, 0.04, 23.0).x * 0.05;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(3.0), 70.0) * 1.3 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.030, 0.021, 0.014), vec3(0.078, 0.056, 0.036), n);
      vec3 w = pworley(uv, vec2(9.0), 4.0);
      float peb = smoothstep(0.34, 0.24, w.x) * step(0.55, w.z);
      col = mix(col, mix(vec3(0.07, 0.07, 0.068), vec3(0.13, 0.12, 0.105), fract(w.z * 7.0)), peb);
      vec2 s = strokes(uv, vec2(18.0), 0.42, 0.04, 23.0);
      col = mix(col, vec3(0.11, 0.062, 0.028), s.x * 0.7);
      float wet = smoothstep(0.46, 0.24, h);
      col *= 1.0 - wet * 0.45;
      return vec4(col, mix(0.94, 0.46, wet));
    }`],

  rock: [1024, 0.09, /* glsl */ `
    float height(vec2 uv) {
      float h = 0.5 + pfbm(uv + pfbm(uv, vec2(3.0), 5.0) * 0.12, vec2(4.0), 6.0) * 0.75;
      h -= smoothstep(0.80, 1.05, pridge(uv, vec2(3.0), 16.0)) * 0.22;
      vec3 w = pworley(uv + pfbm(uv, vec2(6.0), 2.0) * 0.05, vec2(5.0), 9.0);
      h += (w.y - w.x) * 0.14 + w.z * 0.08;
      h += pfbm(uv, vec2(40.0), 12.0) * 0.12;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(3.0), 80.0) * 1.4 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.055, 0.058, 0.062), vec3(0.17, 0.168, 0.158), n * 0.6 + h * 0.4);
      float lichen = smoothstep(0.16, 0.34, pfbm(uv, vec2(7.0), 90.0)) * smoothstep(0.35, 0.6, h);
      col = mix(col, vec3(0.20, 0.215, 0.165), lichen * 0.55);
      col = mix(col, vec3(0.030, 0.042, 0.016), smoothstep(0.48, 0.30, h) * 0.75);
      return vec4(col, 0.9 - 0.22 * smoothstep(0.5, 0.2, h));
    }`],

  // Plated conifer bark, runs vertically along v
  bark: [1024, 0.10, /* glsl */ `
    float plates(vec2 uv) {
      vec2 q = uv + vec2(pfbm(uv, vec2(5.0, 3.0), 4.0) * 0.10, pfbm(uv, vec2(4.0), 6.0) * 0.06);
      vec3 w = pworley(q, vec2(11.0, 4.0), 7.0);
      return smoothstep(0.02, 0.30, w.y - w.x);
    }
    float height(vec2 uv) {
      float p = plates(uv);
      float h = 0.10 + p * 0.5;
      h += pfbm(uv, vec2(24.0, 5.0), 8.0) * 0.32 * p;
      h += pfbm(uv, vec2(48.0), 18.0) * 0.16;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(8.0, 3.0), 50.0) * 1.5 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.052, 0.037, 0.028), vec3(0.150, 0.118, 0.095), n * 0.55 + h * 0.5);
      col = mix(vec3(0.016, 0.010, 0.008), col, smoothstep(0.08, 0.42, h));
      float moss = smoothstep(0.12, 0.36, pfbm(uv, vec2(4.0), 33.0));
      col = mix(col, vec3(0.050, 0.066, 0.026), moss * 0.5);
      return vec4(col, 0.95);
    }`],

  // Barkless silvered dead wood: long vertical grain with splits
  deadwood: [512, 0.06, /* glsl */ `
    float height(vec2 uv) {
      float g = pfbm(uv + vec2(pfbm(uv, vec2(3.0, 2.0), 3.0) * 0.06, 0.0), vec2(26.0, 3.0), 4.0);
      float h = 0.5 + g * 0.7;
      float cr = smoothstep(0.86, 1.06, pridge(uv, vec2(8.0, 1.0), 9.0));
      return h - cr * 0.42;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(5.0, 2.0), 30.0) * 1.5 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.060, 0.054, 0.048), vec3(0.185, 0.172, 0.155), n * 0.5 + h * 0.5);
      return vec4(mix(vec3(0.014, 0.011, 0.009), col, smoothstep(0.12, 0.4, h)), 0.9);
    }`],

  // Weathered planks: 6 boards per tile, grain along u
  planks: [1024, 0.055, /* glsl */ `
    const float N = 6.0;
    float board(vec2 uv, out float id, out vec2 l) {
      float r = floor(uv.y * N);
      float off = hash12(vec2(r, 3.0));
      float x = fract(uv.x + off);
      float seg = step(0.5 + hash12(vec2(r, 5.0)) * 0.2, x);
      id = hash12(vec2(r * 2.0 + seg, 9.0));
      l = vec2(x, fract(uv.y * N));
      float ends = min(abs(x - (0.5 + hash12(vec2(r, 5.0)) * 0.2)), min(x, 1.0 - x));
      float gap = min(min(l.y, 1.0 - l.y) / N, ends);
      return smoothstep(0.0015, 0.0075, gap);
    }
    float height(vec2 uv) {
      float id; vec2 l; float b = board(uv, id, l);
      vec2 k = vec2(0.2 + fract(id * 7.3) * 0.6, 0.5);
      float kd = length((l - k) * vec2(6.0, 1.0));
      float warp = exp(-kd * kd * 7.0) * step(0.45, id) * 0.6;
      float g = pfbm(vec2(uv.x, uv.y + warp * 0.05), vec2(3.0, 78.0), 5.0 + floor(id * 20.0));
      float h = 0.55 + g * 0.55 + (id - 0.5) * 0.14 - (l.y - 0.5) * (id - 0.5) * 0.25;
      h -= smoothstep(0.94, 1.08, pridge(uv, vec2(2.0, 22.0), 15.0)) * 0.3;
      vec2 nl = vec2(abs(l.x - 0.03) * 1.0, abs(abs(l.y - 0.5) - 0.28) / N);
      h -= smoothstep(0.005, 0.0035, length(nl)) * 0.18;
      return mix(0.05, h, b);
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float id; vec2 l; float b = board(uv, id, l);
      float n = clamp(pfbm(uv, vec2(3.0, 9.0), 24.0) * 1.5 + 0.5, 0.0, 1.0);
      vec3 warm = mix(vec3(0.070, 0.042, 0.024), vec3(0.165, 0.105, 0.062), h);
      vec3 grey = mix(vec3(0.062, 0.055, 0.047), vec3(0.165, 0.150, 0.130), h);
      vec3 col = mix(warm, grey, clamp(n * 0.8 + id * 0.35, 0.0, 1.0)) * (0.68 + id * 0.6);
      vec2 nl = vec2(abs(l.x - 0.03), abs(abs(l.y - 0.5) - 0.28) / N);
      float nail = smoothstep(0.0055, 0.004, length(nl));
      col = mix(col, vec3(0.045, 0.026, 0.018), nail);
      col = mix(col, vec3(0.05, 0.03, 0.02), smoothstep(0.02, 0.0, abs(nl.y)) * smoothstep(0.03, 0.0, nl.x) * 0.5);
      return vec4(col * mix(0.12, 1.0, b), 0.86 - nail * 0.25);
    }`],

  shingles: [1024, 0.09, /* glsl */ `
    float cell(vec2 uv, out float id, out vec2 l) {
      vec2 p = vec2(10.0, 9.0);
      vec2 x = uv * p;
      float r = floor(x.y);
      x.x += mod(r, 2.0) * 0.5 + (hash12(vec2(mod(r, 9.0), 2.0)) - 0.5) * 0.2;
      float c = mod(floor(x.x), p.x);
      id = hash12(vec2(c, mod(r, p.y)) + 4.0);
      l = fract(x);
      float e = min(l.x, 1.0 - l.x);
      return smoothstep(0.015, 0.06, e);
    }
    float height(vec2 uv) {
      float id; vec2 l; float s = cell(uv, id, l);
      float lower = 0.04 + id * 0.12;
      float h = 0.25 + (1.0 - l.y) * 0.5 + id * 0.12;
      h *= mix(0.55, 1.0, s) * smoothstep(lower - 0.03, lower + 0.02, l.y) + 0.0;
      h += pfbm(uv, vec2(60.0, 9.0), 6.0) * 0.16;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float id; vec2 l; cell(uv, id, l);
      vec3 col = mix(vec3(0.040, 0.036, 0.033), vec3(0.115, 0.104, 0.092), id * 0.7 + h * 0.3);
      float moss = smoothstep(0.02, 0.30, pfbm(uv, vec2(4.0), 44.0) + (l.y < 0.3 ? 0.10 : 0.0));
      col = mix(col, vec3(0.048, 0.068, 0.022), moss * 0.8);
      return vec4(col * smoothstep(0.05, 0.3, h), 0.92);
    }`],

  // Irregular dry-stone masonry
  masonry: [1024, 0.10, /* glsl */ `
    vec3 cells(vec2 uv) {
      vec2 q = uv + vec2(pfbm(uv, vec2(5.0), 3.0), pfbm(uv, vec2(5.0), 8.0)) * 0.05;
      vec2 p = vec2(5.0, 8.0);
      vec2 x = q * p; float r = floor(x.y);
      x.x += mod(r, 2.0) * 0.5 + (hash12(vec2(mod(r, p.y), 1.0)) - 0.5) * 0.4;
      vec2 l = fract(x);
      float id = hash12(vec2(mod(floor(x.x), p.x), mod(r, p.y)) + 6.0);
      float e = min(min(l.x, 1.0 - l.x) * 1.5, min(l.y, 1.0 - l.y));
      return vec3(e, id, l.y);
    }
    float height(vec2 uv) {
      vec3 c = cells(uv);
      float body = smoothstep(0.02, 0.17, c.x);
      float h = 0.12 + body * (0.42 + c.y * 0.22);
      h += pfbm(uv, vec2(12.0), 9.0) * 0.38 * body + pfbm(uv, vec2(50.0), 5.0) * 0.12;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      vec3 c = cells(uv);
      float n = clamp(pfbm(uv, vec2(7.0), 20.0) * 1.5 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.060, 0.062, 0.064), vec3(0.185, 0.178, 0.162), n * 0.5 + c.y * 0.5);
      float moss = smoothstep(0.05, 0.32, pfbm(uv, vec2(3.0), 55.0) + (1.0 - smoothstep(0.02, 0.14, c.x)) * 0.12);
      col = mix(col, vec3(0.040, 0.056, 0.020), moss * 0.72);
      return vec4(mix(vec3(0.018, 0.016, 0.013), col, smoothstep(0.0, 0.1, c.x)), 0.9);
    }`],

  // Pale, translucent, veined skin
  skin: [512, 0.022, /* glsl */ `
    float height(vec2 uv) {
      float h = 0.5 + pfbm(uv, vec2(7.0), 3.0) * 0.38;
      vec3 w = pworley(uv, vec2(38.0), 4.0);
      h -= smoothstep(0.10, 0.0, w.y - w.x) * 0.10;
      h += smoothstep(0.93, 1.06, pridge(uv, vec2(3.0), 12.0)) * 0.24;
      return h + pfbm(uv, vec2(18.0, 60.0), 8.0) * 0.18;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(4.0), 31.0) * 1.6 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.23, 0.205, 0.180), vec3(0.42, 0.385, 0.345), n);
      float vein = smoothstep(0.90, 1.05, pridge(uv, vec2(3.0), 12.0));
      col = mix(col, vec3(0.13, 0.115, 0.145), vein * 0.75);
      float bruise = smoothstep(0.10, 0.36, pfbm(uv, vec2(3.0), 47.0));
      col = mix(col, vec3(0.155, 0.075, 0.075), bruise * 0.6);
      float dirt = smoothstep(0.04, 0.34, pfbm(uv, vec2(6.0, 4.0), 71.0));
      col = mix(col, vec3(0.050, 0.038, 0.028), dirt * 0.62);
      return vec4(col, 0.52 + dirt * 0.3);
    }`],

  // Desiccated flesh stretched over tendon
  flesh: [512, 0.06, /* glsl */ `
    float height(vec2 uv) {
      float f = pfbm(uv + vec2(pfbm(uv, vec2(3.0), 2.0) * 0.12, 0.0), vec2(18.0, 3.0), 5.0);
      float h = 0.5 + f * 0.8;
      vec3 w = pworley(uv, vec2(7.0), 6.0);
      h -= smoothstep(0.25, 0.0, w.x) * step(0.6, w.z) * 0.35;
      return h + pfbm(uv, vec2(44.0), 7.0) * 0.14;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(5.0), 28.0) * 1.6 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.062, 0.030, 0.022), vec3(0.200, 0.120, 0.085), n * 0.6 + h * 0.4);
      vec3 w = pworley(uv, vec2(7.0), 6.0);
      col = mix(col, vec3(0.055, 0.008, 0.006), smoothstep(0.3, 0.05, w.x) * step(0.6, w.z));
      return vec4(col, 0.72 - smoothstep(0.5, 0.2, h) * 0.3);
    }`],

  cloth: [512, 0.035, /* glsl */ `
    float height(vec2 uv) {
      vec2 w = uv * 150.0;
      float weave = 0.5 + 0.25 * (sin(w.x * 6.2831853) * sin(w.y * 6.2831853) + sin((w.x + w.y) * 6.2831853) * 0.6);
      float fold = pfbm(uv, vec2(8.0, 2.0), 3.0);
      return 0.35 + weave * 0.10 + fold * 0.75;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(4.0), 18.0) * 1.6 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.42), vec3(0.78), n * 0.5 + h * 0.4);
      float dirt = smoothstep(0.02, 0.35, pfbm(uv, vec2(5.0), 37.0));
      return vec4(mix(col, vec3(0.50, 0.40, 0.31) * 0.75, dirt * 0.7), 0.95);
    }`],

  rust: [512, 0.05, /* glsl */ `
    float height(vec2 uv) {
      float h = 0.55 + pfbm(uv, vec2(8.0), 3.0) * 0.45;
      vec3 w = pworley(uv, vec2(22.0), 5.0);
      h -= smoothstep(0.38, 0.05, w.x) * step(0.45, w.z) * 0.22;
      return h + pfbm(uv, vec2(50.0), 9.0) * 0.15;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(5.0), 28.0) * 1.8 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.070, 0.026, 0.012), vec3(0.235, 0.088, 0.032), n);
      float metal = smoothstep(0.58, 0.72, h);
      col = mix(col, vec3(0.20, 0.195, 0.19), metal * 0.65);
      return vec4(col, mix(0.92, 0.42, metal));
    }`],

  bone: [512, 0.03, /* glsl */ `
    float height(vec2 uv) {
      float h = 0.5 + pfbm(uv, vec2(9.0, 3.0), 4.0) * 0.4;
      vec3 w = pworley(uv, vec2(30.0), 6.0);
      h -= smoothstep(0.22, 0.02, w.x) * step(0.72, w.z) * 0.3;
      h -= smoothstep(0.95, 1.08, pridge(uv, vec2(4.0, 2.0), 7.0)) * 0.3;
      return h;
    }
    vec4 surface(vec2 uv, float h, float cav) {
      float n = clamp(pfbm(uv, vec2(4.0), 22.0) * 1.6 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.17, 0.135, 0.088), vec3(0.46, 0.415, 0.325), n * 0.6 + h * 0.4);
      return vec4(mix(vec3(0.05, 0.035, 0.022), col, smoothstep(0.15, 0.45, h)), 0.7);
    }`],
};

let cache = null;

/** `scale` shrinks every bake (used by weak devices and headless captures). */
export function bakeSurfaces(baker, scale = 1) {
  if (cache) return cache;
  cache = {};
  for (const key of Object.keys(RECIPES)) {
    const [size, strength, glsl] = RECIPES[key];
    cache[key] = baker.pbr(Math.max(128, Math.round(size * scale)), strength, glsl);
  }
  return cache;
}

export function getSurfaces() {
  if (!cache) throw new Error('Superfícies PBR ainda não foram geradas.');
  return cache;
}

/**
 * MeshStandardMaterial fed by a baked surface (roughness lives in map alpha).
 *
 * triplanar: scale in tiles/metre. Uses object-space (rest pose) coordinates, so
 * it needs no UVs and works on SDF meshes, skinned meshes and merged stonework.
 * space: 'world' projects static scenery in world space so adjacent props match.
 */
export function surfaceMaterial(key, opts = {}) {
  const { triplanar = 0, space = 'object', extend, normal = 1, ...params } = opts;
  const s = getSurfaces()[key];
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, ...params });
  if (!triplanar) {
    mat.map = s.map;
    mat.normalMap = s.normalMap;
    mat.normalScale.setScalar(normal);
  }
  const id = `${key}|${triplanar}|${space}|${normal}|${extend ? extend.key : ''}`;
  mat.customProgramCacheKey = () => id;
  mat.onBeforeCompile = (shader) => {
    if (triplanar) {
      shader.uniforms.tTriMap = { value: s.map };
      shader.uniforms.tTriNormal = { value: s.normalMap };
      const world = space === 'world';
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vTriPos; varying vec3 vTriN;`)
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          {
            vec4 tp = vec4(position, 1.0); vec3 tn = normal;
            ${
              world
                ? `#ifdef USE_INSTANCING
                   tp = instanceMatrix * tp; tn = mat3(instanceMatrix) * tn;
                   #endif
                   tp = modelMatrix * tp; tn = mat3(modelMatrix) * tn;`
                : ''
            }
            vTriPos = tp.xyz * ${triplanar.toFixed(4)}; vTriN = tn;
          }`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          varying vec3 vTriPos; varying vec3 vTriN;
          uniform sampler2D tTriMap; uniform sampler2D tTriNormal;
          vec4 triSample(sampler2D t, vec3 w) {
            return texture2D(t, vTriPos.zy) * w.x + texture2D(t, vTriPos.xz) * w.y + texture2D(t, vTriPos.xy) * w.z;
          }
          vec3 triW; vec4 triCol;`
        )
        .replace(
          '#include <map_fragment>',
          `triW = pow(abs(normalize(vTriN)), vec3(5.0)); triW /= (triW.x + triW.y + triW.z);
          triCol = triSample(tTriMap, triW);
          diffuseColor.rgb *= triCol.rgb;`
        )
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness * triCol.a;')
        .replace(
          '#include <normal_fragment_maps>',
          `{
            // Perturb the view normal with a derivative-free whiteout blend
            vec3 nn = normalize(vTriN);
            vec3 nx = texture2D(tTriNormal, vTriPos.zy).xyz * 2.0 - 1.0;
            vec3 ny = texture2D(tTriNormal, vTriPos.xz).xyz * 2.0 - 1.0;
            vec3 nz = texture2D(tTriNormal, vTriPos.xy).xyz * 2.0 - 1.0;
            vec3 d = vec3(0.0, nx.y, nx.x) * triW.x + vec3(ny.x, 0.0, ny.y) * triW.y + vec3(nz.x, nz.y, 0.0) * triW.z;
            // Carry the rest-space offset into view space through the surface derivatives,
            // which stays correct under skinning and instancing without tangents.
            vec3 dp1 = dFdx(vTriPos), dp2 = dFdy(vTriPos);
            vec3 dv1 = dFdx(-vViewPosition), dv2 = dFdy(-vViewPosition);
            float g11 = dot(dp1, dp1), g12 = dot(dp1, dp2), g22 = dot(dp2, dp2);
            float b1 = dot(d, dp1), b2 = dot(d, dp2);
            float det = g11 * g22 - g12 * g12;
            if (det > 1e-24) {
              vec3 v = (dv1 * (g22 * b1 - g12 * b2) + dv2 * (g11 * b2 - g12 * b1)) / det * ${triplanar.toFixed(4)};
              normal = normalize(normal + v * min(1.0, 1.6 / max(length(v), 1e-4)) * ${normal.toFixed(2)});
            }
          }`
        );
    } else {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        'float roughnessFactor = roughness * texture2D(map, vMapUv).a;'
      );
    }
    if (extend) extend.apply(shader);
  };
  return mat;
}
