// Simplifies the scanned models and writes one quantised binary (base64 in JSON, so any host serves it): src/assets/props.json
// Layout: u32 header length, JSON header, then per piece: i16 pos*3, i8 nor*3+pad, u16 uv*2, u16 index.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const SRC = process.argv[2] || '/tmp/ecos-src';
const OUT = path.join(import.meta.dirname, '..', 'src', 'assets', 'props.json');
const req = createRequire(process.env.MESHOPT_FROM || import.meta.url);
const { MeshoptSimplifier } = await import(pathToFileURL(req.resolve('meshoptimizer')).href);
await MeshoptSimplifier.ready;

// asset: [group, atlas, column, row, columns, rows, target triangles]
const ASSETS = {
  rock_moss_set_01: ['rock', 'props', 0, 0, 4, 2, 900],
  rock_moss_set_02: ['rock', 'props', 1, 0, 4, 2, 900],
  tree_stump_01: ['stump', 'props', 2, 0, 4, 2, 2600],
  tree_stump_02: ['stump', 'props', 3, 0, 4, 2, 2600],
  dead_tree_trunk: ['log', 'props', 0, 1, 4, 2, 1700],
  dead_tree_trunk_02: ['log', 'props', 1, 1, 4, 2, 2600],
  dry_branches_medium_01: ['branch', 'props', 2, 1, 4, 2, 1100],
  bark_debris_01: ['chip', 'props', 3, 1, 4, 2, 260],
  shrub_04: ['bush', 'plants', 0, 0, 2, 2, 99999],
  shrub_02: ['scrub', 'plants', 1, 0, 2, 2, 99999],
  nettle_plant: ['nettle', 'plants', 0, 1, 2, 2, 99999],
};

const COMP = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function read(dir, g, bufs, i) {
  const a = g.accessors[i];
  const v = g.bufferViews[a.bufferView];
  const T = COMP[a.componentType];
  const n = N[a.type];
  const out = new Float64Array(a.count * n);
  const base = (v.byteOffset || 0) + (a.byteOffset || 0);
  const stride = v.byteStride || n * T.BYTES_PER_ELEMENT;
  const b = bufs[v.buffer];
  for (let k = 0; k < a.count; k++) {
    const t = new T(b.buffer.slice(b.byteOffset + base + k * stride, b.byteOffset + base + k * stride + n * T.BYTES_PER_ELEMENT));
    for (let j = 0; j < n; j++) out[k * n + j] = t[j];
  }
  return out;
}

function trs(node) {
  if (node.matrix) return node.matrix;
  const [x, y, z, w] = node.rotation || [0, 0, 0, 1];
  const [sx, sy, sz] = node.scale || [1, 1, 1];
  return [
    (1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0,
    2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0,
    2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0,
    0, 0, 0, 1, // pieces are recentred, so translation is irrelevant
  ];
}

/** Leafy plants come as one big mesh; split it into separate shrubs along x. */
function islands(pos, idx, gap) {
  const tri = [];
  for (let i = 0; i < idx.length; i += 3) tri.push([(pos[idx[i] * 3] + pos[idx[i + 1] * 3] + pos[idx[i + 2] * 3]) / 3, i]);
  tri.sort((a, b) => a[0] - b[0]);
  const groups = [[]];
  let last = tri[0][0];
  for (const [x, i] of tri) {
    if (x - last > gap) groups.push([]);
    groups.at(-1).push(idx[i], idx[i + 1], idx[i + 2]);
    last = x;
  }
  return groups;
}

const pieces = [];
const chunks = [];
let offset = 0;
const push = (typed) => {
  const b = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength);
  const pad = Buffer.alloc((4 - (b.length % 4)) % 4);
  const at = offset;
  chunks.push(b, pad);
  offset += b.length + pad.length;
  return at;
};

