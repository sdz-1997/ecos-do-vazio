import * as THREE from 'three';
import { surfaceMaterial } from '../render/surfaces.js';
import { meshSDF } from '../render/geo.js';
import { atmo } from '../render/atmosphere.js';

/**
 * Creature sculpting kit. A body is assembled from SDF flesh plus hard parts
 * (teeth, claws, horns, cloth) into ONE skinned geometry, so each creature costs
 * a single draw call however detailed it is.
 *
 * Every vertex carries colour + aSurf = (glow, roughness, texture amount, sway).
 */

const hash = (x, y, z) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
/** Smooth 3D value noise in [-1, 1]. */
export function noise3(x, y, z) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  let fx = x - xi;
  let fy = y - yi;
  let fz = z - zi;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  fz = fz * fz * (3 - 2 * fz);
  let r = 0;
  for (let c = 0; c < 8; c++) {
    const a = c & 1;
    const b = (c >> 1) & 1;
    const d = c >> 2;
    r += hash(xi + a, yi + b, zi + d) * (a ? fx : 1 - fx) * (b ? fy : 1 - fy) * (d ? fz : 1 - fz);
  }
  return r * 2 - 1;
}

export const mix = (a, b, t) => a + (b - a) * t;
export const step01 = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/** Bone table: name -> [x, y, z, parentName]; positions are rest-pose world space. */
export function makeSkeleton(defs) {
  const names = Object.keys(defs);
  const index = {};
  names.forEach((n, i) => (index[n] = i));
  const instantiate = () => {
    const by = {};
    const bones = names.map((n) => {
      const [x, y, z, parent] = defs[n];
      const b = new THREE.Bone();
      b.name = n;
      if (parent) {
        const p = defs[parent];
        b.position.set(x - p[0], y - p[1], z - p[2]);
        by[parent].add(b);
      } else b.position.set(x, y, z);
      b.userData.rest = b.position.clone();
      by[n] = b;
      return b;
    });
    return { bones, by };
  };
  return { names, index, defs, count: names.length, instantiate };
}

export function createSculpt(skel) {
  const chunks = [];

  function push(g, paint, weigh) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const count = p.count;
    const col = new Float32Array(count * 3);
    const surf = new Float32Array(count * 4);
    let si = g.attributes.skinIndex?.array;
    let sw = g.attributes.skinWeight?.array;
    if (!si || weigh) {
      si = new Uint16Array(count * 4);
      sw = new Float32Array(count * 4);
    }
    for (let i = 0; i < count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const c = paint(x, y, z, n.getX(i), n.getY(i), n.getZ(i));
      col.set([c[0], c[1], c[2]], i * 3);
      surf.set([c[3] ?? 0, c[4] ?? 1, c[5] ?? 1, c[6] ?? 0], i * 4);
      if (weigh) {
        const w = weigh(x, y, z);
        let sum = 0;
        for (let k = 0; k < Math.min(4, w.length); k++) sum += w[k][1];
        for (let k = 0; k < Math.min(4, w.length); k++) {
          si[i * 4 + k] = skel.index[w[k][0]];
          sw[i * 4 + k] = w[k][1] / (sum || 1);
        }
      }
    }
    const idx = g.index ? g.index.array : Uint32Array.from({ length: count }, (_, i) => i);
    chunks.push({ pos: p.array, nor: n.array, col, surf, si, sw, idx, count });
    return api;
  }

  const api = {
    /** SDF flesh. prims use bone NAMES. */
    flesh(prims, min, max, cell, paint, { detail = null, soft = 0.09 } = {}) {
      const list = prims.map((p) => ({ ...p, bone: skel.index[p.bone] ?? 0 }));
      return push(meshSDF(list, min, max, cell, { detail, bones: skel.count, soft }), paint);
    },
    /** Rigid or function-weighted hard part. */
    part(g, bone, paint) {
      return push(g, typeof paint === 'function' ? paint : () => paint, typeof bone === 'function' ? bone : () => [[bone, 1]]);
    },
    build() {
      let nv = 0;
      let ni = 0;
      for (const c of chunks) {
        nv += c.count;
        ni += c.idx.length;
      }
      const make = (T, k, s) => {
        const a = new T(nv * s);
        let o = 0;
        for (const c of chunks) {
          a.set(c[k], o);
          o += c.count * s;
        }
        return a;
      };
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(make(Float32Array, 'pos', 3), 3));
      g.setAttribute('normal', new THREE.BufferAttribute(make(Float32Array, 'nor', 3), 3));
      g.setAttribute('color', new THREE.BufferAttribute(make(Float32Array, 'col', 3), 3));
      g.setAttribute('aSurf', new THREE.BufferAttribute(make(Float32Array, 'surf', 4), 4));
      g.setAttribute('skinIndex', new THREE.BufferAttribute(make(Uint16Array, 'si', 4), 4));
      g.setAttribute('skinWeight', new THREE.BufferAttribute(make(Float32Array, 'sw', 4), 4));
      const idx = new Uint32Array(ni);
      let o = 0;
      let base = 0;
      for (const c of chunks) {
        for (let i = 0; i < c.idx.length; i++) idx[o++] = c.idx[i] + base;
        base += c.count;
      }
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      g.computeBoundingSphere();
      return g;
    },
  };
  return api;
}

