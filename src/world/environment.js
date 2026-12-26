import * as THREE from 'three';
import { CONFIG, ITEMS } from '../core/config.js';
import { getVoidPhaseForShards } from '../core/state.js';
import { clamp, lerp, smoothstep, mulberry32, fbm } from './noise.js';
import { createBaker } from '../render/bake.js';
import { bakeSurfaces, surfaceMaterial } from '../render/surfaces.js';
import { atmo, patchFog, MOON_DIR } from '../render/atmosphere.js';
import { merge, tint, tube, place, roughBox, boxUV, displace } from '../render/geo.js';
import { createTerrain, getHeightAt, trailDistance, trailPoints } from './terrain.js';
import { createSky } from './sky.js';
import { createForest, createProps, createBushes, createGroundCover, sheetOnTrunk, treeRadius, pieceCount, pieceSize, TREE_KINDS, SAPLING_KINDS } from './vegetation.js';
import { createLamps } from './lamps.js';
import { missingPoster } from '../ui/paper.js';
import { CABIN_NOTE, NOTES, POSTERS } from './story.js';
import { createItems } from './items.js';
import { createBatch, rope as hangRope } from './batch.js';
import { buildCabin } from './cabin.js';
import { buildLandmarks, twigDoll } from './landmarks.js';
import { buildPortal, createRuins } from './portal.js';

function parchmentTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 320;
  const g = c.getContext('2d');
  const rng = mulberry32(313);
  g.fillStyle = '#b9a47c';
  g.fillRect(0, 0, 256, 320);
  for (let i = 0; i < 420; i++) {
    g.fillStyle = rng() > 0.5 ? 'rgba(84,58,30,0.07)' : 'rgba(236,220,182,0.08)';
    g.beginPath();
    g.ellipse(rng() * 256, rng() * 320, 6 + rng() * 34, 4 + rng() * 22, rng() * 3, 0, 7);
    g.fill();
  }
  g.lineWidth = 1.6;
  for (let y = 40; y < 285; y += 15) {
    g.strokeStyle = `rgba(30,18,10,${0.55 + rng() * 0.3})`;
    g.beginPath();
    let x = 24;
    const end = 150 + rng() * 80;
    g.moveTo(x, y);
    while (x < end) {
      x += 3 + rng() * 4;
      g.lineTo(x, y + (rng() - 0.5) * 8);
      if (rng() < 0.16) g.moveTo((x += 6), y);
    }
    g.stroke();
  }
  const stain = g.createRadialGradient(196, 250, 4, 196, 250, 56);
  stain.addColorStop(0, 'rgba(78,10,8,0.75)');
  stain.addColorStop(0.7, 'rgba(78,14,8,0.5)');
  stain.addColorStop(1, 'rgba(78,14,8,0)');
  g.fillStyle = stain;
  g.fillRect(130, 180, 126, 140);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// ---------------------------------------------------------------------------