for (const [asset, [group, atlas, cx, cy, cw, ch, target]] of Object.entries(ASSETS)) {
  const dir = path.join(SRC, 'models', asset);
  const g = JSON.parse(fs.readFileSync(path.join(dir, `${asset}.gltf`)));
  const bufs = g.buffers.map((b) => fs.readFileSync(path.join(dir, b.uri)));
  for (const node of g.nodes) {
    if (node.mesh === undefined) continue;
    const prim = g.meshes[node.mesh].primitives[0];
    const p0 = read(dir, g, bufs, prim.attributes.POSITION);
    const n0 = read(dir, g, bufs, prim.attributes.NORMAL);
    const t0 = read(dir, g, bufs, prim.attributes.TEXCOORD_0);
    const m = trs(node);
    const count = p0.length / 3;
    const pos = new Float32Array(count * 3);
    const nor = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const [x, y, z] = [p0[i * 3], p0[i * 3 + 1], p0[i * 3 + 2]];
      const [a, b, c] = [n0[i * 3], n0[i * 3 + 1], n0[i * 3 + 2]];
      for (let k = 0; k < 3; k++) {
        pos[i * 3 + k] = m[k] * x + m[4 + k] * y + m[8 + k] * z;
        nor[i * 3 + k] = m[k] * a + m[4 + k] * b + m[8 + k] * c;
      }
    }
    const all = Uint32Array.from(read(dir, g, bufs, prim.indices));
    for (const part of atlas === 'plants' ? islands(pos, all, asset === 'shrub_04' ? 0.006 : 0.05) : [all]) {
      let idx = Uint32Array.from(part);
      if (idx.length / 3 < 40) continue;
      if (idx.length / 3 > target) {
        const attr = new Float32Array(count * 5);
        for (let i = 0; i < count; i++) attr.set([nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2], t0[i * 2], t0[i * 2 + 1]], i * 5);
        [idx] = MeshoptSimplifier.simplifyWithAttributes(idx, pos, 3, attr, 5, [0.25, 0.25, 0.25, 1.5, 1.5], null, target * 3, 0.6, []);
        if (idx.length / 3 > target * 1.6) [idx] = MeshoptSimplifier.simplifySloppy(idx, pos, 3, null, target * 3, 0.5);
      }
      const map = new Map();
      const index = new Uint16Array(idx.length);
      for (let i = 0; i < idx.length; i++) {
        if (!map.has(idx[i])) map.set(idx[i], map.size);
        index[i] = map.get(idx[i]);
      }
      const used = [...map.keys()];
      if (used.length > 65535) throw new Error(`${asset}: too many vertices`);
      const lo = [1e9, 1e9, 1e9];
      const hi = [-1e9, -1e9, -1e9];
      for (const v of used) for (let k = 0; k < 3; k++) {
        lo[k] = Math.min(lo[k], pos[v * 3 + k]);
        hi[k] = Math.max(hi[k], pos[v * 3 + k]);
      }
      const off = [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2];
      const size = hi.map((h, k) => h - lo[k]);
      const scale = Math.max(size[0] / 2, size[1], size[2] / 2);
      const P = new Int16Array(used.length * 3);
      const Q = new Int8Array(used.length * 4);
      const T = new Uint16Array(used.length * 2);
      used.forEach((v, i) => {
        const l = Math.hypot(nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2]) || 1;
        for (let k = 0; k < 3; k++) {
          P[i * 3 + k] = Math.round(((pos[v * 3 + k] - off[k]) / scale) * 32767);
          Q[i * 4 + k] = Math.round((nor[v * 3 + k] / l) * 127);
        }
        T[i * 2] = Math.round(((cx + Math.min(1, Math.max(0, t0[v * 2]))) / cw) * 65535);
        T[i * 2 + 1] = Math.round(((cy + Math.min(1, Math.max(0, t0[v * 2 + 1]))) / ch) * 65535);
      });
      pieces.push({ group, atlas, scale: +scale.toFixed(5), size: size.map((s) => +s.toFixed(3)), verts: used.length, tris: index.length / 3, pos: push(P), nor: push(Q), uv: push(T), idx: push(index) });
    }
  }
}
const head = Buffer.from(JSON.stringify(pieces));
const padded = Buffer.concat([head, Buffer.alloc((4 - (head.length % 4)) % 4, 32)]);
const len = Buffer.alloc(4);
len.writeUInt32LE(padded.length);
fs.writeFileSync(OUT, JSON.stringify({ base64: Buffer.concat([len, padded, ...chunks]).toString('base64') }));
for (const p of pieces) console.log(p.group.padEnd(8), String(p.tris).padStart(6), p.size.join(' x '));
console.log((fs.statSync(OUT).size / 1024).toFixed(0), 'KB');
