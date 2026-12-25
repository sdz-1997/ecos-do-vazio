import { CONFIG, VOID_PHASES } from './config.js';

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
    },
    inventory: {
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
    },
  };
}
