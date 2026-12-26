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
index.html                   # pt-BR shell, #game-canvas, #ui-root, #boot veil
src/
├── main.js                  # Boot, camera, fixed-dt loop, dynamic resolution, event wiring, test hooks
├── core/
│   ├── config.js            # Shared constants, quality presets, 10 landmarks, phases
│   └── state.js             # Event bus, initial game state factory, phase helper
├── render/
│   ├── bake.js              # GPU baker: GLSL recipe -> tileable albedo/roughness + normal/height
│   ├── surfaces.js          # 14 PBR surface recipes, surfaceMaterial() (UV or triplanar)
│   ├── atmosphere.js        # Shared time/wind/corruption uniforms, moon direction, height fog patch
│   ├── postfx.js            # HDR target, AO + volumetric light, bloom, AgX grade, fear/hurt
│   └── geo.js               # Merge/tint/tube helpers, SDF primitives, surface-nets mesher
├── world/
│   ├── noise.js             # Seeded PRNG (mulberry32), 2D noise, fbm
│   ├── environment.js       # World assembly, lights, interactables, quality, per-frame update
│   ├── terrain.js           # Height function, trails, splat-mapped ground, void fissures
│   ├── sky.js               # Moon, eclipse, clouds, stars, final-phase rift
│   ├── vegetation.js        # Spruce LODs + baked impostors, GPU grass/ferns, rocks, logs
│   ├── batch.js             # World-wide static batching, one shadow proxy, shared props
│   ├── cabin.js             # Casebre: logs, roof, porch, furnished interior
│   ├── landmarks.js         # The 10 hand-built shard locations
│   └── portal.js            # Ritual arch, vortex, floating ruins
├── entities/
│   ├── sculpt.js            # SDF flesh + hard parts -> one skinned mesh; creature material
│   ├── models.js            # Skeletons, sculpts and animation for the 5 archetypes
│   └── creatures.js         # AI state machine, stealth, combat/parry, void reveal
├── player/
│   ├── viewmodel.js         # Sculpted hands, flashlight, wearing/breaking machete
│   └── controller.js        # Input (PointerLock/drag/keys), physics, collision, actions
├── audio/
│   ├── dsp.js               # Offline synthesis: every sound as sample maths (steps, throats, horn, beds)
│   ├── render.worker.js     # Renders dsp.js recipes off the main thread at boot
│   └── soundEngine.js       # 3D mixer, rooms, levels (MIX) and the director (CAST) that cues creatures
├── fx/
│   └── particles.js         # Ambient wisps, ash/embers, hit sparks, trauma
├── styles/
│   └── hud.css              # Interface styling (pt-BR)
└── ui/
    ├── carving.js           # Knife-cut titles, tally marks, torn notebook page (canvas)
    └── hud.js               # Menus, in-game markings, notes, end screens
