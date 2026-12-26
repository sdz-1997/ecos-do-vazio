import * as THREE from 'three';
import { mulberry32 } from './noise.js';
import { merge, tube, displace, place } from '../render/geo.js';
import { surfaceMaterial } from '../render/surfaces.js';
import { atmo, WIND_GLSL } from '../render/atmosphere.js';

// ---------------------------------------------------------------------------
// Foliage atlas (canvas): [0] living spruce bough  [1] sparse bough  [2] fern frond
// ---------------------------------------------------------------------------
function drawBough(ctx, x0, y0, w, h, rng, density, greens) {
  // Bough grows upward from the bottom centre of its cell. Spruce habit: a stem,
  // opposite side shoots, each a slim bottle-brush of short needles with sky between.
  const cx = x0 + w / 2;
  const base = y0 + h - 2;
  const brush = (x, y, a, len, r0, shade) => {
    const steps = Math.max(5, Math.round(len / 2.1));
    let px = x;
    let py = y;
    let ang = a;
    const curl = (rng() - 0.5) * 0.010 - Math.sign(Math.cos(a)) * 0.004;
    const stem = [];
    for (let i = 0; i <= steps; i++) {
      stem.push([px, py, ang, i / steps]);
      ang += curl + (rng() - 0.5) * 0.03;
      px += Math.cos(ang) * (len / steps);
      py += Math.sin(ang) * (len / steps);
    }
    ctx.strokeStyle = '#3a2a1c';
    ctx.lineWidth = Math.max(1.2, r0 * 0.16);
    ctx.beginPath();
    stem.forEach(([sx, sy], i) => ctx[i ? 'lineTo' : 'moveTo'](sx, sy));
    ctx.stroke();
    ctx.lineWidth = 1.35;
    for (const [sx, sy, sa, t] of stem) {
      for (let k = 0; k < 3; k++) {
        if (rng() > density) continue;
        for (const side of [-1, 1]) {
          const [r, g, b] = greens[Math.floor(rng() * greens.length)];
          const v = shade * (0.55 + t * 0.55) * (0.72 + rng() * 0.56);
          ctx.strokeStyle = `rgb(${(r * v) | 0},${(g * v) | 0},${(b * v) | 0})`;
          const na = sa + side * (0.35 + rng() * 0.62);
          const nl = r0 * (0.75 + rng() * 0.5) * (1 - t * t * 0.55);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + Math.cos(na) * nl, sy + Math.sin(na) * nl);
          ctx.stroke();
        }
      }
    }
    return stem;
  };
  const main = brush(cx, base, -Math.PI / 2, h * 0.95, 17, 0.8);
  const gap = 27;
  for (let d = h * 0.05; d < h * 0.92; d += gap * (0.8 + rng() * 0.45)) {
    const t = d / (h * 0.95);
    const [sx, sy, sa] = main[Math.min(main.length - 1, Math.floor(t * main.length))];
    for (const side of [-1, 1]) {
      if (rng() > density + 0.25) continue;
      const reach = w * 0.52 * Math.pow(1 - t, 0.68) * (0.55 + 0.45 * Math.min(1, t * 5)) * (0.72 + rng() * 0.36);
      if (reach < 14) continue;
      const a = sa + side * (0.72 + rng() * 0.22);
      const sub = brush(sx, sy, a, reach, 15, 0.85 + rng() * 0.3);
      for (let u = 0.28 + rng() * 0.1; u < 0.85; u += 0.17 + rng() * 0.08) {
        const [qx, qy, qa] = sub[Math.floor(u * sub.length)];
        const l2 = reach * 0.36 * (1 - u * 0.6);
        if (l2 > 16) brush(qx, qy, qa + (rng() < 0.5 ? -1 : 1) * (0.6 + rng() * 0.25), l2, 12, 0.95 + rng() * 0.3);
      }
    }
  }
}

