import * as THREE from 'three';
import { CONFIG, ITEMS } from '../core/config.js';

/** What the things in the pocket do once a number key asks for them. */
export function createPockets({ camera, world, creatures, eventBus }) {
  const kinds = Object.keys(ITEMS);
  const from = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const flare = { x: 0, y: 0, z: 0, left: 0 };
  const RED = new THREE.Color(1.0, 0.16, 0.06);
  const say = (item, ok, extra) => eventBus.emit('item:use', { item, ok, ...extra });

  const use = {
    bandage(state, spec) {
      const p = state.player;
      if (p.health >= p.maxHealth - 1) return false;
      p.health = Math.min(p.maxHealth, p.health + spec.heal);
      return true;
    },
    pills(state, spec) {
      const p = state.player;
      if (p.sanity >= p.maxSanity - 2) return false;
      p.sanity = Math.min(p.maxSanity, p.sanity + spec.calm);
      p.staticIntensity = 0;
      return true;
    },
    bottle(state) {
      aim(0.06);
      world.items.launch('bottle', from, dir, CONFIG.BOTTLE.SPEED, (x, y, z) => {
        const fooled = creatures.decoy({ x, z }, CONFIG.BOTTLE.NOISE);
        eventBus.emit('item:break', { x, y, z, fooled });
      });
      state.player.noiseLevel = Math.max(state.player.noiseLevel, 0.3);
      return true;
    },
    flare() {
      if (flare.left > 0) return false;
      aim(-0.25);
      world.items.launch('flare', from, dir, 4.5, (x, y, z) => {
        Object.assign(flare, { x, y: y + 0.12, z, left: CONFIG.FLARE.SECONDS });
        creatures.ward(flare, CONFIG.FLARE.RADIUS, CONFIG.FLARE.SECONDS);
        eventBus.emit('flare:lit', { x, y, z, seconds: CONFIG.FLARE.SECONDS });
      });
      return true;
    },
    music(state) {
      const inv = state.inventory;
      if (inv.musicLeft > 0 || inv.musicCooldown > 0) return false;
      inv.musicLeft = CONFIG.MUSIC.SECONDS;
      eventBus.emit('music:start', {});
      return true;
    },
  };

  function aim(lift) {
    camera.getWorldPosition(from);
    camera.getWorldDirection(dir);
    dir.y += lift;
    dir.normalize();
    from.addScaledVector(dir, 0.35);
    from.y -= 0.12;
  }

  function update(dt, state) {
    const inv = state.inventory;
    if (inv.using) {
      const kind = inv.using;
      inv.using = null;
      if (kinds.includes(kind)) {
        if (!inv.items[kind]) say(kind, false, { none: true });
        else if (use[kind](state, ITEMS[kind])) {
          if (kind !== 'music') inv.items[kind]--;
          say(kind, true);
        } else say(kind, false);
      }
    }
    if (inv.musicCooldown > 0) inv.musicCooldown = Math.max(0, inv.musicCooldown - dt);
    if (inv.musicLeft > 0) {
      inv.musicLeft -= dt;
      creatures.soothe(state.player, CONFIG.MUSIC.RADIUS, dt, state.progression.portalOpen);
      if (inv.musicLeft <= 0) {
        inv.musicLeft = 0;
        inv.musicCooldown = CONFIG.MUSIC.REWIND;
        eventBus.emit('music:stop', {});
      }
    }
    if (flare.left > 0) {
      flare.left -= dt;
      const t = flare.left;
      const fade = Math.min(1, t / 2.5) * Math.min(1, (CONFIG.FLARE.SECONDS - t) * 5);
      const spit = 0.82 + 0.18 * Math.sin(t * 61) * Math.sin(t * 23);
      world.lamps.flash(flare.x, flare.y + 0.25, flare.z, RED, 46 * fade * spit, 20, 1.6);
      if (flare.left <= 0) world.items.douse();
    }
    world.items.update(dt, creatures.solid);
  }

  function reset() {
    flare.left = 0;
  }

  return { update, reset, flare };
}
