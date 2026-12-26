import * as THREE from 'three';
import modelsUrl from '../assets/props.json?url';

/**
 * Photographed surfaces and scanned models (CC0, see src/assets/CREDITS.md).
 * Everything is fetched before the world is built and unpacked into the same
 * two-texture layout the baker uses:
 *
 *   map        rgb = albedo (sRGB)      a = roughness
 *   normalMap  rgb = tangent normal     a = height
 *
 * On disk each `_n` file stores normal x, normal y and one extra channel
 * (height for ground surfaces, roughness for the rest).
 */
const files = import.meta.glob('../assets/tex/*.webp', { eager: true, query: '?url', import: 'default' });

// size, tint (linear multiplier) and whether the extra channel is height
const SURFACES = {
  litter: { size: 2048, tint: [0.35, 0.285, 0.235], ground: true },
  moss: { size: 1024, tint: [0.95, 0.90, 0.85], ground: true },
  mud: { size: 2048, tint: [0.42, 0.36, 0.31], ground: true },
  rock: { size: 1024, tint: [0.60, 0.58, 0.55], ground: true },
  bark: { size: 1024, tint: [0.62, 0.58, 0.54] },
  planks: { size: 1024, tint: [0.62, 0.54, 0.47] },
  deadwood: { size: [512, 1024], tint: [0.95, 0.86, 0.76] },
  masonry: { size: 1024, tint: [0.75, 0.75, 0.75] },
  rust: { size: 512, tint: [0.60, 0.55, 0.52] },
  barks: { size: [3072, 1024], tint: [0.72, 0.69, 0.66], clampS: true },
  props: { size: [4096, 2048], tint: [0.78, 0.76, 0.73], clampS: true, clampT: true },
};

let store = null;

const image = (name) =>
  new Promise((resolve, reject) => {
    const url = files[`../assets/tex/${name}.webp`];
    new THREE.TextureLoader().load(url, resolve, undefined, () => reject(new Error(`Não carregou: ${name}`)));
  });

/** Fetch everything. `onProgress(0..1)` drives the boot screen. */
export async function loadAssets(onProgress = () => {}) {
  const names = [...Object.keys(SURFACES).flatMap((k) => [`${k}_d`, `${k}_n`]), 'plants_d', 'plants_n'];
  let done = 0;
  const step = (v) => {
    onProgress(++done / (names.length + 1));
    return v;
  };
  const [bin, ...tex] = await Promise.all([
    fetch(modelsUrl).then((r) => {
      if (!r.ok) throw new Error('Não carregou: props.json');
      return r.json();
    }).then(({ base64 }) => Uint8Array.from(atob(base64), (c) => c.charCodeAt(0)).buffer).then(step),
    ...names.map((n) => image(n).then(step)),
  ]);
  store = { raw: Object.fromEntries(names.map((n, i) => [n, tex[i]])), pieces: unpack(bin) };
}

function unpack(buf) {
  const len = new DataView(buf).getUint32(0, true);
  const list = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len)));
  const base = 4 + len;
  const groups = {};
  for (const p of list) {
    const g = new THREE.BufferGeometry();
    const q = new Int16Array(buf, base + p.pos, p.verts * 3);
    const n = new Int8Array(buf, base + p.nor, p.verts * 4);
    const t = new Uint16Array(buf, base + p.uv, p.verts * 2);
    const pos = new Float32Array(p.verts * 3);
    const nor = new Float32Array(p.verts * 3);
    const uv = new Float32Array(p.verts * 2);
    for (let i = 0; i < p.verts; i++) {
      for (let k = 0; k < 3; k++) {
        pos[i * 3 + k] = (q[i * 3 + k] / 32767) * p.scale;
        nor[i * 3 + k] = n[i * 4 + k] / 127;
      }
      uv[i * 2] = t[i * 2] / 65535;
      uv[i * 2 + 1] = 1 - t[i * 2 + 1] / 65535; // glTF counts v from the top
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(new Uint16Array(buf, base + p.idx, p.tris * 3)), 1));
    (groups[p.group] ||= []).push({ geo: g, size: p.size, atlas: p.atlas });
  }
  return groups;
}

/** Combine the loaded images into the shared surface layout on the GPU. */
export function composeSurfaces(baker, scale, cache) {
  for (const [key, s] of Object.entries(SURFACES)) {
    const size = [].concat(s.size).map((v) => Math.max(128, Math.round(v * scale)));
    const wh = size.length === 1 ? [size[0], size[0]] : size;
    const d = store.raw[`${key}_d`];
    const n = store.raw[`${key}_n`];
    d.colorSpace = THREE.SRGBColorSpace;
    d.anisotropy = 1;
    const uniforms = { tD: { value: d }, tN: { value: n }, uTint: { value: new THREE.Vector3(...s.tint) } };
    const head = 'varying vec2 vUv; uniform sampler2D tD; uniform sampler2D tN; uniform vec3 uTint;';
    const map = baker.raw(wh, { srgb: true }, `${head}
      void main() {
        vec3 c = texture2D(tD, vUv).rgb; float x = texture2D(tN, vUv).b;
        gl_FragColor = vec4(c * uTint, ${s.ground ? 'mix(0.72, 0.98, x)' : 'clamp(x, 0.25, 1.0)'});
      }`, uniforms);
    const normalMap = baker.raw(wh, {}, `${head}
      void main() {
        vec3 t = texture2D(tN, vUv).rgb; vec2 n = t.rg * 2.0 - 1.0;
        float h = ${s.ground ? 't.b' : 'dot(texture2D(tD, vUv).rgb, vec3(0.333))'};
        gl_FragColor = vec4(vec3(n, sqrt(max(1.0 - dot(n, n), 0.04))) * 0.5 + 0.5, h);
      }`, uniforms);
    for (const t of [map, normalMap]) {
      if (s.clampS) t.wrapS = THREE.ClampToEdgeWrapping;
      if (s.clampT) t.wrapT = THREE.ClampToEdgeWrapping;
    }
    d.dispose();
    n.dispose();
    cache[key] = { map, normalMap };
  }
  const p = store.raw.plants_d;
  p.colorSpace = THREE.SRGBColorSpace;
  for (const t of [p, store.raw.plants_n]) {
    t.anisotropy = 4;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  }
  cache.plants = { map: p, normalMap: store.raw.plants_n };
}

/** Scanned pieces of one kind: [{ geo, size: [x, y, z] metres }]. Origin at the base centre. */
export const getPieces = (group) => store.pieces[group];
