import * as THREE from 'three';
import { atmo, FOG_GLSL } from './atmosphere.js';

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const DEPTH = /* glsl */ `
  uniform sampler2D tDepth;
  uniform mat4 uInvProj; uniform mat4 uCamWorld;
  vec3 viewPos(vec2 uv) {
    float z = texture2D(tDepth, uv).r;
    vec4 p = uInvProj * vec4(vec3(uv, z) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`;

// Half-res: rgb = in-scattered light (moon shafts + flashlight), a = ambient occlusion
const SCATTER = /* glsl */ `
  #include <packing>
  varying vec2 vUv;
  ${DEPTH}
  uniform mat4 uProj; uniform vec2 uRes; uniform float uTime; uniform float uFrame;
  uniform sampler2D tMoonShadow; uniform mat4 uMoonMat; uniform float uMoonOn; uniform vec3 uMoonCol;
  uniform sampler2D tSpotShadow; uniform mat4 uSpotMat; uniform float uSpotShadowOn;
  uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform vec3 uSpotCol; uniform vec2 uSpotCos;
  uniform vec4 uLampP[4]; uniform vec3 uLampC[4];
  uniform vec4 uPulse; uniform float uCorruption;
  uniform float uMist; uniform int uSteps; uniform float uAO;
  ${FOG_GLSL}

  float h13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float n3(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h13(i), h13(i + vec3(1,0,0)), f.x), mix(h13(i + vec3(0,1,0)), h13(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h13(i + vec3(0,0,1)), h13(i + vec3(1,0,1)), f.x), mix(h13(i + vec3(0,1,1)), h13(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float shadowAt(sampler2D t, mat4 m, vec3 p) {
    vec4 s = m * vec4(p, 1.0); s.xyz /= s.w;
    if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
    return step(s.z - 0.0015, unpackRGBAToDepth(texture2D(t, s.xy)));
  }

  void main() {
    vec3 vp = viewPos(vUv);
    float depth = -vp.z;
    float rnd = ign(gl_FragCoord.xy + 5.588 * uFrame);

    // --- Ambient occlusion (spiral, normals from depth) -------------------
    float ao = 1.0;
    if (uAO > 0.5 && depth < 60.0) {
      vec2 px = 1.0 / uRes;
      vec3 dx1 = viewPos(vUv + vec2(px.x, 0.0)) - vp, dx2 = vp - viewPos(vUv - vec2(px.x, 0.0));
      vec3 dy1 = viewPos(vUv + vec2(0.0, px.y)) - vp, dy2 = vp - viewPos(vUv - vec2(0.0, px.y));
      vec3 n = normalize(cross(abs(dx1.z) < abs(dx2.z) ? dx1 : dx2, abs(dy1.z) < abs(dy2.z) ? dy1 : dy2));
      float radius = 0.55;
      float pr = clamp(radius * uProj[1][1] * 0.5 / max(depth, 0.1), 0.004, 0.18);
      float occ = 0.0;
      for (int i = 0; i < 10; i++) {
        float fi = (float(i) + rnd) / 10.0;
        float a = (fi * 5.0 + rnd) * 6.2831853;
        vec2 o = vec2(cos(a) * uRes.y / uRes.x, sin(a)) * pr * sqrt(fi);
        vec3 d = viewPos(vUv + o) - vp;
        float l = length(d);
        occ += max(0.0, dot(n, d / max(l, 1e-4)) - 0.12) * smoothstep(radius * 1.6, 0.0, l);
      }
      ao = clamp(1.0 - occ * 0.24, 0.0, 1.0);
      ao = mix(ao, 1.0, smoothstep(30.0, 60.0, depth));
    }

    // --- Single scattering ray march --------------------------------------
    vec3 ro = uCamWorld[3].xyz;
    vec3 wp = (uCamWorld * vec4(vp, 1.0)).xyz;
    vec3 rd = wp - ro; float dist = length(rd); rd /= dist;
    float maxD = min(dist, 46.0);
    vec3 sum = vec3(0.0);
    float cosM = dot(rd, MOON_DIR);
    float phaseM = 0.10 + 0.95 * pow(max(cosM, 0.0), 5.0);
    float trans = 1.0;
    float prev = 0.0;
    for (int i = 0; i < 24; i++) {
      if (i >= uSteps) break;
      float u = (float(i) + rnd) / float(uSteps);
      float t = maxD * u * u;           // denser samples near the viewer
      float dt = t - prev; prev = t;
      vec3 p = ro + rd * t;
      vec3 q = p * 0.22 + vec3(uTime * 0.10, -uTime * 0.02, uTime * 0.06);
      float nz = n3(q) * 0.65 + n3(q * 2.7) * 0.35;
      float ground = exp(-max(p.y + 0.2, 0.0) * 0.42);
      float dens = (0.0060 + ground * 0.026 * smoothstep(0.30, 0.80, nz)) * uMist;
      vec3 L = vec3(0.0);
      if (uMoonOn > 0.5) L += uMoonCol * phaseM * shadowAt(tMoonShadow, uMoonMat, p);
      else L += uMoonCol * phaseM * 0.35;
      vec3 sd = p - uSpotPos; float sl = length(sd);
      float cone = smoothstep(uSpotCos.x, uSpotCos.y, dot(sd / max(sl, 1e-3), uSpotDir));
      if (cone > 0.0) {
        float sh = uSpotShadowOn > 0.5 ? shadowAt(tSpotShadow, uSpotMat, p) : 1.0;
        L += uSpotCol * cone * sh / (1.0 + sl * sl * 0.10) * (0.55 + 0.9 * nz);
      }
      sum += L * dens * dt * trans;
      trans *= exp(-dens * dt);
    }
    // Damp air glowing around every flame: the closed form of light scattered along
    // the ray, so halos stay smooth however far the flame is
    for (int i = 0; i < 4; i++) {
      vec3 lc = uLampC[i];
      if (lc.r + lc.g + lc.b < 1e-4) continue;
      vec3 toL = uLampP[i].xyz - ro;
      float b = dot(toL, rd);
      float hh = sqrt(max(dot(toL, toL) - b * b, 0.0) + 0.012);
      float g = (atan((dist - b) / hh) + atan(b / hh)) / hh;
      float fall = exp(-hh * 0.30) * exp(-max(b, 0.0) * 0.016);
      sum += lc * g * fall * uLampP[i].w * uMist;
    }
    if (uPulse.w > 0.001 && depth < 160.0) {
      // Echolocation: a thin front with fading echoes painted onto whatever it crosses
      float back = uPulse.z - length(wp.xz - uPulse.xy);
      float w = 0.35 + uPulse.z * 0.012;
      float ring = exp(-back * back / (w * w)) * 0.55;
      for (int e = 1; e <= 3; e++) { float b = back - float(e) * (1.4 + uPulse.z * 0.05); ring += exp(-b * b / (w * w)) * 0.16 / float(e); }
      ring += step(0.0, back) * exp(-back * 0.35) * 0.05;
      sum += mix(vec3(0.62, 0.70, 0.66), vec3(1.0, 0.62, 0.40), uCorruption) * ring * 0.42 * uPulse.w * smoothstep(1.5, 9.0, dist);
    }
    // Nothing right against the lens (hands, blade) should wear a veil of haze
    gl_FragColor = vec4(min(sum, vec3(8.0)) * smoothstep(0.45, 2.2, dist), ao);
  }
`;

