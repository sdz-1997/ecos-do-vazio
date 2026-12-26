import * as THREE from 'three';
import { CONFIG } from './core/config.js';
import { createEventBus, createGameState, getVoidPhaseForShards } from './core/state.js';
import { createWorld } from './world/environment.js';
import { createCreatureManager } from './entities/creatures.js';
import { createPlayerController } from './player/controller.js';
import { createSoundEngine } from './audio/soundEngine.js';
import { createFXManager } from './fx/particles.js';
import { createScares } from './fx/scares.js';
import { createPockets } from './player/pockets.js';
import { FIRST, FORGOTTEN, REMEMBER, REMEMBER_AFTER } from './world/story.js';
import { createUI } from './ui/hud.js';
import { createPostFX } from './render/postfx.js';
import { loadAssets } from './render/assets.js';

const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.05;
const MAX_STEPS_PER_FRAME = 4;

function round2(n) {
  return Number((Number.isFinite(n) ? n : 0).toFixed(2));
}

function round3(n) {
  return Number((Number.isFinite(n) ? n : 0).toFixed(3));
}

function getCanvasAndRoot() {
  const canvas = document.getElementById('game-canvas');
  const uiRoot = document.getElementById('ui-root');
  if (!canvas || !uiRoot) {
    throw new Error('Elementos obrigatórios #game-canvas ou #ui-root não encontrados.');
  }
  return { canvas, uiRoot };
}

