import * as THREE from 'three';
import { CONFIG, LORE_NOTES } from '../core/config.js';
import { getVoidPhaseForShards } from '../core/state.js';
import { clamp, lerp, smoothstep, mulberry32, fbm } from './noise.js';
import { createBaker } from '../render/bake.js';
import { bakeSurfaces, surfaceMaterial } from '../render/surfaces.js';
import { atmo, patchFog, MOON_DIR } from '../render/atmosphere.js';
import { merge, tint, place, roughBox, boxUV, displace } from '../render/geo.js';
import { createTerrain, getHeightAt, visualHeight, trailDistance } from './terrain.js';
import { createSky } from './sky.js';
import { createForest, createGroundCover, createScatter, deadTree, boulder, fallenLog } from './vegetation.js';
import { createBatch } from './batch.js';
import { buildCabin } from './cabin.js';
import { buildLandmarks } from './landmarks.js';
import { buildPortal, createRuins } from './portal.js';

// ---------------------------------------------------------------------------
// World Lore Notes (Portuguese — Revealing THE VOID)
// ---------------------------------------------------------------------------

function getLoreEntries() {
  const cabinFromConfig = LORE_NOTES && LORE_NOTES[0];
  return {
    cabin: {
      title: cabinFromConfig ? cabinFromConfig.title : 'Bilhete Rasgado — Diário da Cabana',
      body:
        'Acordei no frio sem lembrar quem me trouxe até esta floresta onde nunca amanhece. ' +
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
    fog: [new THREE.Color(0.0072, 0.0138, 0.0255), new THREE.Color(0.0330, 0.0170, 0.0140), new THREE.Color(0.0420, 0.0100, 0.0070), new THREE.Color(0.0240, 0.0035, 0.0070)],
    moon: [new THREE.Color(0.58, 0.76, 1.0), new THREE.Color(1.0, 0.70, 0.48), new THREE.Color(1.0, 0.40, 0.26)],
    sky: [new THREE.Color(0.125, 0.195, 0.320), new THREE.Color(0.260, 0.080, 0.070)],
    ground: [new THREE.Color(0.022, 0.026, 0.022), new THREE.Color(0.090, 0.025, 0.012)],
  };
  const FOG_BASE = 0.0150;
  scene.fog = new THREE.FogExp2(0x000000, FOG_BASE);
  scene.fog.color.copy(PHASE.fog[0]);

  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.0);
  hemiLight.color.copy(PHASE.sky[0]);
  hemiLight.groundColor.copy(PHASE.ground[0]);
  scene.add(hemiLight);

  const MOON_POWER = 2.1;
  const moonLight = new THREE.DirectionalLight(0xffffff, MOON_POWER);
  moonLight.color.copy(PHASE.moon[0]);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  const SH = 42;
  Object.assign(moonLight.shadow.camera, { left: -SH, right: SH, top: SH, bottom: -SH, near: 5, far: 220 });
  moonLight.shadow.bias = -0.0006;
  moonLight.shadow.normalBias = 0.05;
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

  // Low stone lecterns for the scattered notes
  const loreData = getLoreEntries();
  const noteSpots = loreData.landmarks.map((entry, i) => {
    const lm = CONFIG.LANDMARKS[entry.landmarkIndex];
    const ang = 1.9 + i * 1.1;
    const x = lm.x + Math.cos(ang) * 3.15;
    const z = lm.z + Math.sin(ang) * 3.15;
    const y = getHeightAt(x, z);
    batch.at(x, y, z, -ang + Math.PI / 2);
    batch.add('masonry', tint(roughBox(0.5, 0.82, 0.42, 0.06, 4, i + 700), 0xd9d6cf), 0, 0.36, 0);
    batch.add('masonry', tint(roughBox(0.66, 0.10, 0.56, 0.04, 4, i + 710), 0xe8e2d6), 0, 0.80, 0, 0.28, 0, 0);
    fixedColliders.push({ type: 'cylinder', x, z, r: 0.42 });
    return { x, y, z, yaw: -ang + Math.PI / 2 };
  });
  const { proxy: shadowProxy } = batch.build(worldGroup);

  const porchLight = new THREE.PointLight(0xffb673, 15, 24, 1.7);
  porchLight.position.copy(cabin.lantern);
  const cabinLamp = new THREE.PointLight(0xffc084, 15, 14, 1.6);
  cabinLamp.position.copy(cabin.lamp);
  const hearthLight = new THREE.PointLight(0xff8646, 3.5, 8, 1.8);
  hearthLight.position.copy(cabin.hearth);
  // One roaming fill light serves whichever landmark is closest
  const landmarkLight = new THREE.PointLight(0xffffff, 0, 26, 1.7);
  worldGroup.add(porchLight, cabinLamp, hearthLight, landmarkLight);

  // -------------------------------------------------------------------------
  // 4. Forest
  // -------------------------------------------------------------------------
  const rng = mulberry32(202612);
  function isClearing(x, z, pad = 0) {
    if (Math.hypot(x - spawnX, z - spawnZ) < 7.5 + pad) return true;
    if (Math.abs(x) < 4.6 + pad && z > 3.5 - pad && z < 39 + pad) return true;
    if (Math.abs(x - cabinX) < 7.0 + pad && z > cabinZ - 6.5 - pad && z < cabinZ + 8.5 + pad) return true;
    if (Math.abs(x) < 3.6 + pad && z > portalZ - 1 && z < cabinZ - 2) return true;
    if (Math.hypot(x - portalX, z - portalZ) < 12.5 + pad) return true;
    if (trailDistance(x, z) < 1.9 + pad * 0.6) return true;
    for (const lm of CONFIG.LANDMARKS) if (Math.hypot(x - lm.x, z - lm.z) < 9.0 + pad) return true;
    return false;
  }
  const leanOf = () => (rng() - 0.5) * 0.09;
  const maxTrees = CONFIG.QUALITY_PRESETS.high.treeCount;
  const pineData = [];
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
  const makeTree = (x, z, y, decor) => {
    const scale = 0.62 + Math.pow(rng(), 0.8) * 0.72;
    const v = 0.72 + rng() * 0.5;
    return {
      x, y: y - 0.12, z, decor, index: pineData.length, kind: rng() < 0.62 ? 0 : 1,
      rotY: rng() * Math.PI * 2, leanX: leanOf(), leanZ: leanOf(), scale, tall: 0.9 + rng() * 0.28,
      r: v * (0.9 + rng() * 0.22), g: v, b: v * (0.86 + rng() * 0.2), colR: 0.30 * scale + 0.06,
    };
  };
  let guard = 0;
  while (pineData.length < maxTrees && guard++ < maxTrees * 14) {
    const x = (rng() * 2 - 1) * 122;
    const z = (rng() * 2 - 1) * 122;
    if (isClearing(x, z)) continue;
    // Groves and glades instead of an even sprinkle
    const grove = fbm(x * 0.045, z * 0.045, 2, 2, 0.5, 321);
    if (rng() > smoothstep(-0.42, 0.22, grove) * 0.9 + 0.1) continue;
    const y = getHeightAt(x, z);
    if (y > 5.5 || crowded(x, z, 1.7)) continue;
    const t = makeTree(x, z, y, false);
    pineData.push(t);
    claim(t);
  }
  const playable = pineData.length;
  // Unreachable treeline climbing the surrounding ridges
  for (let i = 0; i < 900; i++) {
    const a = rng() * Math.PI * 2;
    const r = 116 + Math.pow(rng(), 0.8) * 88;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (Math.max(Math.abs(x), Math.abs(z)) < 124) continue;
    pineData.push({ ...makeTree(x, z, visualHeight(x, z) - 0.4, true), scale: 0.95 + rng() * 0.7 });
  }
  const forest = createForest(renderer, worldGroup, pineData);
  const cover = createGroundCover(worldGroup, ground, forest.atlas);

  const scatterSpots = (count, tries, pad, make) => {
    const out = [];
    for (let i = 0; i < tries && out.length < count; i++) {
      const x = (rng() * 2 - 1) * 118;
      const z = (rng() * 2 - 1) * 118;
      if (isClearing(x, z, pad) || crowded(x, z, 1.5)) continue;
      const t = make(x, z, getHeightAt(x, z));
      out.push(t);
      claim(t);
    }
    return out;
  };
  const deadData = scatterSpots(90, 1200, 0.6, (x, z, y) => {
    const scale = 0.8 + rng() * 0.7;
    return { x, y: y - 0.1, z, rotY: rng() * 6.283, rx: (rng() - 0.5) * 0.12, rz: (rng() - 0.5) * 0.12, scale, colR: 0.32 * scale };
  });
  const logData = scatterSpots(70, 1200, 2.2, (x, z, y) => {
    const scale = 0.7 + rng() * 0.6;
    const rotY = rng() * 6.283;
    const slope = Math.atan2(getHeightAt(x + Math.cos(rotY) * 2.4, z - Math.sin(rotY) * 2.4) - getHeightAt(x - Math.cos(rotY) * 2.4, z + Math.sin(rotY) * 2.4), 4.8);
    return { x, y: y + 0.17 * scale, z, rotY, rz: slope, scale };
  });
  const rockData = scatterSpots(CONFIG.QUALITY_PRESETS.high.rockCount, 5000, 0.4, (x, z, y) => {
    const s = 0.28 + Math.pow(rng(), 2.4) * 1.75;
    const sx = s * (0.8 + rng() * 0.6);
    const sz = s * (0.8 + rng() * 0.6);
    const sy = s * (0.6 + rng() * 0.6);
    return { x, y: y + sy * 0.12, z, rotY: rng() * 6.283, sx, sy, sz, colR: Math.max(sx, sz) * 0.86 };
  });
  createScatter(worldGroup, deadTree(5), surfaceMaterial('deadwood', { normal: 1.1 }), deadData);
  const logMesh = createScatter(worldGroup, fallenLog(3), surfaceMaterial('bark', { normal: 1.1, color: 0xb8b0a4 }), logData);
  const rockMesh = createScatter(worldGroup, boulder(9), surfaceMaterial('rock', { triplanar: 0.45, space: 'world', normal: 1.1 }), rockData);
  for (const t of logData) {
    for (const k of [-2.1, -0.7, 0.7, 2.1]) {
      fixedColliders.push({ type: 'cylinder', x: t.x + Math.cos(t.rotY) * k * t.scale, z: t.z - Math.sin(t.rotY) * k * t.scale, r: 0.36 * t.scale });
    }
  }

  const ruins = createRuins(worldGroup);

  // Shadow passes see one merged proxy for all static props, never the visible batches
  const spotOnlyHidden = [];
  const wrapShadow = (light, onlyNear) => {
    const base = light.shadow.updateMatrices.bind(light.shadow);
    light.shadow.updateMatrices = (...args) => {
      shadowProxy.visible = true;
      for (const m of spotOnlyHidden) m.castShadow = !onlyNear;
      return base(...args);
    };
  };
  wrapShadow(moonLight, false);
  logMesh.castShadow = false; // low and flat: ambient occlusion grounds it for free
  spotOnlyHidden.push(rockMesh);
  worldGroup.traverse((m) => {
    if (m.isInstancedMesh && m.castShadow && m.userData.lod === 'mid') spotOnlyHidden.push(m);
  });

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
  pushTool('flashlight', 'flashlight', 'Pegar Lanterna Tática', flashlightMesh);
  pushTool('machete', 'weapon', 'Pegar Facão Enferrujado', macheteMesh);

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
  const addNote = (id, i, label, title, body, x, y, z, yaw, tilt) => {
    tmpQuat.setFromEuler(new THREE.Euler(tilt, yaw, 0, 'YXZ'));
    noteInst.setMatrixAt(i, tmpMat4.compose(tmpVec.set(x, y, z), tmpQuat, tmpScale));
    interactables.push({ id, type: 'lore', label, instanceIndex: i, x, y, z, collected: false, mesh: new THREE.Object3D(), loreTitle: title, loreBody: body });
  };
  addNote('note_cabin', 0, 'Ler Bilhete Rasgado', loreData.cabin.title, loreData.cabin.body, cabinX + 0.78, 0.885, cabinZ + cabin.tableZ + 0.12, 0.22, 0);
  noteSpots.forEach((n, i) => {
    const e = loreData.landmarks[i];
    addNote(e.id, i + 1, `Ler: ${e.title}`, e.title, e.body, n.x, n.y + 0.875, n.z, n.yaw, 0.28);
  });
  worldGroup.add(noteInst);

  // Whetstones and batteries rest on the ground; a faint glint marks them
  const whetLandmarks = [0, 2, 4, 6, 8, 9];
  const batLandmarks = [1, 3, 5, 7, 8, 9];
  const whetInst = new THREE.InstancedMesh(
    parts([tint(roughBox(0.26, 0.06, 0.085, 0.008, 3, 2), 0x8f9a94), tint(place(roughBox(0.30, 0.022, 0.11, 0.004, 2, 4), 0, -0.036, 0), 0x5a4230)]),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, emissive: 0x24382f, emissiveIntensity: 0.5 }),
    1 + whetLandmarks.length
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
    1 + batLandmarks.length
  );
  whetInst.frustumCulled = batteryInst.frustumCulled = false;
  const addPickup = (mesh, list, rec) => {
    rec.collected = false;
    rec.mesh = new THREE.Object3D();
    setInst(mesh, rec.instanceIndex, rec.x, rec.y, rec.z, rec.rotY);
    interactables.push(rec);
    list.push(rec);
  };
  const WHET = 'Usar Pedra de Amolar (+5 Durab.)';
  const BAT = 'Pegar Bateria (+50%)';
  addPickup(whetInst, whetRecords, { id: 'whetstone_cabin', type: 'whetstone', label: WHET, instanceIndex: 0, x: cabinX + cabin.benchX - 0.12, y: 0.89, z: cabinZ + cabin.benchZ - 0.36, rotY: 0.5 });
  addPickup(batteryInst, batteryRecords, { id: 'battery_cabin', type: 'battery', label: BAT, instanceIndex: 0, x: cabinX + cabin.benchX - 0.14, y: 0.908, z: cabinZ + cabin.benchZ + 0.38, rotY: 0 });
  whetLandmarks.forEach((li, i) => {
    const lm = CONFIG.LANDMARKS[li];
    const a = 0.55 + i * 0.9;
    const x = lm.x + Math.cos(a) * 2.95;
    const z = lm.z + Math.sin(a) * 2.95;
    addPickup(whetInst, whetRecords, { id: `whetstone_${i}`, type: 'whetstone', label: WHET, instanceIndex: i + 1, x, y: getHeightAt(x, z) + 0.10, z, rotY: i * 0.5 });
  });
  batLandmarks.forEach((li, i) => {
    const lm = CONFIG.LANDMARKS[li];
    const a = -1.15 + i * 1.05;
    const x = lm.x + Math.cos(a) * 3.15;
    const z = lm.z + Math.sin(a) * 3.15;
    addPickup(batteryInst, batteryRecords, { id: `battery_${i}`, type: 'battery', label: BAT, instanceIndex: i + 1, x, y: getHeightAt(x, z) + 0.10, z, rotY: i * 0.7 });
  });
  worldGroup.add(whetInst, batteryInst);

  // Artifact shards: a splintered crystal with orbiting slivers
  const shardGeo = parts([crystal(0.15, 0.62, 3, 0), ...[0, 1, 2, 3].map((i) => {
    const a = (i / 4) * Math.PI * 2;
    return place(crystal(0.018 + (i % 3) * 0.008, 0.10 + (i % 2) * 0.06, 11 + i, 0), Math.cos(a) * 0.33, Math.sin(i * 2.1) * 0.24, Math.sin(a) * 0.33, 0.3 * i, 0, 0.35);
  })]);
  const shardUniforms = { uTime: atmo.uTime, uTint: { value: new THREE.Color() } };
  const shardMat = new THREE.ShaderMaterial({
    uniforms: shardUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV; varying vec3 vL;
      void main() {
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vN = mat3(modelMatrix) * mat3(instanceMatrix) * normal; vV = cameraPosition - w.xyz; vL = position;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV; varying vec3 vL; uniform float uTime; uniform vec3 uTint;
      void main() {
        vec3 n = normalize(vN), v = normalize(vV);
        float f = pow(1.0 - abs(dot(n, v)), 2.2);
        vec3 r = reflect(-v, n);
        float glint = pow(max(dot(r, normalize(vec3(0.2, 0.7, -0.7))), 0.0), 18.0);
        // Parallax veins of light inside the stone
        vec3 p = vL * 9.0 - v * 1.3;
        float vein = pow(0.5 + 0.5 * sin(p.x * 1.7 + sin(p.y * 1.3 + uTime * 0.8) * 2.0 + p.z), 7.0);
        float pulse = 0.75 + 0.25 * sin(uTime * 1.9 + vL.y * 4.0);
        vec3 c = uTint * (0.10 + f * 1.5 + vein * 1.1 * pulse) + vec3(1.0) * glint * 0.7;
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const shardCrystalInst = new THREE.InstancedMesh(shardGeo, shardMat, CONFIG.LANDMARKS.length);
  shardCrystalInst.frustumCulled = false;

  // Pale column of light above every uncollected shard, readable through the trees
  const beamGeo = new THREE.PlaneGeometry(1, 34, 1, 1);
  beamGeo.translate(0, 17, 0);
  const beaconInst = new THREE.InstancedMesh(
    beamGeo,
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: shardUniforms,
      vertexShader: /* glsl */ `
        varying vec2 vUv; varying float vD;
        void main() {
          vUv = uv;
          vec3 c = instanceMatrix[3].xyz; vec3 to = cameraPosition - c; vD = length(to.xz);
          vec3 r = normalize(vec3(to.z, 0.0, -to.x));
          float s = length(instanceMatrix[0].xyz);
          vec3 w = c + (r * position.x * (1.1 + vD * 0.012) + vec3(0.0, position.y, 0.0)) * s;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; varying float vD; uniform float uTime; uniform vec3 uTint;
        void main() {
          float x = abs(vUv.x - 0.5) * 2.0;
          float a = exp(-x * x * 14.0) * 0.35 + exp(-x * x * 160.0) * 0.45;
          a *= pow(1.0 - vUv.y, 1.7) * smoothstep(0.0, 0.03, vUv.y) * (0.8 + 0.2 * sin(uTime * 1.6 + vUv.y * 11.0));
          a *= smoothstep(4.0, 16.0, vD) * exp(-vD * 0.0075);
          gl_FragColor = vec4(uTint * a * 0.42, 1.0);
        }`,
    }),
    CONFIG.LANDMARKS.length
  );
  beaconInst.frustumCulled = false;

  CONFIG.LANDMARKS.forEach((lm, i) => {
    const gy = getHeightAt(lm.x, lm.z);
    setInst(beaconInst, i, lm.x, gy + 1.2, lm.z);
    setInst(shardCrystalInst, i, lm.x, gy + 1.85, lm.z);
    const rec = {
      id: lm.id, type: 'shard', label: `Coletar Fragmento: ${lm.name}`, shardName: lm.name, landmarkIndex: i,
      x: lm.x, y: gy + 1.85, z: lm.z, baseY: gy + 1.85, collected: false, mesh: new THREE.Object3D(),
    };
    interactables.push(rec);
    shardRecords.push(rec);
  });
  worldGroup.add(shardCrystalInst, beaconInst);

  const portal = { x: portalX, z: portalZ, mesh: portalFx.mesh, isOpen: false };

  // -------------------------------------------------------------------------
  // 6. Quality presets (counts, shadows, colliders updated in place)
  // -------------------------------------------------------------------------
  function rebuildColliders(trees, rocks) {
    colliders.length = 0;
    colliders.push(...fixedColliders);
    for (let i = 0; i < Math.min(trees, playable); i++) colliders.push({ type: 'cylinder', x: pineData[i].x, z: pineData[i].z, r: pineData[i].colR });
    for (const d of deadData) colliders.push({ type: 'cylinder', x: d.x, z: d.z, r: d.colR });
    for (let i = 0; i < Math.min(rocks, rockData.length); i++) if (rockData[i].colR > 0.5) colliders.push({ type: 'cylinder', x: rockData[i].x, z: rockData[i].z, r: rockData[i].colR });
  }

  function setQuality(presetOrKey) {
    const preset = typeof presetOrKey === 'string' ? CONFIG.QUALITY_PRESETS[presetOrKey] || CONFIG.QUALITY_PRESETS.high : presetOrKey || CONFIG.QUALITY_PRESETS.high;
    const trees = Math.min(preset.treeCount, playable);
    const rocks = Math.min(preset.rockCount, rockData.length);
    forest.setLimit(trees);
    rockMesh.count = rocks;
    cover.setQuality(preset.groundCover ?? 1);
    moonLight.castShadow = Boolean(preset.shadows);
    const size = preset.shadowMapSize || 1024;
    if (moonLight.shadow.mapSize.x !== size) {
      moonLight.shadow.mapSize.set(size, size);
      moonLight.shadow.map?.dispose();
      moonLight.shadow.map = null;
    }
    rebuildColliders(trees, rocks);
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

  function hideBeaconAt(index) {
    hideInstanceAt(beaconInst, index);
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
      hideBeaconAt(item.landmarkIndex);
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
    for (const it of interactables) {
      it.collected = false;
      if (it.mesh) it.mesh.visible = true;
    }
    readNoteIds.clear();
    for (const w of whetRecords) setInst(whetInst, w.instanceIndex, w.x, w.y, w.z, w.rotY);
    for (const b of batteryRecords) setInst(batteryInst, b.instanceIndex, b.x, b.y, b.z, b.rotY);
    for (const s of shardRecords) {
      setInst(shardCrystalInst, s.landmarkIndex, s.x, s.baseY, s.z);
      setInst(beaconInst, s.landmarkIndex, s.x, s.baseY - 0.65, s.z);
    }
    for (const m of [whetInst, batteryInst, shardCrystalInst, beaconInst]) m.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < CONFIG.TOTAL_SHARDS; i++) portalFx.setLit(i, false);
    portal.isOpen = false;
    portalOpenProgress = 0;
    currentCorruption = 0;
    lastPhaseIndex = 0;
  }

  // -------------------------------------------------------------------------
  // 8. Zero-allocation update
  // -------------------------------------------------------------------------
  const TINT = [new THREE.Color(0.42, 0.72, 1.15), new THREE.Color(1.35, 0.72, 0.26), new THREE.Color(1.35, 0.20, 0.12)];
  const LIGHT_IDLE = new THREE.Color(0x7fa8e0);
  const LIGHT_OPEN = new THREE.Color(0xff6a2a);
  const euler = new THREE.Euler();
  // Shadow frustum basis, for texel snapping along the light's own axes
  const sRight = new THREE.Vector3().crossVectors(upAxis, MOON_DIR).normalize();
  const sUp = new THREE.Vector3().crossVectors(MOON_DIR, sRight).normalize();
  let lampSlot = -1;
  let lampMix = 0;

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
    atmo.uWind.value = 1 + hell * 1.2;

    scene.fog.color.copy(PHASE.fog[0]).lerp(PHASE.fog[1], purg).lerp(PHASE.fog[2], hell).lerp(PHASE.fog[3], end);
    scene.fog.density = FOG_BASE * (1 + purg * 0.12 + hell * 0.10);
    moonLight.color.copy(PHASE.moon[0]).lerp(PHASE.moon[1], purg).lerp(PHASE.moon[2], hell);
    moonLight.intensity = MOON_POWER * (1 - purg * 0.12);
    hemiLight.color.copy(PHASE.sky[0]).lerp(PHASE.sky[1], smoothstep(0.28, 0.9, c));
    hemiLight.groundColor.copy(PHASE.ground[0]).lerp(PHASE.ground[1], smoothstep(0.32, 0.92, c));

    if (playerPos) {
      atmo.uViewer.value.copy(playerPos);
      forest.update(playerPos.x, playerPos.z);
      if (moonLight.castShadow) {
        // Bias the frustum toward the moon side, where shadows visible to the player originate
        const texel = (SH * 2) / moonLight.shadow.mapSize.x;
        tmpVec.set(playerPos.x, 0, playerPos.z - 6);
        const u = Math.round(tmpVec.dot(sRight) / texel) * texel - tmpVec.dot(sRight);
        const v = Math.round(tmpVec.dot(sUp) / texel) * texel - tmpVec.dot(sUp);
        tmpVec.addScaledVector(sRight, u).addScaledVector(sUp, v);
        moonLight.target.position.copy(tmpVec);
        moonLight.position.copy(tmpVec).addScaledVector(MOON_DIR, 110);
        moonLight.target.updateMatrixWorld();
      }

      // Fade the shared landmark light toward the closest location
      let best = -1;
      let bestD = 46 * 46;
      for (let i = 0; i < landmarkLights.length; i++) {
        const l = landmarkLights[i];
        const d = (l.x - playerPos.x) ** 2 + (l.z - playerPos.z) ** 2;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      if (best !== lampSlot) {
        lampMix = Math.max(0, lampMix - safeDt * 2);
        if (lampMix === 0) {
          lampSlot = best;
          if (best >= 0) {
            landmarkLight.position.set(landmarkLights[best].x, landmarkLights[best].y, landmarkLights[best].z);
            landmarkLight.color.copy(landmarkLights[best].color);
          }
        }
      } else if (best >= 0) lampMix = Math.min(1, lampMix + safeDt * 0.9);
    }

    const flick = Math.sin(t * 7.3) * 0.5 + Math.sin(t * 17.9 + 1.2) * 0.3 + Math.cos(t * 23.1) * 0.2;
    porchLight.intensity = 15 * (1 + flick * 0.10);
    cabinLamp.intensity = 15 * (1 + Math.sin(t * 9.1 + 2) * 0.05 + flick * 0.05);
    hearthLight.intensity = 3.5 * (1 + flick * 0.30);
    landmarkLight.intensity = lampSlot >= 0 ? landmarkLights[lampSlot].power * lampMix * (1 + flick * 0.12) : 0;

    shardUniforms.uTint.value.copy(TINT[0]).lerp(TINT[1], smoothstep(0.3, 0.78, c)).lerp(TINT[2], end);
    for (let i = 0; i < shardRecords.length; i++) {
      const s = shardRecords[i];
      if (s.collected) continue;
      tmpQuat.setFromEuler(euler.set(0.08, t * 0.55 + i * 0.7, 0.06));
      tmpMat4.compose(tmpVec.set(s.x, s.baseY + Math.sin(t * 1.5 + i * 0.9) * 0.07, s.z), tmpQuat, tmpScale);
      shardCrystalInst.setMatrixAt(s.landmarkIndex, tmpMat4);
    }
    shardCrystalInst.instanceMatrix.needsUpdate = true;
    shardCrystalInst.visible = beaconInst.visible = !(prog && prog.shardsCollected >= CONFIG.TOTAL_SHARDS);

    const wantOpen = portal.isOpen || (prog && prog.portalOpen) ? 1 : 0;
    if (wantOpen) portal.isOpen = true;
    portalOpenProgress = lerp(portalOpenProgress, wantOpen, 1 - Math.exp(-safeDt * 1.8));
    portalFx.uniforms.uOpen.value = portalOpenProgress;
    portalFx.uniforms.uLit.value = c;
    portalFx.light.color.copy(LIGHT_IDLE).lerp(LIGHT_OPEN, Math.max(portalOpenProgress, purg * 0.7));
    portalFx.light.intensity = 0.9 + c * 5 + portalOpenProgress * (30 + Math.sin(t * 3.8) * 4);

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
    lights: { moon: moonLight, lamp: porchLight },
    /** Lets the flashlight reuse the static shadow proxy and skip distant trees. */
    registerSpotShadow: (light) => wrapShadow(light, true),
    /** Call right after rendering so the proxy never reaches the colour pass. */
    afterRender: () => {
      shadowProxy.visible = false;
    },
  };
}

/** Faceted, slightly broken crystal. */
function crystal(r, h, seed) {
  const rng = mulberry32(seed + 5);
  const g = new THREE.CylinderGeometry(r * 0.72, r, h, 6, 1, true);
  const p = g.attributes.position;
  const top = [];
  for (let i = 0; i < 6; i++) top.push([0.8 + rng() * 0.45, (rng() - 0.5) * h * 0.25]);
  for (let i = 0; i < p.count; i++) {
    const k = i % 7 % 6;
    p.setXYZ(i, p.getX(i) * top[k][0], p.getY(i) + (p.getY(i) > 0 ? top[k][1] : -top[k][1] * 0.6), p.getZ(i) * top[k][0]);
  }
  const a = g.toNonIndexed();
  const verts = Array.from(a.attributes.position.array);
  const ring = (row) => Array.from({ length: 6 }, (_, i) => [p.getX(row * 7 + i), p.getY(row * 7 + i), p.getZ(row * 7 + i)]);
  const up = ring(0);
  const dn = ring(1);
  for (let i = 0; i < 6; i++) {
    verts.push(...up[i], ...up[(i + 1) % 6], r * 0.15, h * 0.92, 0);
    verts.push(...dn[(i + 1) % 6], ...dn[i], -r * 0.1, -h * 0.98, 0);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  out.computeVertexNormals();
  return out;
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
