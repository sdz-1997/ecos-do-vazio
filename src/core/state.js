import { CONFIG, ITEMS, VOID_PHASES } from './config.js';

export const EVENT_NAMES = [
  'game:start',
  'game:pause',
  'game:resume',
  'game:restart',
  'game:gameover',
  'game:victory',
  'quality:change',
  'audio:toggle',
  'item:pickup',
  'flashlight:toggle',
  'weapon:swing',
  'weapon:hit',
  'weapon:broken',
  'player:damage',
  'player:footstep',
  'void:pulse',
  'void:phase',
  'portal:opened',
  'lore:open',
  'lore:close',
  'item:use', // { item, ok }
  'item:break', // a thrown bottle landed: { x, z, fooled }
  'flare:lit',
  'music:start',
  'music:stop',
  'memory:lost', // { left, cause }
  'game:wake', // back at the lamp post, keeping what was found
  'creature:spotted',
  'creature:flinch',
  'creature:blink',
  'creature:remember', // { id, who }
  'creature:held',
  'siren:call',
  'cabin:knock',
  'scare', // { kind, x, z } something staged by fx/scares.js
];

/**
 * Lightweight pub/sub event bus decoupled from Three.js and DOM layers.
 */
export function createEventBus() {
  const listeners = new Map();
  for (const name of EVENT_NAMES) {
    listeners.set(name, new Set());
  }

  function on(ev, fn) {
    if (typeof fn !== 'function') return () => {};
    let bucket = listeners.get(ev);
    if (!bucket) {
      bucket = new Set();
      listeners.set(ev, bucket);
    }
    bucket.add(fn);
    return () => off(ev, fn);
  }

  function off(ev, fn) {
    const bucket = listeners.get(ev);
    if (bucket) {
      bucket.delete(fn);
    }
  }

  function emit(ev, data) {
    const bucket = listeners.get(ev);
    if (!bucket || bucket.size === 0) return;
    for (const fn of [...bucket]) {
      fn(data);
    }
  }

  return { on, off, emit };
}

/**
 * Map collected shard count to its void phase metadata and normalized corruption [0..1].
 */
export function getVoidPhaseForShards(count) {
  const safeCount = Math.max(0, Math.min(CONFIG.TOTAL_SHARDS, Math.floor(count || 0)));
  let phase = VOID_PHASES[0];
  if (safeCount >= 10) {
    phase = VOID_PHASES[4];
  } else if (safeCount >= 9) {
    phase = VOID_PHASES[3];
  } else if (safeCount >= 6) {
    phase = VOID_PHASES[2];
  } else if (safeCount >= 3) {
    phase = VOID_PHASES[1];
  }
  return {
    index: phase.index,
    name: phase.name,
    corruption: safeCount / CONFIG.TOTAL_SHARDS,
  };
}

/**
 * Create a fresh initial game state object for Ecos do Vazio.
 */
export function createGameState(quality = 'high') {
  const resolvedQuality = Object.prototype.hasOwnProperty.call(CONFIG.QUALITY_PRESETS, quality)
    ? quality
    : 'high';

  return {
    screen: 'title',
    quality: resolvedQuality,
    muted: false,
    /** 0 to 1, as shown in the menu */
    volume: 1,
    /** false keeps the scares that jump at the camera out of the run */
    scares: true,
    elapsed: 0,
    fps: 60,
    drawCalls: 0,
    deathReason: '',
    stats: {
      monstersRepelled: 0,
      hitsLanded: 0,
      notesRead: 0,
      distanceWalked: 0,
    },
    player: {
      x: CONFIG.SPAWN_POS.x,
      y: CONFIG.PLAYER.EYE_HEIGHT,
      z: CONFIG.SPAWN_POS.z,
      yaw: 0,
      pitch: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      health: 100,
      maxHealth: 100,
      stamina: 100,
      maxStamina: 100,
      sanity: 100,
      maxSanity: 100,
      isGrounded: true,
      isSprinting: false,
      isCrouching: false,
      noiseLevel: 0,
      damageFlash: 0,
      staticIntensity: 0,
      heartbeatRate: 62,
      /** id of the creature that landed the last blow */
      killer: null,
    },
    /** How the night feels right now, 0..1. Written by the director, read by light, fog and sound. */
    mood: { dread: 0, hunt: 0, gust: 0, iris: 1, caught: 0 },
    inventory: {
      items: Object.fromEntries(Object.keys(ITEMS).map((k) => [k, 0])),
      musicCooldown: 0,
      musicLeft: 0,
      hasFlashlight: false,
      flashlightOn: false,
      battery: CONFIG.FLASHLIGHT_MAX_BATTERY,
      hasWeapon: false,
      weaponName: 'Facão Enferrujado',
      weaponDurability: 0,
      maxDurability: CONFIG.WEAPON_MAX_DURABILITY,
    },
    combat: {
      swingCooldown: 0,
      swingProgress: 0,
      isSwinging: false,
      pulseCooldown: 0,
      pulseActiveTimer: 0,
      nearestShardBearing: 0,
    },
    progression: {
      shardsCollected: 0,
      totalShards: CONFIG.TOTAL_SHARDS,
      collectedShardIds: [],
      voidCorruption: 0,
      voidPhaseIndex: 0,
      voidPhaseName: 'Floresta Enluarada',
      portalOpen: false,
      activePrompt: null,
      activeLore: null,
      /** Things the player still remembers. Dying and the pulse take them one by one. */
      memory: CONFIG.MEMORY,
      pulsesUsed: 0,
      deaths: 0,
      /** Who has been reached with the music box: 'pai', 'mae' */
      remembered: [],
      /** What the objective line shows for a moment when the mind slips */
      slip: '',
    },
  };
}
