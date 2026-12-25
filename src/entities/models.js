import * as THREE from 'three';
import { getCreatureTextures } from './textures.js';

// Reusable scratch objects for zero-allocation procedural animation (especially Slender tentacles)
const _tmpObj = new THREE.Object3D();
const _tmpPos = new THREE.Vector3();
const _tmpNext = new THREE.Vector3();
const _tmpDir = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _revealColor = new THREE.Color(0xff2424);
const _windupColor = new THREE.Color(0xff7b29);
const _hitColor = new THREE.Color(0xfff1dc);
const _scratchColor = new THREE.Color();

/**
 * Merges an array of BufferGeometries into a single non-indexed BufferGeometry
 * containing position, normal, and uv attributes. Disposes input geometries.
 */
function mergeGeometriesList(geos) {
  const normalized = [];
  let totalVerts = 0;

  for (let i = 0; i < geos.length; i++) {
    const src = geos[i];
    const g = src.index ? src.toNonIndexed() : src.clone();
    if (!g.getAttribute('normal')) {
      g.computeVertexNormals();
    }
    const posAttr = g.getAttribute('position');
    if (!g.getAttribute('uv')) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(posAttr.count * 2), 2));
    }
    totalVerts += posAttr.count;
    normalized.push(g);
    src.dispose();
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);

  let vOffset = 0;
  for (let i = 0; i < normalized.length; i++) {
    const g = normalized[i];
    const pos = g.getAttribute('position');
    const norm = g.getAttribute('normal');
    const uv = g.getAttribute('uv');
    const count = pos.count;

    positions.set(pos.array, vOffset * 3);
    normals.set(norm.array, vOffset * 3);
    uvs.set(uv.array, vOffset * 2);
    vOffset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.computeBoundingSphere();
  merged.computeBoundingBox();
  return merged;
}

/**
 * Builds a single rigidly-weighted THREE.SkinnedMesh combining all same-material limbs/torso
 * of an articulated rig into 1 draw call while preserving full bone-driven animation.
 * Assumes bones[0] is the hierarchy root and all bones are at rest pose (rotation=0, scale=1).
 */
function createSkinnedBody(parts, bones, material, boundCenter, boundRadius) {
  bones[0].updateMatrixWorld(true);

  const normalized = [];
  let totalVerts = 0;

  for (let i = 0; i < parts.length; i++) {
    const { geo: src, boneIndex } = parts[i];
    const g = src.index ? src.toNonIndexed() : src.clone();
    g.applyMatrix4(bones[boneIndex].matrixWorld);
    if (!g.getAttribute('normal')) {
      g.computeVertexNormals();
    }
    const count = g.getAttribute('position').count;
    if (!g.getAttribute('uv')) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    }
    normalized.push({ g, boneIndex, count });
    totalVerts += count;
    src.dispose();
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const skinIndices = new Uint16Array(totalVerts * 4);
  const skinWeights = new Float32Array(totalVerts * 4);

  let vOffset = 0;
  for (let i = 0; i < normalized.length; i++) {
    const { g, boneIndex, count } = normalized[i];
    positions.set(g.getAttribute('position').array, vOffset * 3);
    normals.set(g.getAttribute('normal').array, vOffset * 3);
    uvs.set(g.getAttribute('uv').array, vOffset * 2);
    for (let v = 0; v < count; v++) {
      const k = (vOffset + v) * 4;
      skinIndices[k] = boneIndex;
      skinWeights[k] = 1.0;
    }
    vOffset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  merged.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  merged.boundingSphere = new THREE.Sphere(boundCenter.clone(), boundRadius);
  merged.boundingBox = new THREE.Box3(
    new THREE.Vector3(boundCenter.x - boundRadius, boundCenter.y - boundRadius, boundCenter.z - boundRadius),
    new THREE.Vector3(boundCenter.x + boundRadius, boundCenter.y + boundRadius, boundCenter.z + boundRadius)
  );

  const skinned = new THREE.SkinnedMesh(merged, material);
  skinned.add(bones[0]);
  skinned.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  skinned.bind(skeleton);
  skinned.frustumCulled = true;
  return skinned;
}

function makeBone(x = 0, y = 0, z = 0, parent = null) {
  const b = new THREE.Bone();
  b.position.set(x, y, z);
  if (parent) parent.add(b);
  return b;
}

/**
 * Helper to apply position/rotation/scale directly to a freshly created BufferGeometry.
 */
function xform(geo, px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const mat = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
  mat.compose(new THREE.Vector3(px, py, pz), q, new THREE.Vector3(sx, sy, sz));
  geo.applyMatrix4(mat);
  return geo;
}

/**
 * Helper to create a tapered cylinder/bone segment exactly connecting point A to point B.
 * Guarantees seamless joints with zero floating limbs or claws.
 */
function segmentBetween(a, b, rTop, rBot, segs = 6) {
  const va = new THREE.Vector3(a[0], a[1], a[2]);
  const vb = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = vb.clone().sub(va);
  const len = Math.max(0.01, dir.length());
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, segs);
  const mid = va.clone().addScaledVector(dir, 0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(_upVec, dir.normalize());
  const mat = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1));
  geo.applyMatrix4(mat);
  return geo;
}

/**
 * Creates a soft translucent additive cone texture for Siren Titan searchlights.
 */
let _sirenConeTex = null;
function getSirenConeTexture() {
  if (_sirenConeTex) return _sirenConeTex;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0.0, 'rgba(255, 224, 178, 0.85)');
  g.addColorStop(0.28, 'rgba(255, 180, 120, 0.36)');
  g.addColorStop(0.75, 'rgba(220, 110, 80, 0.08)');
  g.addColorStop(1.0, 'rgba(180, 60, 40, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 128);
  _sirenConeTex = new THREE.CanvasTexture(c);
  _sirenConeTex.needsUpdate = true;
  return _sirenConeTex;
}

const HALO_VERT = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vHeight;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vHeight = clamp(position.y * 0.5 + 0.5, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HALO_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vHeight;
  void main() {
    float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
    float rim = pow(clamp(1.0 - ndv, 0.0, 1.0), 2.35);
    float vFade = smoothstep(0.02, 0.28, vHeight) * smoothstep(0.98, 0.58, vHeight);
    float alpha = rim * vFade * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

/**
 * Builds a soft Fresnel vertical-fade aura rim displayed only when pulsed by [Q] Pulso Astral
 * or winding up an attack. Transparent at center so creatures never look like solid lampshades.
 */
function createRevealHalo(radius, height, centerY) {
  const geo = new THREE.SphereGeometry(1, 14, 10);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xff2424) },
      uOpacity: { value: 0 },
    },
    vertexShader: HALO_VERT,
    fragmentShader: HALO_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    side: THREE.FrontSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = centerY;
  mesh.scale.set(radius * 1.18, height * 0.58, radius * 1.18);
  mesh.visible = false;
  mesh.renderOrder = 3;
  return mesh;
}