function initGame() {
  const { canvas, uiRoot } = getCanvasAndRoot();

  const eventBus = createEventBus();
  const state = createGameState('high');

  // Renderer setup
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false, // the HDR scene target carries its own MSAA
    powerPreference: 'high-performance',
  });
  renderer.toneMapping = THREE.NoToneMapping; // graded in postfx
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Scene & camera
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    72,
    window.innerWidth / Math.max(1, window.innerHeight),
    0.05,
    420
  );
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  // Subsystems
  const textureScale = Number(new URLSearchParams(window.location.search).get('tex')) || 1;
  const world = createWorld(scene, eventBus, state.quality, renderer, textureScale);
  const post = createPostFX(renderer);
  const creatureManager = createCreatureManager(scene, world, eventBus);
  const playerController = createPlayerController(camera, scene, canvas, eventBus);
  const soundEngine = createSoundEngine(eventBus);
  soundEngine.setFlames(world.emitters.filter((e) => e.flame));
  const fxManager = createFXManager(scene, camera, eventBus);
  const pockets = createPockets({ camera, world, creatures: creatureManager, eventBus });
  const scares = createScares({ scene, camera, world, creatures: creatureManager, eventBus, addTrauma: fxManager.addTrauma });

  function applyQuality(qualityKey) {
    const resolved = Object.prototype.hasOwnProperty.call(CONFIG.QUALITY_PRESETS, qualityKey)
      ? qualityKey
      : 'high';
    const preset = CONFIG.QUALITY_PRESETS[resolved];
    state.quality = resolved;

    post.setQuality(resolved);
    renderer.shadowMap.enabled = Boolean(preset.shadows);
    renderer.shadowMap.needsUpdate = true;

    world.setQuality(preset);
    playerController.setShadows(Boolean(preset.shadows));
    applyResolution();
  }

  // Dynamic resolution: trades pixels, never frame pacing. `resScale` is steered
  // by the smoothed frame time in animate().
  let resScale = 1;
  let resLocked = false;
  function applyResolution() {
    const preset = CONFIG.QUALITY_PRESETS[state.quality] || CONFIG.QUALITY_PRESETS.high;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.pixelRatio) * resScale);
    renderer.setSize(window.innerWidth, Math.max(1, window.innerHeight));
    post.setSize(canvas.width, canvas.height);
    world.pixelHeight = canvas.height;
  }
  renderer.shadowMap.enabled = Boolean(CONFIG.QUALITY_PRESETS[state.quality].shadows);
  world.registerSpotShadow(playerController.flashlight);
  applyResolution();

  // Scratch vectors (zero per-frame allocations)
  const playerPosVec = new THREE.Vector3(
    CONFIG.SPAWN_POS.x,
    CONFIG.PLAYER.EYE_HEIGHT,
    CONFIG.SPAWN_POS.z
  );
  const playerFwdVec = new THREE.Vector3(0, 0, -1);
  const titleLookTarget = new THREE.Vector3(0, 5.2, 6.0);

  let ambientElapsed = 0;
  let simElapsed = 0;
  let accumulator = 0;
  let lastFrameTime = performance.now();
  let lastSirenRumble = 0;
  let isResetting = false;
  let isStarting = false;
  let rafId = 0;
  let disposed = false;
  let frozen = new URLSearchParams(window.location.search).has('freeze');

  // Rolling FPS tracker
  let fpsSmooth = 60;
  let resTimer = -3; // ignore boot hitches

  function updatePlayerVectors() {
    const p = state.player;
    const cosPitch = Math.cos(p.pitch);
    playerPosVec.set(p.x, p.y, p.z);
    playerFwdVec.set(
      -Math.sin(p.yaw) * cosPitch,
      Math.sin(p.pitch),
      -Math.cos(p.yaw) * cosPitch
    );
  }

  function updateTitleCamera(t) {
    // Someone standing still with a camera, a few steps short of the lamp post
    const camX = -0.9 + Math.sin(t * 0.21) * 0.10;
    const camZ = 38.4 + Math.cos(t * 0.17) * 0.10;
    const camY = world.getHeightAt(camX, camZ) + 1.62 + Math.sin(t * 0.9) * 0.012;

    camera.position.set(camX, camY, camZ);
    // Wide screens leave the left for the title
    const shift = camera.aspect > 1.2 ? -1.7 : 0.6;
    titleLookTarget.set(shift + Math.sin(t * 0.33) * 0.10 + Math.sin(t * 1.3) * 0.02, 2.35 + Math.cos(t * 0.27) * 0.08, 28.0);
    camera.lookAt(titleLookTarget);
    camera.rotation.order = 'YXZ';
    playerPosVec.set(camX, camY, camZ);
  }

  function safeRequestPointerLock() {
    if (!canvas || typeof canvas.requestPointerLock !== 'function') return;
    try {
      const maybePromise = canvas.requestPointerLock();
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {});
      }
    } catch {
      // Ignore silently in iframes / headless browsers
    }
  }

  function safeExitPointerLock() {
    try {
      if (document.pointerLockElement && typeof document.exitPointerLock === 'function') {
        document.exitPointerLock();
      }
    } catch {
      // Ignore silently
    }
  }

  function resetRunState() {
    const preservedQuality = state.quality;
    const preservedMuted = state.muted;
    const fresh = createGameState(preservedQuality);

    state.screen = 'playing';
    state.quality = preservedQuality;
    state.muted = preservedMuted;
    state.elapsed = 0;
    state.deathReason = '';

    Object.assign(state.stats, fresh.stats);
    Object.assign(state.player, fresh.player);
    Object.assign(state.inventory, fresh.inventory);
    Object.assign(state.combat, fresh.combat);
    Object.assign(state.progression, fresh.progression);
    Object.assign(state.mood, fresh.mood);
    said.clear();

    simElapsed = 0;
    accumulator = 0;
    lastSirenRumble = 0;

    world.reset();
    creatureManager.reset();
    fxManager.reset();
    pockets.reset();
    scares.reset();
    playerController.setTaken(false);
    playerController.reset(state);
    playerController.setPosition(CONFIG.SPAWN_POS.x, CONFIG.SPAWN_POS.z, 0, 0.05);
    updatePlayerVectors();

    // Sync world shadow focus & lighting immediately on spawn
    world.update(0, ambientElapsed, state, playerPosVec);
  }

  /** Death here is not the end: back at the lamp post with everything found, and one thing less in the head. */
  function wakeAgain() {
    if (state.screen !== 'gameover' || state.progression.memory < 1) return;
    const p = state.player;
    Object.assign(p, { health: p.maxHealth, stamina: p.maxStamina, sanity: 75, killer: null, sirenRumble: 0 });
    Object.assign(state.mood, { dread: 0, hunt: 0, gust: 0, caught: 0 });
    state.inventory.battery = Math.max(35, state.inventory.battery);
    if (state.inventory.hasWeapon) state.inventory.weaponDurability = Math.max(2, state.inventory.weaponDurability);
    state.inventory.musicLeft = 0;
    state.deathReason = '';
    state.screen = 'playing';
    accumulator = 0;
    creatureManager.scatter();
    pockets.reset();
    scares.reset(false);
    playerController.setTaken(false);
    playerController.reset(state);
    playerController.setPosition(CONFIG.SPAWN_POS.x, CONFIG.SPAWN_POS.z, 0, 0.05);
    updatePlayerVectors();
    world.update(0, simElapsed, state, playerPosVec);
    safeRequestPointerLock();
    eventBus.emit('game:wake', { memory: state.progression.memory });
    ui.showToast(FORGOTTEN[CONFIG.MEMORY - state.progression.memory - 1] || 'O poste. De novo.');
  }

  /** Everything that ends a life goes through here. */
  function die() {
    const prog = state.progression;
    state.mood.caught = 0;
    state.screen = 'gameover';
    prog.deaths++;
    prog.memory = Math.max(0, prog.memory - 1);
    safeExitPointerLock();
    eventBus.emit('game:gameover', { reason: state.deathReason, memory: prog.memory });
  }

  function startGame() {
    if (isStarting) return;
    isStarting = true;
    try {
      soundEngine.init();
      soundEngine.setMuted(state.muted);

      if (state.screen === 'title') {
        state.screen = 'playing';
        state.progression.activeLore = null;
        state.progression.activePrompt = null;
        state.deathReason = '';
        simElapsed = 0;
        accumulator = 0;
        lastSirenRumble = 0;

        playerController.update(0.016, simElapsed, state, world, creatureManager);
        playerController.setPosition(CONFIG.SPAWN_POS.x, CONFIG.SPAWN_POS.z, 0, 0.05);
        updatePlayerVectors();
        world.update(0, simElapsed, state, playerPosVec);

        safeRequestPointerLock();
        state.progression.intro = true;
        ui.playIntro(() => {
          state.progression.intro = false;
          ui.showToast('Tem uma casa ali. Com luz acesa.');
        });
        eventBus.emit('game:start', { quality: state.quality });
      } else if (state.screen === 'paused') {
        resumeGame();
      }
    } finally {
      isStarting = false;
    }
  }

  function resumeGame() {
    if (state.screen !== 'paused') return;
    state.screen = 'playing';
    accumulator = 0;
    lastFrameTime = performance.now();
    safeRequestPointerLock();
    eventBus.emit('game:resume', {});
  }

  function restartGame() {
    if (isResetting) return;
    isResetting = true;
    try {
      soundEngine.init();
      soundEngine.setMuted(state.muted);
      resetRunState();
      safeRequestPointerLock();
      eventBus.emit('game:restart', { quality: state.quality });
      ui.showToast('De novo aqui.');
    } finally {
      isResetting = false;
    }
  }

  // Browsers only allow sound after a gesture: the first one anywhere wakes the forest
  const wakeAudio = () => {
    soundEngine.init();
    soundEngine.setMuted(state.muted);
  };
  window.addEventListener('pointerdown', wakeAudio, { once: true });
  window.addEventListener('keydown', wakeAudio, { once: true });

  /** The chosen volume outlives the page; storage may be blocked inside an iframe. */
  const VOLUME_KEY = 'ecos-do-vazio:volume';
  function setVolume(value, save = true) {
    state.volume = Math.min(1, Math.max(0, Number(value) || 0));
    soundEngine.setVolume(state.volume);
    if (!save) return;
    if (state.muted && state.volume > 0) toggleMute();
    try {
      localStorage.setItem(VOLUME_KEY, String(state.volume));
    } catch {
      // Not remembered next time, nothing else changes
    }
  }
  try {
    const saved = localStorage.getItem(VOLUME_KEY);
    if (saved !== null) setVolume(saved, false);
  } catch {
    // Storage blocked: start at full volume
  }

  function toggleMute() {
    state.muted = !state.muted;
    soundEngine.setMuted(state.muted);
    eventBus.emit('audio:toggle', { muted: state.muted });
  }

  function closeLore() {
    if (!state.progression.activeLore) return;
    state.progression.activeLore = null;
    eventBus.emit('lore:close', {});
  }

  function onQualitySelected(q) {
    applyQuality(q);
    eventBus.emit('quality:change', { quality: state.quality });
  }

  // UI setup
  const ui = createUI(uiRoot, eventBus, {
    onStart: startGame,
    onResume: resumeGame,
    onRestart: restartGame,
    onQualityChange: onQualitySelected,
    onMuteToggle: toggleMute,
    onVolumeChange: setVolume,
    onCloseLore: closeLore,
    onWake: wakeAgain,
    onScaresToggle: () => {
      state.scares = !state.scares;
    },
  });

  // EventBus gameplay feedback & state listeners
  const unsubscribers = [];
  function onBus(ev, handler) {
    unsubscribers.push(eventBus.on(ev, handler));
  }

  /** Lines said once per run. */
  const said = new Set();
  const once = (key, tone) => {
    if (said.has(key) || !FIRST[key]) return;
    said.add(key);
    ui.showToast(FIRST[key], tone);
  };
  let barks = 0;

  onBus('item:pickup', (data) => {
    if (!data) return;
    if (data.type === 'pocket') {
      once(data.kind);
      return;
    }
    const left = CONFIG.TOTAL_SHARDS - (data.shardsCollected ?? state.progression.shardsCollected);
    const line = {
      flashlight: 'Funciona. F liga e desliga.',
      weapon: 'Cego, mas serve. Clique pra golpear.',
      whetstone: 'Pronto. Mais cinco golpes.',
      battery: 'Pilha.',
      shard: left === 9 ? 'É um pedaço do arco. Faltam nove. Q mostra o que tem em volta.' : [8, 6, 5, 3, 2].includes(left) ? `Faltam ${['', '', 'dois', 'três', '', 'cinco', 'seis', '', 'oito'][left]}.` : '', // the rest are spoken by void:phase
    }[data.type];
    if (line) ui.showToast(line);
  });

  onBus('item:use', (d) => {
    if (d.full) ui.showToast('Não cabe mais no bolso.');
    else if (!d.ok && d.item === 'music' && !d.none) ui.showToast('A corda ainda está presa. Espera um pouco.');
    else if (!d.ok && !d.none && d.item === 'bandage') ui.showToast('Não estou sangrando.');
    else if (!d.ok && !d.none && d.item === 'pills') ui.showToast('Agora não. Guarda.');
  });
  onBus('item:break', (d) => {
    if (d.fooled && !said.has('fooled')) {
      said.add('fooled');
      ui.showToast('Foi atrás do barulho.');
    }
  });
  onBus('memory:lost', (d) => ui.showToast(FORGOTTEN[CONFIG.MEMORY - d.left - 1], 'danger'));
  onBus('creature:remember', (d) => {
    if (!state.progression.remembered.includes(d.who)) state.progression.remembered.push(d.who);
    ui.showToast(REMEMBER[d.who]);
    setTimeout(() => state.screen === 'playing' && ui.showToast(REMEMBER_AFTER[d.who]), 5200);
  });
  onBus('siren:call', () => once('siren'));
  onBus('cabin:knock', () => once('knock'));
  onBus('scare', (d) => {
    if (d.sound !== 'bark' || d.delay) return;
    barks++;
    once(barks > 3 ? 'bark2' : 'bark');
  });

  onBus('weapon:broken', () => {
    ui.showToast('Quebrou. Preciso de uma pedra de amolar.', 'danger');
  });

  onBus('void:phase', (data) => {
    const line = ['', 'O chão está abrindo.', 'Tem coisa caindo do céu. Devagar.', 'Ele sabe que falta um.'][data?.index ?? state.progression.voidPhaseIndex];
    if (line) ui.showToast(line);
  });

  onBus('portal:opened', () => {
    ui.showToast('O arco acendeu. Corre.', 'danger');
  });

  onBus('lore:open', () => {
    safeExitPointerLock();
  });

  onBus('lore:close', () => {
    state.progression.activeLore = null;
  });

  onBus('game:pause', () => {
    if (state.screen === 'playing') {
      state.screen = 'paused';
      safeExitPointerLock();
    }
  });

  onBus('game:resume', () => {
    if (state.screen === 'paused') {
      state.screen = 'playing';
      accumulator = 0;
    }
  });

  onBus('game:start', () => {
    if (!isStarting && state.screen === 'title') {
      startGame();
    }
  });

  onBus('game:restart', () => {
    if (!isResetting) {
      restartGame();
    }
  });

  onBus('game:victory', () => {
    state.screen = 'victory';
    safeExitPointerLock();
  });

  // Resize handler
  function onResize() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    applyResolution();
    if (frozen) renderFrame(); // resizing clears the canvas and no loop will refill it
  }
  window.addEventListener('resize', onResize);

  // Initial framing & state sync before first frame
  updateTitleCamera(0);
  world.update(0, 0, state, playerPosVec);
  playerController.update(0.016, 0, state, world, creatureManager);
  // Ensure controller caches world/state refs cleanly while keeping title camera intact
  ui.update(0, state);

  const postInputs = {
    moon: world.lights.moon,
    lamps: world.lights.pool,
    spot: playerController.flashlight,
    fear: 0,
    hurt: 0,
    exposure: 1,
    mist: 1,
  };
  function renderFrame() {
    const p = state.player;
    const live = state.screen === 'playing' || state.screen === 'paused';
    const lost = live ? Math.max(0, 1 - p.sanity / 55) * 0.55 : 0;
    postInputs.fear = Math.min(1, Math.max(lost, live ? (p.staticIntensity || 0) * 0.8 : 0));
    postInputs.hurt = live ? Math.min(1, (p.damageFlash || 0) * 0.7 + Math.max(0, 0.35 - p.health / 100)) : 0;
    postInputs.exposure = scares.blackout() ? 0 : 1.18 - (live ? state.mood.dread * 0.10 : 0);
    post.render(scene, camera, postInputs);
    world.afterRender();
    state.drawCalls = renderer.info.render.calls;
  }

  function stepSimulation(dt) {
    if (state.screen === 'title') {
      ambientElapsed += dt;
      updateTitleCamera(ambientElapsed);
      playerController.update(dt, ambientElapsed, state, world, creatureManager);
      world.update(dt, ambientElapsed, state, playerPosVec);
      fxManager.update(dt, ambientElapsed, state, playerPosVec);
      soundEngine.update(dt, ambientElapsed, state);
      return;
    }

    if (state.screen === 'paused') {
      ambientElapsed += dt;
      soundEngine.update(dt, ambientElapsed, state);
      return;
    }

    if (state.screen !== 'playing') {
      ambientElapsed += dt;
      playerController.update(dt, ambientElapsed, state, world, creatureManager);
      world.update(dt, ambientElapsed, state, playerPosVec);
      fxManager.update(dt, ambientElapsed, state, playerPosVec);
      soundEngine.update(dt, ambientElapsed, state);
      return;
    }

    // The first words, over a forest that is already there
    if (state.progression.intro) {
      ambientElapsed += dt;
      world.update(dt, ambientElapsed, state, playerPosVec);
      fxManager.update(dt, ambientElapsed, state, playerPosVec);
      soundEngine.update(dt, ambientElapsed, state);
      return;
    }

    // Something has the player by the face: only it moves
    if (state.mood.caught > 0) {
      simElapsed += dt;
      const over = scares.hold(dt, state);
      world.update(dt, simElapsed, state, playerPosVec);
      soundEngine.update(dt, simElapsed, state);
      if (over) die();
      return;
    }

    // Freeze simulation timers, enemies, and resource drain while reading a lore note
    if (state.progression.activeLore !== null) {
      const savedBattery = state.inventory.battery;
      const savedFlashlightOn = state.inventory.flashlightOn;
      const savedPulseCd = state.combat.pulseCooldown;
      const savedSwingCd = state.combat.swingCooldown;
      playerController.update(dt, simElapsed, state, world, creatureManager);
      state.inventory.battery = savedBattery;
      state.inventory.flashlightOn = savedFlashlightOn;
      state.combat.pulseCooldown = savedPulseCd;
      state.combat.swingCooldown = savedSwingCd;
      soundEngine.update(dt, simElapsed, state);
      return;
    }

    // Active gameplay step
    simElapsed += dt;
    state.elapsed = simElapsed;

    playerController.update(dt, simElapsed, state, world, creatureManager);

    if (state.screen === 'playing') {
      updatePlayerVectors();
      creatureManager.update(dt, simElapsed, state, playerPosVec, playerFwdVec);

      pockets.update(dt, state);
      if (state.player.health <= 0) {
        state.player.health = 0;
        if (!state.deathReason) state.deathReason = 'Ele chegou antes.';
        const killer = creatureManager.creatures.find((c) => c.id === state.player.killer);
        if (killer && state.scares) {
          playerController.setTaken(true);
          scares.seize(killer, state);
        } else die();
      } else {
        const rumble = state.player.sirenRumble || 0;
        if (rumble > 0.35 && rumble > lastSirenRumble + 0.14) {
          fxManager.addTrauma((rumble - 0.25) * 0.24);
        }
        lastSirenRumble = rumble;
        scares.update(dt, state, playerFwdVec);
      }
    }

    world.update(dt, simElapsed, state, playerPosVec);
    fxManager.update(dt, simElapsed, state, playerPosVec);
    soundEngine.update(dt, simElapsed, state, creatureManager.creatures);
  }

  function animate(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (frozen) return;

    const rawDt = Math.max(0, (now - lastFrameTime) * 0.001);
    lastFrameTime = now;

    if (rawDt > 0.0005 && rawDt < 1.0) {
      const instFps = 1 / rawDt;
      fpsSmooth = fpsSmooth * 0.9 + instFps * 0.1;
      state.fps = Math.round(fpsSmooth);
      resTimer += rawDt;
      if (!resLocked && resTimer > 1.2) {
        resTimer = 0;
        const next = fpsSmooth < 50 ? resScale * 0.88 : fpsSmooth > 58.5 ? resScale * 1.05 : resScale;
        const clamped = Math.min(1, Math.max(0.5, next));
        if (Math.abs(clamped - resScale) > 0.02) {
          resScale = clamped;
          applyResolution();
        }
      }
    }

    const frameDt = Math.min(rawDt, MAX_FRAME_DT);
    accumulator += frameDt;

    let steps = 0;
    while (accumulator >= FIXED_DT && steps < MAX_STEPS_PER_FRAME) {
      stepSimulation(FIXED_DT);
      accumulator -= FIXED_DT;
      steps++;
    }
    if (steps === MAX_STEPS_PER_FRAME) {
      accumulator = 0;
    }

    renderFrame();
    ui.update(frameDt, state);
  }

  // -------------------------------------------------------------------------
  // Verification & Testability Hooks (Headless Playwright QA)
  // -------------------------------------------------------------------------
  window.render_game_to_text = () => {
    const p = state.player;
    const prog = state.progression;
    const phaseMeta = getVoidPhaseForShards(prog.shardsCollected);
    const payload = {
      screen: state.screen,
      elapsed: round2(state.elapsed),
      fps: state.fps,
      drawCalls: state.drawCalls,
      player: {
        x: round2(p.x),
        y: round2(p.y),
        z: round2(p.z),
        yaw: round3(p.yaw),
        pitch: round3(p.pitch),
        health: round2(p.health),
        stamina: round2(p.stamina),
        sanity: round2(p.sanity),
        isCrouching: Boolean(p.isCrouching),
        isSprinting: Boolean(p.isSprinting),
      },
      inventory: {
        hasFlashlight: Boolean(state.inventory.hasFlashlight),
        flashlightOn: Boolean(state.inventory.flashlightOn),
        items: { ...state.inventory.items },
        battery: round2(state.inventory.battery),
        hasWeapon: Boolean(state.inventory.hasWeapon),
        weaponName: state.inventory.weaponName,
        weaponDurability: state.inventory.weaponDurability,
        maxDurability: state.inventory.maxDurability,
      },
      combat: {
        swingCooldown: round3(state.combat.swingCooldown),
        swingProgress: round3(state.combat.swingProgress),
        isSwinging: Boolean(state.combat.isSwinging),
        pulseCooldown: round3(state.combat.pulseCooldown),
        pulseActiveTimer: round3(state.combat.pulseActiveTimer),
        nearestShardBearing: round3(state.combat.nearestShardBearing),
      },
      progression: {
        shardsCollected: prog.shardsCollected,
        totalShards: prog.totalShards,
        voidPhaseIndex: prog.voidPhaseIndex ?? phaseMeta.index,
        voidPhaseName: prog.voidPhaseName || phaseMeta.name,
        portalOpen: Boolean(prog.portalOpen),
        activePrompt: prog.activePrompt?.label || null,
        hasActiveLore: Boolean(prog.activeLore),
        memory: prog.memory,
        remembered: [...prog.remembered],
      },
      director: { phase: creatureManager.director.phase, dread: round2(creatureManager.director.dread), hunters: creatureManager.director.hunters },
      scare: scares.active,
      stats: {
        monstersRepelled: state.stats.monstersRepelled,
        hitsLanded: state.stats.hitsLanded,
        notesRead: state.stats.notesRead,
        distanceWalked: round2(state.stats.distanceWalked),
      },
      monsters: creatureManager.creatures.map((c) => ({
        id: c.id,
        type: c.type,
        state: c.state,
        dist: round2(c.distanceToPlayer),
        x: round2(c.x),
        z: round2(c.z),
        aware: round2(c.aware),
        friend: c.friend,
        revealed: c.revealedTimer > 0,
        isWindingUp: Boolean(c.isWindingUp),
      })),
    };
    return JSON.stringify(payload);
  };

  window.advanceTime = (ms = 1000 / 60, draw = true) => {
    const safeMs = Number.isFinite(ms) && ms > 0 ? ms : 1000 / 60;
    const steps = Math.max(1, Math.round(safeMs / (1000 / 60)));
    for (let i = 0; i < steps; i++) {
      stepSimulation(FIXED_DT);
    }
    if (draw) renderFrame();
    ui.update(steps * FIXED_DT, state);
  };

  window.__VOID_DEBUG__ = {
    /** What the sound engine has rendered and is playing. */
    audio: () => soundEngine.inspect(),
    /** Stop the realtime loop and dynamic resolution so captures are deterministic. */
    freeze(on = true) {
      frozen = on;
      resLocked = on;
      if (on) {
        resScale = 1;
        applyResolution();
      }
    },
    triangles: () => renderer.info.render.triangles,
    scene,
    teleportPlayer(x, z, yaw = 0, pitch = 0) {
      playerController.setPosition(x, z, yaw, pitch);
      updatePlayerVectors();
      world.update(0, simElapsed, state, playerPosVec);
      renderFrame();
      ui.update(0, state);
      return {
        x: round2(state.player.x),
        y: round2(state.player.y),
        z: round2(state.player.z),
        yaw: round3(state.player.yaw),
        pitch: round3(state.player.pitch),
      };
    },
    setExternalInput(overrides) {
      playerController.setExternalInput(overrides);
    },
    getWorldInfo() {
      return {
        interactables: world.interactables.map((it) => ({
          id: it.id,
          type: it.type,
          label: it.label,
          x: round2(it.x),
          y: round2(it.y),
          z: round2(it.z),
          collected: Boolean(it.collected),
          ...(it.shardName ? { shardName: it.shardName } : {}),
        })),
        landmarks: CONFIG.LANDMARKS,
        portalPos: CONFIG.PORTAL_POS,
      };
    },
    collectShard(id, draw = true) {
      const res = world.consumeInteractable(id, state);
      if (!draw) return res;
      world.update(0, simElapsed, state, playerPosVec);
      renderFrame();
      ui.update(0, state);
      return res;
    },
    placeCreatureNearPlayer(type, dist = 2.0) {
      const list = creatureManager.creatures;
      const target =
        list.find((c) => c.type === type && c.state !== 'FLEEING') ||
        list.find((c) => c.type === type) ||
        list[0];
      if (!target) return null;

      const p = state.player;
      const fwdX = -Math.sin(p.yaw);
      const fwdZ = -Math.cos(p.yaw);
      const safeDist = Number.isFinite(dist) ? dist : 2.0;

      const cx = THREE.MathUtils.clamp(p.x + fwdX * safeDist, -CONFIG.WORLD_HALF + 5, CONFIG.WORLD_HALF - 5);
      const cz = THREE.MathUtils.clamp(p.z + fwdZ * safeDist, -CONFIG.WORLD_HALF + 5, CONFIG.WORLD_HALF - 5);
      const cy = world.getHeightAt(cx, cz);

      target.x = cx;
      target.z = cz;
      target.y = cy;
      target.state = 'STALK';
      target.staggerTimer = 0;
      target.fleeTimer = 0;
      target.windupTimer = 0;
      target.isWindingUp = false;
      target.attackCooldown = 1.25;
      target.distanceToPlayer = Math.hypot(p.x - cx, p.z - cz);
      target._yaw = Math.atan2(p.x - cx, p.z - cz);

      if (target.mesh) {
        target.mesh.position.set(cx, cy, cz);
        target.mesh.rotation.y = target._yaw;
        target.mesh.visible = true;
      }

      renderFrame();
      return {
        id: target.id,
        type: target.type,
        state: target.state,
        x: round2(cx),
        z: round2(cz),
        dist: round2(target.distanceToPlayer),
      };
    },
    /** Moves everyone far away except `keep`, so a test meets one creature at a time. */
    isolate(keep) {
      let n = 0;
      for (const c of creatureManager.creatures) {
        if (c.id === keep) continue;
        c.x = -118 + (n % 7) * 3;
        c.z = 118 + Math.floor(n / 7) * 4;
        c._homeX = c.x;
        c._homeZ = c.z;
        c.state = 'PATROL';
        c.aware = 0;
        n++;
      }
      creatureManager.director.turn('build');
      creatureManager.director.grace = 0;
    },
    /** Puts one creature somewhere, facing the player or not, in a given state. */
    putCreature(id, x, z, stateName = 'PATROL', facing = true) {
      const c = creatureManager.creatures.find((q) => q.id === id);
      Object.assign(c, { x, z, state: stateName, aware: stateName === 'PATROL' ? 0 : 1, attackCooldown: 0, staggerTimer: 0, fleeTimer: 0 });
      c._homeX = c._goalX = c._knownX = x;
      c._homeZ = c._goalZ = c._knownZ = z;
      c._wait = 60;
      c._time = c._lost = c._nerve = 0;
      c._yaw = Math.atan2(state.player.x - x, state.player.z - z) + (facing ? 0 : Math.PI);
      if (stateName !== 'PATROL') {
        c._knownX = state.player.x;
        c._knownZ = state.player.z;
      }
      return true;
    },
    creature(id) {
      const c = creatureManager.creatures.find((q) => q.id === id);
      return { x: round2(c.x), z: round2(c.z), state: c.state, aware: round2(c.aware), hp: c.hp, friend: c.friend, dist: round2(Math.hypot(c.x - state.player.x, c.z - state.player.z)) };
    },
    /** Is there a free spot to stand within arm's reach of a point? */
    reachable(x, z) {
      const at = { x: 0, z: 0 };
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const gx = x + Math.cos(a) * 1.3;
        const gz = z + Math.sin(a) * 1.3;
        at.x = gx;
        at.z = gz;
        creatureManager.solid.push(at, CONFIG.PLAYER.RADIUS);
        if (Math.hypot(at.x - gx, at.z - gz) < 0.05) return true;
      }
      return false;
    },
    isCollected: (id) => Boolean(world.interactables.find((i) => i.id === id)?.collected),
    sightline: (x, z) => creatureManager.solid.exposure(x, z, state.player.x, state.player.z),
    give(kind, n = 1) {
      state.inventory.items[kind] = n;
    },
    /** Stage one scare now; returns whether the place allowed it. */
    scare(kind) {
      updatePlayerVectors();
      scares.update(0.0001, state, playerFwdVec);
      return scares.begin(kind, state);
    },
    autoScares: (on) => scares.setAuto(on),
    set(path, value) {
      const keys = path.split('.');
      const last = keys.pop();
      keys.reduce((o, k) => o[k], state)[last] = value;
    },
    forceDamage(amount) {
      const dmg = Math.max(0, Number(amount) || 0);
      state.player.health = Math.max(0, state.player.health - dmg);
      state.player.damageFlash = Math.min(1, (state.player.damageFlash || 0) + 0.9);
      eventBus.emit('player:damage', { amount: dmg, source: 'debug' });
      if (state.player.health <= 0 && state.screen === 'playing') {
        state.deathReason = state.deathReason || 'Consumido pelas trevas (teste).';
        die();
      }
      ui.update(0, state);
      renderFrame();
      return { health: round2(state.player.health), screen: state.screen };
    },
    setWeaponDurability(n) {
      const maxDur = state.inventory.maxDurability || CONFIG.WEAPON_MAX_DURABILITY;
      const clamped = Math.max(0, Math.min(maxDur, Math.floor(Number(n) || 0)));
      state.inventory.hasWeapon = true;
      state.inventory.weaponDurability = clamped;
      ui.update(0, state);
      return {
        hasWeapon: state.inventory.hasWeapon,
        weaponDurability: state.inventory.weaponDurability,
        maxDurability: maxDur,
      };
    },
    getState() {
      return {
        screen: state.screen,
        quality: state.quality,
        muted: state.muted,
        volume: state.volume,
        elapsed: state.elapsed,
        fps: state.fps,
        drawCalls: state.drawCalls,
        deathReason: state.deathReason,
        stats: { ...state.stats },
        player: { ...state.player },
        inventory: { ...state.inventory },
        combat: { ...state.combat },
        progression: {
          ...state.progression,
          collectedShardIds: [...state.progression.collectedShardIds],
        },
      };
    },
  };

  function disposeAll() {
    if (disposed) return;
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('beforeunload', disposeAll);
    for (const off of unsubscribers) {
      off();
    }
    unsubscribers.length = 0;
    playerController.dispose();
    fxManager.dispose();
    soundEngine.dispose();
    ui.dispose();
    post.dispose();
    renderer.dispose();
  }

  window.addEventListener('beforeunload', disposeAll);
  if (import.meta.hot) {
    import.meta.hot.dispose(disposeAll);
  }

  renderFrame();
  lastFrameTime = performance.now();
  rafId = requestAnimationFrame(animate);
}

async function boot() {
  const veil = document.getElementById('boot');
  const bar = veil?.querySelector('[data-progress]');
  try {
    await loadAssets((k) => bar?.style.setProperty('transform', `scaleX(${k.toFixed(3)})`));
    initGame();
    if (veil) {
      veil.classList.add('is-done');
      setTimeout(() => veil.remove(), 1000);
    }
  } catch (err) {
    console.error(err);
    if (veil) {
      veil.textContent = 'Não foi possível abrir a floresta neste navegador.';
      const hint = document.createElement('small');
      hint.textContent = 'O jogo precisa de WebGL 2. Ative a aceleração de hardware ou tente outro navegador.';
      veil.appendChild(hint);
    }
  }
}

// Let the boot screen paint before world generation takes the main thread
requestAnimationFrame(() => setTimeout(boot, 0));