tests/
└── verify-game.mjs          # `npm test`: three parallel headless Chromium scenarios
```

## Disjoint File Ownership

Each swarm worker owns **only** its assigned paths and must never edit files owned by another role.

| Owner | Exclusive Paths | Responsibility |
| --- | --- | --- |
| `skills-ops` | `/home/antigravity/.agents/**`, `.agents/**`, `AGENTS.md` | Curated skills, reference guides, agent templates, project guide |
| `scaffold` | `package.json`, `vite.config.js`, `index.html`, `src/core/config.js`, `src/core/state.js` | Dependencies (`npm install` owner), Vite config, shared contracts |
| `render` | `src/render/**` | Baked surfaces, atmosphere, post-processing, geometry/SDF toolkit |
| `world` | `src/world/**` | Seeded terrain, moon, forest, cabin, landmarks, portal, interactables |
| `creatures` | `src/entities/sculpt.js`, `src/entities/models.js`, `src/entities/creatures.js` | Procedural rigs/textures, 13-entity AI, fairness spawn rules, melee/parry |
| `player-combat` | `src/player/viewmodel.js`, `src/player/controller.js` | FP rig, resilient input, movement/sliding collisions, actions, victory/death |
| `audio-fx` | `src/audio/**`, `src/fx/particles.js` | Offline synthesis, 3D mix, sound direction, particles |
| `ui-hud` | `src/styles/hud.css`, `src/ui/**` | Menus, in-game markings, notes, required DOM IDs |
| `integrator` | `src/main.js` | WebGLRenderer, subsystem wiring, fixed-timestep loop, debug/QA hooks, build |
| `verifier` | `tests/verify-game.mjs` | Automated E2E verification, screenshots, console/page error & budget checks |

## 60-FPS Three.js Procedural Rules

- **Zero Blender / Zero External Assets**: No `.glb`, `.gltf`, `.obj`, `.fbx`, `.blend`, `.png`, `.jpg`, `.mp3`, or `.wav` files anywhere in the project. All geometry, materials, textures, shaders, and audio are generated procedurally at runtime.
- **InstancedMesh Everywhere for Repetition**: Batch pine trunks, canopy tiers, dead trees, boulders, and cliff ridges via `THREE.InstancedMesh` so static forest draw calls stay under ~15.
- **Baked surfaces first**: New materials come from a recipe in `render/surfaces.js`, used through `surfaceMaterial()`. Static props go through `world/batch.js` so they add triangles, not draw calls.
- **Organic shapes come from SDFs**: Creatures and hands are sculpted with `createSculpt()` into a single mesh. Colour, glow, roughness and cloth sway live in vertex attributes, so extra detail never costs another draw call.
- **Lighting is graded in one place**: Materials output linear HDR; exposure, bloom, tone mapping and colour live in `render/postfx.js`. Do not set `renderer.toneMapping` or add CSS vignettes.
- **Draw Calls `< 80`**: Keep total `renderer.info.render.calls` strictly below `80` during active gameplay. The count includes shadow maps and post-processing. Do not attach lights to monsters or pickups. The light set is fixed: moon (shadows), hemisphere, flashlight (shadows), porch, lamp, hearth, portal, and one roaming light that serves the nearest landmark. Never toggle `light.visible`; it recompiles every shader. Set intensity to 0 instead.
- **Adaptive `pixelRatio` & Quality Presets**: Apply `CONFIG.QUALITY_PRESETS[state.quality]` (`high: 1.5`, `medium: 1.15`, `low: 0.85`) for `pixelRatio`, `treeCount`, `rockCount`, `shadows`, `shadowMapSize`, and particle scaling. `main.js` also lowers the internal resolution (down to 50%) when the frame rate drops below 50. Clamp `dt <= 0.05` and step simulation on a fixed `1/60s` timestep.
- **Zero Per-Frame Heap Allocations**: Reuse scratch `THREE.Vector3` / `THREE.Matrix4` / `THREE.Color` instances inside `update()` loops; throttle full creature rig animation beyond `70m`.
- **Input & Audio Resilience**: Wrap `requestPointerLock()` and `AudioContext` creation/resume in `try/catch`, provide drag-to-look + arrow-key look fallbacks, and never throw in headless/iframe environments.

## Art Direction (read before adding anything visible or audible)

- **Look**: pushed night film. Dense blacks, thin colour, grey-green moon, visible grain. No teal-and-orange, no neon, no floating glowing gems, no swirling portals. The only clean light in the game is the dawn road inside the arch.
- **Interface**: the screen is empty unless something changed. No bars that are always on, key chips, badges, uppercase tracked labels or panels. Titles are carved (`ui/carving.js`), interface text is Loved by the King, notes are Reenie Beanie on notebook paper. The two typefaces are the only bundled assets, from npm (`@fontsource`).
- **Writing**: short spoken pt-BR, as someone scared would say it. Notes are by Dirceu and Neide and each one tells the player something true about the rules. No prophecy, no capitalised abstractions.
- **Sound**: model the cause, not the tone. New sounds are recipes in `audio/dsp.js` with a level in `MIX`; never schedule bare oscillators. Crickets stop when a creature is near, so nothing else may silence them.

## Curated Skills & Agent Templates

Installed locally under `.agents/` (skills mirrored to `/home/antigravity/.agents/skills/`):

- **Skills** (`.agents/skills/<name>/SKILL.md`): `3d-web-experience`, `game-development` (plus `references/*.md`), `develop-web-game`, `frontend-design`.
- **Agent Templates** (`.agents/agents/<name>.md`): `game-designer`, `game-developer`, `3d-artist`.

> Note: Generic references in upstream agent templates to Blender, Unity, or Unreal do **not** apply to this repo — follow the zero-Blender, pure procedural Three.js rules above.

## Testing

- `npm test` runs every scenario; `npm test -- combate` runs one (`casebre`, `combate`, `portal`). Screenshots go to `tests/output/`. It needs the `playwright` package.
- URL flags: `?tex=0.25` bakes smaller textures, `?freeze` stops the realtime loop so only `advanceTime(ms)` moves the game, `?fps` shows the frame counter.
