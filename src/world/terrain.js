import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
import { clamp, lerp, smoothstep, fbm, ridgedFbm } from './noise.js';
import { getSurfaces } from '../render/surfaces.js';
import { atmo } from '../render/atmosphere.js';

const { SPAWN_POS: S, CABIN_POS: C, PORTAL_POS: P, LANDMARKS } = CONFIG;

export const GROUND_SIZE = 440;
const SEGS = 220;

function segDist(px, pz, ax, az, bx, bz) {
  const x = bx - ax;
  const z = bz - az;
  const t = clamp(((px - ax) * x + (pz - az) * z) / (x * x + z * z || 1), 0, 1);
  return Math.hypot(px - ax - x * t, pz - az - z * t);
}

/** Winding trails linking the cabin and portal to every landmark, so the forest reads as a place. */
const TRAILS = [
  [[0, 22], [-14, 25], [-34, 22]],
  [[0, 22], [16, 23], [38, 18]],
  [[0, -8], [-22, -4], [-40, -14], [-58, -18]],
  [[0, -8], [24, -10], [44, -20], [62, -26]],
  [[0, -34], [-10, -50], [-24, -64]],
  [[0, -34], [14, -56], [32, -78]],
  [[-34, 22], [-62, 34], [-92, 54]],
  [[38, 18], [64, 38], [88, 64]],
  [[-24, -64], [-56, -72], [-86, -88]],
  [[62, -26], [82, -56], [94, -92]],
];

export function trailDistance(x, z) {
  let d = 1e9;
  for (const t of TRAILS) for (let i = 0; i < t.length - 1; i++) d = Math.min(d, segDist(x, z, t[i][0], t[i][1], t[i + 1][0], t[i + 1][1]));
  return d;
}

/** Points every `gap` metres just beside the trails, alternating sides. */
export function trailPoints(gap) {
  const out = [];
  let side = 1;
  for (const t of TRAILS) {
    let left = gap * 0.45;
    for (let i = 0; i < t.length - 1; i++) {
      const [ax, az] = t[i];
      const [bx, bz] = t[i + 1];
      const l = Math.hypot(bx - ax, bz - az);
      while (left < l) {
        const k = left / l;
        out.push([ax + (bx - ax) * k - ((bz - az) / l) * 1.7 * side, az + (bz - az) * k + ((bx - ax) / l) * 1.7 * side]);
        side = -side;
        left += gap;
      }
      left -= l;
    }
  }
  return out;
}

const landmarkHeights = LANDMARKS.map((lm) => clamp(fbm(lm.x * 0.022 + 3.1, lm.z * 0.022 - 1.7, 3, 2.0, 0.5, 101) * 2.1 * 0.55, -0.35, 1.35));

/** Authoritative elevation shared by mesh, physics, props and creatures. */
export function getHeightAt(x, z) {
  let h = fbm(x * 0.02, z * 0.02, 4, 2.05, 0.5, 101) * 2.85;
  h += ridgedFbm(x * 0.036 + 7.2, z * 0.036 - 4.1, 2, 2.1, 0.5, 404) * 0.9 - 0.35;

  h = lerp(h, 0, 1 - smoothstep(6, 16, Math.hypot(x - S.x, z - S.z)));
  h = lerp(h, 0, 1 - smoothstep(7.5, 15.5, Math.hypot(x - C.x, z - C.z)));
  const dPortal = Math.hypot(x - P.x, z - P.z);
  h = lerp(h, 0, 1 - smoothstep(10.5, 22, dPortal));
  h = lerp(h, 0, 1 - smoothstep(3, 7.5, segDist(x, z, S.x, S.z + 2, C.x, C.z + 3)));
  h = lerp(h, 0, 1 - smoothstep(2.6, 7, segDist(x, z, C.x, C.z - 3.5, P.x, P.z + 6)));

  for (let i = 0; i < LANDMARKS.length; i++) {
    const lm = LANDMARKS[i];
    const d = Math.hypot(x - lm.x, z - lm.z);
    if (d < 13) h = lerp(h, landmarkHeights[i], 1 - smoothstep(6.0, 12.5, d));
  }

  const warp = fbm(x * 0.035 + 11.4, z * 0.035 - 8.2, 2, 2.0, 0.5, 888) * 6.0;
  const edge = Math.max(Math.abs(x), Math.abs(z)) + warp * 0.5;
  if (edge > 108) {
    const t = smoothstep(108, 139, edge);
    h += t * t * 21 * (0.72 + 0.58 * ridgedFbm(x * 0.055, z * 0.055, 3, 2.0, 0.5, 909));
  }

  if (Math.abs(x - C.x) < 3.55 && z > C.z - 3.05 && z < C.z + 5.75) {
    h = Math.max(h, 0.06 * (1 - smoothstep(C.z + 5.15, C.z + 5.75, z)));
  }
  if (dPortal < 7.8) h = Math.max(h, 0.08 * (1 - smoothstep(7.1, 7.8, dPortal)));
  return h;
}