function drawFern(ctx, x0, y0, w, h, rng) {
  const cx = x0 + w / 2;
  const n = 34;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const y = y0 + h - 4 - t * (h - 14);
    const reach = w * 0.47 * Math.sin(Math.min(1, t * 1.9 + 0.22) * Math.PI * 0.5) * Math.pow(1 - t, 0.62);
    for (const s of [-1, 1]) {
      const g = 78 + rng() * 34 + t * 24;
      ctx.fillStyle = `rgb(${g * 0.66 | 0},${g | 0},${g * 0.34 | 0})`;
      const m = 11;
      for (let k = 0; k < m; k++) {
        const u = k / m;
        const px = cx + s * reach * u;
        const py = y - reach * u * 0.30 + u * u * 5;
        const l = 7.5 * (1 - u * 0.75);
        ctx.beginPath();
        ctx.ellipse(px, py - l * 0.4, 2.8 * (1 - u * 0.4), l, s * 0.35, 0, Math.PI * 2);
        ctx.ellipse(px, py + l * 0.4, 2.6 * (1 - u * 0.4), l * 0.8, -s * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.strokeStyle = '#46502a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, y0 + h);
  ctx.lineTo(cx, y0 + 12);
  ctx.stroke();
}

function foliageAtlas(renderer) {
  const S = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = S * 2;
  canvas.height = S;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.lineCap = 'round';
  const rng = mulberry32(90210);
  const greens = [[62, 88, 60], [48, 76, 54], [80, 100, 62], [66, 86, 68]];
  drawBough(ctx, 0, 0, 640, S, rng, 0.74, greens);
  drawBough(ctx, 660, 0, 500, S, rng, 0.55, [[70, 78, 50], [92, 84, 52], [54, 66, 44]]);
  drawFern(ctx, 1200, 0, 460, S, rng);
  // Bark swatch used by low-detail trunks
  const g = ctx.createLinearGradient(1700, 0, S * 2, 0);
  g.addColorStop(0, '#2b211b');
  g.addColorStop(0.5, '#5a4a3f');
  g.addColorStop(1, '#2b211b');
  ctx.fillStyle = g;
  ctx.fillRect(1690, 0, 358, S);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rng() < 0.6 ? 'rgba(14,9,7,0.35)' : 'rgba(140,120,104,0.16)';
    ctx.fillRect(1690 + rng() * 358, rng() * S, 2 + rng() * 5, 10 + rng() * 60);
  }
  // Bleed colour into transparent texels so mipmaps do not halo
  const img = ctx.getImageData(0, 0, S * 2, S);
  const a = img.data;
  for (let i = 0; i < a.length; i += 4) {
    if (a[i + 3] < 8) {
      const x = (i / 4) % (S * 2);
      a[i] = x < 1190 ? 38 : 58;
      a[i + 1] = x < 1190 ? 54 : 84;
      a[i + 2] = x < 1190 ? 34 : 30;
    }
  }
  const tex = new THREE.DataTexture(a, S * 2, S);
  tex.flipY = true;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  tex.needsUpdate = true;
  return tex;
}

// Atlas cells as [u0, u1]
const W = 2048;
const CELL = { bough: [0, 640 / W], sparse: [660 / W, 1160 / W], fern: [1200 / W, 1660 / W], bark: [1700 / W, 2040 / W] };

// ---------------------------------------------------------------------------
// Geometry builders
// ---------------------------------------------------------------------------

/**
 * A bough card: roofed strip that rises off the trunk then droops under its own
 * weight. Normals lean outward from the crown so clusters shade as one volume.
 */
function boughCard(out, ox, oy, oz, yaw, pitch, len, width, droop, cell, segs, shade, roof) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const [u0, u1] = cell;
  const rows = [];
  let r = 0;
  let y = 0;
  let a = pitch;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const hw = width * 0.5 * (0.55 + 0.45 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5));
    rows.push([r, y, hw, t]);
    a -= droop / segs;
    r += Math.cos(a) * (len / segs);
    y += Math.sin(a) * (len / segs);
  }
  const P = (row, side) => {
    const [rr, yy, hw] = row;
    const lx = side * hw;
    const drop = Math.abs(side) * hw * roof;
    return [ox + cy * rr - sy * lx, oy + yy - drop, oz + sy * rr + cy * lx];
  };
  const N = (p, t) => {
    const nx = p[0];
    const nz = p[2];
    const l = Math.hypot(nx, nz) || 1;
    const k = 0.55 + t * 0.35;
    const ny = 0.75;
    const m = Math.hypot(k, ny);
    return [(nx / l) * k / m, ny / m, (nz / l) * k / m];
  };
  const sides = roof > 0 ? [[-1, 0], [0, 1]] : [[-1, 1]];
  for (let i = 0; i < segs; i++) {
    for (const [s0, s1] of sides) {
      const quad = [[rows[i], s0], [rows[i], s1], [rows[i + 1], s1], [rows[i], s0], [rows[i + 1], s1], [rows[i + 1], s0]];
      for (const [row, s] of quad) {
        const p = P(row, s);
        const n = N(p, row[3]);
        out.pos.push(...p);
        out.nor.push(...n);
        out.uv.push(u0 + (u1 - u0) * (s * 0.5 + 0.5), row[3] * 0.985 + 0.004);
        const k = shade * (0.42 + 0.58 * row[3]);
        out.col.push(k, k, k);
      }
    }
  }
}