// Main World Builder
// ---------------------------------------------------------------------------
export function createWorld(scene, eventBus, initialQuality = 'high', renderer, textureScale = 1) {
  const { x: spawnX, z: spawnZ } = CONFIG.SPAWN_POS;
  const { x: cabinX, z: cabinZ } = CONFIG.CABIN_POS;
  const { x: portalX, z: portalZ } = CONFIG.PORTAL_POS;

  patchFog();
  bakeSurfaces(createBaker(renderer), textureScale);

  const worldGroup = new THREE.Group();
  worldGroup.name = 'ecos-world';
  scene.add(worldGroup);

  // -------------------------------------------------------------------------
  // 1. Light and air
  // -------------------------------------------------------------------------
  const PHASE = {
    fog: [new THREE.Color(0.0020, 0.0021, 0.0027), new THREE.Color(0.0085, 0.0034, 0.0022), new THREE.Color(0.0150, 0.0034, 0.0020), new THREE.Color(0.0120, 0.0016, 0.0022)],
    moon: [new THREE.Color(0.62, 0.74, 1.0), new THREE.Color(1.0, 0.60, 0.40), new THREE.Color(1.0, 0.32, 0.20)],
    sky: [new THREE.Color(0.030, 0.034, 0.046), new THREE.Color(0.110, 0.030, 0.022)],
    ground: [new THREE.Color(0.012, 0.010, 0.008), new THREE.Color(0.045, 0.011, 0.006)],
  };
  const FOG_BASE = 0.030;
  scene.fog = new THREE.FogExp2(0x000000, FOG_BASE);
  scene.fog.color.copy(PHASE.fog[0]);

  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.0);
  hemiLight.color.copy(PHASE.sky[0]);
  hemiLight.groundColor.copy(PHASE.ground[0]);
  scene.add(hemiLight);

  // Overcast night: barely enough to separate trunks from sky, and never any shadow
  const MOON_POWER = 0.05;
  const moonLight = new THREE.DirectionalLight(0xffffff, MOON_POWER);
  moonLight.color.copy(PHASE.moon[0]);
  moonLight.position.copy(MOON_DIR).multiplyScalar(110);
  scene.add(moonLight, moonLight.target);

  worldGroup.add(createSky(scene.fog));

  // -------------------------------------------------------------------------
  // 2. Ground
  // -------------------------------------------------------------------------
  const ground = createTerrain();
  worldGroup.add(ground.mesh);

  // -------------------------------------------------------------------------
  // 3. Static set dressing: cabin, landmarks, ritual circle
  // -------------------------------------------------------------------------
  const colliders = [];
  const fixedColliders = [];
  const bound = CONFIG.WORLD_HALF - 2.0;
  fixedColliders.push(
    { type: 'box', minX: -145, maxX: 145, minZ: -145, maxZ: -bound },
    { type: 'box', minX: -145, maxX: 145, minZ: bound, maxZ: 145 },
    { type: 'box', minX: -145, maxX: -bound, minZ: -145, maxZ: 145 },
    { type: 'box', minX: bound, maxX: 145, minZ: -145, maxZ: 145 }
  );

  const batch = createBatch();
  const cabin = buildCabin(batch, cabinX, cabinZ, fixedColliders, worldGroup);
  const landmarkLights = buildLandmarks(batch, fixedColliders);
  const portalFx = buildPortal(batch, worldGroup, fixedColliders);

  // Whetstones and batteries keep fixed places around the landmarks; everything else fits in between
  const ring = (li, a, r) => {
    const lm = CONFIG.LANDMARKS[li];
    return { x: lm.x + Math.cos(a) * r, z: lm.z + Math.sin(a) * r };
  };
  const whetSpots = [0, 2, 4, 6, 8, 9].map((li, i) => ring(li, 0.55 + i * 0.9, 2.95));
  const batterySpots = [1, 3, 5, 7, 8, 9].map((li, i) => ring(li, -1.15 + i * 1.05, 3.15));
  const used = [...whetSpots, ...batterySpots];
  const free = (lm, r) => {
    for (let k = 0; k < 40; k++) {
      const a = used.length * 2.4 + k * 0.37;
      const x = lm.x + Math.cos(a) * (r + (k % 3) * 0.35);
      const z = lm.z + Math.sin(a) * (r + (k % 3) * 0.35);
      if (used.some((u) => Math.hypot(u.x - x, u.z - z) < 1.0)) continue;
      if (fixedColliders.some((c) => (c.type === 'box' ? x > c.minX - 0.5 && x < c.maxX + 0.5 && z > c.minZ - 0.5 && z < c.maxZ + 0.5 : Math.hypot(c.x - x, c.z - z) < c.r + 0.45))) continue;
      used.push({ x, z });
      return { x, z };
    }
    return { x: lm.x + r, z: lm.z };
  };

  // Low stone lecterns, one per landmark, for the notes
  const noteSpots = CONFIG.LANDMARKS.map((lm, i) => {
    const { x, z } = free(lm, 3.15);
    const y = getHeightAt(x, z);
    const yaw = Math.atan2(x - lm.x, z - lm.z);
    batch.at(x, y, z, yaw);
    batch.add('masonry', tint(roughBox(0.5, 0.82, 0.42, 0.06, 4, i + 700), 0xd9d6cf), 0, 0.36, 0);
    batch.add('masonry', tint(roughBox(0.66, 0.10, 0.56, 0.04, 4, i + 710), 0xe8e2d6), 0, 0.80, 0, 0.28, 0, 0);
    fixedColliders.push({ type: 'cylinder', x, z, r: 0.42 });
    return { x, y, z, yaw };
  });

  // Somebody hangs these along the paths, always at the height of a face
  {
    const r = mulberry32(5150);
    batch.at(0, 0, 0, 0);
    trailPoints(19).forEach(([x, z], i) => {
      if (Math.hypot(x, z - 14) < 20 || CONFIG.LANDMARKS.some((lm) => Math.hypot(x - lm.x, z - lm.z) < 9)) return;
      const y = getHeightAt(x, z);
      const n = i % 3 === 0 ? 3 : 1;
      for (let k = 0; k < n; k++) {
        const px = x * 1.012 + (r() - 0.5) * 1.6;
        const pz = z * 1.012 + (r() - 0.5) * 1.6;
        const h = 1.75 + r() * 0.9;
        hangRope(batch, [px, y + 8.5, pz], [px, y + h, pz], 0.006);
        if ((i + k) % 4 === 3) {
          // A shoe, by the lace
          batch.add('cloth', tint(roughBox(0.075, 0.055, 0.21, 0.02, 4, i + k), 0x3a2c22), px, y + h - 0.10, pz, 1.1, r() * 6, 0);
          batch.add('cloth', tint(roughBox(0.070, 0.075, 0.085, 0.02, 3, i + k + 3), 0x32261e), px, y + h - 0.02, pz, 1.1, r() * 6, 0);
        } else twigDoll(batch, px, y + h - 0.24, pz, 0.42 + r() * 0.22, r);
      }
    });
  }

  // Torches somebody keeps lighting along the paths
  const torches = [[-2.5, 24.5], [2.7, 17.6], [-2.4, 0.5], [2.3, -9.5]];
  for (const [x, z] of trailPoints(23)) {
    if (CONFIG.LANDMARKS.some((lm) => Math.hypot(x - lm.x, z - lm.z) < 11)) continue;
    if (torches.some(([a, b]) => Math.hypot(x - a, z - b) < 13)) continue;
    torches.push([x, z]);
  }
  const lamps = createLamps(batch, torches, { x: 2.35, z: 28.2, yaw: Math.PI * 0.93 });
  const { proxy: shadowProxy } = batch.build(worldGroup);
  lamps.finish(worldGroup);
  const WARM = new THREE.Color(1.0, 0.60, 0.29);
  lamps.add(cabin.lantern, WARM, 7, 13, 0.14, 0.6);
  lamps.add(cabin.lamp, WARM, 8.5, 9, 0.08, 0.35).indoor = true;
  lamps.add(cabin.hearth, new THREE.Color(1.0, 0.36, 0.11), 4.5, 7, 0.3, 0.35).indoor = true;
  for (const l of landmarkLights) lamps.add(l, l.color.clone(), l.power * 0.55, 18, 0.10, 0.6);

  // -------------------------------------------------------------------------
  // 4. Forest
  // -------------------------------------------------------------------------
  const rng = mulberry32(202612);
  function isClearing(x, z, pad = 0) {
    if (Math.hypot(x - spawnX, z - spawnZ) < 3.2 + pad) return true;
    if (Math.abs(x) < 2.7 + pad && z > 3.5 - pad && z < 39 + pad) return true;
    if (Math.abs(x - cabinX) < 7.0 + pad && z > cabinZ - 6.5 - pad && z < cabinZ + 8.5 + pad) return true;
    if (Math.abs(x) < 3.6 + pad && z > portalZ - 1 && z < cabinZ - 2) return true;
    if (Math.hypot(x - portalX, z - portalZ) < 12.5 + pad) return true;
    if (trailDistance(x, z) < 1.9 + pad * 0.6) return true;
    for (const lm of CONFIG.LANDMARKS) if (Math.hypot(x - lm.x, z - lm.z) < 9.0 + pad) return true;
    return false;
  }
  const maxTrees = CONFIG.QUALITY_PRESETS.high.treeCount;
  const cellSize = 3;
  const taken = new Map();
  const crowded = (x, z, r) => {
    const cx = Math.floor(x / cellSize);
    const cz = Math.floor(z / cellSize);
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) for (const t of taken.get(`${cx + i},${cz + j}`) || []) if (Math.hypot(t.x - x, t.z - z) < r) return true;
    return false;
  };
  const claim = (t) => {
    const k = `${Math.floor(t.x / cellSize)},${Math.floor(t.z / cellSize)}`;
    if (!taken.has(k)) taken.set(k, []);
    taken.get(k).push(t);
  };
  const treeData = [];
  const addTree = (x, z, kind = Math.floor(rng() * TREE_KINDS), rotY = rng() * 6.283) => {
    const scale = 0.72 + Math.pow(rng(), 1.4) * 0.62;
    const lean = rng() < 0.12 ? 0.22 : 0.07;
    const t = {
      x, y: getHeightAt(x, z) - 0.10, z, kind, rotY, rx: (rng() - 0.5) * lean, rz: (rng() - 0.5) * lean,
      sx: scale, sz: scale, sy: scale * (0.92 + rng() * 0.2), tone: 0.62 + rng() * 0.55, colR: treeRadius(kind) * scale + 0.04,
    };
    treeData.push(t);
    claim(t);
    return t;
  };
  // Pairs that frame the first steps, then a wall of trunks hugging every path
  const POSTER = { x: 4.0, z: 22.4 };
  const posterTree = addTree(POSTER.x, POSTER.z, 1, 2.2);
  for (const [x, z, k] of [[-4.6, 27.6, 0], [-5.3, 21.8, 4], [5.6, 26.0, 3], [-5.0, 34.5, 2], [5.2, 35.8, 0], [-2.2, 40.2, 4], [2.9, 41.0, 1]]) addTree(x, z, k);
  let guard = 0;
  while (treeData.length < maxTrees && guard++ < maxTrees * 16) {
    const x = (rng() * 2 - 1) * 133;
    const z = (rng() * 2 - 1) * 133;
    if (isClearing(x, z)) continue;
    const near = trailDistance(x, z);
    const home = Math.min(near, Math.abs(Math.hypot(x, z - 6) - 14));
    if (rng() > (home < 16 ? 1 : home < 34 ? 0.62 : 0.34)) continue;
    if (getHeightAt(x, z) > 12 || crowded(x, z, 1.35 + rng() * 1.1)) continue;
    addTree(x, z);
  }
  // Low quality drops the trees furthest from where anyone walks
  treeData.sort((a, b) => trailDistance(a.x, a.z) - trailDistance(b.x, b.z));

  const spots = (count, tries, pad, gap, make) => {
    const out = [];
    for (let i = 0; i < tries && out.length < count; i++) {
      const x = (rng() * 2 - 1) * 124;
      const z = (rng() * 2 - 1) * 124;
      const far = trailDistance(x, z);
      if (isClearing(x, z, pad) || crowded(x, z, gap) || rng() > (far < 9 ? 1 : 0.3)) continue;
      out.push(make(x, z, getHeightAt(x, z)));
    }
    return out;
  };
  const pick = (group) => Math.floor(rng() * pieceCount(group));
  const saplingData = spots(1500, 20000, -0.4, 0.5, (x, z, y) => ({
    x, y, z, kind: Math.floor(rng() * SAPLING_KINDS), rotY: rng() * 6.283, rx: (rng() - 0.5) * 0.35, rz: (rng() - 0.5) * 0.35, scale: 0.6 + rng() * 0.7, tone: 0.7 + rng() * 0.6,
  }));
  const forest = createForest(worldGroup, treeData, saplingData);
  const cover = createGroundCover(renderer, worldGroup, ground);

  const rockData = spots(CONFIG.QUALITY_PRESETS.high.rockCount, 9000, 0.1, 1.0, (x, z, y) => {
    const piece = pick('rock');
    const scale = 0.18 + Math.pow(rng(), 2.2) * 0.62;
    const s = pieceSize('rock', piece);
    const t = { group: 'rock', piece, x, y: y - s[1] * scale * (0.12 + rng() * 0.18), z, rotY: rng() * 6.283, rx: (rng() - 0.5) * 0.3, rz: (rng() - 0.5) * 0.3, scale, tone: 0.5 + rng() * 0.35, colR: Math.min(s[0], s[2]) * 0.5 * scale };
    claim(t);
    return t;
  });
  const stumpData = spots(70, 2500, 0.8, 1.6, (x, z, y) => {
    const scale = 0.8 + rng() * 0.6;
    const t = { group: 'stump', piece: pick('stump'), x, y: y - 0.07, z, rotY: rng() * 6.283, scale, sy: scale * (1.1 + rng() * 0.6), tone: 0.55 + rng() * 0.3, colR: 0.42 * scale };
    t.sx = t.sz = scale;
    claim(t);
    return t;
  });
  const slopeAlong = (x, z, yaw, l) => Math.atan2(getHeightAt(x + Math.cos(yaw) * l, z - Math.sin(yaw) * l) - getHeightAt(x - Math.cos(yaw) * l, z + Math.sin(yaw) * l), l * 2);
  const logData = spots(130, 3500, 1.2, 1.4, (x, z, y) => {
    const scale = 0.9 + rng() * 0.8;
    const rotY = rng() * 6.283;
    const piece = pick('log');
    return { group: 'log', piece, x, y: y - 0.05, z, rotY, rz: slopeAlong(x, z, rotY, 1.6), scale, tone: 0.65 + rng() * 0.4, half: pieceSize('log', piece)[0] * 0.5 * scale };
  });
  const litterData = spots(1500, 16000, -1.6, 0.3, (x, z, y) => {
    const chip = rng() < 0.42;
    const scale = chip ? 0.8 + rng() * 0.9 : 0.9 + Math.pow(rng(), 1.5) * 1.6;
    return { group: chip ? 'chip' : 'branch', piece: pick(chip ? 'chip' : 'branch'), x, y: y - (chip ? 0.005 : 0.03 * scale), z, rotY: rng() * 6.283, rz: (rng() - 0.5) * 0.5, rx: (rng() - 0.5) * 0.12, scale, tone: 0.9 + rng() * 0.7 };
  });
  const props = createProps(worldGroup, [...rockData, ...stumpData, ...logData, ...litterData]);
  const bushes = createBushes(worldGroup, spots(900, 12000, -0.9, 0.45, (x, z, y) => {
    const r = rng();
    const group = r < 0.40 ? 'bush' : r < 0.62 ? 'scrub' : 'nettle';
    const scale = { bush: 4.5 + rng() * 4.5, scrub: 0.45 + rng() * 0.5, nettle: 2.6 + rng() * 2.4 }[group];
    return { group, piece: pick(group), x, y: y - 0.02, z, rotY: rng() * 6.283, scale, tone: 0.45 + rng() * 0.5 };
  }));
  for (const t of logData) {
    for (let k = -t.half * 0.8; k <= t.half * 0.8; k += 0.7) fixedColliders.push({ type: 'cylinder', x: t.x + Math.cos(t.rotY) * k, z: t.z - Math.sin(t.rotY) * k, r: 0.24 });
  }
  for (const t of stumpData) fixedColliders.push({ type: 'cylinder', x: t.x, z: t.z, r: t.colR });

  const ruins = createRuins(worldGroup);

  // Shadow passes see one merged proxy for all static props, never the visible batches
  const wrapShadow = (light) => {
    const base = light.shadow.updateMatrices.bind(light.shadow);
    light.shadow.updateMatrices = (...args) => {
      shadowProxy.visible = true;
      return base(...args);
    };
  };

  // -------------------------------------------------------------------------
  // 5. Interactables
  // -------------------------------------------------------------------------
  const interactables = [];
  const readNoteIds = new Set();
  const shardRecords = [];
  const whetRecords = [];
  const batteryRecords = [];

  const tmpMat4 = new THREE.Matrix4();
  const tmpQuat = new THREE.Quaternion();
  const tmpVec = new THREE.Vector3();
  const tmpScale = new THREE.Vector3(1, 1, 1);
  const tmpZeroScale = new THREE.Vector3(0, 0, 0);
  const upAxis = new THREE.Vector3(0, 1, 0);
  const setInst = (mesh, i, x, y, z, yaw = 0) => {
    tmpMat4.compose(tmpVec.set(x, y, z), tmpQuat.setFromAxisAngle(upAxis, yaw), tmpScale);
    mesh.setMatrixAt(i, tmpMat4);
  };
  const metal = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.75, ...o });

  const parts = (list) => merge(list);
  const flashlightMesh = new THREE.Mesh(
    parts([
      tint(place(new THREE.CylinderGeometry(0.024, 0.024, 0.20, 20), 0, 0, 0, 0, 0, Math.PI / 2), 0x23272c),
      ...[-0.07, -0.05, -0.03, -0.01, 0.01, 0.03].map((x) => tint(place(new THREE.TorusGeometry(0.0243, 0.0022, 6, 20), x, 0, 0, 0, Math.PI / 2, 0), 0x3a4047)),
      tint(place(new THREE.CylinderGeometry(0.039, 0.026, 0.055, 22), 0.125, 0, 0, 0, 0, -Math.PI / 2), 0x2c3138),
      tint(place(new THREE.TorusGeometry(0.037, 0.004, 8, 24), 0.152, 0, 0, 0, Math.PI / 2, 0), 0x9aa2ab),
      tint(place(new THREE.CircleGeometry(0.034, 20), 0.150, 0, 0, 0, Math.PI / 2, 0), 0xfff2d2),
      tint(place(new THREE.CylinderGeometry(0.009, 0.009, 0.01, 10), 0.02, 0.026, 0), 0x8c1f18),
    ]),
    metal()
  );
  flashlightMesh.position.set(cabinX - 0.82, 0.90, cabinZ + cabin.tableZ + 0.08);
  flashlightMesh.rotation.y = 0.5;

  const macheteMesh = new THREE.Mesh(macheteProp(), surfaceMaterial('rust', { triplanar: 5.0, metalness: 0.7, vertexColors: true }));
  macheteMesh.position.set(cabinX + 0.02, 0.888, cabinZ + cabin.tableZ + 0.06);
  macheteMesh.rotation.y = -0.35;
  worldGroup.add(flashlightMesh, macheteMesh);
  const pushTool = (id, type, label, mesh) =>
    interactables.push({ id, type, label, x: mesh.position.x, y: mesh.position.y, z: mesh.position.z, collected: false, mesh });
  pushTool('flashlight', 'flashlight', 'Pegar a lanterna', flashlightMesh);
  pushTool('machete', 'weapon', 'Pegar o facão', macheteMesh);

  // Notes
  const page = new THREE.PlaneGeometry(0.24, 0.31, 6, 8);
  const pp = page.attributes.position;
  for (let i = 0; i < pp.count; i++) {
    const u = pp.getX(i) / 0.12;
    const v = pp.getY(i) / 0.155;
    pp.setZ(i, Math.pow(Math.abs(u * v), 3) * 0.035 + Math.sin(v * 3 + u) * 0.003);
  }
  page.rotateX(-Math.PI / 2);
  page.computeVertexNormals();
  const noteInst = new THREE.InstancedMesh(page, new THREE.MeshStandardMaterial({ map: parchmentTexture(), roughness: 0.92, side: THREE.DoubleSide, emissive: 0x2a2010, emissiveIntensity: 0.25 }), 1 + noteSpots.length);
  noteInst.frustumCulled = false;
  const addNote = (id, i, label, { title, body, aside }, x, y, z, yaw, tilt) => {
    tmpQuat.setFromEuler(new THREE.Euler(tilt, yaw, 0, 'YXZ'));
    noteInst.setMatrixAt(i, tmpMat4.compose(tmpVec.set(x, y, z), tmpQuat, tmpScale));
    interactables.push({ id, type: 'lore', label, instanceIndex: i, x, y, z, collected: false, mesh: new THREE.Object3D(), loreTitle: title, loreBody: body, aside });
  };
  addNote('note_cabin', 0, 'Ler o bilhete', CABIN_NOTE, cabinX + 0.78, 0.885, cabinZ + cabin.tableZ + 0.12, 0.22, 0);
  noteSpots.forEach((n, i) => {
    addNote(`note_${i}`, i + 1, 'Ler o papel', NOTES[i], n.x, n.y + 0.875, n.z, n.yaw, 0.28);
  });
  worldGroup.add(noteInst);

  // Sheets nailed to the trees: the first one faces whoever comes up from the lamp post
  const nail = (who, tree, yaw, id) => {
    const sheet = sheetOnTrunk(tree, yaw, 1.72, 0.44, 0.60);
    const map = new THREE.CanvasTexture(missingPoster(512, who));
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const paper = new THREE.Mesh(sheet, new THREE.MeshStandardMaterial({ map, color: 0x9c958a, roughness: 0.94, alphaTest: 0.5, side: THREE.DoubleSide }));
    paper.receiveShadow = true;
    worldGroup.add(paper);
    interactables.push({
      id, type: 'lore', label: 'Ler o cartaz', x: tree.x + Math.sin(yaw) * tree.colR, y: getHeightAt(tree.x, tree.z) + 1.62, z: tree.z + Math.cos(yaw) * tree.colR, collected: false, mesh: paper,
      loreTitle: POSTERS[who].title, loreBody: `${POSTERS[who].name}. ${POSTERS[who].lines.join(' ')}`, poster: who, aside: POSTERS[who].aside,
    });
  };
  nail('dirceu', posterTree, Math.atan2(0.4 - posterTree.x, 28 - posterTree.z), 'poster');
  for (const [who, tx, tz] of [['adilson', 21, 16], ['neide', -13, -42], ['jonas', -33, -4], ['valdir', 40, -8]]) {
    let tree = null;
    let best = 1e9;
    for (const t of treeData) {
      const td = trailDistance(t.x, t.z);
      if (t.colR < 0.17 || td > 4.6 || t === posterTree) continue;
      const d = Math.hypot(t.x - tx, t.z - tz) + td * 1.5;
      if (d < best) {
        best = d;
        tree = t;
      }
    }
    // Turned towards the path
    let yaw = 0;
    let near = 1e9;
    for (let a = 0; a < 6.28; a += 0.2) {
      const d = trailDistance(tree.x + Math.sin(a) * 2.5, tree.z + Math.cos(a) * 2.5);
      if (d < near) {
        near = d;
        yaw = a;
      }
    }
    nail(who, tree, yaw, `poster_${who}`);
  }

  // Whetstones and batteries rest on the ground; a faint glint marks them
  const whetInst = new THREE.InstancedMesh(
    parts([tint(roughBox(0.26, 0.06, 0.085, 0.008, 3, 2), 0x8f9a94), tint(place(roughBox(0.30, 0.022, 0.11, 0.004, 2, 4), 0, -0.036, 0), 0x5a4230)]),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, emissive: 0x24382f, emissiveIntensity: 0.5 }),
    1 + whetSpots.length
  );
  const batteryInst = new THREE.InstancedMesh(
    parts([
      tint(place(new THREE.CylinderGeometry(0.034, 0.034, 0.085, 18), 0, -0.022, 0), 0x17191c),
      tint(place(new THREE.CylinderGeometry(0.0345, 0.0345, 0.045, 18), 0, 0.042, 0), 0xb8742a),
      tint(place(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 12), 0, 0.070, 0), 0xcfd3d6),
      tint(place(new THREE.CylinderGeometry(0.034, 0.034, 0.128, 18), 0.075, 0, 0.02), 0x17191c),
      tint(place(new THREE.CylinderGeometry(0.0345, 0.0345, 0.045, 18), 0.075, 0.042, 0.02), 0xb8742a),
      tint(place(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 12), 0.075, 0.070, 0.02), 0xcfd3d6),
    ]),
    metal({ emissive: 0x3a2208, emissiveIntensity: 0.5 }),
    1 + batterySpots.length
  );
  whetInst.frustumCulled = batteryInst.frustumCulled = false;
  const addPickup = (mesh, list, rec) => {
    rec.collected = false;
    rec.mesh = new THREE.Object3D();
    setInst(mesh, rec.instanceIndex, rec.x, rec.y, rec.z, rec.rotY);
    interactables.push(rec);
    list.push(rec);
  };
  const WHET = 'Afiar o facão';
  const BAT = 'Pegar a pilha';
  addPickup(whetInst, whetRecords, { id: 'whetstone_cabin', type: 'whetstone', label: WHET, instanceIndex: 0, x: cabinX + cabin.benchX - 0.12, y: 0.89, z: cabinZ + cabin.benchZ - 0.36, rotY: 0.5 });
  addPickup(batteryInst, batteryRecords, { id: 'battery_cabin', type: 'battery', label: BAT, instanceIndex: 0, x: cabinX + cabin.benchX - 0.14, y: 0.908, z: cabinZ + cabin.benchZ + 0.38, rotY: 0 });
  whetSpots.forEach(({ x, z }, i) => {
    addPickup(whetInst, whetRecords, { id: `whetstone_${i}`, type: 'whetstone', label: WHET, instanceIndex: i + 1, x, y: getHeightAt(x, z) + 0.10, z, rotY: i * 0.5 });
  });
  batterySpots.forEach(({ x, z }, i) => {
    addPickup(batteryInst, batteryRecords, { id: `battery_${i}`, type: 'battery', label: BAT, instanceIndex: i + 1, x, y: getHeightAt(x, z) + 0.10, z, rotY: i * 0.7 });
  });
  worldGroup.add(whetInst, batteryInst);
  const items = createItems(worldGroup, { interactables, free, cabin: { x: cabinX + cabin.benchX - 0.16, y: 0.862, z: cabinZ + cabin.benchZ } });

  // Pieces of the arch: a broken block, tied up and hung from the dark where somebody could find it
  const HANG = 7;
  const block = roughBox(0.30, 0.40, 0.21, 0.020, 5, 77);
  const wrap = (axis) => {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const c = Math.cos(a);
      const n = Math.sin(a);
      const k = 1 / Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(Math.abs(n), 5), 1 / 5);
      pts.push(axis ? [c * k * 0.158, n * k * 0.208, 0.012, 0.007] : [0.01, c * k * 0.208, n * k * 0.114, 0.007]);
    }
    return tube(pts, { sides: 5 });
  };
  const rope = [];
  for (let i = 0; i <= 16; i++) rope.push([Math.sin(i * 0.9) * 0.012, 0.20 + (i / 16) * HANG, Math.cos(i * 1.3) * 0.010, 0.0065]);
  const shardGeo = parts([tint(block, 0xb9b0a2), tint(wrap(true), 0x5a1710), tint(wrap(false), 0x5a1710), tint(tube(rope, { sides: 5 }), 0x5a1710)]);
  const shardMat = surfaceMaterial('rock', { triplanar: 1.5, normal: 1.3, vertexColors: true });
  const shardCrystalInst = new THREE.InstancedMesh(shardGeo, shardMat, CONFIG.LANDMARKS.length);
  shardCrystalInst.frustumCulled = false;

  CONFIG.LANDMARKS.forEach((lm, i) => {
    const gy = getHeightAt(lm.x, lm.z);
    setInst(shardCrystalInst, i, lm.x, gy + 1.6, lm.z);
    const rec = {
      id: lm.id, type: 'shard', label: 'Arrancar o pedaço', shardName: lm.name, landmarkIndex: i,
      x: lm.x, y: gy + 1.85, z: lm.z, baseY: gy + 1.85, collected: false, mesh: new THREE.Object3D(),
    };
    interactables.push(rec);
    shardRecords.push(rec);
  });
  worldGroup.add(shardCrystalInst);

  const portal = { x: portalX, z: portalZ, mesh: portalFx.mesh, isOpen: false };

  // -------------------------------------------------------------------------
  // 6. Quality presets (counts, shadows, colliders updated in place)
  // -------------------------------------------------------------------------
  function rebuildColliders(trees, undergrowth) {
    colliders.length = 0;
    colliders.push(...fixedColliders);
    for (let i = 0; i < trees; i++) colliders.push({ type: 'cylinder', x: treeData[i].x, z: treeData[i].z, r: treeData[i].colR, tree: true });
    for (let i = 0; i < saplingData.length * undergrowth; i++) colliders.push({ type: 'cylinder', x: saplingData[i].x, z: saplingData[i].z, r: 0.10 });
    for (const t of rockData) if (t.colR > 0.3) colliders.push({ type: 'cylinder', x: t.x, z: t.z, r: t.colR * 0.9 });
  }

  function setQuality(presetOrKey) {
    const preset = typeof presetOrKey === 'string' ? CONFIG.QUALITY_PRESETS[presetOrKey] || CONFIG.QUALITY_PRESETS.high : presetOrKey || CONFIG.QUALITY_PRESETS.high;
    const trees = Math.min(preset.treeCount, treeData.length);
    forest.setLimit(trees, preset.groundCover ?? 1);
    cover.setQuality(preset.groundCover ?? 1);
    rebuildColliders(trees, preset.groundCover ?? 1);
  }
  setQuality(initialQuality);

  // -------------------------------------------------------------------------
  // 7. Interactable consumption, queries and reset
  // -------------------------------------------------------------------------
  let currentCorruption = 0;
  let portalOpenProgress = 0;
  let lastPhaseIndex = 0;

  function hideInstanceAt(inst, index) {
    tmpMat4.compose(tmpVec.set(0, -100, 0), tmpQuat.identity(), tmpZeroScale);
    inst.setMatrixAt(index, tmpMat4);
    inst.instanceMatrix.needsUpdate = true;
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
        state.progression.activeLore = { title: item.loreTitle, body: item.loreBody, poster: item.poster, aside: item.aside };
      }
      eventBus?.emit?.('lore:open', { id: item.id, title: item.loreTitle, body: item.loreBody });
      return { ok: true, message: item.loreTitle, tone: 'lore', kind: 'lore' };
    }

    if (item.collected) {
      return { ok: false, message: '', tone: 'muted', kind: item.type };
    }

    if (item.type === 'pocket') {
      const spec = ITEMS[item.kind];
      const held = state.inventory.items;
      if (held[item.kind] >= spec.max) return { ok: false, full: true, message: '', tone: 'muted', kind: item.kind };
      held[item.kind]++;
      items.take(item);
      eventBus?.emit?.('item:pickup', { id: item.id, type: 'pocket', kind: item.kind, label: item.label });
      return { ok: true, message: '', tone: 'info', kind: item.kind };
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
      portalFx.setLit(item.landmarkIndex, true);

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

  function reset() {
    items.reset();
    for (const e of lamps.emitters) if (e.flame) lamps.setLit(e, true);
    for (const it of interactables) {
      it.collected = false;
      if (it.mesh) it.mesh.visible = true;
    }
    readNoteIds.clear();
    for (const w of whetRecords) setInst(whetInst, w.instanceIndex, w.x, w.y, w.z, w.rotY);
    for (const b of batteryRecords) setInst(batteryInst, b.instanceIndex, b.x, b.y, b.z, b.rotY);
    for (const s of shardRecords) {
      setInst(shardCrystalInst, s.landmarkIndex, s.x, s.baseY, s.z);
    }
    for (const m of [whetInst, batteryInst, shardCrystalInst]) m.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < CONFIG.TOTAL_SHARDS; i++) portalFx.setLit(i, false);
    portal.isOpen = false;
    portalOpenProgress = 0;
    currentCorruption = 0;
    lastPhaseIndex = 0;
  }

  // -------------------------------------------------------------------------
  // 8. Zero-allocation update
  // -------------------------------------------------------------------------
  const LIGHT_IDLE = new THREE.Color(0x9fb4b0);
  const LIGHT_OPEN = new THREE.Color(0xd3e2da);
  const euler = new THREE.Euler();
  function update(dt, elapsed, state, playerPos) {
    const safeDt = Math.min(Math.max(dt || 0, 0), 0.1);
    const t = elapsed || 0;
    const prog = state && state.progression;
    const target = prog ? clamp(prog.voidCorruption > 0 ? prog.voidCorruption : (prog.shardsCollected || 0) / CONFIG.TOTAL_SHARDS, 0, 1) : 0;
    currentCorruption = lerp(currentCorruption, target, 1 - Math.exp(-safeDt * 1.4));
    const c = currentCorruption;
    const purg = smoothstep(0.18, 0.52, c);
    const hell = smoothstep(0.48, 0.85, c);
    const end = smoothstep(0.8, 1.0, c);

    atmo.uTime.value = t;
    atmo.uCorruption.value = c;
    atmo.uWind.value = 1 + hell * 1.2 + (state?.mood?.gust || 0) * 2.6;

    scene.fog.color.copy(PHASE.fog[0]).lerp(PHASE.fog[1], purg).lerp(PHASE.fog[2], hell).lerp(PHASE.fog[3], end);
    // Fear closes the forest in: thicker air, lower flames
    const mood = state?.mood;
    const unease = state?.screen === 'playing' && mood ? mood.dread : 0;
    const gust = mood ? mood.gust : 0;
    scene.fog.density = FOG_BASE * (1 + purg * 0.12 + hell * 0.10 + unease * 0.24);
    moonLight.color.copy(PHASE.moon[0]).lerp(PHASE.moon[1], purg).lerp(PHASE.moon[2], hell);
    moonLight.intensity = MOON_POWER * (1 - purg * 0.12);
    hemiLight.color.copy(PHASE.sky[0]).lerp(PHASE.sky[1], smoothstep(0.28, 0.9, c));
    hemiLight.groundColor.copy(PHASE.ground[0]).lerp(PHASE.ground[1], smoothstep(0.32, 0.92, c));

    if (playerPos) {
      atmo.uViewer.value.copy(playerPos);
      forest.update(playerPos.x, playerPos.z);
      props.update(playerPos.x, playerPos.z);
      bushes.update(playerPos.x, playerPos.z);
    }
    lamps.update(safeDt, t, playerPos, unease, gust);

    for (let i = 0; i < shardRecords.length; i++) {
      const s = shardRecords[i];
      if (s.collected) continue;
      // Swings from the far end of its rope and slowly turns on itself
      const ax = Math.sin(t * 0.83 + i * 1.9) * 0.012;
      const az = Math.cos(t * 0.71 + i * 2.7) * 0.012;
      tmpQuat.setFromEuler(euler.set(ax, i * 1.3 + Math.sin(t * 0.21 + i) * 0.9, az));
      tmpMat4.compose(tmpVec.set(s.x + az * HANG, s.baseY - 0.25, s.z - ax * HANG), tmpQuat, tmpScale);
      shardCrystalInst.setMatrixAt(s.landmarkIndex, tmpMat4);
    }
    shardCrystalInst.instanceMatrix.needsUpdate = true;
    shardCrystalInst.visible = !(prog && prog.shardsCollected >= CONFIG.TOTAL_SHARDS);

    const wantOpen = portal.isOpen || (prog && prog.portalOpen) ? 1 : 0;
    if (wantOpen) portal.isOpen = true;
    portalOpenProgress = lerp(portalOpenProgress, wantOpen, 1 - Math.exp(-safeDt * 1.8));
    portalFx.uniforms.uOpen.value = portalOpenProgress;
    portalFx.mesh.visible = portalOpenProgress > 0.004;
    portalFx.light.color.copy(LIGHT_IDLE).lerp(LIGHT_OPEN, portalOpenProgress);
    portalFx.light.intensity = 0.4 + c * 1.5 + portalOpenProgress * 34;

    ruins.update(t, smoothstep(0.46, 0.78, c));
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
    lights: { moon: moonLight, pool: lamps.lights },
    emitters: lamps.emitters,
    items,
    lamps,
    isLit: lamps.isLit,
    window: { x: cabinX, y: 1.78, z: cabinZ - 3 },
    /** Lets the flashlight reuse the static shadow proxy and never draw twice. */
    registerSpotShadow: wrapShadow,
    /** Call right after rendering so the proxy never reaches the colour pass. */
    afterRender: () => {
      shadowProxy.visible = false;
    },
  };
}

function macheteProp() {
  const s = new THREE.Shape();
  s.moveTo(-0.13, -0.020);
  s.lineTo(0.30, -0.036);
  s.quadraticCurveTo(0.44, -0.038, 0.47, 0.030);
  s.lineTo(0.30, 0.026);
  s.lineTo(-0.13, 0.020);
  const blade = new THREE.ExtrudeGeometry(s, { depth: 0.003, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 1 });
  blade.rotateX(-Math.PI / 2);
  const grip = place(new THREE.CapsuleGeometry(0.017, 0.11, 4, 12), -0.20, 0.003, 0, 0, 0, Math.PI / 2, 1, 1, 1);
  const bands = [-0.24, -0.20, -0.16].map((x) => tint(place(new THREE.TorusGeometry(0.018, 0.003, 6, 14), x, 0.003, 0, 0, Math.PI / 2, 0), 0x6a5a4c));
  return merge([tint(blade, 0xffffff), tint(grip, 0x4a3526), ...bands]);
}
