# ECOS DO VAZIO — Agent Architecture & Engineering Guide

## Project Summary

**ECOS DO VAZIO** is a browser-based 3D survival horror game built with **Three.js** and **Vite** (ES modules, zero backend, 100% Portuguese `pt-BR` player-facing copy).

Core loop:
0. A few black cards of text (`INTRO`), skippable, over a game that is already in `playing`.
1. Spawn at `(0, 32)` facing north (`-Z`), a few steps behind the lamp post and the missing-person poster, toward the torch-lit **Casebre** cabin `(0, 10)`.
2. Enter the cabin through its south doorway (`z = 13`, `x ∈ [-1.2, 1.2]`) to collect the **Lanterna Tática** (flashlight), **Facão Enferrujado** (5-durability melee weapon), **Pedra de Amolar** (whetstone repair), spare battery, and abduction lore note.
3. Explore the `280×280` forest to recover **10 Artifact Shards** (`CONFIG.LANDMARKS`) while avoiding or repelling **13 creatures** across 5 creepypasta archetypes (`slender`, `rake`, `siren`, `smile`, `eyeless`) using stealth (crouch/light toggle, trunks), **Pulso Astral** (`Q`), melee swings/parries and the five pocket items (keys `1`–`5`).
4. Reality shifts progressively across 5 phases (`0` → `4`): *Floresta Enluarada* → *Fissura do Purgatório* → *Entre o Céu e o Inferno* → *Limiar do Vazio* → *THE VOID* (`10/10` shards).
5. Enter the opened **Void Portal** at `(0, -24)` to escape. Three endings, from `ending()` in `world/story.js`, depending on which parents were made to remember with the music box.
6. Dying costs one of 5 memories and wakes the player at the lamp post with everything they had found. With none left the run is over.

## Architecture Overview

```text
index.html                   # pt-BR shell, #game-canvas, #ui-root, #boot veil
src/
├── main.js                  # Boot, camera, fixed-dt loop, dynamic resolution, event wiring, test hooks
├── core/
│   ├── config.js            # Shared constants, quality presets, 10 landmarks, phases
│   └── state.js             # Event bus, initial game state factory, phase helper
├── assets/                  # CC0 photos, scans and recordings, all listed in CREDITS.md
├── render/
│   ├── assets.js            # Loads src/assets, composes photo surfaces, unpacks scanned models
│   ├── bake.js              # GPU baker: GLSL recipe -> tileable albedo/roughness + normal/height
│   ├── surfaces.js          # Photo + procedural surfaces, surfaceMaterial() (UV or triplanar)
│   ├── atmosphere.js        # Shared time/wind/corruption uniforms, moon direction, height fog patch
│   ├── postfx.js            # HDR target, AO, flame haze, shutter blur, bloom, lens and film grade
│   └── geo.js               # Merge/tint/tube helpers, SDF primitives, surface-nets mesher
├── world/
│   ├── noise.js             # Seeded PRNG (mulberry32), 2D noise, fbm
│   ├── environment.js       # World assembly, interactables, quality, per-frame update
│   ├── terrain.js           # Height function, trails, splat-mapped ground, void fissures
│   ├── sky.js               # Overcast night, eclipse, final-phase rift
│   ├── vegetation.js        # Hardwoods (BatchedMesh), scanned props and bushes, 3D leaf litter, fern
│   ├── lamps.js             # Torches, lamp post, and the 4 point lights every lamp shares
│   ├── batch.js             # World-wide static batching, one shadow proxy, shared props
│   ├── story.js             # Every note, poster, thought and ending
│   ├── items.js             # Pocket items: placement, one BatchedMesh, thrown bottle and flare
│   ├── cabin.js             # Casebre: logs, roof, porch, furnished interior
│   ├── landmarks.js         # The 10 hand-built shard locations
│   └── portal.js            # Ritual arch, vortex, floating ruins
├── entities/
│   ├── sculpt.js            # SDF flesh + hard parts -> one skinned mesh; creature material
│   ├── models.js            # Skeletons, sculpts and animation for the 5 archetypes
│   ├── senses.js            # Collider grid: line of sight, cover, push-out; the player's footprints
│   ├── director.js          # Pacing: build/peak/rest, how many may hunt, dread, the player's habits
│   └── creatures.js         # Perception, states, hunting style per type, combat/parry, decoy/ward/soothe
├── player/
│   ├── pockets.js           # What keys 1-5 do: bandage, pills, bottle, flare, music box
│   ├── viewmodel.js         # Sculpted hands, flashlight, wearing/breaking machete
│   └── controller.js        # Input (PointerLock/drag/keys), physics, collision, actions
├── audio/
│   ├── recordings.js        # Decodes the CC0 field recordings; they replace the recipe of the same name
│   ├── dsp.js               # Offline synthesis for what nobody can record, and the fallback for the rest
│   ├── render.worker.js     # Renders dsp.js recipes off the main thread at boot
│   └── soundEngine.js       # 3D mixer, rooms, levels (MIX) and the director (CAST) that cues creatures
├── fx/
│   ├── scares.js            # Staged scares, watching eyes, gusts, the dog, and the death sequence
│   └── particles.js         # Ambient wisps, ash/embers, hit sparks, trauma
├── styles/
│   └── hud.css              # Interface styling (pt-BR)
└── ui/
    ├── paper.js             # Torn notebook page and the missing-person poster (canvas)
    └── hud.js               # Menus, in-game markings, notes, end screens
tools/
├── build-assets.py          # Poly Haven downloads -> src/assets/tex
├── pack-models.mjs          # Poly Haven scans -> src/assets/props.json
└── build-audio.py           # Field recordings -> src/assets/audio
tests/
└── verify-game.mjs          # `npm test`: six headless Chromium scenarios, three at a time
```