/** Same surface, continued as mountains outside the playable bowl. */
export function visualHeight(x, z) {
  const h = getHeightAt(x, z);
  const e = Math.hypot(x, z);
  if (e < 140) return h;
  const t = smoothstep(140, 215, e);
  return h + t * (16 + 34 * ridgedFbm(x * 0.014 + 3.0, z * 0.014, 4, 2.1, 0.5, 77));
}

export function createTerrain() {
  const n = SEGS + 1;
  const geo = new THREE.PlaneGeometry(GROUND_SIZE, GROUND_SIZE, SEGS, SEGS);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  const height = new Float32Array(n * n * 4);
  for (let i = 0; i < p.count; i++) {
    const y = visualHeight(p.getX(i), p.getZ(i));
    p.setY(i, y);
    height[i * 4] = y;
    height[i * 4 + 3] = 1;
  }
  geo.computeVertexNormals();

  // Vertex heights double as a GPU lookup so leaves sit exactly on the triangles
  const half = new Uint16Array(n * n * 4);
  for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat(height[i]);
  const heightTex = new THREE.DataTexture(half, n, n, THREE.RGBAFormat, THREE.HalfFloatType);
  heightTex.magFilter = heightTex.minFilter = THREE.LinearFilter;
  heightTex.needsUpdate = true;

  // Mask: R path, G clearing/ash, B fallen leaves, A vegetation density
  const M = 512;
  const span = CONFIG.WORLD_SIZE;
  const mask = new Uint8Array(M * M * 4);
  for (let j = 0; j < M; j++) {
    for (let i = 0; i < M; i++) {
      const x = ((i + 0.5) / M - 0.5) * span;
      const z = ((j + 0.5) / M - 0.5) * span;
      const w = fbm(x * 0.22, z * 0.22, 2, 2.0, 0.5, 611) * 1.3;
      const main = Math.min(segDist(x, z, S.x, S.z + 2, C.x, C.z + 4), segDist(x, z, C.x, C.z - 3.5, P.x, P.z + 5.5));
      let path = 1 - smoothstep(0.55, 1.75, main + w);
      path = Math.max(path, (1 - smoothstep(0.3, 1.4, trailDistance(x, z) + w * 0.9)) * 0.85);
      let clear = 1 - smoothstep(6.5, 11, Math.hypot(x - P.x, z - P.z) + w);
      for (const lm of LANDMARKS) clear = Math.max(clear, (1 - smoothstep(2.0, 6.0, Math.hypot(x - lm.x, z - lm.z) + w)) * 0.85);
      const cabin = Math.abs(x - C.x) < 3.9 && z > C.z - 3.4 && z < C.z + 5.6;
      const yard = 1 - smoothstep(4.5, 8, Math.hypot((x - C.x) * 0.9, z - C.z - 1) + w);
      const moss = smoothstep(-0.12, 0.42, fbm(x * 0.055, z * 0.055, 3, 2.0, 0.5, 512));
      let veg = (1 - path) * (1 - clear * 0.9) * (1 - yard * 0.8) * (0.45 + 0.55 * moss);
      if (cabin) veg = 0;
      const o = (j * M + i) * 4;
      mask[o] = clamp(Math.max(path, yard * 0.6), 0, 1) * 255;
      mask[o + 1] = clamp(clear, 0, 1) * 255;
      // Leaves drift thick against the edges of the path and thin out where feet pass
      const drift = 0.55 + 0.6 * fbm(x * 0.31 + 5, z * 0.31, 2, 2.0, 0.5, 717) + 0.3 * smoothstep(0.05, 0.6, path) * (1 - path);
      mask[o + 2] = cabin ? 0 : clamp(drift * (1 - path * 0.80) * (1 - clear * 0.45) + 0.06, 0.05, 1) * 255;
      mask[o + 3] = clamp(veg, 0, 1) * 255;
    }
  }
  const maskTex = new THREE.DataTexture(mask, M, M);
  maskTex.magFilter = maskTex.minFilter = THREE.LinearFilter;
  maskTex.needsUpdate = true;

  const s = getSurfaces();
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  mat.customProgramCacheKey = () => 'ecos-ground';
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, {
      uTime: atmo.uTime,
      uCorruption: atmo.uCorruption,
      tMask: { value: maskTex },
      tA: { value: s.litter.map }, tAn: { value: s.litter.normalMap },
      tB: { value: s.moss.map }, tBn: { value: s.moss.normalMap },
      tC: { value: s.mud.map }, tCn: { value: s.mud.normalMap },
      tD: { value: s.rock.map }, tDn: { value: s.rock.normalMap },
    });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vG; varying vec3 vGn;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = position; vGn = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
        varying vec3 vG; varying vec3 vGn;
        uniform float uTime; uniform float uCorruption; uniform sampler2D tMask;
        uniform sampler2D tA; uniform sampler2D tAn; uniform sampler2D tB; uniform sampler2D tBn;
        uniform sampler2D tC; uniform sampler2D tCn; uniform sampler2D tD; uniform sampler2D tDn;
        float gh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float gn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }
        vec4 gAlb; vec3 gNor; float gCrack;`
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `{
          vec2 p = vG.xz;
          vec4 m = texture2D(tMask, p / ${span.toFixed(1)} + 0.5);
          float slope = 1.0 - normalize(vGn).y;
          float broad = gn(p * 0.045) * 0.6 + gn(p * 0.21) * 0.4;
          // Two rotated scales cross-faded by noise hide the tiling
          vec2 u1 = p * 0.62, u2 = mat2(0.76, 0.65, -0.65, 0.76) * p * 0.51 + 7.3;
          float mixer = smoothstep(0.38, 0.62, gn(p * 0.35 + 9.0)), moss = smoothstep(0.42, 0.78, gn(p * 0.10 + 40.0) * 0.7 + broad * 0.3);
          vec4 a = mix(texture2D(tA, u1), texture2D(tA, u2), mixer);
          vec4 an = mix(texture2D(tAn, u1), texture2D(tAn, u2), mixer);
          vec4 b = texture2D(tB, u2 * 1.25), bn = texture2D(tBn, u2 * 1.25);
          vec4 c = texture2D(tC, u1 * 0.95), cn = texture2D(tCn, u1 * 0.95);
          vec4 d = texture2D(tD, u2 * 0.75), dn = texture2D(tDn, u2 * 0.75);
          // Height-aware blending: leaves fill hollows, stones poke through
          vec4 w = vec4(1.0, moss * (1.0 - m.r), 0.0, 0.0);
          w.z = m.r * 2.2; w.w = smoothstep(0.16, 0.42, slope + (broad - 0.5) * 0.2) * 1.8 + m.g * 0.35;
          vec4 hts = vec4(an.a, bn.a, cn.a, dn.a) + w * 1.1 - step(w, vec4(0.01)) * 9.0;
          float top = max(max(hts.x, hts.y), max(hts.z, hts.w)) - 0.22;
          w = max(hts - top, 0.0); w /= (w.x + w.y + w.z + w.w);
          gAlb = a * w.x + b * w.y + c * w.z + d * w.w;
          gNor = (an * w.x + bn * w.y + cn * w.z + dn * w.w).xyz * 2.0 - 1.0;
          gAlb.rgb *= 0.55 + 0.80 * broad;
          float ash = m.g * smoothstep(0.35, 0.75, gn(p * 0.8) * 0.5 + broad * 0.6);
          gAlb.rgb = mix(gAlb.rgb, vec3(0.085, 0.082, 0.080) * (0.6 + broad), ash * 0.6);
          // Standing water in the lowest hollows
          float wet = smoothstep(0.62, 0.30, cn.a) * smoothstep(0.56, 0.70, gn(p * 0.16 + 3.0)) * m.r;
          gAlb.rgb *= 1.0 - wet * 0.55; gAlb.a = mix(gAlb.a, 0.16, wet); gNor.xy *= 1.0 - wet * 0.8;
          diffuseColor.rgb = gAlb.rgb;

          float corr = clamp(uCorruption, 0.0, 1.0); gCrack = 0.0;
          if (corr > 0.16) {
            vec2 q = p + vec2(gn(p * 0.9), gn(p * 0.9 + 31.0)) * 1.4;
            float r1 = abs(gn(q * 0.16) - 0.5), r2 = abs(gn(q * 0.42 + 5.0) - 0.5);
            float dp = length(p - vec2(${P.x.toFixed(1)}, ${P.z.toFixed(1)}));
            float reach = smoothstep(24.0 + corr * 130.0, 0.0, dp) * smoothstep(0.18, 0.8, corr);
            float wd = 0.006 + 0.020 * corr;
            float line = smoothstep(wd, 0.0, r1) + 0.55 * smoothstep(wd * 0.8, 0.0, r2) * smoothstep(0.12, 0.0, r1);
            float glow = smoothstep(wd * 6.0, 0.0, r1);
            gCrack = (line * 1.9 + glow * 0.10) * reach * (0.75 + 0.25 * sin(uTime * 2.0 - dp * 0.2));
            diffuseColor.rgb *= 1.0 - clamp(glow * reach, 0.0, 0.85);
          }
        }`
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gAlb.a;')
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `{
          vec3 N = normalize(vGn);
          vec3 T = normalize(vec3(1.0, 0.0, 0.0) - N * N.x), B = cross(T, N);
          vec3 wn = normalize(T * gNor.x + B * gNor.y + N * max(gNor.z, 0.2));
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += mix(vec3(0.95, 0.24, 0.04), vec3(0.85, 0.09, 0.045), smoothstep(0.6, 1.0, uCorruption)) * gCrack;`
      );
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  return { mesh, heightTex, maskTex, maskSpan: span, size: GROUND_SIZE };
}