function toGeo(o) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(o.pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(o.nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(o.col, 3));
  return g;
}

function spruce(seed, spec) {
  const rng = mulberry32(seed);
  const { H, r0, crown, width, whorls, per, sparse } = spec;
  const bend = [rng() * 0.5 - 0.25, rng() * 0.5 - 0.25];
  const axis = (y) => {
    const t = y / H;
    return [bend[0] * t * t * 1.6, bend[1] * t * t * 1.6];
  };
  const pts = [];
  const nSeg = 11;
  for (let i = 0; i <= nSeg; i++) {
    const t = Math.pow(i / nSeg, 1.5);
    const y = t * H - (i === 0 ? 0.35 : 0);
    const [ax, az] = axis(Math.max(0, y));
    pts.push([ax, y, az, r0 * Math.pow(1 - t, 0.85) * (1 + 0.5 * Math.exp(-y * 2.2)) + 0.012]);
  }
  const trunk = [tube(pts, { sides: 11, uRep: 2, vLen: 2.6, flare: 0.55, seed: seed % 7 })];
  // Snapped dead limbs below the crown
  const stubs = 11;
  for (let i = 0; i < stubs; i++) {
    const y = 0.9 + rng() * (crown + 1.6);
    const a = rng() * Math.PI * 2;
    const [ax, az] = axis(y);
    const l = 0.35 + rng() * 1.5;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const sag = 0.08 + rng() * 0.35;
    trunk.push(tube([
      [ax, y, az, 0.036],
      [ax + c * l * 0.5, y + 0.05 - sag * 0.2, az + s * l * 0.5, 0.022],
      [ax + c * l + (rng() - 0.5) * 0.2, y - sag, az + s * l + (rng() - 0.5) * 0.2, 0.006],
    ], { sides: 4, vLen: 2 }));
  }

  const near = { pos: [], nor: [], uv: [], col: [] };
  const mid = { pos: [], nor: [], uv: [], col: [] };
  for (let w = 0; w < whorls; w++) {
    const t = (w + rng() * 0.6) / whorls;
    const y = crown + (H - crown - 0.25) * Math.pow(t, 0.92);
    const prof = Math.pow(1 - t, 0.78) * (0.86 + rng() * 0.28) * (0.55 + 0.45 * Math.min(1, t * 6 + 0.3));
    const n = Math.max(3, Math.round(per * (1 - t * 0.45)));
    const spin = rng() * Math.PI * 2;
    const [ax, az] = axis(y);
    for (let i = 0; i < n; i++) {
      if (sparse && rng() < 0.22) continue;
      const yaw = spin + (i / n) * Math.PI * 2 + (rng() - 0.5) * 0.5;
      const len = Math.max(0.35, width * prof * (0.78 + rng() * 0.4));
      const pitch = THREE.MathUtils.lerp(-0.05, 0.75, Math.pow(t, 1.6)) + (rng() - 0.5) * 0.22;
      const cell = sparse || rng() < 0.14 ? CELL.sparse : CELL.bough;
      const wd = len * (cell === CELL.bough ? 0.70 : 0.55) + 0.22;
      const shade = 0.72 + rng() * 0.5;
      boughCard(near, ax, y, az, yaw, pitch, len, wd, 0.62 + rng() * 0.35, cell, 3, shade, 0.42);
      if (i % 2 === 0) boughCard(mid, ax, y, az, yaw, pitch, len * 1.08, wd * 1.75, 0.7, cell, 2, shade, 0.4);
    }
  }
  boughCard(near, axis(H - 1)[0], H - 1.0, axis(H - 1)[1], 0, 1.45, 1.35, 0.55, 0.05, CELL.sparse, 2, 1, 0.3);
  boughCard(near, axis(H - 1)[0], H - 1.0, axis(H - 1)[1], 1.6, 1.45, 1.35, 0.55, 0.05, CELL.sparse, 2, 1, 0.3);

  const foliage = toGeo(near);
  const low = tube(pts.filter((_, i) => i % 3 === 0 || i === nSeg), { sides: 5 }).toNonIndexed();
  const uv = low.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, CELL.bark[0] + 0.01 + (CELL.bark[1] - CELL.bark[0] - 0.02) * (uv.getX(i) % 1.0001), 0.02 + ((uv.getY(i) * 0.12) % 0.95));
  return { trunk: merge(trunk), foliage, mid: merge([toGeo(mid), low]), H, width };
}

