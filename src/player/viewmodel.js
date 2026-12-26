import * as THREE from 'three';
import { tube, place, sdf } from '../render/geo.js';
import { makeSkeleton, createSculpt, creatureMaterial, noise3, mix, mix3, step01 } from '../entities/sculpt.js';

/**
 * First-person rig: gloved hands sculpted around the flashlight and the machete.
 * Each hand/tool merges into a single mesh, 3 draw calls for the whole rig.
 */

const RIG = makeSkeleton({ root: [0, 0, 0, null] });
const cone = (a, b, r0, r1, k = 0.02) => ({ ...sdf.cone(a, b, r0, r1, 0, k), bone: 'root' });
const ball = (c, r, k = 0.02, rx = 0) => ({ ...sdf.ellipsoid(c, r, 0, k, false, rx), bone: 'root' });

const leather = (x, y, z) => {
  const n = noise3(x * 70, y * 70, z * 70) * 0.5 + noise3(x * 22, y * 22, z * 22) * 0.5;
  const crease = step01(0.10, 0.0, Math.abs(noise3(x * 48 + 4, y * 48, z * 48)));
  const c = mix3([0.074, 0.046, 0.030], [0.036, 0.023, 0.017], step01(-0.3, 0.4, n));
  return [...mix3(c, [0.014, 0.009, 0.007], crease * 0.7), 0, mix(0.50, 0.78, step01(-0.3, 0.3, n)), 0.30];
};
const jacket = (x, y, z) => {
  const n = 1 + noise3(x * 26, y * 26, z * 26) * 0.35;
  return [0.034 * n, 0.041 * n, 0.036 * n, 0, 1, 1];
};

/** Sleeve + cuff from wrist `w` toward elbow `e`. */
function forearm(S, w, e, seed) {
  const dir = new THREE.Vector3(e[0] - w[0], e[1] - w[1], e[2] - w[2]);
  const len = dir.length();
  dir.normalize();
  const pts = [];
  const N = 22;
  for (let i = 0; i <= N; i++) {
    const v = i / N;
    const fold = Math.sin(v * 38 + Math.sin(v * 13 + seed) * 2.2) * 0.0024 * (1 - v * 0.5);
    const r = (i === 0 ? 0.031 : 0.0385) + v * 0.017 + (v < 0.12 ? 0.002 : fold);
    pts.push([w[0] + dir.x * len * v, w[1] + dir.y * len * v, w[2] + dir.z * len * v, r]);
  }
  const g = tube(pts, { sides: 26, cap: true });
  const p = g.attributes.position;
  const n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const d = noise3(p.getX(i) * 30 + seed, p.getY(i) * 30, p.getZ(i) * 30) * 0.0035;
    p.setXYZ(i, p.getX(i) + n.getX(i) * d, p.getY(i) + n.getY(i) * d, p.getZ(i) + n.getZ(i) * d);
  }
  g.computeVertexNormals();
  S.part(g, 'root', jacket);
  // Knitted glove cuff peeking out of the sleeve
  S.part(tube([0, 1, 2, 3, 4].map((i) => [w[0] - dir.x * 0.030 + dir.x * i * 0.010, w[1] - dir.y * 0.030 + dir.y * i * 0.010, w[2] - dir.z * 0.030 + dir.z * i * 0.010, 0.0275 + (i % 2) * 0.0014]), { sides: 22 }), 'root', [0.026, 0.021, 0.019, 0, 0.95, 0.8]);
}

/** Finger curling around an axis. f(angle) -> centre point at that angle. */
function curled(at, a0, a1, r, n = 7) {
  const prims = [];
  for (let i = 0; i < n; i++) {
    const p = at(mix(a0, a1, i / n));
    const q = at(mix(a0, a1, (i + 1) / n));
    const knuckle = i === 2 || i === 4 ? 1.10 : 1;
    prims.push(cone(p, q, r * (1 - i * 0.022) * knuckle, r * (1 - (i + 1) * 0.022), 0.004));
  }
  return prims;
}