const BLUR = /* glsl */ `
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx;
  ${DEPTH}
  void main() {
    float d0 = -viewPos(vUv).z;
    vec4 s = vec4(0.0); float w = 0.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      vec2 uv = vUv + vec2(i, j) * uPx;
      float d = -viewPos(uv).z;
      float k = exp(-abs(d - d0) / (0.06 * d0 + 0.05)) + 1e-4;
      s += texture2D(tSrc, uv) * k; w += k;
    }
    gl_FragColor = s / w;
  }
`;

// Handheld shutter: smear along the camera's own motion. Samples nearer than the
// pixel are skipped, so trunks never drag a ghost of themselves over the dark.
const SHUTTER = /* glsl */ `
  varying vec2 vUv; uniform sampler2D tColor; uniform mat4 uReproj; uniform float uShutter; uniform vec2 uRes;
  ${DEPTH}
  void main() {
    float z = texture2D(tDepth, vUv).r;
    vec4 c = texture2D(tColor, vUv);
    float d0 = -viewPos(vUv).z;
    vec4 prev = uReproj * vec4(vec3(vUv, z) * 2.0 - 1.0, 1.0);
    vec2 vel = (vUv - (prev.xy / prev.w * 0.5 + 0.5)) * uShutter * smoothstep(0.6, 1.4, d0);
    float px = length(vel * uRes);
    if (px < 1.2) { gl_FragColor = c; return; }
    vel *= min(1.0, uRes.y * 0.055 / px);
    float j = ign(gl_FragCoord.xy) - 0.5;
    vec3 acc = c.rgb; float ws = 1.0;
    for (int i = 0; i < 12; i++) {
      vec2 uv = vUv + vel * ((float(i) + 0.5 + j) / 12.0 - 0.5);
      float w = step(d0 * 0.90, -viewPos(uv).z);
      acc += min(texture2D(tColor, uv).rgb, vec3(12.0)) * w; ws += w;
    }
    gl_FragColor = vec4(acc / ws, 1.0);
  }
`;

