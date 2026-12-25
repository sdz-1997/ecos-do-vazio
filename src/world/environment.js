import * as THREE from 'three';
import { CONFIG, LORE_NOTES } from '../core/config.js';
import { getVoidPhaseForShards } from '../core/state.js';
import {
  clamp,
  lerp,
  smoothstep,
  mulberry32,
  fbm,
  ridgedFbm,
} from './noise.js';

// ---------------------------------------------------------------------------
// Geometry & Texture Helpers (100% Procedural — Zero External Assets)
// ---------------------------------------------------------------------------

function normalizeForMerge(geom) {
  const g = geom.index ? geom.toNonIndexed() : geom.clone();
  if (!g.getAttribute('normal')) {
    g.computeVertexNormals();
  }
  const pos = g.getAttribute('position');
  if (!g.getAttribute('uv')) {
    const uvs = new Float32Array(pos.count * 2);
    g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  }
  if (!g.getAttribute('color')) {
    const cols = new Float32Array(pos.count * 3);
    cols.fill(1);
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  }
  return g;
}

function mergeSimpleGeometries(geometries) {
  const normalized = geometries.map(normalizeForMerge);
  let totalVerts = 0;
  for (let i = 0; i < normalized.length; i++) {
    totalVerts += normalized[i].getAttribute('position').count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const colors = new Float32Array(totalVerts * 3);

  let offset = 0;
  for (let i = 0; i < normalized.length; i++) {
    const g = normalized[i];
    const p = g.getAttribute('position');
    const n = g.getAttribute('normal');
    const u = g.getAttribute('uv');
    const c = g.getAttribute('color');

    positions.set(p.array, offset * 3);
    normals.set(n.array, offset * 3);
    uvs.set(u.array, offset * 2);
    colors.set(c.array, offset * 3);

    offset += p.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  merged.computeBoundingSphere();
  return merged;
}

function applyVertexGradient(geom, cBottomHex, cTopHex, yMin, yMax) {
  const g = geom.index ? geom.toNonIndexed() : geom;
  const pos = g.getAttribute('position');
  const cols = new Float32Array(pos.count * 3);
  const cBot = new THREE.Color(cBottomHex);
  const cTop = new THREE.Color(cTopHex);
  const tmp = new THREE.Color();
  const invSpan = 1 / Math.max(0.001, yMax - yMin);
  for (let i = 0; i < pos.count; i++) {
    const t = clamp((pos.getY(i) - yMin) * invSpan, 0, 1);
    tmp.copy(cBot).lerp(cTop, t);
    cols[i * 3] = tmp.r;
    cols[i * 3 + 1] = tmp.g;
    cols[i * 3 + 2] = tmp.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

function createWoodTexture(seed = 41, repeatX = 1, repeatY = 1) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(seed);

  ctx.fillStyle = '#3b2b1f';
  ctx.fillRect(0, 0, size, size);

  const plankCount = 8;
  const plankH = size / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const y0 = p * plankH;
    const tone = (rng() - 0.5) * 20;
    const r = clamp(Math.round(62 + tone), 36, 92);
    const g = clamp(Math.round(45 + tone * 0.72), 26, 68);
    const b = clamp(Math.round(31 + tone * 0.5), 18, 48);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y0, size, plankH - 2);

    // Grain streaks
    for (let s = 0; s < 28; s++) {
      const sy = y0 + rng() * (plankH - 3);
      const dark = rng() > 0.4;
      ctx.fillStyle = dark ? 'rgba(18,12,8,0.22)' : 'rgba(120,92,62,0.12)';
      ctx.fillRect(0, sy, size, 1 + rng() * 1.5);
    }

    // Occasional moss smear along seam
    if (rng() > 0.55) {
      const mx = rng() * size * 0.7;
      ctx.fillStyle = 'rgba(34, 48, 30, 0.28)';
      ctx.fillRect(mx, y0 + plankH - 6, 30 + rng() * 60, 5);
    }

    // Seam line
    ctx.fillStyle = 'rgba(10, 7, 5, 0.85)';
    ctx.fillRect(0, y0 + plankH - 2, size, 2);

    // End joint + nail heads
    const jx = Math.floor(rng() * size);
    ctx.fillStyle = 'rgba(10, 7, 5, 0.75)';
    ctx.fillRect(jx, y0, 2, plankH);
    ctx.fillStyle = '#1d1c1b';
    ctx.fillRect((jx + 8) % size, y0 + 6, 3, 3);
    ctx.fillRect((jx + 8) % size, y0 + plankH - 9, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShingleTexture(repeatX = 3, repeatY = 2) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(99);

  ctx.fillStyle = '#1f2326';
  ctx.fillRect(0, 0, size, size);

  const rows = 10;
  const cols = 8;
  const rh = size / rows;
  const cw = size / cols;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset;
      const y = r * rh;
      const v = Math.round(36 + (rng() - 0.5) * 18);
      const moss = rng() > 0.75 ? 10 : 0;
      ctx.fillStyle = `rgb(${v}, ${v + 2 + moss}, ${v + 6})`;
      ctx.fillRect(x + 1, y + 1, cw - 2, rh - 3);
      ctx.fillStyle = 'rgba(8, 10, 12, 0.75)';
      ctx.fillRect(x, y + rh - 2, cw, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStoneTexture(seed = 77, runic = false) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(seed);

  ctx.fillStyle = '#3b4147';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 950; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const s = 2 + rng() * 14;
    const v = Math.round(44 + (rng() - 0.5) * 44);
    ctx.fillStyle = `rgba(${v},${v + 3},${v + 8},0.28)`;
    ctx.fillRect(x, y, s, s * (0.5 + rng()));
  }

  // Cracks
  ctx.strokeStyle = 'rgba(14, 16, 20, 0.65)';
  ctx.lineWidth = 1.5;
  for (let c = 0; c < 12; c++) {
    ctx.beginPath();
    let cx = rng() * size;
    let cy = rng() * size;
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) {
      cx += (rng() - 0.5) * 34;
      cy += (rng() - 0.5) * 34;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  if (runic) {
    ctx.strokeStyle = 'rgba(130, 175, 200, 0.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.25, 0, Math.PI * 2);
    ctx.stroke();
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(size / 2 + Math.cos(a) * size * 0.25, size / 2 + Math.sin(a) * size * 0.25);
      ctx.lineTo(size / 2 + Math.cos(a) * size * 0.38, size / 2 + Math.sin(a) * size * 0.38);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createParchmentTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(313);

  ctx.fillStyle = '#c8b48b';
  ctx.fillRect(0, 0, 128, 160);

  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(92,68,42,0.1)' : 'rgba(240,224,185,0.12)';
    ctx.fillRect(rng() * 128, rng() * 160, 6 + rng() * 18, 2 + rng() * 8);
  }
  ctx.strokeStyle = 'rgba(42, 28, 16, 0.72)';
  ctx.lineWidth = 2;
  for (let y = 26; y < 140; y += 12) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(16 + 68 + rng() * 28, y + (rng() - 0.5) * 2);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(110, 26, 22, 0.36)';
  ctx.beginPath();
  ctx.arc(94, 124, 14, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRitualDiscTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#1f242c';
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 250);
  grad.addColorStop(0, '#364354');
  grad.addColorStop(0.6, '#232933');
  grad.addColorStop(1, '#181c22');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 252, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(145, 210, 255, 0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 226, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 178, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 96, 0, Math.PI * 2);
  ctx.stroke();

  // Ten radial rune lines matching obelisks
  for (let i = 0; i < 10; i++) {
    const a = ((i + 0.5) / 10) * Math.PI * 2 + Math.PI * 0.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96);
    ctx.lineTo(cx + Math.cos(a) * 226, cy + Math.sin(a) * 226);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 202, cy + Math.sin(a) * 202, 10, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------------------------------------------------------------------------
// Instanced Prop Geometries
// ---------------------------------------------------------------------------

function buildPineTrunkGeometry() {
  const g = new THREE.CylinderGeometry(0.11, 0.34, 6.2, 6, 3);
  g.translate(0, 3.1, 0);
  // Subtle organic taper twist
  const pos = g.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y > 0.2) {
      pos.setX(i, pos.getX(i) + Math.sin(y * 0.65) * 0.06);
      pos.setZ(i, pos.getZ(i) + Math.cos(y * 0.5) * 0.05);
    }
  }
  g.computeVertexNormals();
  return g;
}

function buildPineFoliageGeometry() {
  const rng = mulberry32(551);
  const tiers = [
    { r: 2.35, h: 3.1, y: 3.3, bot: 0x3b4d42, top: 0x8da997 },
    { r: 1.9, h: 2.9, y: 5.1, bot: 0x455b4e, top: 0xa2bfb0 },
    { r: 1.4, h: 2.6, y: 6.75, bot: 0x526e5f, top: 0xc2d8ce },
    { r: 0.85, h: 2.1, y: 8.2, bot: 0x628070, top: 0xdceae6 },
  ];
  const parts = tiers.map((t) => {
    const cone = new THREE.ConeGeometry(t.r, t.h, 7, 1);
    const pos = cone.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      const py = pos.getY(i);
      if (py < 0) {
        pos.setX(i, pos.getX(i) * (0.86 + rng() * 0.28));
        pos.setZ(i, pos.getZ(i) * (0.86 + rng() * 0.28));
        pos.setY(i, py + (rng() - 0.5) * 0.25);
      }
    }
    cone.translate(0, t.y, 0);
    cone.computeVertexNormals();
    return applyVertexGradient(cone, t.bot, t.top, t.y - t.h * 0.5, t.y + t.h * 0.5);
  });
  return mergeSimpleGeometries(parts);
}

function buildDeadTreeGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.1, 0.36, 7.2, 6, 4);
  trunk.translate(0, 3.6, 0);
  const pos = trunk.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    pos.setX(i, pos.getX(i) + Math.sin(y * 0.55) * 0.28);
    pos.setZ(i, pos.getZ(i) + Math.cos(y * 0.42) * 0.18);
  }
  trunk.computeVertexNormals();
  parts.push(applyVertexGradient(trunk, 0x262220, 0x4b4642, 0, 7.2));

  const branches = [
    { len: 2.9, r0: 0.04, r1: 0.11, y: 4.5, rx: 0.72, rz: 0.55 },
    { len: 2.4, r0: 0.035, r1: 0.1, y: 5.2, rx: -0.68, rz: -0.78 },
    { len: 2.1, r0: 0.03, r1: 0.09, y: 3.4, rx: 0.35, rz: -0.98 },
    { len: 1.7, r0: 0.025, r1: 0.07, y: 6.1, rx: -0.82, rz: 0.42 },
  ];
  for (const b of branches) {
    const br = new THREE.CylinderGeometry(b.r0, b.r1, b.len, 5, 1);
    br.translate(0, b.len * 0.5, 0);
    br.rotateZ(b.rz);
    br.rotateX(b.rx);
    br.translate(0, b.y, 0);
    parts.push(applyVertexGradient(br, 0x2f2a26, 0x5c5752, b.y - 1, b.y + b.len));
  }
  return mergeSimpleGeometries(parts);
}

function buildBoulderGeometry() {
  const g = new THREE.IcosahedronGeometry(1.0, 1);
  const pos = g.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const n = 0.78 + 0.36 * (0.5 + 0.5 * fbm(vx * 1.9 + 2.1, vz * 1.9 + vy * 1.3, 2, 2.0, 0.5, 333));
    pos.setXYZ(i, vx * n, vy * n * 0.72, vz * n);
  }
  g.computeVertexNormals();
  return applyVertexGradient(g, 0x2e3338, 0x67726b, -0.7, 0.75);
}

function buildCliffCragGeometry() {
  const g = new THREE.DodecahedronGeometry(1.0, 1);
  const pos = g.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const n = 0.8 + 0.42 * ridgedFbm(vx * 1.4 + 4.3, vz * 1.4 + vy * 1.1, 2, 2.0, 0.5, 709);
    pos.setXYZ(i, vx * n, (vy + 0.35) * n * 1.45, vz * n);
  }
  g.computeVertexNormals();
  return applyVertexGradient(g, 0x1c2026, 0x454f5e, -0.8, 1.8);
}

function buildBrokenPillarGeometry() {
  const parts = [];
  const shaft = new THREE.CylinderGeometry(0.62, 0.72, 7.6, 10, 1);
  const pos = shaft.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) > 3.0) {
      const a = Math.atan2(pos.getZ(i), pos.getX(i));
      pos.setY(i, pos.getY(i) + Math.sin(a * 3.0) * 0.55 - 0.15);
    }
  }
  shaft.computeVertexNormals();
  parts.push(applyVertexGradient(shaft, 0x736c62, 0xd8d0c2, -3.8, 4.2));

  const base = new THREE.BoxGeometry(1.85, 0.7, 1.85);
  base.translate(0, -3.9, 0);
  parts.push(applyVertexGradient(base, 0x5c574f, 0x9e978b, -4.3, -3.4));
  return mergeSimpleGeometries(parts);
}

function buildChainGeometry() {
  const parts = [];
  const linkCount = 12;
  for (let i = 0; i < linkCount; i++) {
    const link = new THREE.TorusGeometry(0.24, 0.055, 6, 10);
    link.scale(0.65, 1.35, 1.0);
    if (i % 2 === 1) link.rotateY(Math.PI * 0.5);
    link.translate(0, -i * 0.56, 0);
    parts.push(applyVertexGradient(link, 0x262020, 0x4a4340, -linkCount * 0.6, 0.2));
  }
  return mergeSimpleGeometries(parts);
}

// ---------------------------------------------------------------------------
// World Lore Notes (Portuguese — Revealing THE VOID)
// ---------------------------------------------------------------------------