/** Weight function for something that bends along a chain of bones. */
export function alongChain(skel, bones) {
  const pts = bones.map((b) => skel.defs[b]);
  return (x, y, z) => {
    let best = 1e9;
    let bi = 0;
    let bt = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const t = Math.min(1, Math.max(0, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)));
      const e = Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t);
      if (e < best - 1e-6) {
        best = e;
        bi = i;
        bt = t;
      }
    }
    if (bt < 0.5 && bi > 0) return [[bones[bi], 0.5 + bt], [bones[bi - 1], 0.5 - bt]];
    if (bt >= 0.5) return [[bones[bi], 1.5 - bt], [bones[Math.min(bi + 1, bones.length - 1)], bt - 0.5 + 1e-4]];
    return [[bones[bi], 1]];
  };
}

/**
 * Hanging cloth: revolves `profile` [[y, rx, rz, cz]...] top to bottom with deep
 * folds and a torn hem. open: angular gap (radians) facing +Z.
 */
export function drape(profile, { folds = 9, depth = 0.05, tear = 0.25, seed = 1, open = 0, seg = 72, rows = 26, thick = 0 } = {}) {
  const pos = [];
  const idx = [];
  const at = (v) => {
    const f = v * (profile.length - 1);
    const i = Math.min(profile.length - 2, Math.floor(f));
    const t = f - i;
    return profile[i].map((a, k) => mix(a, profile[i + 1][k], t));
  };
  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    const [y, rx, rz, cz = 0] = at(v);
    for (let s = 0; s <= seg; s++) {
      const u = s / seg;
      const a = open / 2 + u * (Math.PI * 2 - open);
      const ca = Math.sin(a);
      const sa = Math.cos(a);
      const wob = noise3(ca * 2.2 + seed * 7, v * 1.6, sa * 2.2);
      const f = Math.sin(a * folds + wob * 2.6 + seed) * 0.6 + Math.sin(a * folds * 2.3 + wob * 4 + seed * 2) * 0.3;
      const k = 1 + (f * depth * step01(0, 0.5, v)) / Math.max(rx, 0.05);
      // Rags: the lower edge is pulled up in ragged tongues
      const rag = Math.max(0, noise3(ca * 5.5 + seed, 3.3, sa * 5.5) * 0.6 + noise3(ca * 14 + seed, 9.1, sa * 14) * 0.4 + 0.25);
      pos.push(ca * (rx + thick) * k, y + rag * tear * step01(0.55, 1, v), cz + sa * (rz + thick) * k);
      if (r < rows && s < seg) {
        const q = r * (seg + 1) + s;
        idx.push(q, q + seg + 1, q + 1, q + 1, q + seg + 1, q + seg + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Per-instance material: shared textures and program, private state uniforms. */
export function creatureMaterial(surface, { triplanar = 1.6, normal = 1, metalness = 0, wear = false } = {}) {
  const u = {
    uReveal: { value: 0 },
    uHit: { value: 0 },
    uWind2: { value: 0 },
    uGlow: { value: 1 },
    uGlowTint: { value: new THREE.Color(1, 1, 1) },
    uTime: atmo.uTime,
    uWear: { value: 0 },
    uFill: { value: new THREE.Color(0, 0, 0) },
  };
  const mat = surfaceMaterial(surface, {
    triplanar, normal, metalness, vertexColors: true, side: THREE.DoubleSide,
    extend: {
      key: wear ? 'creature-wear' : 'creature',
      apply(s) {
        Object.assign(s.uniforms, u);
        s.vertexShader = s.vertexShader
          .replace('#include <common>', '#include <common>\nattribute vec4 aSurf; varying vec4 vSurf; uniform float uTime;')
          .replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
            vSurf = aSurf;
            transformed += normal * aSurf.w * 0.09 * sin(uTime * 2.1 + position.y * 4.0 + position.x * 5.0);
            transformed.xz += aSurf.w * 0.06 * vec2(sin(uTime * 1.3 + position.z * 3.0), cos(uTime * 1.7 + position.x * 3.0));`
          );
        s.fragmentShader = s.fragmentShader
          .replace('#include <common>', `#include <common>
            varying vec4 vSurf; uniform float uReveal; uniform float uHit; uniform float uWind2; uniform float uGlow; uniform vec3 uGlowTint; uniform vec3 uFill;`)
          .replace('diffuseColor.rgb *= triCol.rgb;', `{
              // Stained, thin skin: pores from the texture, bruising and dirt pooled in large blotches
              vec3 bp = vTriPos * 1.7;
              float blot = sin(bp.x * 3.1 + sin(bp.y * 2.3) * 1.7) * sin(bp.y * 2.7 + sin(bp.z * 3.3) * 1.9) * sin(bp.z * 2.9 + bp.x * 1.3);
              float grime = smoothstep(-0.25, 0.55, blot + (triCol.g - 0.4) * 1.2);
              diffuseColor.rgb *= mix(vec3(1.0), triCol.rgb * triCol.rgb * 4.2, vSurf.z);
              diffuseColor.rgb *= 0.62 * mix(vec3(1.0), vec3(0.50, 0.40, 0.33), grime * (0.35 + 0.65 * vSurf.z));
            }`)
          .replace('float roughnessFactor = roughness * triCol.a;', 'float roughnessFactor = clamp(mix(1.0, triCol.a, vSurf.z) * vSurf.y, 0.08, 1.0);')
          .replace('normal = normalize(normal + v * min(1.0, 1.6 / max(length(v), 1e-4)) *', 'normal = normalize(normal + vSurf.z * v * min(1.0, 1.6 / max(length(v), 1e-4)) *')
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            {
              float fr = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.2);
              totalEmissiveRadiance += vColor.rgb * uGlowTint * vSurf.x * uGlow;
              totalEmissiveRadiance += diffuseColor.rgb * uFill * (0.55 + 0.45 * normal.y + 0.25 * normal.x);
              // Cold sky rim keeps silhouettes readable at night
              totalEmissiveRadiance += vec3(0.012, 0.022, 0.040) * fr;
              totalEmissiveRadiance += vec3(0.62, 0.55, 0.42) * uReveal * (fr * 0.55 + 0.03);
              totalEmissiveRadiance += vec3(1.6, 0.30, 0.05) * uWind2 * fr * 0.6;
              totalEmissiveRadiance += vec3(1.0, 0.75, 0.5) * uHit * (0.10 + fr * 0.6);
            }`
          );
        if (wear) s.fragmentShader = applyWear(s.fragmentShader, triplanar);
      },
    },
  });
  mat.userData.u = u;
  return mat;
}

/** Notches bitten out of the blade edge and hairline cracks, one set per lost durability point. */
function applyWear(src, triplanar) {
  return src.replace('#include <common>', '#include <common>\nuniform float uWear;').replace(
    '#include <color_fragment>',
    `#include <color_fragment>
    {
      vec3 q = vTriPos / ${triplanar.toFixed(4)};
      vec4 ny = vec4(0.225, 0.335, 0.155, 0.405), nd = vec4(0.011, 0.016, 0.010, 0.013);
      for (int i = 0; i < 4; i++) {
        if (uWear < float(i) + 0.5) break;
        float dy = q.y - ny[i], ex = q.x + 0.026 + max(0.0, q.y - 0.2) * 0.035;
        if (q.y > 0.09 && abs(dy) * 1.6 + sin(ex * 900.0) * 0.0008 < nd[i] - ex) discard;
        float line = dy - sin(q.x * 260.0 + float(i) * 2.0) * 0.0035 - q.x * (i == 1 ? 0.5 : -0.3);
        float reach = smoothstep(0.018, -0.004, q.x);
        diffuseColor.rgb *= 1.0 - 0.92 * smoothstep(0.0011, 0.0003, abs(line)) * reach * step(0.09, q.y);
      }
    }`
  );
}