function leftArmGeometry() {
  const S = createSculpt(RIG);
  // Tool: axis along Z, lens toward -Z
  const body = (x, y, z) => {
    const w = step01(0.25, 0.6, noise3(x * 60, y * 60, z * 40));
    return [mix(0.030, 0.12, w * 0.7), mix(0.032, 0.115, w * 0.7), mix(0.036, 0.11, w * 0.7), 0, mix(0.42, 0.30, w), 0.12];
  };
  const lathe = [
    [0, 0.118], [0.0175, 0.118], [0.0195, 0.114], [0.0195, 0.088], [0.0215, 0.086], [0.0225, 0.080],
    [0.0225, -0.070], [0.0240, -0.078], [0.0250, -0.092], [0.0330, -0.118], [0.0345, -0.128], [0.0345, -0.150], [0.0365, -0.153], [0.0365, -0.176], [0.0335, -0.178], [0.0325, -0.164], [0, -0.160],
  ].map(([r, z]) => new THREE.Vector2(r, z));
  const tool = new THREE.LatheGeometry(lathe, 34);
  tool.rotateX(Math.PI / 2);
  S.part(tool, 'root', (x, y, z) => (z < -0.155 && Math.hypot(x, y) < 0.0338 ? [1.0, 0.86, 0.62, 3.2, 0.2, 0] : body(x, y, z)));
  for (let i = 0; i < 9; i++) S.part(place(new THREE.TorusGeometry(0.0226, 0.0013, 5, 30), 0, 0, 0.074 - i * 0.0055), 'root', body);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    S.part(place(new THREE.BoxGeometry(0.0055, 0.0030, 0.018), Math.cos(a) * 0.0352, Math.sin(a) * 0.0352, -0.139, 0, 0, a + Math.PI / 2), 'root', body);
  }
  S.part(place(new THREE.CapsuleGeometry(0.0058, 0.008, 4, 10), 0.0, 0.0235, -0.052, Math.PI / 2, 0, 0), 'root', [0.16, 0.022, 0.014, 0.15, 0.5, 0]);
  // Hand: palm on the left, fingers pass underneath, thumb rides on top
  const R = 0.0325;
  const prims = [
    ball([-0.0345, -0.004, 0.012], [0.0150, 0.0290, 0.0440], 0.02),
    ball([-0.0270, 0.0180, 0.030], [0.0160, 0.0170, 0.0260], 0.02),
    cone([-0.0340, -0.006, 0.040], [-0.0440, -0.024, 0.090], 0.0235, 0.0220, 0.03),
    cone([-0.0280, 0.022, 0.030], [-0.0120, 0.0335, -0.004], 0.0125, 0.0112, 0.012),
    cone([-0.0120, 0.0335, -0.004], [0.0010, 0.0330, -0.034], 0.0112, 0.0095, 0.006),
  ];
  [[-0.026, 0.0100], [-0.004, 0.0106], [0.018, 0.0102], [0.039, 0.0090]].forEach(([z, r], i) => {
    prims.push(...curled((a) => [Math.cos(a) * R, Math.sin(a) * R, z - Math.sin((a - Math.PI) * 0.6) * 0.004], Math.PI * 1.02, Math.PI * (2.18 - i * 0.03), r));
  });
  S.flesh(prims, [-0.075, -0.060, -0.055], [0.055, 0.055, 0.100], 0.0036, leather, { soft: 0.02, detail: (x, y, z) => noise3(x * 90, y * 90, z * 90) * 0.0007 });
  forearm(S, [-0.0440, -0.026, 0.094], [-0.115, -0.150, 0.420], 2);
  return S.build();
}

const HILT = new THREE.Matrix4().compose(new THREE.Vector3(-0.004, 0.015, -0.008), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.34, 0.12, 0.08)), new THREE.Vector3(1, 1, 1));

