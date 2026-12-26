/**
 * Central gameplay, world, and quality configuration for Ecos do Vazio.
 */
export const CONFIG = {
  WORLD_SIZE: 280,
  WORLD_HALF: 135,
  SPAWN_POS: { x: 0, z: 32 },
  CABIN_POS: { x: 0, z: 10 },
  PORTAL_POS: { x: 0, z: -24 },
  TOTAL_SHARDS: 10,
  WEAPON_MAX_DURABILITY: 5,
  FLASHLIGHT_MAX_BATTERY: 100,
  PULSE_COOLDOWN: 6.0,
  PULSE_SANITY_COST: 7,
  /** How many things there are to forget, and how many pulses it takes to lose one */
  MEMORY: 5,
  PULSES_PER_MEMORY: 4,
  MUSIC: { SECONDS: 11, REWIND: 24, RADIUS: 15 },
  FLARE: { SECONDS: 16, RADIUS: 9 },
  BOTTLE: { SPEED: 13, NOISE: 38 },
  PLAYER: {
    EYE_HEIGHT: 1.72,
    CROUCH_HEIGHT: 1.12,
    RADIUS: 0.45,
    WALK_SPEED: 4.8,
    SPRINT_SPEED: 8.2,
    CROUCH_SPEED: 2.7,
    JUMP_SPEED: 6.2,
    GRAVITY: 18.0,
    MELEE_RANGE: 3.2,
    MELEE_COOLDOWN: 0.55,
    INTERACT_RANGE: 3.5,
  },
  QUALITY_PRESETS: {
    high: {
      pixelRatio: 1.5,
      treeCount: 3600,
      rockCount: 520,
      groundCover: 1.0,
      shadows: true,
      shadowMapSize: 2048,
      particles: 1.0,
    },
    medium: {
      pixelRatio: 1.15,
      treeCount: 2900,
      rockCount: 520,
      groundCover: 0.6,
      shadows: true,
      shadowMapSize: 1024,
      particles: 0.65,
    },
    low: {
      pixelRatio: 0.85,
      treeCount: 2200,
      rockCount: 520,
      groundCover: 0.3,
      shadows: false,
      shadowMapSize: 512,
      particles: 0.35,
    },
  },
  LANDMARKS: [
    { id: 'shard_0', name: 'Santuário das Cinzas', x: -34, z: 22 },
    { id: 'shard_1', name: 'Árvore dos Enforcados', x: 38, z: 18 },
    { id: 'shard_2', name: 'Poço do Silêncio', x: -58, z: -18 },
    { id: 'shard_3', name: 'Capela Invertida', x: 62, z: -26 },
    { id: 'shard_4', name: 'Monólito da Névoa', x: -24, z: -64 },
    { id: 'shard_5', name: 'Clareira dos Sussurros', x: 32, z: -78 },
    { id: 'shard_6', name: 'Torre Partida', x: -92, z: 54 },
    { id: 'shard_7', name: 'Ossário da Lua', x: 88, z: 64 },
    { id: 'shard_8', name: 'Altar do Purgatório', x: -86, z: -88 },
    { id: 'shard_9', name: 'Fenda do Abismo', x: 94, z: -92 },
  ],
};

/** Things that go in the pocket. The number keys use them. */
export const ITEMS = {
  bandage: { key: 1, name: 'atadura', max: 3, heal: 45 },
  pills: { key: 2, name: 'calmante', max: 3, calm: 55 },
  bottle: { key: 3, name: 'garrafa', max: 3 },
  flare: { key: 4, name: 'sinalizador', max: 3 },
  music: { key: 5, name: 'caixinha', max: 1 },
};

/**
 * Reality corruption phase metadata indexed 0..4 by shard count thresholds:
 * 0-2, 3-5, 6-8, 9, 10.
 */
export const VOID_PHASES = [
  {
    index: 0,
    name: 'Floresta Enluarada',
    minShards: 0,
    maxShards: 2,
    corruption: 0.0,
  },
  {
    index: 1,
    name: 'Fissura do Purgatório',
    minShards: 3,
    maxShards: 5,
    corruption: 0.3,
  },
  {
    index: 2,
    name: 'Entre o Céu e o Inferno',
    minShards: 6,
    maxShards: 8,
    corruption: 0.6,
  },
  {
    index: 3,
    name: 'Limiar do Vazio',
    minShards: 9,
    maxShards: 9,
    corruption: 0.9,
  },
  {
    index: 4,
    name: 'THE VOID',
    minShards: 10,
    maxShards: 10,
    corruption: 1.0,
  },
];
