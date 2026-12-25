import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/**
 * Deterministic lightweight hash for procedural canvas grain.
 */
function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/**
 * Normalize a BufferGeometry for safe merging with per-part vertex color tint.
 */
function prepForMerge(rawGeo, colorHex, matrix = null) {
  const g = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
  if (matrix) g.applyMatrix4(matrix);
  if (!g.attributes.normal) g.computeVertexNormals();

  const count = g.attributes.position.count;
  if (!g.attributes.uv) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }

  for (const key of Object.keys(g.attributes)) {
    if (key !== 'position' && key !== 'normal' && key !== 'uv') {
      g.deleteAttribute(key);
    }
  }

  const col = new THREE.Color(colorHex);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  rawGeo.dispose();
  return g;
}

function makeMatrix(pos, rot = null, scale = null) {
  const q = new THREE.Quaternion();
  if (rot) q.setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2]));
  const s = scale ? new THREE.Vector3(scale[0], scale[1], scale[2]) : new THREE.Vector3(1, 1, 1);
  return new THREE.Matrix4().compose(new THREE.Vector3(pos[0], pos[1], pos[2]), q, s);
}

function mergeParts(parts) {
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) {
    throw new Error('Failed to merge viewmodel geometries');
  }
  return merged;
}

function createFlashlightBodyTextures() {
  const colorCanvas = makeCanvas(256, 256);
  const bumpCanvas = makeCanvas(256, 256);
  const c = colorCanvas.getContext('2d');
  const b = bumpCanvas.getContext('2d');

  const baseGrad = c.createLinearGradient(0, 0, 256, 0);
  baseGrad.addColorStop(0, '#2a3038');
  baseGrad.addColorStop(0.5, '#4b5562');
  baseGrad.addColorStop(1, '#242930');
  c.fillStyle = baseGrad;
  c.fillRect(0, 0, 256, 256);

  b.fillStyle = '#808080';
  b.fillRect(0, 0, 256, 256);

  // Horizontal knurled grip ribs
  for (let y = 36; y < 214; y += 8) {
    c.fillStyle = y % 16 === 0 ? 'rgba(10,12,15,0.58)' : 'rgba(165,178,194,0.22)';
    c.fillRect(0, y, 256, 4);
    b.fillStyle = y % 16 === 0 ? '#323232' : '#d2d2d2';
    b.fillRect(0, y, 256, 4);
  }

  // Fine vertical cross-knurling grooves on center barrel
  for (let x = 0; x < 256; x += 6) {
    c.fillStyle = 'rgba(0,0,0,0.16)';
    c.fillRect(x, 60, 2, 130);
    b.fillStyle = '#555555';
    b.fillRect(x, 60, 2, 130);
  }

  // Edge scratches and subtle worn steel highlights
  for (let i = 0; i < 120; i++) {
    const x = hash2(i, 1.3) * 256;
    const y = hash2(i, 7.9) * 256;
    const len = 6 + hash2(i, 3.7) * 26;
    c.strokeStyle = i % 3 === 0 ? 'rgba(205,216,228,0.22)' : 'rgba(12,14,16,0.3)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + len * (hash2(i, 9.1) - 0.5), y + len * 0.25);
    c.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  return { map, bumpMap };
}

function createWrapHandleTextures() {
  const colorCanvas = makeCanvas(256, 256);
  const bumpCanvas = makeCanvas(256, 256);
  const c = colorCanvas.getContext('2d');
  const b = bumpCanvas.getContext('2d');

  // Lighter neutral base so per-part vertex colors differentiate leather wrap vs iron guard
  c.fillStyle = '#c8bfb8';
  c.fillRect(0, 0, 256, 256);
  b.fillStyle = '#606060';
  b.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 80; i++) {
    const x = hash2(i, 2.2) * 256;
    c.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(40,32,26,0.22)';
    c.fillRect(x, 0, 2 + hash2(i, 5.1) * 4, 256);
  }

  // Diagonal wrapped cord / tattered leather bands
  for (let y = -64; y < 320; y += 22) {
    c.strokeStyle = 'rgba(42,36,32,0.72)';
    c.lineWidth = 13;
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(256, y + 36);
    c.stroke();

    c.strokeStyle = 'rgba(218,204,192,0.68)';
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(0, y - 2);
    c.lineTo(256, y + 34);
    c.stroke();

    b.strokeStyle = '#d4d4d4';
    b.lineWidth = 10;
    b.beginPath();
    b.moveTo(0, y - 2);
    b.lineTo(256, y + 34);
    b.stroke();

    b.strokeStyle = '#242424';
    b.lineWidth = 4;
    b.beginPath();
    b.moveTo(0, y + 7);
    b.lineTo(256, y + 43);
    b.stroke();
  }

  for (let i = 0; i < 160; i++) {
    const x = hash2(i, 11.1) * 256;
    const y = hash2(i, 13.7) * 256;
    const r = 1 + hash2(i, 17.3) * 3.5;
    c.fillStyle = 'rgba(18,14,12,0.24)';
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function createBladeTextures() {
  const w = 256;
  const h = 512;
  const colorCanvas = makeCanvas(w, h);
  const roughCanvas = makeCanvas(w, h);
  const bumpCanvas = makeCanvas(w, h);
  const c = colorCanvas.getContext('2d');
  const r = roughCanvas.getContext('2d');
  const b = bumpCanvas.getContext('2d');

  // u=0 is cutting edge (left), u=1 is blunt spine (right)
  const metalGrad = c.createLinearGradient(0, 0, w, 0);
  metalGrad.addColorStop(0.0, '#c2c8ce');
  metalGrad.addColorStop(0.14, '#7f878f');
  metalGrad.addColorStop(0.35, '#4c5156');
  metalGrad.addColorStop(0.82, '#343638');
  metalGrad.addColorStop(1.0, '#2a221d');
  c.fillStyle = metalGrad;
  c.fillRect(0, 0, w, h);

  const roughGrad = r.createLinearGradient(0, 0, w, 0);
  roughGrad.addColorStop(0.0, '#444444');
  roughGrad.addColorStop(0.18, '#777777');
  roughGrad.addColorStop(1.0, '#b5b5b5');
  r.fillStyle = roughGrad;
  r.fillRect(0, 0, w, h);

  b.fillStyle = '#808080';
  b.fillRect(0, 0, w, h);

  for (let i = 0; i < 240; i++) {
    const y = hash2(i, 4.1) * h;
    const x0 = hash2(i, 8.7) * w * 0.4;
    const len = 30 + hash2(i, 12.2) * 180;
    c.strokeStyle = i % 2 === 0 ? 'rgba(205,212,220,0.08)' : 'rgba(18,16,15,0.16)';
    c.lineWidth = 1 + hash2(i, 2.9);
    c.beginPath();
    c.moveTo(x0, y);
    c.lineTo(x0 + len, y + (hash2(i, 6.4) - 0.5) * 4);
    c.stroke();
  }

  for (let i = 0; i < 190; i++) {
    const bias = Math.pow(hash2(i, 19.3), 0.72);
    const x = 24 + bias * (w - 24);
    const y = hash2(i, 23.1) * h;
    const rx = 5 + hash2(i, 29.7) * 24;
    const ry = 4 + hash2(i, 31.3) * 20;
    const rustShade = hash2(i, 37.9);
    c.fillStyle =
      rustShade > 0.65
        ? 'rgba(116,46,20,0.48)'
        : rustShade > 0.3
          ? 'rgba(84,34,18,0.52)'
          : 'rgba(54,22,16,0.45)';
    c.beginPath();
    c.ellipse(x, y, rx, ry, hash2(i, 41.1) * Math.PI, 0, Math.PI * 2);
    c.fill();

    r.fillStyle = 'rgba(235,235,235,0.55)';
    r.beginPath();
    r.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    r.fill();

    b.fillStyle = rustShade > 0.5 ? 'rgba(55,55,55,0.4)' : 'rgba(185,185,185,0.22)';
    b.beginPath();
    b.ellipse(x, y, rx * 0.7, ry * 0.7, 0, 0, Math.PI * 2);
    b.fill();
  }

  for (let i = 0; i < 42; i++) {
    const x = hash2(i, 53.2) * w * 0.72;
    const y = 120 + hash2(i, 59.8) * (h - 140);
    const rad = 4 + hash2(i, 61.3) * 18;
    c.fillStyle = 'rgba(72,14,15,0.34)';
    c.beginPath();
    c.ellipse(x, y, rad, rad * 1.4, hash2(i, 67.1) * Math.PI, 0, Math.PI * 2);
    c.fill();
  }

  const notchYs = [105, 195, 290, 385, 445];
  for (let i = 0; i < notchYs.length; i++) {
    const ny = notchYs[i];
    const depth = 12 + (i % 3) * 6;
    c.fillStyle = '#0e0c0b';
    c.beginPath();
    c.moveTo(0, ny - 5);
    c.lineTo(depth, ny);
    c.lineTo(0, ny + 7);
    c.closePath();
    c.fill();
    b.fillStyle = '#101010';
    b.beginPath();
    b.moveTo(0, ny - 6);
    b.lineTo(depth + 2, ny);
    b.lineTo(0, ny + 8);
    b.closePath();
    b.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);

  return { map, roughnessMap, bumpMap };
}

/**
 * Single vertical atlas CanvasTexture packing 4 progressive crack bands (bottom -> top)
 * so all blade cracks (front + back) render in 1 single draw call.
 */
function createCrackAtlasTexture() {
  const w = 128;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const c = canvas.getContext('2d');
  c.clearRect(0, 0, w, h);

  // Canvas Y goes top(0)..bottom(512); UV v=0 is bottom (band 0), v=1 is top (band 3)
  for (let band = 0; band < 4; band++) {
    const yBase = h - (band + 1) * 128;
    let x = 4;
    let y = yBase + 54 + hash2(band + 1, 1.7) * 20;
    const pts = [[x, y]];
    for (let i = 1; i <= 5; i++) {
      x += 18 + hash2(band + 1, i * 3.1) * 10;
      y += (hash2(band + 1, i * 7.7) - 0.5) * 32;
      pts.push([x, Math.max(yBase + 14, Math.min(yBase + 114, y))]);
    }

    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.strokeStyle = 'rgba(18, 10, 8, 0.96)';
    c.lineWidth = 7.5;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.stroke();

    c.strokeStyle = 'rgba(255, 200, 155, 0.98)';
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.stroke();

    const branch = pts[2];
    c.strokeStyle = 'rgba(18, 10, 8, 0.92)';
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(branch[0], branch[1]);
    c.lineTo(branch[0] + 22, branch[1] + (band % 2 === 0 ? -24 : 24));
    c.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCrackAtlasMaterial(tex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uCrackTex: { value: tex },
      uWearCount: { value: 0.0 },
      uStressColor: { value: new THREE.Color(0x9e2a2b) },
      uStressGlow: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uCrackTex;
      uniform float uWearCount;
      uniform vec3 uStressColor;
      uniform float uStressGlow;
      varying vec2 vUv;
      void main() {
        float band = floor(vUv.y * 4.0);
        if (band >= uWearCount) discard;
        vec4 tex = texture2D(uCrackTex, vUv);
        if (tex.a < 0.16) discard;
        float core = smoothstep(0.32, 0.72, tex.r);
        vec3 col = mix(vec3(0.06, 0.03, 0.025), mix(vec3(0.38, 0.16, 0.12), uStressColor * 1.9, uStressGlow), core);
        gl_FragColor = vec4(col, tex.a);
      }
    `,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
}

function createFabricTexture() {
  const canvas = makeCanvas(128, 128);
  const c = canvas.getContext('2d');
  c.fillStyle = '#c8c8c8';
  c.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 3) {
    c.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.14)';
    c.fillRect(0, y, 128, 1.5);
  }
  for (let x = 0; x < 128; x += 4) {
    c.fillStyle = 'rgba(0,0,0,0.1)';
    c.fillRect(x, 0, 1, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMacheteBladeGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.017, 0.0);
  shape.lineTo(0.016, 0.0);
  shape.quadraticCurveTo(0.019, 0.14, 0.018, 0.25);
  shape.quadraticCurveTo(0.017, 0.3, 0.004, 0.325);
  shape.lineTo(-0.006, 0.338);
  shape.quadraticCurveTo(-0.034, 0.24, -0.025, 0.11);
  shape.lineTo(-0.02, 0.092);
  shape.lineTo(-0.023, 0.08);
  shape.lineTo(-0.017, 0.0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.0038,
    bevelEnabled: true,
    bevelThickness: 0.0011,
    bevelSize: 0.0009,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geo.translate(0, 0, -0.0019);

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const spanX = Math.max(0.001, maxX - minX);
  const spanY = Math.max(0.001, maxY - minY);
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) - minX) / spanX, (pos.getY(i) - minY) / spanY);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function createSnappedStumpGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.017, 0.0);
  shape.lineTo(0.016, 0.0);
  shape.lineTo(0.016, 0.048);
  shape.lineTo(0.007, 0.036);
  shape.lineTo(0.001, 0.068);
  shape.lineTo(-0.008, 0.041);
  shape.lineTo(-0.018, 0.056);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.004,
    bevelEnabled: true,
    bevelThickness: 0.0008,
    bevelSize: 0.0006,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -0.002);
  geo.computeVertexNormals();
  return geo;
}

function createVolumetricConeMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffe9c2) },
      uIntensity: { value: 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        float distFade = smoothstep(0.0, 0.72, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        float nearBoost = smoothstep(0.2, 0.96, vUv.y) * 0.7 + 0.3;
        vec3 vDir = normalize(vViewPos);
        float rim = abs(dot(normalize(vNormalView), vDir));
        float softEdge = pow(rim, 1.85);
        float dust = 0.9 + 0.1 * sin(vUv.y * 28.0 - uTime * 2.2 + vUv.x * 18.0);
        float alpha = distFade * nearBoost * softEdge * dust * uIntensity * 0.09;
        gl_FragColor = vec4(uColor * (0.95 + 0.25 * vUv.y), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
}

/**
 * Procedural first-person viewmodel rig attached to the camera.
 * Merged same-material sub-geometries keep steady-state equipped cost at ~6 draw calls
 * (7 when cracked at durability 1..4; transient slash/pulse hidden at rest).
 */
export function createViewmodel(camera) {
  const root = new THREE.Group();
  root.name = 'player-viewmodel';
  camera.add(root);

  const disposables = {
    geometries: [],
    materials: [],
    textures: [],
  };

  const trackGeo = (g) => {
    disposables.geometries.push(g);
    return g;
  };
  const trackMat = (m) => {
    disposables.materials.push(m);
    return m;
  };
  const trackTex = (t) => {
    disposables.textures.push(t);
    return t;
  };

  // --- Shared procedural textures & materials ---
  const flashTex = createFlashlightBodyTextures();
  trackTex(flashTex.map);
  trackTex(flashTex.bumpMap);

  const wrapTex = createWrapHandleTextures();
  trackTex(wrapTex.map);
  trackTex(wrapTex.bumpMap);

  const bladeTex = createBladeTextures();
  trackTex(bladeTex.map);
  trackTex(bladeTex.roughnessMap);
  trackTex(bladeTex.bumpMap);

  const crackTex = trackTex(createCrackAtlasTexture());
  const fabricTex = trackTex(createFabricTexture());

  const handMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: fabricTex,
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.04,
    })
  );

  // =========================================================================
  // LEFT HAND — LANTERNA TÁTICA (3 steady-state draw calls max: metal, hand, cone)
  // =========================================================================
  const leftHandRoot = new THREE.Group();
  leftHandRoot.position.set(-0.27, -0.22, -0.36);
  leftHandRoot.rotation.set(0.04, -0.06, 0.03);
  root.add(leftHandRoot);

  const flashPivot = new THREE.Group();
  leftHandRoot.add(flashPivot);

  const flashMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: flashTex.map,
      bumpMap: flashTex.bumpMap,
      bumpScale: 0.004,
      vertexColors: true,
      roughness: 0.42,
      metalness: 0.84,
    })
  );

  // Merge body, tailcap, 3 machined grip rings, flared bezel head & outer crown ring (7 -> 1 draw call)
  const flashMetalParts = [
    prepForMerge(new THREE.CylinderGeometry(0.024, 0.022, 0.21, 18), 0xd8e0ea, makeMatrix([0, 0, -0.02], [Math.PI / 2, 0, 0])),
    prepForMerge(new THREE.CylinderGeometry(0.023, 0.021, 0.026, 16), 0x5d646e, makeMatrix([0, 0, 0.095], [Math.PI / 2, 0, 0])),
    prepForMerge(new THREE.TorusGeometry(0.0245, 0.0032, 8, 18), 0x626973, makeMatrix([0, 0, 0.04])),
    prepForMerge(new THREE.TorusGeometry(0.0245, 0.0032, 8, 18), 0x626973, makeMatrix([0, 0, 0.0])),
    prepForMerge(new THREE.TorusGeometry(0.0245, 0.0032, 8, 18), 0x626973, makeMatrix([0, 0, -0.045])),
    prepForMerge(new THREE.CylinderGeometry(0.036, 0.025, 0.056, 20), 0x5b626c, makeMatrix([0, 0, -0.145], [Math.PI / 2, 0, 0])),
    prepForMerge(new THREE.TorusGeometry(0.0355, 0.0046, 8, 20), 0xe2e8f0, makeMatrix([0, 0, -0.172])),
  ];
  const flashMetalMesh = new THREE.Mesh(trackGeo(mergeParts(flashMetalParts)), flashMetalMat);
  flashPivot.add(flashMetalMesh);

  // Merge left sleeve, gloved palm & skin thumb (3 -> 1 draw call)
  const leftHandParts = [
    prepForMerge(
      new THREE.CylinderGeometry(0.036, 0.046, 0.24, 12),
      0x272f38,
      makeMatrix([-0.025, -0.035, 0.16], [Math.PI / 2 + 0.22, -0.18, 0.08])
    ),
    prepForMerge(new THREE.BoxGeometry(0.056, 0.052, 0.068), 0x26211e, makeMatrix([-0.008, -0.012, 0.015])),
    prepForMerge(
      new THREE.CapsuleGeometry(0.009, 0.026, 4, 8),
      0x9e7d69,
      makeMatrix([0.021, 0.019, -0.01], [Math.PI / 2, 0, 0])
    ),
  ];
  const leftHandMesh = new THREE.Mesh(trackGeo(mergeParts(leftHandParts)), handMat);
  flashPivot.add(leftHandMesh);

  // Subtle volumetric light cone at lens opening pointing along -Z
  const coneLength = 6.8;
  const coneGeo = trackGeo(new THREE.ConeGeometry(1.72, coneLength, 20, 1, true));
  coneGeo.translate(0, -coneLength / 2, 0);
  coneGeo.rotateX(Math.PI / 2);
  const coneMat = trackMat(createVolumetricConeMaterial());
  const volumetricCone = new THREE.Mesh(coneGeo, coneMat);
  volumetricCone.position.set(0, 0, -0.17);
  volumetricCone.renderOrder = 2;
  volumetricCone.frustumCulled = false;
  volumetricCone.visible = false;
  flashPivot.add(volumetricCone);

  // Real Three.js SpotLight mounted forward on camera (no shadow map for 60 FPS)
  const flashlightSpot = new THREE.SpotLight(0xffe9c2, 0, 46, 0.44, 0.55, 1.0);
  flashlightSpot.position.set(-0.14, -0.09, -0.3);
  flashlightSpot.castShadow = false;
  flashlightSpot.visible = false;
  camera.add(flashlightSpot);

  const flashlightTarget = new THREE.Object3D();
  flashlightTarget.position.set(0, -0.03, -15);
  camera.add(flashlightTarget);
  flashlightSpot.target = flashlightTarget;

  // Transient astral pulse halo on left hand (hidden except during [Q] pulse)
  const pulseHaloGeo = trackGeo(new THREE.RingGeometry(0.03, 0.095, 20));
  const pulseHaloMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xd99b43,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const pulseHalo = new THREE.Mesh(pulseHaloGeo, pulseHaloMat);
  pulseHalo.position.set(0, 0.01, -0.18);
  pulseHalo.visible = false;
  flashPivot.add(pulseHalo);

  // =========================================================================
  // RIGHT HAND — FACÃO ENFERRUJADO (3 draw calls intact / +1 when cracked)
  // =========================================================================
  const rightHandRoot = new THREE.Group();
  rightHandRoot.position.set(0.29, -0.24, -0.37);
  rightHandRoot.rotation.set(0.08, 0.14, -0.16);
  root.add(rightHandRoot);

  const rightPivot = new THREE.Group();
  rightHandRoot.add(rightPivot);

  // Merge right sleeve, gripping fist & knuckles (3 -> 1 draw call)
  const rightHandParts = [
    prepForMerge(
      new THREE.CylinderGeometry(0.036, 0.048, 0.26, 12),
      0x272f38,
      makeMatrix([0.028, -0.055, 0.145], [Math.PI / 2 + 0.28, 0.16, -0.08])
    ),
    prepForMerge(new THREE.BoxGeometry(0.06, 0.056, 0.072), 0x26211e, makeMatrix([0, -0.004, 0])),
    prepForMerge(new THREE.BoxGeometry(0.056, 0.02, 0.026), 0x9e7d69, makeMatrix([-0.006, 0.02, -0.028])),
  ];
  const rightHandMesh = new THREE.Mesh(trackGeo(mergeParts(rightHandParts)), handMat);
  rightPivot.add(rightHandMesh);

  // Machete assembly attached to fist
  const macheteGroup = new THREE.Group();
  macheteGroup.position.set(-0.004, 0.015, -0.008);
  macheteGroup.rotation.set(-0.34, 0.12, 0.08);
  rightPivot.add(macheteGroup);

  const hiltMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: wrapTex.map,
      bumpMap: wrapTex.bumpMap,
      bumpScale: 0.005,
      vertexColors: true,
      roughness: 0.8,
      metalness: 0.26,
    })
  );
  const bladeMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: bladeTex.map,
      roughnessMap: bladeTex.roughnessMap,
      bumpMap: bladeTex.bumpMap,
      bumpScale: 0.0035,
      roughness: 0.56,
      metalness: 0.76,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0,
    })
  );

  // Merge handle, pommel, crossguard & collar (4 -> 1 draw call)
  const hiltParts = [
    prepForMerge(new THREE.CylinderGeometry(0.0155, 0.0175, 0.135, 14), 0x5c3e2b, makeMatrix([0, -0.012, 0], null, [0.82, 1, 1.15])),
    prepForMerge(new THREE.CylinderGeometry(0.019, 0.014, 0.018, 12), 0x4b3328, makeMatrix([0, -0.084, 0], null, [0.85, 1, 1.15])),
    prepForMerge(new THREE.BoxGeometry(0.072, 0.011, 0.024), 0x4f3529, makeMatrix([-0.003, 0.058, 0])),
    prepForMerge(new THREE.BoxGeometry(0.04, 0.018, 0.014), 0x473026, makeMatrix([-0.001, 0.068, 0])),
  ];
  const macheteHiltMesh = new THREE.Mesh(trackGeo(mergeParts(hiltParts)), hiltMat);
  macheteGroup.add(macheteHiltMesh);

  // Intact blade group (pivots at collar base for chip tilt)
  const bladePivot = new THREE.Group();
  bladePivot.position.set(0, 0.066, 0);
  macheteGroup.add(bladePivot);

  const bladeMesh = new THREE.Mesh(trackGeo(createMacheteBladeGeometry()), bladeMat);
  bladePivot.add(bladeMesh);

  // Single merged double-sided crack atlas mesh (8 -> 1 draw call; hidden at dur === 5)
  const crackParts = [
    prepForMerge(new THREE.PlaneGeometry(0.048, 0.27), 0xffffff, makeMatrix([-0.003, 0.165, 0.0037])),
    prepForMerge(new THREE.PlaneGeometry(0.048, 0.27), 0xffffff, makeMatrix([-0.003, 0.165, -0.0037], [0, Math.PI, 0])),
  ];
  const crackMat = trackMat(createCrackAtlasMaterial(crackTex));
  const crackMesh = new THREE.Mesh(trackGeo(mergeParts(crackParts)), crackMat);
  crackMesh.visible = false;
  bladePivot.add(crackMesh);

  // Snapped jagged hilt stump shown when hasWeapon && weaponDurability <= 0 (mutually exclusive with bladePivot)
  const stumpMesh = new THREE.Mesh(trackGeo(createSnappedStumpGeometry()), bladeMat);
  stumpMesh.position.set(0, 0.066, 0);
  stumpMesh.visible = false;
  macheteGroup.add(stumpMesh);

  // Transient slash arc ribbon (hidden except during chop window)
  const slashGeo = trackGeo(new THREE.RingGeometry(0.16, 0.34, 16, 1, -0.95, 1.85));
  const slashMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xdbe6f2,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const slashArc = new THREE.Mesh(slashGeo, slashMat);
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
      flashlightSpot.visible = false;
      flashlightSpot.intensity = 0;
      volumetricCone.visible = false;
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

    flashlightSpot.visible = activeSpot;
    flashlightSpot.intensity = activeSpot ? beamFactor * 24.5 : 0;

    volumetricCone.visible = inv.hasFlashlight && beamFactor > 0.015;
    if (volumetricCone.visible) {
      coneMat.uniforms.uIntensity.value = beamFactor;
      coneMat.uniforms.uTime.value = elapsed;
    }

    if (pulseFlash > 0) {
      pulseFlash = Math.max(0, pulseFlash - safeDt * 1.9);
      pulseHalo.visible = pulseFlash > 0.01;
      pulseHaloMat.opacity = pulseFlash * 0.55;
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

    // --- Machete durability visuals (merged crack atlas, chip tilt, broken stump) ---
    const hasBlade = Boolean(inv.hasWeapon && inv.weaponDurability > 0);
    const isBroken = Boolean(inv.hasWeapon && inv.weaponDurability <= 0);
    macheteGroup.visible = inv.hasWeapon || weaponRaise > 0.02;
    bladePivot.visible = hasBlade;
    stumpMesh.visible = isBroken;

    if (hasBlade) {
      const dur = inv.weaponDurability;
      const maxDur = Math.max(1, inv.maxDurability || 5);
      const wear = THREE.MathUtils.clamp((maxDur - dur) / Math.max(1, maxDur - 1), 0, 1);
      const wobble = dur === 1 ? Math.sin(elapsed * 26.0) * 0.012 + Math.cos(elapsed * 41.0) * 0.008 : 0;
      bladePivot.rotation.set(wear * 0.04, 0, wear * 0.09 + wobble);

      const criticalPulse = dur === 1 ? 0.55 + 0.45 * Math.sin(elapsed * 9.5) : 0;
      bladeMat.emissive.setHex(dur === 1 ? 0x6e1819 : 0x000000);
      bladeMat.emissiveIntensity = dur === 1 ? 0.16 * criticalPulse : 0;

      const wearCount = Math.max(0, Math.min(4, maxDur - dur));
      crackMesh.visible = wearCount > 0;
      if (crackMesh.visible) {
        crackMat.uniforms.uWearCount.value = wearCount;
        crackMat.uniforms.uStressGlow.value = dur === 1 ? criticalPulse : dur === 2 ? 0.28 : 0.05;
      }
    } else {
      crackMesh.visible = false;
    }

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
    flashlightSpot.visible = false;
    volumetricCone.visible = false;
    slashArc.visible = false;
    slashMat.opacity = 0;
    pulseHalo.visible = false;
    pulseHaloMat.opacity = 0;
    crackMesh.visible = false;
    bladePivot.rotation.set(0, 0, 0);
    bladeMat.emissiveIntensity = 0;
  }

  function dispose() {
    camera.remove(root);
    camera.remove(flashlightSpot);
    camera.remove(flashlightTarget);
    for (const g of disposables.geometries) g.dispose();
    for (const m of disposables.materials) m.dispose();
    for (const t of disposables.textures) t.dispose();
  }

  return {
    root,
    flashlightSpot,
    flashlightTarget,
    update,
    triggerSwing,
    triggerPulse,
    reset,
    dispose,
  };
}