/**
 * Creates a material tracker so reveal/hit/windup emissive shifts never allocate objects.
 */
function createEmissiveController(materials, haloMesh) {
  const entries = materials.map((mat) => ({
    mat,
    baseColor: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
    baseIntensity: typeof mat.emissiveIntensity === 'number' ? mat.emissiveIntensity : 0,
  }));

  let revealVal = 0;
  let hitVal = 0;
  let windupVal = 0;

  function apply() {
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      if (!e.mat.emissive) continue;
      _scratchColor.copy(e.baseColor);
      let intensity = e.baseIntensity;

      if (revealVal > 0.01) {
        _scratchColor.lerp(_revealColor, Math.min(1, revealVal * 0.45));
        intensity = Math.max(intensity, e.baseIntensity + revealVal * 0.42);
      }
      if (windupVal > 0.01) {
        _scratchColor.lerp(_windupColor, Math.min(1, windupVal * 0.65));
        intensity = Math.max(intensity, e.baseIntensity + windupVal * 0.55);
      }
      if (hitVal > 0.01) {
        _scratchColor.lerp(_hitColor, Math.min(1, hitVal * 0.55));
        intensity = Math.max(intensity, e.baseIntensity + hitVal * 0.72);
      }

      e.mat.emissive.copy(_scratchColor);
      e.mat.emissiveIntensity = intensity;
    }

    if (haloMesh) {
      if (revealVal > 0.01 || windupVal > 0.25) {
        haloMesh.visible = true;
        haloMesh.material.uniforms.uOpacity.value = Math.min(0.62, revealVal * 0.52 + windupVal * 0.24);
        haloMesh.material.uniforms.uColor.value.copy(revealVal >= windupVal ? _revealColor : _windupColor);
      } else {
        haloMesh.visible = false;
        haloMesh.material.uniforms.uOpacity.value = 0;
      }
    }
  }

  return {
    setReveal(v) {
      const clamped = Math.max(0, Math.min(1, v));
      if (Math.abs(clamped - revealVal) > 0.01) {
        revealVal = clamped;
        apply();
      }
    },
    setHitFlash(v) {
      const clamped = Math.max(0, Math.min(1, v));
      if (Math.abs(clamped - hitVal) > 0.01) {
        hitVal = clamped;
        apply();
      }
    },
    setWindup(v) {
      const clamped = Math.max(0, Math.min(1, v));
      if (Math.abs(clamped - windupVal) > 0.01) {
        windupVal = clamped;
        apply();
      }
    },
  };
}

/**
 * 1. SLENDER (O Homem Esguio) — 3.4m tall thin black-suited humanoid, featureless pale head,
 * long dangling arms, and 6 articulated dark tentacles.
 * Draw calls: 4 (1 SkinnedMesh suit body + 1 shirt/collar + 1 head + 1 tentacles InstancedMesh).
 */
