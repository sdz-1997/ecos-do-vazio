import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
import { createCreatureModel } from './models.js';

const WORLD_BOUND = (CONFIG.WORLD_HALF || 135) - 4.5;
const CABIN_X = CONFIG.CABIN_POS?.x ?? 0;
const CABIN_Z = CONFIG.CABIN_POS?.z ?? 10;
const SPAWN_X = CONFIG.SPAWN_POS?.x ?? 0;
const SPAWN_Z = CONFIG.SPAWN_POS?.z ?? 32;
const PORTAL_X = CONFIG.PORTAL_POS?.x ?? 0;
const PORTAL_Z = CONFIG.PORTAL_POS?.z ?? -24;

// Cabin exclusion box (slightly padded beyond 7m x 6m walls so creatures never clip inside)
const CABIN_MIN_X = CABIN_X - 4.25;
const CABIN_MAX_X = CABIN_X + 4.25;
const CABIN_MIN_Z = CABIN_Z - 3.75;
const CABIN_MAX_Z = CABIN_Z + 3.75;

/** What the death screen says, by who did it. */
const LAST_WORDS = {
  slender: 'Você olhou tempo demais.',
  rake: 'Ele já estava embaixo de você.',
  siren: 'A voz parecia de alguém que você conhecia.',
  smile: 'Ele ouviu você correndo.',
  eyeless: 'Ele não precisa enxergar.',
};

const TYPE_SPECS = {
  slender: {
    name: 'O Homem Esguio',
    height: 3.4,
    radius: 0.55,
    hp: 100,
    patrolSpeed: 1.5,
    stalkSpeed: 2.35,
    chaseSpeed: 3.85,
    fleeSpeed: 5.8,
    detectRadius: 27,
    chaseRadius: 15,
    attackReach: 2.35,
    windupDuration: 0.85,
    attackCooldown: 2.2,
    damage: 20,
    noiseMult: 1.0,
    maxVisibleDist: 138,
  },
  rake: {
    name: 'O Rastreador Pálido',
    height: 1.35,
    radius: 0.62,
    hp: 80,
    patrolSpeed: 2.2,
    stalkSpeed: 3.6,
    chaseSpeed: 5.65,
    fleeSpeed: 7.4,
    detectRadius: 23,
    chaseRadius: 16,
    attackReach: 2.2,
    windupDuration: 0.65,
    attackCooldown: 1.65,
    damage: 16,
    noiseMult: 1.25,
    maxVisibleDist: 120,
  },
  siren: {
    name: 'Titã das Sirenes',
    height: 7.5,
    radius: 1.05,
    hp: 160,
    patrolSpeed: 1.65,
    stalkSpeed: 2.3,
    chaseSpeed: 3.55,
    fleeSpeed: 4.8,
    detectRadius: 31,
    chaseRadius: 19,
    attackReach: 3.1,
    windupDuration: 0.95,
    attackCooldown: 2.45,
    damage: 26,
    noiseMult: 1.15,
    maxVisibleDist: 170,
  },
  smile: {
    name: 'O Sorridente',
    height: 2.05,
    radius: 0.5,
    hp: 75,
    patrolSpeed: 1.9,
    stalkSpeed: 3.2,
    chaseSpeed: 5.2,
    fleeSpeed: 6.8,
    detectRadius: 21,
    chaseRadius: 15,
    attackReach: 2.05,
    windupDuration: 0.6,
    attackCooldown: 1.6,
    damage: 14,
    noiseMult: 1.8, // Highly attracted to sprint noise
    maxVisibleDist: 120,
  },
  eyeless: {
    name: 'Observador sem Olhos',
    height: 2.15,
    radius: 0.52,
    hp: 90,
    patrolSpeed: 1.75,
    stalkSpeed: 2.8,
    chaseSpeed: 4.75,
    fleeSpeed: 6.2,
    detectRadius: 24,
    chaseRadius: 14,
    attackReach: 2.15,
    windupDuration: 0.72,
    attackCooldown: 1.85,
    damage: 18,
    noiseMult: 1.15,
    maxVisibleDist: 125,
  },
};

// 13 handcrafted forest spawns: 3 slender, 3 rake, 2 siren, 3 smile, 2 eyeless.
// Every spawn is guaranteed >= 42m from SPAWN_POS (0,32) and >= 30m from CABIN_POS (0,10).
const INITIAL_SPAWNS = [
  { id: 'slender_0', type: 'slender', x: -42, z: 4 },
  { id: 'slender_1', type: 'slender', x: 48, z: -48 },
  { id: 'slender_2', type: 'slender', x: -72, z: -62 },

  { id: 'rake_0', type: 'rake', x: 46, z: 28 },
  { id: 'rake_1', type: 'rake', x: -54, z: -22 },
  { id: 'rake_2', type: 'rake', x: 22, z: -88 },

  { id: 'siren_0', type: 'siren', x: -66, z: 22 },
  { id: 'siren_1', type: 'siren', x: 74, z: -68 },

  { id: 'smile_0', type: 'smile', x: -28, z: 76 },
  { id: 'smile_1', type: 'smile', x: 56, z: 62 },
  { id: 'smile_2', type: 'smile', x: -18, z: -58 },

  { id: 'eyeless_0', type: 'eyeless', x: 42, z: -8 },
  { id: 'eyeless_1', type: 'eyeless', x: -84, z: 62 },
];

