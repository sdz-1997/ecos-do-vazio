import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
import { createViewmodel } from './viewmodel.js';

const PITCH_LIMIT = 1.38;
const MOUSE_SENS = 0.0022;
const DRAG_SENS = 0.0038;
const KEY_YAW_SPEED = 1.95;
const KEY_PITCH_SPEED = 1.4;
const BATTERY_DRAIN_PER_SEC = 1.1;
const SPRINT_ALERT_INTERVAL = 0.45;
const PORTAL_VICTORY_DIST = 3.0;
const JUMP_BUFFER_TIME = 0.12;

function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

function normalizeAxisInput(val) {
  if (typeof val === 'boolean') return val ? 1 : 0;
  if (typeof val === 'number' && Number.isFinite(val)) {
    return THREE.MathUtils.clamp(val, -1, 1);
  }
  return 0;
}

/**
 * First-person player controller handling movement, stealth, stamina, sanity,
 * melee combat, void pulse, interactions, collisions, pointer lock + fallbacks.
 */
export function createPlayerController(camera, scene, domElement, eventBus) {
  if (scene && camera && !camera.parent) {
    scene.add(camera);
  }

  camera.rotation.order = 'YXZ';
  const viewmodel = createViewmodel(camera);

  const keys = new Set();
  const ext = {
    forward: null,
    right: null,
    sprint: null,
    crouch: null,
    jump: false,
    yawDelta: 0,
    pitchDelta: 0,
    interact: false,
    toggleLight: false,
    attack: false,
    pulse: false,
  };

  let queuedInteract = false;
  let queuedToggleLight = false;
  let queuedAttack = false;
  let queuedPulse = false;
  let jumpBufferTimer = 0;

  let pointerLocked = false;
  let pendingYawDelta = 0;
  let pendingPitchDelta = 0;

  let dragging = false;
  let dragButton = -1;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragMoved = false;

  // Player kinematic internals
  let yaw = 0;
  let pitch = 0;
  let feetY = 0;
  let eyeHeight = CONFIG.PLAYER.EYE_HEIGHT;
  let sprintExhausted = false;
  let stepAccum = 0;
  let sprintAlertTimer = 0;
  let pitchKick = 0;
  let lastStateRef = null;
  let lastWorldRef = null;
  let lastScreen = 'title';

  // Reusable scratch vectors (zero per-frame allocations)
  const forwardVec = new THREE.Vector3();
  const originVec = new THREE.Vector3();
  const posObj = { x: 0, y: 0, z: 0 };
  const inputInfo = { moveSpeed: 0, yawDelta: 0, pitchDelta: 0 };

  function emit(ev, payload) {
    if (eventBus && typeof eventBus.emit === 'function') {
      eventBus.emit(ev, payload);
    }
  }

  function safeRequestPointerLock() {
    if (!domElement || typeof domElement.requestPointerLock !== 'function') return;
    try {
      const maybePromise = domElement.requestPointerLock();
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {});
      }
    } catch {
      // Ignore silently in headless/iframe contexts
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

  function clearInputQueues() {
    queuedInteract = false;
    queuedToggleLight = false;
    queuedAttack = false;
    queuedPulse = false;
    jumpBufferTimer = 0;
    pendingYawDelta = 0;
    pendingPitchDelta = 0;
  }

  function closeLore(state) {
    if (state && state.progression && state.progression.activeLore) {
      state.progression.activeLore = null;
      emit('lore:close');
    }
  }

  function onPointerLockChange() {
    pointerLocked = Boolean(domElement && document.pointerLockElement === domElement);
    if (pointerLocked) {
      dragging = false;
      dragButton = -1;
    }
  }

  function onPointerLockError() {
    pointerLocked = false;
  }

  function onKeyDown(e) {
    const code = e.code;

    // Allow Escape even when focus is on a UI control
    if (code === 'Escape' && !e.repeat) {
      if (lastStateRef) {
        if (lastStateRef.progression.activeLore) {
          closeLore(lastStateRef);
          e.preventDefault();
          return;
        }
        if (lastStateRef.screen === 'playing') {
          safeExitPointerLock();
          emit('game:pause');
          e.preventDefault();
          return;
        }
      }
    }

    if (isTypingTarget(e.target)) return;

    const playing = !lastStateRef || lastStateRef.screen === 'playing';
    const loreOpen = Boolean(lastStateRef && lastStateRef.progression.activeLore);

    if (
      playing &&
      (code === 'Space' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight')
    ) {
      e.preventDefault();
    }

    keys.add(code);

    if (e.repeat || !lastStateRef) return;

    if (loreOpen) {
      if (code === 'KeyE' || code === 'Enter') {
        closeLore(lastStateRef);
        e.preventDefault();
      }
      return;
    }

    if (lastStateRef.screen !== 'playing') return;

    if (code === 'KeyE') {
      queuedInteract = true;
    } else if (code === 'KeyF') {
      queuedToggleLight = true;
    } else if (code === 'KeyQ') {
      queuedPulse = true;
    } else if (code === 'Space') {
      jumpBufferTimer = JUMP_BUFFER_TIME;
    } else if (
      code === 'KeyJ' ||
      (code === 'Enter' && (e.target === document.body || e.target === domElement))
    ) {
      queuedAttack = true;
    }
  }

  function onKeyUp(e) {
    keys.delete(e.code);
  }

  function onMouseDown(e) {
    if (!lastStateRef || lastStateRef.screen !== 'playing' || lastStateRef.progression.activeLore) {
      return;
    }
    if (domElement && e.target !== domElement) return;

    if (pointerLocked) {
      if (e.button === 0) {
        queuedAttack = true;
      }
      return;
    }

    if (e.button === 0 || e.button === 2) {
      dragging = true;
      dragButton = e.button;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragMoved = false;
    }
  }

  function onMouseMove(e) {
    if (!lastStateRef || lastStateRef.screen !== 'playing' || lastStateRef.progression.activeLore) {
      return;
    }

    if (pointerLocked) {
      pendingYawDelta -= (e.movementX || 0) * MOUSE_SENS;
      pendingPitchDelta -= (e.movementY || 0) * MOUSE_SENS;
      return;
    }

    if (dragging) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      if (Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) > 6) {
        dragMoved = true;
      }
      pendingYawDelta -= dx * DRAG_SENS;
      pendingPitchDelta -= dy * DRAG_SENS;
    }
  }

  function onMouseUp(e) {
    if (!dragging) return;
    const wasLeftClick = e.button === 0 && dragButton === 0 && !dragMoved;
    dragging = false;
    dragButton = -1;

    if (
      wasLeftClick &&
      lastStateRef &&
      lastStateRef.screen === 'playing' &&
      !lastStateRef.progression.activeLore &&
      domElement &&
      e.target === domElement
    ) {
      queuedAttack = true;
      safeRequestPointerLock();
    }
  }

  function onContextMenu(e) {
    if (lastStateRef && lastStateRef.screen === 'playing') {
      e.preventDefault();
    }
  }

  function onWindowBlur() {
    keys.clear();
    dragging = false;
    dragButton = -1;
  }

  function onVisibilityChange() {
    if (document.hidden) {
      keys.clear();
      dragging = false;
      dragButton = -1;
    }
  }

  // Bind DOM listeners
  document.addEventListener('pointerlockchange', onPointerLockChange);
  document.addEventListener('pointerlockerror', onPointerLockError);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('blur', onWindowBlur);
  document.addEventListener('visibilitychange', onVisibilityChange);
  if (domElement) {
    domElement.addEventListener('mousedown', onMouseDown);
    domElement.addEventListener('contextmenu', onContextMenu);
  }

  function resolveCollisions(px, pz, colliders) {
    const r = CONFIG.PLAYER.RADIUS;
    const limit = CONFIG.WORLD_HALF - 2;
    let x = THREE.MathUtils.clamp(px, -limit, limit);
    let z = THREE.MathUtils.clamp(pz, -limit, limit);

    if (Array.isArray(colliders)) {
      const passes = 2;
      for (let pass = 0; pass < passes; pass++) {
        for (let i = 0; i < colliders.length; i++) {
          const col = colliders[i];
          if (!col) continue;

          if (col.type === 'cylinder') {
            const dx = x - col.x;
            const dz = z - col.z;
            const minDist = r + (col.r || 0);
            const distSq = dx * dx + dz * dz;
            if (distSq < minDist * minDist) {
              if (distSq > 1e-8) {
                const dist = Math.sqrt(distSq);
                const push = (minDist - dist) / dist;
                x += dx * push;
                z += dz * push;
              } else {
                x += minDist;
              }
            }
          } else if (col.type === 'box') {
            const cx = THREE.MathUtils.clamp(x, col.minX, col.maxX);
            const cz = THREE.MathUtils.clamp(z, col.minZ, col.maxZ);
            const dx = x - cx;
            const dz = z - cz;
            const distSq = dx * dx + dz * dz;
            if (distSq < r * r) {
              if (distSq > 1e-8) {
                const dist = Math.sqrt(distSq);
                const push = (r - dist) / dist;
                x += dx * push;
                z += dz * push;
              } else {
                // Inside AABB: push out along shallowest axis
                const leftPen = x - col.minX;
                const rightPen = col.maxX - x;
                const backPen = z - col.minZ;
                const frontPen = col.maxZ - z;
                const minPen = Math.min(leftPen, rightPen, backPen, frontPen);
                if (minPen === leftPen) x = col.minX - r;
                else if (minPen === rightPen) x = col.maxX + r;
                else if (minPen === backPen) z = col.minZ - r;
                else z = col.maxZ + r;
              }
            }
          }
        }
        x = THREE.MathUtils.clamp(x, -limit, limit);
        z = THREE.MathUtils.clamp(z, -limit, limit);
      }
    }

    posObj.x = x;
    posObj.z = z;
  }

  function findBestInteractable(state, world) {
    const list = world && world.interactables;
    if (!Array.isArray(list) || list.length === 0) return null;

    const p = state.player;
    const range = CONFIG.PLAYER.INTERACT_RANGE;
    const rangeSq = range * range;
    const fx = forwardVec.x;
    const fy = forwardVec.y;
    const fz = forwardVec.z;

    let best = null;
    let bestScore = -Infinity;

    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (!item || item.collected) continue;

      const dx = item.x - p.x;
      const dy = item.y - (p.y - 0.35);
      const dz = item.z - p.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      if (distSq > rangeSq) continue;

      const dist = Math.sqrt(distSq);
      const inv = dist > 1e-4 ? 1 / dist : 0;
      const dot = (dx * fx + dy * fy + dz * fz) * inv;

      // Forgiving close grab within 2.1m; gentle view cone further out
      if (dist > 2.1 && dot < 0.22) continue;
      if (dist <= 2.1 && dot < -0.25) continue;

      const score = dot * 1.45 - dist * 0.42;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    return best;
  }

  function updateForwardVector(currentYaw, currentPitch) {
    const cosPitch = Math.cos(currentPitch);
    forwardVec.set(
      -Math.sin(currentYaw) * cosPitch,
      Math.sin(currentPitch),
      -Math.cos(currentYaw) * cosPitch
    );
  }

  function performAttack(state, creatureManager) {
    const p = state.player;
    const inv = state.inventory;
    const combat = state.combat;

    combat.swingCooldown = CONFIG.PLAYER.MELEE_COOLDOWN;
    combat.isSwinging = true;
    combat.swingProgress = 0;

    const hasIntactWeapon = Boolean(inv.hasWeapon && inv.weaponDurability > 0);
    viewmodel.triggerSwing(hasIntactWeapon);
    emit('weapon:swing', { hasWeapon: hasIntactWeapon });

    p.noiseLevel = Math.max(p.noiseLevel, hasIntactWeapon ? 0.78 : 0.48);
    if (creatureManager && typeof creatureManager.alertNoise === 'function') {
      posObj.x = p.x;
      posObj.y = p.y;
      posObj.z = p.z;
      creatureManager.alertNoise(posObj, hasIntactWeapon ? 14 : 9);
    }

    if (!creatureManager || typeof creatureManager.handleMeleeHit !== 'function') return;

    originVec.set(p.x, p.y, p.z);
    updateForwardVector(yaw, pitch);

    const result = creatureManager.handleMeleeHit(
      originVec,
      forwardVec,
      CONFIG.PLAYER.MELEE_RANGE,
      hasIntactWeapon
    );

    if (result && result.hit) {
      state.stats.hitsLanded += 1;
      if (result.repelled !== false) {
        state.stats.monstersRepelled += 1;
      }

      if (hasIntactWeapon && !result.parried) {
        inv.weaponDurability = Math.max(0, inv.weaponDurability - 1);
      }

      pitchKick = Math.min(0.08, pitchKick + (result.parried ? 0.048 : 0.026));

      emit('weapon:hit', {
        result,
        hasWeapon: hasIntactWeapon,
        durability: inv.weaponDurability,
      });

      if (hasIntactWeapon && !result.parried && inv.weaponDurability === 0) {
        emit('weapon:broken', { weaponName: inv.weaponName });
      }
    }
  }

  function performPulse(state, world, creatureManager) {
    const p = state.player;
    const combat = state.combat;

    combat.pulseCooldown = CONFIG.PULSE_COOLDOWN;
    combat.pulseActiveTimer = 3.5;
    p.sanity = Math.max(5, p.sanity - CONFIG.PULSE_SANITY_COST);

    posObj.x = p.x;
    posObj.y = p.y - 0.25;
    posObj.z = p.z;

    if (creatureManager && typeof creatureManager.revealPulse === 'function') {
      creatureManager.revealPulse(posObj, 65);
    }

    let targetPos = null;
    if (world && typeof world.getNearestUncollectedShard === 'function') {
      const target = world.getNearestUncollectedShard(p.x, p.z);
      if (target) {
        const ty =
          typeof world.getHeightAt === 'function' ? world.getHeightAt(target.x, target.z) + 1.4 : 1.4;
        targetPos = {
          x: target.x,
          y: ty,
          z: target.z,
          name: target.name,
          isPortal: Boolean(target.isPortal),
        };
      }
    }

    viewmodel.triggerPulse();
    emit('void:pulse', {
      origin: { x: p.x, y: p.y - 0.25, z: p.z },
      targetPos,
    });
  }

  function performInteract(state, world) {
    if (state.progression.activeLore) {
      closeLore(state);
      return;
    }

    if (!world || typeof world.consumeInteractable !== 'function') return;
    const best = findBestInteractable(state, world);
    if (!best) return;

    let sawPickup = false;
    const onPickupSpy = () => {
      sawPickup = true;
    };
    const canSpy = eventBus && typeof eventBus.on === 'function' && typeof eventBus.off === 'function';
    if (canSpy) eventBus.on('item:pickup', onPickupSpy);
    let res;
    try {
      res = world.consumeInteractable(best.id, state);
    } finally {
      if (canSpy) eventBus.off('item:pickup', onPickupSpy);
    }

    if (res && res.ok) {
      if (best.type === 'lore') {
        if (!state.progression.activeLore && best.loreTitle) {
          state.progression.activeLore = {
            title: best.loreTitle,
            body: best.loreBody || '',
            poster: best.poster,
            aside: best.aside,
          };
          emit('lore:open', state.progression.activeLore);
        }
      } else if (!sawPickup) {
        emit('item:pickup', {
          id: best.id,
          type: best.type,
          kind: res.kind || best.type,
          message: res.message,
          tone: res.tone || 'neutral',
        });
      }
    }
  }

  function updateCompassBearing(state, world) {
    if (!world || typeof world.getNearestUncollectedShard !== 'function') {
      state.combat.nearestShardBearing = 0;
      return;
    }
    const target = world.getNearestUncollectedShard(state.player.x, state.player.z);
    if (!target) {
      state.combat.nearestShardBearing = 0;
      return;
    }
    const dx = target.x - state.player.x;
    const dz = target.z - state.player.z;
    const fwdX = -Math.sin(yaw);
    const fwdZ = -Math.cos(yaw);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const fwdComp = dx * fwdX + dz * fwdZ;
    const rightComp = dx * rightX + dz * rightZ;
    state.combat.nearestShardBearing = Math.atan2(rightComp, fwdComp);
  }

  function syncCameraToPlayer(p) {
    camera.position.set(p.x, p.y, p.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = yaw;
    camera.rotation.x = THREE.MathUtils.clamp(pitch + pitchKick, -PITCH_LIMIT, PITCH_LIMIT);
  }

  function update(dt, elapsed, state, world, creatureManager) {
    lastStateRef = state;
    if (world) lastWorldRef = world;
    const safeDt = Math.min(Math.max(dt || 0.016, 0.001), 0.1);
    const p = state.player;
    const inv = state.inventory;
    const combat = state.combat;

    // Exit pointer lock cleanly when leaving active play
    if (lastScreen === 'playing' && state.screen !== 'playing') {
      safeExitPointerLock();
      dragging = false;
      dragButton = -1;
      clearInputQueues();
    }
    lastScreen = state.screen;

    // Do not fight title screen cinematic camera orbit
    if (state.screen === 'title') {
      inputInfo.moveSpeed = 0;
      inputInfo.yawDelta = 0;
      inputInfo.pitchDelta = 0;
      viewmodel.update(safeDt, elapsed, state, inputInfo);
      return;
    }

    // Keep viewmodel & lights coherent while paused/end overlay without stepping gameplay
    if (state.screen !== 'playing') {
      clearInputQueues();
      inputInfo.moveSpeed = 0;
      inputInfo.yawDelta = 0;
      inputInfo.pitchDelta = 0;
      viewmodel.update(safeDt, elapsed, state, inputInfo);
      return;
    }

    // Death check (damage is applied by creatureManager)
    if (p.health <= 0) {
      p.health = 0;
      state.screen = 'gameover';
      safeExitPointerLock();
      emit('game:gameover', { reason: state.deathReason });
      return;
    }

    // Decay transient camera kick and damage vignette
    pitchKick = Math.max(0, pitchKick - safeDt * 0.24);
    p.damageFlash = Math.max(0, p.damageFlash - safeDt * 1.85);
    p.staticIntensity = Math.max(0, p.staticIntensity - safeDt * 0.35);

    // Cooldowns tick even if reading lore
    if (combat.swingCooldown > 0) {
      combat.swingCooldown = Math.max(0, combat.swingCooldown - safeDt);
    }
    if (combat.isSwinging) {
      combat.swingProgress += safeDt / CONFIG.PLAYER.MELEE_COOLDOWN;
      if (combat.swingProgress >= 1) {
        combat.swingProgress = 0;
        combat.isSwinging = false;
      }
    }
    if (combat.pulseCooldown > 0) {
      combat.pulseCooldown = Math.max(0, combat.pulseCooldown - safeDt);
    }
    if (combat.pulseActiveTimer > 0) {
      combat.pulseActiveTimer = Math.max(0, combat.pulseActiveTimer - safeDt);
    }

    // Flashlight passive battery drain
    if (inv.hasFlashlight && inv.flashlightOn) {
      inv.battery = Math.max(0, inv.battery - BATTERY_DRAIN_PER_SEC * safeDt);
      if (inv.battery <= 0) {
        inv.battery = 0;
        inv.flashlightOn = false;
        emit('flashlight:toggle', { on: false, battery: 0, depleted: true });
      }
    }

    // When a lore note is open, freeze locomotion & actions (E/Esc handled via events/ext)
    if (state.progression.activeLore) {
      if (ext.interact) {
        ext.interact = false;
        closeLore(state);
      }
      state.progression.activePrompt = null;
      p.vx = 0;
      p.vz = 0;
      p.isSprinting = false;
      clearInputQueues();
      syncCameraToPlayer(p);
      inputInfo.moveSpeed = 0;
      inputInfo.yawDelta = 0;
      inputInfo.pitchDelta = 0;
      viewmodel.update(safeDt, elapsed, state, inputInfo);
      return;
    }

    // --- Gather Look Deltas (pointer lock + drag + arrow keys + external) ---
    let yawDelta = pendingYawDelta + ext.yawDelta;
    let pitchDelta = pendingPitchDelta + ext.pitchDelta;
    pendingYawDelta = 0;
    pendingPitchDelta = 0;
    ext.yawDelta = 0;
    ext.pitchDelta = 0;

    if (keys.has('ArrowLeft')) yawDelta += KEY_YAW_SPEED * safeDt;
    if (keys.has('ArrowRight')) yawDelta -= KEY_YAW_SPEED * safeDt;
    if (keys.has('ArrowUp')) pitchDelta += KEY_PITCH_SPEED * safeDt;
    if (keys.has('ArrowDown')) pitchDelta -= KEY_PITCH_SPEED * safeDt;

    yaw += yawDelta;
    pitch = THREE.MathUtils.clamp(pitch + pitchDelta, -PITCH_LIMIT, PITCH_LIMIT);
    p.yaw = yaw;
    p.pitch = pitch;

    updateForwardVector(yaw, pitch);

    // --- Gather Movement Inputs (keyboard + external overrides) ---
    let moveFwd = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0);
    let moveRight = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
    if (ext.forward !== null) moveFwd = ext.forward;
    if (ext.right !== null) moveRight = ext.right;

    const crouchHeld =
      ext.crouch !== null
        ? Boolean(ext.crouch)
        : keys.has('KeyC') || keys.has('ControlLeft') || keys.has('ControlRight');

    const sprintHeld =
      ext.sprint !== null
        ? Boolean(ext.sprint)
        : keys.has('ShiftLeft') || keys.has('ShiftRight');

    if (ext.jump) {
      jumpBufferTimer = JUMP_BUFFER_TIME;
      ext.jump = false;
    } else if (jumpBufferTimer > 0) {
      jumpBufferTimer = Math.max(0, jumpBufferTimer - safeDt);
    }

    // Normalize diagonal movement
    let inputLen = Math.hypot(moveFwd, moveRight);
    if (inputLen > 1) {
      moveFwd /= inputLen;
      moveRight /= inputLen;
      inputLen = 1;
    }

    // Stamina & sprint exhaustion hysteresis
    if (p.stamina <= 0.1) sprintExhausted = true;
    else if (p.stamina >= 12) sprintExhausted = false;

    const wantsSprint = inputLen > 0.1 && sprintHeld && !crouchHeld && !sprintExhausted;
    p.isCrouching = crouchHeld;
    p.isSprinting = wantsSprint;

    if (p.isSprinting) {
      p.stamina = Math.max(0, p.stamina - 22 * safeDt);
    } else {
      const regen = inputLen > 0.1 ? 13 : 20;
      p.stamina = Math.min(p.maxStamina, p.stamina + regen * safeDt);
    }

    // Smooth eye height transition
    const targetEye = p.isCrouching ? CONFIG.PLAYER.CROUCH_HEIGHT : CONFIG.PLAYER.EYE_HEIGHT;
    eyeHeight += (targetEye - eyeHeight) * Math.min(1, safeDt * 11);

    // Horizontal velocity in world XZ (yaw=0 -> forward is -Z)
    const fwdX = -Math.sin(yaw);
    const fwdZ = -Math.cos(yaw);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);

    const speed = p.isCrouching
      ? CONFIG.PLAYER.CROUCH_SPEED
      : p.isSprinting
        ? CONFIG.PLAYER.SPRINT_SPEED
        : CONFIG.PLAYER.WALK_SPEED;

    const targetVx = (fwdX * moveFwd + rightX * moveRight) * speed;
    const targetVz = (fwdZ * moveFwd + rightZ * moveRight) * speed;
    const accel = inputLen > 0.05 ? (p.isGrounded ? 18 : 6.5) : p.isGrounded ? 14 : 2.5;
    const blend = Math.min(1, safeDt * accel);

    p.vx += (targetVx - p.vx) * blend;
    p.vz += (targetVz - p.vz) * blend;

    const prevX = p.x;
    const prevZ = p.z;
    const nextX = p.x + p.vx * safeDt;
    const nextZ = p.z + p.vz * safeDt;

    resolveCollisions(nextX, nextZ, world ? world.colliders : null);
    p.x = posObj.x;
    p.z = posObj.z;

    const horizStep = Math.hypot(p.x - prevX, p.z - prevZ);
    const horizSpeed = horizStep / safeDt;
    state.stats.distanceWalked += horizStep;

    // Ground follow & jump
    const groundY =
      world && typeof world.getHeightAt === 'function' ? world.getHeightAt(p.x, p.z) : 0;

    if (jumpBufferTimer > 0 && p.isGrounded) {
      p.vy = CONFIG.PLAYER.JUMP_SPEED;
      p.isGrounded = false;
      jumpBufferTimer = 0;
    }

    if (!p.isGrounded) {
      p.vy -= CONFIG.PLAYER.GRAVITY * safeDt;
      feetY += p.vy * safeDt;
      if (feetY <= groundY) {
        feetY = groundY;
        p.vy = 0;
        p.isGrounded = true;
      }
    } else {
      // Snap smoothly down gentle slopes without jittery airborne pops
      if (feetY - groundY <= 0.45) {
        feetY = groundY;
        p.vy = 0;
      } else {
        p.isGrounded = false;
      }
    }

    p.y = feetY + eyeHeight;

    // Footsteps & surface awareness
    const insideCabin =
      world && typeof world.isInsideCabin === 'function' ? world.isInsideCabin(p.x, p.z) : false;

    if (p.isGrounded && horizSpeed > 0.55) {
      stepAccum += horizStep;
      const stride = p.isSprinting ? 2.9 : p.isCrouching ? 1.85 : 2.25;
      if (stepAccum >= stride) {
        stepAccum -= stride;
        emit('player:footstep', {
          surface: insideCabin ? 'wood' : 'dirt',
          sprinting: p.isSprinting,
        });
      }
    }

    // Noise level & sprint alert
    const targetNoise =
      horizSpeed < 0.3
        ? p.isCrouching
          ? 0.03
          : 0.05
        : p.isCrouching
          ? 0.16
          : p.isSprinting
            ? 0.96
            : 0.42;
    p.noiseLevel += (targetNoise - p.noiseLevel) * Math.min(1, safeDt * 7);

    if (p.isSprinting && horizSpeed > 4.5) {
      sprintAlertTimer -= safeDt;
      if (sprintAlertTimer <= 0) {
        sprintAlertTimer = SPRINT_ALERT_INTERVAL;
        if (creatureManager && typeof creatureManager.alertNoise === 'function') {
          posObj.x = p.x;
          posObj.y = p.y;
          posObj.z = p.z;
          creatureManager.alertNoise(posObj, 26);
        }
      }
    } else {
      sprintAlertTimer = Math.min(sprintAlertTimer, 0.12);
    }

    // Passive sanity recovery inside cabin vs subtle darkness dread
    const corruption = state.progression.voidCorruption || 0;
    if (insideCabin) {
      p.sanity = Math.min(p.maxSanity, p.sanity + 3.2 * safeDt);
    } else if (!inv.flashlightOn || inv.battery <= 0) {
      p.sanity = Math.max(5, p.sanity - (0.28 + corruption * 0.45) * safeDt);
    }

    // Heartbeat BPM scaled by stress
    const healthStress = 1 - p.health / Math.max(1, p.maxHealth);
    const sanityStress = 1 - p.sanity / Math.max(1, p.maxSanity);
    const targetBpm = THREE.MathUtils.clamp(
      62 +
        healthStress * 36 +
        sanityStress * 28 +
        p.staticIntensity * 34 +
        (p.isSprinting ? 22 : 0) +
        corruption * 12,
      60,
      160
    );
    p.heartbeatRate += (targetBpm - p.heartbeatRate) * Math.min(1, safeDt * 2.5);

    // Sync camera before melee/interaction checks
    syncCameraToPlayer(p);

    // --- One-shot actions (keyboard/mouse + external) ---
    const doToggleLight = queuedToggleLight || ext.toggleLight;
    const doInteract = queuedInteract || ext.interact;
    const doAttack = queuedAttack || ext.attack;
    const doPulse = queuedPulse || ext.pulse;
    queuedToggleLight = false;
    queuedInteract = false;
    queuedAttack = false;
    queuedPulse = false;
    ext.toggleLight = false;
    ext.interact = false;
    ext.attack = false;
    ext.pulse = false;

    if (doToggleLight && inv.hasFlashlight && inv.battery > 0) {
      inv.flashlightOn = !inv.flashlightOn;
      emit('flashlight:toggle', { on: inv.flashlightOn, battery: inv.battery });
    }

    if (doInteract) {
      performInteract(state, world);
    }

    if (doAttack && combat.swingCooldown <= 0) {
      performAttack(state, creatureManager);
    }

    if (doPulse && combat.pulseCooldown <= 0) {
      performPulse(state, world, creatureManager);
    }

    // Update contextual prompt every tick
    const promptTarget = findBestInteractable(state, world);
    state.progression.activePrompt = promptTarget
      ? {
          id: promptTarget.id,
          type: promptTarget.type,
          label: promptTarget.label,
          key: 'E',
        }
      : null;

    // Compass bearing toward nearest uncollected shard (or open portal)
    updateCompassBearing(state, world);

    // Portal Victory check
    if (state.progression.portalOpen === true) {
      const distToPortal = Math.hypot(p.x - CONFIG.PORTAL_POS.x, p.z - CONFIG.PORTAL_POS.z);
      if (distToPortal < PORTAL_VICTORY_DIST) {
        state.screen = 'victory';
        safeExitPointerLock();
        emit('game:victory', { elapsed: state.elapsed, shards: state.progression.shardsCollected });
        return;
      }
    }

    // Re-apply camera with any fresh melee recoil
    syncCameraToPlayer(p);

    // Update first-person viewmodel
    inputInfo.moveSpeed = p.isGrounded ? horizSpeed : horizSpeed * 0.35;
    inputInfo.yawDelta = yawDelta;
    inputInfo.pitchDelta = pitchDelta;
    viewmodel.update(safeDt, elapsed, state, inputInfo);
  }

  function setPosition(x, z, nextYaw = 0, nextPitch = 0) {
    yaw = nextYaw;
    pitch = THREE.MathUtils.clamp(nextPitch, -PITCH_LIMIT, PITCH_LIMIT);
    pitchKick = 0;
    const groundY =
      lastWorldRef && typeof lastWorldRef.getHeightAt === 'function'
        ? lastWorldRef.getHeightAt(x, z)
        : feetY;
    feetY = groundY;
    if (lastStateRef) {
      lastStateRef.player.x = x;
      lastStateRef.player.z = z;
      lastStateRef.player.y = groundY + eyeHeight;
      lastStateRef.player.yaw = yaw;
      lastStateRef.player.pitch = pitch;
      lastStateRef.player.vx = 0;
      lastStateRef.player.vy = 0;
      lastStateRef.player.vz = 0;
      lastStateRef.player.isGrounded = true;
    }
    camera.position.set(x, groundY + eyeHeight, z);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = yaw;
    camera.rotation.x = pitch;
  }

  function setExternalInput(overrides) {
    if (!overrides || overrides.clear === true) {
      ext.forward = null;
      ext.right = null;
      ext.sprint = null;
      ext.crouch = null;
      ext.jump = false;
      ext.yawDelta = 0;
      ext.pitchDelta = 0;
      ext.interact = false;
      ext.toggleLight = false;
      ext.attack = false;
      ext.pulse = false;
      return;
    }

    if ('forward' in overrides) {
      ext.forward = overrides.forward === null ? null : normalizeAxisInput(overrides.forward);
    }
    if ('right' in overrides) {
      ext.right = overrides.right === null ? null : normalizeAxisInput(overrides.right);
    }
    if ('sprint' in overrides) {
      ext.sprint = overrides.sprint === null ? null : Boolean(overrides.sprint);
    }
    if ('crouch' in overrides) {
      ext.crouch = overrides.crouch === null ? null : Boolean(overrides.crouch);
    }
    if (overrides.jump) ext.jump = true;
    if (typeof overrides.yawDelta === 'number' && Number.isFinite(overrides.yawDelta)) {
      ext.yawDelta += overrides.yawDelta;
    }
    if (typeof overrides.pitchDelta === 'number' && Number.isFinite(overrides.pitchDelta)) {
      ext.pitchDelta += overrides.pitchDelta;
    }
    if (overrides.interact) ext.interact = true;
    if (overrides.toggleLight) ext.toggleLight = true;
    if (overrides.attack) ext.attack = true;
    if (overrides.pulse) ext.pulse = true;
  }

  function reset(state) {
    keys.clear();
    clearInputQueues();
    setExternalInput({ clear: true });
    dragging = false;
    dragButton = -1;
    sprintExhausted = false;
    stepAccum = 0;
    sprintAlertTimer = 0;
    pitchKick = 0;
    yaw = 0;
    pitch = 0;
    feetY =
      lastWorldRef && typeof lastWorldRef.getHeightAt === 'function'
        ? lastWorldRef.getHeightAt(CONFIG.SPAWN_POS.x, CONFIG.SPAWN_POS.z)
        : 0;
    eyeHeight = CONFIG.PLAYER.EYE_HEIGHT;

    if (state) {
      lastStateRef = state;
      const p = state.player;
      p.x = CONFIG.SPAWN_POS.x;
      p.z = CONFIG.SPAWN_POS.z;
      p.y = feetY + CONFIG.PLAYER.EYE_HEIGHT;
      p.yaw = 0;
      p.pitch = 0;
      p.vx = 0;
      p.vy = 0;
      p.vz = 0;
      p.isGrounded = true;
      p.isSprinting = false;
      p.isCrouching = false;
      p.noiseLevel = 0;
      p.damageFlash = 0;
      p.staticIntensity = 0;
      p.heartbeatRate = 62;
      state.progression.activePrompt = null;
      state.progression.activeLore = null;
      syncCameraToPlayer(p);
    } else {
      camera.position.set(CONFIG.SPAWN_POS.x, feetY + CONFIG.PLAYER.EYE_HEIGHT, CONFIG.SPAWN_POS.z);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = 0;
      camera.rotation.x = 0;
    }

    viewmodel.reset();
  }

  function dispose() {
    safeExitPointerLock();
    document.removeEventListener('pointerlockchange', onPointerLockChange);
    document.removeEventListener('pointerlockerror', onPointerLockError);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
    window.removeEventListener('blur', onWindowBlur);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    if (domElement) {
      domElement.removeEventListener('mousedown', onMouseDown);
      domElement.removeEventListener('contextmenu', onContextMenu);
    }
    viewmodel.dispose();
  }

  return {
    flashlight: viewmodel.flashlightSpot,
    setShadows: viewmodel.setShadows,
    update,
    setPosition,
    setExternalInput,
    reset,
    dispose,
  };
}