function buildSlenderModel(tex) {
  const root = new THREE.Group();

  const suitMat = new THREE.MeshStandardMaterial({
    map: tex.suit,
    color: 0xffffff,
    roughness: 0.78,
    metalness: 0.08,
    emissive: 0x050608,
    emissiveIntensity: 0.15,
  });

  const shirtMat = new THREE.MeshStandardMaterial({
    color: 0xd8d8d2,
    roughness: 0.85,
    metalness: 0.0,
    emissive: 0x161614,
    emissiveIntensity: 0.15,
  });

  const faceMat = new THREE.MeshStandardMaterial({
    map: tex.slenderFace,
    color: 0xf4f2ea,
    roughness: 0.55,
    metalness: 0.02,
    emissive: 0x262624,
    emissiveIntensity: 0.35,
  });

  const tentacleMat = new THREE.MeshStandardMaterial({
    map: tex.tentacle,
    color: 0x181a20,
    roughness: 0.42,
    metalness: 0.18,
    emissive: 0x040507,
    emissiveIntensity: 0.1,
  });

  // Bone hierarchy (full articulation inside 1 SkinnedMesh draw call)
  const rootBone = makeBone(0, 0, 0);
  const torsoBone = makeBone(0, 0, 0, rootBone);
  const leftArmBone = makeBone(-0.37, 2.66, 0, torsoBone);
  const rightArmBone = makeBone(0.37, 2.66, 0, torsoBone);
  const leftLegBone = makeBone(-0.135, 1.72, 0, rootBone);
  const rightLegBone = makeBone(0.135, 1.72, 0, rootBone);
  const bones = [rootBone, torsoBone, leftArmBone, rightArmBone, leftLegBone, rightLegBone];

  const torsoGeo = mergeGeometriesList([
    xform(new THREE.BoxGeometry(0.46, 0.92, 0.24), 0, 2.24, 0),
    xform(new THREE.BoxGeometry(0.72, 0.22, 0.28), 0, 2.66, 0),
    xform(new THREE.BoxGeometry(0.42, 0.26, 0.22), 0, 1.78, 0),
    xform(new THREE.BoxGeometry(0.24, 0.44, 0.08), -0.14, 1.56, -0.09, 0.08, 0, -0.04),
    xform(new THREE.BoxGeometry(0.24, 0.44, 0.08), 0.14, 1.56, -0.09, 0.08, 0, 0.04),
    xform(new THREE.BoxGeometry(0.08, 0.46, 0.06), -0.1, 2.48, 0.125, 0, 0, -0.2),
    xform(new THREE.BoxGeometry(0.08, 0.46, 0.06), 0.1, 2.48, 0.125, 0, 0, 0.2),
  ]);

  function makeArmGeo(side) {
    return mergeGeometriesList([
      xform(new THREE.CylinderGeometry(0.062, 0.048, 0.82, 7), side * 0.02, -0.4, 0.01, -0.06, 0, side * 0.04),
      xform(new THREE.CylinderGeometry(0.046, 0.036, 0.84, 7), side * 0.04, -1.18, 0.07, 0.12, 0, side * 0.02),
      xform(new THREE.BoxGeometry(0.06, 0.18, 0.09), side * 0.05, -1.64, 0.11, 0.16, 0, 0),
      xform(new THREE.CylinderGeometry(0.01, 0.004, 0.24, 5), side * 0.05, -1.82, 0.16, 0.35, 0, -side * 0.1),
      xform(new THREE.CylinderGeometry(0.01, 0.004, 0.28, 5), side * 0.05, -1.84, 0.12, 0.16, 0, 0),
      xform(new THREE.CylinderGeometry(0.01, 0.004, 0.26, 5), side * 0.05, -1.83, 0.08, -0.02, 0, side * 0.08),
      xform(new THREE.CylinderGeometry(0.009, 0.004, 0.21, 5), side * 0.05, -1.8, 0.05, -0.18, 0, side * 0.14),
    ]);
  }

  function makeLegGeo() {
    return mergeGeometriesList([
      xform(new THREE.CylinderGeometry(0.08, 0.062, 0.88, 7), 0, -0.44, 0),
      xform(new THREE.CylinderGeometry(0.06, 0.048, 0.82, 7), 0, -1.27, -0.01),
      xform(new THREE.BoxGeometry(0.11, 0.09, 0.3), 0, -1.675, 0.08),
    ]);
  }

  const suitBody = createSkinnedBody(
    [
      { geo: torsoGeo, boneIndex: 1 },
      { geo: makeArmGeo(-1), boneIndex: 2 },
      { geo: makeArmGeo(1), boneIndex: 3 },
      { geo: makeLegGeo(), boneIndex: 4 },
      { geo: makeLegGeo(), boneIndex: 5 },
    ],
    bones,
    suitMat,
    new THREE.Vector3(0, 1.65, 0),
    2.6
  );
  root.add(suitBody);

  // Shirt front triangle & collar attached to torsoBone
  const shirtGeo = mergeGeometriesList([
    xform(new THREE.ConeGeometry(0.11, 0.42, 3), 0, 2.48, 0.122, Math.PI, 0, 0, 1, 1, 0.25),
    xform(new THREE.CylinderGeometry(0.085, 0.1, 0.08, 8), 0, 2.75, 0.02),
  ]);
  const shirt = new THREE.Mesh(shirtGeo, shirtMat);
  torsoBone.add(shirt);

  // Featureless pale head pivot attached to torsoBone
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 2.78, 0.01);
  const headGeo = mergeGeometriesList([
    xform(new THREE.CylinderGeometry(0.06, 0.075, 0.22, 8), 0, 0.1, 0),
    xform(new THREE.SphereGeometry(0.18, 12, 12), 0, 0.34, 0.02, 0.05, 0, 0, 0.88, 1.38, 0.96),
  ]);
  const head = new THREE.Mesh(headGeo, faceMat);
  headPivot.add(head);
  torsoBone.add(headPivot);

  // 6 articulated tentacles x 6 segments = 36 segments in ONE InstancedMesh (1 draw call!)
  const TENTACLE_COUNT = 6;
  const SEGMENTS = 6;
  const segGeo = new THREE.CylinderGeometry(0.032, 0.058, 1.0, 6);
  const tentaclesMesh = new THREE.InstancedMesh(segGeo, tentacleMat, TENTACLE_COUNT * SEGMENTS);
  tentaclesMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  tentaclesMesh.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2.35, -0.35), 4.6);
  tentaclesMesh.frustumCulled = true;
  root.add(tentaclesMesh);

  const tentacleDefs = [
    { ax: -0.14, ay: 2.58, az: -0.14, yaw: -0.52, pitch: 0.72, len: 0.56, phase: 0.0 },
    { ax: 0.14, ay: 2.58, az: -0.14, yaw: 0.52, pitch: 0.72, len: 0.56, phase: 1.1 },
    { ax: -0.22, ay: 2.38, az: -0.14, yaw: -0.95, pitch: 0.25, len: 0.62, phase: 2.2 },
    { ax: 0.22, ay: 2.38, az: -0.14, yaw: 0.95, pitch: 0.25, len: 0.62, phase: 3.3 },
    { ax: -0.16, ay: 2.18, az: -0.14, yaw: -1.18, pitch: -0.24, len: 0.52, phase: 4.4 },
    { ax: 0.16, ay: 2.18, az: -0.14, yaw: 1.18, pitch: -0.24, len: 0.52, phase: 5.5 },
  ];

  function updateTentacles(elapsed, stateName) {
    const aggressive = stateName === 'CHASE' || stateName === 'WINDUP' || stateName === 'ATTACK';
    const staggered = stateName === 'STAGGERED' || stateName === 'FLEEING';
    const speed = aggressive ? 3.8 : staggered ? 6.2 : 1.7;
    const amp = aggressive ? 0.52 : staggered ? 0.34 : 0.28;
    const fwdReach = aggressive ? 0.48 : staggered ? -0.42 : 0.06;

    let idx = 0;
    for (let t = 0; t < TENTACLE_COUNT; t++) {
      const def = tentacleDefs[t];
      _tmpPos.set(def.ax, def.ay, def.az);
      const sideSign = def.ax < 0 ? -1 : 1;

      for (let s = 0; s < SEGMENTS; s++) {
        const u = (s + 1) / SEGMENTS;
        const sway1 = Math.sin(elapsed * speed + def.phase - u * 3.1) * amp * u;
        const sway2 = Math.cos(elapsed * speed * 0.78 + def.phase - u * 2.6) * amp * 0.8 * u;

        const outX = Math.sin(def.yaw) * def.len * (0.95 + u * 0.25) + sway1 * 0.52;
        const archY = Math.sin(def.pitch - u * (staggered ? 1.55 : 0.9)) * def.len + sway2 * 0.46;
        const zSweep =
          (staggered ? -0.58 : -0.35 + fwdReach * u * 2.1) * def.len * (1.0 - Math.abs(Math.sin(def.yaw)) * 0.35) +
          Math.sin(elapsed * speed * 0.9 + def.phase - u * 2.0) * 0.14 * u;

        _tmpNext.set(
          _tmpPos.x + outX + sideSign * u * (aggressive ? 0.16 : 0.08),
          _tmpPos.y + archY,
          _tmpPos.z + zSweep
        );

        _tmpDir.subVectors(_tmpNext, _tmpPos);
        const segLen = Math.max(0.08, _tmpDir.length());
        _tmpDir.divideScalar(segLen);

        _tmpObj.position.copy(_tmpPos).addScaledVector(_tmpDir, segLen * 0.5);
        _tmpObj.quaternion.setFromUnitVectors(_upVec, _tmpDir);
        const taper = 1.0 - u * 0.72;
        _tmpObj.scale.set(taper, segLen * 1.12, taper);
        _tmpObj.updateMatrix();
        tentaclesMesh.setMatrixAt(idx++, _tmpObj.matrix);

        _tmpPos.copy(_tmpNext);
      }
    }
    tentaclesMesh.instanceMatrix.needsUpdate = true;
  }

  updateTentacles(0, 'PATROL');

  const halo = createRevealHalo(0.75, 3.6, 1.85);
  root.add(halo);
  const emissiveCtrl = createEmissiveController([suitMat, shirtMat, faceMat, tentacleMat], halo);

  return {
    root,
    parts: { suitBody, torso: torsoBone, headPivot, leftArm: leftArmBone, rightArm: rightArmBone, leftLeg: leftLegBone, rightLeg: rightLegBone, tentaclesMesh },
    animate(elapsed, stateName, moveSpeed) {
      const stride = Math.min(1.5, moveSpeed * 0.32);
      const t = elapsed * (stateName === 'CHASE' ? 4.2 : 2.1);

      if (stateName === 'STAGGERED') {
        torsoBone.position.y = 0;
        torsoBone.rotation.set(-0.22, 0, Math.sin(elapsed * 18) * 0.06);
        headPivot.rotation.set(-0.32, Math.sin(elapsed * 12) * 0.15, 0.2);
        leftArmBone.rotation.set(-0.45, 0, -0.55);
        rightArmBone.rotation.set(-0.35, 0, 0.55);
        leftLegBone.rotation.set(0.1, 0, 0);
        rightLegBone.rotation.set(-0.15, 0, 0);
      } else if (stateName === 'WINDUP') {
        torsoBone.position.y = 0;
        torsoBone.rotation.set(0.14, 0, 0);
        headPivot.rotation.set(-0.15, Math.sin(elapsed * 16) * 0.12, -0.18);
        leftArmBone.rotation.set(-1.35, 0, -0.35);
        rightArmBone.rotation.set(-1.55, 0, 0.35);
        leftLegBone.rotation.set(0.1, 0, 0);
        rightLegBone.rotation.set(-0.1, 0, 0);
      } else {
        const glideBob = Math.sin(t * 2) * 0.04 * (0.4 + stride);
        torsoBone.position.y = glideBob;
        torsoBone.rotation.set(stateName === 'CHASE' ? 0.08 : 0.02, 0, Math.sin(t) * 0.025);
        headPivot.rotation.set(
          Math.sin(elapsed * 1.4) * 0.07,
          Math.sin(elapsed * 0.9) * 0.12,
          Math.sin(elapsed * 1.8) * 0.16
        );
        const legSwing = Math.sin(t) * 0.28 * stride;
        leftLegBone.rotation.set(legSwing, 0, 0);
        rightLegBone.rotation.set(-legSwing, 0, 0);
        const armSwing = Math.sin(t + Math.PI) * 0.24 * stride;
        leftArmBone.rotation.set(stateName === 'CHASE' ? -0.45 + armSwing : armSwing * 0.6, 0, -0.08);
        rightArmBone.rotation.set(stateName === 'CHASE' ? -0.45 - armSwing : -armSwing * 0.6, 0, 0.08);
      }

      updateTentacles(elapsed, stateName);
    },
    setReveal: emissiveCtrl.setReveal,
    setHitFlash: emissiveCtrl.setHitFlash,
    setWindup: emissiveCtrl.setWindup,
  };
}

