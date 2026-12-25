/**
 * Procedural Three.js particle, void pulse echolocation, astral wisp, hit burst,
 * and trauma FOV/roll manager for ECOS DO VAZIO.
 * Budget: max 4 draw calls total, zero external textures, zero per-frame allocations.
 */

import * as THREE from 'three';

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

const AMBIENT_COUNT = 380;
const WISP_TRAIL_COUNT = 18;
const BURST_MAX = 48;
const BOX_XZ = 58.0;
const BOX_Y = 20.0;

export function createFXManager(scene, camera, eventBus) {
  const baseFov = camera && typeof camera.fov === 'number' ? camera.fov : 72;

  // Scratch vectors (zero per-frame allocations)
  const _origin = new THREE.Vector3();
  const _target = new THREE.Vector3();
  const _forward = new THREE.Vector3();
  const _dir = new THREE.Vector3();
  const _ctrl = new THREE.Vector3();
  const _p0 = new THREE.Vector3();
  const _camPos = new THREE.Vector3();

  // State tracking
  let trauma = 0;
  let fovKick = 0;
  let lastFovApplied = baseFov;
  let rollActive = false;

  // Void Pulse ring state
  let pulseActive = false;
  let pulseAge = 0;
  const pulseDuration = 3.2;

  // Guiding astral wisp state
  let wispActive = false;
  let wispAge = 0;
  const wispDuration = 3.6;
  let wispHasTarget = false;

  // --- 1. Ambient Forest Mist / Fireflies / Spores -> Purgatory Ash & Hellfire Embers (1 Draw Call) ---
  const ambientPositions = new Float32Array(AMBIENT_COUNT * 3);
  const ambientSeeds = new Float32Array(AMBIENT_COUNT * 3);
  const ambientScales = new Float32Array(AMBIENT_COUNT);

  for (let i = 0; i < AMBIENT_COUNT; i++) {
    const i3 = i * 3;
    ambientPositions[i3 + 0] = Math.random();
    ambientPositions[i3 + 1] = Math.random();
    ambientPositions[i3 + 2] = Math.random();

    ambientSeeds[i3 + 0] = Math.random(); // phase / type selector
    ambientSeeds[i3 + 1] = Math.random(); // drift freq
    ambientSeeds[i3 + 2] = i / AMBIENT_COUNT; // normalized index for quality density scaling

    ambientScales[i] = 0.55 + Math.random() * 1.15;
  }

  const ambientGeo = new THREE.BufferGeometry();
  ambientGeo.setAttribute('position', new THREE.BufferAttribute(ambientPositions, 3));
  ambientGeo.setAttribute('aSeed', new THREE.BufferAttribute(ambientSeeds, 3));
  ambientGeo.setAttribute('aScale', new THREE.BufferAttribute(ambientScales, 1));

  const ambientMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new THREE.Vector3(0, 1.72, 32) },
      uCorruption: { value: 0 },
      uDensity: { value: 1.0 },
      uPixelRatio: { value: 1.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uPlayerPos;
      uniform float uCorruption;
      uniform float uDensity;
      uniform float uPixelRatio;

      attribute vec3 aSeed;
      attribute float aScale;

      varying float vAlpha;
      varying float vKind;
      varying float vCorruption;
      varying float vFlicker;

      void main() {
        // Density gate for medium/low quality presets
        if (aSeed.z > uDensity) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          return;
        }

        float phase = aSeed.x * 6.2831853;
        float speed = 0.25 + aSeed.y * 0.75;

        // Drift sideways in calm forest; accelerate upward as ash/embers with voidCorruption
        float riseFactor = smoothstep(0.20, 0.90, uCorruption);
        float driftX = uTime * (0.28 + aSeed.y * 0.35) + sin(uTime * speed + phase) * 1.4;
        float driftZ = uTime * (0.14 - aSeed.x * 0.28) + cos(uTime * speed * 0.8 + phase) * 1.4;
        float driftY = uTime * (0.10 + riseFactor * (1.25 + aSeed.y * 1.65)) + sin(uTime * 0.9 + phase) * 0.65;

        vec3 box = vec3(${BOX_XZ.toFixed(1)}, ${BOX_Y.toFixed(1)}, ${BOX_XZ.toFixed(1)});
        vec3 base = position * box + vec3(driftX, driftY, driftZ);

        // Seamless wrap around player position
        vec3 rel = mod(base - uPlayerPos + box * 0.5, box) - box * 0.5;
        vec3 worldPos = uPlayerPos + rel;
        // Keep particles mostly above ground plane height around player
        worldPos.y = uPlayerPos.y - 2.2 + mod(base.y - (uPlayerPos.y - 2.2), box.y);

        vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
        float dist = length(mvPosition.xyz);

        // Edge fade so toroidal wrap is invisible, plus near-lens fade
        float edgeXZ = length(rel.xz) / (box.x * 0.48);
        float edgeFade = 1.0 - smoothstep(0.55, 1.0, edgeXZ);
        float nearFade = smoothstep(0.8, 2.8, dist);
        float heightFade = smoothstep(0.0, 0.14, (worldPos.y - (uPlayerPos.y - 2.2)) / box.y)
                         * (1.0 - smoothstep(0.82, 1.0, (worldPos.y - (uPlayerPos.y - 2.2)) / box.y));

        vKind = aSeed.x;
        vCorruption = riseFactor;
        vFlicker = 0.55 + 0.45 * sin(uTime * (2.6 + aSeed.y * 5.2) + phase * 3.0);

        // Wisp particles are larger & softer; ash/embers & fireflies are crisper
        float isWisp = step(0.62, aSeed.x);
        float sizeCalm = mix(34.0, 145.0, isWisp) * aScale;
        float sizeEmber = mix(28.0, 70.0, isWisp) * aScale;
        float baseSize = mix(sizeCalm, sizeEmber, riseFactor);

        gl_PointSize = clamp((baseSize * uPixelRatio) / max(1.0, dist * 0.65), 2.0, 96.0);
        gl_Position = projectionMatrix * mvPosition;
        vAlpha = edgeFade * nearFade * heightFade * mix(0.65, 0.92, riseFactor);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      varying float vKind;
      varying float vCorruption;
      varying float vFlicker;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;

        // Forest palette: cold moonlit mist wisps + subtle woodland firefly/spores
        float isWisp = step(0.62, vKind);
        float isFirefly = step(0.32, vKind) * (1.0 - isWisp);
        float soft = pow(clamp(1.0 - r * 2.0, 0.0, 1.0), isWisp > 0.5 ? 2.4 : 1.7);
        float core = exp(-r * r * 26.0);

        vec3 mistCol = vec3(0.56, 0.68, 0.82);
        vec3 sporeCol = vec3(0.76, 0.82, 0.68);
        vec3 fireflyCol = vec3(0.95, 0.82, 0.45);
        vec3 calmCol = mix(sporeCol, mix(fireflyCol, mistCol, isWisp), max(isWisp, isFirefly));
        float calmAlpha = mix(0.28, 0.14, isWisp) * soft + isFirefly * core * 0.45 * vFlicker;

        // Purgatory / Void palette: upward-drifting pale ash & glowing amber-crimson embers
        float isEmber = step(0.38, vKind);
        vec3 ashCol = vec3(0.46, 0.41, 0.37);
        vec3 amberCol = vec3(1.0, 0.56, 0.18);
        vec3 crimsonCol = vec3(0.92, 0.24, 0.12);
        vec3 emberCol = mix(crimsonCol, amberCol, smoothstep(0.0, 0.45, 1.0 - r * 2.0));
        vec3 hellCol = mix(ashCol, emberCol, isEmber);
        float hellAlpha = mix(0.26 * soft, (0.35 * soft + 0.72 * core) * vFlicker, isEmber);

        vec3 finalColor = mix(calmCol, hellCol, vCorruption);
        float finalAlpha = mix(calmAlpha, hellAlpha, vCorruption) * vAlpha;

        if (finalAlpha < 0.005) discard;
        gl_FragColor = vec4(finalColor, finalAlpha);
      }
    `,
  });

  const ambientPoints = new THREE.Points(ambientGeo, ambientMat);
  ambientPoints.frustumCulled = false;
  ambientPoints.renderOrder = 4;
  scene.add(ambientPoints);

  // --- 2. Void Pulse [Q] Expanding Echolocation Ring (1 Draw Call) ---
  const pulseGeo = new THREE.PlaneGeometry(2, 2, 1, 1);
  pulseGeo.rotateX(-Math.PI / 2);

  const pulseMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uProgress: { value: 0 },
      uCorruption: { value: 0 },
      uFade: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uProgress;
      uniform float uCorruption;
      uniform float uFade;
      varying vec2 vUv;

      void main() {
        float dist = length(vUv);
        if (dist > 1.0) discard;

        // Leading razor ring + two subtle harmonic sonar echoes
        float lead = exp(-pow((dist - uProgress) * 30.0, 2.0));
        float echo1 = exp(-pow((dist - (uProgress - 0.12)) * 22.0, 2.0)) * 0.45 * step(0.12, uProgress);
        float echo2 = exp(-pow((dist - (uProgress - 0.24)) * 18.0, 2.0)) * 0.22 * step(0.24, uProgress);
        float wash = smoothstep(uProgress - 0.16, uProgress, dist) * (1.0 - step(uProgress, dist)) * 0.12;

        float intensity = (lead + echo1 + echo2 + wash) * uFade;
        if (intensity < 0.005) discard;

        vec3 silver = vec3(0.72, 0.85, 1.0);
        vec3 amber = vec3(0.95, 0.68, 0.30);
        vec3 col = mix(silver, amber, uCorruption * 0.65);

        gl_FragColor = vec4(col, clamp(intensity, 0.0, 0.82));
      }
    `,
  });

  const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
  pulseMesh.visible = false;
  pulseMesh.frustumCulled = false;
  pulseMesh.renderOrder = 8;
  scene.add(pulseMesh);

  // --- 3. Guiding Astral Wisp + Flowing Trail (1 Draw Call) ---
  const wispPos = new Float32Array(WISP_TRAIL_COUNT * 3);
  const wispSize = new Float32Array(WISP_TRAIL_COUNT);
  const wispAlphaAttr = new Float32Array(WISP_TRAIL_COUNT);
  for (let i = 0; i < WISP_TRAIL_COUNT; i++) {
    const f = 1 - i / (WISP_TRAIL_COUNT - 1);
    wispSize[i] = i === 0 ? 44.0 : 12.0 + f * 22.0;
    wispAlphaAttr[i] = i === 0 ? 1.0 : Math.pow(f, 1.55) * 0.72;
  }

  const wispGeo = new THREE.BufferGeometry();
  wispGeo.setAttribute('position', new THREE.BufferAttribute(wispPos, 3));
  wispGeo.setAttribute('aSize', new THREE.BufferAttribute(wispSize, 1));
  wispGeo.setAttribute('aAlpha', new THREE.BufferAttribute(wispAlphaAttr, 1));

  const wispMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uGlobalAlpha: { value: 0 },
      uPixelRatio: { value: 1.0 },
      uColor: { value: new THREE.Color(0x9ec8ff) },
      uTipColor: { value: new THREE.Color(0xf2c879) },
    },
    vertexShader: /* glsl */ `
      uniform float uGlobalAlpha;
      uniform float uPixelRatio;
      attribute float aSize;
      attribute float aAlpha;
      varying float vAlpha;
      varying float vHead;

      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, length(mv.xyz));
        gl_PointSize = clamp((aSize * uPixelRatio) / (dist * 0.25 + 1.0), 3.0, 64.0);
        gl_Position = projectionMatrix * mv;
        vAlpha = aAlpha * uGlobalAlpha;
        vHead = clamp((aAlpha - 0.75) * 4.0, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform vec3 uTipColor;
      varying float vAlpha;
      varying float vHead;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        float glow = exp(-r * r * 14.0);
        float core = exp(-r * r * 42.0);
        vec3 col = mix(uColor, uTipColor, clamp(vHead + core * 0.55, 0.0, 1.0));
        gl_FragColor = vec4(col, (glow * 0.72 + core * 0.65) * vAlpha);
      }
    `,
  });

  const wispPoints = new THREE.Points(wispGeo, wispMat);
  wispPoints.visible = false;
  wispPoints.frustumCulled = false;
  wispPoints.renderOrder = 9;
  scene.add(wispPoints);

  // --- 4. Pooled Hit Sparks / Shatter Debris / Portal Burst (1 Draw Call) ---
  const burstPositions = new Float32Array(BURST_MAX * 3);
  const burstVelocities = new Float32Array(BURST_MAX * 3);
  const burstColors = new Float32Array(BURST_MAX * 3);
  const burstLife = new Float32Array(BURST_MAX);
  const burstMaxLife = new Float32Array(BURST_MAX);
  const burstSizes = new Float32Array(BURST_MAX);
  const burstAlpha = new Float32Array(BURST_MAX);
  let burstCursor = 0;
  let burstActiveCount = 0;

  const burstGeo = new THREE.BufferGeometry();
  burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPositions, 3));
  burstGeo.setAttribute('aColor', new THREE.BufferAttribute(burstColors, 3));
  burstGeo.setAttribute('aSize', new THREE.BufferAttribute(burstSizes, 1));
  burstGeo.setAttribute('aAlpha', new THREE.BufferAttribute(burstAlpha, 1));

  const burstMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uPixelRatio: { value: 1.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uPixelRatio;
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aAlpha;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        if (aAlpha <= 0.004) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          return;
        }
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float dist = max(0.6, length(mv.xyz));
        gl_PointSize = clamp((aSize * uPixelRatio) / dist, 2.0, 42.0);
        gl_Position = projectionMatrix * mv;
        vColor = aColor;
        vAlpha = aAlpha;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        float glow = pow(clamp(1.0 - r * 2.0, 0.0, 1.0), 1.8);
        gl_FragColor = vec4(vColor, glow * vAlpha);
      }
    `,
  });

  const burstPoints = new THREE.Points(burstGeo, burstMat);
  burstPoints.visible = false;
  burstPoints.frustumCulled = false;
  burstPoints.renderOrder = 7;
  scene.add(burstPoints);

  function spawnBurst(x, y, z, count, r1, g1, b1, r2, g2, b2, speed, size, lifeBase) {
    for (let i = 0; i < count; i++) {
      const idx = burstCursor;
      burstCursor = (burstCursor + 1) % BURST_MAX;
      const i3 = idx * 3;

      burstPositions[i3 + 0] = x + (Math.random() - 0.5) * 0.25;
      burstPositions[i3 + 1] = y + (Math.random() - 0.5) * 0.25;
      burstPositions[i3 + 2] = z + (Math.random() - 0.5) * 0.25;

      const theta = Math.random() * Math.PI * 2;
      const up = 0.15 + Math.random() * 0.85;
      const spd = speed * (0.45 + Math.random() * 0.75);
      burstVelocities[i3 + 0] = Math.cos(theta) * spd;
      burstVelocities[i3 + 1] = up * spd;
      burstVelocities[i3 + 2] = Math.sin(theta) * spd;

      const t = Math.random();
      burstColors[i3 + 0] = r1 + (r2 - r1) * t;
      burstColors[i3 + 1] = g1 + (g2 - g1) * t;
      burstColors[i3 + 2] = b1 + (b2 - b1) * t;

      const l = lifeBase * (0.65 + Math.random() * 0.65);
      burstLife[idx] = l;
      burstMaxLife[idx] = l;
      burstSizes[idx] = size * (0.7 + Math.random() * 0.7);
      burstAlpha[idx] = 1.0;
    }
    burstActiveCount = Math.min(BURST_MAX, burstActiveCount + count);
    burstPoints.visible = true;
    burstGeo.attributes.position.needsUpdate = true;
    burstGeo.attributes.aColor.needsUpdate = true;
    burstGeo.attributes.aSize.needsUpdate = true;
    burstGeo.attributes.aAlpha.needsUpdate = true;
  }

  function addTrauma(amount) {
    trauma = clamp(trauma + (amount || 0), 0, 1);
  }

  function triggerPulseWave(origin, targetPos) {
    const ox = origin && typeof origin.x === 'number' ? origin.x : camera.position.x;
    const oy = origin && typeof origin.y === 'number' ? origin.y : camera.position.y - 1.0;
    const oz = origin && typeof origin.z === 'number' ? origin.z : camera.position.z;

    _origin.set(ox, oy, oz);
    pulseMesh.position.set(ox, oy + 0.35, oz);
    pulseMesh.scale.set(1, 1, 1);
    pulseMesh.visible = true;
    pulseActive = true;
    pulseAge = 0;

    if (targetPos && typeof targetPos.x === 'number' && typeof targetPos.z === 'number') {
      _p0.set(ox, oy + 1.15, oz);
      const tx = targetPos.x;
      const tz = targetPos.z;
      const ty = typeof targetPos.y === 'number' ? targetPos.y + 1.2 : oy + 1.2;
      _dir.set(tx - ox, ty - _p0.y, tz - oz);
      const dist = _dir.length();
      // Fly cleanly toward target (or cap guiding arc at 34m so it reads crisply in fog)
      const travelDist = Math.min(dist, 34);
      if (dist > 0.5) {
        _dir.multiplyScalar(travelDist / dist);
      }
      _target.copy(_p0).add(_dir);
      _ctrl.copy(_p0).lerp(_target, 0.5);
      _ctrl.y += 3.0 + Math.min(4.0, travelDist * 0.08);
      wispHasTarget = true;
      wispActive = true;
      wispAge = 0;
      wispPoints.visible = true;
    } else {
      wispHasTarget = false;
      wispActive = false;
      wispPoints.visible = false;
    }
  }

  function evalWispBezier(t, out) {
    const omt = 1 - t;
    out.x = omt * omt * _p0.x + 2 * omt * t * _ctrl.x + t * t * _target.x;
    out.y = omt * omt * _p0.y + 2 * omt * t * _ctrl.y + t * t * _target.y;
    out.z = omt * omt * _p0.z + 2 * omt * t * _ctrl.z + t * t * _target.z;
  }

  // EventBus subscriptions
  const listeners = [];
  function subscribe(ev, fn) {
    if (!eventBus || typeof eventBus.on !== 'function') return;
    eventBus.on(ev, fn);
    listeners.push([ev, fn]);
  }

  subscribe('void:pulse', (data) => {
    triggerPulseWave(data?.origin, data?.targetPos);
    addTrauma(0.28);
  });

  subscribe('weapon:hit', (data) => {
    const res = data?.result || data;
    const parried = Boolean(res?.parried);
    const pt = res?.point;
    let hx;
    let hy;
    let hz;
    if (pt && typeof pt.x === 'number') {
      hx = pt.x;
      hy = typeof pt.y === 'number' ? pt.y : camera.position.y;
      hz = pt.z;
    } else {
      camera.getWorldPosition(_camPos);
      camera.getWorldDirection(_forward);
      hx = _camPos.x + _forward.x * 1.9;
      hy = _camPos.y + _forward.y * 1.9;
      hz = _camPos.z + _forward.z * 1.9;
    }

    if (parried) {
      spawnBurst(hx, hy, hz, 24, 1.0, 0.88, 0.45, 1.0, 0.98, 0.85, 6.2, 26, 0.52);
      addTrauma(0.46);
    } else {
      spawnBurst(hx, hy, hz, 16, 0.95, 0.36, 0.16, 0.72, 0.12, 0.12, 4.8, 20, 0.42);
      addTrauma(0.32);
    }
  });

  subscribe('weapon:broken', () => {
    camera.getWorldPosition(_camPos);
    camera.getWorldDirection(_forward);
    spawnBurst(
      _camPos.x + _forward.x * 0.95,
      _camPos.y + _forward.y * 0.95 - 0.15,
      _camPos.z + _forward.z * 0.95,
      26,
      0.82, 0.86, 0.92,
      0.95, 0.42, 0.18,
      4.2,
      24,
      0.72
    );
    addTrauma(0.65);
  });

  subscribe('player:damage', () => {
    camera.getWorldPosition(_camPos);
    camera.getWorldDirection(_forward);
    spawnBurst(
      _camPos.x + _forward.x * 0.7,
      _camPos.y + _forward.y * 0.7,
      _camPos.z + _forward.z * 0.7,
      14,
      0.78, 0.12, 0.12,
      0.45, 0.04, 0.04,
      2.6,
      28,
      0.42
    );
    addTrauma(0.75);
  });

  subscribe('portal:opened', (data) => {
    const px = typeof data?.x === 'number' ? data.x : 0;
    const pz = typeof data?.z === 'number' ? data.z : -24;
    spawnBurst(px, 3.2, pz, 38, 1.0, 0.74, 0.28, 0.82, 0.22, 0.18, 9.5, 42, 1.35);
    addTrauma(0.55);
  });

  subscribe('void:phase', (data) => {
    const idx = data?.index ?? 0;
    addTrauma(0.22 + idx * 0.07);
  });

  function update(dt, elapsed, state, playerPos) {
    const safeDt = clamp(dt || 0.016, 0.001, 0.05);
    const t = elapsed || 0;
    const corruption = clamp(state?.progression?.voidCorruption ?? 0, 0, 1);
    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.75) : 1;

    // Quality density scale
    let density = 1.0;
    if (state?.quality === 'medium') density = 0.65;
    else if (state?.quality === 'low') density = 0.35;

    // 1. Update ambient mist/ash/ember shader uniforms (0 CPU loops)
    ambientMat.uniforms.uTime.value = t;
    ambientMat.uniforms.uCorruption.value = corruption;
    ambientMat.uniforms.uDensity.value = density;
    ambientMat.uniforms.uPixelRatio.value = dpr;
    if (playerPos) {
      ambientMat.uniforms.uPlayerPos.value.set(
        playerPos.x,
        typeof playerPos.y === 'number' ? playerPos.y : 1.72,
        playerPos.z
      );
    } else if (camera) {
      ambientMat.uniforms.uPlayerPos.value.copy(camera.position);
    }

    // 2. Update expanding Void Pulse ring
    if (pulseActive) {
      pulseAge += safeDt;
      const p = clamp(pulseAge / pulseDuration, 0, 1);
      const radius = 1.5 + Math.pow(p, 0.72) * 72.0;
      pulseMesh.scale.set(radius, 1, radius);
      pulseMat.uniforms.uProgress.value = clamp(p * 1.15, 0, 1);
      pulseMat.uniforms.uCorruption.value = corruption;
      pulseMat.uniforms.uFade.value = p < 0.12 ? p / 0.12 : Math.pow(1 - (p - 0.12) / 0.88, 1.45);
      if (pulseAge >= pulseDuration) {
        pulseActive = false;
        pulseMesh.visible = false;
      }
    }

    // 3. Update guiding astral wisp flying toward nearest shard / portal
    if (wispActive && wispHasTarget) {
      wispAge += safeDt;
      const life = clamp(wispAge / wispDuration, 0, 1);
      const headT = clamp(Math.pow(life / 0.72, 0.82), 0, 1);
      const wispAttr = wispGeo.attributes.position;

      for (let i = 0; i < WISP_TRAIL_COUNT; i++) {
        const lag = i * 0.028;
        const sampleT = clamp(headT - lag, 0, 1);
        evalWispBezier(sampleT, _dir);
        const wobble = Math.sin(t * 7.5 - i * 0.55) * 0.16 * (1 - life * 0.4);
        const bob = Math.cos(t * 5.2 - i * 0.4) * 0.14;
        const i3 = i * 3;
        wispPos[i3 + 0] = _dir.x + wobble;
        wispPos[i3 + 1] = _dir.y + bob + (life > 0.72 ? Math.sin((life - 0.72) * 14.0) * 0.25 : 0);
        wispPos[i3 + 2] = _dir.z - wobble * 0.6;
      }
      wispAttr.needsUpdate = true;

      const fade = life < 0.1 ? life / 0.1 : life > 0.76 ? 1 - (life - 0.76) / 0.24 : 1.0;
      wispMat.uniforms.uGlobalAlpha.value = clamp(fade, 0, 1);
      wispMat.uniforms.uPixelRatio.value = dpr;
      if (state?.progression?.portalOpen) {
        wispMat.uniforms.uColor.value.setHex(0xe89c3d);
        wispMat.uniforms.uTipColor.value.setHex(0xfff0c2);
      } else {
        wispMat.uniforms.uColor.value.setHex(0x9ec8ff);
        wispMat.uniforms.uTipColor.value.setHex(0xf2c879);
      }

      if (wispAge >= wispDuration) {
        wispActive = false;
        wispPoints.visible = false;
      }
    }

    // 4. Update pooled burst particles
    if (burstActiveCount > 0) {
      burstMat.uniforms.uPixelRatio.value = dpr;
      let alive = 0;
      const drag = Math.exp(-safeDt * 2.8);
      for (let i = 0; i < BURST_MAX; i++) {
        if (burstLife[i] <= 0) {
          burstAlpha[i] = 0;
          continue;
        }
        burstLife[i] -= safeDt;
        if (burstLife[i] <= 0) {
          burstLife[i] = 0;
          burstAlpha[i] = 0;
          continue;
        }
        alive++;
        const i3 = i * 3;
        burstVelocities[i3 + 0] *= drag;
        burstVelocities[i3 + 1] = burstVelocities[i3 + 1] * drag - 6.8 * safeDt;
        burstVelocities[i3 + 2] *= drag;
        burstPositions[i3 + 0] += burstVelocities[i3 + 0] * safeDt;
        burstPositions[i3 + 1] += burstVelocities[i3 + 1] * safeDt;
        burstPositions[i3 + 2] += burstVelocities[i3 + 2] * safeDt;
        burstAlpha[i] = clamp(burstLife[i] / Math.max(0.05, burstMaxLife[i]), 0, 1);
      }
      burstActiveCount = alive;
      burstGeo.attributes.position.needsUpdate = true;
      burstGeo.attributes.aAlpha.needsUpdate = true;
      if (alive === 0) {
        burstPoints.visible = false;
      }
    }

    // 5. Screen trauma decay -> safe FOV kick + tiny roll kick (returns cleanly to exact base values)
    const playing = !state || state.screen === 'playing';
    if (trauma > 0) {
      trauma = Math.max(0, trauma - safeDt * 1.65);
    }
    const shake = trauma * trauma;
    const targetFovKick = playing ? shake * 5.2 + (pulseActive && pulseAge < 0.8 ? Math.sin((pulseAge / 0.8) * Math.PI) * 2.6 : 0) : 0;
    fovKick += (targetFovKick - fovKick) * Math.min(1, safeDt * 14);

    if (camera) {
      const desiredFov = baseFov + fovKick;
      if (Math.abs(desiredFov - lastFovApplied) > 0.02) {
        camera.fov = desiredFov;
        lastFovApplied = desiredFov;
        if (typeof camera.updateProjectionMatrix === 'function') {
          camera.updateProjectionMatrix();
        }
      } else if (Math.abs(fovKick) <= 0.02 && lastFovApplied !== baseFov) {
        camera.fov = baseFov;
        lastFovApplied = baseFov;
        if (typeof camera.updateProjectionMatrix === 'function') {
          camera.updateProjectionMatrix();
        }
      }

      if (playing && shake > 0.001) {
        camera.rotation.z = Math.sin(t * 47.0) * shake * 0.028;
        rollActive = true;
      } else if (rollActive) {
        camera.rotation.z = 0;
        rollActive = false;
      }
    }
  }

  function reset() {
    trauma = 0;
    fovKick = 0;
    pulseActive = false;
    pulseAge = 0;
    pulseMesh.visible = false;
    wispActive = false;
    wispAge = 0;
    wispHasTarget = false;
    wispPoints.visible = false;

    for (let i = 0; i < BURST_MAX; i++) {
      burstLife[i] = 0;
      burstAlpha[i] = 0;
    }
    burstActiveCount = 0;
    burstPoints.visible = false;
    burstGeo.attributes.aAlpha.needsUpdate = true;

    ambientMat.uniforms.uCorruption.value = 0;
    pulseMat.uniforms.uCorruption.value = 0;

    if (camera) {
      camera.fov = baseFov;
      lastFovApplied = baseFov;
      if (typeof camera.updateProjectionMatrix === 'function') {
        camera.updateProjectionMatrix();
      }
      camera.rotation.z = 0;
      rollActive = false;
    }
  }

  function dispose() {
    for (let i = 0; i < listeners.length; i++) {
      const [ev, fn] = listeners[i];
      if (eventBus && typeof eventBus.off === 'function') {
        eventBus.off(ev, fn);
      }
    }
    listeners.length = 0;

    scene.remove(ambientPoints);
    scene.remove(pulseMesh);
    scene.remove(wispPoints);
    scene.remove(burstPoints);

    ambientGeo.dispose();
    ambientMat.dispose();
    pulseGeo.dispose();
    pulseMat.dispose();
    wispGeo.dispose();
    wispMat.dispose();
    burstGeo.dispose();
    burstMat.dispose();
  }

  return {
    update,
    triggerPulseWave,
    addTrauma,
    reset,
    dispose,
  };
}