## Disjoint File Ownership

Each swarm worker owns **only** its assigned paths and must never edit files owned by another role.

| Owner | Exclusive Paths | Responsibility |
| --- | --- | --- |
| `skills-ops` | `/home/antigravity/.agents/**`, `.agents/**`, `AGENTS.md` | Curated skills, reference guides, agent templates, project guide |
| `scaffold` | `package.json`, `vite.config.js`, `index.html`, `src/core/config.js`, `src/core/state.js` | Dependencies (`npm install` owner), Vite config, shared contracts |
| `render` | `src/render/**`, `src/assets/**`, `tools/**` | Photo and baked surfaces, recordings, atmosphere, post-processing, geometry/SDF toolkit |
| `world` | `src/world/**` | Seeded terrain, moon, forest, cabin, landmarks, portal, interactables |
| `creatures` | `src/entities/sculpt.js`, `src/entities/models.js`, `src/entities/creatures.js`, `src/entities/senses.js`, `src/entities/director.js` | Procedural rigs/textures, 13-entity AI, fairness spawn rules, melee/parry |
| `player-combat` | `src/player/**` | FP rig, resilient input, movement/sliding collisions, actions, victory/death |
| `audio-fx` | `src/audio/**`, `src/fx/**` | Offline synthesis, 3D mix, sound direction, particles, scares |
| `ui-hud` | `src/styles/hud.css`, `src/ui/**` | Menus, in-game markings, notes, required DOM IDs |
| `integrator` | `src/main.js` | WebGLRenderer, subsystem wiring, fixed-timestep loop, debug/QA hooks, build |
| `verifier` | `tests/verify-game.mjs` | Automated E2E verification, screenshots, console/page error & budget checks |

## 60-FPS Three.js Procedural Rules

- **Bundled CC0 assets only**: Photo textures, scanned models and field recordings are allowed when they are CC0, live in `src/assets/`, are produced by a script in `tools/` and are listed in `src/assets/CREDITS.md`. Nothing is fetched from another host at runtime. Creatures, buildings and everything specific to this story stay hand-built in code.
- **Batch repetition**: Trees, scanned props and bushes are one `THREE.BatchedMesh` each, switched on by distance; leaves and ferns are GPU-placed instances that follow the player.
- **Surfaces**: Natural materials come from the photos in `render/assets.js`; anything else from a recipe in `render/surfaces.js`. Use both through `surfaceMaterial()`. Static props go through `world/batch.js` so they add triangles, not draw calls.
- **Organic shapes come from SDFs**: Creatures and hands are sculpted with `createSculpt()` into a single mesh. Colour, glow, roughness and cloth sway live in vertex attributes, so extra detail never costs another draw call.
- **Lighting is graded in one place**: Materials output linear HDR; exposure, bloom, tone mapping and colour live in `render/postfx.js`. Do not set `renderer.toneMapping` or add CSS vignettes.
- **Draw Calls `< 80`**: Keep total `renderer.info.render.calls` strictly below `80` during active gameplay. The count includes shadow maps and post-processing. Do not attach lights to monsters or pickups. The light set is fixed: moon, hemisphere, flashlight (the only one with shadows), portal, and four point lights in `world/lamps.js` that move to the nearest flames and bulbs. New lamps are `lamps.add()` emitters, never new lights. Never toggle `light.visible`; it recompiles every shader. Set intensity to 0 instead.
- **Adaptive `pixelRatio` & Quality Presets**: Apply `CONFIG.QUALITY_PRESETS[state.quality]` (`high: 1.5`, `medium: 1.15`, `low: 0.85`) for `pixelRatio`, `treeCount`, `rockCount`, `shadows`, `shadowMapSize`, and particle scaling. `main.js` also lowers the internal resolution (down to 50%) when the frame rate drops below 50. Clamp `dt <= 0.05` and step simulation on a fixed `1/60s` timestep.
- **Zero Per-Frame Heap Allocations**: Reuse scratch `THREE.Vector3` / `THREE.Matrix4` / `THREE.Color` instances inside `update()` loops; throttle full creature rig animation beyond `70m`.
- **Input & Audio Resilience**: Wrap `requestPointerLock()` and `AudioContext` creation/resume in `try/catch`, provide drag-to-look + arrow-key look fallbacks, and never throw in headless/iframe environments.