/**
 * 2. RAKE (O Rastreador Pálido) — Hunched pale grey-white humanoid-quadruped with
 * elongated spine, seamless sharp claws, glowing amber eye slits, crawling/loping gait.
 * Draw calls: 2 (1 SkinnedMesh body+head+4 limbs + 1 eye slits).
 */
function buildRakeModel(tex) {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({
    map: tex.paleSkin,
    color: 0xd5dad6,
    roughness: 0.65,
    metalness: 0.05,
    emissive: 0x0c0e0e,
    emissiveIntensity: 0.18,
  });

  const eyeMat = new THREE.MeshBasicMaterial({
    color: 0xf2a538,
  });

  const bodyBone = makeBone(0, 0.88, 0);
  const headBone = makeBone(0, 0.18, 0.56, bodyBone);
  const frontLeftBone = makeBone(-0.25, 0.08, 0.34, bodyBone);
  const frontRightBone = makeBone(0.25, 0.08, 0.34, bodyBone);
  const hindLeftBone = makeBone(-0.2, -0.06, -0.44, bodyBone);
  const hindRightBone = makeBone(0.2, -0.06, -0.44, bodyBone);
  const bones = [bodyBone, headBone, frontLeftBone, frontRightBone, hindLeftBone, hindRightBone];

  const torsoGeos = [
    xform(new THREE.CylinderGeometry(0.24, 0.17, 1.05, 8), 0, 0.06, 0, Math.PI * 0.46, 0, 0, 1.05, 1, 0.78),
    xform(new THREE.SphereGeometry(0.25, 8, 8), 0, 0.12, 0.36, 0, 0, 0, 1.18, 0.82, 0.9),
    xform(new THREE.SphereGeometry(0.19, 8, 8), 0, -0.06, -0.45, 0, 0, 0, 1.0, 0.85, 0.95),
  ];
  for (let i = 0; i < 6; i++) {
    const z = -0.35 + i * 0.14;
    const h = 0.09 + Math.sin((i / 5) * Math.PI) * 0.11;
    torsoGeos.push(xform(new THREE.ConeGeometry(0.042, h * 1.4, 4), 0, 0.22 + h * 0.4, z, -0.35, 0, 0));
  }
  const torsoGeo = mergeGeometriesList(torsoGeos);

  const headGeo = mergeGeometriesList([
    xform(new THREE.SphereGeometry(0.19, 10, 10), 0, 0.04, 0.12, 0.2, 0, 0, 0.88, 0.88, 1.24),
    xform(new THREE.BoxGeometry(0.2, 0.09, 0.24), 0, -0.09, 0.22, 0.32, 0, 0),
    xform(new THREE.ConeGeometry(0.025, 0.08, 4), -0.06, -0.02, 0.31, Math.PI, 0, 0),
    xform(new THREE.ConeGeometry(0.025, 0.08, 4), 0.06, -0.02, 0.31, Math.PI, 0, 0),
  ]);

  function makeFrontArmGeo(side) {
    const shoulder = [0, 0, 0];
    const elbow = [side * 0.09, -0.36, -0.08];
    const wrist = [side * 0.06, -0.78, 0.14];
    const palm = [side * 0.06, -0.8, 0.16];
    return mergeGeometriesList([
      xform(new THREE.SphereGeometry(0.074, 7, 6), shoulder[0], shoulder[1], shoulder[2]),
      segmentBetween(shoulder, elbow, 0.062, 0.048, 6),
      xform(new THREE.SphereGeometry(0.052, 6, 5), elbow[0], elbow[1], elbow[2]),
      segmentBetween(elbow, wrist, 0.046, 0.036, 6),
      xform(new THREE.SphereGeometry(0.048, 6, 5), palm[0], palm[1], palm[2], 0, 0, 0, 1.15, 0.72, 1.35),
      segmentBetween([palm[0] - 0.032, palm[1], palm[2] + 0.03], [palm[0] - 0.052, palm[1] - 0.08, palm[2] + 0.24], 0.006, 0.022, 4),
      segmentBetween([palm[0], palm[1], palm[2] + 0.04], [palm[0], palm[1] - 0.09, palm[2] + 0.28], 0.006, 0.024, 4),
      segmentBetween([palm[0] + 0.032, palm[1], palm[2] + 0.03], [palm[0] + 0.052, palm[1] - 0.08, palm[2] + 0.23], 0.006, 0.022, 4),
    ]);
  }

  function makeHindLegGeo(side) {
    const hip = [0, 0, 0];
    const knee = [side * 0.04, -0.34, 0.22];
    const ankle = [side * 0.03, -0.7, -0.08];
    const toe = [side * 0.03, -0.76, 0.16];
    return mergeGeometriesList([
      xform(new THREE.SphereGeometry(0.082, 7, 6), hip[0], hip[1], hip[2]),
      segmentBetween(hip, knee, 0.074, 0.052, 6),
      xform(new THREE.SphereGeometry(0.056, 6, 5), knee[0], knee[1], knee[2]),
      segmentBetween(knee, ankle, 0.05, 0.038, 6),
      segmentBetween(ankle, toe, 0.036, 0.046, 5),
    ]);
  }

  const skinnedBody = createSkinnedBody(
    [
      { geo: torsoGeo, boneIndex: 0 },
      { geo: headGeo, boneIndex: 1 },
      { geo: makeFrontArmGeo(-1), boneIndex: 2 },
      { geo: makeFrontArmGeo(1), boneIndex: 3 },
      { geo: makeHindLegGeo(-1), boneIndex: 4 },
      { geo: makeHindLegGeo(1), boneIndex: 5 },
    ],
    bones,
    skinMat,
    new THREE.Vector3(0, 0.85, 0.08),
    1.85
  );
  root.add(skinnedBody);

  // Dim-amber glowing eye slits riding directly on headBone
  const eyeGeo = mergeGeometriesList([
    xform(new THREE.BoxGeometry(0.085, 0.022, 0.03), -0.08, 0.07, 0.28, 0, -0.22, -0.2),
    xform(new THREE.BoxGeometry(0.085, 0.022, 0.03), 0.08, 0.07, 0.28, 0, 0.22, 0.2),
  ]);
  const eyes = new THREE.Mesh(eyeGeo, eyeMat);
  headBone.add(eyes);

  const halo = createRevealHalo(0.88, 1.55, 0.8);
  root.add(halo);
  const emissiveCtrl = createEmissiveController([skinMat], halo);

  return {
    root,
    parts: { skinnedBody, bodyPivot: bodyBone, headPivot: headBone, eyes, frontLeft: frontLeftBone, frontRight: frontRightBone, hindLeft: hindLeftBone, hindRight: hindRightBone },
    animate(elapsed, stateName, moveSpeed) {
      const gallop = Math.min(1.8, moveSpeed * 0.48);
      const t = elapsed * (stateName === 'CHASE' ? 11.5 : 4.2);

      if (stateName === 'STAGGERED') {
        bodyBone.position.y = 0.72;
        bodyBone.rotation.set(-0.42, 0, Math.sin(elapsed * 22) * 0.1);
        headBone.rotation.set(-0.35, 0.2, 0);
        frontLeftBone.rotation.set(-0.9, 0, -0.35);
        frontRightBone.rotation.set(-0.7, 0, 0.35);
        eyeMat.color.setHex(0xffd27a);
      } else if (stateName === 'WINDUP') {
        bodyBone.position.y = 1.05 + Math.sin(elapsed * 24) * 0.03;
        bodyBone.rotation.set(-0.36, 0, 0);
        headBone.rotation.set(0.28, 0, Math.sin(elapsed * 18) * 0.08);
        frontLeftBone.rotation.set(-1.35, 0, -0.3);
        frontRightBone.rotation.set(-1.25, 0, 0.3);
        hindLeftBone.rotation.set(0.45, 0, 0);
        hindRightBone.rotation.set(0.45, 0, 0);
        eyeMat.color.setHex(0xff5224);
      } else {
        const bounce = Math.abs(Math.sin(t)) * 0.12 * gallop;
        bodyBone.position.y = 0.84 + bounce;
        bodyBone.rotation.set(0.08 + Math.sin(t) * 0.1 * gallop, Math.sin(t * 0.5) * 0.06, 0);
        headBone.rotation.set(Math.sin(elapsed * 3.1) * 0.08, Math.sin(elapsed * 2.2) * 0.18, 0);
        const s1 = Math.sin(t) * 0.52 * gallop;
        const s2 = Math.sin(t + Math.PI * 0.85) * 0.52 * gallop;
        frontLeftBone.rotation.set(s1, 0, -0.05);
        frontRightBone.rotation.set(s2, 0, 0.05);
        hindLeftBone.rotation.set(-s1 * 0.85, 0, 0);
        hindRightBone.rotation.set(-s2 * 0.85, 0, 0);
        eyeMat.color.setHex(stateName === 'CHASE' ? 0xff8a24 : 0xe0962a);
      }
    },
    setReveal: emissiveCtrl.setReveal,
    setHitFlash: emissiveCtrl.setHitFlash,
    setWindup: emissiveCtrl.setWindup,
  };
}

