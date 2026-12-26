import * as THREE from 'three';

/**
 * GPU texture baker. Every surface in the game is authored as a tileable GLSL
 * height + colour function and rendered once at boot into mip-mapped targets:
 *
 *   map        rgb = albedo (sRGB)      a = roughness
 *   normalMap  rgb = tangent normal     a = height
 */
export const TILE_NOISE = /* glsl */ `
  vec2 hash22(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.xx + q.yz) * q.zy);
  }
  float hash12(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  // Tileable gradient noise: uv is multiplied by an integer period p.
  float pnoise(vec2 uv, vec2 p, float seed) {
    vec2 x = uv * p;
    vec2 i = floor(x), f = fract(x);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 a = hash22(mod(i, p) + seed) * 2.0 - 1.0;
    vec2 b = hash22(mod(i + vec2(1, 0), p) + seed) * 2.0 - 1.0;
    vec2 c = hash22(mod(i + vec2(0, 1), p) + seed) * 2.0 - 1.0;
    vec2 d = hash22(mod(i + vec2(1, 1), p) + seed) * 2.0 - 1.0;
    return mix(mix(dot(a, f), dot(b, f - vec2(1, 0)), u.x),
               mix(dot(c, f - vec2(0, 1)), dot(d, f - vec2(1, 1)), u.x), u.y);
  }
  float pfbm(vec2 uv, vec2 p, float seed) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 6; i++) { v += a * pnoise(uv, p, seed + float(i) * 17.0); p *= 2.0; a *= 0.5; }
    return v;
  }
  float pridge(vec2 uv, vec2 p, float seed) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * (1.0 - abs(pnoise(uv, p, seed + float(i) * 13.0)) * 2.4); p *= 2.0; a *= 0.5; }
    return v;
  }
  // Tileable worley: x = F1, y = F2, z = cell id
  vec3 pworley(vec2 uv, vec2 p, float seed) {
    vec2 x = uv * p;
    vec2 i = floor(x), f = fract(x);
    vec3 r = vec3(8.0, 8.0, 0.0);
    for (int j = -1; j <= 1; j++) for (int k = -1; k <= 1; k++) {
      vec2 g = vec2(k, j);
      vec2 cell = mod(i + g, p);
      vec2 o = hash22(cell + seed);
      float d = length(g + o - f);
      if (d < r.x) { r.y = r.x; r.x = d; r.z = hash12(cell + seed + 3.7); }
      else if (d < r.y) r.y = d;
    }
    return r;
  }
  // Scattered line strokes (pine needles, twigs, scratches): x = mask, y = id
  vec2 strokes(vec2 uv, vec2 p, float len, float width, float seed) {
    vec2 x = uv * p;
    vec2 i = floor(x), f = fract(x);
    vec2 best = vec2(0.0);
    for (int j = -1; j <= 1; j++) for (int k = -1; k <= 1; k++) {
      vec2 g = vec2(k, j);
      vec2 cell = mod(i + g, p);
      vec2 o = hash22(cell + seed);
      float a = hash12(cell + seed + 9.1) * 6.2831853;
      vec2 dir = vec2(cos(a), sin(a));
      vec2 d = f - g - o;
      d += dir.yx * vec2(-1, 1) * dot(d, dir) * dot(d, dir) * (o.x - 0.5) * 0.9;
      float t = clamp(dot(d, dir), -len, len);
      float w = width * (1.0 - 0.7 * abs(t) / len);
      float m = 1.0 - smoothstep(w * 0.45, w, length(d - dir * t));
      if (m > best.x) best = vec2(m, hash12(cell + seed + 21.0));
    }
    return best;
  }
`;

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

export function createBaker(renderer) {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  scene.add(quad);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  function target(size, { srgb = false, half = false, mips = true, repeat = true } = {}) {
    const w = Array.isArray(size) ? size[0] : size;
    const h = Array.isArray(size) ? size[1] : size;
    return new THREE.WebGLRenderTarget(w, h, {
      type: half ? THREE.HalfFloatType : THREE.UnsignedByteType,
      format: THREE.RGBAFormat,
      colorSpace: srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace,
      wrapS: repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping,
      wrapT: repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping,
      minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      generateMipmaps: mips,
      anisotropy: mips ? Math.min(8, maxAniso) : 1,
      depthBuffer: false,
    });
  }

  function run(rt, fragmentShader, uniforms = {}) {
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
    });
    quad.material = mat;
    const prev = renderer.getRenderTarget();
    renderer.setRenderTarget(rt);
    renderer.render(scene, camera);
    renderer.setRenderTarget(prev);
    mat.dispose();
  }

  /**
   * glsl must define:
   *   float height(vec2 uv)                       // 0..1, tileable
   *   vec4  surface(vec2 uv, float h, float cav)  // linear rgb + roughness
   * strength: normal strength (height units per texture width)
   */
  function pbr(size, strength, glsl) {
    const hrt = target(size, { half: true, mips: false });
    run(hrt, `varying vec2 vUv;\n${TILE_NOISE}\n${glsl}\nvoid main(){ gl_FragColor = vec4(height(vUv), 0., 0., 1.); }`);

    const nrt = target(size);
    run(
      nrt,
      `varying vec2 vUv; uniform sampler2D tH; uniform float uS; const float E = 1.0 / ${size.toFixed(1)};
      void main(){
        float h = texture2D(tH, vUv).r;
        float x = texture2D(tH, vUv + vec2(E,0.)).r - texture2D(tH, vUv - vec2(E,0.)).r;
        float y = texture2D(tH, vUv + vec2(0.,E)).r - texture2D(tH, vUv - vec2(0.,E)).r;
        vec3 n = normalize(vec3(-x * uS, -y * uS, 2.0 * E));
        gl_FragColor = vec4(n * 0.5 + 0.5, h);
      }`,
      { tH: { value: hrt.texture }, uS: { value: strength } }
    );

    const crt = target(size, { srgb: true });
    run(
      crt,
      `varying vec2 vUv; uniform sampler2D tH; const float E = 1.0 / ${size.toFixed(1)};
      ${TILE_NOISE}\n${glsl}
      void main(){
        float h = texture2D(tH, vUv).r;
        // Cheap cavity term: height versus its neighbourhood
        float s = 0.0;
        for (int i = 0; i < 12; i++) {
          float a = float(i) * 2.39996; float r = 2.0 + float(i) * 1.4;
          s += texture2D(tH, vUv + vec2(cos(a), sin(a)) * r * E).r;
        }
        float cav = clamp(0.5 + (h - s / 12.0) * 6.0, 0.0, 1.0);
        vec4 c = surface(vUv, h, cav);
        c.rgb *= mix(0.45, 1.12, cav);
        gl_FragColor = vec4(max(c.rgb, 0.0), clamp(c.a, 0.04, 1.0));
      }`,
      { tH: { value: hrt.texture } }
    );
    hrt.dispose();
    return { map: crt.texture, normalMap: nrt.texture };
  }

  function raw(size, opts, fragmentShader, uniforms) {
    const rt = target(size, opts);
    run(rt, fragmentShader, uniforms);
    return rt.texture;
  }

  return { pbr, raw, target, run };
}