/** Recursive gnarled dead tree. */
function deadTree(seed) {
  const rng = mulberry32(seed);
  const parts = [];
  const grow = (p, dir, len, r, depth) => {
    const pts = [[p[0], p[1], p[2], r]];
    let [x, y, z] = p;
    let [dx, dy, dz] = dir;
    const n = depth === 0 ? 8 : 5;
    const kids = [];
    for (let i = 1; i <= n; i++) {
      dx += (rng() - 0.5) * (depth ? 0.55 : 0.24);
      dy += (rng() - 0.35) * (depth ? 0.35 : 0.1);
      dz += (rng() - 0.5) * (depth ? 0.55 : 0.24);
      const l = Math.hypot(dx, dy, dz);
      dx /= l; dy /= l; dz /= l;
      x += dx * (len / n); y += dy * (len / n); z += dz * (len / n);
      const t = i / n;
      pts.push([x, y, z, r * (1 - t * 0.82) + 0.004]);
      if (depth < 3 && t > (depth ? 0.25 : 0.38) && rng() < (depth ? 0.6 : 0.95)) kids.push([[x, y, z], [dx, dy, dz], t]);
    }
    parts.push(tube(pts, { sides: depth === 0 ? 10 : depth === 1 ? 6 : 4, uRep: depth === 0 ? 2 : 1, vLen: 2, flare: depth === 0 ? 0.8 : 0, seed }));
    for (const [kp, kd, t] of kids) {
      const a = rng() * Math.PI * 2;
      const s = 0.75 + rng() * 0.6;
      grow(kp, [kd[0] + Math.cos(a) * s, kd[1] * 0.5 + 0.18 + rng() * 0.3, kd[2] + Math.sin(a) * s], len * (0.44 + rng() * 0.2) * (1.15 - t * 0.5), r * (1 - t * 0.75) * 0.62, depth + 1);
    }
  };
  grow([0, -0.3, 0], [0.06, 1, 0.02], 6.4, 0.30, 0);
  return merge(parts);
}

function boulder(seed) {
  const rng = mulberry32(seed);
  const o = rng() * 50;
  const g = new THREE.IcosahedronGeometry(1, 4);
  const planes = Array.from({ length: 9 }, () => {
    const v = new THREE.Vector3(rng() - 0.5, rng() * 0.8 - 0.25, rng() - 0.5).normalize();
    return [v, 0.68 + rng() * 0.22];
  });
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // Chisel flat facets, then soften
    for (const [n, d] of planes) {
      const e = v.dot(n) - d;
      if (e > 0) v.addScaledVector(n, -e * 0.86);
    }
    p.setXYZ(i, v.x, v.y * 0.78, v.z);
  }
  g.computeVertexNormals();
  return displace(g, (x, y, z) => Math.sin(x * 5 + o) * Math.sin(y * 6 + o) * Math.sin(z * 5.5) * 0.045);
}