const DOWN = /* glsl */ `
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx; uniform float uFirst;
  vec3 tap(vec2 o) {
    vec3 c = texture2D(tSrc, vUv + o * uPx).rgb;
    c = min(max(c, 0.0), vec3(24.0));
    if (uFirst > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= max(l - 0.55, 0.0) / max(l, 1e-4) / (1.0 + l * 0.12); }
    return c;
  }
  void main() {
    vec3 a = tap(vec2(-1, -1)) + tap(vec2(1, -1)) + tap(vec2(-1, 1)) + tap(vec2(1, 1));
    vec3 b = tap(vec2(-2, 0)) + tap(vec2(2, 0)) + tap(vec2(0, -2)) + tap(vec2(0, 2));
    gl_FragColor = vec4(a * 0.16 + b * 0.06 + tap(vec2(0)) * 0.12, 1.0);
  }
`;

const UP = /* glsl */ `
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx; uniform float uGain;
  void main() {
    vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
    c += (texture2D(tSrc, vUv + vec2(uPx.x, 0)).rgb + texture2D(tSrc, vUv - vec2(uPx.x, 0)).rgb
        + texture2D(tSrc, vUv + vec2(0, uPx.y)).rgb + texture2D(tSrc, vUv - vec2(0, uPx.y)).rgb) * 2.0;
    c += texture2D(tSrc, vUv + uPx).rgb + texture2D(tSrc, vUv - uPx).rgb
       + texture2D(tSrc, vUv + uPx * vec2(1, -1)).rgb + texture2D(tSrc, vUv + uPx * vec2(-1, 1)).rgb;
    gl_FragColor = vec4(c / 16.0 * uGain, 1.0);
  }
`;

