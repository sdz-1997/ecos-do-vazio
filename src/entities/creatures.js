import { CONFIG } from '../core/config.js';
import { createCreatureModel } from './models.js';
import { createSolidIndex, createTrail } from './senses.js';
import { createDirector } from './director.js';

const WORLD_BOUND = (CONFIG.WORLD_HALF || 135) - 4.5;
const CABIN_X = CONFIG.CABIN_POS?.x ?? 0;
const CABIN_Z = CONFIG.CABIN_POS?.z ?? 10;
const SPAWN_X = CONFIG.SPAWN_POS?.x ?? 0;
const SPAWN_Z = CONFIG.SPAWN_POS?.z ?? 32;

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
    sight: 44,
    hearing: 0.7,
    memory: 9,
    attackReach: 2.35,
    windupDuration: 0.85,
    attackCooldown: 2.2,
    damage: 18,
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
    sight: 34,
    hearing: 1.0,
    memory: 5,
    attackReach: 2.2,
    windupDuration: 0.65,
    attackCooldown: 1.65,
    damage: 14,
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
    sight: 58,
    hearing: 0.9,
    memory: 7,
    thin: 0.3, // steps over what others walk around
    attackReach: 3.1,
    windupDuration: 0.95,
    attackCooldown: 2.45,
    damage: 24,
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
    sight: 30,
    hearing: 1.55, // comes for running feet
    memory: 5,
    attackReach: 2.05,
    windupDuration: 0.6,
    attackCooldown: 1.6,
    damage: 13,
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
    sight: 0, // nothing to see with
    hearing: 1.3,
    memory: 4.5,
    attackReach: 2.15,
    windupDuration: 0.72,
    attackCooldown: 1.85,
    damage: 16,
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

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
const wrapAngle = (a) => a - TAU * Math.round(a / TAU);
const turnTo = (from, to, t) => from + wrapAngle(to - from) * clamp(t, 0, 1);