function fallenLog(seed) {
  const rng = mulberry32(seed);
  const pts = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    pts.push([(t - 0.5) * 6.2, Math.sin(t * 3 + seed) * 0.05, Math.sin(t * 2.2) * 0.22, 0.30 - t * 0.11 + (i === 0 ? 0.1 : 0)]);
  }
  const parts = [tube(pts, { sides: 12, uRep: 2, vLen: 2.4, cap: true })];
  for (let i = 0; i < 7; i++) {
    const x = (rng() - 0.3) * 4.4;
    const a = rng() * Math.PI - 0.2;
    const l = 0.3 + rng() * 0.8;
    parts.push(tube([[x, 0, 0.1, 0.06], [x + 0.1, Math.sin(a) * l * 0.6, Math.cos(a) * l * 0.6, 0.04], [x + 0.25, Math.sin(a) * l, Math.cos(a) * l, 0.012]], { sides: 5, vLen: 2 }));
  }
  // Torn root plate
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + rng();
    const l = 0.6 + rng() * 0.5;
    parts.push(tube([[-3.0, 0, 0, 0.11], [-3.25, Math.sin(a) * l * 0.6, Math.cos(a) * l * 0.6, 0.06], [-3.1 - rng() * 0.3, Math.sin(a) * l, Math.cos(a) * l, 0.012]], { sides: 5, vLen: 2 }));
  }
  return merge(parts);
}

// ---------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------
function foliageMaterial(tex, { wind = true, backlight = 1, card = false } = {}) {
  const mat = new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.78, metalness: 0 });
  mat.alphaToCoverage = true;
  mat.customProgramCacheKey = () => `foliage${wind}${backlight}${card}`;
  mat.onBeforeCompile = (s) => {
    s.uniforms.uTime = atmo.uTime;
    s.uniforms.uWind = atmo.uWind;
    s.uniforms.uTexSize = { value: new THREE.Vector2(tex.image.width, tex.image.height) };
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${WIND_GLSL}`).replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      ${
        wind
          ? `vec3 ip = instanceMatrix[3].xyz;
        float reachW = length(transformed.xz);
        vec2 wv = windAt(ip.xz + transformed.xz * 0.4);
        transformed.xz += wv * (0.010 * reachW + 0.0011 * transformed.y * transformed.y * 0.35);
        transformed.y += (wv.x + wv.y) * 0.014 * reachW;`
          : ''
      }`
    );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec2 uTexSize;')
      .replace(
        '#include <alphatest_fragment>',
        `{ vec2 tx = vMapUv * uTexSize; float ml = max(0.0, 0.5 * log2(max(dot(dFdx(tx), dFdx(tx)), dot(dFdy(tx), dFdy(tx)))));
          diffuseColor.a = min(diffuseColor.a * (1.0 + ml * 0.13), 1.0); }
        #include <alphatest_fragment>`
      )
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        ${
          card // flat cards take the shading of the round crown they stand for
            ? 'normal = normalize(normalize(vViewPosition) * 0.80 + mat3(viewMatrix) * vec3(0.0, 0.22, 0.0) + normalize(vNormal) * 0.12);'
            : 'normal = normalize(vNormal);'
        }`)
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        { // Moonlight bleeding through the needles when looking toward the moon
          float thru = pow(max(dot(-geometryViewDir, directionalLights[0].direction), 0.0), 3.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * (thru * ${(0.24 * backlight).toFixed(3)} + 0.02);
        }
        #endif`
      );
  };
  return mat;
}

