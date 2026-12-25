# ECOS DO VAZIO — Agent Architecture & Engineering Guide

## Project Summary

**ECOS DO VAZIO** is a browser-based 3D survival horror game built with **Three.js** and **Vite** (ES modules, zero backend, 100% Portuguese `pt-BR` player-facing copy).

Core loop:
1. Spawn at `(0, 32)` facing north (`-Z`) toward the glowing full moon and the moonlit **Casebre** cabin `(0, 10)`.
2. Enter the cabin through its south doorway (`z = 13`, `x ∈ [-1.2, 1.2]`) to collect the **Lanterna Tática** (flashlight), **Facão Enferrujado** (5-durability melee weapon), **Pedra de Amolar** (whetstone repair), spare battery, and abduction lore note.
3. Explore the `280×280` forest to recover **10 Artifact Shards** (`CONFIG.LANDMARKS`) while avoiding or repelling **13 creatures** across 5 creepypasta archetypes (`slender`, `rake`, `siren`, `smile`, `eyeless`) using stealth (crouch/light toggle), **Pulso Astral** (`Q`), and melee swings/parries.
4. Reality shifts progressively across 5 phases (`0` → `4`): *Floresta Enluarada* → *Fissura do Purgatório* → *Entre o Céu e o Inferno* → *Limiar do Vazio* → *THE VOID* (`10/10` shards).
5. Enter the opened **Void Portal** at `(0, -24)` to escape and trigger victory.

## Architecture Overview

```text
index.html                   # pt-BR shell, #game-canvas, #ui-root
src/
├── main.js                  # Renderer, camera, fixed-dt loop, event wiring, test hooks
├── core/
│   ├── config.js            # Shared constants, quality presets, 10 landmarks, phases
│   └── state.js             # Event bus, initial game state factory, phase helper
├── world/
│   ├── noise.js             # Seeded PRNG (mulberry32), 2D noise, fbm
│   └── environment.js       # Terrain, moon, forest InstancedMesh, cabin, shards, portal
├── entities/
│   ├── textures.js          # Procedural CanvasTexture generators for creatures
│   ├── models.js            # Articulated hierarchical 3D rigs for 5 archetypes
│   └── creatures.js         # AI state machine, stealth, combat/parry, void reveal
├── player/
│   ├── viewmodel.js         # First-person flashlight + rusty machete rig
│   └── controller.js        # Input (PointerLock/drag/keys), physics, collision, actions
├── audio/
│   └── soundEngine.js       # Procedural Web Audio API synthesis (wind, drone, SFX)
├── fx/
│   └── particles.js         # Ambient wisps, ash/embers, pulse wave, hit sparks, trauma
├── styles/
│   └── hud.css              # Dark-horror editorial theme (pt-BR)
└── ui/
    └── hud.js               # Title, HUD, compass, lore modal, pause & end overlays
tests/
└── verify-game.mjs          # Headless Chromium / Playwright E2E verification suite
```

## Disjoint File Ownership

Each swarm worker owns **only** its assigned paths and must never edit files owned by another role.

| Owner | Exclusive Paths | Responsibility |
| --- | --- | --- |
| `skills-ops` | `/home/antigravity/.agents/**`, `.agents/**`, `AGENTS.md` | Curated skills, reference guides, agent templates, project guide |
| `scaffold` | `package.json`, `vite.config.js`, `index.html`, `src/core/config.js`, `src/core/state.js` | Dependencies (`npm install` owner), Vite config, shared contracts |
| `world` | `src/world/noise.js`, `src/world/environment.js` | Seeded terrain, moon, forest, cabin, landmarks, portal, interactables |
| `creatures` | `src/entities/textures.js`, `src/entities/models.js`, `src/entities/creatures.js` | Procedural rigs/textures, 13-entity AI, fairness spawn rules, melee/parry |
| `player-combat` | `src/player/viewmodel.js`, `src/player/controller.js` | FP rig, resilient input, movement/sliding collisions, actions, victory/death |
| `audio-fx` | `src/audio/soundEngine.js`, `src/fx/particles.js` | Procedural Web Audio engine, particles, ash/embers, Void Pulse wave |
| `ui-hud` | `src/styles/hud.css`, `src/ui/hud.js` | Editorial dark-horror UI, required DOM IDs, lore modal, toasts, vignettes |
| `integrator` | `src/main.js` | WebGLRenderer, subsystem wiring, fixed-timestep loop, debug/QA hooks, build |
| `verifier` | `tests/verify-game.mjs` | Automated E2E verification, screenshots, console/page error & budget checks |

## 60-FPS Three.js Procedural Rules

- **Zero Blender / Zero External Assets**: No `.glb`, `.gltf`, `.obj`, `.fbx`, `.blend`, `.png`, `.jpg`, `.mp3`, or `.wav` files anywhere in the project. All geometry, materials, textures, shaders, and audio are generated procedurally at runtime.
- **InstancedMesh Everywhere for Repetition**: Batch pine trunks, canopy tiers, dead trees, boulders, and cliff ridges via `THREE.InstancedMesh` so static forest draw calls stay under ~15.
- **Procedural `CanvasTexture` & GLSL `ShaderMaterial`**: Author bark, wood planks, rusted iron, creature masks, weapon wear, radial particle sprites, terrain fault cracks, moon halo/eclipse, and portal vortex via canvas textures and lightweight GLSL shaders. Cache/reuse textures and dispose cleanly on teardown.
- **Draw Calls `< 80`**: Keep total `renderer.info.render.calls` strictly below `80` during active gameplay. Do not attach real dynamic lights to every monster or pickup; rely on emissive materials, vertex colors, one shadow-casting moon `DirectionalLight`, one `HemisphereLight`, one porch `PointLight`, and the player flashlight `SpotLight`.
- **Adaptive `pixelRatio` & Quality Presets**: Apply `CONFIG.QUALITY_PRESETS[state.quality]` (`high: 1.75`, `medium: 1.35`, `low: 1.0`) for `pixelRatio`, `treeCount`, `rockCount`, `shadows`, `shadowMapSize`, and particle scaling. Clamp `dt <= 0.05` and step simulation on a fixed `1/60s` timestep.
- **Zero Per-Frame Heap Allocations**: Reuse scratch `THREE.Vector3` / `THREE.Matrix4` / `THREE.Color` instances inside `update()` loops; throttle full creature rig animation beyond `70m`.
- **Input & Audio Resilience**: Wrap `requestPointerLock()` and `AudioContext` creation/resume in `try/catch`, provide drag-to-look + arrow-key look fallbacks, and never throw in headless/iframe environments.

## Curated Skills & Agent Templates

Installed locally under `.agents/` (skills mirrored to `/home/antigravity/.agents/skills/`):

- **Skills** (`.agents/skills/<name>/SKILL.md`): `3d-web-experience`, `game-development` (plus `references/*.md`), `develop-web-game`, `frontend-design`.
- **Agent Templates** (`.agents/agents/<name>.md`): `game-designer`, `game-developer`, `3d-artist`.

> Note: Generic references in upstream agent templates to Blender, Unity, or Unreal do **not** apply to this repo — follow the zero-Blender, pure procedural Three.js rules above.
