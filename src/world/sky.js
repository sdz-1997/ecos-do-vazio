import * as THREE from 'three';
import { atmo, FOG_GLSL } from '../render/atmosphere.js';

/** Moonlit sky with lit clouds; one draw call. Bleeds into an eclipse as corruption rises. */
export function createSky(fog) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { uTime: atmo.uTime, uCorruption: atmo.uCorruption, uFog: { value: fog.color } },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      uniform float uTime; uniform float uCorruption; uniform vec3 uFog;
      ${FOG_GLSL}
      float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float h3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; } return v; }

      void main() {
        vec3 d = normalize(vDir);
        float c = clamp(uCorruption, 0.0, 1.0);
        float up = max(d.y, 0.0);
        float hell = smoothstep(0.25, 0.7, c), last = smoothstep(0.8, 1.0, c);
        float md = dot(d, MOON_DIR);

        vec3 zen = mix(mix(vec3(0.0008, 0.0011, 0.0020), vec3(0.0060, 0.0020, 0.0014), hell), vec3(0.0050, 0.0008, 0.0016), last);
        vec3 mid = mix(mix(vec3(0.0022, 0.0028, 0.0046), vec3(0.0200, 0.0052, 0.0026), hell), vec3(0.0210, 0.0022, 0.0030), last);
        vec3 col = mix(mid, zen, pow(up, 0.55));

        // Stars, sparse and varied
        vec2 sp = d.xz / (up + 0.35) * 70.0;
        vec2 si = floor(sp); float sr = h2(si);
        vec2 so = vec2(h2(si + 3.1), h2(si + 7.7)) * 0.6 + 0.2;
        float star = smoothstep(0.10, 0.0, length(fract(sp) - so)) * step(0.90, sr);
        star *= pow(fract(sr * 91.7), 5.0) * (0.7 + 0.3 * sin(uTime * (1.0 + sr * 3.0) + sr * 40.0));
        col += vec3(0.85, 0.92, 1.0) * star * 0.05 * smoothstep(0.06, 0.4, up) * (1.0 - hell * 0.7);

        // Moon disc
        vec3 R = normalize(cross(vec3(0, 1, 0), MOON_DIR)), U = cross(MOON_DIR, R);
        vec2 m = vec2(dot(d, R), dot(d, U)) / 0.034;
        float mr = length(m);
        float disc = smoothstep(1.0, 0.975, mr) * step(0.0, md);
        float z = sqrt(max(1.0 - mr * mr, 0.0));
        float mare = fbm(m * 1.5 + 4.0) * 0.7 + fbm(m * 5.0) * 0.3;
        float rays = 0.0;
        for (int i = 0; i < 9; i++) {
          vec2 cc = vec2(h2(vec2(i, 1.0)), h2(vec2(i, 2.0))) * 1.5 - 0.75;
          float cr = 0.05 + 0.12 * h2(vec2(i, 5.0)), cd = length(m - cc);
          rays += smoothstep(cr, cr * 0.8, cd) * smoothstep(cr * 0.5, cr * 0.95, cd) * 0.24 - smoothstep(cr * 0.85, 0.0, cd) * 0.10;
        }
        vec3 surf = mix(vec3(0.30, 0.36, 0.45), vec3(0.88, 0.94, 1.0), smoothstep(0.34, 0.62, mare)) + rays;
        surf *= mix(0.55, 1.0, pow(z, 0.45));
        // Eclipse creeps across the disc
        float ecl = smoothstep(0.22, 0.85, c);
        float shade = smoothstep(1.02, 0.94, length(m - vec2(2.2, 0.8) * (1.0 - ecl)));
        surf = mix(surf, vec3(0.10, 0.010, 0.006) * (0.4 + mare), shade * smoothstep(0.1, 0.25, c));
        vec3 glowCol = mix(vec3(0.42, 0.56, 0.86), vec3(1.0, 0.24, 0.07), ecl);

        // Two cloud decks sharing one lighting model
        vec2 q = d.xz / (up + 0.14);
        vec2 wind = vec2(uTime * 0.0065, uTime * 0.0030);
        float warp = fbm(q * 0.9 + wind);
        float dn = fbm(q * 1.25 + warp * 0.9 + wind * 1.6);
        float dl = fbm((q + MOON_DIR.xz * 0.18) * 1.25 + warp * 0.9 + wind * 1.6);
        float cov = mix(0.50, 0.40, c);
        float cloud = smoothstep(cov, cov + 0.30, dn);
        float thin = 1.0 - smoothstep(cov, cov + 0.42, dl);
        float near = exp(-max(1.0 - md, 0.0) * 13.0);
        vec3 lit = glowCol * (0.030 + 0.55 * near) * (0.22 + 0.95 * thin);
        vec3 body = mix(vec3(0.0012, 0.0015, 0.0022), vec3(0.0070, 0.0018, 0.0014), hell) + lit * mix(0.07, 0.30, ecl);

        col += surf * disc * mix(0.012, 0.75, ecl);
        float halo = exp(-max(mr - 1.0, 0.0) * 0.75) * 0.14 + exp(-max(mr - 1.0, 0.0) * 0.10) * 0.040;
        col += glowCol * halo * mix(0.05, 0.45, ecl) * (1.0 - disc) * step(0.0, md);
        // Burning corona once totality nears
        float an = atan(m.y, m.x);
        float cor = exp(-abs(mr - 1.02) * 7.0) * (0.6 + 0.8 * n2(vec2(an * 3.0, uTime * 0.25)));
        col += vec3(1.8, 0.42, 0.10) * cor * ecl;
        col = mix(col, body, cloud * 0.97 * smoothstep(0.0, 0.10, up));

        // Vertical wound tearing the zenith open in the final phases
        float tear = abs(d.x + (fbm(vec2(d.y * 7.0, 2.0)) - 0.5) * 0.22);
        float rift = smoothstep(0.55, 1.0, c) * smoothstep(0.22, 0.75, up);
        col += vec3(0.55, 0.10, 0.05) * rift * (exp(-tear * 90.0) * 1.6 + exp(-tear * 14.0) * 0.16);

        // Dissolve into the exact fog colour at the horizon
        float haze = exp(-up * 9.5);
        col = mix(col, fogTint(d, uFog), haze);
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 20), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}