/** Bake a tree into a card for the far LOD. */
function bakeImpostor(renderer, tree, barkMap, atlas) {
  const S = [256, 512];
  const rt = new THREE.WebGLRenderTarget(S[0], S[1], {
    colorSpace: THREE.SRGBColorSpace, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
  });
  const scene = new THREE.Scene();
  const hw = tree.width * 1.12;
  const cam = new THREE.OrthographicCamera(-hw, hw, tree.H + 0.1, -0.1, -20, 20);
  scene.add(new THREE.Mesh(tree.trunk, new THREE.MeshBasicMaterial({ map: barkMap })));
  const fm = new THREE.MeshBasicMaterial({ map: atlas, vertexColors: true, alphaTest: 0.3, side: THREE.DoubleSide });
  scene.add(new THREE.Mesh(tree.foliage, fm));
  const prev = renderer.getClearColor(new THREE.Color());
  const pa = renderer.getClearAlpha();
  renderer.setClearColor(0x10170f, 0);
  renderer.setRenderTarget(rt);
  renderer.clear();
  renderer.render(scene, cam);
  renderer.setRenderTarget(null);
  renderer.setClearColor(prev, pa);
  rt.texture.image = { width: S[0], height: S[1] };

  const out = { pos: [], nor: [], uv: [], col: [] };
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI;
    const c = Math.cos(a) * hw;
    const s = Math.sin(a) * hw;
    for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
      const x = (u * 2 - 1) * c;
      const z = (u * 2 - 1) * s;
      out.pos.push(x, v * (tree.H + 0.2) - 0.1, z);
      const l = Math.hypot(x, z) || 1;
      out.nor.push((x / l) * 0.6, 0.8, (z / l) * 0.6);
      out.uv.push(u, v);
      out.col.push(1, 1, 1);
    }
  }
  return { geo: toGeo(out), tex: rt.texture };
}

// ---------------------------------------------------------------------------
// Forest: bucketed LOD instancing
// ---------------------------------------------------------------------------
const NEAR = 30;
const MID = 74;

export function createForest(renderer, parent, data) {
  const atlas = foliageAtlas(renderer);
  const bark = surfaceMaterial('bark', { vertexColors: false, normal: 1.1 });
  const specs = [
    spruce(11, { H: 13.5, r0: 0.27, crown: 2.3, width: 2.9, whorls: 25, per: 6, sparse: false }),
    spruce(29, { H: 17.0, r0: 0.31, crown: 5.4, width: 2.5, whorls: 24, per: 6, sparse: true }),
  ];
  const nearMat = foliageMaterial(atlas);
  const midMat = foliageMaterial(atlas, { wind: false });
  const meshes = [];
  const inst = (geo, mat, n, cast) => {
    const m = new THREE.InstancedMesh(geo, mat, n);
    m.count = 0;
    m.frustumCulled = false;
    m.castShadow = cast;
    m.receiveShadow = true;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    parent.add(m);
    meshes.push(m);
    return m;
  };

  const species = specs.map((sp, k) => {
    const list = data.filter((t) => t.kind === k);
    const imp = bakeImpostor(renderer, sp, bark.map, atlas);
    const n = list.length;
    const col = (m) => {
      m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3);
      return m;
    };
    const tag = (mesh) => {
      mesh.userData.lod = 'mid';
      return mesh;
    };
    return {
      list,
      trunk: inst(sp.trunk, bark, n, true),
      leaf: col(inst(sp.foliage, nearMat, n, true)),
      mid: col(tag(inst(sp.mid, midMat, n, true))),
      far: col(inst(imp.geo, foliageMaterial(imp.tex, { wind: false, backlight: 0.22, card: true }), n, false)),
    };
  });

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  for (const t of data) {
    q.setFromEuler(e.set(t.leanX, t.rotY, t.leanZ));
    t.matrix = new Float32Array(16);
    m.compose(p.set(t.x, t.y, t.z), q, s.set(t.scale, t.scale * t.tall, t.scale)).toArray(t.matrix);
  }

  let lastX = 1e9;
  let lastZ = 1e9;
  let limit = data.length;

  function put(mesh, t) {
    const i = mesh.count++;
    mesh.instanceMatrix.array.set(t.matrix, i * 16);
    if (mesh.instanceColor) {
      const a = mesh.instanceColor.array;
      a[i * 3] = t.r;
      a[i * 3 + 1] = t.g;
      a[i * 3 + 2] = t.b;
    }
  }

  function rebucket(x, z, force = false) {
    if (!force && Math.hypot(x - lastX, z - lastZ) < 2.5) return;
    lastX = x;
    lastZ = z;
    for (const sp of species) {
      sp.trunk.count = sp.leaf.count = sp.mid.count = sp.far.count = 0;
      for (const t of sp.list) {
        if (t.index >= limit && !t.decor) continue;
        const d = Math.hypot(t.x - x, t.z - z);
        if (d < NEAR) {
          put(sp.trunk, t);
          put(sp.leaf, t);
        } else if (d < MID) put(sp.mid, t);
        else put(sp.far, t);
      }
      for (const mesh of [sp.trunk, sp.leaf, sp.mid, sp.far]) {
        mesh.instanceMatrix.clearUpdateRanges();
        mesh.instanceMatrix.addUpdateRange(0, mesh.count * 16);
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) {
          mesh.instanceColor.clearUpdateRanges();
          mesh.instanceColor.addUpdateRange(0, mesh.count * 3);
          mesh.instanceColor.needsUpdate = true;
        }
      }
    }
  }

  return {
    atlas,
    update: rebucket,
    setLimit(n) {
      limit = n;
      rebucket(lastX === 1e9 ? 0 : lastX, lastZ === 1e9 ? 0 : lastZ, true);
    },
  };
}