function rightArmGeometry() {
  const S = createSculpt(RIG);
  // Fist around the hilt (axis Y): palm on +X, fingers cross the front to -X
  const R = 0.0280;
  const prims = [
    ball([0.0290, -0.010, 0.0080], [0.0145, 0.0440, 0.0290], 0.02),
    ball([0.0180, 0.010, 0.0270], [0.0170, 0.0270, 0.0160], 0.02),
    cone([0.0270, -0.018, 0.0240], [0.0330, -0.052, 0.0760], 0.0240, 0.0220, 0.03),
    cone([0.0120, 0.024, 0.0300], [-0.0140, 0.0370, 0.0220], 0.0125, 0.0112, 0.012),
    cone([-0.0140, 0.0370, 0.0220], [-0.0290, 0.0400, -0.0040], 0.0112, 0.0094, 0.006),
  ];
  [[0.0190, 0.0104], [-0.0030, 0.0109], [-0.0250, 0.0104], [-0.0460, 0.0092]].forEach(([y, r], i) => {
    prims.push(...curled((a) => [Math.cos(a) * R, y - Math.sin(a * 0.5) * 0.004, -Math.sin(a) * R * 1.08], -0.08, Math.PI * (1.20 - i * 0.02), r));
  });
  S.flesh(prims, [-0.055, -0.085, -0.055], [0.070, 0.065, 0.095], 0.0036, leather, { soft: 0.02, detail: (x, y, z) => noise3(x * 90, y * 90, z * 90) * 0.0007 });
  const elbow = new THREE.Vector3(0.115, -0.200, 0.400).applyMatrix4(HILT.clone().invert());
  forearm(S, [0.0335, -0.055, 0.0800], elbow.toArray(), 5);
  return S.build();
}

const BLADE_L = 0.43;
/** Half-width profile: [spine x, edge x] along the blade, v in 0..1. */
function bladeOutline(v) {
  const spine = 0.0165 + v * 0.0035 - Math.max(0, v - 0.80) ** 1.6 * 0.42;
  const belly = -0.0185 - Math.sin(Math.min(1, v * 1.12) * Math.PI * 0.62) * 0.0135;
  const tip = Math.max(0, (v - 0.86) / 0.14);
  return [spine, mix(belly, spine - 0.0004, tip ** 2.4)];
}