function getLoreEntries() {
  const cabinFromConfig = LORE_NOTES && LORE_NOTES[0];
  return {
    cabin: {
      title: cabinFromConfig ? cabinFromConfig.title : 'Bilhete Rasgado — Diário da Cabana',
      body:
        'Acordei no frio sem lembrar quem me trouxe até esta floresta sem estrelas. ' +
        'Uma sombra sem rosto me arrastou através do sono e me deixou diante deste casebre. ' +
        'Deixei a lanterna tática e o facão enferrujado sobre a mesa — use-os com sabedoria. ' +
        'O arco de pedra ao norte exige dez fragmentos para rasgar este lugar.',
    },
    landmarks: [
      {
        landmarkIndex: 1,
        id: 'note_0',
        title: 'Carta do Vigia — Purgatório das Raízes',
        body:
          'A lua cheia nunca se move neste céu. Nenhum amanhecer chega. ' +
          'Descobri tarde demais que esta mata não pertence à Terra: ' +
          'é uma antecâmara onde almas arrancadas vagam enquanto algo antigo escuta cada passo.',
      },
      {
        landmarkIndex: 3,
        id: 'note_1',
        title: 'Pergaminho da Capela Invertida',
        body:
          'As colunas de mármore não pertencem à floresta. Quando o terceiro fragmento cai, ' +
          'o próprio Purgatório racha o chão em brasa. ' +
          'Estamos suspensos exatamente entre o Céu e o Inferno — no vão que ambos esqueceram.',
      },
      {
        landmarkIndex: 5,
        id: 'note_2',
        title: 'Inscrição do Limiar — THE VOID',
        body:
          'Os antigos chamaram este intervalo de O Vazio. ' +
          'Cada fragmento quebrado dilacera o eclipse lunar e enfraquece a gravidade do mundo. ' +
          'Quando o sexto selo se romper, as ruínas suspensas vão descer das nuvens.',
      },
      {
        landmarkIndex: 7,
        id: 'note_3',
        title: 'Último Eco — Aviso Final',
        body:
          'As criaturas caçam pelo som e recuam perante o pulso de ressonância. ' +
          'Afie o facão sempre que encontrar uma pedra de amolar e poupe a bateria no escuro. ' +
          'Ao reunir o décimo fragmento, não olhe para o eclipse — corra direto ao portal!',
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Main World Builder
// ---------------------------------------------------------------------------

export function createWorld(scene, eventBus, initialQuality = 'high') {
  const spawnX = CONFIG.SPAWN_POS.x;
  const spawnZ = CONFIG.SPAWN_POS.z;
  const cabinX = CONFIG.CABIN_POS.x;
  const cabinZ = CONFIG.CABIN_POS.z;
  const portalX = CONFIG.PORTAL_POS.x;
  const portalZ = CONFIG.PORTAL_POS.z;

  // Precompute flat base heights for the 10 landmarks so pedestals rest naturally
  const landmarkHeights = CONFIG.LANDMARKS.map((lm) => {
    const raw = fbm(lm.x * 0.022 + 3.1, lm.z * 0.022 - 1.7, 3, 2.0, 0.5, 101) * 2.1;
    return clamp(raw * 0.55, -0.35, 1.35);
  });

  function distToSegmentSq(px, pz, ax, az, bx, bz) {
    const abx = bx - ax;
    const abz = bz - az;
    const lenSq = abx * abx + abz * abz;
    const t = lenSq > 0 ? clamp(((px - ax) * abx + (pz - az) * abz) / lenSq, 0, 1) : 0;
    const cx = ax + abx * t;
    const cz = az + abz * t;
    const dx = px - cx;
    const dz = pz - cz;
    return dx * dx + dz * dz;
  }

  /**
   * Authoritative terrain elevation shared by mesh, physics, props, and creatures.
   */
  function getHeightAt(x, z) {
    let h = fbm(x * 0.02, z * 0.02, 4, 2.05, 0.5, 101) * 2.85;
    h += ridgedFbm(x * 0.036 + 7.2, z * 0.036 - 4.1, 2, 2.1, 0.5, 404) * 0.9 - 0.35;

    // Gentle flattening around central play areas
    const dSpawn = Math.hypot(x - spawnX, z - spawnZ);
    const wSpawn = 1 - smoothstep(6.0, 16.0, dSpawn);
    h = lerp(h, 0.0, wSpawn);

    const dCabin = Math.hypot(x - cabinX, z - cabinZ);
    const wCabin = 1 - smoothstep(7.5, 15.5, dCabin);
    h = lerp(h, 0.0, wCabin);

    const dPortal = Math.hypot(x - portalX, z - portalZ);
    const wPortal = 1 - smoothstep(10.5, 22.0, dPortal);
    h = lerp(h, 0.0, wPortal);

    // Flatten spawn->cabin dirt road
    const dPathSouth = Math.sqrt(distToSegmentSq(x, z, spawnX, spawnZ + 2, cabinX, cabinZ + 3));
    const wPathSouth = 1 - smoothstep(3.0, 7.5, dPathSouth);
    h = lerp(h, 0.0, wPathSouth);

    // Flatten cabin->portal trail corridor
    const dPathNorth = Math.sqrt(distToSegmentSq(x, z, cabinX, cabinZ - 3.5, portalX, portalZ + 6));
    const wPathNorth = 1 - smoothstep(2.6, 7.0, dPathNorth);
    h = lerp(h, 0.0, wPathNorth);

    // Flatten each landmark shrine clearing
    for (let i = 0; i < CONFIG.LANDMARKS.length; i++) {
      const lm = CONFIG.LANDMARKS[i];
      const d = Math.hypot(x - lm.x, z - lm.z);
      if (d < 13.0) {
        const w = 1 - smoothstep(4.6, 12.5, d);
        h = lerp(h, landmarkHeights[i], w);
      }
    }

    // Organic Chebyshev outer mountain ridge (keeps corner landmarks shard_8 & shard_9 safely inside)
    const warp = fbm(x * 0.035 + 11.4, z * 0.035 - 8.2, 2, 2.0, 0.5, 888) * 6.0;
    const edgeDist = Math.max(Math.abs(x), Math.abs(z)) + warp * 0.5;
    if (edgeDist > 108) {
      const cliffT = smoothstep(108, 139, edgeDist);
      const ridgeNoise = 0.72 + 0.58 * ridgedFbm(x * 0.055, z * 0.055, 3, 2.0, 0.5, 909);
      h += cliffT * cliffT * 21.0 * ridgeNoise;
    }

    // Slight smooth floor deck lift inside cabin & porch so player glides cleanly over doorway
    if (Math.abs(x - cabinX) < 3.55 && z > cabinZ - 3.05 && z < cabinZ + 5.75) {
      const deckW = 1 - smoothstep(cabinZ + 5.15, cabinZ + 5.75, z);
      h = Math.max(h, 0.06 * deckW);
    }

    // Slight ritual circle dais lift
    if (dPortal < 7.8) {
      const daisW = 1 - smoothstep(7.1, 7.8, dPortal);
      h = Math.max(h, 0.08 * daisW);
    }

    return h;
  }

  // Shared groups for tidy cleanup & scene hierarchy
  const worldGroup = new THREE.Group();
  worldGroup.name = 'ecos-world';
  scene.add(worldGroup);

  // -------------------------------------------------------------------------
  // 1. Lighting, Sky Dome, Full Moon & Atmospheric Fog
  // -------------------------------------------------------------------------
  const fogColorCold = new THREE.Color(0x111f34);
  const fogColorPurgatory = new THREE.Color(0x281b1c);
  const fogColorHell = new THREE.Color(0x2c1112);
  const fogColorVoid = new THREE.Color(0x190915);
  scene.fog = new THREE.FogExp2(fogColorCold.getHex(), 0.0112);

  const moonLightColorCold = new THREE.Color(0xc2dcff);
  const moonLightColorPurg = new THREE.Color(0xe6b58f);
  const moonLightColorVoid = new THREE.Color(0xff8f7a);

  const hemiSkyCold = new THREE.Color(0x4c6fa0);
  const hemiSkyVoid = new THREE.Color(0x6e3038);
  const hemiGroundCold = new THREE.Color(0x1a221c);
  const hemiGroundVoid = new THREE.Color(0x2a1410);

  const hemiLight = new THREE.HemisphereLight(hemiSkyCold.getHex(), hemiGroundCold.getHex(), 0.92);
  scene.add(hemiLight);

  const ambientLight = new THREE.AmbientLight(0x162238, 0.34);
  scene.add(ambientLight);

  const moonLightDir = new THREE.Vector3(24, 72, -88);
  const moonLight = new THREE.DirectionalLight(moonLightColorCold.getHex(), 2.45);
  moonLight.position.copy(moonLightDir);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.left = -48;
  moonLight.shadow.camera.right = 48;
  moonLight.shadow.camera.top = 48;
  moonLight.shadow.camera.bottom = -48;
  moonLight.shadow.camera.near = 12;
  moonLight.shadow.camera.far = 210;
  moonLight.shadow.bias = -0.0005;
  moonLight.shadow.normalBias = 0.04;
  scene.add(moonLight);
  scene.add(moonLight.target);

  // Sky Dome (custom GLSL — progressive shift from moonlit forest to eclipse void)
  const skyUniforms = {
    uTime: { value: 0 },
    uVoidCorruption: { value: 0 },
  };
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: skyUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uVoidCorruption;
      varying vec3 vDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm2(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += noise(p) * a;
          p = p * 2.03 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        float c = clamp(uVoidCorruption, 0.0, 1.0);
        float purg = smoothstep(0.18, 0.52, c);
        float hell = smoothstep(0.48, 0.85, c);
        float voidEnd = smoothstep(0.78, 1.0, c);

        // Zenith & horizon gradients shifting across phases
        vec3 zenith0 = vec3(0.028, 0.058, 0.135);
        vec3 horizon0 = vec3(0.088, 0.155, 0.255);

        vec3 zenith1 = vec3(0.075, 0.055, 0.072);
        vec3 horizon1 = vec3(0.22, 0.125, 0.105);

        vec3 zenith2 = vec3(0.16, 0.11, 0.075);
        vec3 horizon2 = vec3(0.30, 0.078, 0.058);

        vec3 zenith3 = vec3(0.032, 0.012, 0.055);
        vec3 horizon3 = vec3(0.26, 0.045, 0.095);

        vec3 zenith = mix(zenith0, zenith1, purg);
        zenith = mix(zenith, zenith2, hell * (1.0 - voidEnd * 0.85));
        zenith = mix(zenith, zenith3, voidEnd);

        vec3 horizon = mix(horizon0, horizon1, purg);
        horizon = mix(horizon, horizon2, hell);
        horizon = mix(horizon, horizon3, voidEnd);

        vec3 col = mix(horizon, zenith, pow(max(h, 0.0001), 0.52));

        // Drifting moonlit / ember clouds
        vec2 uv = vDir.xz / max(vDir.y + 0.22, 0.14);
        float cl = fbm2(uv * 1.45 + vec2(uTime * 0.012, uTime * 0.006));
        float cloudMask = smoothstep(0.42, 0.82, cl) * smoothstep(0.02, 0.28, h);
        vec3 cloudCol0 = vec3(0.14, 0.22, 0.36);
        vec3 cloudCol1 = vec3(0.38, 0.16, 0.09);
        vec3 cloudCol2 = vec3(0.42, 0.09, 0.18);
        vec3 cloudCol = mix(cloudCol0, cloudCol1, smoothstep(0.22, 0.72, c));
        cloudCol = mix(cloudCol, cloudCol2, voidEnd);
        col = mix(col, cloudCol, cloudMask * (0.42 + 0.25 * c));

        // Faint heaven/hell upper sky rift when corruption >= 0.55
        float riftBand = smoothstep(0.45, 0.85, c) * exp(-abs(vDir.x * 2.2) * 2.6) * smoothstep(0.15, 0.75, h);
        float riftFlicker = 0.75 + 0.25 * sin(uTime * 1.3 + vDir.z * 6.0);
        vec3 riftCol = mix(vec3(0.75, 0.52, 0.22), vec3(0.85, 0.24, 0.38), voidEnd);
        col += riftCol * riftBand * riftFlicker * 0.35;

        // Crisp twinkling stars (dim slightly in bright hell haze, sharpen in Void)
        vec2 starGrid = floor(vDir.xz / max(h + 0.18, 0.15) * 95.0);
        float st = hash(starGrid + floor(vDir.y * 120.0) * 1.13);
        float starMask = step(0.9965, st) * smoothstep(0.12, 0.55, h) * (1.0 - cloudMask * 0.85);
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + st * 90.0);
        vec3 starCol = mix(vec3(0.85, 0.92, 1.0), vec3(1.0, 0.78, 0.65), hell);
        col += starCol * starMask * twinkle * (0.85 - 0.35 * purg + 0.25 * voidEnd);

        // Northern sky moonlight glow scatter
        vec3 moonDir = normalize(vec3(0.0, 68.0, -155.0));
        float mDot = max(dot(vDir, moonDir), 0.0);
        vec3 scatterCol = mix(vec3(0.32, 0.48, 0.78), vec3(0.82, 0.34, 0.18), smoothstep(0.28, 0.78, c));
        col += scatterCol * pow(mDot, 10.0) * (0.38 + 0.28 * c);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(235, 32, 20), skyMat);
  skyDome.frustumCulled = false;
  worldGroup.add(skyDome);

  // Full 3D Moon in Northern Sky (immediately visible from spawn looking -Z)
  const moonPos = new THREE.Vector3(0, 68, -155);
  const moonUniforms = {
    uTime: { value: 0 },
    uVoidCorruption: { value: 0 },
  };
  const moonMat = new THREE.ShaderMaterial({
    fog: false,
    uniforms: moonUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vNormalDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = normalize(position);
        vNormalDir = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uVoidCorruption;
      varying vec3 vNormalDir;
      varying vec3 vLocalPos;

      float hash(vec3 p) {
        return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
      }
      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash(i);
        float n100 = hash(i + vec3(1,0,0));
        float n010 = hash(i + vec3(0,1,0));
        float n110 = hash(i + vec3(1,1,0));
        float n001 = hash(i + vec3(0,0,1));
        float n101 = hash(i + vec3(1,0,1));
        float n011 = hash(i + vec3(0,1,1));
        float n111 = hash(i + vec3(1,1,1));
        return mix(
          mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
          mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
          f.z
        );
      }

      void main() {
        float c = clamp(uVoidCorruption, 0.0, 1.0);
        float craters = noise(vLocalPos * 5.2) * 0.55 + noise(vLocalPos * 12.0) * 0.3 + noise(vLocalPos * 24.0) * 0.15;
        vec3 baseMoon = mix(vec3(0.68, 0.78, 0.92), vec3(0.96, 0.98, 1.0), smoothstep(0.32, 0.85, craters));

        // Subtle limb darkening -> eclipse rim glow
        float rim = 1.0 - clamp(abs(vNormalDir.z), 0.0, 1.0);
        vec3 moonCol = baseMoon * (1.05 - rim * 0.25);

        // Eclipse core encroaching as shards collected (3..10)
        float eclipse = smoothstep(0.22, 0.92, c);
        float centerMask = 1.0 - smoothstep(0.45 - eclipse * 0.18, 0.98, rim);
        moonCol = mix(moonCol, vec3(0.06, 0.02, 0.03), eclipse * centerMask * 0.88);

        // Golden-crimson molten fractures across moon surface
        float crackWave = abs(noise(vLocalPos * 7.5 + vec3(0.0, 0.0, c * 0.4)) - 0.5);
        float crackMask = (1.0 - smoothstep(0.015, 0.05 + eclipse * 0.04, crackWave)) * eclipse;
        float pulse = 0.78 + 0.22 * sin(uTime * 2.2 + vLocalPos.y * 6.0);
        vec3 fissureCol = mix(vec3(1.0, 0.65, 0.2), vec3(1.0, 0.18, 0.16), smoothstep(0.45, 1.0, c));
        moonCol += fissureCol * crackMask * 2.1 * pulse;

        // Intense eclipse corona rim
        moonCol += fissureCol * pow(max(rim, 0.0001), 3.0) * eclipse * 1.45;

        gl_FragColor = vec4(moonCol, 1.0);
      }
    `,
  });
  const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(14.5, 32, 24), moonMat);
  moonMesh.position.copy(moonPos);
  moonMesh.frustumCulled = false;
  worldGroup.add(moonMesh);

  // Subtle Halo + Eclipse Ring billboard
  const haloUniforms = {
    uTime: { value: 0 },
    uVoidCorruption: { value: 0 },
  };
  const haloMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    uniforms: haloUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uVoidCorruption;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        float c = clamp(uVoidCorruption, 0.0, 1.0);
        float eclipse = smoothstep(0.2, 0.85, c);

        // Soft silvery glow
        float softGlow = exp(-r * r * 3.6) * (0.48 - eclipse * 0.14);
        vec3 col = mix(vec3(0.55, 0.75, 1.0), vec3(0.95, 0.42, 0.18), eclipse) * softGlow;

        // Glowing golden-crimson eclipse ring expanding near moon rim (~0.52)
        float angle = atan(vUv.y, vUv.x);
        float wobble = sin(angle * 7.0 + uTime * 0.9) * 0.015 + cos(angle * 13.0 - uTime * 1.4) * 0.01;
        float ring = exp(-pow((r - (0.50 + wobble)) * 11.5, 2.0));
        vec3 ringCol = mix(vec3(1.0, 0.72, 0.25), vec3(1.0, 0.18, 0.22), smoothstep(0.5, 1.0, c));
        col += ringCol * ring * (0.12 + eclipse * 0.95);

        gl_FragColor = vec4(col, clamp(length(col), 0.0, 1.0));
      }
    `,
  });
  const moonHalo = new THREE.Mesh(new THREE.PlaneGeometry(58, 58), haloMat);
  moonHalo.position.copy(moonPos);
  moonHalo.lookAt(spawnX, 10, spawnZ);
  worldGroup.add(moonHalo);

  // -------------------------------------------------------------------------
  // 2. Terrain Mesh (1 Draw Call, Vertex-Colored + Hellfire Cracks Shader)
  // -------------------------------------------------------------------------
  const terrainSize = CONFIG.WORLD_SIZE;
  const terrainSegs = 128;
  const terrainGeom = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSegs, terrainSegs);
  terrainGeom.rotateX(-Math.PI * 0.5);

  const tPos = terrainGeom.getAttribute('position');
  const tCols = new Float32Array(tPos.count * 3);
  const cMoss = new THREE.Color(0x212f23);
  const cNeedle = new THREE.Color(0x2c241b);
  const cHollow = new THREE.Color(0x181f1a);
  const cDirt = new THREE.Color(0x4f3f2f);
  const cStone = new THREE.Color(0x2b313a);
  const cAsh = new THREE.Color(0x24262c);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i);
    const y = getHeightAt(x, z);
    tPos.setY(i, y);

    const n1 = 0.5 + 0.5 * fbm(x * 0.07, z * 0.07, 2, 2.0, 0.5, 512);
    tmpCol.copy(cMoss).lerp(cNeedle, smoothstep(0.35, 0.72, n1));
    if (y < -0.15) tmpCol.lerp(cHollow, 0.55);

    // Dirt path from spawn (0, 32) to cabin porch (0, 13)
    const dSouth = Math.sqrt(distToSegmentSq(x, z, spawnX, spawnZ + 2, cabinX, cabinZ + 3.2));
    const edgeNoise = fbm(x * 0.25, z * 0.25, 2, 2.0, 0.5, 611) * 0.65;
    const pathSouthW = 1 - smoothstep(1.35, 3.05, dSouth + edgeNoise);
    tmpCol.lerp(cDirt, pathSouthW * 0.85);

    // Faint stony path from cabin (0, 6.5) to portal (0, -20)
    const dNorth = Math.sqrt(distToSegmentSq(x, z, cabinX, cabinZ - 3.5, portalX, portalZ + 5.5));
    const pathNorthW = 1 - smoothstep(1.0, 2.75, dNorth + edgeNoise * 0.8);
    tmpCol.lerp(cDirt, pathNorthW * 0.52);

    // Portal ritual clearing ash tint
    const dPortal = Math.hypot(x - portalX, z - portalZ);
    const portalW = 1 - smoothstep(7.0, 13.0, dPortal);
    tmpCol.lerp(cAsh, portalW * 0.82);

    // Landmark clearing subtle stone/ash moss ring
    for (let k = 0; k < CONFIG.LANDMARKS.length; k++) {
      const lm = CONFIG.LANDMARKS[k];
      const dl = Math.hypot(x - lm.x, z - lm.z);
      if (dl < 6.0) {
        tmpCol.lerp(cAsh, (1 - smoothstep(2.2, 5.8, dl)) * 0.48);
      }
    }

    // Outer mountain cliffs slate rock color
    if (y > 2.2) {
      tmpCol.lerp(cStone, smoothstep(2.0, 9.5, y) * 0.9);
    }

    tCols[i * 3] = tmpCol.r;
    tCols[i * 3 + 1] = tmpCol.g;
    tCols[i * 3 + 2] = tmpCol.b;
  }
  terrainGeom.setAttribute('color', new THREE.BufferAttribute(tCols, 3));
  terrainGeom.computeVertexNormals();

  const terrainUniforms = {
    uTime: { value: 0 },
    uVoidCorruption: { value: 0 },
  };
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.95,
    metalness: 0.04,
  });
  terrainMat.customProgramCacheKey = () => 'ecos-terrain-cracks-v1';
  terrainMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = terrainUniforms.uTime;
    shader.uniforms.uVoidCorruption = terrainUniforms.uVoidCorruption;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vTerrainWorldPos;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vec4 tWorldPos = modelMatrix * vec4(transformed, 1.0);
        vTerrainWorldPos = tWorldPos.xyz;`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform float uVoidCorruption;
        varying vec3 vTerrainWorldPos;

        float tHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float tNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(tHash(i), tHash(i + vec2(1.0, 0.0)), f.x),
            mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        float corr = clamp(uVoidCorruption, 0.0, 1.0);
        if (corr > 0.16) {
          vec2 p = vTerrainWorldPos.xz;
          float nA = tNoise(p * 0.14);
          float nB = tNoise(p * 0.31 + vec2(7.3, -4.1));
          float ridgeA = 1.0 - abs(nA * 2.0 - 1.0);
          float ridgeB = 1.0 - abs(nB * 2.0 - 1.0);
          float distPortal = length(p - vec2(0.0, -24.0));
          float radialReach = smoothstep(22.0 + corr * 110.0, 0.0, distPortal);
          float width = mix(0.955, 0.905, smoothstep(0.28, 0.95, corr));
          float crack = smoothstep(width, 0.992, ridgeA * 0.78 + ridgeB * 0.28);
          float intensity = smoothstep(0.18, 0.72, corr) * radialReach;
          float pulse = 0.72 + 0.28 * sin(uTime * 2.4 - distPortal * 0.18);
          vec3 emberCol = mix(vec3(1.15, 0.42, 0.06), vec3(1.35, 0.16, 0.22), smoothstep(0.6, 1.0, corr));
          totalEmissiveRadiance += emberCol * crack * intensity * pulse * 1.45;
        }`
      );
  };

  const terrainMesh = new THREE.Mesh(terrainGeom, terrainMat);
  terrainMesh.receiveShadow = true;
  worldGroup.add(terrainMesh);

  // -------------------------------------------------------------------------
  // 3. Static & Dynamic Colliders Array (mutated in-place on setQuality)
  // -------------------------------------------------------------------------
  const colliders = [];
  const fixedColliders = [];

  // Perimeter valley boundary walls
  const bound = CONFIG.WORLD_HALF - 2.0;
  fixedColliders.push(
    { type: 'box', minX: -145, maxX: 145, minZ: -145, maxZ: -bound },
    { type: 'box', minX: -145, maxX: 145, minZ: bound, maxZ: 145 },
    { type: 'box', minX: -145, maxX: -bound, minZ: -145, maxZ: 145 },
    { type: 'box', minX: bound, maxX: 145, minZ: -145, maxZ: 145 }
  );

  // -------------------------------------------------------------------------
  // 4. Walkable Casebre (Cabin at (0, 10))
  // -------------------------------------------------------------------------
  const woodWallTex = createWoodTexture(41, 2, 1);
  const woodFloorTex = createWoodTexture(82, 2, 2);
  const shingleTex = createShingleTexture(3, 2);
  const stoneTex = createStoneTexture(77, false);
  const runicStoneTex = createStoneTexture(109, true);
  const parchmentTex = createParchmentTexture();

  const cabinGroup = new THREE.Group();
  cabinGroup.position.set(cabinX, 0, cabinZ);
  worldGroup.add(cabinGroup);

  const wallMat = new THREE.MeshStandardMaterial({
    map: woodWallTex,
    roughness: 0.9,
    metalness: 0.04,
  });
  const floorMat = new THREE.MeshStandardMaterial({
    map: woodFloorTex,
    roughness: 0.92,
    metalness: 0.02,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    map: shingleTex,
    roughness: 0.88,
    metalness: 0.08,
  });
  const darkBeamMat = new THREE.MeshStandardMaterial({
    color: 0x2a1f16,
    roughness: 0.9,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x22252a,
    roughness: 0.55,
    metalness: 0.72,
  });
  const slitMat = new THREE.MeshBasicMaterial({ color: 0x5c7aa3, transparent: true, opacity: 0.45 });
  const warmGlowMat = new THREE.MeshBasicMaterial({ color: 0xffcd7d });

  const wallParts = [];
  const beamParts = [];
  const roofParts = [];
  const ironParts = [];
  const slitParts = [];
  const glowParts = [];
  const partMat = new THREE.Matrix4();
  const partQuat = new THREE.Quaternion();
  const partEuler = new THREE.Euler();
  const partPos = new THREE.Vector3();
  const partScale = new THREE.Vector3(1, 1, 1);

  function pushPart(bucket, geom, x, y, z, rx = 0, ry = 0, rz = 0) {
    partEuler.set(rx, ry, rz);
    partQuat.setFromEuler(partEuler);
    partPos.set(x, y, z);
    partMat.compose(partPos, partQuat, partScale);
    geom.applyMatrix4(partMat);
    bucket.push(geom);
  }

  // Floor deck (x: -3.5..3.5, z: -3.0..3.0 local) + front porch (z: 3.0..5.2)
  const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(7.28, 0.12, 8.4), floorMat);
  floorMesh.position.set(0, 0.0, 1.05);
  floorMesh.receiveShadow = true;
  cabinGroup.add(floorMesh);

  const wallH = 3.1;
  const wallT = 0.28;
  const wallY = 0.06 + wallH * 0.5;

  // North wall (solid)
  pushPart(wallParts, new THREE.BoxGeometry(7.28, wallH, wallT), 0, wallY, -3.0);
  fixedColliders.push({
    type: 'box',
    minX: cabinX - 3.64,
    maxX: cabinX + 3.64,
    minZ: cabinZ - 3.14,
    maxZ: cabinZ - 2.86,
  });

  // West wall (solid)
  pushPart(wallParts, new THREE.BoxGeometry(wallT, wallH, 6.28), -3.5, wallY, 0);
  fixedColliders.push({
    type: 'box',
    minX: cabinX - 3.64,
    maxX: cabinX - 3.36,
    minZ: cabinZ - 3.14,
    maxZ: cabinZ + 3.14,
  });

  // East wall (solid)
  pushPart(wallParts, new THREE.BoxGeometry(wallT, wallH, 6.28), 3.5, wallY, 0);
  fixedColliders.push({
    type: 'box',
    minX: cabinX + 3.36,
    maxX: cabinX + 3.64,
    minZ: cabinZ - 3.14,
    maxZ: cabinZ + 3.14,
  });

  // Boarded window frames on West & East walls (subtle moonlight slit)
  for (const side of [-1, 1]) {
    pushPart(beamParts, new THREE.BoxGeometry(0.36, 1.05, 1.45), side * 3.5, 1.85, -0.3);
    pushPart(slitParts, new THREE.BoxGeometry(0.38, 0.72, 1.1), side * 3.5, 1.85, -0.3);
    for (let b = -1; b <= 1; b++) {
      pushPart(wallParts, new THREE.BoxGeometry(0.42, 0.14, 1.56), side * 3.5, 1.85 + b * 0.28, -0.3, b * 0.08, 0, 0);
    }
  }

  // South wall with generous 2.4m doorway gap at x: [-1.2 .. +1.2]
  pushPart(wallParts, new THREE.BoxGeometry(2.44, wallH, wallT), -2.42, wallY, 3.0);
  fixedColliders.push({
    type: 'box',
    minX: cabinX - 3.64,
    maxX: cabinX - 1.2,
    minZ: cabinZ + 2.86,
    maxZ: cabinZ + 3.14,
  });

  pushPart(wallParts, new THREE.BoxGeometry(2.44, wallH, wallT), 2.42, wallY, 3.0);
  fixedColliders.push({
    type: 'box',
    minX: cabinX + 1.2,
    maxX: cabinX + 3.64,
    minZ: cabinZ + 2.86,
    maxZ: cabinZ + 3.14,
  });

  // Door lintel & frame (2.38m headroom)
  pushPart(wallParts, new THREE.BoxGeometry(2.4, 0.78, wallT), 0, 2.77, 3.0);
  pushPart(beamParts, new THREE.BoxGeometry(2.68, 0.16, 0.36), 0, 2.38, 3.0);
  for (const sx of [-1.24, 1.24]) {
    pushPart(beamParts, new THREE.BoxGeometry(0.14, 2.4, 0.36), sx, 1.2, 3.0);
  }

  // Swung-open weathered wooden door on left hinge (baked open flush outward so doorway is 100% clear)
  const doorGeom = new THREE.BoxGeometry(1.18, 2.28, 0.09);
  doorGeom.translate(0.59, 1.14, 0);
  pushPart(wallParts, doorGeom, -1.22, 0.08, 3.08, 0, -Math.PI * 0.68, 0);

  // Corner timber posts & porch supports
  for (const px of [-3.54, 3.54]) {
    for (const pz of [-3.04, 3.04]) {
      pushPart(beamParts, new THREE.BoxGeometry(0.24, wallH + 0.1, 0.24), px, wallY, pz);
    }
  }
  for (const px of [-3.15, 3.15]) {
    pushPart(beamParts, new THREE.BoxGeometry(0.2, 2.75, 0.2), px, 1.42, 4.95);
    fixedColliders.push({ type: 'cylinder', x: cabinX + px, z: cabinZ + 4.95, r: 0.16 });
  }
  pushPart(beamParts, new THREE.BoxGeometry(7.6, 0.22, 0.26), 0, 2.78, 4.95);

  // Gable Roof + attic infill triangles
  const roofPitch = 0.44;
  const roofSlopeLen = 4.65;
  const roofDepth = 9.2;
  for (const side of [-1, 1]) {
    pushPart(
      roofParts,
      new THREE.BoxGeometry(roofSlopeLen, 0.18, roofDepth),
      side * 2.02,
      4.08,
      0.95,
      0,
      0,
      -side * roofPitch
    );
  }
  pushPart(beamParts, new THREE.BoxGeometry(0.28, 0.28, roofDepth + 0.15), 0, 5.05, 0.95);

  const gableShape = new THREE.Shape();
  gableShape.moveTo(-3.65, 0);
  gableShape.lineTo(3.65, 0);
  gableShape.lineTo(0, 1.9);
  gableShape.closePath();
  pushPart(wallParts, new THREE.ExtrudeGeometry(gableShape, { depth: 0.26, bevelEnabled: false }), 0, 3.12, -3.13);
  pushPart(wallParts, new THREE.ExtrudeGeometry(gableShape, { depth: 0.26, bevelEnabled: false }), 0, 3.12, 2.87);

  // Warm Flickering Porch Lantern (clearly visible from spawn (0, 32))
  pushPart(ironParts, new THREE.CylinderGeometry(0.025, 0.025, 0.48, 6), 1.58, 2.64, 3.72);
  pushPart(ironParts, new THREE.CylinderGeometry(0.08, 0.18, 0.1, 6), 1.58, 2.5, 3.72);
  pushPart(glowParts, new THREE.CylinderGeometry(0.11, 0.09, 0.24, 8), 1.58, 2.38, 3.72);
  pushPart(ironParts, new THREE.CylinderGeometry(0.14, 0.12, 0.06, 6), 1.58, 2.24, 3.72);

  const porchLight = new THREE.PointLight(0xffa44a, 11.5, 22, 1.55);
  porchLight.position.set(cabinX + 1.58, 2.32, cabinZ + 3.85);
  worldGroup.add(porchLight);

  // Interior wooden table (holds flashlight, machete, torn note + oil lamp)
  const tableLocalZ = -1.45; // world z = 8.55
  pushPart(wallParts, new THREE.BoxGeometry(2.9, 0.09, 1.08), 0, 0.84, tableLocalZ);
  for (const lx of [-1.25, 1.25]) {
    for (const lz of [-0.42, 0.42]) {
      pushPart(beamParts, new THREE.BoxGeometry(0.11, 0.8, 0.11), lx, 0.42, tableLocalZ + lz);
    }
  }
  fixedColliders.push({
    type: 'box',
    minX: cabinX - 1.46,
    maxX: cabinX + 1.46,
    minZ: cabinZ + tableLocalZ - 0.56,
    maxZ: cabinZ + tableLocalZ + 0.56,
  });

  // Interior oil lamp on table corner
  pushPart(ironParts, new THREE.CylinderGeometry(0.08, 0.12, 0.14, 8), 1.18, 0.95, tableLocalZ - 0.25);
  pushPart(glowParts, new THREE.CylinderGeometry(0.045, 0.06, 0.16, 8), 1.18, 1.08, tableLocalZ - 0.25);

  const cabinLamp = new THREE.PointLight(0xff9b40, 6.2, 12.5, 1.65);
  cabinLamp.position.set(cabinX + 0.5, 1.55, cabinZ + tableLocalZ + 0.2);
  worldGroup.add(cabinLamp);

  // Side workbench / crate along East wall (holds whetstone + spare battery)
  const crateLocalX = 2.65;
  const crateLocalZ = 0.6; // world (2.65, 10.6)
  pushPart(beamParts, new THREE.BoxGeometry(1.0, 0.78, 1.72), crateLocalX, 0.42, crateLocalZ);
  pushPart(wallParts, new THREE.BoxGeometry(1.06, 0.06, 1.78), crateLocalX, 0.81, crateLocalZ);
  fixedColliders.push({
    type: 'box',
    minX: cabinX + crateLocalX - 0.54,
    maxX: cabinX + crateLocalX + 0.54,
    minZ: cabinZ + crateLocalZ - 0.9,
    maxZ: cabinZ + crateLocalZ + 0.9,
  });

  function paintGeometry(geom, hex) {
    const g = geom.index ? geom.toNonIndexed() : geom;
    const pos = g.getAttribute('position');
    const cols = new Float32Array(pos.count * 3);
    const col = new THREE.Color(hex);
    for (let i = 0; i < pos.count; i++) {
      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    return g;
  }

  // Flush batched cabin meshes (5 total meshes for entire furnished cabin!)
  const wallBatch = new THREE.Mesh(mergeSimpleGeometries(wallParts), wallMat);
  wallBatch.castShadow = true;
  wallBatch.receiveShadow = true;
  const trimParts = [];
  for (let i = 0; i < beamParts.length; i++) trimParts.push(paintGeometry(beamParts[i], 0x2a1f16));
  for (let i = 0; i < ironParts.length; i++) trimParts.push(paintGeometry(ironParts[i], 0x22252a));
  const rugGeom = new THREE.BoxGeometry(2.6, 0.02, 1.9);
  rugGeom.translate(0, 0.07, 0.45);
  trimParts.push(paintGeometry(rugGeom, 0x452020));
  const trimBatch = new THREE.Mesh(
    mergeSimpleGeometries(trimParts),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.14 })
  );
  trimBatch.castShadow = false;
  trimBatch.receiveShadow = true;
  const roofBatch = new THREE.Mesh(mergeSimpleGeometries(roofParts), roofMat);
  roofBatch.castShadow = false;
  roofBatch.receiveShadow = true;
  const cabinGlowParts = [];
  for (let i = 0; i < slitParts.length; i++) cabinGlowParts.push(paintGeometry(slitParts[i], 0x3b506e));
  for (let i = 0; i < glowParts.length; i++) cabinGlowParts.push(paintGeometry(glowParts[i], 0xffcd7d));
  const cabinGlowBatch = new THREE.Mesh(
    mergeSimpleGeometries(cabinGlowParts),
    new THREE.MeshBasicMaterial({ vertexColors: true })
  );
  cabinGroup.add(wallBatch, trimBatch, roofBatch, cabinGlowBatch);

  // -------------------------------------------------------------------------
  // 5. Interactables System & Builders
  // -------------------------------------------------------------------------
  const interactables = [];
  const readNoteIds = new Set();
  const shardRecords = [];
  const whetRecords = [];
  const batteryRecords = [];
  const loreRecords = [];

  function createFlashlightMesh() {
    const g = new THREE.Group();
    const body = new THREE.CylinderGeometry(0.048, 0.044, 0.34, 10);
    body.rotateZ(Math.PI * 0.5);
    const head = new THREE.CylinderGeometry(0.082, 0.05, 0.12, 10);
    head.rotateZ(Math.PI * 0.5);
    head.translate(0.2, 0, 0);
    const lens = new THREE.CircleGeometry(0.072, 10);
    lens.rotateY(Math.PI * 0.5);
    lens.translate(0.262, 0, 0);
    const solidMesh = new THREE.Mesh(
      mergeSimpleGeometries([
        paintGeometry(body, 0x2c343c),
        paintGeometry(head, 0xc29a48),
        paintGeometry(lens, 0xe7e1d3),
      ]),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.72 })
    );
    g.add(solidMesh);
    const glowRing = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.24, 16),
      new THREE.MeshBasicMaterial({ color: 0x9db2c8, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
    );
    glowRing.rotation.x = -Math.PI * 0.5;
    glowRing.position.y = -0.055;
    g.add(glowRing);
    return g;
  }

  function createMacheteMesh() {
    const g = new THREE.Group();
    const handle = new THREE.BoxGeometry(0.24, 0.048, 0.065);
    handle.translate(-0.26, 0, 0);
    const guard = new THREE.BoxGeometry(0.04, 0.055, 0.11);
    guard.translate(-0.14, 0, 0);
    const blade = new THREE.BoxGeometry(0.56, 0.018, 0.1);
    blade.translate(0.15, 0, 0);
    const tip = new THREE.ConeGeometry(0.052, 0.14, 4);
    tip.rotateZ(-Math.PI * 0.5);
    tip.scale(1, 1, 0.3);
    tip.translate(0.48, 0, 0);
    const solidMesh = new THREE.Mesh(
      mergeSimpleGeometries([
        paintGeometry(handle, 0x3b2618),
        paintGeometry(guard, 0x5c2f1e),
        paintGeometry(blade, 0x8a9299),
        paintGeometry(tip, 0x5c2f1e),
      ]),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.65 })
    );
    g.add(solidMesh);
    const glowRing = new THREE.Mesh(
      new THREE.RingGeometry(0.26, 0.32, 18),
      new THREE.MeshBasicMaterial({ color: 0xd99b43, side: THREE.DoubleSide, transparent: true, opacity: 0.42 })
    );
    glowRing.rotation.x = -Math.PI * 0.5;
    glowRing.position.y = -0.025;
    g.add(glowRing);
    return g;
  }

  const tmpMat4 = new THREE.Matrix4();
  const tmpQuat = new THREE.Quaternion();
  const tmpVec = new THREE.Vector3();
  const tmpScale = new THREE.Vector3(1, 1, 1);
  const tmpZeroScale = new THREE.Vector3(0, 0, 0);
  const upAxis = new THREE.Vector3(0, 1, 0);

  // Shared InstancedMesh builders for notes, whetstones, batteries, shards & halos
  const loreData = getLoreEntries();
  const totalNotes = 1 + loreData.landmarks.length; // 5
  const notePageGeom = new THREE.BoxGeometry(0.32, 0.015, 0.4);
  notePageGeom.rotateY(0.22);
  const notePageMat = new THREE.MeshStandardMaterial({
    map: parchmentTex,
    roughness: 0.9,
    emissive: 0x3b2c14,
    emissiveIntensity: 0.35,
  });
  const notePageInst = new THREE.InstancedMesh(notePageGeom, notePageMat, totalNotes);
  notePageInst.frustumCulled = false;

  const noteRingGeom = new THREE.RingGeometry(0.22, 0.26, 16);
  noteRingGeom.rotateX(-Math.PI * 0.5);
  noteRingGeom.translate(0, 0.005, 0);
  const noteRingMat = new THREE.MeshBasicMaterial({
    color: 0xd9be82,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.4,
  });
  const noteRingInst = new THREE.InstancedMesh(noteRingGeom, noteRingMat, totalNotes);
  noteRingInst.frustumCulled = false;

  const whetGeom = mergeSimpleGeometries([
    paintGeometry(new THREE.BoxGeometry(0.28, 0.09, 0.13), 0x454f5b),
    paintGeometry(new THREE.BoxGeometry(0.3, 0.032, 0.14).translate(0, 0.015, 0), 0x7ab89b),
  ]);
  const whetMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.65,
    metalness: 0.25,
    emissive: 0x162920,
    emissiveIntensity: 0.65,
  });
  const whetLandmarks = [0, 2, 4, 6, 8, 9];
  const whetInst = new THREE.InstancedMesh(whetGeom, whetMat, 1 + whetLandmarks.length);
  whetInst.frustumCulled = false;

  const batteryGeom = mergeSimpleGeometries([
    paintGeometry(new THREE.CylinderGeometry(0.068, 0.068, 0.22, 10), 0x242c35),
    paintGeometry(new THREE.CylinderGeometry(0.069, 0.069, 0.075, 10).translate(0, 0.07, 0), 0xd99b43),
    paintGeometry(new THREE.CylinderGeometry(0.028, 0.028, 0.025, 8).translate(0, 0.122, 0), 0xe7e1d3),
  ]);
  const batteryMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.62,
    emissive: 0x2a1b08,
    emissiveIntensity: 0.55,
  });
  const batLandmarks = [1, 3, 5, 7, 8, 9];
  const batteryInst = new THREE.InstancedMesh(batteryGeom, batteryMat, 1 + batLandmarks.length);
  batteryInst.frustumCulled = false;

  const shardGeom = new THREE.OctahedronGeometry(0.38, 0);
  shardGeom.scale(0.68, 1.55, 0.68);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0xdbe5ef,
    emissive: 0x9db2c8,
    emissiveIntensity: 1.35,
    roughness: 0.14,
    metalness: 0.35,
  });
  const shardHaloGeom = new THREE.TorusGeometry(0.56, 0.028, 6, 20);
  const shardHaloMat = new THREE.MeshBasicMaterial({ color: 0xc9d6e6 });
  const shardCrystalInst = new THREE.InstancedMesh(shardGeom, shardMat, CONFIG.LANDMARKS.length);
  shardCrystalInst.frustumCulled = false;
  const shardHaloInst = new THREE.InstancedMesh(shardHaloGeom, shardHaloMat, CONFIG.LANDMARKS.length);
  shardHaloInst.frustumCulled = false;

  // Place starter items inside cabin on table & workbench
  const flashlightMesh = createFlashlightMesh();
  flashlightMesh.position.set(cabinX - 0.82, 0.95, cabinZ + tableLocalZ + 0.08);
  flashlightMesh.rotation.y = 0.4;
  worldGroup.add(flashlightMesh);
  interactables.push({
    id: 'flashlight',
    type: 'flashlight',
    label: 'Pegar Lanterna Tática',
    x: flashlightMesh.position.x,
    y: flashlightMesh.position.y,
    z: flashlightMesh.position.z,
    collected: false,
    mesh: flashlightMesh,
  });

  const macheteMesh = createMacheteMesh();
  macheteMesh.position.set(cabinX + 0.02, 0.92, cabinZ + tableLocalZ + 0.06);
  macheteMesh.rotation.y = -0.35;
  worldGroup.add(macheteMesh);
  interactables.push({
    id: 'machete',
    type: 'weapon',
    label: 'Pegar Facão Enferrujado',
    x: macheteMesh.position.x,
    y: macheteMesh.position.y,
    z: macheteMesh.position.z,
    collected: false,
    mesh: macheteMesh,
  });

  // Cabin lore note (index 0 in notePageInst / noteRingInst)
  const cabinNoteX = cabinX + 0.78;
  const cabinNoteY = 0.9;
  const cabinNoteZ = cabinZ + tableLocalZ + 0.12;
  tmpVec.set(cabinNoteX, cabinNoteY, cabinNoteZ);
  tmpQuat.identity();
  tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
  notePageInst.setMatrixAt(0, tmpMat4);
  noteRingInst.setMatrixAt(0, tmpMat4);
  const cabinNoteRec = {
    id: 'note_cabin',
    type: 'lore',
    label: 'Ler Bilhete Rasgado',
    instanceIndex: 0,
    x: cabinNoteX,
    y: cabinNoteY,
    z: cabinNoteZ,
    collected: false,
    mesh: new THREE.Object3D(),
    loreTitle: loreData.cabin.title,
    loreBody: loreData.cabin.body,
  };
  interactables.push(cabinNoteRec);
  loreRecords.push(cabinNoteRec);

  // Cabin whetstone (index 0 in whetInst)
  const whetCabinRec = {
    id: 'whetstone_cabin',
    type: 'whetstone',
    label: 'Usar Pedra de Amolar (+5 Durab.)',
    instanceIndex: 0,
    x: cabinX + crateLocalX - 0.06,
    y: 0.9,
    z: cabinZ + crateLocalZ - 0.36,
    baseY: 0.9,
    rotY: 0.5,
    floating: false,
    collected: false,
    mesh: new THREE.Object3D(),
  };
  tmpVec.set(whetCabinRec.x, whetCabinRec.y, whetCabinRec.z);
  tmpQuat.setFromAxisAngle(upAxis, whetCabinRec.rotY);
  tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
  whetInst.setMatrixAt(0, tmpMat4);
  interactables.push(whetCabinRec);
  whetRecords.push(whetCabinRec);

  // Cabin battery (index 0 in batteryInst)
  const batCabinRec = {
    id: 'battery_cabin',
    type: 'battery',
    label: 'Pegar Bateria (+50%)',
    instanceIndex: 0,
    x: cabinX + crateLocalX - 0.04,
    y: 0.95,
    z: cabinZ + crateLocalZ + 0.38,
    baseY: 0.95,
    rotY: 0,
    floating: false,
    collected: false,
    mesh: new THREE.Object3D(),
  };
  tmpVec.set(batCabinRec.x, batCabinRec.y, batCabinRec.z);
  tmpQuat.identity();
  tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
  batteryInst.setMatrixAt(0, tmpMat4);
  interactables.push(batCabinRec);
  batteryRecords.push(batCabinRec);

  // -------------------------------------------------------------------------
  // 6. 10 Landmark Pedestals, Artifact Shards, Vertical Beacons & Extra Pickups
  // -------------------------------------------------------------------------
  const pedestalGeom = mergeSimpleGeometries([
    applyVertexGradient(new THREE.CylinderGeometry(0.62, 0.78, 0.95, 8).translate(0, 0.475, 0), 0x3b4047, 0x707b85, 0, 1.0),
    applyVertexGradient(new THREE.CylinderGeometry(0.76, 0.68, 0.18, 8).translate(0, 1.0, 0), 0x4b5561, 0x8a9aa8, 0.9, 1.15),
  ]);
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    roughness: 0.9,
    metalness: 0.08,
    vertexColors: true,
  });
  const pedestalMesh = new THREE.InstancedMesh(pedestalGeom, stoneMat, CONFIG.LANDMARKS.length);
  pedestalMesh.castShadow = false;
  pedestalMesh.receiveShadow = true;

  // Shared vertical beacon shaft shader (1 draw call for all 10 shrines!)
  const beaconGeom = new THREE.CylinderGeometry(0.28, 0.62, 28, 10, 1, true);
  beaconGeom.translate(0, 14, 0);
  const beaconUniforms = {
    uTime: { value: 0 },
    uVoidCorruption: { value: 0 },
  };
  const beaconMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: beaconUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uVoidCorruption;
      varying vec2 vUv;
      void main() {
        float c = clamp(uVoidCorruption, 0.0, 1.0);
        float fade = pow(max(1.0 - vUv.y, 0.0), 1.85) * smoothstep(0.0, 0.08, vUv.y);
        float pulse = 0.72 + 0.28 * sin(uTime * 2.1 + vUv.y * 8.0);
        vec3 col = mix(vec3(0.58, 0.68, 0.80), vec3(0.85, 0.44, 0.16), smoothstep(0.32, 0.85, c));
        col = mix(col, vec3(0.68, 0.14, 0.16), smoothstep(0.82, 1.0, c));
        float alpha = fade * (0.11 + 0.08 * c) * pulse;
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `,
  });
  const beaconInst = new THREE.InstancedMesh(beaconGeom, beaconMat, CONFIG.LANDMARKS.length);
  beaconInst.frustumCulled = false;

  for (let i = 0; i < CONFIG.LANDMARKS.length; i++) {
    const lm = CONFIG.LANDMARKS[i];
    const groundY = getHeightAt(lm.x, lm.z);

    tmpVec.set(lm.x, groundY, lm.z);
    tmpQuat.setFromAxisAngle(upAxis, i * 0.63);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    pedestalMesh.setMatrixAt(i, tmpMat4);
    beaconInst.setMatrixAt(i, tmpMat4);

    fixedColliders.push({ type: 'cylinder', x: lm.x, z: lm.z, r: 0.78 });

    tmpVec.set(lm.x, groundY + 1.85, lm.z);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    shardCrystalInst.setMatrixAt(i, tmpMat4);
    shardHaloInst.setMatrixAt(i, tmpMat4);

    const record = {
      id: lm.id,
      type: 'shard',
      label: `Coletar Fragmento: ${lm.name}`,
      shardName: lm.name,
      landmarkIndex: i,
      x: lm.x,
      y: groundY + 1.85,
      z: lm.z,
      baseY: groundY + 1.85,
      collected: false,
      mesh: new THREE.Object3D(),
    };
    interactables.push(record);
    shardRecords.push(record);
  }
  pedestalMesh.instanceMatrix.needsUpdate = true;
  beaconInst.instanceMatrix.needsUpdate = true;
  shardCrystalInst.instanceMatrix.needsUpdate = true;
  shardHaloInst.instanceMatrix.needsUpdate = true;
  worldGroup.add(pedestalMesh, beaconInst, shardCrystalInst, shardHaloInst);

  // Small low stone lecterns for scattered lore notes (instanced)
  const noteLandmarkIndices = loreData.landmarks.map((l) => l.landmarkIndex);
  const lecternGeom = new THREE.BoxGeometry(0.55, 0.78, 0.48);
  const lecternInst = new THREE.InstancedMesh(lecternGeom, stoneMat, noteLandmarkIndices.length);
  for (let i = 0; i < noteLandmarkIndices.length; i++) {
    const entry = loreData.landmarks[i];
    const lm = CONFIG.LANDMARKS[entry.landmarkIndex];
    const ang = 1.9 + i * 1.1;
    const lx = lm.x + Math.cos(ang) * 3.15;
    const lz = lm.z + Math.sin(ang) * 3.15;
    const ly = getHeightAt(lx, lz);
    tmpVec.set(lx, ly + 0.39, lz);
    tmpQuat.setFromAxisAngle(upAxis, -ang);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    lecternInst.setMatrixAt(i, tmpMat4);
    fixedColliders.push({ type: 'cylinder', x: lx, z: lz, r: 0.42 });

    tmpVec.set(lx, ly + 0.8, lz);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    notePageInst.setMatrixAt(i + 1, tmpMat4);
    noteRingInst.setMatrixAt(i + 1, tmpMat4);

    const rec = {
      id: entry.id,
      type: 'lore',
      label: `Ler: ${entry.title}`,
      instanceIndex: i + 1,
      x: lx,
      y: ly + 0.85,
      z: lz,
      collected: false,
      mesh: new THREE.Object3D(),
      loreTitle: entry.title,
      loreBody: entry.body,
    };
    interactables.push(rec);
    loreRecords.push(rec);
  }
  lecternInst.instanceMatrix.needsUpdate = true;
  notePageInst.instanceMatrix.needsUpdate = true;
  noteRingInst.instanceMatrix.needsUpdate = true;
  worldGroup.add(lecternInst, notePageInst, noteRingInst);

  // 6 Extra Whetstones near landmarks [0, 2, 4, 6, 8, 9]
  for (let i = 0; i < whetLandmarks.length; i++) {
    const lm = CONFIG.LANDMARKS[whetLandmarks[i]];
    const ang = 0.55 + i * 0.9;
    const wx = lm.x + Math.cos(ang) * 2.95;
    const wz = lm.z + Math.sin(ang) * 2.95;
    const wy = getHeightAt(wx, wz) + 0.34;
    const rec = {
      id: `whetstone_${i}`,
      type: 'whetstone',
      label: 'Usar Pedra de Amolar (+5 Durab.)',
      instanceIndex: i + 1,
      x: wx,
      y: wy,
      z: wz,
      baseY: wy,
      rotY: i * 0.5,
      floating: true,
      collected: false,
      mesh: new THREE.Object3D(),
    };
    tmpVec.set(wx, wy, wz);
    tmpQuat.setFromAxisAngle(upAxis, rec.rotY);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    whetInst.setMatrixAt(i + 1, tmpMat4);
    interactables.push(rec);
    whetRecords.push(rec);
  }
  whetInst.instanceMatrix.needsUpdate = true;
  worldGroup.add(whetInst);

  // 6 Extra Batteries near landmarks [1, 3, 5, 7, 8, 9]
  for (let i = 0; i < batLandmarks.length; i++) {
    const lm = CONFIG.LANDMARKS[batLandmarks[i]];
    const ang = -1.15 + i * 1.05;
    const bx = lm.x + Math.cos(ang) * 3.15;
    const bz = lm.z + Math.sin(ang) * 3.15;
    const by = getHeightAt(bx, bz) + 0.38;
    const rec = {
      id: `battery_${i}`,
      type: 'battery',
      label: 'Pegar Bateria (+50%)',
      instanceIndex: i + 1,
      x: bx,
      y: by,
      z: bz,
      baseY: by,
      rotY: i * 0.7,
      floating: true,
      collected: false,
      mesh: new THREE.Object3D(),
    };
    tmpVec.set(bx, by, bz);
    tmpQuat.setFromAxisAngle(upAxis, rec.rotY);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    batteryInst.setMatrixAt(i + 1, tmpMat4);
    interactables.push(rec);
    batteryRecords.push(rec);
  }
  batteryInst.instanceMatrix.needsUpdate = true;
  worldGroup.add(batteryInst);

  // -------------------------------------------------------------------------
  // 7. Central Ritual Circle & Void Portal at (0, -24)
  // -------------------------------------------------------------------------
  const ritualGroup = new THREE.Group();
  ritualGroup.position.set(portalX, 0, portalZ);
  worldGroup.add(ritualGroup);

  const daisTex = createRitualDiscTexture();
  const daisMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(7.35, 7.65, 0.16, 32),
    new THREE.MeshStandardMaterial({ map: daisTex, roughness: 0.85, metalness: 0.12 })
  );
  daisMesh.position.y = 0.0;
  daisMesh.receiveShadow = true;
  ritualGroup.add(daisMesh);

  // 10 Runic Obelisks (1 instanced body mesh + 1 instanced rune crystal mesh)
  const obeliskGeom = mergeSimpleGeometries([
    new THREE.BoxGeometry(0.68, 3.1, 0.68).translate(0, 1.55, 0),
    new THREE.ConeGeometry(0.49, 0.85, 4).rotateY(Math.PI * 0.25).translate(0, 3.52, 0),
  ]);
  const obeliskMat = new THREE.MeshStandardMaterial({
    map: runicStoneTex,
    roughness: 0.82,
    metalness: 0.14,
  });
  const obeliskInst = new THREE.InstancedMesh(obeliskGeom, obeliskMat, CONFIG.TOTAL_SHARDS);
  obeliskInst.castShadow = false;
  obeliskInst.receiveShadow = true;

  const runeGemGeom = new THREE.OctahedronGeometry(0.24, 0);
  runeGemGeom.scale(0.8, 1.45, 0.8);
  const runeGemMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const runeGemInst = new THREE.InstancedMesh(runeGemGeom, runeGemMat, CONFIG.TOTAL_SHARDS);

  const gemDormantColor = new THREE.Color(0x1f242c);
  const gemLitColor = new THREE.Color(0xd99b43);
  const obeliskRadius = 6.55;
  for (let i = 0; i < CONFIG.TOTAL_SHARDS; i++) {
    // Offset by +0.5 so South (theta = 0, facing cabin) stays wide open between obelisk 9 & 0
    const theta = ((i + 0.5) / CONFIG.TOTAL_SHARDS) * Math.PI * 2;
    const ox = Math.sin(theta) * obeliskRadius;
    const oz = Math.cos(theta) * obeliskRadius;

    tmpVec.set(ox, 0.06, oz);
    tmpQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), theta);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    obeliskInst.setMatrixAt(i, tmpMat4);

    tmpVec.set(ox, 4.25, oz);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    runeGemInst.setMatrixAt(i, tmpMat4);
    runeGemInst.setColorAt(i, gemDormantColor);

    fixedColliders.push({ type: 'cylinder', x: portalX + ox, z: portalZ + oz, r: 0.54 });
  }
  obeliskInst.instanceMatrix.needsUpdate = true;
  runeGemInst.instanceMatrix.needsUpdate = true;
  if (runeGemInst.instanceColor) runeGemInst.instanceColor.needsUpdate = true;
  ritualGroup.add(obeliskInst, runeGemInst);

  // Monumental Portal Stone Arch (walkable opening between x = ±2.45, batched into 1 mesh)
  const archMat = new THREE.MeshStandardMaterial({
    map: runicStoneTex,
    roughness: 0.8,
    metalness: 0.2,
  });
  const archParts = [];
  for (const sx of [-2.55, 2.55]) {
    const pillarGeom = new THREE.BoxGeometry(1.15, 6.2, 1.35);
    pillarGeom.translate(sx, 3.1, 0);
    archParts.push(pillarGeom);
    fixedColliders.push({
      type: 'box',
      minX: portalX + sx - 0.62,
      maxX: portalX + sx + 0.62,
      minZ: portalZ - 0.72,
      maxZ: portalZ + 0.72,
    });
  }
  const crownGeom = new THREE.TorusGeometry(2.65, 0.58, 8, 22, Math.PI);
  crownGeom.translate(0, 3.45, 0);
  archParts.push(crownGeom);
  const archMesh = new THREE.Mesh(mergeSimpleGeometries(archParts), archMat);
  archMesh.castShadow = false;
  archMesh.receiveShadow = true;
  ritualGroup.add(archMesh);

  // Swirling GLSL Portal Vortex Mesh
  const portalUniforms = {
    uTime: { value: 0 },
    uOpen: { value: 0 },
    uCorruption: { value: 0 },
  };
  const portalMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
    uniforms: portalUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpen;
      uniform float uCorruption;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        float a = atan(vUv.y, vUv.x);
        float c = clamp(uCorruption, 0.0, 1.0);
        float openAmt = clamp(uOpen, 0.0, 1.0);

        float swirlA = sin(a * 5.0 - r * 12.0 + uTime * (1.4 + openAmt * 3.0));
        float swirlB = cos(a * 3.0 + r * 9.0 - uTime * (0.9 + openAmt * 2.2));
        float tendrils = smoothstep(-0.15, 0.85, swirlA * 0.6 + swirlB * 0.4);
        float rings = 0.5 + 0.5 * sin(r * 20.0 - uTime * (2.4 + openAmt * 3.8));
        float rim = smoothstep(0.60, 0.96, r);
        float abyssCore = 1.0 - smoothstep(0.06, 0.58, r);

        vec3 obsidian = vec3(0.025, 0.018, 0.032);
        vec3 crimson = vec3(0.62, 0.095, 0.105);
        vec3 amber = vec3(0.86, 0.52, 0.19);
        vec3 moonSilver = vec3(0.76, 0.82, 0.90);

        // Dormant misty abyss inside stone arch
        vec3 dormantCol = mix(obsidian, moonSilver * 0.24, rim * 0.55 + tendrils * 0.16);
        dormantCol = mix(dormantCol, crimson * 0.32, c * rim * 0.65);

        // Opened THE VOID: churning obsidian pit ringed in dried crimson, hellfire amber & moon-silver sparks
        vec3 openCol = mix(obsidian, crimson, tendrils * (0.35 + 0.65 * r));
        openCol = mix(openCol, amber, smoothstep(0.42, 0.92, tendrils) * rings * (0.35 + 0.65 * rim));
        openCol += moonSilver * pow(max(rim, 0.0001), 3.2) * (0.55 + 0.45 * rings);
        openCol = mix(openCol, obsidian * 0.5, abyssCore * 0.88);

        vec3 col = mix(dormantCol, openCol, openAmt);
        float edgeMask = 1.0 - smoothstep(0.92, 1.0, r);
        float alpha = mix(0.22 + 0.26 * c, 0.96, openAmt) * edgeMask;
        alpha = max(alpha, rim * (0.18 + openAmt * 0.82) * edgeMask);
        gl_FragColor = vec4(col * (1.0 + openAmt * 0.35), alpha);
      }
    `,
  });
  const portalVortexMesh = new THREE.Mesh(new THREE.CircleGeometry(2.42, 40), portalMat);
  portalVortexMesh.position.set(0, 3.0, 0);
  ritualGroup.add(portalVortexMesh);

  const portalRingMesh = new THREE.Mesh(
    new THREE.TorusGeometry(2.45, 0.08, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0x8b9db0, transparent: true, opacity: 0.26 })
  );
  portalRingMesh.position.set(0, 3.0, 0);
  ritualGroup.add(portalRingMesh);

  const portalLight = new THREE.PointLight(0x9db2c8, 0.45, 24, 1.45);
  portalLight.position.set(portalX, 3.1, portalZ + 1.4);
  worldGroup.add(portalLight);

  const portal = {
    x: portalX,
    z: portalZ,
    mesh: portalVortexMesh,
    isOpen: false,
  };

  // -------------------------------------------------------------------------
  // 8. Instanced Forest, Dead Trees, Boulders & Perimeter Cliffs (< 10 draw calls)
  // -------------------------------------------------------------------------
  const rng = mulberry32(202612);

  function isClearing(x, z, pad = 0) {
    // Spawn circle & south path corridor
    if (Math.hypot(x - spawnX, z - spawnZ) < 8.5 + pad) return true;
    if (Math.abs(x) < 5.6 + pad && z > 3.5 - pad && z < 39.0 + pad) return true;
    // Cabin footprint & yard
    if (Math.abs(x - cabinX) < 8.0 + pad && z > cabinZ - 6.5 - pad && z < cabinZ + 7.5 + pad) return true;
    // Corridor between cabin & portal (leading lines)
    if (Math.abs(x) < 4.2 + pad && z > portalZ - 1 && z < cabinZ - 2) return true;
    // Portal clearing
    if (Math.hypot(x - portalX, z - portalZ) < 14.2 + pad) return true;
    // Landmark pedestals
    for (let i = 0; i < CONFIG.LANDMARKS.length; i++) {
      const lm = CONFIG.LANDMARKS[i];
      if (Math.hypot(x - lm.x, z - lm.z) < 5.8 + pad) return true;
    }
    return false;
  }

  const maxTrees = CONFIG.QUALITY_PRESETS.high.treeCount;
  const maxRocks = CONFIG.QUALITY_PRESETS.high.rockCount;
  const deadTreeCount = 95;
  const cliffCount = 96;

  // Pre-generate deterministic pine transforms & colliders
  const pineData = [];
  let attempts = 0;
  while (pineData.length < maxTrees && attempts < maxTrees * 8) {
    attempts++;
    const x = (rng() * 2 - 1) * 119;
    const z = (rng() * 2 - 1) * 119;
    if (isClearing(x, z, 0)) continue;
    const y = getHeightAt(x, z);
    if (y > 4.2) continue;
    const scale = 0.78 + rng() * 0.75;
    pineData.push({
      x,
      y: y - 0.18,
      z,
      rotY: rng() * Math.PI * 2,
      scale,
      tint: 0.76 + rng() * 0.42,
      colR: 0.34 * scale,
    });
  }

  // Dead twisted trees (spookier accents closer to fog & outer rings)
  const deadData = [];
  attempts = 0;
  while (deadData.length < deadTreeCount && attempts < deadTreeCount * 10) {
    attempts++;
    const x = (rng() * 2 - 1) * 114;
    const z = (rng() * 2 - 1) * 114;
    if (isClearing(x, z, 0.8)) continue;
    const y = getHeightAt(x, z);
    if (y > 3.8) continue;
    const scale = 0.85 + rng() * 0.65;
    deadData.push({
      x,
      y: y - 0.15,
      z,
      rotY: rng() * Math.PI * 2,
      scale,
      colR: 0.32 * scale,
    });
  }

  // Boulders
  const rockData = [];
  attempts = 0;
  while (rockData.length < maxRocks && attempts < maxRocks * 10) {
    attempts++;
    const x = (rng() * 2 - 1) * 118;
    const z = (rng() * 2 - 1) * 118;
    if (isClearing(x, z, 0.4)) continue;
    const y = getHeightAt(x, z);
    const sx = 0.65 + rng() * 1.45;
    const sy = 0.55 + rng() * 1.05;
    const sz = 0.65 + rng() * 1.45;
    rockData.push({
      x,
      y: y + sy * 0.18,
      z,
      rotY: rng() * Math.PI * 2,
      sx,
      sy,
      sz,
      colR: Math.max(sx, sz) * 0.82,
    });
  }

  const pineTrunkMesh = new THREE.InstancedMesh(
    buildPineTrunkGeometry(),
    new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.96, metalness: 0.02 }),
    pineData.length
  );
  pineTrunkMesh.castShadow = false;
  pineTrunkMesh.receiveShadow = true;

  const pineFoliageMesh = new THREE.InstancedMesh(
    buildPineFoliageGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.03 }),
    pineData.length
  );
  pineFoliageMesh.castShadow = true;
  pineFoliageMesh.receiveShadow = true;

  const deadTreeMesh = new THREE.InstancedMesh(
    buildDeadTreeGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0.04 }),
    deadData.length
  );
  deadTreeMesh.castShadow = false;
  deadTreeMesh.receiveShadow = true;

  const rockMesh = new THREE.InstancedMesh(
    buildBoulderGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.08 }),
    rockData.length
  );
  rockMesh.castShadow = false;
  rockMesh.receiveShadow = true;

  const cliffMesh = new THREE.InstancedMesh(
    buildCliffCragGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0.05 }),
    cliffCount
  );

  const foliageTintCol = new THREE.Color();
  for (let i = 0; i < pineData.length; i++) {
    const t = pineData[i];
    tmpVec.set(t.x, t.y, t.z);
    tmpQuat.setFromAxisAngle(upAxis, t.rotY);
    tmpScale.set(t.scale, t.scale * (0.9 + (i % 5) * 0.05), t.scale);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    pineTrunkMesh.setMatrixAt(i, tmpMat4);
    pineFoliageMesh.setMatrixAt(i, tmpMat4);
    foliageTintCol.setRGB(t.tint * 0.85, t.tint * 1.0, t.tint * 0.94);
    pineFoliageMesh.setColorAt(i, foliageTintCol);
  }
  pineTrunkMesh.instanceMatrix.needsUpdate = true;
  pineFoliageMesh.instanceMatrix.needsUpdate = true;
  if (pineFoliageMesh.instanceColor) pineFoliageMesh.instanceColor.needsUpdate = true;

  for (let i = 0; i < deadData.length; i++) {
    const d = deadData[i];
    tmpVec.set(d.x, d.y, d.z);
    tmpQuat.setFromAxisAngle(upAxis, d.rotY);
    tmpScale.set(d.scale, d.scale, d.scale);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    deadTreeMesh.setMatrixAt(i, tmpMat4);
  }
  deadTreeMesh.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < rockData.length; i++) {
    const r = rockData[i];
    tmpVec.set(r.x, r.y, r.z);
    tmpQuat.setFromAxisAngle(upAxis, r.rotY);
    tmpScale.set(r.sx, r.sy, r.sz);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    rockMesh.setMatrixAt(i, tmpMat4);
  }
  rockMesh.instanceMatrix.needsUpdate = true;

  // Perimeter cliffs arranged along organic square rim around 129m
  for (let i = 0; i < cliffCount; i++) {
    const side = i % 4;
    const u = ((Math.floor(i / 4) / (cliffCount / 4)) * 2 - 1) * 134;
    const jitter = (rng() - 0.5) * 6;
    let cx = 0;
    let cz = 0;
    if (side === 0) {
      cx = u;
      cz = -131 + jitter;
    } else if (side === 1) {
      cx = u;
      cz = 131 + jitter;
    } else if (side === 2) {
      cx = -131 + jitter;
      cz = u;
    } else {
      cx = 131 + jitter;
      cz = u;
    }
    const sx = 9 + rng() * 9;
    const sy = 8 + rng() * 14;
    const sz = 9 + rng() * 9;
    tmpVec.set(cx, 2.0, cz);
    tmpQuat.setFromAxisAngle(upAxis, rng() * Math.PI * 2);
    tmpScale.set(sx, sy, sz);
    tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
    cliffMesh.setMatrixAt(i, tmpMat4);
  }
  cliffMesh.instanceMatrix.needsUpdate = true;

  worldGroup.add(pineTrunkMesh, pineFoliageMesh, deadTreeMesh, rockMesh, cliffMesh);

  // -------------------------------------------------------------------------
  // 9. Levitating Cathedral Pillars, Hanging Chains & Debris (Phase 2-4)
  // -------------------------------------------------------------------------
  const ruinsGroup = new THREE.Group();
  ruinsGroup.visible = false;
  worldGroup.add(ruinsGroup);

  const pillarCount = 16;
  const pillarData = [];
  const pillarInst = new THREE.InstancedMesh(
    buildBrokenPillarGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.14 }),
    pillarCount
  );
  for (let i = 0; i < pillarCount; i++) {
    const a = (i / pillarCount) * Math.PI * 2 + 0.12;
    const dist = 26 + (i % 3) * 18;
    pillarData.push({
      x: Math.cos(a) * dist,
      z: portalZ + Math.sin(a) * dist,
      targetY: 16 + (i % 4) * 5.2,
      phase: i * 1.17,
      scale: 0.95 + (i % 3) * 0.35,
      tiltX: ((i % 5) - 2) * 0.08,
      tiltZ: (((i + 2) % 5) - 2) * 0.09,
    });
  }
  ruinsGroup.add(pillarInst);

  const chainCount = 20;
  const chainData = [];
  const chainInst = new THREE.InstancedMesh(
    buildChainGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.78 }),
    chainCount
  );
  for (let i = 0; i < chainCount; i++) {
    const a = (i / chainCount) * Math.PI * 2;
    const dist = 16 + (i % 4) * 14;
    chainData.push({
      x: Math.cos(a) * dist,
      z: portalZ + Math.sin(a) * dist,
      targetY: 28 + (i % 3) * 4.0,
      phase: i * 0.85,
      scale: 1.0 + (i % 3) * 0.35,
    });
  }
  ruinsGroup.add(chainInst);

  const debrisCount = 24;
  const debrisData = [];
  const debrisInst = new THREE.InstancedMesh(
    buildBoulderGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.12 }),
    debrisCount
  );
  for (let i = 0; i < debrisCount; i++) {
    const a = (i / debrisCount) * Math.PI * 2;
    const dist = 14 + (i % 4) * 16;
    debrisData.push({
      angle: a,
      dist,
      targetY: 11 + (i % 5) * 4.6,
      phase: i * 0.71,
      scale: 0.75 + (i % 4) * 0.52,
      speed: (i % 2 === 0 ? 1 : -1) * (0.04 + (i % 3) * 0.02),
    });
  }
  ruinsGroup.add(debrisInst);

  // -------------------------------------------------------------------------
  // 10. GPU Atmospheric Dust / Converging Embers Particles (1 Draw Call)
  // -------------------------------------------------------------------------
  const maxParticles = 420;
  const pPos = new Float32Array(maxParticles * 3);
  const pSeed = new Float32Array(maxParticles);
  for (let i = 0; i < maxParticles; i++) {
    pPos[i * 3] = (rng() * 2 - 1) * 78;
    pPos[i * 3 + 1] = 0.5 + rng() * 22;
    pPos[i * 3 + 2] = (rng() * 2 - 1) * 78 - 10;
    pSeed[i] = rng();
  }
  const pGeom = new THREE.BufferGeometry();
  pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeom.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 1));

  const particleUniforms = {
    uTime: { value: 0 },
    uVoidCorruption: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
  };
  const pMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: particleUniforms,
    vertexShader: /* glsl */ `
      attribute float aSeed;
      uniform float uTime;
      uniform float uVoidCorruption;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main() {
        vec3 pos = position;
        float speed = mix(0.25, 1.35, uVoidCorruption);
        pos.y = mod(pos.y + uTime * speed * (0.5 + aSeed), 24.0) + 0.4;
        pos.x += sin(uTime * 0.6 + aSeed * 31.0) * 1.4;
        pos.z += cos(uTime * 0.5 + aSeed * 27.0) * 1.4;

        // Converge slightly toward portal during high Void phase
        float pull = smoothstep(0.65, 1.0, uVoidCorruption) * 0.28;
        pos.x = mix(pos.x, 0.0, pull * (0.5 + 0.5 * sin(uTime * 0.4 + aSeed * 12.0)));
        pos.z = mix(pos.z, -24.0, pull * (0.5 + 0.5 * cos(uTime * 0.4 + aSeed * 12.0)));

        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = clamp((16.0 + 18.0 * uVoidCorruption) * uPixelRatio / max(-mv.z, 1.0), 1.5, 10.0);
        vAlpha = 0.25 + 0.45 * sin(uTime * 1.7 + aSeed * 40.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uVoidCorruption;
      varying float vAlpha;
      void main() {
        vec2 uv = gl_PointCoord * 2.0 - 1.0;
        float r = length(uv);
        if (r > 1.0) discard;
        float glow = exp(-r * r * 3.8);
        vec3 col = mix(vec3(0.65, 0.84, 1.0), vec3(1.0, 0.45, 0.16), smoothstep(0.25, 0.72, uVoidCorruption));
        col = mix(col, vec3(1.0, 0.28, 0.52), smoothstep(0.75, 1.0, uVoidCorruption));
        gl_FragColor = vec4(col, glow * vAlpha * (0.5 + 0.45 * uVoidCorruption));
      }
    `,
  });
  const particlePoints = new THREE.Points(pGeom, pMat);
  particlePoints.frustumCulled = false;
  worldGroup.add(particlePoints);

  // -------------------------------------------------------------------------
  // 11. Quality Preset Management (updates counts, shadows, colliders in-place)
  // -------------------------------------------------------------------------
  function rebuildColliders(activeTreeCount, activeRockCount) {
    colliders.length = 0;
    for (let i = 0; i < fixedColliders.length; i++) {
      colliders.push(fixedColliders[i]);
    }
    const tc = Math.min(activeTreeCount, pineData.length);
    for (let i = 0; i < tc; i++) {
      const t = pineData[i];
      colliders.push({ type: 'cylinder', x: t.x, z: t.z, r: t.colR });
    }
    for (let i = 0; i < deadData.length; i++) {
      const d = deadData[i];
      colliders.push({ type: 'cylinder', x: d.x, z: d.z, r: d.colR });
    }
    const rc = Math.min(activeRockCount, rockData.length);
    for (let i = 0; i < rc; i++) {
      const r = rockData[i];
      colliders.push({ type: 'cylinder', x: r.x, z: r.z, r: r.colR });
    }
  }

  function setQuality(presetOrKey) {
    const preset =
      typeof presetOrKey === 'string'
        ? CONFIG.QUALITY_PRESETS[presetOrKey] || CONFIG.QUALITY_PRESETS.high
        : presetOrKey || CONFIG.QUALITY_PRESETS.high;

    const treeCount = Math.min(preset.treeCount ?? pineData.length, pineData.length);
    const rockCount = Math.min(preset.rockCount ?? rockData.length, rockData.length);
    pineTrunkMesh.count = treeCount;
    pineFoliageMesh.count = treeCount;
    rockMesh.count = rockCount;

    const particleFrac = clamp(preset.particles ?? 1.0, 0.2, 1.0);
    pGeom.setDrawRange(0, Math.floor(maxParticles * particleFrac));
    particleUniforms.uPixelRatio.value = Math.min(preset.pixelRatio ?? 1.5, 2.0);

    const shadows = Boolean(preset.shadows);
    moonLight.castShadow = shadows;
    const mapSize = preset.shadowMapSize || 1024;
    if (moonLight.shadow.mapSize.x !== mapSize || moonLight.shadow.mapSize.y !== mapSize) {
      moonLight.shadow.mapSize.set(mapSize, mapSize);
      if (moonLight.shadow.map) {
        moonLight.shadow.map.dispose();
        moonLight.shadow.map = null;
      }
    }

    rebuildColliders(treeCount, rockCount);
  }

  setQuality(initialQuality);

  // -------------------------------------------------------------------------
  // 12. Interactable Consumption, Query & Reset API
  // -------------------------------------------------------------------------
  let currentCorruption = 0;
  let portalOpenProgress = 0;
  let lastPhaseIndex = 0;

  function hideInstanceAt(inst, index) {
    tmpVec.set(0, -100, 0);
    tmpQuat.identity();
    tmpMat4.compose(tmpVec, tmpQuat, tmpZeroScale);
    inst.setMatrixAt(index, tmpMat4);
    inst.instanceMatrix.needsUpdate = true;
  }

  function hideBeaconAt(index) {
    hideInstanceAt(beaconInst, index);
  }

  function showAllBeacons() {
    for (let i = 0; i < CONFIG.LANDMARKS.length; i++) {
      const lm = CONFIG.LANDMARKS[i];
      tmpVec.set(lm.x, getHeightAt(lm.x, lm.z), lm.z);
      tmpQuat.setFromAxisAngle(upAxis, i * 0.63);
      tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
      beaconInst.setMatrixAt(i, tmpMat4);
    }
    beaconInst.instanceMatrix.needsUpdate = true;
  }

  function setRitualGemLit(index, lit) {
    runeGemInst.setColorAt(index, lit ? gemLitColor : gemDormantColor);
    if (runeGemInst.instanceColor) runeGemInst.instanceColor.needsUpdate = true;
  }

  function isInsideCabin(x, z) {
    return Math.abs(x - cabinX) < 3.4 && z > cabinZ - 2.9 && z < cabinZ + 2.9;
  }

  function consumeInteractable(id, state) {
    const item = interactables.find((it) => it.id === id);
    if (!item) {
      return { ok: false, message: '', tone: 'muted', kind: 'none' };
    }

    if (item.type === 'lore') {
      if (!readNoteIds.has(item.id)) {
        readNoteIds.add(item.id);
        if (state && state.stats) {
          state.stats.notesRead = (state.stats.notesRead || 0) + 1;
        }
      }
      if (state && state.progression) {
        state.progression.activeLore = { title: item.loreTitle, body: item.loreBody };
      }
      eventBus?.emit?.('lore:open', { id: item.id, title: item.loreTitle, body: item.loreBody });
      return { ok: true, message: item.loreTitle, tone: 'lore', kind: 'lore' };
    }

    if (item.collected) {
      return { ok: false, message: '', tone: 'muted', kind: item.type };
    }

    if (item.type === 'flashlight') {
      item.collected = true;
      item.mesh.visible = false;
      if (state && state.inventory) {
        state.inventory.hasFlashlight = true;
        state.inventory.flashlightOn = true;
        state.inventory.battery = CONFIG.FLASHLIGHT_MAX_BATTERY;
      }
      eventBus?.emit?.('item:pickup', { id: item.id, type: item.type, label: item.label });
      return { ok: true, message: 'Lanterna Tática equipada [F]', tone: 'info', kind: 'flashlight' };
    }

    if (item.type === 'weapon') {
      item.collected = true;
      item.mesh.visible = false;
      if (state && state.inventory) {
        state.inventory.hasWeapon = true;
        state.inventory.weaponDurability = CONFIG.WEAPON_MAX_DURABILITY;
        state.inventory.maxDurability = CONFIG.WEAPON_MAX_DURABILITY;
      }
      eventBus?.emit?.('item:pickup', { id: item.id, type: item.type, label: item.label });
      return {
        ok: true,
        message: `Facão Enferrujado equipado [LMB] (${CONFIG.WEAPON_MAX_DURABILITY} usos)`,
        tone: 'info',
        kind: 'weapon',
      };
    }

    if (item.type === 'whetstone') {
      const maxDur = (state && state.inventory && state.inventory.maxDurability) || CONFIG.WEAPON_MAX_DURABILITY;
      if (state && state.inventory && state.inventory.hasWeapon && state.inventory.weaponDurability >= maxDur) {
        return {
          ok: false,
          message: 'Seu facão já está com durabilidade máxima.',
          tone: 'muted',
          kind: 'whetstone',
        };
      }
      item.collected = true;
      item.mesh.visible = false;
      hideInstanceAt(whetInst, item.instanceIndex);
      if (state && state.inventory) {
        state.inventory.hasWeapon = true;
        state.inventory.maxDurability = maxDur;
        state.inventory.weaponDurability = maxDur;
      }
      eventBus?.emit?.('item:pickup', { id: item.id, type: item.type, label: item.label });
      return {
        ok: true,
        message: `Facão afiado e restaurado (+${maxDur} Durabilidade).`,
        tone: 'good',
        kind: 'whetstone',
      };
    }

    if (item.type === 'battery') {
      const maxBat = CONFIG.FLASHLIGHT_MAX_BATTERY;
      if (state && state.inventory && state.inventory.hasFlashlight && state.inventory.battery >= maxBat) {
        return {
          ok: false,
          message: 'A bateria da lanterna já está cheia.',
          tone: 'muted',
          kind: 'battery',
        };
      }
      item.collected = true;
      item.mesh.visible = false;
      hideInstanceAt(batteryInst, item.instanceIndex);
      if (state && state.inventory) {
        state.inventory.battery = Math.min(maxBat, (state.inventory.battery || 0) + 50);
      }
      eventBus?.emit?.('item:pickup', { id: item.id, type: item.type, label: item.label });
      return { ok: true, message: 'Bateria recarregada (+50%).', tone: 'good', kind: 'battery' };
    }

    if (item.type === 'shard') {
      item.collected = true;
      item.mesh.visible = false;
      hideInstanceAt(shardCrystalInst, item.landmarkIndex);
      hideInstanceAt(shardHaloInst, item.landmarkIndex);
      hideBeaconAt(item.landmarkIndex);
      setRitualGemLit(item.landmarkIndex, true);

      let collectedCount = 0;
      if (state && state.progression) {
        if (!state.progression.collectedShardIds.includes(item.id)) {
          state.progression.collectedShardIds.push(item.id);
        }
        collectedCount = Math.min(CONFIG.TOTAL_SHARDS, state.progression.shardsCollected + 1);
        state.progression.shardsCollected = collectedCount;

        const phase = getVoidPhaseForShards(collectedCount);
        state.progression.voidCorruption = phase.corruption;
        if (phase.index !== state.progression.voidPhaseIndex) {
          state.progression.voidPhaseIndex = phase.index;
          state.progression.voidPhaseName = phase.name;
          lastPhaseIndex = phase.index;
          eventBus?.emit?.('void:phase', {
            index: phase.index,
            name: phase.name,
            corruption: phase.corruption,
            shardsCollected: collectedCount,
          });
        }
      } else {
        collectedCount = shardRecords.filter((s) => s.collected).length;
        const phase = getVoidPhaseForShards(collectedCount);
        if (phase.index !== lastPhaseIndex) {
          lastPhaseIndex = phase.index;
          eventBus?.emit?.('void:phase', {
            index: phase.index,
            name: phase.name,
            corruption: phase.corruption,
            shardsCollected: collectedCount,
          });
        }
      }

      eventBus?.emit?.('item:pickup', {
        id: item.id,
        type: 'shard',
        label: item.label,
        shardName: item.shardName,
        shardsCollected: collectedCount,
      });

      if (collectedCount >= CONFIG.TOTAL_SHARDS) {
        portal.isOpen = true;
        if (state && state.progression) {
          state.progression.portalOpen = true;
        }
        eventBus?.emit?.('portal:opened', { x: portal.x, z: portal.z });
        return {
          ok: true,
          message: 'Todos os fragmentos reunidos! O Portal do Vazio se abriu ao norte!',
          tone: 'void',
          kind: 'shard',
        };
      }

      return {
        ok: true,
        message: `Fragmento coletado: ${item.shardName} (${collectedCount}/${CONFIG.TOTAL_SHARDS})`,
        tone: 'shard',
        kind: 'shard',
      };
    }

    return { ok: false, message: '', tone: 'muted', kind: item.type };
  }

  function getNearestUncollectedShard(x, z) {
    let best = null;
    let bestDistSq = Infinity;
    for (let i = 0; i < shardRecords.length; i++) {
      const s = shardRecords[i];
      if (s.collected) continue;
      const dx = s.x - x;
      const dz = s.z - z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = s;
      }
    }
    if (best) {
      return {
        id: best.id,
        name: best.shardName,
        x: best.x,
        z: best.z,
        dist: Math.sqrt(bestDistSq),
      };
    }
    // All shards collected -> point toward the Void Portal
    return {
      id: 'portal',
      name: 'Portal do Vazio',
      x: portalX,
      z: portalZ,
      dist: Math.hypot(portalX - x, portalZ - z),
      isPortal: true,
    };
  }

  function restorePickupMatrices() {
    for (let i = 0; i < whetRecords.length; i++) {
      const w = whetRecords[i];
      tmpVec.set(w.x, w.baseY, w.z);
      tmpQuat.setFromAxisAngle(upAxis, w.rotY);
      tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
      whetInst.setMatrixAt(w.instanceIndex, tmpMat4);
    }
    whetInst.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < batteryRecords.length; i++) {
      const b = batteryRecords[i];
      tmpVec.set(b.x, b.baseY, b.z);
      tmpQuat.setFromAxisAngle(upAxis, b.rotY);
      tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
      batteryInst.setMatrixAt(b.instanceIndex, tmpMat4);
    }
    batteryInst.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < shardRecords.length; i++) {
      const s = shardRecords[i];
      tmpVec.set(s.x, s.baseY, s.z);
      tmpQuat.setFromAxisAngle(upAxis, i * 0.63);
      tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
      shardCrystalInst.setMatrixAt(s.landmarkIndex, tmpMat4);
      shardHaloInst.setMatrixAt(s.landmarkIndex, tmpMat4);
    }
    shardCrystalInst.instanceMatrix.needsUpdate = true;
    shardHaloInst.instanceMatrix.needsUpdate = true;
  }

  function reset() {
    for (let i = 0; i < interactables.length; i++) {
      const it = interactables[i];
      it.collected = false;
      if (it.mesh) it.mesh.visible = true;
    }
    readNoteIds.clear();
    showAllBeacons();
    restorePickupMatrices();
    for (let i = 0; i < CONFIG.TOTAL_SHARDS; i++) {
      setRitualGemLit(i, false);
    }

    portal.isOpen = false;
    portalOpenProgress = 0;
    currentCorruption = 0;
    lastPhaseIndex = 0;

    skyUniforms.uVoidCorruption.value = 0;
    moonUniforms.uVoidCorruption.value = 0;
    haloUniforms.uVoidCorruption.value = 0;
    terrainUniforms.uVoidCorruption.value = 0;
    beaconUniforms.uVoidCorruption.value = 0;
    portalUniforms.uOpen.value = 0;
    portalUniforms.uCorruption.value = 0;
    particleUniforms.uVoidCorruption.value = 0;

    portalRingMesh.material.opacity = 0.26;
    portalRingMesh.material.color.setHex(0x8b9db0);
    portalLight.intensity = 0.45;
    portalLight.color.setHex(0x9db2c8);
    ruinsGroup.visible = false;

    scene.fog.color.copy(fogColorCold);
    scene.fog.density = 0.0112;
    moonLight.color.copy(moonLightColorCold);
    moonLight.intensity = 2.45;
    hemiLight.color.copy(hemiSkyCold);
    hemiLight.groundColor.copy(hemiGroundCold);
  }

  // -------------------------------------------------------------------------
  // 13. Zero-Allocation Update Loop
  // -------------------------------------------------------------------------
  const scratchFog = new THREE.Color();
  const scratchMoonCol = new THREE.Color();
  const scratchHemiSky = new THREE.Color();
  const scratchHemiGnd = new THREE.Color();
  const scratchShardCol = new THREE.Color();
  const scratchShardColA = new THREE.Color(0x9db2c8);
  const scratchShardColB = new THREE.Color(0xd99b43);
  const scratchShardColC = new THREE.Color(0x9e2a2b);
  const scratchPortalRingCol = new THREE.Color();
  const scratchPortalRingDormant = new THREE.Color(0x8b9db0);
  const scratchPortalRingOpen = new THREE.Color(0xd99b43);
  const scratchPortalLightOpen = new THREE.Color(0xc44b31);
  const scratchEuler = new THREE.Euler();

  function update(dt, elapsed, state, playerPos) {
    const safeDt = Math.min(Math.max(dt || 0, 0), 0.1);
    const t = elapsed || 0;

    const prog = state && state.progression;
    const targetCorruption = prog
      ? clamp(
          prog.voidCorruption > 0
            ? prog.voidCorruption
            : (prog.shardsCollected || 0) / CONFIG.TOTAL_SHARDS,
          0,
          1
        )
      : 0;
    currentCorruption = lerp(currentCorruption, targetCorruption, 1 - Math.exp(-safeDt * 1.4));

    const c = currentCorruption;
    const purg = smoothstep(0.18, 0.52, c);
    const hell = smoothstep(0.48, 0.85, c);
    const voidEnd = smoothstep(0.8, 1.0, c);

    // Sync GPU uniforms
    skyUniforms.uTime.value = t;
    skyUniforms.uVoidCorruption.value = c;
    moonUniforms.uTime.value = t;
    moonUniforms.uVoidCorruption.value = c;
    haloUniforms.uTime.value = t;
    haloUniforms.uVoidCorruption.value = c;
    terrainUniforms.uTime.value = t;
    terrainUniforms.uVoidCorruption.value = c;
    beaconUniforms.uTime.value = t;
    beaconUniforms.uVoidCorruption.value = c;
    particleUniforms.uTime.value = t;
    particleUniforms.uVoidCorruption.value = c;

    // Atmosphere & Lighting phase shift
    scratchFog.copy(fogColorCold).lerp(fogColorPurgatory, purg);
    scratchFog.lerp(fogColorHell, hell * (1 - voidEnd * 0.7));
    scratchFog.lerp(fogColorVoid, voidEnd);
    scene.fog.color.copy(scratchFog);
    scene.fog.density = 0.0112 + purg * 0.0022 + hell * 0.0018 + voidEnd * 0.0014;

    scratchMoonCol.copy(moonLightColorCold).lerp(moonLightColorPurg, purg);
    scratchMoonCol.lerp(moonLightColorVoid, hell * 0.85);
    moonLight.color.copy(scratchMoonCol);
    moonLight.intensity = 2.45 - purg * 0.35 + voidEnd * 0.15;

    scratchHemiSky.copy(hemiSkyCold).lerp(hemiSkyVoid, smoothstep(0.28, 0.9, c));
    scratchHemiGnd.copy(hemiGroundCold).lerp(hemiGroundVoid, smoothstep(0.32, 0.92, c));
    hemiLight.color.copy(scratchHemiSky);
    hemiLight.groundColor.copy(scratchHemiGnd);

    // Texel-snapped directional shadow follow around player for razor-sharp shadows
    if (playerPos && moonLight.castShadow) {
      const snap = 2.0;
      const sx = Math.round(playerPos.x / snap) * snap;
      const sz = Math.round(playerPos.z / snap) * snap;
      moonLight.target.position.set(sx, 0, sz);
      moonLight.position.set(sx + moonLightDir.x, moonLightDir.y, sz + moonLightDir.z);
    }

    // Organic flickering porch lantern & cabin oil lamp
    const flicker =
      Math.sin(t * 7.3) * 0.65 +
      Math.sin(t * 17.9 + 1.2) * 0.35 +
      Math.cos(t * 23.1) * 0.2;
    porchLight.intensity = 11.2 + flicker * 1.15;
    cabinLamp.intensity = 6.0 + flicker * 0.65;

    // Spin & bob uncollected Artifact Shards (instanced) + shift emissive hue with Void
    scratchShardCol.copy(scratchShardColA).lerp(scratchShardColB, smoothstep(0.3, 0.78, c));
    scratchShardCol.lerp(scratchShardColC, voidEnd);
    shardMat.emissive.copy(scratchShardCol);
    shardHaloMat.color.copy(scratchShardCol);

    let shardMoved = false;
    for (let i = 0; i < shardRecords.length; i++) {
      const s = shardRecords[i];
      if (s.collected) continue;
      shardMoved = true;
      const bobY = s.baseY + Math.sin(t * 2.1 + i * 0.9) * 0.24;
      tmpVec.set(s.x, bobY, s.z);
      scratchEuler.set(0, t * 1.15 + i * 0.7, 0);
      tmpQuat.setFromEuler(scratchEuler);
      tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
      shardCrystalInst.setMatrixAt(s.landmarkIndex, tmpMat4);

      scratchEuler.set(Math.PI * 0.42, t * 1.15 + i * 0.7, t * 1.65);
      tmpQuat.setFromEuler(scratchEuler);
      tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
      shardHaloInst.setMatrixAt(s.landmarkIndex, tmpMat4);
    }
    if (shardMoved) {
      shardCrystalInst.instanceMatrix.needsUpdate = true;
      shardHaloInst.instanceMatrix.needsUpdate = true;
    }

    // Gentle hover on scattered whetstones & batteries (skip index 0 resting on cabin crate)
    let whetMoved = false;
    for (let i = 0; i < whetRecords.length; i++) {
      const w = whetRecords[i];
      if (w.collected || !w.floating) continue;
      whetMoved = true;
      tmpVec.set(w.x, w.baseY + Math.sin(t * 2.4 + i * 1.3) * 0.08, w.z);
      scratchEuler.set(0, t * 1.2 + i * 0.5, 0);
      tmpQuat.setFromEuler(scratchEuler);
      tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
      whetInst.setMatrixAt(w.instanceIndex, tmpMat4);
    }
    if (whetMoved) whetInst.instanceMatrix.needsUpdate = true;

    let batMoved = false;
    for (let i = 0; i < batteryRecords.length; i++) {
      const b = batteryRecords[i];
      if (b.collected || !b.floating) continue;
      batMoved = true;
      tmpVec.set(b.x, b.baseY + Math.sin(t * 2.4 + i * 1.1) * 0.08, b.z);
      scratchEuler.set(0, t * 1.2 + i * 0.7, 0);
      tmpQuat.setFromEuler(scratchEuler);
      tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
      batteryInst.setMatrixAt(b.instanceIndex, tmpMat4);
    }
    if (batMoved) batteryInst.instanceMatrix.needsUpdate = true;

    // Portal vortex animation (obsidian / dried crimson / amber / moon-silver)
    const targetOpen = portal.isOpen || (prog && prog.portalOpen) ? 1 : 0;
    if (targetOpen === 1 && !portal.isOpen) {
      portal.isOpen = true;
    }
    portalOpenProgress = lerp(portalOpenProgress, targetOpen, 1 - Math.exp(-safeDt * 1.8));
    portalUniforms.uTime.value = t;
    portalUniforms.uOpen.value = portalOpenProgress;
    portalUniforms.uCorruption.value = c;

    portalRingMesh.rotation.z = t * (0.45 + portalOpenProgress * 2.1);
    portalRingMesh.material.opacity = 0.26 + c * 0.22 + portalOpenProgress * 0.5;
    scratchPortalRingCol.copy(scratchPortalRingDormant).lerp(scratchPortalRingOpen, portalOpenProgress);
    portalRingMesh.material.color.copy(scratchPortalRingCol);
    portalLight.color.copy(scratchPortalRingDormant).lerp(scratchPortalLightOpen, portalOpenProgress);
    portalLight.intensity = 0.45 + c * 4.0 + portalOpenProgress * (10.5 + Math.sin(t * 3.8) * 1.8);

    // Levitating Cathedral Pillars, Hanging Chains & Debris (rise during Phase 2-4)
    const ruinsRise = smoothstep(0.46, 0.78, c);
    if (ruinsRise > 0.01) {
      ruinsGroup.visible = true;
      for (let i = 0; i < pillarCount; i++) {
        const pd = pillarData[i];
        const hover = Math.sin(t * 0.55 + pd.phase) * 1.25;
        const y = lerp(-12, pd.targetY, ruinsRise) + hover;
        tmpVec.set(pd.x, y, pd.z);
        scratchEuler.set(pd.tiltX, t * 0.05 + pd.phase, pd.tiltZ);
        tmpQuat.setFromEuler(scratchEuler);
        tmpScale.set(pd.scale, pd.scale, pd.scale);
        tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
        pillarInst.setMatrixAt(i, tmpMat4);
      }
      pillarInst.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < chainCount; i++) {
        const cd = chainData[i];
        const sway = Math.sin(t * 0.7 + cd.phase) * 0.09;
        const y = lerp(52, cd.targetY, ruinsRise);
        tmpVec.set(cd.x, y, cd.z);
        scratchEuler.set(sway, cd.phase, sway * 0.7);
        tmpQuat.setFromEuler(scratchEuler);
        tmpScale.set(cd.scale, cd.scale, cd.scale);
        tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
        chainInst.setMatrixAt(i, tmpMat4);
      }
      chainInst.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < debrisCount; i++) {
        const dd = debrisData[i];
        const ang = dd.angle + t * dd.speed;
        const y = lerp(-6, dd.targetY, ruinsRise) + Math.sin(t * 0.9 + dd.phase) * 0.9;
        tmpVec.set(Math.cos(ang) * dd.dist, y, portalZ + Math.sin(ang) * dd.dist);
        scratchEuler.set(t * 0.14 + dd.phase, ang, t * 0.09);
        tmpQuat.setFromEuler(scratchEuler);
        tmpScale.set(dd.scale, dd.scale, dd.scale);
        tmpMat4.compose(tmpVec, tmpQuat, tmpScale);
        debrisInst.setMatrixAt(i, tmpMat4);
      }
      debrisInst.instanceMatrix.needsUpdate = true;
    } else if (ruinsGroup.visible) {
      ruinsGroup.visible = false;
    }
  }

  return {
    getHeightAt,
    colliders,
    interactables,
    consumeInteractable,
    getNearestUncollectedShard,
    isInsideCabin,
    portal,
    setQuality,
    reset,
    update,
  };
}