export function createScatter(parent, geo, mat, items, { cast = true } = {}) {
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  const o = new THREE.Object3D();
  items.forEach((t, i) => {
    o.position.set(t.x, t.y, t.z);
    o.rotation.set(t.rx || 0, t.rotY || 0, t.rz || 0);
    o.scale.set(t.sx ?? t.scale ?? 1, t.sy ?? t.scale ?? 1, t.sz ?? t.scale ?? 1);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  });
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  parent.add(mesh);
  return mesh;
}

// ---------------------------------------------------------------------------
// Ground cover: a toroidal patch of instances that follows the viewer on the GPU
// ---------------------------------------------------------------------------
function groundCover(parent, ground, { geo, count, span, mat, key, minVeg, height, seed }) {
  const rng = mulberry32(seed);
  const g = new THREE.InstancedBufferGeometry();
  for (const k of Object.keys(geo.attributes)) g.setAttribute(k, geo.attributes[k]);
  if (geo.index) g.setIndex(geo.index);
  const a = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    a[i * 4] = rng() * span;
    a[i * 4 + 1] = rng() * span;
    a[i * 4 + 2] = rng() * Math.PI * 2;
    a[i * 4 + 3] = rng();
  }
  g.setAttribute('aInst', new THREE.InstancedBufferAttribute(a, 4));
  g.instanceCount = count;
  const base = mat.onBeforeCompile;
  mat.customProgramCacheKey = () => `cover-${key}`;
  mat.onBeforeCompile = (s) => {
    if (base) base(s);
    Object.assign(s.uniforms, {
      uTime: atmo.uTime, uWind: atmo.uWind, uViewer: atmo.uViewer,
      tHeight: { value: ground.heightTex }, tMask: { value: ground.maskTex },
    });
    if (!s.vertexShader.includes('windAt')) s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${WIND_GLSL}`);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aInst; uniform vec3 uViewer; uniform sampler2D tHeight; uniform sampler2D tMask;
        varying float vTip; varying float vRnd;
        const float SPAN = ${span.toFixed(1)};
        vec2 cvBase; float cvScale; mat2 cvRot;
        float groundY(vec2 p) {
          const float N = ${ground.heightTex.image.width.toFixed(1)};
          return texture2D(tHeight, (p / ${ground.size.toFixed(1)} + 0.5) * ((N - 1.0) / N) + 0.5 / N).r;
        }
        void coverSetup() {
          cvBase = uViewer.xz + mod(aInst.xy - uViewer.xz, SPAN) - SPAN * 0.5;
          float veg = texture2D(tMask, cvBase / ${ground.maskSpan.toFixed(1)} + 0.5).a;
          float edge = 1.0 - smoothstep(SPAN * 0.30, SPAN * 0.49, distance(cvBase, uViewer.xz));
          float keep = smoothstep(${minVeg.toFixed(2)}, ${(minVeg + 0.28).toFixed(2)}, veg - (aInst.w - 0.5) * 0.42);
          float y = groundY(cvBase);
          keep *= step(y, 6.0);
          cvScale = edge * keep * mix(0.55, 1.25, fract(aInst.w * 13.7)) * ${height.toFixed(2)};
          float c = cos(aInst.z), s = sin(aInst.z); cvRot = mat2(c, s, -s, c);
        }`
      )
      .replace('#include <beginnormal_vertex>', `coverSetup();\nvec3 objectNormal = normal;\nobjectNormal.xz = cvRot * objectNormal.xz;`)
      .replace(
        '#include <begin_vertex>',
        `vec3 transformed = position * cvScale;
        transformed.xz = cvRot * transformed.xz;
        vTip = clamp(position.y, 0.0, 1.0); vRnd = aInst.w;
        vec2 wv = windAt(cvBase);
        transformed.xz += wv * vTip * vTip * 0.085;
        // Bend away from the walker
        vec2 aw = cvBase - uViewer.xz; float al = length(aw);
        transformed.xz += aw / max(al, 0.05) * smoothstep(1.1, 0.2, al) * vTip * 0.32;
        transformed.xz += cvBase; transformed.y += groundY(cvBase) - 0.02;`
      );
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTip; varying float vRnd;');
  };
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return { mesh, setFraction: (f) => { g.instanceCount = Math.floor(count * f); } };
}

