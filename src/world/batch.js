import * as THREE from 'three';
import { merge, place, tint, boxUV, tube, meshSDF, sdf } from '../render/geo.js';
import { surfaceMaterial } from '../render/surfaces.js';
import { atmo } from '../render/atmosphere.js';

/**
 * World-wide static batching. Every hand-placed prop is emitted in world space
 * into one of these buckets, so the whole set dressing costs one draw per
 * material plus a single shared shadow proxy.
 */
export function createBatch() {
  const bins = { masonry: [], rock: [], planks: [], wood: [], shingles: [], iron: [], bone: [], cloth: [], glow: [] };
  let ox = 0;
  let oy = 0;
  let oz = 0;
  let rot = 0;

  const api = {
    /** Set the local origin/yaw used by subsequent calls. */
    at(x, y, z, yaw = 0) {
      ox = x;
      oy = y;
      oz = z;
      rot = yaw;
      return api;
    },
    add(bin, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
      place(g, x, y, z, rx, ry, rz, s);
      place(g, ox, oy, oz, 0, rot, 0);
      bins[bin].push(g);
      return api;
    },
    world(x, z) {
      const c = Math.cos(rot);
      const s = Math.sin(rot);
      return [ox + x * c + z * s, oz - x * s + z * c];
    },
    build(parent) {
      const mats = {
        masonry: surfaceMaterial('masonry', { triplanar: 0.42, space: 'world', vertexColors: true, normal: 1.0 }),
        rock: surfaceMaterial('rock', { triplanar: 0.40, space: 'world', vertexColors: true, normal: 1.1 }),
        planks: surfaceMaterial('planks', { vertexColors: true, normal: 1.0 }),
        wood: surfaceMaterial('deadwood', { vertexColors: true, normal: 1.0 }),
        shingles: surfaceMaterial('shingles', { vertexColors: true, normal: 1.1 }),
        iron: surfaceMaterial('rust', { triplanar: 1.6, space: 'world', vertexColors: true, metalness: 0.55 }),
        bone: surfaceMaterial('bone', { triplanar: 1.3, space: 'world', vertexColors: true }),
        cloth: surfaceMaterial('cloth', { triplanar: 1.1, space: 'world', vertexColors: true, side: THREE.DoubleSide }),
        glow: flameMaterial(),
      };
      const proxies = [];
      for (const k of Object.keys(bins)) {
        if (!bins[k].length) continue;
        const g = merge(bins[k]);
        const m = new THREE.Mesh(g, mats[k]);
        m.receiveShadow = k !== 'glow';
        m.matrixAutoUpdate = false;
        m.name = `static-${k}`;
        parent.add(m);
        if (k !== 'glow') proxies.push(g.attributes.position.array);
      }
      let n = 0;
      for (const a of proxies) n += a.length;
      const all = new Float32Array(n);
      n = 0;
      for (const a of proxies) {
        all.set(a, n);
        n += a.length;
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.BufferAttribute(all, 3));
      const proxy = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
      proxy.castShadow = true;
      proxy.frustumCulled = false;
      proxy.visible = false; // enabled only while shadow maps render
      parent.add(proxy);
      return { proxy };
    },
  };
  return api;
}

function flameMaterial() {
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  m.customProgramCacheKey = () => 'flame';
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = atmo.uTime;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vFl; uniform float uTime;').replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vFl = 0.82 + 0.18 * sin(uTime * 9.0 + position.x * 7.0 + position.z * 5.0) * sin(uTime * 5.3 + position.z * 3.0);
      transformed.xz += normal.xz * 0.004 * sin(uTime * 13.0 + position.y * 30.0);`
    );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vFl;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vFl;');
  };
  return m;
}

const hdr = (r, g, b) => new THREE.Color(r, g, b);

/** Merge helper kept here so prop modules share one vocabulary. */
export function candle(b, x, y, z, h = 0.14, r = 0.022) {
  const wax = new THREE.CylinderGeometry(r * 0.85, r * 1.15, h, 8, 1);
  b.add('bone', tint(wax, 0xffffff), x, y + h / 2, z);
  const f = new THREE.SphereGeometry(0.013, 6, 6);
  f.scale(1, 2.3, 1);
  b.add('glow', tint(f, hdr(9, 3.6, 0.9)), x, y + h + 0.028, z);
}

export function rope(b, a, c, r = 0.018, sag = 0) {
  const pts = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    pts.push([a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (c[2] - a[2]) * t, r]);
  }
  b.add('cloth', tint(tube(pts, { sides: 5 }), 0x8f7c5c));
}

export function chain(b, x, y0, y1, z, s = 1) {
  const n = Math.floor((y0 - y1) / (0.115 * s));
  for (let i = 0; i < n; i++) {
    const l = new THREE.TorusGeometry(0.04 * s, 0.011 * s, 5, 8);
    l.scale(0.7, 1.35, 1);
    b.add('iron', tint(l, 0x9a8f88), x, y0 - i * 0.115 * s, z, 0, (i % 2) * Math.PI * 0.5, 0);
  }
}

let skullBase = null;
export function skullGeo() {
  if (!skullBase) {
    skullBase = meshSDF(
      [
        sdf.ellipsoid([0, 0.10, -0.015], [0.078, 0.082, 0.100], 0, 0.02),
        sdf.ellipsoid([0, 0.045, 0.055], [0.056, 0.055, 0.050], 0, 0.03),
        sdf.box([0, -0.005, 0.066], [0.036, 0.030, 0.030], 0.012, 0, 0.02),
        sdf.cone([-0.058, 0.055, 0.05], [-0.062, 0.05, -0.01], 0.012, 0.010, 0, 0.015),
        sdf.cone([0.058, 0.055, 0.05], [0.062, 0.05, -0.01], 0.012, 0.010, 0, 0.015),
        sdf.ellipsoid([-0.029, 0.068, 0.102], [0.020, 0.018, 0.026], 0, 0.010, true),
        sdf.ellipsoid([0.029, 0.068, 0.102], [0.020, 0.018, 0.026], 0, 0.010, true),
        sdf.ellipsoid([0, 0.036, 0.108], [0.010, 0.016, 0.020], 0, 0.008, true),
        sdf.box([0, -0.006, 0.100], [0.030, 0.0022, 0.012], 0.001, 0, 0.004, true),
      ],
      [-0.1, -0.06, -0.14], [0.1, 0.2, 0.13], 0.0165,
      { color: (x, y, z) => {
        const eye = Math.min(Math.hypot(Math.abs(x) - 0.029, y - 0.068), Math.hypot(x, y - 0.036) + 0.008);
        const k = z > 0.05 ? THREE.MathUtils.smoothstep(eye, 0.010, 0.026) * 0.92 + 0.08 : 1;
        return [k, k, k];
      } }
    );
  }
  return skullBase.clone();
}

export { boxUV, tint, hdr };
