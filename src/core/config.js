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
      treeCount: 1500,
      rockCount: 260,
      groundCover: 1.0,
      shadows: true,
      shadowMapSize: 2048,
      particles: 1.0,
    },
    medium: {
      pixelRatio: 1.15,
      treeCount: 1150,
      rockCount: 170,
      groundCover: 0.6,
      shadows: true,
      shadowMapSize: 1024,
      particles: 0.65,
    },
    low: {
      pixelRatio: 0.85,
      treeCount: 800,
      rockCount: 100,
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
    subtitle: 'A névoa observa em silêncio.',
  },
  {
    index: 1,
    name: 'Fissura do Purgatório',
    minShards: 3,
    maxShards: 5,
    corruption: 0.3,
    subtitle: 'O céu começa a sangrar cinzas.',
  },
  {
    index: 2,
    name: 'Entre o Céu e o Inferno',
    minShards: 6,
    maxShards: 8,
    corruption: 0.6,
    subtitle: 'A floresta já não obedece ao tempo.',
  },
  {
    index: 3,
    name: 'Limiar do Vazio',
    minShards: 9,
    maxShards: 9,
    corruption: 0.9,
    subtitle: 'Resta apenas um eco antes da ruptura.',
  },
  {
    index: 4,
    name: 'THE VOID',
    minShards: 10,
    maxShards: 10,
    corruption: 1.0,
    subtitle: 'O portal se abriu. Atravesse agora.',
  },
];

/**
 * Diegetic lore notes scattered near the cabin and landmarks.
 */
export const LORE_NOTES = [
  {
    id: 'note_cabin',
    title: 'Diário da Cabana — Página Rasgada',
    body: 'Não desligue a lanterna quando o vento parar. A criatura odeia a luz, mas aprende o ritmo dos seus passos. Pegue o facão sobre a mesa: ele segura poucos golpes antes de partir. Os dez fragmentos são a única chave para reabrir o arco ao norte.',
  },
  {
    id: 'note_ashes',
    title: 'Carta do Vigia',
    body: 'Cada fragmento recolhido rasga mais um pouco o véu. Na terceira marca o céu empalidece; na sexta, a terra parece respirar ao contrário. Se sentir o pulso do Vazio, use-o com cuidado — ele revela a direção dos ecos, mas devora sua lucidez.',
  },
  {
    id: 'note_well',
    title: 'Inscrição do Poço',
    body: 'Aqui não existe céu nem inferno, apenas o corredor entre ambos. Ouça o coração. Se acelerar, não corra às cegas: agache, apague o feixe e deixe a sombra passar.',
  },
  {
    id: 'note_altar',
    title: 'Juramento Quebrado',
    body: 'Dez estilhaços para selar a fenda. Dez ecos para abri-la de novo. Quando o décimo brilhar, não olhe para trás — corra direto para o portal.',
  },
];