export function createGroundCover(parent, ground, atlas) {
  // Grass tuft: seven curved, tapering blades
  const rng = mulberry32(5);
  const pos = [];
  const nor = [];
  const idx = [];
  for (let b = 0; b < 7; b++) {
    const a = rng() * Math.PI * 2;
    const r = rng() * 0.13;
    const ox = Math.cos(a) * r;
    const oz = Math.sin(a) * r;
    const f = a + (rng() - 0.5) * 1.6;
    const h = 0.55 + rng() * 0.45;
    const lean = 0.12 + rng() * 0.42;
    const w = 0.013 + rng() * 0.010;
    const c = Math.cos(f);
    const s = Math.sin(f);
    const base = pos.length / 3;
    for (const t of [0, 0.38, 0.72, 1]) {
      const out = lean * t * t;
      const hw = w * (1 - t * t * 0.95);
      for (const side of t === 1 ? [0] : [-1, 1]) {
        pos.push(ox + c * out - s * hw * side, h * t, oz + s * out + c * hw * side);
        nor.push(c * 0.35 - s * side * 0.35, 0.86, s * 0.35 + c * side * 0.35);
      }
    }
    idx.push(base, base + 1, base + 3, base, base + 3, base + 2, base + 2, base + 3, base + 5, base + 2, base + 5, base + 4, base + 4, base + 5, base + 6);
  }
  const tuft = new THREE.BufferGeometry();
  tuft.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  tuft.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  tuft.setIndex(idx);
  const grassMat = new THREE.MeshStandardMaterial({ roughness: 0.72, side: THREE.DoubleSide });
  grassMat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <map_fragment>',
        `vec3 gc = mix(vec3(0.030, 0.042, 0.012), vec3(0.105, 0.112, 0.040), vTip);
         gc = mix(gc, vec3(0.170, 0.128, 0.062) * (0.4 + vTip), step(0.62, fract(vRnd * 7.7)) * 0.75);
         diffuseColor.rgb = gc * mix(0.30, 1.0, vTip);`
      )
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>\nnormal = normalize(vNormal);`);
  };
  const grass = groundCover(parent, ground, { geo: tuft, count: 14000, span: 40, mat: grassMat, key: 'grass', minVeg: 0.22, height: 0.44, seed: 71 });

  // Fern: seven arching fronds
  const o = { pos: [], nor: [], uv: [], col: [] };
  for (let i = 0; i < 7; i++) {
    boughCard(o, 0, 0.02, 0, (i / 7) * Math.PI * 2 + rng() * 0.6, 1.05 - rng() * 0.3, 1.0, 0.36, 1.5, CELL.fern, 4, 0.8 + rng() * 0.4, 0.25);
  }
  const fernMat = foliageMaterial(atlas, { wind: false });
  const fern = groundCover(parent, ground, { geo: toGeo(o), count: 620, span: 58, mat: fernMat, key: 'fern', minVeg: 0.62, height: 0.92, seed: 133 });

  return {
    setQuality(f) {
      grass.setFraction(f);
      fern.setFraction(Math.min(1, f * 1.3));
    },
  };
}

export { deadTree, boulder, fallenLog, foliageMaterial, CELL, place };