/** Deterministic hash, so a run can be replayed step by step in the tests. */
function seededRand(seed) {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/** Headings tried in order when the straight way is blocked; the sign follows the creature's habit. */
const DETOURS = [0, 0.42, -0.42, 0.85, -0.85, 1.35, -1.35, 1.9];

/** The two without eyes used to be somebody. */
const REMEMBERS = { eyeless_0: 'pai', eyeless_1: 'mae' };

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
 * The 13 creatures. Each one senses (sight lines blocked by trunks, sound, footprints), keeps a
 * belief about where the player is, and acts on that belief rather than on the truth:
 *
 *   PATROL -> INVESTIGATE -> SEARCH            something was noticed, nothing found
 *          -> STALK -> CHASE -> WINDUP -> ATTACK   sure enough to hunt, each kind in its own way
 *   STAGGERED / FLEEING                        cut, burned or finished with a hit and run
 *   CALM / GUARD                               the music box; the two who remember
 */
export function createCreatureManager(scene, world, eventBus) {
  const creatures = [];
  const solid = createSolidIndex(world);
  const trail = createTrail();
  const director = createDirector();
  /** Burning flares: { x, z, r, left } */
  const wards = [];
  const order = [];
  const friends = [];

  const groundY = (x, z) => world.getHeightAt(x, z);

  /** What the player is like this step, gathered once for everyone. */
  const prey = { x: 0, z: 0, fx: 0, fz: -1, vx: 0, vz: 0, speed: 0, noise: 0, light: false, lit: false, seen: 0, cabin: false, crouch: false, still: 0, clock: 0 };

  function resolveCollisions(c) {
    const r = c.radius;
    c.x = clamp(c.x, -WORLD_BOUND + r, WORLD_BOUND - r);
    c.z = clamp(c.z, -WORLD_BOUND + r, WORLD_BOUND - r);
    // Nothing gets into the cabin: slide out of the box around it
    if (c.x > CABIN_MIN_X - r && c.x < CABIN_MAX_X + r && c.z > CABIN_MIN_Z - r && c.z < CABIN_MAX_Z + r) {
      const l = c.x - (CABIN_MIN_X - r);
      const g = CABIN_MAX_X + r - c.x;
      const n = c.z - (CABIN_MIN_Z - r);
      const s = CABIN_MAX_Z + r - c.z;
      const m = Math.min(l, g, n, s);
      if (m === l) c.x = CABIN_MIN_X - r;
      else if (m === g) c.x = CABIN_MAX_X + r;
      else if (m === n) c.z = CABIN_MIN_Z - r;
      else c.z = CABIN_MAX_Z + r;
    }
    solid.push(c, r, c._spec.thin ?? 1);
  }

  const roll = (c) => seededRand(c._seed++ + prey.clock * 0.37);

  function pickPatrolPoint(c) {
    const a = roll(c) * TAU;
    const d = 10 + roll(c) * 20;
    let x = clamp(c._homeX + Math.cos(a) * d, -WORLD_BOUND + 6, WORLD_BOUND - 6);
    let z = clamp(c._homeZ + Math.sin(a) * d, -WORLD_BOUND + 6, WORLD_BOUND - 6);
    if (Math.hypot(x - CABIN_X, z - CABIN_Z) < 16) {
      const q = Math.atan2(z - CABIN_Z, x - CABIN_X);
      x = CABIN_X + Math.cos(q) * 18;
      z = CABIN_Z + Math.sin(q) * 18;
    }
    c._goalX = x;
    c._goalZ = z;
    c._wait = 1 + roll(c) * 2.6;
  }

  function enter(c, state, forTime = 0) {
    if (c.state === state) return;
    c.state = state;
    c._time = 0;
    c._for = forTime;
    c.isWindingUp = false;
    if (state === 'PATROL') pickPatrolPoint(c);
  }

  for (let i = 0; i < INITIAL_SPAWNS.length; i++) {
    const def = INITIAL_SPAWNS[i];
    const spec = TYPE_SPECS[def.type];
    const model = createCreatureModel(def.type);
    model.root.name = def.id;
    scene.add(model.root);
    creatures.push({
      id: def.id, type: def.type, name: spec.name, state: 'PATROL',
      x: 0, y: 0, z: 0, hp: spec.hp, maxHp: spec.hp, radius: spec.radius, height: spec.height,
      revealedTimer: 0, staggerTimer: 0, fleeTimer: 0, attackCooldown: 0, windupTimer: 0, isWindingUp: false,
      distanceToPlayer: 99, mesh: model.root, friend: false,
      _spec: spec, _model: model, _index: i,
    });
  }

  /** Puts everyone back where the night starts. */
  function reset() {
    solid.sync();
    trail.clear();
    director.reset();
    wards.length = 0;
    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      const pos = sanitizeSpawn(INITIAL_SPAWNS[i].x, INITIAL_SPAWNS[i].z);
      Object.assign(c, {
        x: pos.x, z: pos.z, hp: c.maxHp, state: 'PATROL', friend: false, isWindingUp: false,
        revealedTimer: 0, staggerTimer: 0, fleeTimer: 0, attackCooldown: 0, windupTimer: 0,
        aware: 0,
        _seed: i * 31 + 1, _yaw: seededRand(i + 3.1) * TAU, _time: 0, _for: 0, _wait: 0,
        _sense: i * 0.011, _seen: 0, _heard: false, _watched: false, _beam: false, _lost: 0,
        _knownX: pos.x, _knownZ: pos.z, _headX: 0, _headZ: 0,
        _heading: 0, _steerIn: 0, _side: i % 2 ? 1 : -1, _stuck: 0,
      _round: 0,
      _rounds: 0,
      _gain: 0,
      _closest: 0,
      _wallX: 1e6,
      _wallZ: 1e6,
        _stare: 0, _blink: 7 + seededRand(i + 23.7) * 7, _flinch: 0, _nerve: 0, _print: -1, _left: 0,
        _remember: 0, _soothed: 0, _guard: 0, _hit: 0, _flash: 0, _tremor: seededRand(i + 11.4) * 1.1, _anim: 0, _phase: i * 1.73,
        _fromX: SPAWN_X, _fromZ: SPAWN_Z,
      });
      resolveCollisions(c);
      c.y = groundY(c.x, c.z);
      c._homeX = c.x;
      c._homeZ = c.z;
      c.distanceToPlayer = Math.hypot(c.x - SPAWN_X, c.z - SPAWN_Z);
      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.y = c._yaw;
      c.mesh.visible = true;
      c._model.setReveal(0);
      c._model.setWindup(0);
      c._model.setHitFlash(0);
      pickPatrolPoint(c);
    }
  }

  // --- Senses -----------------------------------------------------------------

  function readPrey(dt, elapsed, state, pos, fwd) {
    const p = state.player;
    prey.clock = elapsed;
    prey.x = pos.x;
    prey.z = pos.z;
    const l = Math.hypot(fwd.x, fwd.z) || 1;
    prey.fx = fwd.x / l;
    prey.fz = fwd.z / l;
    prey.vx = p.vx || 0;
    prey.vz = p.vz || 0;
    prey.speed = Math.hypot(prey.vx, prey.vz);
    prey.still = prey.speed < 0.4 ? prey.still + dt : 0;
    prey.noise = clamp(p.noiseLevel || 0, 0, 1.5);
    prey.crouch = Boolean(p.isCrouching);
    prey.light = Boolean(state.inventory.hasFlashlight && state.inventory.flashlightOn && state.inventory.battery > 0);
    prey.cabin = Boolean(world.isInsideCabin(pos.x, pos.z));
    prey.lit = world.isLit ? world.isLit(pos.x, pos.z) : false;
    prey.seen = (0.34 + (prey.light ? 0.5 : 0) + (prey.lit ? 0.3 : 0) + (p.isSprinting ? 0.15 : prey.speed > 0.6 ? 0.08 : 0)) * (prey.crouch ? 0.6 : 1);
    if (!prey.cabin && p.isGrounded !== false) trail.drop(pos.x, pos.z, elapsed, prey.crouch);
  }

  /** Runs about ten times a second per creature, spread over the steps. */
  function sense(c, dist, heat) {
    const spec = c._spec;
    const dt = 0.1;
    const dx = prey.x - c.x;
    const dz = prey.z - c.z;
    c._seen = 0;
    c._heard = false;
    if (dist > 75) {
      c.aware = Math.max(0, c.aware - dt * 0.2);
      c._watched = c._beam = false;
      return;
    }
    // Being looked at, for those who care
    const facing = dist > 0.01 ? (-dx * prey.fx - dz * prey.fz) / dist : 1;
    const open = dist < 46 && !prey.cabin ? solid.exposure(prey.x, prey.z, c.x, c.z, c.radius * 0.7) : 0;
    c._watched = open > 0 && facing > 0.52 && (prey.light ? dist < 34 : dist < 15);
    c._beam = open > 0.4 && prey.light && facing > 0.94 && dist < 26;

    const range = spec.sight * prey.seen;
    if (range > 0 && dist < range && !prey.cabin && open > 0) {
      const ahead = dist > 0.01 ? (dx * Math.sin(c._yaw) + dz * Math.cos(c._yaw)) / dist : 1;
      if (ahead > (c.state === 'PATROL' ? 0.15 : -0.3) || dist < 3) c._seen = open;
    }
    const loud = prey.noise * 26 * spec.hearing;
    c._heard = !prey.cabin && (dist < loud || (dist < 1.9 && prey.speed > 0.2));

    const rate = 1 + heat * 0.6;
    if (c._seen > 0) c.aware += c._seen * (1.25 - dist / range) * 1.9 * rate * dt;
    if (c._heard) c.aware += (0.28 + (1 - dist / Math.max(loud, 2)) * 1.1) * rate * dt;
    if (!c._seen && !c._heard) c.aware -= dt * (c.state === 'CHASE' || c.state === 'STALK' ? 0.08 : 0.2);
    c.aware = clamp(c.aware, 0, 1);

    if (c._seen > 0) learn(c, prey.x, prey.z);
    else if (c._heard) {
      // A sound gives a direction, not a place
      const miss = c.type === 'eyeless' ? dist * 0.06 : dist * 0.22;
      learn(c, prey.x + (roll(c) - 0.5) * miss, prey.z + (roll(c) - 0.5) * miss);
    }
  }

  function learn(c, x, z) {
    c._knownX = x;
    c._knownZ = z;
    c._headX = prey.vx;
    c._headZ = prey.vz;
    c._lost = 0;
  }

  // --- Movement ---------------------------------------------------------------

  /** Walks towards a point around whatever is in the way. Returns the speed actually used. */
  function walk(c, tx, tz, speed, dt) {
    const dx = tx - c.x;
    const dz = tz - c.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.08) return 0;
    const want = Math.atan2(dx, dz);
    // Not getting any closer means a wall: pick a side and follow it for a while, longer each time
    if (Math.hypot(tx - c._wallX, tz - c._wallZ) > 3 || dist < c._closest - 0.6) {
      c._wallX = tx;
      c._wallZ = tz;
      c._closest = dist;
      c._gain = 0;
      if (c._round <= 0) c._rounds = 0;
    } else if (c._round <= 0 && (c._gain += dt) > 1.6 && dist > 2) {
      c._gain = 0;
      c._side = -c._side;
      c._rounds = Math.min(4, c._rounds + 1);
      c._round = 0.9 + c._rounds * 0.7;
    }
    if (c._round > 0) c._round -= dt;
    c._steerIn -= dt;
    if (c._steerIn <= 0) {
      c._steerIn = 0.12;
      c._heading = want;
      if (c.distanceToPlayer < 80) {
        const look = Math.min(dist, 1.6 + speed * 0.35);
        const girth = c.radius * (c._spec.thin ?? 1) * 0.85;
        for (let k = 0; k < DETOURS.length; k++) {
          const off = DETOURS[k] * c._side;
          if (c._round > 0 && off * c._side < 0.9) continue;
          const a = want + off;
          if (solid.blocked(c.x, c.z, c.x + Math.sin(a) * look, c.z + Math.cos(a) * look, 0.06, girth)) continue;
          c._heading = a;
          if (off * c._side < 0) c._side = -c._side; // keep going round the same way
          break;
        }
      }
    }
    const step = Math.min(dist, speed * dt);
    const ox = c.x;
    const oz = c.z;
    c.x += Math.sin(c._heading) * step;
    c.z += Math.cos(c._heading) * step;
    resolveCollisions(c);
    const moved = Math.hypot(c.x - ox, c.z - oz);
    c._stuck = moved < step * 0.25 ? c._stuck + dt : 0;
    if (c._stuck > 0.7) {
      c._stuck = 0;
      c._side = -c._side;
      c._heading = want + c._side * 2.2;
      c._steerIn = 0.5;
    }
    c._yaw = turnTo(c._yaw, c._heading, dt * 6.5);
    return moved / Math.max(dt, 1e-4);
  }

  const face = (c, x, z, dt, rate = 7) => {
    c._yaw = turnTo(c._yaw, Math.atan2(x - c.x, z - c.z), dt * rate);
  };

  // --- Hunting styles: called in STALK and CHASE, return the speed used -----------

  /** Chases aim where the player is going; the second hunter comes in from the side. */
  function pursue(c, dist, speed, dt, rank) {
    const sure = c._seen > 0 || c._heard || dist < 3.5;
    let tx = c._knownX;
    let tz = c._knownZ;
    if (sure && dist > 3) {
      const lead = Math.min(1.1, dist / Math.max(speed, 1)) * (rank > 0 ? 1 : 0.45);
      tx = prey.x + prey.vx * lead;
      tz = prey.z + prey.vz * lead;
      if (rank > 0 && dist > 6) {
        const side = rank % 2 ? 1 : -1;
        const l = Math.hypot(prey.x - c.x, prey.z - c.z) || 1;
        tx += (-(prey.z - c.z) / l) * 5 * side;
        tz += ((prey.x - c.x) / l) * 5 * side;
      }
    } else if (dist <= 3) {
      tx = prey.x;
      tz = prey.z;
    }
    return walk(c, tx, tz, speed, dt);
  }

  const HUNT = {
    /** Walks only while nobody looks. A stare holds it, and costs the person staring. */
    slender(c, dist, dt, elapsed, state) {
      c._blink -= dt;
      if (c._watched) {
        face(c, prey.x, prey.z, dt, 3);
        c._stare += dt;
        c._lost = 0;
        if (c._stare > 5.5 && dist > 6) blink(c, 24, 34, -1);
        return 0;
      }
      c._stare = Math.max(0, c._stare - dt * 0.5);
      if (c._blink <= 0 && dist > 17 && dist < 85 && state.screen === 'playing') {
        // Ahead of where the player is going, but out of view: it will simply be there
        blink(c, 13 + (1 - state.progression.shardsCollected / 10) * 7, 26, 0.2);
        return 0;
      }
      return pursue(c, dist, c._spec.chaseSpeed * (dist > 9 ? 1.35 : 1.1), dt, 0);
    },

    /** Circles outside the light, hates the beam, comes when the back is turned. */
    rake(c, dist, dt, elapsed, state, rank, allowed) {
      const behind = (c.x - prey.x) * prey.fx + (c.z - prey.z) * prey.fz < dist * 0.25;
      if (c._flinch > 0) {
        c._flinch -= dt;
        const away = Math.atan2(c.x - prey.x, c.z - prey.z) + c._side * 1.1;
        return walk(c, c.x + Math.sin(away) * 6, c.z + Math.cos(away) * 6, c._spec.fleeSpeed * 0.9, dt);
      }
      if (c._beam && dist > 5.5) {
        c._flinch = 0.9 + roll(c) * 0.7;
        c._nerve = Math.max(0, c._nerve - 1.5);
        eventBus?.emit?.('creature:flinch', c);
        return 0;
      }
      if (c.state === 'CHASE') return pursue(c, dist, c._spec.chaseSpeed * (dist < 8 && behind ? 1.35 : 1), dt, rank);
      // Lost sight of the player? The footprints are still there
      if (!c._seen && !c._heard && dist > 9) {
        const s = follow(c, elapsed, dt);
        if (s >= 0) return s;
      }
      c._nerve += dt * (behind ? 1.3 : 0.45);
      if (allowed && (dist < 5 || c._nerve > 5.5 + roll(c) * 1.5)) {
        c._nerve = 0;
        enter(c, 'CHASE');
        return 0;
      }
      const a = Math.atan2(c.x - prey.x, c.z - prey.z) + c._side * 0.55;
      const r = clamp(dist, 9, 13);
      return walk(c, prey.x + Math.sin(a) * r, prey.z + Math.cos(a) * r, c._spec.stalkSpeed, dt);
    },

    /** Slow. Stops, screams for the others, then comes. */
    siren(c, dist, dt, elapsed, state, rank, allowed) {
      if (c.state === 'STALK') {
        face(c, c._knownX, c._knownZ, dt, 2.5);
        if (c._time > 2.6) {
          callOthers(c);
          if (allowed) enter(c, 'CHASE');
          else enter(c, 'INVESTIGATE');
        }
        return 0;
      }
      return pursue(c, dist, c._spec.chaseSpeed, dt, 0);
    },

    /** Walks when the player walks, stops when the player stops. Loses patience, or hears running. */
    smile(c, dist, dt, elapsed, state, rank, allowed) {
      if (c.state === 'CHASE') return pursue(c, dist, c._spec.chaseSpeed * (prey.speed > 6 ? 1.12 : 1), dt, rank);
      face(c, prey.x, prey.z, dt, 9);
      if (allowed && (prey.speed > 6 || c._nerve > 13 || (dist < 3.6 && c._seen > 0))) {
        c._nerve = 0;
        enter(c, 'CHASE');
        return 0;
      }
      if (prey.still > 0.15) {
        c._nerve += dt * 0.25;
        // Nothing moves, nothing shines: it forgets what it was following
        if (prey.still > 7 && !prey.light && prey.crouch && dist > 4) c.aware = Math.max(0, c.aware - dt * 0.35);
        return 0;
      }
      c._nerve += dt;
      const keep = 6.5 - Math.min(3, c._nerve * 0.22);
      if (dist < keep) return 0;
      return walk(c, prey.x, prey.z, Math.min(c._spec.chaseSpeed, prey.speed * 1.06 + (dist > keep + 5 ? 1.2 : 0)), dt);
    },

    /** Goes to the last sound, exactly. Stand still and it walks past. */
    eyeless(c, dist, dt) {
      const d = Math.hypot(c._knownX - c.x, c._knownZ - c.z);
      if (d < 0.7 && !c._heard) {
        c._yaw += Math.sin(c._time * 2.1 + c._phase) * dt * 1.6; // listens, turning its head
        return 0;
      }
      return walk(c, c._knownX, c._knownZ, c._heard || dist < 3 ? c._spec.chaseSpeed : c._spec.stalkSpeed, dt);
    },
  };

  /** Follows the player's prints from one to the next. -1 when there is no trail. */
  function follow(c, elapsed, dt) {
    if (!trail.has(c._print)) c._print = trail.find(c.x, c.z, elapsed, 5, 34);
    if (c._print < 0) return -1;
    const tx = trail.x(c._print);
    const tz = trail.z(c._print);
    if (Math.hypot(tx - c.x, tz - c.z) < 1.3) {
      c._print = trail.has(c._print + 1) ? c._print + 1 : -1;
      c._knownX = tx;
      c._knownZ = tz;
      c._lost = 0;
    }
    return walk(c, tx, tz, c._spec.stalkSpeed * 1.1, dt);
  }

  /** Reappears between near and far metres away, never where the player is looking. `ahead` -1 behind .. 1 in front. */
  function blink(c, near, far, ahead) {
    const base = Math.atan2(prey.fx, prey.fz);
    c._stare = 0;
    for (let k = 0; k < 6; k++) {
      const off = ahead < 0 ? Math.PI + (roll(c) - 0.5) * 1.8 : (roll(c) < 0.5 ? -1 : 1) * (1.15 + roll(c) * 0.9);
      const d = near + roll(c) * (far - near);
      const x = clamp(prey.x + Math.sin(base + off) * d, -WORLD_BOUND + 5, WORLD_BOUND - 5);
      const z = clamp(prey.z + Math.cos(base + off) * d, -WORLD_BOUND + 5, WORLD_BOUND - 5);
      if (Math.hypot(x - CABIN_X, z - CABIN_Z) < 10 || Math.hypot(x - prey.x, z - prey.z) < near * 0.7) continue;
      c.x = x;
      c.z = z;
      resolveCollisions(c);
      c._yaw = Math.atan2(prey.x - c.x, prey.z - c.z);
      c._knownX = prey.x;
      c._knownZ = prey.z;
      break;
    }
    c._blink = 9 + roll(c) * 7;
    c._watched = false;
    eventBus?.emit?.('creature:blink', c);
  }

  function callOthers(c) {
    eventBus?.emit?.('siren:call', c);
    for (const o of creatures) {
      if (o === c || o.friend || o.state === 'CHASE' || o.state === 'STAGGERED' || o.state === 'FLEEING') continue;
      if (Math.hypot(o.x - c.x, o.z - c.z) > 75) continue;
      o._knownX = c._knownX + (roll(o) - 0.5) * 12;
      o._knownZ = c._knownZ + (roll(o) - 0.5) * 12;
      o.aware = Math.max(o.aware, 0.5);
      enter(o, 'INVESTIGATE');
    }
  }

  /** Next place worth checking around the last known one: behind a trunk, further along the way the player went. */
  function pickSearchPoint(c) {
    const a = roll(c) * TAU;
    const x = c._knownX + c._headX * 0.8 + Math.cos(a) * 6;
    const z = c._knownZ + c._headZ * 0.8 + Math.sin(a) * 6;
    const t = solid.cover(x, z, 6);
    if (t) {
      const l = Math.hypot(t.x - c.x, t.z - c.z) || 1;
      c._goalX = t.x + ((t.x - c.x) / l) * (t.r + 0.9);
      c._goalZ = t.z + ((t.z - c.z) / l) * (t.r + 0.9);
    } else {
      c._goalX = x;
      c._goalZ = z;
    }
    c._wait = 1.1 + roll(c) * 1.4;
    c._time = 0;
  }

  /** Nudges somebody the player cannot see towards the neighbourhood, not the exact spot. */
  function sendSomeone(state) {
    let best = null;
    let score = -1;
    for (const c of creatures) {
      if (c.friend || (c.state !== 'PATROL' && c.state !== 'SEARCH')) continue;
      const s = roll(c) + (c.type === director.lastType ? -1 : 0) + (c.distanceToPlayer < 70 ? 0.4 : 0);
      if (s > score) {
        score = s;
        best = c;
      }
    }
    if (!best) return;
    director.lastType = best.type;
    if (best.distanceToPlayer > 60) {
      const a = Math.atan2(prey.fx, prey.fz) + Math.PI + (roll(best) - 0.5) * 2.6;
      best.x = clamp(prey.x + Math.sin(a) * 46, -WORLD_BOUND + 6, WORLD_BOUND - 6);
      best.z = clamp(prey.z + Math.cos(a) * 46, -WORLD_BOUND + 6, WORLD_BOUND - 6);
      resolveCollisions(best);
    }
    // Later in the night the hint gets better
    const blur = 20 - state.progression.shardsCollected;
    const a = roll(best) * TAU;
    best._knownX = prey.x + prey.fx * 6 + Math.cos(a) * blur;
    best._knownZ = prey.z + prey.fz * 6 + Math.sin(a) * blur;
    best._homeX = clamp(prey.x, -WORLD_BOUND + 20, WORLD_BOUND - 20);
    best._homeZ = clamp(prey.z, -WORLD_BOUND + 20, WORLD_BOUND - 20);
    enter(best, 'INVESTIGATE');
  }

  // --- The player is behind walls -----------------------------------------------

  /** Waits outside, close enough to be seen through the door, and knocks. */
  function besiege(c, rank, dt, elapsed) {
    const post = rank % 3;
    const tx = CABIN_X + (post === 0 ? 1.1 * c._side : post === 1 ? -6.4 : 6.4);
    const tz = CABIN_Z + (post === 0 ? 8.4 : -1.2);
    c._nerve += dt;
    if (c._nerve > 17 + director.habits.cabin * 22) {
      c._nerve = 0;
      c.aware = 0;
      // Someone who always runs home gets waited for, out of sight
      const t = director.habits.cabin > 0.5 && rank === 0 ? solid.cover(CABIN_X + 7 * c._side, CABIN_Z + 14, 8) : null;
      if (t) {
        c._goalX = t.x + c._side * (t.r + 0.8);
        c._goalZ = t.z + 0.6;
        enter(c, 'SEARCH');
        c._left = 0;
        c._wait = 16;
      } else {
        c._homeX = CABIN_X + (roll(c) - 0.5) * 120;
        c._homeZ = CABIN_Z - 50 - roll(c) * 30;
        enter(c, 'PATROL');
        c._wait = 0;
      }
      return 0;
    }
    const d = Math.hypot(tx - c.x, tz - c.z);
    if (d > 0.7) return walk(c, tx, tz, c._spec.stalkSpeed, dt);
    face(c, prey.x, prey.z, dt, 5);
    c._guard -= dt;
    if (rank === 0 && c._guard <= 0) {
      c._guard = 6 + roll(c) * 6;
      eventBus?.emit?.('cabin:knock', { x: CABIN_X + (post === 1 ? -3.6 : post === 2 ? 3.6 : 1.8 * c._side), z: CABIN_Z + (post === 0 ? 3.1 : -1.2) });
    }
    return 0;
  }

  // --- Step ---------------------------------------------------------------------

  function strike(c, dist, state) {
    const spec = c._spec;
    c.attackCooldown = spec.attackCooldown;
    if (prey.cabin || dist > spec.attackReach + 0.95 || state.screen !== 'playing') return;
    const p = state.player;
    p.health = Math.max(0, p.health - spec.damage);
    p.damageFlash = Math.min(1, (p.damageFlash || 0) + 0.85);
    if (p.health <= 0) {
      p.killer = c.id;
      if (!state.deathReason) state.deathReason = LAST_WORDS[c.type] || 'Você não viu o que era.';
    }
    const inView = ((c.x - prey.x) * prey.fx + (c.z - prey.z) * prey.fz) / Math.max(dist, 0.01) > 0.45;
    eventBus?.emit?.('player:damage', { amount: spec.damage, source: c.name, creatureType: c.type, x: c.x, z: c.z, inView });
  }

  function update(dt, elapsed, state, playerPos, playerForward) {
    if (!state || !playerPos) return;
    const step = clamp(dt, 0, 0.05);
    if (step <= 0) return;
    solid.sync();
    readPrey(step, elapsed, state, playerPos, playerForward);
    const finale = Boolean(state.progression.portalOpen);
    const heat = state.progression.shardsCollected / 10;

    for (let i = wards.length - 1; i >= 0; i--) if ((wards[i].left -= step) <= 0) wards.splice(i, 1);

    // Nearest first: rank decides who leads, who flanks and who casts a shadow
    order.length = 0;
    friends.length = 0;
    let hunters = 0;
    let nearest = 1e9;
    for (const c of creatures) {
      c.distanceToPlayer = Math.hypot(prey.x - c.x, prey.z - c.z);
      if (c.friend) {
        friends.push(c);
        continue;
      }
      if (c.state === 'CHASE' || c.state === 'WINDUP' || c.state === 'ATTACK') hunters++;
      if (c.state !== 'FLEEING' && c.state !== 'CALM') nearest = Math.min(nearest, c.distanceToPlayer);
      let k = order.length;
      while (k > 0 && order[k - 1].distanceToPlayer > c.distanceToPlayer) k--;
      order.splice(k, 0, c);
    }
    const send = director.update({
      dt: step, elapsed, hunters, nearest, shards: state.progression.shardsCollected, inCabin: prey.cabin,
      hurt: state.player.health < 45, finale, lightOn: prey.light, still: prey.still > 1,
    });
    if (send) sendSomeone(state);

    let dread = 0;
    let drain = 0;
    let rumble = Math.max(0, (state.player.sirenRumble || 0) - step * 1.65);
    let active = 0; // hunters already walked through, for ranks
    const shadowAt = order.length > 1 ? order[1].distanceToPlayer + 0.25 : 1e9;

    for (let n = 0; n < creatures.length; n++) {
      const c = n < order.length ? order[n] : friends[n - order.length];
      const spec = c._spec;
      const dist = c.distanceToPlayer;
      c._time += step;
      if (c.revealedTimer > 0) c.revealedTimer = Math.max(0, c.revealedTimer - step);
      if (c.attackCooldown > 0) c.attackCooldown = Math.max(0, c.attackCooldown - step);
      if (c._hit > 0) c._hit = Math.max(0, c._hit - step * 4.5);
      c._sense -= step;
      if (c._sense <= 0) {
        c._sense += 0.1;
        sense(c, dist, heat);
      }

      const busy = c.state === 'STAGGERED' || c.state === 'FLEEING' || c.state === 'WINDUP' || c.state === 'ATTACK' || c.state === 'CALM' || c.state === 'GUARD';
      const hunting = c.state === 'CHASE' || c.state === 'STALK';
      const allowed = finale || c.state === 'CHASE' || (hunters < director.maxHunters && director.phase !== 'rest');
      const rank = c.state === 'CHASE' ? active++ : active;
      let speed = 0;

      // Looking at the tall one hurts
      if (c.type === 'slender' && !prey.cabin && c.state !== 'FLEEING' && c.state !== 'CALM') {
        if (c._watched && dist < 28) {
          const k = clamp(1 - dist / 28, 0, 1);
          dread = Math.max(dread, 0.2 + k * 0.78);
          drain += 1.8 + k * 6.2;
        } else if (dist < 10) {
          dread = Math.max(dread, 0.28);
          drain += 2;
        }
      }
      if (c.type === 'siren' && c.state !== 'STAGGERED' && c.state !== 'CALM') {
        c._tremor -= step;
        if (c._tremor <= 0) {
          c._tremor = c.state === 'CHASE' ? 0.92 : 1.38;
          if (dist < 58) rumble = Math.max(rumble, clamp(1 - dist / 58, 0, 1) * 0.92);
        }
      }

      if (!busy) {
        // Light that burns: everyone who can see it keeps away
        if (c.type !== 'eyeless') {
          for (const w of wards) {
            if (Math.hypot(c.x - w.x, c.z - w.z) > w.r) continue;
            c._fromX = w.x;
            c._fromZ = w.z;
            c.fleeTimer = 1.6 + roll(c);
            enter(c, 'FLEEING');
          }
        }
        if (finale && n < 5 && !hunting && c.state !== 'FLEEING') {
          c.aware = 1;
          learn(c, prey.x, prey.z);
          enter(c, 'CHASE');
        }
        // Before the first hunt they keep their distance: a shape that walks off between the trees
        if (director.grace > 0 && !hunting && c.type !== 'siren' && dist < 15 && !prey.cabin && state.screen === 'playing' && !c.friend) {
          c._fromX = prey.x;
          c._fromZ = prey.z;
          c.fleeTimer = 1.5 + roll(c);
          enter(c, 'FLEEING');
        }
        // Touching distance: no need to be sure
        if (c.state !== 'FLEEING' && !prey.cabin && dist <= spec.attackReach && c.attackCooldown <= 0 && state.screen === 'playing' && (c.type !== 'slender' || !c._watched) && (c._seen || c._heard || dist < 1.5)) {
          enter(c, 'WINDUP');
          c.isWindingUp = true;
          // Someone who parries everything stops getting the same rhythm
          c.windupTimer = spec.windupDuration * (1 + (roll(c) - 0.3) * director.habits.parry * 0.9);
        }
      }

      switch (c.state) {
        case 'STAGGERED':
          c.staggerTimer -= step;
          if (c.staggerTimer <= 0) {
            c.staggerTimer = 0;
            if (c.fleeTimer <= 0) c.fleeTimer = 9;
            enter(c, 'FLEEING');
          }
          break;

        case 'FLEEING': {
          c.fleeTimer -= step;
          const dx = c.x - c._fromX;
          const dz = c.z - c._fromZ;
          const l = Math.hypot(dx, dz) || 1;
          speed = walk(c, c.x + (dx / l) * 14, c.z + (dz / l) * 14, spec.fleeSpeed, step);
          if (c.fleeTimer <= 0 || dist >= 42) {
            c.fleeTimer = 0;
            c.hp = Math.min(c.maxHp, Math.max(c.hp, c.maxHp * 0.6));
            c.aware = Math.min(c.aware, 0.6);
            c._homeX = c.x;
            c._homeZ = c.z;
            enter(c, c.type === 'rake' && c._again ? 'STALK' : 'PATROL');
            c._again = false;
          }
          break;
        }

        case 'WINDUP':
          c.isWindingUp = true;
          face(c, prey.x, prey.z, step, 11);
          // Turning round in time stops the tall one
          if (c.type === 'slender' && c._watched && c._time > 0.12) {
            c.attackCooldown = 1.4;
            blink(c, 16, 26, -1);
            enter(c, 'STALK');
            break;
          }
          c.windupTimer -= step;
          if (c.windupTimer <= 0) {
            enter(c, 'ATTACK');
            c._flash = 0.18;
            strike(c, dist, state);
          }
          break;

        case 'ATTACK':
          c._flash -= step;
          if (c._flash > 0) break;
          if (c.type === 'rake' && !finale) {
            // Bites and is gone before the light finds it
            c._fromX = prey.x;
            c._fromZ = prey.z;
            c.fleeTimer = 2.4 + roll(c) * 1.4;
            c._again = true;
            enter(c, 'FLEEING');
          } else enter(c, 'CHASE');
          break;

        case 'CALM':
          c._soothed -= step;
          face(c, prey.x, prey.z, step, 2);
          if (c._soothed <= 0) {
            c.aware = 0;
            c.attackCooldown = 2.5;
            c._homeX = clamp(c.x + (c.x - prey.x) * 3, -WORLD_BOUND + 10, WORLD_BOUND - 10);
            c._homeZ = clamp(c.z + (c.z - prey.z) * 3, -WORLD_BOUND + 10, WORLD_BOUND - 10);
            enter(c, 'PATROL');
            c._wait = 0;
          }
          break;

        case 'GUARD': {
          c._guard -= step;
          let foe = null;
          if (c._guard <= 0) for (const o of order) if ((o.state === 'CHASE' || o.state === 'WINDUP') && Math.hypot(o.x - c.x, o.z - c.z) < 9) { foe = o; break; }
          if (foe) {
            const d = Math.hypot(foe.x - c.x, foe.z - c.z);
            speed = walk(c, foe.x, foe.z, spec.chaseSpeed * 1.5, step);
            if (d < 1.9 + foe.radius) {
              foe.staggerTimer = 2.8;
              foe.fleeTimer = 10;
              foe._fromX = c.x;
              foe._fromZ = c.z;
              foe._hit = 1;
              foe.aware = 0;
              enter(foe, 'STAGGERED');
              c._guard = finale ? 5 : 16;
              eventBus?.emit?.('creature:held', { x: foe.x, z: foe.z, by: c.id });
            }
          } else if (dist > 60) {
            blink(c, 20, 28, -1);
          } else if (dist > 7.5) speed = walk(c, prey.x - prey.fx * 5 + c._side * 2.5, prey.z - prey.fz * 5, dist > 14 ? spec.chaseSpeed * 1.25 : spec.stalkSpeed, step);
          else face(c, prey.x, prey.z, step, 2);
          break;
        }

        case 'STALK':
        case 'CHASE': {
          if (prey.cabin && !finale) {
            speed = besiege(c, rank, step, elapsed);
            break;
          }
          c._lost += step;
          if (!finale && director.phase === 'rest' && dist > 9 && c.type !== 'eyeless') {
            // Called off: melts back into the trees
            c.aware = 0;
            c._homeX = clamp(prey.x - prey.fx * 55, -WORLD_BOUND + 10, WORLD_BOUND - 10);
            c._homeZ = clamp(prey.z - prey.fz * 55, -WORLD_BOUND + 10, WORLD_BOUND - 10);
            enter(c, 'PATROL');
            c._wait = 0;
            break;
          }
          if (finale) {
            c._lost = 0;
            c._knownX = prey.x;
            c._knownZ = prey.z;
          }
          if (c._lost > spec.memory || c.aware <= 0.02) {
            // One last guess from the way the player was heading
            c._knownX += c._headX * 1.2;
            c._knownZ += c._headZ * 1.2;
            c.aware = 0.5;
            c._left = 3 + Math.round(heat * 3) + (director.habits.dark > 0.6 ? 1 : 0);
            enter(c, 'SEARCH');
            pickSearchPoint(c);
            break;
          }
          if (c.state === 'STALK' && allowed && (c.type === 'eyeless' || (c.type === 'slender' && dist < 15))) enter(c, 'CHASE');
          speed = HUNT[c.type](c, dist, step, elapsed, state, rank, allowed);
          break;
        }

        case 'INVESTIGATE': {
          if (notice(c, dist)) break;
          const d = Math.hypot(c._knownX - c.x, c._knownZ - c.z);
          if (d > 1.6 && c._time < 40) speed = walk(c, c._knownX, c._knownZ, lerp(spec.patrolSpeed, spec.stalkSpeed, 0.7), step);
          else {
            c._left = 2 + Math.round(heat * 2);
            enter(c, 'SEARCH');
            pickSearchPoint(c);
          }
          break;
        }

        case 'SEARCH': {
          if (notice(c, dist)) break;
          const d = Math.hypot(c._goalX - c.x, c._goalZ - c.z);
          if (d > 0.9 && c._time < 12) speed = walk(c, c._goalX, c._goalZ, spec.stalkSpeed * 0.9, step);
          else {
            c._yaw += Math.sin(c._time * 1.7 + c._phase) * step * 1.9;
            c._wait -= step;
            if (c._wait <= 0) {
              if (c._left-- > 0) pickSearchPoint(c);
              else {
                c._homeX = lerp(c._homeX, c._knownX, 0.5);
                c._homeZ = lerp(c._homeZ, c._knownZ, 0.5);
                enter(c, 'PATROL');
              }
            }
          }
          break;
        }

        case 'PATROL':
        default: {
          if (notice(c, dist)) break;
          if (c.type === 'rake' && director.phase !== 'rest' && dist < 60) {
            const s = follow(c, elapsed, step);
            if (s >= 0) {
              speed = s;
              break;
            }
          }
          if (c._wait > 0) c._wait -= step;
          else if (Math.hypot(c._goalX - c.x, c._goalZ - c.z) < 1.8 || c._time > 45) {
            c._time = 0;
            pickPatrolPoint(c);
          } else speed = walk(c, c._goalX, c._goalZ, spec.patrolSpeed, step);
        }
      }

      c.y = groundY(c.x, c.z);
      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.y = c._yaw;

      const visible = dist < spec.maxVisibleDist || c.revealedTimer > 0;
      c.mesh.visible = visible;
      if (!visible) continue;
      // Only the two closest cast shadows: each caster costs one draw per shadow map
      c._model.setShadow(dist < 14 && dist <= shadowAt);
      c._model.setReveal(c.revealedTimer > 0 ? Math.min(1, c.revealedTimer) : 0);
      c._model.setWindup(c.isWindingUp ? 0.55 + Math.sin(elapsed * 24) * 0.35 : 0);
      c._model.setHitFlash(c._hit);
      if (dist > 70) {
        c._anim += step;
        if (c._anim < 0.08) continue;
        c._model.animate(elapsed + c._phase, c.state, speed, c._anim);
        c._anim = 0;
      } else {
        // A held stare freezes the tall one completely
        const t = c.type === 'slender' && c._watched && hunting ? c._phase : elapsed + c._phase;
        c._model.animate(t, c.state === 'GUARD' ? 'PATROL' : c.state, speed, step);
      }
    }

    const p = state.player;
    const close = nearest < 9 ? (1 - nearest / 9) * 0.24 : 0;
    p.staticIntensity += (Math.max(dread, close) - (p.staticIntensity || 0)) * Math.min(1, step * 4);
    if (drain > 0 && state.screen === 'playing') p.sanity = Math.max(0, p.sanity - drain * step);
    p.sirenRumble = clamp(rumble, 0, 1);
    const danger = hunters > 0 ? 44 : nearest < 18 ? (1 - nearest / 18) * 32 : 0;
    const bpm = clamp(62 + danger + (1 - p.health / p.maxHealth) * 36 + (1 - p.sanity / p.maxSanity) * 26, 60, 165);
    p.heartbeatRate += (bpm - p.heartbeatRate) * Math.min(1, step * 2.5);
    state.mood.dread = director.dread;
    state.mood.hunt = director.hunt;
  }

  /** Suspicion turning into certainty. Returns true if the creature changed its mind this step. */
  function notice(c, dist) {
    if (prey.cabin) return false;
    if (c.aware >= 1) {
      c._nerve = 0;
      enter(c, 'STALK');
      eventBus?.emit?.('creature:spotted', c);
      return true;
    }
    if (c.aware > 0.4 && c.state === 'PATROL' && (c._seen > 0 || c._heard)) {
      enter(c, 'INVESTIGATE');
      return true;
    }
    return false;
  }

  // --- What the player does to them ---------------------------------------------

  function handleMeleeHit(origin, forward, range = CONFIG.PLAYER.MELEE_RANGE, hasWeapon = true) {
    const l = Math.hypot(forward.x, forward.z) || 1;
    const fx = forward.x / l;
    const fz = forward.z / l;
    let best = null;
    let bestD = 1e9;
    for (const c of creatures) {
      if (c.friend) continue;
      const dx = c.x - origin.x;
      const dz = c.z - origin.z;
      const d = Math.hypot(dx, dz);
      if (d > range + c.radius * 0.45 || d >= bestD) continue;
      if (d > 1.8 && (dx * fx + dz * fz) / d <= 0.35) continue;
      best = c;
      bestD = d;
    }
    if (!best) return { hit: false };

    const parried = Boolean(best.isWindingUp);
    if (parried) director.habits.parry = clamp(director.habits.parry + 0.22, 0, 1);
    best.hp = Math.max(10, best.hp - (hasWeapon ? (parried ? 45 : 30) : 12));
    const beaten = best.hp <= 10;
    const nx = bestD > 0.001 ? (best.x - origin.x) / bestD : fx;
    const nz = bestD > 0.001 ? (best.z - origin.z) / bestD : fz;
    const knock = hasWeapon ? (parried ? 5.2 : 3.8) : 1.8;
    best.x += nx * knock;
    best.z += nz * knock;
    resolveCollisions(best);
    best.y = groundY(best.x, best.z);
    best.mesh.position.set(best.x, best.y, best.z);
    best.staggerTimer = hasWeapon ? (parried ? 2.5 : 1.2) : 0.8;
    best.fleeTimer = beaten ? 26 : hasWeapon ? 9 : 3.5;
    best.attackCooldown = hasWeapon ? 1.85 : 1.2;
    best.windupTimer = 0;
    enter(best, 'STAGGERED');
    best._fromX = origin.x;
    best._fromZ = origin.z;
    best._again = false;
    best._hit = 1;
    best.distanceToPlayer = Math.hypot(best.x - origin.x, best.z - origin.z);
    best._model.setWindup(0);
    best._model.setHitFlash(1);
    best._model.animate(0, 'STAGGERED', 0, 0.016);
    return {
      hit: true, creatureId: best.id, creatureType: best.type, creatureName: best.name, parried, beaten, repelled: true,
      point: { x: best.x, y: best.y + best.height * 0.55, z: best.z }, newState: best.state,
    };
  }

  /** A noise the player made: running, swinging. */
  function alertNoise(pos, radius = 26) {
    for (const c of creatures) {
      const d = Math.hypot(c.x - pos.x, c.z - pos.z);
      if (c.friend || d > radius * c._spec.hearing || c.state === 'STAGGERED' || c.state === 'FLEEING' || c.state === 'CALM') continue;
      const miss = c.type === 'eyeless' ? d * 0.06 : d * 0.2;
      learn(c, pos.x + (roll(c) - 0.5) * miss, pos.z + (roll(c) - 0.5) * miss);
      c.aware = Math.min(1, c.aware + 0.22);
      if (c.state === 'PATROL') enter(c, 'INVESTIGATE');
    }
  }

  /** A noise somewhere else. Whoever is not looking straight at the player goes to see. Returns how many. */
  function decoy(pos, radius = 34) {
    let fooled = 0;
    for (const c of creatures) {
      const d = Math.hypot(c.x - pos.x, c.z - pos.z);
      if (c.friend || d > radius * Math.max(1, c._spec.hearing) || c.type === 'slender') continue;
      if (c.state === 'STAGGERED' || c.state === 'FLEEING' || c.state === 'CALM' || c.state === 'WINDUP') continue;
      if (c._seen > 0.3 && c.distanceToPlayer < 9) continue;
      c._knownX = pos.x;
      c._knownZ = pos.z;
      c._headX = c._headZ = 0;
      c._lost = 0;
      c._print = -1;
      c.aware = 0.3;
      c.state = '';
      enter(c, 'INVESTIGATE');
      fooled++;
    }
    return fooled;
  }

  /** A light nobody with eyes will come near, for `seconds`. */
  function ward(pos, radius, seconds) {
    wards.push({ x: pos.x, z: pos.z, r: radius, left: seconds });
  }

  /** The music box is playing here. Call every step while it does. */
  function soothe(pos, radius, dt, finale) {
    for (const c of creatures) {
      if (c.friend || c.state === 'STAGGERED' || Math.hypot(c.x - pos.x, c.z - pos.z) > radius) continue;
      const kin = REMEMBERS[c.id];
      if (finale && !kin) continue;
      enter(c, 'CALM');
      c._soothed = 2.5;
      if (!kin) continue;
      c._remember += dt;
      if (c._remember > 5) {
        c.friend = true;
        c.aware = 0;
        c._guard = 0;
        enter(c, 'GUARD');
        eventBus?.emit?.('creature:remember', { id: c.id, who: kin });
      }
    }
  }

  /** Pulse: shows everyone within reach for a moment. */
  function revealPulse(origin, radius = 65) {
    for (const c of creatures) {
      if (Math.hypot(c.x - origin.x, c.z - origin.z) > radius) continue;
      c.revealedTimer = 3.5;
      c.mesh.visible = true;
      c._model.setReveal(1);
    }
  }

  /** After the player wakes at the lamp post again: everybody loses them, nobody forgets who they are. */
  function scatter() {
    trail.clear();
    wards.length = 0;
    director.turn('rest');
    director.grace = 18;
    director.dread = director.hunt = 0;
    for (const c of creatures) {
      if (c.friend) {
        c.x = SPAWN_X + c._side * 7;
        c.z = SPAWN_Z + 6;
        resolveCollisions(c);
        continue;
      }
      const pos = sanitizeSpawn(INITIAL_SPAWNS[c._index].x, INITIAL_SPAWNS[c._index].z);
      c.x = pos.x;
      c.z = pos.z;
      resolveCollisions(c);
      c._homeX = c.x;
      c._homeZ = c.z;
      c.aware = c.staggerTimer = c.fleeTimer = 0;
      c.attackCooldown = 2;
      c.hp = c.maxHp;
      enter(c, 'PATROL');
    }
  }

  reset();

  return { creatures, director, solid, update, handleMeleeHit, alertNoise, decoy, ward, soothe, revealPulse, scatter, reset };
}
