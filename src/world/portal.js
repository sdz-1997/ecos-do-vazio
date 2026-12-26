import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
import { mulberry32 } from './noise.js';
import { roughBox, tint, displace, merge } from '../render/geo.js';
import { atmo } from '../render/atmosphere.js';
import { surfaceMaterial } from '../render/surfaces.js';

/** Ritual circle, ten rune stones and the megalithic arch at (0, -24). */
export function buildPortal(b, parent, colliders) {
  const { x: px, z: pz } = CONFIG.PORTAL_POS;
  const rng = mulberry32(777);
  b.at(px, 0, pz);

  // Dais: concentric rings of worn paving
  for (const [r, n, w] of [[1.1, 6, 1.0], [2.35, 13, 1.05], [3.6, 20, 1.08], [4.85, 27, 1.08], [6.1, 34, 1.08], [7.25, 41, 1.05]]) {
    for (let i = 0; i < n; i++) {
      const a = ((i + (r * 7 % 1)) / n) * Math.PI * 2;
      const len = ((Math.PI * 2 * r) / n) * 0.95;
      if (r > 6.8 && rng() < 0.16) continue;
      b.add('masonry', tint(roughBox(len, 0.24, w, 0.045, 3, i + Math.floor(r * 31)), [0xffffff, 0xd2cfc8, 0xbfc1bf][i % 3]), Math.cos(a) * r, -0.035 + rng() * 0.015, Math.sin(a) * r, 0, -a + Math.PI / 2, 0);
    }
  }

  // Rune stones; the emissive crystal on each lights with its shard
  const R = 6.55;
  const stoneAt = [];
  for (let i = 0; i < CONFIG.TOTAL_SHARDS; i++) {
    const th = ((i + 0.5) / CONFIG.TOTAL_SHARDS) * Math.PI * 2;
    const x = Math.sin(th) * R;
    const z = Math.cos(th) * R;
    const h = 3.3 + rng() * 0.8;
    const g = new THREE.BoxGeometry(0.85, h, 0.62, 5, 12, 4);
    g.translate(0, h / 2, 0);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const t = p.getY(k) / h;
      const s = 1 - t * 0.30 - Math.pow(t, 8) * 0.45;
      p.setX(k, p.getX(k) * s);
      p.setZ(k, p.getZ(k) * s);
    }
    g.computeVertexNormals();
    displace(g, (a, c, d) => Math.sin(a * 5 + c * 3 + i) * 0.025 + Math.sin(c * 6 + d * 7 + i * 2) * 0.022);
    b.add('rock', tint(g, 0xa8acb0), x, -0.15, z, (rng() - 0.5) * 0.10, th, (rng() - 0.5) * 0.12);
    colliders.push({ type: 'cylinder', x: px + x, z: pz + z, r: 0.54 });
    stoneAt.push([x, h, z, th]);
  }

  // Arch: interlocked megaliths, cracked open at the crown
  const seg = 15;
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    const a = Math.PI * (1.16 - t * 1.32);
    const r = 3.02;
    const w = 1.05 + rng() * 0.45;
    b.add('rock', tint(roughBox(w, 0.92, 1.35 + rng() * 0.35, 0.16, 4, i + 400), [0x8f949c, 0x7c8189, 0xa0a4aa][i % 3]), Math.cos(a) * r, 3.0 + Math.sin(a) * r, 0, 0, 0, a, 1);
    if (i % 2 === 0) b.add('rock', tint(roughBox(0.55, 0.5, 0.8, 0.14, 3, i + 440), 0x70757d), Math.cos(a) * (r + 0.72), 3.0 + Math.sin(a) * (r + 0.72), (rng() - 0.5) * 0.5, rng(), rng(), a);
  }
  for (const s of [-1, 1]) {
    b.add('rock', tint(roughBox(1.7, 1.5, 1.9, 0.22, 5, s + 460), 0x8f949c), s * 2.75, 0.55, 0);
    colliders.push({ type: 'box', minX: px + s * 2.6 - 0.66, maxX: px + s * 2.6 + 0.66, minZ: pz - 0.85, maxZ: pz + 0.85 });
  }

  // Rune crystals (instanced, per-shard colour)
  const crystal = new THREE.OctahedronGeometry(0.2, 0);
  crystal.scale(0.7, 1.9, 0.7);
  const gems = new THREE.InstancedMesh(crystal, new THREE.MeshBasicMaterial({ color: 0xffffff }), CONFIG.TOTAL_SHARDS);
  const o = new THREE.Object3D();
  stoneAt.forEach(([x, h, z, th], i) => {
    o.position.set(px + x, h + 0.55, pz + z);
    o.rotation.set(0, th, 0);
    o.updateMatrix();
    gems.setMatrixAt(i, o.matrix);
  });
  const dormant = new THREE.Color(0.012, 0.016, 0.022);
  const lit = new THREE.Color(5.0, 1.9, 0.5);
  for (let i = 0; i < CONFIG.TOTAL_SHARDS; i++) gems.setColorAt(i, dormant);
  gems.frustumCulled = false;
  parent.add(gems);

  // Vortex + floor sigils share one shader and one draw
  const uniforms = { uTime: atmo.uTime, uCorruption: atmo.uCorruption, uOpen: { value: 0 }, uLit: { value: 0 } };
  const disc = new THREE.CircleGeometry(2.72, 56);
  disc.translate(0, 3.0, 0);
  const floor = new THREE.CircleGeometry(7.6, 72);
  floor.rotateX(-Math.PI / 2);
  floor.translate(0, 0.135, 0);
  const g = merge([tint(disc, 0xffffff), tint(floor, 0x000000)]);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms,
    vertexShader: /* glsl */ `
      attribute vec3 color; varying vec2 vP; varying float vK; varying vec3 vW;
      void main() {
        vP = uv * 2.0 - 1.0; vK = color.r;
        vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; varying float vK; varying vec3 vW;
      uniform float uTime; uniform float uCorruption; uniform float uOpen; uniform float uLit;
      float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; } return v; }
      float ring(float r, float at, float w) { return smoothstep(w, 0.0, abs(r - at)); }
      void main() {
        float r = length(vP), a = atan(vP.y, vP.x);
        if (r > 1.0) discard;
        vec3 ember = mix(vec3(0.30, 0.62, 1.0), vec3(1.0, 0.30, 0.06), smoothstep(0.1, 0.6, uCorruption));
        if (vK < 0.5) {
          // Carved sigils on the paving, waking stone by stone
          float an = a / 6.2831853;
          float l = ring(r, 0.955, 0.006) + ring(r, 0.915, 0.004) + ring(r, 0.62, 0.006) + ring(r, 0.34, 0.006);
          float spoke = abs(fract(an * 10.0 + 0.5) - 0.5) * r * 0.6283;
          l += smoothstep(0.006, 0.0, spoke) * step(0.34, r) * step(r, 0.62);
          float cell = floor(an * 40.0), fr = fract(an * 40.0);
          float band = step(0.62, r) * step(r, 0.915);
          vec2 gp = vec2(fr, (r - 0.65) / 0.23);
          float gl = 0.0;
          for (int i = 0; i < 3; i++) {
            float s = h2(vec2(cell, float(i)));
            float v = step(0.5, fract(s * 7.0));
            float at = 0.25 + 0.5 * fract(s * 13.0);
            gl += smoothstep(0.07, 0.0, abs(mix(gp.x, gp.y, v) - at)) * step(0.18, mix(gp.y, gp.x, v)) * step(mix(gp.y, gp.x, v), 0.82);
          }
          l += gl * band * step(0.35, h2(vec2(cell, 9.0)));
          float worn = smoothstep(0.30, 0.60, fbm(vP * 6.0));
          float p = 0.55 + 0.45 * sin(uTime * 1.3 - r * 7.0);
          float k = l * worn * (0.035 + uLit * 0.85 + uOpen * 1.4) * p;
          gl_FragColor = vec4(ember * k, 0.0);
          return;
        }
        // Gate membrane: infalling smoke around a black core
        float swirl = 1.6 / (r + 0.18) + uTime * (0.18 + uOpen * 0.55);
        float c = cos(swirl), s = sin(swirl);
        vec2 q = mat2(c, -s, s, c) * vP;
        float smoke = fbm(q * 3.2 + fbm(q * 5.0 - uTime * 0.12) * 1.3);
        float arms = pow(smoke, 2.2) * 3.2;
        float rim = smoothstep(0.52, 0.98, r);
        float core = smoothstep(0.46, 0.10, r);
        float hot = pow(max(arms * (0.25 + rim), 0.0), 1.7);
        vec3 open = mix(vec3(0.55, 0.05, 0.03), vec3(2.6, 0.80, 0.16), clamp(hot, 0.0, 1.0)) * hot * 1.6;
        open += vec3(3.4, 1.35, 0.42) * pow(rim, 5.0) * (0.55 + smoke);
        open *= 1.0 - core * 0.985;
        // Something looks back from the core
        float lid = smoothstep(0.050, 0.0, abs(vP.y) - 0.062 * (1.0 - pow(abs(vP.x) / 0.20, 2.0)) * smoothstep(0.75, 1.0, sin(uTime * 0.31)));
        open += vec3(2.4, 0.5, 0.2) * lid * step(abs(vP.x), 0.19) * smoothstep(0.75, 1.0, sin(uTime * 0.31)) * smoothstep(0.018, 0.034, abs(vP.x)) * 0.7;
        vec3 idle = ember * (pow(smoke, 3.0) * 0.10 + pow(rim, 4.0) * 0.05) * (0.25 + uCorruption);
        float alpha = mix(0.35 * smoke + 0.12, 0.97, uOpen) * smoothstep(1.0, 0.95, r);
        gl_FragColor = vec4(mix(idle, open, uOpen) * smoothstep(1.0, 0.95, r), alpha);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.position.set(px, 0, pz);
  mesh.renderOrder = 2;
  parent.add(mesh);

  const light = new THREE.PointLight(0x7fa8e0, 0, 30, 1.6);
  light.position.set(px, 3.1, pz + 1.6);
  parent.add(light);

  return {
    mesh,
    light,
    uniforms,
    setLit(i, on) {
      gems.setColorAt(i, on ? lit : dormant);
      gems.instanceColor.needsUpdate = true;
    },
  };
}

/** Shattered masonry that tears loose and hangs in the air from phase 2 onward. */
export function createRuins(parent) {
  const { z: pz } = CONFIG.PORTAL_POS;
  const parts = [];
  for (let i = 0; i < 5; i++) {
    const g = new THREE.CylinderGeometry(0.62, 0.66, 1.18, 18, 4);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const a = Math.atan2(p.getZ(k), p.getX(k));
      const f = 1 - 0.07 * Math.pow(Math.abs(Math.sin(a * 6)), 3);
      p.setX(k, p.getX(k) * f);
      p.setZ(k, p.getZ(k) * f);
    }
    g.computeVertexNormals();
    displace(g, (x, y, z) => Math.sin(x * 6 + i) * Math.sin(y * 5 + i * 2) * 0.05 * (Math.abs(y) > 0.5 ? 2.4 : 1));
    g.rotateY(i * 0.3);
    g.rotateZ((i % 2 ? 1 : -1) * 0.04 * i);
    g.translate(Math.sin(i * 2) * 0.12, -2.6 + i * 1.27, 0);
    parts.push(tint(g, 0xe0dace));
  }
  const cap = roughBox(1.9, 0.5, 1.9, 0.12, 5, 3);
  cap.translate(0, -3.5, 0);
  parts.push(tint(cap, 0xd0cabe));
  const count = 30;
  const mesh = new THREE.InstancedMesh(merge(parts), surfaceMaterial('masonry', { triplanar: 0.5, vertexColors: true }), count);
  mesh.frustumCulled = false;
  mesh.visible = false;
  parent.add(mesh);
  const data = Array.from({ length: count }, (_, i) => {
    const a = i * 2.39996;
    const d = 17 + (i % 6) * 9;
    return { a, d, y: 11 + (i % 5) * 6, s: 0.35 + ((i * 7) % 10) * 0.12, ph: i * 1.17, tx: ((i % 5) - 2) * 0.35, tz: (((i + 2) % 5) - 2) * 0.3 };
  });
  const o = new THREE.Object3D();
  return {
    update(t, rise) {
      mesh.visible = rise > 0.01;
      if (!mesh.visible) return;
      for (let i = 0; i < count; i++) {
        const k = data[i];
        const a = k.a + t * 0.012;
        o.position.set(Math.cos(a) * k.d, THREE.MathUtils.lerp(-14, k.y, rise) + Math.sin(t * 0.45 + k.ph) * 0.9, pz + Math.sin(a) * k.d);
        o.rotation.set(k.tx + t * 0.03, t * 0.04 + k.ph, k.tz);
        o.scale.setScalar(k.s);
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