const FINAL = /* glsl */ `
  varying vec2 vUv;
  ${DEPTH}
  uniform sampler2D tColor; uniform sampler2D tScatter; uniform sampler2D tBloom;
  uniform float uTime; uniform float uExposure; uniform float uFear; uniform float uHurt; uniform float uCorruption;
  uniform float uSharp; uniform vec2 uRes;

  float h12(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

  // AgX tone mapping (Troy Sobotka), minimal polynomial fit
  vec3 agx(vec3 v) {
    const mat3 I = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
                        0.0784335999999992, 0.878468636469772, 0.0784336,
                        0.0792237451477643, 0.0791661274605434, 0.879142973793104);
    v = I * v;
    v = clamp((log2(max(v, 1e-10)) + 12.47393) / (4.026069 + 12.47393), 0.0, 1.0);
    vec3 x2 = v * v, x4 = x2 * x2;
    return 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + 0.4298 * x2 + 0.1191 * v - 0.00232;
  }
  vec3 agxEotf(vec3 v) {
    const mat3 O = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
                        -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
                        -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
    return O * v;
  }
  void main() {
    vec2 c = vUv - 0.5;
    float asp = uRes.x / uRes.y;
    vec2 cc = c * vec2(asp, 1.0) / max(asp, 1.0) * 1.35;
    float r2 = dot(cc, cc);
    // Cheap wide lens: straight trunks bow outwards toward the frame edge
    const float K = 0.30;
    float corner = 0.4556 * (1.0 + 1.0 / (max(asp, 1.0) * max(asp, 1.0)));
    vec2 uv = 0.5 + c * (1.0 + K * r2) / (1.0 + K * corner);
    // Fear bends the edges of vision; calm play stays perfectly stable
    uv += c * r2 * (sin(uTime * 2.1) * 0.030 + 0.020) * uFear;
    float tear = step(0.985, h12(vec2(floor(uv.y * 46.0), floor(uTime * 14.0)))) * smoothstep(0.55, 1.0, uFear);
    uv.x += tear * (h12(vec2(floor(uTime * 14.0), 3.0)) - 0.5) * 0.045;

    vec2 ca = c * r2 * (0.0050 + 0.030 * uFear + 0.03 * uHurt);
    vec3 col = vec3(texture2D(tColor, uv + ca).r, texture2D(tColor, uv).g, texture2D(tColor, uv - ca).b);
    vec2 px = 1.0 / uRes;
    // Sharp in the middle, soft at the rim, like the glass on a small camera
    float soft = smoothstep(0.10, 0.62, r2) * uRes.y / 1080.0 * 3.4;
    vec2 o = px * max(1.0, soft);
    vec3 nb = texture2D(tColor, uv + vec2(o.x, 0)).rgb + texture2D(tColor, uv - vec2(o.x, 0)).rgb
            + texture2D(tColor, uv + vec2(0, o.y)).rgb + texture2D(tColor, uv - vec2(0, o.y)).rgb;
    vec3 dg = texture2D(tColor, uv + o * 0.8).rgb + texture2D(tColor, uv - o * 0.8).rgb
            + texture2D(tColor, uv + o * vec2(0.8, -0.8)).rgb + texture2D(tColor, uv + o * vec2(-0.8, 0.8)).rgb;
    float rim = smoothstep(0.9, 2.2, soft);
    vec3 crisp = max(col + (col - nb * 0.25) * uSharp / (1.0 + dot(col, vec3(1.0)) * 4.0), 0.0);
    col = mix(crisp, (col + nb + dg) / 9.0, rim);

    // Haze is half resolution: take it only from neighbours at the same depth
    vec2 hr = vec2(textureSize(tScatter, 0)), hp = uv * hr - 0.5, hb = floor(hp), hf = hp - hb;
    float zc = -viewPos(uv).z;
    vec4 sc = vec4(0.0); float sw = 0.0;
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
      vec2 t = (hb + vec2(i, j) + 0.5) / hr;
      float k = ((i == 0 ? 1.0 - hf.x : hf.x) * (j == 0 ? 1.0 - hf.y : hf.y) + 0.02) * (1e-3 + exp(-abs(-viewPos(t).z - zc) / (0.05 * zc + 0.03)));
      sc += texture2D(tScatter, t) * k; sw += k;
    }
    sc /= sw;
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col *= mix(sc.a, 1.0, smoothstep(0.35, 1.6, lum));
    col += sc.rgb;
    // Halation: strong light bleeds back through the film base as red
    col += texture2D(tBloom, uv).rgb * vec3(0.16, 0.105, 0.075);

    float vig = 1.0 - smoothstep(0.08, 0.80, r2 * (1.0 + 0.6 * uFear)) * (0.72 + 0.2 * uFear);
    col *= vig * uExposure;
    col = mix(col, col * vec3(1.35, 0.35, 0.28), uHurt * smoothstep(0.02, 0.40, r2));

    col = agx(col);
    // Consumer camera at the end of its gain: brown shadows that never quite close, thin highlights
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float sat = mix(1.02, 0.92, smoothstep(0.2, 0.8, uCorruption)) - 0.45 * uFear;
    col = max(l + (col - l) * sat, 0.0);
    col = pow(col, vec3(1.22)) * 1.08;
    col *= mix(vec3(1.03, 1.0, 0.97), vec3(1.05, 1.0, 0.92), smoothstep(0.05, 0.5, l));
    col = clamp(agxEotf(col), 0.0, 1.0);
    col = col * 0.985 + vec3(0.013, 0.0105, 0.0095);

    // Grain has a size: clumps about 1/800 of the frame, strongest where there is some light
    float cell = max(uRes.y / 800.0, 1.0);
    vec2 gp = gl_FragCoord.xy / cell + fract(uTime * 0.37) * 911.0;
    vec2 gi = floor(gp), gf = fract(gp);
    float g = mix(mix(h12(gi), h12(gi + vec2(1, 0)), gf.x), mix(h12(gi + vec2(0, 1)), h12(gi + vec2(1, 1)), gf.x), gf.y) - 0.5;
    float g2 = h12(gl_FragCoord.xy + fract(uTime * 0.71) * 517.0) - 0.5;
    col += (g + g2 * 0.45) * (0.052 + 0.06 * uFear) * (0.16 + 1.25 * smoothstep(0.0, 0.24, l)) * (1.0 - 0.7 * smoothstep(0.35, 0.9, l));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const QUALITY = {
  high: { samples: 4, steps: 18, ao: 1, half: 0.5 },
  medium: { samples: 2, steps: 12, ao: 1, half: 0.4 },
  low: { samples: 0, steps: 7, ao: 0, half: 0.3 },
};

export function createPostFX(renderer) {
  const quadScene = new THREE.Scene();
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  quadScene.add(quad);

  const mk = (fragmentShader, uniforms) =>
    new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending });

  const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  white.needsUpdate = true;

  const depthU = { tDepth: { value: null }, uInvProj: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() } };
  const scatterMat = mk(SCATTER, {
    ...depthU,
    uProj: { value: new THREE.Matrix4() },
    uRes: { value: new THREE.Vector2() },
    uTime: atmo.uTime,
    uPulse: atmo.uPulse,
    uCorruption: atmo.uCorruption,
    uFrame: { value: 0 },
    tMoonShadow: { value: white },
    uMoonMat: { value: new THREE.Matrix4() },
    uMoonOn: { value: 0 },
    uMoonCol: { value: new THREE.Color() },
    tSpotShadow: { value: white },
    uSpotMat: { value: new THREE.Matrix4() },
    uSpotShadowOn: { value: 0 },
    uSpotPos: { value: new THREE.Vector3() },
    uSpotDir: { value: new THREE.Vector3(0, 0, -1) },
    uSpotCol: { value: new THREE.Color(0, 0, 0) },
    uSpotCos: { value: new THREE.Vector2(0.9, 0.95) },
    uLampP: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) },
    uLampC: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) },
    uMist: { value: 1 },
    uSteps: { value: 16 },
    uAO: { value: 1 },
  });
  const blurMat = mk(BLUR, { ...depthU, tSrc: { value: null }, uPx: { value: new THREE.Vector2() } });
  const downMat = mk(DOWN, { tSrc: { value: null }, uPx: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
  const upMat = mk(UP, { tSrc: { value: null }, uPx: { value: new THREE.Vector2() }, uGain: { value: 1 } });
  upMat.blending = THREE.AdditiveBlending;
  upMat.transparent = true;
  const shutterMat = mk(SHUTTER, { ...depthU, tColor: { value: null }, uReproj: { value: new THREE.Matrix4() }, uShutter: { value: 1 }, uRes: { value: new THREE.Vector2() } });
  const finalMat = mk(FINAL, {
    ...depthU,
    tColor: { value: null },
    tScatter: { value: null },
    tBloom: { value: null },
    uTime: atmo.uTime,
    uCorruption: atmo.uCorruption,
    uExposure: { value: 1 },
    uFear: { value: 0 },
    uHurt: { value: 0 },
    uSharp: { value: 0.35 },
    uRes: { value: new THREE.Vector2() },
  });

  let q = QUALITY.high;
  let sceneRT = null;
  let scatterRT = null;
  let blurRT = null;
  let shutterRT = null;
  let bloom = [];
  let w = 2;
  let h = 2;
  let frame = 0;

  const half = (ww, hh) =>
    new THREE.WebGLRenderTarget(Math.max(2, Math.floor(ww)), Math.max(2, Math.floor(hh)), {
      type: THREE.HalfFloatType,
      depthBuffer: false,
    });

  function disposeTargets() {
    for (const rt of [sceneRT, scatterRT, blurRT, shutterRT, ...bloom]) {
      if (!rt) continue;
      rt.depthTexture?.dispose();
      rt.dispose();
    }
    bloom = [];
  }

  function build() {
    disposeTargets();
    sceneRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: q.samples });
    sceneRT.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    scatterRT = half(w * q.half, h * q.half);
    blurRT = half(w * q.half, h * q.half);
    shutterRT = half(w, h);
    for (let i = 1; i <= 4; i++) bloom.push(half(w / 2 ** i, h / 2 ** i));
    scatterMat.uniforms.uSteps.value = q.steps;
    scatterMat.uniforms.uAO.value = q.ao;
    finalMat.uniforms.uRes.value.set(w, h);
    shutterMat.uniforms.uRes.value.set(w, h);
  }

  function setSize(ww, hh) {
    ww = Math.max(2, Math.floor(ww));
    hh = Math.max(2, Math.floor(hh));
    if (ww === w && hh === h && sceneRT) return;
    w = ww;
    h = hh;
    build();
  }

  function setQuality(key) {
    q = QUALITY[key] || QUALITY.high;
    if (sceneRT) build();
  }

  function pass(mat, rt) {
    quad.material = mat;
    renderer.setRenderTarget(rt);
    renderer.render(quadScene, quadCam);
  }

  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  const viewProj = new THREE.Matrix4();
  const lastViewProj = new THREE.Matrix4();
  const lastPos = new THREE.Vector3(1e9, 0, 0);
  const lastDir = new THREE.Vector3();
  let lastStamp = 0;
  let smoothDt = 1 / 60;

  function render(scene, camera, inputs) {
    const auto = renderer.autoClear;
    renderer.info.autoReset = false;
    renderer.info.reset();
    renderer.setRenderTarget(sceneRT);
    renderer.autoClear = true;
    renderer.render(scene, camera);
    renderer.shadowMap.autoUpdate = false;
    renderer.autoClear = false;

    const { moon, spot, lamps, fear, hurt, exposure, mist } = inputs;
    depthU.tDepth.value = sceneRT.depthTexture;
    depthU.uInvProj.value.copy(camera.projectionMatrixInverse);
    depthU.uCamWorld.value.copy(camera.matrixWorld);
    const u = scatterMat.uniforms;
    u.uProj.value.copy(camera.projectionMatrix);
    u.uRes.value.set(scatterRT.width, scatterRT.height);
    u.uFrame.value = frame = (frame + 1) % 8;
    u.uMist.value = mist;
    const moonMap = moon.castShadow && moon.shadow.map;
    u.uMoonOn.value = moonMap ? 1 : 0;
    u.tMoonShadow.value = moonMap ? moonMap.texture : white;
    u.uMoonMat.value.copy(moon.shadow.matrix);
    u.uMoonCol.value.copy(moon.color).multiplyScalar(moon.intensity * 0.20);
    const on = spot && spot.visible && spot.intensity > 0.01;
    u.uSpotCol.value.setRGB(0, 0, 0);
    if (on) {
      spot.getWorldPosition(v0);
      spot.target.getWorldPosition(v1);
      u.uSpotPos.value.copy(v0);
      u.uSpotDir.value.copy(v1).sub(v0).normalize();
      u.uSpotCol.value.copy(spot.color).multiplyScalar(spot.intensity * 0.012);
      u.uSpotCos.value.set(Math.cos(spot.angle), Math.cos(spot.angle * (1 - spot.penumbra)));
      const sm = spot.castShadow && spot.shadow.map;
      u.uSpotShadowOn.value = sm ? 1 : 0;
      u.tSpotShadow.value = sm ? sm.texture : white;
      u.uSpotMat.value.copy(spot.shadow.matrix);
    }
    for (let i = 0; i < 4; i++) {
      const l = lamps[i];
      u.uLampP.value[i].set(l.position.x, l.position.y, l.position.z, l.userData.haze);
      u.uLampC.value[i].set(l.color.r, l.color.g, l.color.b).multiplyScalar(l.intensity * 0.0017);
    }
    pass(scatterMat, scatterRT);

    // Motion since the last frame, as a 1/60 s exposure; cuts and teleports do not smear
    camera.getWorldPosition(v0);
    camera.getWorldDirection(v1);
    const cut = v0.distanceToSquared(lastPos) > 4 || v1.dot(lastDir) < 0.7;
    const now = performance.now();
    smoothDt += (Math.min(0.1, Math.max(0.004, (now - lastStamp) / 1000)) - smoothDt) * 0.08;
    lastStamp = now;
    viewProj.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const sm = shutterMat.uniforms;
    sm.uReproj.value.copy(camera.matrixWorld).multiply(camera.projectionMatrixInverse).premultiply(cut ? viewProj : lastViewProj);
    sm.uShutter.value = Math.min(1.6, (1 / 60) / smoothDt);
    sm.tColor.value = sceneRT.texture;
    lastViewProj.copy(viewProj);
    lastPos.copy(v0);
    lastDir.copy(v1);
    pass(shutterMat, shutterRT);

    blurMat.uniforms.tSrc.value = scatterRT.texture;
    blurMat.uniforms.uPx.value.set(1 / scatterRT.width, 1 / scatterRT.height);
    pass(blurMat, blurRT);

    for (let i = 0; i < bloom.length; i++) {
      const src = i === 0 ? shutterRT : bloom[i - 1];
      downMat.uniforms.tSrc.value = src.texture;
      downMat.uniforms.uPx.value.set(1 / src.width, 1 / src.height);
      downMat.uniforms.uFirst.value = i === 0 ? 1 : 0;
      pass(downMat, bloom[i]);
    }
    for (let i = bloom.length - 1; i > 0; i--) {
      upMat.uniforms.tSrc.value = bloom[i].texture;
      // The coarsest level spreads twice as far, standing in for an extra octave
      const spread = i === bloom.length - 1 ? 2 : 1;
      upMat.uniforms.uPx.value.set(spread / bloom[i].width, spread / bloom[i].height);
      upMat.uniforms.uGain.value = i === bloom.length - 1 ? 1.7 : 1;
      pass(upMat, bloom[i - 1]);
    }

    const f = finalMat.uniforms;
    f.tColor.value = shutterRT.texture;
    f.tScatter.value = blurRT.texture;
    f.tBloom.value = bloom[0].texture;
    f.uFear.value = fear;
    f.uHurt.value = hurt;
    f.uExposure.value = exposure;
    pass(finalMat, null);

    renderer.shadowMap.autoUpdate = true;
    renderer.autoClear = auto;
  }

  return {
    render,
    setSize,
    setQuality,
    dispose() {
      disposeTargets();
      for (const m of [scatterMat, blurMat, shutterMat, downMat, upMat, finalMat]) m.dispose();
    },
  };
}