// Reusable scratch state (zero per-frame heap allocations)
const _convIndices = new Int16Array(5);
const _convDists = new Float32Array(5);

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function lerpAngle(curr, target, t) {
  const diff = wrapAngle(target - curr);
  return curr + diff * clamp(t, 0, 1);
}

/**
 * Deterministic lightweight hash for patrol/teleport offsets without Math.random churn.
 */
function seededRand(seed) {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/**
 * Enforces creature initial spawn fairness: >= 38m from spawn and >= 24m from cabin.
 */
function sanitizeSpawn(x, z) {
  let sx = x;
  let sz = z;

  const dxS = sx - SPAWN_X;
  const dzS = sz - SPAWN_Z;
  const dS = Math.hypot(dxS, dzS);
  if (dS < 40) {
    const inv = dS > 0.001 ? 1 / dS : 1;
    const nx = dS > 0.001 ? dxS * inv : 1;
    const nz = dS > 0.001 ? dzS * inv : 0;
    sx = SPAWN_X + nx * 42;
    sz = SPAWN_Z + nz * 42;
  }

  const dxC = sx - CABIN_X;
  const dzC = sz - CABIN_Z;
  const dC = Math.hypot(dxC, dzC);
  if (dC < 26) {
    const inv = dC > 0.001 ? 1 / dC : 1;
    const nx = dC > 0.001 ? dxC * inv : 1;
    const nz = dC > 0.001 ? dzC * inv : 0;
    sx = CABIN_X + nx * 28;
    sz = CABIN_Z + nz * 28;
  }

  return {
    x: clamp(sx, -WORLD_BOUND, WORLD_BOUND),
    z: clamp(sz, -WORLD_BOUND, WORLD_BOUND),
  };
}

/**
 * Creates and manages all 13 procedural horror creatures, their AI state machines,
 * cabin shelter awareness, stealth detection, Slender dread, Siren rumble, Void Pulse reveal,
 * Final Convergence rush, and melee parry/repel combat.
 */
export function createCreatureManager(scene, world, eventBus) {
  const creatures = [];

  function getGroundY(x, z) {
    if (world && typeof world.getHeightAt === 'function') {
      const h = world.getHeightAt(x, z);
      return Number.isFinite(h) ? h : 0;
    }
    return 0;
  }

  function isPlayerInCabin(px, pz) {
    if (world && typeof world.isInsideCabin === 'function') {
      return Boolean(world.isInsideCabin(px, pz));
    }
    return Math.abs(px - CABIN_X) < 3.4 && pz > CABIN_Z - 2.9 && pz < CABIN_Z + 2.9;
  }

  /**
   * Resolves a creature's XZ position against cabin exclusion box, world.colliders,
   * and outer world ridge boundary. Zero allocations.
   */
  function resolveCollisions(c) {
    const r = c.radius;

    // 1. Clamp inside perimeter boundary
    c.x = clamp(c.x, -WORLD_BOUND + r, WORLD_BOUND - r);
    c.z = clamp(c.z, -WORLD_BOUND + r, WORLD_BOUND - r);

    // 2. Hard cabin box exclusion (prevents clipping inside walls/doorway during knockback or stalk)
    if (
      c.x > CABIN_MIN_X - r &&
      c.x < CABIN_MAX_X + r &&
      c.z > CABIN_MIN_Z - r &&
      c.z < CABIN_MAX_Z + r
    ) {
      const pushLeft = c.x - (CABIN_MIN_X - r);
      const pushRight = CABIN_MAX_X + r - c.x;
      const pushNorth = c.z - (CABIN_MIN_Z - r);
      const pushSouth = CABIN_MAX_Z + r - c.z;
      const minPush = Math.min(pushLeft, pushRight, pushNorth, pushSouth);
      if (minPush === pushLeft) c.x = CABIN_MIN_X - r;
      else if (minPush === pushRight) c.x = CABIN_MAX_X + r;
      else if (minPush === pushNorth) c.z = CABIN_MIN_Z - r;
      else c.z = CABIN_MAX_Z + r;
    }

    // 3. World colliders (trees, boulders, pedestals, walls)
    const colliders = world && world.colliders;
    if (!colliders) return;
    const len = colliders.length;
    for (let i = 0; i < len; i++) {
      const col = colliders[i];
      if (!col) continue;
      if (col.type === 'cylinder') {
        const dx = c.x - col.x;
        const dz = c.z - col.z;
        const minD = r + (col.r || 0.5);
        const distSq = dx * dx + dz * dz;
        if (distSq < minD * minD) {
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const push = (minD - dist) / dist;
            c.x += dx * push;
            c.z += dz * push;
          } else {
            c.x += minD;
          }
        }
      } else if (col.type === 'box') {
        const closestX = clamp(c.x, col.minX, col.maxX);
        const closestZ = clamp(c.z, col.minZ, col.maxZ);
        const dx = c.x - closestX;
        const dz = c.z - closestZ;
        const distSq = dx * dx + dz * dz;
        if (distSq < r * r) {
          if (distSq > 0.00001) {
            const dist = Math.sqrt(distSq);
            const push = (r - dist) / dist;
            c.x += dx * push;
            c.z += dz * push;
          } else {
            // Inside box fallback: eject out nearest edge
            const dl = Math.abs(c.x - col.minX);
            const dr = Math.abs(col.maxX - c.x);
            const dn = Math.abs(c.z - col.minZ);
            const ds = Math.abs(col.maxZ - c.z);
            const m = Math.min(dl, dr, dn, ds);
            if (m === dl) c.x = col.minX - r;
            else if (m === dr) c.x = col.maxX + r;
            else if (m === dn) c.z = col.minZ - r;
            else c.z = col.maxZ + r;
          }
        }
      }
    }
  }

  function pickNextPatrolPoint(c, seed) {
    const angle = seededRand(seed) * Math.PI * 2;
    const radius = 10 + seededRand(seed + 19.3) * 18;
    let tx = c._homeX + Math.cos(angle) * radius;
    let tz = c._homeZ + Math.sin(angle) * radius;
    tx = clamp(tx, -WORLD_BOUND + 6, WORLD_BOUND - 6);
    tz = clamp(tz, -WORLD_BOUND + 6, WORLD_BOUND - 6);

    // Keep patrol waypoints outside cabin clearing
    if (Math.hypot(tx - CABIN_X, tz - CABIN_Z) < 16) {
      const a = Math.atan2(tz - CABIN_Z, tx - CABIN_X);
      tx = CABIN_X + Math.cos(a) * 18;
      tz = CABIN_Z + Math.sin(a) * 18;
    }
    c._patrolTargetX = tx;
    c._patrolTargetZ = tz;
    c._patrolWait = 1.0 + seededRand(seed + 7.7) * 2.4;
  }

  // Build all 13 creature instances
  for (let i = 0; i < INITIAL_SPAWNS.length; i++) {
    const def = INITIAL_SPAWNS[i];
    const spec = TYPE_SPECS[def.type];
    const pos = sanitizeSpawn(def.x, def.z);
    const model = createCreatureModel(def.type);
    const y = getGroundY(pos.x, pos.z);

    model.root.position.set(pos.x, y, pos.z);
    model.root.name = def.id;
    scene.add(model.root);

    const c = {
      id: def.id,
      type: def.type,
      name: spec.name,
      state: 'PATROL',
      x: pos.x,
      y,
      z: pos.z,
      hp: spec.hp,
      maxHp: spec.hp,
      radius: spec.radius,
      height: spec.height,
      revealedTimer: 0,
      staggerTimer: 0,
      fleeTimer: 0,
      attackCooldown: 0,
      windupTimer: 0,
      isWindingUp: false,
      distanceToPlayer: Math.hypot(pos.x - SPAWN_X, pos.z - SPAWN_Z),
      mesh: model.root,

      // Internal state fields
      _spec: spec,
      _model: model,
      _homeX: pos.x,
      _homeZ: pos.z,
      _patrolTargetX: pos.x,
      _patrolTargetZ: pos.z,
      _patrolWait: 0,
      _yaw: seededRand(i + 3.1) * Math.PI * 2,
      _attackFlashTimer: 0,
      _hitFlash: 0,
      _fleeFromX: SPAWN_X,
      _fleeFromZ: SPAWN_Z,
      _noiseActive: false,
      _noiseX: pos.x,
      _noiseZ: pos.z,
      _noiseTimer: 0,
      _stepTimer: seededRand(i + 11.4) * 1.1,
      _teleCooldown: 8.0 + seededRand(i + 23.7) * 7.0,
      _animAccum: 0,
      _phaseOffset: i * 1.73,
      _seedCounter: i * 31 + 1,
      _flankSide: i % 2 === 0 ? 1 : -1,
    };

    resolveCollisions(c);
    c.y = getGroundY(c.x, c.z);
    c._homeX = c.x;
    c._homeZ = c.z;
    c.mesh.position.set(c.x, c.y, c.z);
    c.mesh.rotation.y = c._yaw;
    pickNextPatrolPoint(c, c._seedCounter++);
    creatures.push(c);
  }

  /**
   * Steers a creature smoothly toward (tx, tz) at given speed, returning actual speed moved.
   */
  function moveToward(c, tx, tz, speed, dt) {
    const dx = tx - c.x;
    const dz = tz - c.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.08) return 0;

    const inv = 1 / dist;
    const step = Math.min(dist, speed * dt);
    c.x += dx * inv * step;
    c.z += dz * inv * step;
    const targetYaw = Math.atan2(dx, dz);
    c._yaw = lerpAngle(c._yaw, targetYaw, dt * 6.5);
    return step / Math.max(dt, 0.0001);
  }

  function update(dt, elapsed, state, playerPos, playerForward) {
    if (!state || !playerPos) return;
    const safeDt = clamp(dt, 0, 0.05);
    if (safeDt <= 0) return;

    const px = playerPos.x;
    const pz = playerPos.z;
    const fwdLen = playerForward ? Math.hypot(playerForward.x, playerForward.z) : 0;
    const pfx = fwdLen > 0.001 ? playerForward.x / fwdLen : 0;
    const pfz = fwdLen > 0.001 ? playerForward.z / fwdLen : -1;

    const inCabin = isPlayerInCabin(px, pz);
    const isCrouching = Boolean(state.player?.isCrouching);
    const flashlightOn = Boolean(state.inventory?.hasFlashlight && state.inventory?.flashlightOn && state.inventory?.battery > 0);
    const noiseLevel = clamp(state.player?.noiseLevel || 0, 0, 1.5);
    const portalOpen = Boolean(state.progression?.portalOpen);

    let stealthMult = 1.0;
    if (isCrouching) stealthMult *= 0.52;
    if (!flashlightOn) stealthMult *= 0.62;

    // 10/10 Final Convergence: find up to 5 nearest non-fleeing/non-staggered creatures
    let convCount = 0;
    if (portalOpen) {
      for (let k = 0; k < 5; k++) {
        _convIndices[k] = -1;
        _convDists[k] = 1e9;
      }
      for (let i = 0; i < creatures.length; i++) {
        const c = creatures[i];
        if (c.state === 'FLEEING' || c.state === 'STAGGERED') continue;
        const dPlayer = Math.hypot(c.x - px, c.z - pz);
        const dPortal = Math.hypot(c.x - PORTAL_X, c.z - PORTAL_Z);
        const score = Math.min(dPlayer, dPortal);
        for (let k = 0; k < 5; k++) {
          if (score < _convDists[k]) {
            for (let m = 4; m > k; m--) {
              _convDists[m] = _convDists[m - 1];
              _convIndices[m] = _convIndices[m - 1];
            }
            _convDists[k] = score;
            _convIndices[k] = i;
            break;
          }
        }
      }
      for (let k = 0; k < 5; k++) {
        if (_convIndices[k] >= 0) convCount++;
      }
    }

    const shadowCutoff = secondNearest() + 0.25;
    let maxStaticTarget = 0;
    let sanityDrainRate = 0;
    let anyChasing = false;
    let closestThreat = 1e9;
    let sirenRumble = Math.max(0, (state.player.sirenRumble || 0) - safeDt * 1.65);

    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      const spec = c._spec;

      // Sync distance using current c.x/c.z (respects external debug teleports immediately)
      const dx = px - c.x;
      const dz = pz - c.z;
      const dist = Math.hypot(dx, dz);
      c.distanceToPlayer = dist;

      // Decay timers
      if (c.revealedTimer > 0) c.revealedTimer = Math.max(0, c.revealedTimer - safeDt);
      if (c.attackCooldown > 0) c.attackCooldown = Math.max(0, c.attackCooldown - safeDt);
      if (c._hitFlash > 0) c._hitFlash = Math.max(0, c._hitFlash - safeDt * 4.5);
      if (c._noiseTimer > 0) {
        c._noiseTimer -= safeDt;
        if (c._noiseTimer <= 0) c._noiseActive = false;
      }

      // Compute whether this creature is in the player's forward sight cone
      let dotToPlayer = 0;
      if (dist > 0.001) {
        // Direction from player to creature dot player forward
        dotToPlayer = ((-dx) * pfx + (-dz) * pfz) / dist;
      }

      // Check convergence membership
      let isConverging = false;
      if (convCount > 0) {
        for (let k = 0; k < 5; k++) {
          if (_convIndices[k] === i) {
            isConverging = true;
            break;
          }
        }
      }

      // Slender dread & unseen forest teleport
      if (c.type === 'slender') {
        if (dist < 28 && dotToPlayer > 0.45 && !inCabin && c.state !== 'FLEEING') {
          const proximity = clamp(1 - dist / 28, 0, 1);
          const dread = 0.2 + proximity * 0.78;
          if (dread > maxStaticTarget) maxStaticTarget = dread;
          sanityDrainRate += 2.6 + proximity * 9.2;
        } else if (dist < 10 && !inCabin && c.state !== 'FLEEING') {
          maxStaticTarget = Math.max(maxStaticTarget, 0.28);
          sanityDrainRate += 2.0;
        }

        // Unseen teleportation when far enough and player is looking away
        c._teleCooldown -= safeDt;
        if (
          c._teleCooldown <= 0 &&
          dist > 22 &&
          dist < 85 &&
          dotToPlayer < 0.18 &&
          !inCabin &&
          c.state !== 'STAGGERED' &&
          c.state !== 'FLEEING' &&
          c.state !== 'WINDUP' &&
          state.screen === 'playing'
        ) {
          const seed = c._seedCounter++ + elapsed;
          const behindAngle = Math.atan2(-pfz, -pfx) + (seededRand(seed) - 0.5) * 1.9;
          const teleDist = 18 + seededRand(seed + 4.3) * 11;
          const tx = clamp(px + Math.cos(behindAngle) * teleDist, -WORLD_BOUND + 5, WORLD_BOUND - 5);
          const tz = clamp(pz + Math.sin(behindAngle) * teleDist, -WORLD_BOUND + 5, WORLD_BOUND - 5);
          if (Math.hypot(tx - CABIN_X, tz - CABIN_Z) > 10 && Math.hypot(tx - SPAWN_X, tz - SPAWN_Z) > 10) {
            c.x = tx;
            c.z = tz;
            resolveCollisions(c);
            c.distanceToPlayer = Math.hypot(px - c.x, pz - c.z);
            c._yaw = Math.atan2(px - c.x, pz - c.z);
            c._teleCooldown = 11 + seededRand(seed + 9.2) * 7;
          } else {
            c._teleCooldown = 3.5;
          }
        }
      }

      // Siren Titan heavy footsteps tremor
      if (c.type === 'siren' && c.state !== 'STAGGERED') {
        c._stepTimer -= safeDt;
        if (c._stepTimer <= 0) {
          c._stepTimer = c.state === 'CHASE' ? 0.92 : 1.38;
          if (dist < 58) {
            const strength = clamp(1 - dist / 58, 0, 1);
            sirenRumble = Math.max(sirenRumble, strength * 0.92);
          }
        }
      }

      if (dist < closestThreat && c.state !== 'FLEEING') {
        closestThreat = dist;
      }

      // Effective stealth-adjusted detection radii
      const noiseBonus = noiseLevel * 18 * spec.noiseMult;
      const detectRadius = spec.detectRadius * stealthMult + noiseBonus;
      const chaseRadius = spec.chaseRadius * (flashlightOn ? 1.0 : 0.72) + noiseBonus * 0.7;

      let moveSpeed = 0;

      // State Machine
      switch (c.state) {
        case 'STAGGERED': {
          c.isWindingUp = false;
          c.staggerTimer -= safeDt;
          if (c.staggerTimer <= 0) {
            c.staggerTimer = 0;
            c.state = 'FLEEING';
            if (c.fleeTimer <= 0) c.fleeTimer = 9.0;
          }
          break;
        }

        case 'FLEEING': {
          c.isWindingUp = false;
          c.fleeTimer -= safeDt;
          const fdx = c.x - c._fleeFromX;
          const fdz = c.z - c._fleeFromZ;
          const fd = Math.hypot(fdx, fdz);
          const awayX = fd > 0.01 ? c.x + (fdx / fd) * 28 : c.x + 25;
          const awayZ = fd > 0.01 ? c.z + (fdz / fd) * 28 : c.z;
          moveSpeed = moveToward(c, awayX, awayZ, spec.fleeSpeed, safeDt);
          if (c.fleeTimer <= 0 || dist >= 34) {
            c.fleeTimer = 0;
            c.hp = c.maxHp;
            c.state = 'PATROL';
            pickNextPatrolPoint(c, c._seedCounter++ + elapsed);
          }
          break;
        }

        case 'WINDUP': {
          c.isWindingUp = true;
          c.windupTimer -= safeDt;
          c._yaw = lerpAngle(c._yaw, Math.atan2(dx, dz), safeDt * 11);
          if (c.windupTimer <= 0) {
            c.isWindingUp = false;
            c.state = 'ATTACK';
            c._attackFlashTimer = 0.18;

            // Check hit against player (respect cabin solid walls shelter)
            const blockedByCabin = inCabin && !(dist < 2.25 && Math.abs(c.x - CABIN_X) < 1.25 && c.z > CABIN_Z + 2.8);
            if (!blockedByCabin && dist <= spec.attackReach + 0.95 && state.screen === 'playing') {
              state.player.health = Math.max(0, state.player.health - spec.damage);
              state.player.damageFlash = Math.min(1, (state.player.damageFlash || 0) + 0.85);
              if (state.player.health <= 0 && !state.deathReason) {
                state.deathReason = LAST_WORDS[c.type] || 'Você não viu o que era.';
              }
              eventBus?.emit?.('player:damage', {
                amount: spec.damage,
                source: c.name,
                creatureType: c.type,
              });
            }
            c.attackCooldown = spec.attackCooldown;
          }
          break;
        }

        case 'ATTACK': {
          c.isWindingUp = false;
          c._attackFlashTimer -= safeDt;
          if (c._attackFlashTimer <= 0) {
            c.state = dist < chaseRadius * 1.4 ? 'CHASE' : 'STALK';
          }
          break;
        }

        case 'CHASE': {
          anyChasing = true;
          c.isWindingUp = false;

          if (inCabin) {
            // Player sheltered inside cabin: circle/loiter outside cabin perimeter menacingly
            const angle = elapsed * 0.52 + c._phaseOffset;
            const ringX = CABIN_X + Math.cos(angle) * 6.8;
            const ringZ = CABIN_Z + Math.sin(angle) * 6.4;
            moveSpeed = moveToward(c, ringX, ringZ, spec.stalkSpeed, safeDt);
            if (dist > 26 && !isConverging) c.state = 'PATROL';
            break;
          }

          if (dist <= spec.attackReach && c.attackCooldown <= 0 && state.screen === 'playing') {
            c.state = 'WINDUP';
            c.isWindingUp = true;
            c.windupTimer = spec.windupDuration;
            break;
          }

          // Final convergence speed boost
          const chaseSpd = isConverging ? spec.chaseSpeed * 1.16 : spec.chaseSpeed;
          let targetX = px;
          let targetZ = pz;
          if (isConverging && dist > 18) {
            targetX = px * 0.65 + PORTAL_X * 0.35;
            targetZ = pz * 0.65 + PORTAL_Z * 0.35;
          }
          moveSpeed = moveToward(c, targetX, targetZ, chaseSpd, safeDt);

          if (!isConverging && dist > detectRadius * 1.65 && !c._noiseActive) {
            c.state = 'STALK';
          }
          break;
        }

        case 'STALK': {
          c.isWindingUp = false;
          if (isConverging) {
            c.state = 'CHASE';
            break;
          }
          if (inCabin) {
            const angle = elapsed * 0.36 + c._phaseOffset;
            const ringX = CABIN_X + Math.cos(angle) * 7.6;
            const ringZ = CABIN_Z + Math.sin(angle) * 7.2;
            moveSpeed = moveToward(c, ringX, ringZ, spec.patrolSpeed * 1.15, safeDt);
            if (dist > 34) c.state = 'PATROL';
            break;
          }

          if (dist <= chaseRadius || (c._noiseActive && c.type === 'smile')) {
            c.state = 'CHASE';
            break;
          }
          if (dist > detectRadius * 1.45 && !c._noiseActive) {
            c.state = 'PATROL';
            break;
          }

          // Stalk toward flanking offset (especially eerie for Eyeless Shadow & Slender)
          let tx = px;
          let tz = pz;
          if (c._noiseActive) {
            tx = c._noiseX;
            tz = c._noiseZ;
          } else if (c.type === 'eyeless' && dist > 7) {
            const flankAngle = Math.atan2(c.z - pz, c.x - px) + c._flankSide * 0.6;
            tx = px + Math.cos(flankAngle) * Math.max(4, dist * 0.4);
            tz = pz + Math.sin(flankAngle) * Math.max(4, dist * 0.4);
          }
          moveSpeed = moveToward(c, tx, tz, spec.stalkSpeed, safeDt);
          break;
        }

        case 'PATROL':
        default: {
          c.isWindingUp = false;
          if (isConverging) {
            c.state = 'CHASE';
            break;
          }
          if (c._noiseActive) {
            c.state = c.type === 'smile' ? 'CHASE' : 'STALK';
            break;
          }
          if (dist <= detectRadius && !inCabin) {
            c.state = dist <= chaseRadius ? 'CHASE' : 'STALK';
            break;
          }
          if (c._patrolWait > 0) {
            c._patrolWait -= safeDt;
          } else {
            const pd = Math.hypot(c._patrolTargetX - c.x, c._patrolTargetZ - c.z);
            if (pd < 1.8) {
              pickNextPatrolPoint(c, c._seedCounter++ + elapsed);
            } else {
              moveSpeed = moveToward(c, c._patrolTargetX, c._patrolTargetZ, spec.patrolSpeed, safeDt);
            }
          }
          break;
        }
      }

      // Resolve physics collisions & ground height
      resolveCollisions(c);
      c.y = getGroundY(c.x, c.z);
      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.y = c._yaw;

      // Visibility culling for far creatures
      const isVisible = dist < spec.maxVisibleDist || c.revealedTimer > 0;
      c.mesh.visible = isVisible;
      if (!isVisible) continue;
      // Only the two closest cast shadows: each caster costs one draw per shadow map
      c._model.setShadow(dist < 14 && dist <= shadowCutoff);

      // Update reveal / windup / hit emissive states
      const revealGlow = c.revealedTimer > 0 ? Math.min(1, c.revealedTimer / 1.0) : 0;
      const windupPulse = c.isWindingUp ? 0.55 + Math.sin(elapsed * 24) * 0.35 : 0;
      c._model.setReveal(revealGlow);
      c._model.setWindup(windupPulse);
      c._model.setHitFlash(c._hitFlash);

      // AI animation throttling beyond 70m
      if (dist > 70) {
        c._animAccum += safeDt;
        if (c._animAccum >= 0.08) {
          c._model.animate(elapsed + c._phaseOffset, c.state, moveSpeed, c._animAccum);
          c._animAccum = 0;
        }
      } else {
        c._model.animate(elapsed + c._phaseOffset, c.state, moveSpeed, safeDt);
        c._animAccum = 0;
      }
    }

    // Smooth global player dread / static / sanity / rumble / heartbeat updates
    if (state.player) {
      const currStatic = state.player.staticIntensity || 0;
      const proximityStatic = closestThreat < 9 ? (1 - closestThreat / 9) * 0.24 : 0;
      const targetStatic = Math.max(maxStaticTarget, proximityStatic);
      state.player.staticIntensity = currStatic + (targetStatic - currStatic) * Math.min(1, safeDt * 4.0);

      if (sanityDrainRate > 0 && state.screen === 'playing') {
        state.player.sanity = Math.max(0, (state.player.sanity ?? 100) - sanityDrainRate * safeDt);
      }

      state.player.sirenRumble = clamp(sirenRumble, 0, 1);

      const healthRatio = clamp((state.player.health ?? 100) / Math.max(1, state.player.maxHealth ?? 100), 0, 1);
      const sanityRatio = clamp((state.player.sanity ?? 100) / Math.max(1, state.player.maxSanity ?? 100), 0, 1);
      const dangerBoost = anyChasing ? 44 : closestThreat < 18 ? (1 - closestThreat / 18) * 32 : 0;
      const targetBpm = clamp(62 + dangerBoost + (1 - healthRatio) * 36 + (1 - sanityRatio) * 26, 60, 165);
      const currBpm = state.player.heartbeatRate || 62;
      state.player.heartbeatRate = currBpm + (targetBpm - currBpm) * Math.min(1, safeDt * 2.5);
    }
  }

  /** Distance of the second closest creature (as of the previous step). */
  function secondNearest() {
    let a = Infinity;
    let b = Infinity;
    for (let i = 0; i < creatures.length; i++) {
      const d = creatures[i].distanceToPlayer;
      if (d < a) {
        b = a;
        a = d;
      } else if (d < b) b = d;
    }
    return b;
  }

  /**
   * Resolves a first-person melee swing against creatures in range and forward cone.
   */
  function handleMeleeHit(origin, forward, range = CONFIG.PLAYER.MELEE_RANGE, hasWeapon = true) {
    if (!origin) return { hit: false };

    const ox = origin.x;
    const oz = origin.z;
    const fxRaw = forward ? forward.x : 0;
    const fzRaw = forward ? forward.z : -1;
    const fLen = Math.hypot(fxRaw, fzRaw);
    const fx = fLen > 0.001 ? fxRaw / fLen : 0;
    const fz = fLen > 0.001 ? fzRaw / fLen : -1;

    let best = null;
    let bestDist = 1e9;

    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      const dx = c.x - ox;
      const dz = c.z - oz;
      const hDist = Math.hypot(dx, dz);
      const maxHitDist = range + c.radius * 0.45;
      if (hDist > maxHitDist) continue;

      const dot = hDist > 0.001 ? (dx * fx + dz * fz) / hDist : 1;
      const inCone = dot > 0.35 || hDist < 1.8 || (fLen <= 0.001 && hDist < 2.2);
      if (!inCone) continue;

      if (hDist < bestDist) {
        bestDist = hDist;
        best = c;
      }
    }

    if (!best) return { hit: false };

    const parried = Boolean(best.isWindingUp);
    const staggerDur = hasWeapon ? (parried ? 2.5 : 1.2) : 0.8;
    const fleeDur = hasWeapon ? 9.0 : 3.5;
    const knockDist = hasWeapon ? (parried ? 5.2 : 3.8) : 1.8;

    // Knockback away from player origin
    let nx = best.x - ox;
    let nz = best.z - oz;
    const nd = Math.hypot(nx, nz);
    if (nd > 0.001) {
      nx /= nd;
      nz /= nd;
    } else {
      nx = fx;
      nz = fz;
    }

    best.x += nx * knockDist;
    best.z += nz * knockDist;
    resolveCollisions(best);
    best.y = getGroundY(best.x, best.z);
    best.mesh.position.set(best.x, best.y, best.z);

    best.isWindingUp = false;
    best.windupTimer = 0;
    best.staggerTimer = staggerDur;
    best.fleeTimer = fleeDur;
    best.attackCooldown = hasWeapon ? 1.85 : 1.2;
    best.state = 'STAGGERED';
    best._fleeFromX = ox;
    best._fleeFromZ = oz;
    best._hitFlash = 1.0;
    best._noiseActive = false;
    best.hp = Math.max(10, best.hp - (hasWeapon ? (parried ? 45 : 30) : 12));
    best.distanceToPlayer = Math.hypot(best.x - ox, best.z - oz);

    best._model.setWindup(0);
    best._model.setHitFlash(1.0);
    best._model.animate(0, 'STAGGERED', 0, 0.016);

    return {
      hit: true,
      creatureId: best.id,
      creatureType: best.type,
      creatureName: best.name,
      parried,
      repelled: true,
      point: { x: best.x, y: best.y + best.height * 0.55, z: best.z },
      newState: best.state,
    };
  }

  /**
   * Alerts nearby creatures to a sound source (e.g., player sprinting).
   * Smile Stalker is exceptionally sensitive to sprint noise.
   */
  function alertNoise(pos, radius = 26) {
    if (!pos) return;
    const nx = pos.x;
    const nz = pos.z;

    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      if (c.state === 'STAGGERED' || c.state === 'FLEEING') continue;
      const effectiveRadius = radius * c._spec.noiseMult;
      const d = Math.hypot(c.x - nx, c.z - nz);
      if (d <= effectiveRadius) {
        c._noiseActive = true;
        c._noiseX = nx;
        c._noiseZ = nz;
        c._noiseTimer = c.type === 'smile' ? 6.5 : 4.2;
        if (c.state === 'PATROL') {
          c.state = c.type === 'smile' && d < effectiveRadius * 0.8 ? 'CHASE' : 'STALK';
        }
      }
    }
  }

  /**
   * Void Pulse [Q] reveal: marks creatures within radius bright crimson for 3.5s.
   */
  function revealPulse(origin, radius = 65) {
    if (!origin) return;
    const ox = origin.x;
    const oz = origin.z;

    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      const d = Math.hypot(c.x - ox, c.z - oz);
      if (d <= radius) {
        c.revealedTimer = 3.5;
        c.mesh.visible = true;
        c._model.setReveal(1.0);
      }
    }
  }

  /**
   * Restores all creatures cleanly to their initial patrol positions and states.
   */
  function reset() {
    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      const def = INITIAL_SPAWNS[i];
      const pos = sanitizeSpawn(def.x, def.z);
      c.x = pos.x;
      c.z = pos.z;
      resolveCollisions(c);
      c.y = getGroundY(c.x, c.z);
      c._homeX = c.x;
      c._homeZ = c.z;
      c.hp = c.maxHp;
      c.state = 'PATROL';
      c.revealedTimer = 0;
      c.staggerTimer = 0;
      c.fleeTimer = 0;
      c.attackCooldown = 0;
      c.windupTimer = 0;
      c.isWindingUp = false;
      c._attackFlashTimer = 0;
      c._hitFlash = 0;
      c._noiseActive = false;
      c._noiseTimer = 0;
      c._animAccum = 0;
      c._yaw = seededRand(i + 3.1) * Math.PI * 2;
      c._teleCooldown = 8.0 + seededRand(i + 23.7) * 7.0;
      c.distanceToPlayer = Math.hypot(c.x - SPAWN_X, c.z - SPAWN_Z);
      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.y = c._yaw;
      c.mesh.visible = true;
      c._model.setReveal(0);
      c._model.setWindup(0);
      c._model.setHitFlash(0);
      pickNextPatrolPoint(c, i * 31 + 1);
    }
  }

  return {
    creatures,
    update,
    handleMeleeHit,
    alertNoise,
    revealPulse,
    reset,
  };
}
