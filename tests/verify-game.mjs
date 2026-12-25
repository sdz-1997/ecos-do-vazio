import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}/`;
const SCREENSHOT_DIR =
  '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/92c80027-dc9e-4b8d-9c93-76c64db3c662/scratch';
const FORBIDDEN_EXTS = new Set(['.glb', '.gltf', '.obj', '.fbx', '.blend']);

function findForbiddenAssets(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findForbiddenAssets(full, out);
    } else if (FORBIDDEN_EXTS.has(path.extname(entry.name).toLowerCase())) {
      out.push(path.relative(PROJECT_ROOT, full));
    }
  }
  return out;
}

function httpGetOk(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function waitForServer(url, timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await httpGetOk(url)) return;
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for Vite server at ${url}`);
}

function pickPythonBinary() {
  for (const candidate of ['/opt/pyenv/shims/python3', 'python3']) {
    const probe = spawnSync(
      candidate,
      ['-c', 'from playwright.sync_api import sync_playwright; print("ok")'],
      { encoding: 'utf8' }
    );
    if (probe.status === 0 && probe.stdout.includes('ok')) return candidate;
  }
  throw new Error('Python Playwright is not available in this environment.');
}

function pickChromeExecutable() {
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function buildPythonDriver(config) {
  const cfgJson = JSON.stringify(config);
  return String.raw`
import json
import os
import sys
import time
import math
import zlib
import struct
from playwright.sync_api import sync_playwright

CFG = json.loads(${JSON.stringify(cfgJson)})
SHOT_DIR = CFG["screenshotDir"]
BASE_URL = CFG["baseUrl"]
CHROME = CFG["chromePath"]

os.makedirs(SHOT_DIR, exist_ok=True)

results = []
console_errors = []
console_warnings = []
page_errors = []
http_errors = []
failed_requests = []
draw_call_samples = []
fps_samples = []
shots = {}

def record(name, ok, detail=""):
    results.append({"name": name, "ok": bool(ok), "detail": str(detail)})
    status = "PASS" if ok else "FAIL"
    print(f"[{status}] {name}: {detail}", file=sys.stderr, flush=True)

def assert_step(name, cond, detail):
    record(name, cond, detail)
    if not cond:
        raise AssertionError(f"{name} FAILED: {detail}")

def read_state(page):
    raw = page.evaluate("() => window.render_game_to_text()")
    return json.loads(raw)

def advance(page, ms):
    page.evaluate("(t) => window.advanceTime(t)", ms)

def save_shot(page, filename):
    path = os.path.join(SHOT_DIR, filename)
    page.screenshot(path=path, timeout=30000)
    shots[filename] = path
    return path

def canvas_stats(page):
    return page.evaluate("""() => {
      const c = document.getElementById('game-canvas');
      if (!c) return { exists: false };
      const rect = c.getBoundingClientRect();
      window.advanceTime(16);
      let mean = 0, variance = 0, nonZero = 0, samples = 0, sampleErr = null;
      try {
        const tmp = document.createElement('canvas');
        tmp.width = 64;
        tmp.height = 36;
        const ctx = tmp.getContext('2d');
        ctx.drawImage(c, 0, 0, 64, 36);
        const data = ctx.getImageData(0, 0, 64, 36).data;
        const vals = [];
        for (let i = 0; i < data.length; i += 4) {
          const lum = 0.2126 * data[i] + 0.7152 * data[i+1] + 0.0722 * data[i+2];
          vals.push(lum);
          if (lum > 1) nonZero++;
        }
        samples = vals.length;
        mean = vals.reduce((a, b) => a + b, 0) / samples;
        variance = vals.reduce((a, b) => a + (b - mean) * (b - mean), 0) / samples;
      } catch (err) {
        sampleErr = String(err);
      }
      return {
        exists: true,
        width: c.width,
        height: c.height,
        rectW: rect.width,
        rectH: rect.height,
        meanLum: Number(mean.toFixed(2)),
        varianceLum: Number(variance.toFixed(2)),
        nonZeroRatio: samples ? Number((nonZero / samples).toFixed(3)) : 0,
        sampleErr
      };
    }""")

def sample_metrics(label, st):
    draw_call_samples.append({"label": label, "drawCalls": st["drawCalls"]})
    fps_samples.append({"label": label, "fps": st["fps"]})

def press_key(page, key, ms_after=150):
    page.keyboard.down(key)
    advance(page, 100)
    page.keyboard.up(key)
    if ms_after > 0:
        advance(page, ms_after)

def run():
    failure = None
    with sync_playwright() as p:
        launch_kwargs = {
            "headless": True,
            "args": [
                "--use-gl=angle",
                "--use-angle=swiftshader",
                "--enable-webgl",
                "--ignore-gpu-blocklist",
                "--no-sandbox",
                "--disable-dev-shm-usage",
            ],
        }
        if CHROME:
            launch_kwargs["executable_path"] = CHROME

        browser = p.chromium.launch(**launch_kwargs)
        context = browser.new_context(viewport={"width": 1280, "height": 720})
        page = context.new_page()

        page.on("console", lambda msg: (
            console_errors.append(f"{msg.text} @ {msg.location}") if msg.type == "error"
            else console_warnings.append(msg.text) if msg.type == "warning"
            else None
        ))
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on("response", lambda resp: http_errors.append({
            "url": resp.url,
            "status": resp.status,
        }) if resp.status >= 400 else None)
        page.on("requestfailed", lambda req: failed_requests.append({
            "url": req.url,
            "failure": str(req.failure),
        }))

        try:
            # 1. Load & Title screen
            page.goto(BASE_URL, wait_until="domcontentloaded", timeout=30000)
            page.wait_for_selector("#start-game-btn", state="visible", timeout=20000)
            page.wait_for_function("() => typeof window.render_game_to_text === 'function' && typeof window.advanceTime === 'function' && !!window.__VOID_DEBUG__", timeout=20000)
            advance(page, 400)

            body_text = page.inner_text("body")
            st = read_state(page)
            sample_metrics("title", st)
            assert_step(
                "Title screen renders #start-game-btn and ECOS DO VAZIO",
                page.is_visible("#start-game-btn") and "ECOS DO VAZIO" in body_text.upper() and st["screen"] == "title",
                f"screen={st['screen']}, hasTitle={'ECOS DO VAZIO' in body_text.upper()}, drawCalls={st['drawCalls']}"
            )
            save_shot(page, "01_title.png")

            # 2. Start game & spawn moonlight
            page.click("#start-game-btn")
            advance(page, 500)
            st = read_state(page)
            sample_metrics("spawn", st)
            cstats = canvas_stats(page)
            assert_step(
                "Start game switches screen to playing",
                st["screen"] == "playing",
                f"screen={st['screen']}, pos=({st['player']['x']}, {st['player']['z']}), yaw={st['player']['yaw']}"
            )
            assert_step(
                "WebGL canvas is non-empty",
                cstats["exists"] and cstats["width"] > 0 and cstats["height"] > 0 and cstats["nonZeroRatio"] > 0.2 and cstats["varianceLum"] > 5.0,
                json.dumps(cstats)
            )
            record(
                "Spawn drawCalls < 80",
                0 < st["drawCalls"] < 80,
                f"drawCalls={st['drawCalls']}, fps={st['fps']}"
            )
            save_shot(page, "02_spawn_moonlight.png")

            # 3. Walk organically from Spawn (0, 32) -> Cabin (0, 10) through south doorway (z=13)
            page.keyboard.down("KeyW")
            for _ in range(30):
                advance(page, 200)
                cur = read_state(page)
                if cur["player"]["z"] <= 10.6:
                    break
            page.keyboard.up("KeyW")
            st = read_state(page)
            sample_metrics("cabin_interior", st)
            inside = abs(st["player"]["x"]) < 3.4 and 7.1 < st["player"]["z"] < 12.9
            assert_step(
                "Walk organically from Spawn (0,32) through doorway into Casebre",
                inside and st["player"]["z"] <= 12.0,
                f"arrived=({st['player']['x']}, {st['player']['z']}), insideCabin={inside}, distWalked={st['stats']['distanceWalked']}"
            )
            save_shot(page, "03_cabin_interior.png")

            # 4. Pick up Flashlight, Machete, and read Cabin Lore note
            winfo = page.evaluate("() => window.__VOID_DEBUG__.getWorldInfo()")
            by_id = {it["id"]: it for it in winfo["interactables"]}
            fl_item = by_id.get("flashlight")
            mc_item = by_id.get("machete")
            note_item = by_id.get("note_cabin")
            ws_item = by_id.get("whetstone_cabin")
            assert_step(
                "Cabin interactables exist (flashlight, machete, note_cabin, whetstone_cabin)",
                all([fl_item, mc_item, note_item, ws_item]),
                f"found={[k for k in ['flashlight','machete','note_cabin','whetstone_cabin'] if k in by_id]}"
            )

            # Move carefully near each table item and pick up with [E]
            def pick_specific(item_id, item_obj):
                # Stand slightly south of the table facing north toward the item
                stand_x = item_obj["x"]
                stand_z = item_obj["z"] + 1.15
                dx = item_obj["x"] - stand_x
                dz = item_obj["z"] - stand_z
                yaw = math.atan2(-dx, -dz)
                page.evaluate("([x, z, y]) => window.__VOID_DEBUG__.teleportPlayer(x, z, y, -0.35)", [stand_x, stand_z, yaw])
                advance(page, 120)
                st_before = read_state(page)
                press_key(page, "KeyE", 150)
                return st_before, read_state(page)

            # Flashlight
            st_b, st_a = pick_specific("flashlight", fl_item)
            if not st_a["inventory"]["hasFlashlight"]:
                # Fall back to one more nearby adjustment (table spacing)
                page.evaluate("([x, z]) => window.__VOID_DEBUG__.teleportPlayer(x, z, 0, -0.35)", [fl_item["x"] - 0.35, fl_item["z"] + 1.0])
                advance(page, 120)
                press_key(page, "KeyE", 150)
                st_a = read_state(page)
            assert_step(
                "Pick up Flashlight [E]",
                st_a["inventory"]["hasFlashlight"] is True,
                f"promptBefore={st_b['progression']['activePrompt']}, hasFlashlight={st_a['inventory']['hasFlashlight']}, flashlightOn={st_a['inventory']['flashlightOn']}"
            )

            # Machete
            st_b, st_a = pick_specific("machete", mc_item)
            if not st_a["inventory"]["hasWeapon"]:
                # Could have opened lore note if overlapping; close if needed and try again
                if st_a["progression"]["hasActiveLore"]:
                    press_key(page, "Escape", 120)
                page.evaluate("([x, z]) => window.__VOID_DEBUG__.teleportPlayer(x, z, 0, -0.35)", [mc_item["x"], mc_item["z"] + 0.95])
                advance(page, 120)
                press_key(page, "KeyE", 150)
                st_a = read_state(page)
            assert_step(
                "Pick up Rusty Machete [E]",
                st_a["inventory"]["hasWeapon"] is True and st_a["inventory"]["weaponDurability"] == 5,
                f"promptBefore={st_b['progression']['activePrompt']}, hasWeapon={st_a['inventory']['hasWeapon']}, durability={st_a['inventory']['weaponDurability']}"
            )

            # Read Cabin Lore note -> close with Escape -> re-open -> close with #close-lore-btn
            st_b, st_a = pick_specific("note_cabin", note_item)
            if not st_a["progression"]["hasActiveLore"]:
                # Try slightly east/closer to note
                page.evaluate("([x, z]) => window.__VOID_DEBUG__.teleportPlayer(x, z, 0, -0.35)", [note_item["x"] + 0.35, note_item["z"] + 0.95])
                advance(page, 120)
                press_key(page, "KeyE", 150)
                st_a = read_state(page)
            assert_step(
                "Open Cabin Lore note [E]",
                st_a["progression"]["hasActiveLore"] is True and page.is_visible("#close-lore-btn"),
                f"promptBefore={st_b['progression']['activePrompt']}, hasActiveLore={st_a['progression']['hasActiveLore']}, notesRead={st_a['stats']['notesRead']}"
            )
            press_key(page, "Escape", 150)
            st_after_esc = read_state(page)
            assert_step(
                "Close Cabin Lore note with Escape",
                st_after_esc["progression"]["hasActiveLore"] is False and st_after_esc["screen"] == "playing",
                f"hasActiveLore={st_after_esc['progression']['hasActiveLore']}, screen={st_after_esc['screen']}"
            )
            # Re-open and close via button
            press_key(page, "KeyE", 150)
            st_reopen = read_state(page)
            assert_step(
                "Re-open Lore note and close with #close-lore-btn",
                st_reopen["progression"]["hasActiveLore"] is True and page.is_visible("#close-lore-btn"),
                f"reopened={st_reopen['progression']['hasActiveLore']}"
            )
            pl_before_wait = page.evaluate("() => Boolean(document.pointerLockElement)")
            try:
                page.wait_for_function("() => !document.pointerLockElement", timeout=1500)
            except Exception:
                pass
            hit_diag = page.evaluate("""() => {
              const btn = document.getElementById('close-lore-btn');
              if (!btn) return { exists: false };
              const r = btn.getBoundingClientRect();
              const cx = r.left + r.width / 2;
              const cy = r.top + r.height / 2;
              const top = document.elementFromPoint(cx, cy);
              const overlay = document.querySelector('[data-role="lore-overlay"]');
              return {
                pointerLock: Boolean(document.pointerLockElement),
                rect: { left: r.left, top: r.top, width: r.width, height: r.height },
                topTag: top ? top.tagName : null,
                topId: top ? top.id : null,
                topClass: top ? top.className : null,
                btnPointerEvents: getComputedStyle(btn).pointerEvents,
                overlayPointerEvents: overlay ? getComputedStyle(overlay).pointerEvents : null,
                parchmentTransform: getComputedStyle(btn.closest('.lore-parchment')).transform,
              };
            }""")
            hit_diag["plBeforeWait"] = pl_before_wait
            btn_click_err = None
            try:
                page.click("#close-lore-btn", timeout=4000)
                advance(page, 150)
            except Exception as e:
                btn_click_err = str(e).splitlines()[0]
                press_key(page, "Escape", 150)
            st_closed_btn = read_state(page)
            record(
                "Lore modal closed via #close-lore-btn",
                btn_click_err is None and st_closed_btn["progression"]["hasActiveLore"] is False and st_closed_btn["stats"]["notesRead"] >= 1,
                f"err={btn_click_err}, hitDiag={json.dumps(hit_diag)}, hasActiveLore={st_closed_btn['progression']['hasActiveLore']}, notesRead={st_closed_btn['stats']['notesRead']}"
            )

            # 5. Toggle flashlight [F] off then on
            # Ensure flashlight starts ON before toggling off
            if not st_closed_btn["inventory"]["flashlightOn"]:
                press_key(page, "KeyF", 120)
            press_key(page, "KeyF", 150)
            st_off = read_state(page)
            press_key(page, "KeyF", 150)
            st_on = read_state(page)
            assert_step(
                "Toggle flashlight [F] false -> true",
                st_off["inventory"]["flashlightOn"] is False and st_on["inventory"]["flashlightOn"] is True,
                f"after1stF={st_off['inventory']['flashlightOn']}, after2ndF={st_on['inventory']['flashlightOn']}"
            )
            # Frame view slightly wider inside cabin showing flashlight beam + machete
            page.evaluate("() => window.__VOID_DEBUG__.teleportPlayer(0, 11.4, 0, -0.04)")
            advance(page, 250)
            sample_metrics("flashlight_machete", read_state(page))
            save_shot(page, "04_flashlight_machete.png")

            # 6. Trigger Void Pulse [Q]
            press_key(page, "KeyQ", 120)
            st_pulse = read_state(page)
            assert_step(
                "Trigger Void Pulse [Q]",
                st_pulse["combat"]["pulseCooldown"] > 0,
                f"pulseCooldown={st_pulse['combat']['pulseCooldown']}, pulseActiveTimer={st_pulse['combat']['pulseActiveTimer']}, sanity={st_pulse['player']['sanity']}"
            )

            # 7. Melee combat test outside cabin clearing (cabin excludes monsters during update)
            page.evaluate("() => window.__VOID_DEBUG__.teleportPlayer(0, 22, 0, 0)")
            advance(page, 120)
            placed = page.evaluate("() => window.__VOID_DEBUG__.placeCreatureNearPlayer('rake', 2.0)")
            assert_step(
                "Place rake near player outside cabin",
                placed is not None and placed["type"] == "rake",
                json.dumps(placed)
            )
            # Ensure attack cooldown is clear
            advance(page, 650)
            # Re-place right before strike in case creature moved slightly
            placed = page.evaluate("() => window.__VOID_DEBUG__.placeCreatureNearPlayer('rake', 2.0)")
            st_pre_hit = read_state(page)
            press_key(page, "KeyJ", 120)
            st_hit = read_state(page)
            target_after = next((m for m in st_hit["monsters"] if m["id"] == placed["id"]), None)
            sample_metrics("combat_repel", st_hit)
            assert_step(
                "Melee combat repels rake & decrements durability 5 -> 4",
                st_hit["stats"]["monstersRepelled"] >= 1
                and target_after is not None
                and target_after["state"] in ("STAGGERED", "FLEEING")
                and st_hit["inventory"]["weaponDurability"] == 4,
                f"preDur={st_pre_hit['inventory']['weaponDurability']}, postDur={st_hit['inventory']['weaponDurability']}, repelled={st_hit['stats']['monstersRepelled']}, hits={st_hit['stats']['hitsLanded']}, target={target_after}"
            )
            save_shot(page, "05_combat_repel.png")

            # 8. Weapon breakage (1 -> 0) & whetstone repair (0 -> 5)
            page.evaluate("() => window.__VOID_DEBUG__.setWeaponDurability(1)")
            advance(page, 700)
            placed2 = page.evaluate("() => window.__VOID_DEBUG__.placeCreatureNearPlayer('smile', 2.0)")
            press_key(page, "KeyJ", 120)
            st_broken = read_state(page)
            assert_step(
                "Weapon breaks from durability 1 -> 0 on melee hit",
                st_broken["inventory"]["weaponDurability"] == 0,
                f"durability={st_broken['inventory']['weaponDurability']}, target={placed2['id'] if placed2 else None}, repelled={st_broken['stats']['monstersRepelled']}"
            )
            # Teleport next to cabin whetstone and press [E]
            ws_dx = ws_item["x"] - (ws_item["x"] - 1.0)
            ws_dz = ws_item["z"] - ws_item["z"]
            ws_yaw = math.atan2(-ws_dx, -ws_dz)
            page.evaluate("([x, z, y]) => window.__VOID_DEBUG__.teleportPlayer(x, z, y, -0.35)", [ws_item["x"] - 1.0, ws_item["z"], ws_yaw])
            advance(page, 120)
            st_ws_prompt = read_state(page)
            press_key(page, "KeyE", 150)
            st_repaired = read_state(page)
            assert_step(
                "Whetstone repairs broken weapon 0 -> 5",
                st_repaired["inventory"]["weaponDurability"] == 5,
                f"prompt={st_ws_prompt['progression']['activePrompt']}, durability={st_repaired['inventory']['weaponDurability']}"
            )

            # 9. Collect all 10 Artifact Shards checking phase progression 0 -> 1 -> 2 -> 3 -> 4
            expected_phases = {
                1: 0, 2: 0,
                3: 1, 4: 1, 5: 1,
                6: 2, 7: 2, 8: 2,
                9: 3,
                10: 4,
            }
            phase_trace = []
            for i in range(10):
                res = page.evaluate("(id) => window.__VOID_DEBUG__.collectShard(id)", f"shard_{i}")
                cur = read_state(page)
                cnt = cur["progression"]["shardsCollected"]
                ph = cur["progression"]["voidPhaseIndex"]
                phase_trace.append(f"{cnt}:p{ph}")
                assert_step(
                    f"Shard {i} collected (phase {expected_phases[cnt]})",
                    res.get("ok") is True and cnt == i + 1 and ph == expected_phases[cnt],
                    f"res={res.get('ok')}, shards={cnt}, phase={ph} ({cur['progression']['voidPhaseName']}), portalOpen={cur['progression']['portalOpen']}"
                )

            st_all = read_state(page)
            assert_step(
                "All 10 shards open Void Portal at phase 4",
                st_all["progression"]["shardsCollected"] == 10
                and st_all["progression"]["voidPhaseIndex"] == 4
                and st_all["progression"]["portalOpen"] is True,
                f"trace={','.join(phase_trace)}, phase={st_all['progression']['voidPhaseName']}, portalOpen={st_all['progression']['portalOpen']}"
            )

            # Teleport facing Portal (0, -24) from (0, -14)
            page.evaluate("() => window.__VOID_DEBUG__.teleportPlayer(0, -14, 0, 0.08)")
            advance(page, 900)
            st_portal = read_state(page)
            sample_metrics("void_portal", st_portal)
            record(
                "Phase 4 Portal drawCalls < 80",
                0 < st_portal["drawCalls"] < 80,
                f"drawCalls={st_portal['drawCalls']}, fps={st_portal['fps']}"
            )
            save_shot(page, "06_void_portal.png")

            # 10. Walk into Portal (0, -24) -> victory
            page.keyboard.down("KeyW")
            for _ in range(30):
                advance(page, 200)
                cur = read_state(page)
                if cur["screen"] == "victory":
                    break
            page.keyboard.up("KeyW")
            advance(page, 250)
            st_vic = read_state(page)
            sample_metrics("victory", st_vic)
            assert_step(
                "Walk into Portal triggers victory screen",
                st_vic["screen"] == "victory" and page.is_visible("#end-overlay") and page.is_visible("#play-again-btn"),
                f"screen={st_vic['screen']}, pos=({st_vic['player']['x']}, {st_vic['player']['z']}), shards={st_vic['progression']['shardsCollected']}"
            )
            save_shot(page, "07_victory.png")

            # 11. Final error & drawCalls checks
            max_dc = max((s["drawCalls"] for s in draw_call_samples), default=0)
            record(
                "All sampled drawCalls < 80",
                max_dc < 80,
                json.dumps(draw_call_samples)
            )
            record(
                "Zero console.error events",
                len(console_errors) == 0,
                f"count={len(console_errors)}, errors={console_errors[:5]}, httpErrors={http_errors[:5]}"
            )
            record(
                "Zero pageerror events",
                len(page_errors) == 0,
                f"count={len(page_errors)}, errors={page_errors[:5]}"
            )

        except Exception as e:
            failure = str(e)
            try:
                save_shot(page, "FAILURE_debug.png")
            except Exception:
                pass
        finally:
            context.close()
            browser.close()

    report = {
        "ok": failure is None and all(r["ok"] for r in results),
        "failure": failure,
        "results": results,
        "consoleErrors": console_errors,
        "httpErrors": http_errors,
        "consoleWarnings": console_warnings[:10],
        "pageErrors": page_errors,
        "failedRequests": failed_requests[:10],
        "drawCallSamples": draw_call_samples,
        "fpsSamples": fps_samples,
        "screenshots": shots,
    }
    print(json.dumps(report, indent=2))
    sys.exit(0 if report["ok"] else 1)

if __name__ == "__main__":
    run()
`;
}

async function main() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

  // 0. Forbidden 3D asset audit
  const forbidden = findForbiddenAssets(PROJECT_ROOT);
  if (forbidden.length > 0) {
    console.error(`[FAIL] Forbidden 3D assets found: ${forbidden.join(', ')}`);
    process.exit(1);
  }
  console.error('[PASS] Asset audit: zero .glb/.gltf/.obj/.fbx/.blend files.');

  const pythonBin = pickPythonBinary();
  const chromePath = pickChromeExecutable();
  console.error(`[INFO] Using Python=${pythonBin}, Chrome=${chromePath || 'playwright-default'}`);

  let viteProc = null;
  let viteLogs = '';
  try {
    viteProc = spawn(
      'npx',
      ['vite', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
      {
        cwd: PROJECT_ROOT,
        detached: true,
        stdio: ['ignore', 'pipe', 'pipe'],
      }
    );
    viteProc.stdout.on('data', (chunk) => {
      viteLogs += chunk.toString();
    });
    viteProc.stderr.on('data', (chunk) => {
      viteLogs += chunk.toString();
    });

    await waitForServer(BASE_URL, 25000);
    console.error(`[INFO] Vite server ready at ${BASE_URL}`);

    const pyCode = buildPythonDriver({
      baseUrl: BASE_URL,
      screenshotDir: SCREENSHOT_DIR,
      chromePath,
    });

    const child = spawnSync(pythonBin, ['-'], {
      input: pyCode,
      encoding: 'utf8',
      maxBuffer: 10 * 1024 * 1024,
      stdio: ['pipe', 'pipe', 'inherit'],
    });

    if (child.stdout) {
      process.stdout.write(child.stdout);
    }
    if (child.error) {
      console.error('[ERROR] Failed to invoke Python Playwright:', child.error);
      process.exitCode = 1;
    } else if (child.status !== 0) {
      process.exitCode = child.status ?? 1;
    }
  } catch (err) {
    console.error('[ERROR]', err?.message || err);
    if (viteLogs) console.error('--- Vite Logs ---\n' + viteLogs.slice(-2000));
    process.exitCode = 1;
  } finally {
    if (viteProc && viteProc.pid) {
      try {
        process.kill(-viteProc.pid, 'SIGTERM');
      } catch {
        try {
          viteProc.kill('SIGTERM');
        } catch {}
      }
      await new Promise((r) => setTimeout(r, 400));
      try {
        process.kill(-viteProc.pid, 'SIGKILL');
      } catch {}
    }
    console.error(`[INFO] Shut down Vite server on port ${PORT}.`);
  }
}

main();