## Art Direction (read before adding anything visible or audible)

- **Look**: a cheap camcorder in real woods at night. Almost black, warm where there is fire, neutral where the flashlight lands. Bare trunks close on every side, a floor of dead leaves, haze around flames. The picture has lens bend, soft edges, shutter blur, vignette and grain. No visible moon before the red phases, no neon, no glowing gems, no beams of light over objectives. Objects of the story hang from ropes, are nailed to trees or lie on tables.
- **Interface**: two small plain lines top left (objective, count), a battery top right, one ring at the bottom that fills in when something can be used. Everything else appears only when it changes. Menus, titles and thoughts are IM Fell English; notes are Reenie Beanie on notebook paper; HUD text is the system sans. Fonts come from npm (`@fontsource`).
- **Writing**: short spoken pt-BR, as someone scared would say it. Notes are by Dirceu and Neide and each one tells the player something true about the rules. No prophecy, no capitalised abstractions.
- **Sound**: real recordings first (`tools/build-audio.py`), synthesis in `audio/dsp.js` only for what does not exist. Every sound has a level in `MIX`; never schedule bare oscillators. Crickets stop when a creature is near, so nothing else may silence them.

## Creatures, Scares and Story (read before changing how the game plays)

- **Creatures only know what they perceive**: sight goes through `solid.exposure()` (trunks and darkness block it), hearing through `alertNoise()`/`decoy()`, smell through the footprint trail. Never hand a creature the player's position; the exceptions are the finale and the director's rare nudge.
- **Each type has one weakness and a note that teaches it**: the tall one moves only unseen, the pale one hates light in the face, the siren is slow, the smiling one follows noise, the eyeless ones cannot see and are the player's parents. A new rule needs a line in `story.js`.
- **The director owns pacing**: `director.grace` (first minute, and after waking), `maxHunters`, and the `rest` phase. Tune there, not inside a creature.
- **`state.mood`** is the only channel between fear and presentation: `dread` and `hunt` (director), `gust`, `iris` and `caught` (scares). Fog, flames, music and exposure read it.
- **Scares never do damage** and never run during a hunt. One act at a time in `ACTS`, spaced 40–120 s, each must end by itself. `state.scares === false` ("Sustos leves") drops the strong ones and the death close-up.
- **Everything that ends a life goes through `die()`** in `main.js`; everything that starts a run over goes through `resetRunState()`.

## Curated Skills & Agent Templates

Installed locally under `.agents/` (skills mirrored to `/home/antigravity/.agents/skills/`):

- **Skills** (`.agents/skills/<name>/SKILL.md`): `3d-web-experience`, `game-development` (plus `references/*.md`), `develop-web-game`, `frontend-design`, `threejs-cinematic-scenes` (MIT), and from awesome-gamedev-agent-skills (Apache-2.0) `threejs-gltf-loading`, `threejs-materials-lighting`, `shader-programming`, `performance-optimization`, `audio-design`.
- **Agent Templates** (`.agents/agents/<name>.md`): `game-designer`, `game-developer`, `3d-artist`.

> Note: Generic references in upstream agent templates to Blender, Unity, or Unreal do **not** apply to this repo — follow the Three.js rules above.

## Testing

- `npm test` runs every scenario; `npm test -- combate` runs one (`casebre`, `combate`, `portal`, `caca`, `bolso`, `sustos`). Screenshots go to `tests/output/`. It needs the `playwright` package.
- URL flags: `?tex=0.25` bakes smaller textures, `?freeze` stops the realtime loop so only `advanceTime(ms)` moves the game, `?fps` shows the frame counter.
- `advanceTime(ms, false)` simulates without drawing: a minute of game takes well under a second, so AI and pacing can be measured over whole runs. `__VOID_DEBUG__` has `isolate`, `putCreature`, `creature`, `scare`, `give` and `set` to stage a situation.
