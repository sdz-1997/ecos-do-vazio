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

  // Standing stones around the paving
  const R = 6.55;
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

  // Ten sockets around the arch, empty until the player brings each piece back
  const chip = new THREE.OctahedronGeometry(0.2, 0);
  chip.scale(0.8, 1.7, 0.6);
  const gems = new THREE.InstancedMesh(chip, new THREE.MeshBasicMaterial({ color: 0xffffff }), CONFIG.TOTAL_SHARDS);
  const o = new THREE.Object3D();
  for (let i = 0; i < CONFIG.TOTAL_SHARDS; i++) {
    const a = Math.PI * (1.06 - ((i + 0.5) / CONFIG.TOTAL_SHARDS) * 1.12);
    o.position.set(px + Math.cos(a) * 2.98, 3.0 + Math.sin(a) * 2.98, pz + 0.74);
    o.rotation.set(0, 0, a - Math.PI / 2);
    o.updateMatrix();
    gems.setMatrixAt(i, o.matrix);
  }
  const dormant = new THREE.Color(0.002, 0.002, 0.002);
  const lit = new THREE.Color(0.30, 0.35, 0.33);
  for (let i = 0; i < CONFIG.TOTAL_SHARDS; i++) gems.setColorAt(i, dormant);
  gems.frustumCulled = false;
  parent.add(gems);

  // The way out. Not a vortex: a road before sunrise, seen through the arch in true perspective
  const uniforms = { uOpen: { value: 0 }, uTime: atmo.uTime, uGate: { value: new THREE.Vector2(px, pz) } };
  const g = new THREE.CircleGeometry(2.72, 56);
  g.translate(0, 3.0, 0);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms,
    vertexShader: /* glsl */ `
      varying vec2 vP; varying vec3 vW;
      void main() {
        vP = uv * 2.0 - 1.0;
        vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; varying vec3 vW;
      uniform float uTime; uniform float uOpen; uniform vec2 uGate;
      float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; } return v; }
      void main() {
        float r = length(vP);
        float ragged = fbm(vP * 4.0 + uTime * 0.05) * 0.16;
        float hole = smoothstep(0.0, 0.035, uOpen * 1.12 - r - ragged * (1.2 - uOpen));
        if (hole < 0.004) discard;

        vec3 rd = normalize(vW - cameraPosition);
        // Heat-haze where the two airs meet, strongest at the edge
        rd.xy += (vec2(n2(vP * 7.0 + uTime * 0.6), n2(vP * 7.0 - uTime * 0.5)) - 0.5) * 0.05 * smoothstep(0.55, 1.0, r);
        float dz = max(abs(rd.z), 0.02);
        vec3 mist = vec3(0.60, 0.655, 0.63);
        float up = rd.y / dz;
        vec3 col = mix(mist * 1.12, vec3(0.20, 0.255, 0.285), smoothstep(0.02, 0.85, up));
        col += vec3(0.30, 0.17, 0.08) * exp(-abs(up - 0.03) * 16.0) * exp(-pow((rd.x / dz + 0.22) * 2.6, 2.0));

        // Low hills and scrub dissolving into the mist
        float ridge = 0.035 + 0.055 * fbm(vec2(rd.x / dz * 2.2 + 4.0, 1.0));
        col = mix(col, mist * 0.74, smoothstep(0.012, -0.004, up - ridge) * 0.75);
        float bush = 0.004 + 0.042 * fbm(vec2(rd.x / dz * 9.0, 7.0));
        col = mix(col, mist * 0.42, smoothstep(0.006, -0.004, up - bush) * 0.7);

        if (rd.y < 0.0) {
          float t = (vW.y - 0.10) / -rd.y;
          vec2 q = vec2(vW.x - uGate.x + rd.x * t, abs(rd.z) * t);
          float x = abs(q.x + 0.4);
          float fine = n2(q * vec2(34.0, 22.0)), wide = fbm(q * vec2(0.9, 0.35));
          vec3 tar = vec3(0.055, 0.060, 0.062) * (0.65 + 0.6 * fine) * (0.7 + 0.6 * wide);
          tar *= 1.0 - 0.5 * smoothstep(0.03, 0.0, abs(q.x + 0.4 - (fbm(vec2(q.y * 0.6, 3.0)) - 0.5) * 3.0)); // a long crack
          float dash = step(fract(q.y / 7.0), 0.55) * smoothstep(0.075, 0.055, x) * smoothstep(0.25, 0.6, fine + wide * 0.5);
          tar = mix(tar, vec3(0.42, 0.34, 0.13), dash);
          tar = mix(tar, vec3(0.36), smoothstep(0.06, 0.04, abs(x - 3.0)) * smoothstep(0.3, 0.6, fine + wide * 0.4));
          tar += mist * 0.30 * pow(1.0 - min(-rd.y, 1.0), 7.0) * smoothstep(0.40, 0.65, wide); // damp patches hold the sky
          vec3 verge = mix(vec3(0.075, 0.066, 0.048), vec3(0.050, 0.062, 0.034), smoothstep(3.6, 4.6, x + wide)) * (0.5 + fine);
          vec3 land = mix(tar, verge, smoothstep(3.2, 3.45, x + 0.25 * wide));
          col = mix(land * 2.1, col, 1.0 - exp(-length(q) * 0.040));
        }

        // Light poles walking away down one side
        for (int i = 0; i < 6; i++) {
          float d = 7.0 + float(i) * 15.0;
          vec2 q = vec2(vW.x - uGate.x + rd.x / dz * d, vW.y + rd.y / dz * d);
          float w = 0.006 * d * 0.12 + 0.01;
          float pole = smoothstep(w, -w, abs(q.x - 4.7 - q.y * 0.012 * float(i - 2)) - 0.10) * step(q.y, 7.6) * step(0.1, q.y);
          pole = max(pole, smoothstep(w, -w, abs(q.y - 7.0) - 0.06) * step(abs(q.x - 4.7), 0.95));
          col = mix(col, mix(vec3(0.05, 0.052, 0.05), mist, 1.0 - exp(-d * 0.034)), pole);
        }
        // Someone is driving up, a long way off
        vec2 far = vec2(rd.x / dz + 0.008, up + 0.012) ;
        float lamp = exp(-length(far - vec2(0.0055, 0.0)) * 330.0) + exp(-length(far + vec2(0.0055, 0.0)) * 330.0);
        col += vec3(1.0, 0.86, 0.60) * (lamp * 1.6 + exp(-length(far) * 34.0) * 0.20) * (0.85 + 0.15 * sin(uTime * 2.3));

        float lip = smoothstep(0.80, 1.0, r / max(uOpen, 0.01));
        gl_FragColor = vec4(col * 0.80 * (1.0 - lip * 0.45), hole);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.position.set(px, 0, pz);
  mesh.renderOrder = 2;
  parent.add(mesh);

  const light = new THREE.PointLight(0xc4d6cd, 0, 30, 1.6);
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