/** Hilt plus a blade running from y = 0.068; `keep` cuts it short with a torn edge. */
function weaponGeometry(keep = 1) {
  const S = createSculpt(RIG);
  const rows = keep < 1 ? 14 : 64;
  const cols = 14;
  for (const face of [1, -1]) {
    const pos = [];
    const idx = [];
    for (let r = 0; r <= rows; r++)
      for (let c = 0; c <= cols; c++) {
        const w = c / cols;
        const tear = keep < 1 ? 1 - (0.32 + 0.32 * Math.abs(noise3(w * 7, 3.1, 1)) + (c % 3) * 0.10) : 1;
        const v = (r / rows) * keep * tear;
        const [sx, ex] = bladeOutline(v);
        const nick = w > 0.98 ? Math.max(0, noise3(v * 70, 1, 7)) * 0.0016 : 0;
        const x = mix(sx, ex, w) + nick;
        const thick = 0.0021 * (w < 0.68 ? 1 : 1 - (w - 0.68) / 0.32) * (1 - v * 0.35);
        const fuller = w > 0.12 && w < 0.34 && v < 0.62 ? 0.0007 : 0;
        pos.push(x, 0.068 + v * BLADE_L, face * (thick - fuller));
        if (r < rows && c < cols) {
          const q = r * (cols + 1) + c;
          if (face > 0) idx.push(q, q + cols + 1, q + 1, q + 1, q + cols + 1, q + cols + 2);
          else idx.push(q, q + 1, q + cols + 1, q + 1, q + cols + 2, q + cols + 1);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    S.part(g, 'root', (x, y, z) => {
      const v = (y - 0.068) / BLADE_L;
      const [sx, ex] = bladeOutline(v);
      const w = (x - sx) / (ex - sx || 1);
      const n = noise3(x * 46, y * 26, face * 3) * 0.6 + noise3(x * 130, y * 90, face * 5) * 0.4;
      const ground = step01(0.66, 0.74, w);
      const rust = step01(-0.10, 0.42, n + (1 - ground) * 0.24 - ground * 0.42);
      const blood = step01(0.25, 0.42, noise3(x * 30 + 9, y * 13, 2)) * step01(0.45, 0.85, v) * 0.85;
      let c = mix3([0.105, 0.112, 0.120], [0.27, 0.28, 0.29], ground);
      c = mix3(c, [0.115, 0.044, 0.018], rust * 0.92);
      c = mix3(c, [0.060, 0.006, 0.005], blood);
      return [...c, 0, mix(mix(0.34, 0.22, ground), 0.85, rust * (1 - blood)), 0.45];
    });
  }
  // Riveted hardwood grip with leather lacing
  const wood = (x, y, z) => {
    const n = noise3(x * 120, y * 14, z * 120);
    const c = mix3([0.105, 0.052, 0.026], [0.048, 0.025, 0.014], step01(-0.4, 0.4, n));
    return [...c, 0, 0.62, 0.25];
  };
  const grip = tube([[0.000, 0.068, 0, 0.0150], [0.0005, 0.040, 0, 0.0158], [0.000, 0.005, 0, 0.0170], [-0.0010, -0.035, 0, 0.0160], [-0.0020, -0.066, 0, 0.0172], [-0.0060, -0.090, 0, 0.0205], [-0.0080, -0.101, 0, 0.0150]], { sides: 18, cap: true, smooth: 3 });
  grip.scale(1, 1, 0.78);
  S.part(grip, 'root', wood);
  for (const y of [0.044, -0.012, -0.070]) S.part(place(new THREE.CylinderGeometry(0.0042, 0.0042, 0.0290, 10), 0, y, 0, Math.PI / 2, 0, 0), 'root', [0.26, 0.19, 0.10, 0, 0.35, 0]);
  for (let i = 0; i < 6; i++) S.part(place(new THREE.TorusGeometry(0.0170, 0.0024, 6, 20).scale(1, 0.80, 1), 0, 0.036 - i * 0.0046, 0, Math.PI / 2 + 0.12, 0, 0), 'root', [0.050, 0.032, 0.021, 0, 0.8, 0.4]);
  S.part(place(new THREE.BoxGeometry(0.050, 0.0075, 0.0200), -0.001, 0.0690, 0), 'root', [0.120, 0.070, 0.045, 0, 0.55, 0.6]);
  return S.build();
}

function slashGeometry() {
  // Crescent whose colour fades to black at both ends and inner rim (additive)
  const g = new THREE.RingGeometry(0.13, 0.36, 40, 6, -0.95, 1.85);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const r = (Math.hypot(p.getX(i), p.getY(i)) - 0.13) / 0.23;
    const a = (Math.atan2(p.getY(i), p.getX(i)) + 0.95) / 1.85;
    const k = Math.pow(r, 2.2) * step01(1.0, 0.86, r) * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, a))), 1.4);
    col.fill(k, i * 3, i * 3 + 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

/** Soft shockwave: bright leading edge trailing off to nothing (additive). */
function pulseGeometry() {
  const g = new THREE.RingGeometry(0.03, 0.095, 56, 8);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const r = (Math.hypot(p.getX(i), p.getY(i)) - 0.03) / 0.065;
    col.fill(Math.pow(r, 5) * step01(1.0, 0.86, r) * 1.6, i * 3, i * 3 + 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

export function createViewmodel(camera) {
  const root = new THREE.Group();
  root.name = 'ViewmodelRoot';
  camera.add(root);

  const armMat = creatureMaterial('cloth', { triplanar: 7 });
  const weaponMat = creatureMaterial('rust', { triplanar: 5, metalness: 0.45, wear: true });
  const beam = armMat.userData.u.uGlow;
  const blade = weaponMat.userData.u;
  const lit = [armMat.userData.u, blade];
  const rig = (geometry, material, parent) => {
    const m = new THREE.Mesh(geometry, material);
    m.receiveShadow = true;
    m.frustumCulled = false;
    parent.add(m);
    return m;
  };

  // LEFT HAND — LANTERNA TÁTICA
  const leftHandRoot = new THREE.Group();
  root.add(leftHandRoot);
  const flashPivot = new THREE.Group();
  leftHandRoot.add(flashPivot);
  rig(leftArmGeometry(), armMat, flashPivot);

  // Real Three.js SpotLight mounted forward on camera (no shadow map for 60 FPS)
  const flashlightSpot = new THREE.SpotLight(0xffe9cf, 0, 46, 0.74, 1.0, 0.85);
  flashlightSpot.position.set(-0.14, -0.09, -0.3);
  // Always "visible" with zero intensity when off: toggling light visibility would
  // recompile every material in the scene.
  flashlightSpot.castShadow = true;
  flashlightSpot.shadow.mapSize.set(1024, 1024);
  flashlightSpot.shadow.camera.near = 0.35;
  flashlightSpot.shadow.camera.far = 46;
  flashlightSpot.shadow.bias = -0.0012;
  flashlightSpot.shadow.normalBias = 0.03;
  flashlightSpot.shadow.autoUpdate = false;
  camera.add(flashlightSpot);

  const flashlightTarget = new THREE.Object3D();
  flashlightTarget.position.set(0, -0.03, -15);
  camera.add(flashlightTarget);
  flashlightSpot.target = flashlightTarget;

  // Expanding ring fired from the left hand during [Q]
  const pulseHaloMat = new THREE.MeshBasicMaterial({ color: 0xd99b43, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const pulseHalo = new THREE.Mesh(pulseGeometry(), pulseHaloMat);
  pulseHalo.position.set(0, 0.01, -0.2);
  pulseHalo.visible = false;
  flashPivot.add(pulseHalo);

  // RIGHT HAND — FACÃO ENFERRUJADO
  const rightHandRoot = new THREE.Group();
  root.add(rightHandRoot);
  const rightPivot = new THREE.Group();
  rightHandRoot.add(rightPivot);
  const grip = new THREE.Group();
  HILT.decompose(grip.position, grip.quaternion, grip.scale);
  rightPivot.add(grip);
  rig(rightArmGeometry(), armMat, grip);
  const bladeMesh = rig(weaponGeometry(1), weaponMat, grip);
  const stumpMesh = rig(weaponGeometry(0.30), weaponMat, grip);
  stumpMesh.visible = false;

  const slashMat = new THREE.MeshBasicMaterial({ color: 0xdbe6f2, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const slashArc = new THREE.Mesh(slashGeometry(), slashMat);
  slashArc.position.set(0.02, -0.02, -0.42);
  slashArc.rotation.set(0.18, 0.05, 0.72);
  slashArc.visible = false;
  root.add(slashArc);

  // =========================================================================
  // ANIMATION STATE
  // =========================================================================
  let swayX = 0;
  let swayY = 0;
  let bobPhase = 0;
  let bobAmount = 0;
  let crouchBlend = 0;
  let sprintBlend = 0;

  let currentBeam = 0;
  let flashRaise = 0;
  let weaponRaise = 0;
  let pulseFlash = 0;

  let swingActive = false;
  let swingTimer = 0;
  let swingDuration = 0.42;
  let swingWithWeapon = true;

  let lastFlashOwned = false;
  let lastWeaponOwned = false;

  const restLeftPos = new THREE.Vector3(-0.27, -0.22, -0.36);
  const restRightPos = new THREE.Vector3(0.29, -0.24, -0.37);

  function triggerSwing(hasWeapon) {
    swingActive = true;
    swingTimer = 0;
    swingWithWeapon = Boolean(hasWeapon);
    swingDuration = swingWithWeapon ? 0.42 : 0.3;
    slashMat.color.setHex(swingWithWeapon ? 0xffe4be : 0xb8c8d8);
  }

  function triggerPulse() {
    pulseFlash = 1.0;
  }

  function update(dt, elapsed, state, inputInfo) {
    const safeDt = Math.min(Math.max(dt || 0.016, 0.001), 0.1);
    const inGameplay = state.screen !== 'title';
    root.visible = inGameplay;

    if (!inGameplay) {
      flashlightSpot.intensity = 0;
      flashlightSpot.shadow.autoUpdate = false;
      pulseHalo.visible = false;
      slashArc.visible = false;
      return;
    }

    const inv = state.inventory;
    const player = state.player;
    const moveSpeed = inputInfo ? inputInfo.moveSpeed : 0;
    const yawDelta = inputInfo ? inputInfo.yawDelta : 0;
    const pitchDelta = inputInfo ? inputInfo.pitchDelta : 0;

    if (inv.hasFlashlight && !lastFlashOwned) flashRaise = 0;
    if (inv.hasWeapon && !lastWeaponOwned) weaponRaise = 0;
    lastFlashOwned = Boolean(inv.hasFlashlight);
    lastWeaponOwned = Boolean(inv.hasWeapon);

    flashRaise += ((inv.hasFlashlight ? 1 : 0) - flashRaise) * Math.min(1, safeDt * 9);
    weaponRaise += ((inv.hasWeapon ? 1 : 0) - weaponRaise) * Math.min(1, safeDt * 9);

    const targetSwayX = THREE.MathUtils.clamp(yawDelta * 0.42, -0.055, 0.055);
    const targetSwayY = THREE.MathUtils.clamp(pitchDelta * 0.36, -0.045, 0.045);
    swayX += (targetSwayX - swayX) * Math.min(1, safeDt * 12);
    swayY += (targetSwayY - swayY) * Math.min(1, safeDt * 12);

    crouchBlend += ((player.isCrouching ? 1 : 0) - crouchBlend) * Math.min(1, safeDt * 10);
    sprintBlend += ((player.isSprinting && moveSpeed > 1.0 ? 1 : 0) - sprintBlend) * Math.min(1, safeDt * 9);

    const normSpeed = THREE.MathUtils.clamp(moveSpeed / 5.5, 0, 1.5);
    const targetBob = player.isGrounded ? normSpeed : normSpeed * 0.15;
    bobAmount += (targetBob - bobAmount) * Math.min(1, safeDt * 10);
    const bobRate = player.isSprinting ? 12.2 : player.isCrouching ? 5.6 : 8.1;
    bobPhase += safeDt * bobRate * (0.35 + normSpeed * 0.85);

    const idleBreathX = Math.sin(elapsed * 1.15) * 0.0022;
    const idleBreathY = Math.cos(elapsed * 1.65) * 0.0032;
    const bobX = Math.sin(bobPhase) * 0.011 * bobAmount;
    const bobY = Math.abs(Math.cos(bobPhase)) * 0.012 * bobAmount;

    // --- Flashlight toggle & horror flicker ---
    const wantLight = Boolean(inv.hasFlashlight && inv.flashlightOn && inv.battery > 0);
    const toggleLerp = wantLight ? 18 : 14;
    currentBeam += ((wantLight ? 1 : 0) - currentBeam) * Math.min(1, safeDt * toggleLerp);

    let flicker = 1.0;
    if (wantLight) {
      if (inv.battery < 20) {
        const lowRatio = 1 - inv.battery / 20;
        const sputter =
          Math.sin(elapsed * 37.3) * Math.sin(elapsed * 17.1) +
          Math.sin(elapsed * 63.7) * 0.45;
        if (sputter > 0.72 - lowRatio * 0.42) {
          flicker *= 0.25 + 0.35 * (1 - lowRatio);
        } else {
          flicker *= 0.86 + 0.14 * Math.sin(elapsed * 29.0);
        }
      }
      if (player.staticIntensity > 0.35) {
        const em = (player.staticIntensity - 0.35) / 0.65;
        const wave = Math.sin(elapsed * 51.7) * Math.cos(elapsed * 23.9);
        if (wave > 0.55 - em * 0.38) {
          flicker *= Math.max(0.1, 0.55 - em * 0.45);
        }
      }
    }

    const beamFactor = Math.max(0, currentBeam * flicker);
    const activeSpot = beamFactor > 0.006;

    flashlightSpot.shadow.autoUpdate = activeSpot;
    flashlightSpot.intensity = activeSpot ? beamFactor * 33 * (state?.mood?.iris ?? 1) : 0;
    beam.value = beamFactor;
    // Light bouncing back from the beam keeps the hands readable in pitch dark
    for (const u of lit) u.uFill.value.setRGB(0.045 + 0.30 * beamFactor, 0.040 + 0.24 * beamFactor, 0.040 + 0.17 * beamFactor);

    if (pulseFlash > 0) {
      pulseFlash = Math.max(0, pulseFlash - safeDt * 1.9);
      pulseHalo.visible = pulseFlash > 0.01;
      pulseHaloMat.opacity = pulseFlash * 0.12;
      const haloScale = 1 + (1 - pulseFlash) * 2.4;
      pulseHalo.scale.set(haloScale, haloScale, 1);
    } else {
      pulseHalo.visible = false;
      pulseHaloMat.opacity = 0;
    }

    leftHandRoot.visible = inv.hasFlashlight || flashRaise > 0.02;
    leftHandRoot.position.set(
      restLeftPos.x + swayX * 0.85 - bobX * 0.85 + idleBreathX + crouchBlend * 0.03,
      restLeftPos.y + swayY * 0.8 - bobY * 0.9 + idleBreathY - crouchBlend * 0.035 - (1 - flashRaise) * 0.28 + pulseFlash * 0.04,
      restLeftPos.z + sprintBlend * 0.03 - pulseFlash * 0.035
    );
    flashPivot.rotation.set(
      0.04 - sprintBlend * 0.28 + Math.sin(bobPhase) * 0.02 * bobAmount + pulseFlash * 0.12,
      -0.06 + sprintBlend * 0.22 - swayX * 1.4,
      0.03 + sprintBlend * 0.16
    );

    // --- Machete durability: notches, cracks and a dying red pulse on the last hit ---
    const armed = inv.hasWeapon || weaponRaise > 0.02;
    const dur = inv.weaponDurability;
    bladeMesh.visible = armed && dur > 0;
    stumpMesh.visible = Boolean(inv.hasWeapon && dur <= 0);
    blade.uWear.value = Math.max(0, Math.min(4, (inv.maxDurability || 5) - dur));
    blade.uWind2.value = dur === 1 ? 0.10 + 0.10 * Math.sin(elapsed * 9.5) : 0;
    grip.rotation.z = 0.08 + (dur === 1 ? Math.sin(elapsed * 26.0) * 0.010 : 0);

    // --- Swing / Shove animation ---
    let swingPosX = 0;
    let swingPosY = 0;
    let swingPosZ = 0;
    let swingRotX = 0;
    let swingRotY = 0;
    let swingRotZ = 0;
    let arcOpacity = 0;

    if (swingActive) {
      swingTimer += safeDt;
      const t = Math.min(1, swingTimer / swingDuration);
      if (swingWithWeapon) {
        if (t < 0.2) {
          const p = t / 0.2;
          const e = p * p;
          swingPosX = 0.08 * e;
          swingPosY = 0.16 * e;
          swingPosZ = 0.06 * e;
          swingRotX = -0.35 * e;
          swingRotY = -0.45 * e;
          swingRotZ = -0.68 * e;
        } else if (t < 0.48) {
          const p = (t - 0.2) / 0.28;
          const e = 1 - Math.pow(1 - p, 3);
          swingPosX = THREE.MathUtils.lerp(0.08, -0.36, e);
          swingPosY = THREE.MathUtils.lerp(0.16, -0.1, e);
          swingPosZ = THREE.MathUtils.lerp(0.06, -0.16, Math.sin(p * Math.PI));
          swingRotX = THREE.MathUtils.lerp(-0.35, 0.98, e);
          swingRotY = THREE.MathUtils.lerp(-0.45, 0.65, e);
          swingRotZ = THREE.MathUtils.lerp(-0.68, 1.38, e);
          arcOpacity = Math.sin(p * Math.PI) * 0.44;
          slashArc.rotation.z = 0.9 - p * 1.45;
          slashArc.scale.set(1.0 + p * 0.15, 0.72, 1);
        } else {
          const p = (t - 0.48) / 0.52;
          const e = 1 - Math.pow(1 - p, 2);
          swingPosX = THREE.MathUtils.lerp(-0.36, 0, e);
          swingPosY = THREE.MathUtils.lerp(-0.1, 0, e);
          swingRotX = THREE.MathUtils.lerp(0.98, 0, e);
          swingRotY = THREE.MathUtils.lerp(0.65, 0, e);
          swingRotZ = THREE.MathUtils.lerp(1.38, 0, e);
        }
      } else {
        const p = t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65;
        const e = Math.sin(p * Math.PI * 0.5);
        swingPosX = -0.11 * e;
        swingPosY = 0.08 * e;
        swingPosZ = -0.19 * e;
        swingRotX = 0.48 * e;
        swingRotY = 0.25 * e;
        swingRotZ = 0.2 * e;
        if (t > 0.15 && t < 0.55) {
          arcOpacity = Math.sin(((t - 0.15) / 0.4) * Math.PI) * 0.16;
          slashArc.rotation.z = 0.25;
          slashArc.scale.set(0.55, 0.42, 1);
        }
      }

      if (t >= 1) swingActive = false;
    }

    slashMat.opacity = arcOpacity;
    slashArc.visible = arcOpacity > 0.005;

    const handRaise = inv.hasWeapon ? weaponRaise : swingActive ? 1 : 0.25;
    rightHandRoot.visible = inv.hasWeapon || swingActive || weaponRaise > 0.02;
    rightHandRoot.position.set(
      restRightPos.x + swayX + bobX + idleBreathX - crouchBlend * 0.025 + swingPosX,
      restRightPos.y + swayY - bobY + idleBreathY - crouchBlend * 0.04 - (1 - handRaise) * 0.24 + swingPosY,
      restRightPos.z + sprintBlend * 0.055 + swingPosZ
    );
    rightPivot.rotation.set(
      0.08 - sprintBlend * 0.38 - Math.cos(bobPhase) * 0.022 * bobAmount + swingRotX,
      0.14 - sprintBlend * 0.22 - swayX * 1.6 + swingRotY,
      -0.16 - sprintBlend * 0.28 + swingRotZ
    );
  }

  function reset() {
    swingActive = false;
    swingTimer = 0;
    currentBeam = 0;
    pulseFlash = 0;
    swayX = 0;
    swayY = 0;
    bobPhase = 0;
    bobAmount = 0;
    crouchBlend = 0;
    sprintBlend = 0;
    lastFlashOwned = false;
    lastWeaponOwned = false;
    flashRaise = 0;
    weaponRaise = 0;
    flashlightSpot.intensity = 0;
    slashArc.visible = false;
    slashMat.opacity = 0;
    pulseHalo.visible = false;
    pulseHaloMat.opacity = 0;
    blade.uWear.value = 0;
    blade.uWind2.value = 0;
  }

  function dispose() {
    camera.remove(root);
    camera.remove(flashlightSpot);
    camera.remove(flashlightTarget);
    root.traverse((m) => m.geometry?.dispose());
    for (const m of [armMat, weaponMat, pulseHaloMat, slashMat]) m.dispose();
  }

  return {
    root,
    flashlightSpot,
    flashlightTarget,
    setShadows(on) {
      flashlightSpot.castShadow = on;
    },
    update,
    triggerSwing,
    triggerPulse,
    reset,
    dispose,
  };
}
