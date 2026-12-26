import * as THREE from 'three';
import { composeSurfaces } from './assets.js';

/** Tileable GLSL recipes for what no photograph covers (skin, cloth, bone). Linear colours. */
const RECIPES = {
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
  composeSurfaces(baker, scale, cache);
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