/**
 * 3. SIREN TITAN (Titã das Sirenes) — 7.5m towering skeletal rusted-flesh giant
 * with elongated limbs, twin rotating megaphone sirens on pole neck, dual sweeping cones.
 * Draw calls: 3 (1 SkinnedMesh flesh body + 1 sirenHead + 1 additive dual spotlight cones).
 */
function buildSirenModel(tex) {
  const root = new THREE.Group();

  const fleshMat = new THREE.MeshStandardMaterial({
    map: tex.flesh,
    color: 0xb89684,
    roughness: 0.72,
    metalness: 0.08,
    emissive: 0x0a0403,
    emissiveIntensity: 0.18,
  });

  const sirenMat = new THREE.MeshStandardMaterial({
    map: tex.rustedIron,
    color: 0xc2b2a4,
    roughness: 0.62,
    metalness: 0.58,
    emissive: 0x180a06,
    emissiveIntensity: 0.2,
  });

  const coneMat = new THREE.MeshBasicMaterial({
    map: getSirenConeTexture(),
    color: 0xffd2a0,
    transparent: true,
    opacity: 0.18,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const rootBone = makeBone(0, 0, 0);
  const torsoBone = makeBone(0, 0, 0, rootBone);
  const leftArmBone = makeBone(-0.64, 5.56, 0, torsoBone);
  const rightArmBone = makeBone(0.64, 5.56, 0, torsoBone);
  const leftLegBone = makeBone(-0.36, 3.65, 0, rootBone);
  const rightLegBone = makeBone(0.36, 3.65, 0, rootBone);
  const bones = [rootBone, torsoBone, leftArmBone, rightArmBone, leftLegBone, rightLegBone];

  const torsoGeos = [
    xform(new THREE.CylinderGeometry(0.46, 0.26, 1.4, 8), 0, 4.95, 0, 0, 0, 0, 1.2, 1, 0.68),
    xform(new THREE.CylinderGeometry(0.24, 0.22, 1.0, 8), 0, 4.02, -0.02, 0, 0, 0, 1.0, 1, 0.68),
    xform(new THREE.BoxGeometry(1.18, 0.24, 0.42), 0, 5.64, 0),
    xform(new THREE.BoxGeometry(0.76, 0.34, 0.38), 0, 3.65, 0),
    xform(new THREE.CylinderGeometry(0.11, 0.15, 1.85, 7), 0, 6.55, 0),
  ];
  for (let r = 0; r < 5; r++) {
    const ry = 4.42 + r * 0.24;
    const rw = 0.44 + r * 0.04;
    torsoGeos.push(xform(new THREE.TorusGeometry(rw, 0.05, 5, 10, Math.PI * 1.4), 0, ry, 0.05, Math.PI * 0.5, 0, -Math.PI * 0.2));
  }
  const torsoGeo = mergeGeometriesList(torsoGeos);

  function makeArmGeo(side) {
    return mergeGeometriesList([
      xform(new THREE.CylinderGeometry(0.11, 0.08, 1.85, 7), side * 0.05, -0.92, 0, -0.05, 0, side * 0.06),
      xform(new THREE.CylinderGeometry(0.08, 0.065, 1.85, 7), side * 0.09, -2.7, 0.12, 0.14, 0, 0),
      xform(new THREE.BoxGeometry(0.16, 0.38, 0.22), side * 0.1, -3.72, 0.24),
      xform(new THREE.ConeGeometry(0.035, 0.48, 5), side * 0.1, -4.1, 0.31, 0.25, 0, 0),
      xform(new THREE.ConeGeometry(0.035, 0.52, 5), side * 0.1, -4.12, 0.22, 0.05, 0, 0),
      xform(new THREE.ConeGeometry(0.032, 0.44, 5), side * 0.1, -4.08, 0.13, -0.18, 0, 0),
    ]);
  }

  function makeLegGeo() {
    return mergeGeometriesList([
      xform(new THREE.CylinderGeometry(0.145, 0.105, 1.85, 7), 0, -0.92, 0),
      xform(new THREE.CylinderGeometry(0.105, 0.082, 1.75, 7), 0, -2.68, -0.03),
      xform(new THREE.BoxGeometry(0.24, 0.16, 0.56), 0, -3.57, 0.14),
    ]);
  }

  const fleshBody = createSkinnedBody(
    [
      { geo: torsoGeo, boneIndex: 1 },
      { geo: makeArmGeo(-1), boneIndex: 2 },
      { geo: makeArmGeo(1), boneIndex: 3 },
      { geo: makeLegGeo(), boneIndex: 4 },
      { geo: makeLegGeo(), boneIndex: 5 },
    ],
    bones,
    fleshMat,
    new THREE.Vector3(0, 3.8, 0),
    5.6
  );
  root.add(fleshBody);

  // Twin rotating megaphone sirens atop the pole neck (child of torsoBone)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 6.95, 0);

  const sirenGeo = mergeGeometriesList([
    xform(new THREE.CylinderGeometry(0.16, 0.18, 0.72, 8), 0, 0, 0),
    xform(new THREE.CylinderGeometry(0.38, 0.09, 0.78, 12, 1, true), -0.22, 0.32, 0.38, Math.PI * 0.46, -0.25, 0),
    xform(new THREE.CylinderGeometry(0.09, 0.09, 0.24, 8), -0.09, 0.3, 0.06, Math.PI * 0.46, -0.25, 0),
    xform(new THREE.CylinderGeometry(0.34, 0.085, 0.72, 12, 1, true), 0.22, -0.14, -0.34, -Math.PI * 0.52, 0.35, 0),
    xform(new THREE.CylinderGeometry(0.085, 0.085, 0.24, 8), 0.09, -0.12, -0.05, -Math.PI * 0.52, 0.35, 0),
    xform(new THREE.CylinderGeometry(0.025, 0.045, 0.65, 6), 0, 0.6, 0),
  ]);
  const sirenHead = new THREE.Mesh(sirenGeo, sirenMat);
  headPivot.add(sirenHead);

  const coneLen = 11.5;
  const coneGeo = mergeGeometriesList([
    xform(new THREE.ConeGeometry(2.6, coneLen, 10, 1, true), -0.22 - Math.sin(0.25) * coneLen * 0.5, 0.32 + 0.6, 0.74 + coneLen * 0.47, -Math.PI * 0.54, 0, -0.25),
    xform(new THREE.ConeGeometry(2.3, coneLen * 0.9, 10, 1, true), 0.22 + Math.sin(0.35) * coneLen * 0.45, -0.14 - 0.1, -0.68 - coneLen * 0.42, Math.PI * 0.48, 0, 0.35),
  ]);
  const cones = new THREE.Mesh(coneGeo, coneMat);
  cones.renderOrder = 2;
  headPivot.add(cones);
  torsoBone.add(headPivot);

  const halo = createRevealHalo(1.35, 7.6, 3.8);
  root.add(halo);
  const emissiveCtrl = createEmissiveController([fleshMat, sirenMat], halo);

  return {
    root,
    parts: { fleshBody, torso: torsoBone, headPivot, sirenHead, cones, leftArm: leftArmBone, rightArm: rightArmBone, leftLeg: leftLegBone, rightLeg: rightLegBone },
    animate(elapsed, stateName, moveSpeed) {
      const stride = Math.min(1.4, moveSpeed * 0.3);
      const t = elapsed * (stateName === 'CHASE' ? 3.2 : 1.7);

      if (stateName === 'WINDUP') {
        headPivot.rotation.set(0.15, Math.sin(elapsed * 8) * 0.25, 0);
        coneMat.color.setHex(0xff5228);
        coneMat.opacity = 0.28 + Math.sin(elapsed * 22) * 0.09;
        torsoBone.rotation.set(0.12, 0, 0);
        leftArmBone.rotation.set(-1.15, 0, -0.2);
        rightArmBone.rotation.set(-1.15, 0, 0.2);
      } else if (stateName === 'STAGGERED') {
        headPivot.rotation.set(-0.35, Math.sin(elapsed * 10) * 0.45, 0.25);
        coneMat.opacity = 0.06;
        torsoBone.rotation.set(-0.14, 0, Math.sin(elapsed * 12) * 0.05);
        leftArmBone.rotation.set(-0.4, 0, -0.45);
        rightArmBone.rotation.set(-0.4, 0, 0.45);
      } else {
        headPivot.rotation.set(
          Math.sin(elapsed * 0.65) * 0.08,
          elapsed * (stateName === 'CHASE' ? 1.45 : 0.72),
          0
        );
        coneMat.color.setHex(stateName === 'CHASE' ? 0xff9a52 : 0xffd2a0);
        coneMat.opacity = stateName === 'CHASE' ? 0.22 : 0.14;
        const sway = Math.sin(t) * 0.03 * (0.3 + stride);
        torsoBone.rotation.set(stateName === 'CHASE' ? 0.06 : 0.015, 0, sway);
        const legSwing = Math.sin(t) * 0.34 * stride;
        leftLegBone.rotation.set(legSwing, 0, 0);
        rightLegBone.rotation.set(-legSwing, 0, 0);
        leftArmBone.rotation.set(-legSwing * 0.65, 0, -0.06);
        rightArmBone.rotation.set(legSwing * 0.65, 0, 0.06);
      }
    },
    setReveal: emissiveCtrl.setReveal,
    setHitFlash: emissiveCtrl.setHitFlash,
    setWindup: emissiveCtrl.setWindup,
  };
}

/**
 * 4. SMILE STALKER (O Sorridente) — Twitching dark cloaked stalker with wide
 * luminous white-toothed grin canvas face that floats/jitters hauntingly in the dark.
 * Draw calls: 2 (1 SkinnedMesh cloak+arms + 1 luminous smile mask).
 */
function buildSmileModel(tex) {
  const root = new THREE.Group();

  const cloakMat = new THREE.MeshStandardMaterial({
    map: tex.cloak,
    color: 0xffffff,
    roughness: 0.92,
    metalness: 0.02,
    emissive: 0x050507,
    emissiveIntensity: 0.12,
    side: THREE.DoubleSide,
  });

  const smileMat = new THREE.MeshStandardMaterial({
    map: tex.smileFace,
    emissiveMap: tex.smileEmissive,
    emissive: 0xfff0cc,
    emissiveIntensity: 1.55,
    roughness: 0.35,
    metalness: 0.05,
  });

  const bodyBone = makeBone(0, 0, 0);
  const leftArmBone = makeBone(-0.36, 1.46, 0.05, bodyBone);
  const rightArmBone = makeBone(0.36, 1.46, 0.05, bodyBone);
  const bones = [bodyBone, leftArmBone, rightArmBone];

  const cloakGeo = mergeGeometriesList([
    xform(new THREE.CylinderGeometry(0.28, 0.56, 1.38, 10, 1, true), 0, 0.82, -0.02, 0.06, 0, 0, 1.0, 1, 0.82),
    xform(new THREE.SphereGeometry(0.36, 9, 8), 0, 1.48, -0.02, 0, 0, 0, 1.2, 0.72, 0.85),
    xform(new THREE.SphereGeometry(0.28, 10, 10), 0, 1.78, 0.04, 0.12, 0, 0, 1.02, 1.18, 1.12),
    xform(new THREE.ConeGeometry(0.2, 0.42, 7), 0, 1.98, -0.22, -0.95, 0, 0),
  ]);

  function makeArmGeo(side) {
    return mergeGeometriesList([
      xform(new THREE.CylinderGeometry(0.052, 0.036, 0.56, 6), side * 0.03, -0.25, 0.1, -0.45, 0, side * 0.16),
      xform(new THREE.CylinderGeometry(0.036, 0.028, 0.48, 6), side * 0.06, -0.52, 0.34, 0.82, 0, 0),
      xform(new THREE.ConeGeometry(0.016, 0.18, 4), side * 0.04, -0.62, 0.58, 1.25, 0, 0),
      xform(new THREE.ConeGeometry(0.016, 0.2, 4), side * 0.08, -0.62, 0.59, 1.25, 0, 0),
    ]);
  }

  const cloakBody = createSkinnedBody(
    [
      { geo: cloakGeo, boneIndex: 0 },
      { geo: makeArmGeo(-1), boneIndex: 1 },
      { geo: makeArmGeo(1), boneIndex: 2 },
    ],
    bones,
    cloakMat,
    new THREE.Vector3(0, 1.1, 0),
    1.8
  );
  root.add(cloakBody);

  // Curved luminous wide-toothed grin face mask attached to bodyBone
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.74, 0.18);
  const maskGeo = new THREE.CylinderGeometry(0.19, 0.16, 0.36, 14, 1, true, -Math.PI * 0.42, Math.PI * 0.84);
  const mask = new THREE.Mesh(maskGeo, smileMat);
  mask.position.z = 0.02;
  headPivot.add(mask);
  bodyBone.add(headPivot);

  const halo = createRevealHalo(0.7, 2.2, 1.1);
  root.add(halo);
  const emissiveCtrl = createEmissiveController([cloakMat, smileMat], halo);

  return {
    root,
    parts: { cloakBody, bodyPivot: bodyBone, headPivot, mask, leftArm: leftArmBone, rightArm: rightArmBone },
    animate(elapsed, stateName, moveSpeed) {
      const twitchFreq = stateName === 'CHASE' || stateName === 'WINDUP' ? 19.0 : 9.0;
      const twitchPulse = Math.max(0, Math.sin(elapsed * 2.7)) * Math.sin(elapsed * twitchFreq);

      bodyBone.position.y = Math.sin(elapsed * 2.8) * 0.065;
      if (stateName === 'STAGGERED') {
        bodyBone.rotation.set(-0.32, 0, twitchPulse * 0.14);
        headPivot.rotation.set(-0.22, twitchPulse * 0.4, 0.3);
        leftArmBone.rotation.set(-0.5, 0, -0.45);
        rightArmBone.rotation.set(-0.5, 0, 0.45);
      } else if (stateName === 'WINDUP') {
        bodyBone.rotation.set(0.24, 0, twitchPulse * 0.12);
        headPivot.rotation.set(0.08, twitchPulse * 0.3, Math.sin(elapsed * 16) * 0.28);
        leftArmBone.rotation.set(-1.35, 0, -0.28);
        rightArmBone.rotation.set(-1.35, 0, 0.28);
      } else {
        const lean = Math.min(0.24, moveSpeed * 0.045);
        bodyBone.rotation.set(lean, Math.sin(elapsed * 1.9) * 0.08, twitchPulse * 0.07);
        headPivot.rotation.set(
          Math.sin(elapsed * 3.1) * 0.06,
          twitchPulse * 0.26,
          Math.sin(elapsed * 1.3) * 0.18 + twitchPulse * 0.32
        );
        const reach = stateName === 'CHASE' ? -0.65 : -0.15;
        leftArmBone.rotation.set(reach + Math.sin(elapsed * 6.2) * 0.12, 0, -0.08);
        rightArmBone.rotation.set(reach - Math.sin(elapsed * 6.2) * 0.12, 0, 0.08);
      }
    },
    setReveal: emissiveCtrl.setReveal,
    setHitFlash: emissiveCtrl.setHitFlash,
    setWindup: emissiveCtrl.setWindup,
  };
}

/**
 * 5. EYELESS SHADOW (Observador sem Olhos) — Hooded dark figure wearing a deep-blue mask
 * dripping black pitch from empty eye sockets, carrying a crooked blade silhouette.
 * Draw calls: 3 (1 SkinnedMesh cloak+arms + 1 cobalt mask + 1 crooked blade).
 */
function buildEyelessModel(tex) {
  const root = new THREE.Group();

  const cloakMat = new THREE.MeshStandardMaterial({
    map: tex.cloak,
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.05,
    emissive: 0x04060b,
    emissiveIntensity: 0.15,
    side: THREE.DoubleSide,
  });

  const maskMat = new THREE.MeshStandardMaterial({
    map: tex.eyelessMask,
    color: 0xd0e2ff,
    roughness: 0.34,
    metalness: 0.16,
    emissive: 0x0a1c3f,
    emissiveIntensity: 0.45,
  });

  const bladeMat = new THREE.MeshStandardMaterial({
    map: tex.blade,
    color: 0xc2c7d0,
    roughness: 0.36,
    metalness: 0.82,
    emissive: 0x0a0b0e,
    emissiveIntensity: 0.15,
  });

  const bodyBone = makeBone(0, 0, 0);
  const leftArmBone = makeBone(-0.31, 1.66, 0.02, bodyBone);
  const rightArmBone = makeBone(0.31, 1.66, 0.02, bodyBone);
  const bones = [bodyBone, leftArmBone, rightArmBone];

  const bodyGeo = mergeGeometriesList([
    xform(new THREE.CylinderGeometry(0.11, 0.085, 0.92, 7), -0.14, 0.46, 0),
    xform(new THREE.CylinderGeometry(0.11, 0.085, 0.92, 7), 0.14, 0.46, 0),
    xform(new THREE.CylinderGeometry(0.24, 0.38, 1.05, 8, 1, true), 0, 1.24, 0, 0, 0, 0, 1.08, 1, 0.72),
    xform(new THREE.BoxGeometry(0.56, 0.24, 0.3), 0, 1.66, 0),
    xform(new THREE.SphereGeometry(0.24, 10, 9), 0, 1.9, -0.02, 0.08, 0, 0, 1.0, 1.15, 1.1),
    xform(new THREE.ConeGeometry(0.18, 0.36, 7), 0, 2.08, -0.22, -0.92, 0, 0),
  ]);

  const leftArmGeo = mergeGeometriesList([
    xform(new THREE.CylinderGeometry(0.068, 0.046, 0.88, 6), -0.02, -0.42, 0.04, -0.08, 0, -0.06),
    xform(new THREE.ConeGeometry(0.026, 0.22, 4), -0.03, -0.94, 0.08, 0.25, 0, 0),
  ]);

  const rightArmGeo = mergeGeometriesList([
    xform(new THREE.CylinderGeometry(0.068, 0.048, 0.56, 6), 0.02, -0.26, 0.04, -0.2, 0, 0.08),
    xform(new THREE.CylinderGeometry(0.048, 0.04, 0.44, 6), 0.04, -0.58, 0.22, 0.82, 0, 0),
  ]);

  const cloakBody = createSkinnedBody(
    [
      { geo: bodyGeo, boneIndex: 0 },
      { geo: leftArmGeo, boneIndex: 1 },
      { geo: rightArmGeo, boneIndex: 2 },
    ],
    bones,
    cloakMat,
    new THREE.Vector3(0, 1.15, 0),
    1.85
  );
  root.add(cloakBody);

  // Curved cobalt-blue weeping mask attached to bodyBone
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.88, 0.14);
  const maskGeo = new THREE.SphereGeometry(0.165, 12, 12, -Math.PI * 0.45, Math.PI * 0.9, 0.18, Math.PI * 0.78);
  maskGeo.scale(0.92, 1.15, 0.68);
  maskGeo.rotateY(Math.PI * 0.5);
  const mask = new THREE.Mesh(maskGeo, maskMat);
  headPivot.add(mask);
  bodyBone.add(headPivot);

  // Crooked curved rusted blade riding directly on rightArmBone
  const bladeGeo = mergeGeometriesList([
    xform(new THREE.CylinderGeometry(0.024, 0.024, 0.2, 6), 0.04, -0.68, 0.4, Math.PI * 0.48, 0, 0),
    xform(new THREE.BoxGeometry(0.028, 0.52, 0.075), 0.04, -0.56, 0.66, Math.PI * 0.36, 0, 0),
    xform(new THREE.ConeGeometry(0.042, 0.22, 4), 0.04, -0.42, 0.9, Math.PI * 0.16, 0, 0, 0.38, 1, 1.25),
  ]);
  const blade = new THREE.Mesh(bladeGeo, bladeMat);
  rightArmBone.add(blade);

  const halo = createRevealHalo(0.7, 2.35, 1.15);
  root.add(halo);
  const emissiveCtrl = createEmissiveController([cloakMat, maskMat, bladeMat], halo);

  return {
    root,
    parts: { cloakBody, body: bodyBone, headPivot, mask, leftArm: leftArmBone, rightArm: rightArmBone, blade },
    animate(elapsed, stateName, moveSpeed) {
      const stride = Math.min(1.4, moveSpeed * 0.35);
      const t = elapsed * (stateName === 'CHASE' ? 6.4 : 2.8);

      if (stateName === 'STAGGERED') {
        bodyBone.position.y = 0;
        bodyBone.rotation.set(-0.26, 0, Math.sin(elapsed * 18) * 0.06);
        headPivot.rotation.set(-0.25, 0.2, -0.15);
        rightArmBone.rotation.set(0.35, 0, 0.42);
        leftArmBone.rotation.set(-0.35, 0, -0.4);
      } else if (stateName === 'WINDUP') {
        bodyBone.position.y = 0;
        bodyBone.rotation.set(0.14, -0.25, 0);
        headPivot.rotation.set(0.1, 0.25, -0.26);
        rightArmBone.rotation.set(-2.05, 0.1, 0.28);
        leftArmBone.rotation.set(-0.6, 0, -0.25);
      } else {
        bodyBone.position.y = Math.sin(t * 2) * 0.03 * stride;
        bodyBone.rotation.set(stateName === 'CHASE' ? 0.18 : 0.06, Math.sin(t) * 0.05 * stride, 0);
        headPivot.rotation.set(0.06, Math.sin(elapsed * 0.85) * 0.1, 0.22 + Math.sin(elapsed * 1.1) * 0.1);
        const swing = Math.sin(t) * 0.22 * stride;
        leftArmBone.rotation.set(swing, 0, -0.05);
        rightArmBone.rotation.set(stateName === 'CHASE' ? -0.58 - swing * 0.5 : -0.18 - swing * 0.4, 0, 0.06);
      }
    },
    setReveal: emissiveCtrl.setReveal,
    setHitFlash: emissiveCtrl.setHitFlash,
    setWindup: emissiveCtrl.setWindup,
  };
}

/**
 * Factory creating a procedural articulated 3D rig for one of the 5 creepypasta archetypes.
 * Returns { root, parts, animate(elapsed, stateName, moveSpeed, dt), setReveal, setHitFlash, setWindup }.
 */
export function createCreatureModel(type) {
  const tex = getCreatureTextures();
  switch (type) {
    case 'slender':
      return buildSlenderModel(tex);
    case 'rake':
      return buildRakeModel(tex);
    case 'siren':
      return buildSirenModel(tex);
    case 'smile':
      return buildSmileModel(tex);
    case 'eyeless':
      return buildEyelessModel(tex);
    default:
      return buildRakeModel(tex);
  }
}
