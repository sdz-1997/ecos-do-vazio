/**
 * Verificação E2E do jogo em Chromium headless.
 *
 *   npm test                 roda todos os cenários em paralelo
 *   npm test -- casebre      roda só um (casebre | combate | portal)
 *
 * Requer o pacote `playwright` (local ou global). As capturas vão para tests/output/.
 * A renderização por software é lenta, então as texturas são geradas em 1/4 do
 * tamanho (?tex) e o laço em tempo real fica parado (?freeze): só advanceTime anda.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'tests', 'output');
const MAX_DRAW_CALLS = 80;
const ASSET_EXTS = /\.(glb|gltf|obj|fbx|blend|png|jpe?g|webp|mp3|wav|ogg)$/i;

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok: Boolean(ok) });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : `  (${detail})`}`);
};

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  try {
    return require('playwright');
  } catch {
    throw new Error('Playwright não encontrado. Instale com: npm install --no-save playwright && npx playwright install chromium');
  }
}

/** Media files anywhere but src/assets, where every file is credited. */
function strayAssets(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (['node_modules', '.git', 'output', 'dist'].includes(e.name) || full === path.join(ROOT, 'src', 'assets')) continue;
    if (e.isDirectory()) strayAssets(full, out);
    else if (ASSET_EXTS.test(e.name)) out.push(path.relative(ROOT, full));
  }
  return out;
}

/** Page wrapper: opens the game, records errors and draw calls. */
async function openGame(browser, url, tag) {
  const context = await browser.newContext({ viewport: { width: 640, height: 360 } });
  const page = await context.newPage();
  page.setDefaultTimeout(90000);
  const errors = [];
  const calls = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('request', (r) => /^https?:/.test(r.url()) && new URL(r.url()).host !== new URL(url).host && errors.push(`pedido externo: ${r.url()}`));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));

  const g = {
    page,
    state: async (label) => {
      const s = JSON.parse(await page.evaluate(() => window.render_game_to_text()));
      if (label) calls.push([label, s.drawCalls]);
      return s;
    },
    advance: (ms) => page.evaluate((t) => window.advanceTime(t), ms),
    debug: (fn, ...args) => page.evaluate(([f, a]) => window.__VOID_DEBUG__[f](...a), [fn, args]),
    async press(key, after = 100) {
      await page.keyboard.down(key);
      await g.advance(50);
      await page.keyboard.up(key);
      if (after) await g.advance(after);
    },
    /** Holds a key until `done(state)` or the simulated time runs out. */
    async hold(key, done, limit = 9000) {
      await page.keyboard.down(key);
      let s = null;
      for (let t = 0; t < limit; t += 600) {
        await g.advance(600);
        s = await g.state();
        if (done(s)) break;
      }
      await page.keyboard.up(key);
      return s;
    },
    async start() {
      await page.click('#start-game-btn');
      await g.advance(100);
    },
    async shot(name) {
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.waitForFunction(() => document.getElementById('game-canvas').clientWidth === innerWidth && innerWidth === 1280);
      await page.waitForTimeout(150);
      await g.advance(16);
      await page.screenshot({ path: path.join(OUT, `${name}.png`) });
      await page.setViewportSize({ width: 640, height: 360 });
    },
    async finish() {
      const worst = calls.reduce((a, b) => (b[1] > a[1] ? b : a), ['-', 0]);
      check(`${tag}: draw calls abaixo de ${MAX_DRAW_CALLS}`, worst[1] > 0 && worst[1] < MAX_DRAW_CALLS, `pior: ${worst[1]} em "${worst[0]}"`);
      check(`${tag}: nenhum erro no console`, errors.length === 0, errors.slice(0, 3).join(' | '));
      await context.close();
    },
  };

  await page.goto(`${url}?tex=0.25&freeze`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => Boolean(window.__VOID_DEBUG__), null, { timeout: 180000 });
  await page.waitForSelector('#start-game-btn', { state: 'visible' });
  return g;
}

/** Every sound rendered, the audio clock running, and each named cue actually played. */
async function checkSound(g, label, cues, extra = () => true) {
  await g.page.waitForFunction(() => !window.__VOID_DEBUG__.audio().rendering, null, { timeout: 60000 });
  await g.advance(33);
  const a = await g.debug('audio');
  const missing = cues.filter((c) => ![c].flat().some((name) => a.heard[name]));
  check(label, a.context === 'running' && a.ready >= 40 && a.recorded >= 24 && missing.length === 0 && extra(a), missing.length ? `faltou: ${missing.join(', ')}` : `${a.ready} sons, ${a.recorded} gravados`);
}

/** Stands south of an item, looks at it and presses E. */
async function pickUp(g, item) {
  await g.debug('teleportPlayer', item.x, item.z + 1.05, 0, -0.35);
  await g.advance(50);
  const prompt = (await g.state()).progression.activePrompt;
  await g.press('KeyE');
  return { prompt, s: await g.state() };
}

const SCENARIOS = {
  async casebre(g) {
    const title = (await g.page.innerText('#ui-root')).replace(/\s+/g, ' ').toUpperCase();
    await g.advance(200);
    check('Tela de título', title.includes('ECOS DO VAZIO') && (await g.state('título')).screen === 'title');
    await g.shot('01-titulo');

    await g.page.waitForFunction(() => !window.__VOID_DEBUG__.audio().rendering, null, { timeout: 90000 });
    await g.start();
    let s = await g.state('início');
    check('Começar leva ao jogo no ponto de partida', s.screen === 'playing' && Math.hypot(s.player.x, s.player.z - 32) < 0.5, `${s.player.x}, ${s.player.z}`);

    const px = await g.page.evaluate(() => {
      window.advanceTime(16);
      const c = Object.assign(document.createElement('canvas'), { width: 64, height: 36 }).getContext('2d');
      c.drawImage(document.getElementById('game-canvas'), 0, 0, 64, 36);
      const d = c.getImageData(0, 0, 64, 36).data;
      const l = [];
      for (let i = 0; i < d.length; i += 4) l.push(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]);
      const mean = l.reduce((a, b) => a + b, 0) / l.length;
      return { mean, variance: l.reduce((a, b) => a + (b - mean) ** 2, 0) / l.length };
    });
    check('Imagem legível: nem preta nem lavada', px.mean > 12 && px.mean < 120 && px.variance > 60, `média ${px.mean.toFixed(1)}, variância ${px.variance.toFixed(0)}`);
    await g.shot('02-partida');

    s = await g.hold('KeyW', (q) => q.player.z <= 11.5);
    check('Andar da partida até dentro do casebre, pela porta', Math.abs(s.player.x) < 3.4 && s.player.z > 7.1 && s.player.z < 12.5, `${s.player.x}, ${s.player.z}`);
    await g.state('casebre');
    await g.shot('03-casebre');

    const { interactables } = await g.debug('getWorldInfo');
    const by = Object.fromEntries(interactables.map((i) => [i.id, i]));
    await g.debug('teleportPlayer', 2.6, 24.4, -0.66, 0);
    await g.advance(50);
    await g.press('KeyE');
    check('Ler o cartaz de desaparecido', (await g.state()).progression.hasActiveLore && (await g.page.isVisible('.page--poster')));
    await g.press('Escape');

    check('Itens do casebre existem', ['flashlight', 'machete', 'note_cabin', 'whetstone_cabin', 'battery_cabin'].every((k) => by[k]));

    let r = await pickUp(g, by.flashlight);
    check('Pegar a lanterna', r.s.inventory.hasFlashlight && r.s.inventory.flashlightOn, r.prompt);
    r = await pickUp(g, by.machete);
    check('Pegar o facão com 5 de durabilidade', r.s.inventory.hasWeapon && r.s.inventory.weaponDurability === 5, r.prompt);
    r = await pickUp(g, by.note_cabin);
    check('Abrir a nota', r.s.progression.hasActiveLore && (await g.page.isVisible('#close-lore-btn')), r.prompt);
    await g.press('Escape');
    s = await g.state();
    check('Esc fecha a nota sem pausar', !s.progression.hasActiveLore && s.screen === 'playing');
    await g.press('KeyE');
    await g.page.click('#close-lore-btn');
    await g.advance(50);
    s = await g.state();
    check('Reabrir a nota e fechar pelo botão', !s.progression.hasActiveLore && s.stats.notesRead === 2);

    await g.press('KeyF');
    const off = (await g.state()).inventory.flashlightOn;
    await g.press('KeyF');
    const on = (await g.state()).inventory.flashlightOn;
    check('F apaga e acende a lanterna', off === false && on === true);
    await g.debug('teleportPlayer', 6, 22, 0.5, 0);
    await g.advance(500);
    await g.state('lanterna e facão');
    await g.shot('04-lanterna-e-facao');

    await checkSound(g, 'Som: passos na terra e na madeira, vento, lareira, papel e interruptor', ['stepDirt', 'stepWood', 'paper', 'switchOff', 'metal'], (a) => a.beds.wind > 0 && a.beds.fire > 0);

    await g.press('Escape');
    check('Esc pausa', (await g.state()).screen === 'paused' && (await g.page.isVisible('#resume-btn')));
    await g.shot('05-pausa');
    await g.page.click('#resume-btn');
    check('Continuar volta ao jogo', (await g.state()).screen === 'playing');
  },

  async combate(g) {
    await g.page.waitForFunction(() => !window.__VOID_DEBUG__.audio().rendering, null, { timeout: 90000 });
    await g.start();
    const stray = await g.page.evaluate(() => {
      let far = 0;
      window.__VOID_DEBUG__.scene.traverse((o) => {
        if (!o.isSkinnedMesh) return;
        const p = o.geometry.attributes.position.array;
        for (let i = 0; i < p.length; i++) far = Math.max(far, Math.abs(p[i]));
      });
      return far;
    });
    check('Nenhum vértice solto nas criaturas', stray > 0 && stray < 12, `maior distância ${stray.toFixed(1)} m`);
    await g.debug('setWeaponDurability', 5);
    await g.debug('collectShard', 'flashlight', false);
    const lineup = ['slender', 'rake', 'siren', 'smile', 'eyeless'];
    for (const type of lineup) {
      // Each one on its own patch of the southern trail, away from the previous
      const n = lineup.indexOf(type);
      await g.debug('teleportPlayer', -26 + n * 13, 34, 0, type === 'siren' ? 0.28 : 0.02);
      await g.debug('placeCreatureNearPlayer', type, type === 'siren' ? 10 : 3.4);
      await g.state(type);
      await g.shot(`06-criatura-${type}`);
    }

    await g.press('KeyQ');
    let s = await g.state('pulso');
    check('Q dispara o Pulso Astral e entra em recarga', s.combat.pulseCooldown > 0, `${s.combat.pulseCooldown}s`);
    await g.shot('07-pulso-astral');

    await g.debug('teleportPlayer', 0, -6, 0, 0);
    await g.advance(700);
    const rake = await g.debug('placeCreatureNearPlayer', 'rake', 2);
    await g.press('KeyJ');
    s = await g.state('golpe');
    const hit = s.monsters.find((m) => m.id === rake.id);
    check('Golpe repele a criatura e gasta 1 de durabilidade', s.stats.monstersRepelled >= 1 && ['STAGGERED', 'FLEEING'].includes(hit.state) && s.inventory.weaponDurability === 4, `${hit.state}, ${s.inventory.weaponDurability}/5`);

    await g.debug('setWeaponDurability', 1);
    await g.advance(800);
    await g.debug('placeCreatureNearPlayer', 'smile', 2);
    await g.press('KeyJ');
    check('O facão quebra no último golpe', (await g.state()).inventory.weaponDurability === 0);

    const { interactables } = await g.debug('getWorldInfo');
    const stone = interactables.find((i) => i.id === 'whetstone_cabin');
    await g.debug('teleportPlayer', stone.x - 1, stone.z, -Math.PI / 2, -0.35);
    await g.advance(50);
    await g.press('KeyE');
    check('A pedra de amolar restaura o facão', (await g.state()).inventory.weaponDurability === 5);

    await g.debug('forceDamage', 999);
    s = await g.state('derrota');
    check('Vida zerada leva à tela de derrota', s.screen === 'gameover' && (await g.page.isVisible('#play-again-btn')));
    await checkSound(g, 'Som: golpe, quebra, afiar, pulso e voz das criaturas', ['swing', 'hit', 'broken', 'sharpen', 'pulse', ['growl', 'scream', 'rasp', 'laugh', 'knife', 'presence', 'siren', 'sirenSpeak']], (a) => a.beds.night === undefined || a.beds.night < 0.02);
    await g.shot('08-derrota');
    await g.page.click('#play-again-btn');
    await g.advance(100);
    s = await g.state('recomeço');
    check('Jogar novamente zera a partida', s.screen === 'playing' && s.player.health === 100 && !s.inventory.hasWeapon && s.stats.monstersRepelled === 0 && Math.abs(s.player.z - 32) < 1);
  },

  async portal(g) {
    // Presets first: they rebuild shadows, counts and render targets in place
    for (const q of ['low', 'medium', 'high']) {
      await g.page.selectOption('#quality-select', q);
      await g.advance(16);
      check(`Qualidade ${q}`, (await g.debug('getState')).quality === q && (await g.state(`qualidade ${q}`)).drawCalls > 0);
      if (q === 'low') await g.shot('09-qualidade-baixa');
    }
    await g.start();
    const phases = [0, 0, 1, 1, 1, 2, 2, 2, 3, 4];
    const trace = [];
    for (let i = 0; i < 10; i++) {
      await g.debug('collectShard', `shard_${i}`, false);
      const { progression: p } = await g.state();
      trace.push(p.shardsCollected === i + 1 && p.voidPhaseIndex === phases[i]);
      if (i === 5) {
        await g.advance(2500);
        await g.state('fase 2');
        await g.shot('10-entre-ceu-e-inferno');
      }
    }
    check('Dez fragmentos percorrem as cinco fases', trace.every(Boolean), trace.map(Number).join(''));
    check('O décimo fragmento abre o portal', (await g.state()).progression.portalOpen);

    await g.debug('setWeaponDurability', 3);
    await g.debug('collectShard', 'flashlight', false);
    await g.debug('teleportPlayer', 0, -10, 0, 0.08);
    await g.advance(2500);
    await g.state('portal aberto');
    await g.shot('11-portal');

    await g.page.setViewportSize({ width: 390, height: 844 });
    await g.advance(16);
    const size = await g.page.evaluate(() => {
      const r = document.getElementById('game-canvas').getBoundingClientRect();
      return [r.width, r.height];
    });
    check('Redimensionar acompanha a janela', size[0] === 390 && size[1] === 844, size.join('x'));
    await g.page.setViewportSize({ width: 640, height: 360 });

    const s = await g.hold('KeyW', (q) => q.screen === 'victory');
    check('Atravessar o portal vence o jogo', s.screen === 'victory' && (await g.page.isVisible('#play-again-btn')));
    await g.shot('12-vitoria');
  },
};

async function main() {
  const only = process.argv.slice(2).filter((a) => SCENARIOS[a]);
  const names = only.length ? only : Object.keys(SCENARIOS);
  fs.mkdirSync(OUT, { recursive: true });
  const stray = strayAssets(ROOT);
  check('Fotos, modelos e gravações só em src/assets, com créditos', stray.length === 0 && fs.existsSync(path.join(ROOT, 'src/assets/CREDITS.md')), stray.join(', '));

  const { chromium } = loadPlaywright();
  const server = await createServer({ root: ROOT, logLevel: 'error', server: { host: '127.0.0.1', port: 4173, strictPort: false, hmr: false, watch: null } });
  await server.listen();
  const url = `http://127.0.0.1:${server.httpServer.address().port}/`;
  try {
    await Promise.all(
      names.map(async (name) => {
        // One browser each: pages of the same browser would share a single GPU process
        const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
        try {
          const g = await openGame(browser, url, name);
          await SCENARIOS[name](g);
          await g.finish();
        } catch (err) {
          check(`${name}: cenário interrompido`, false, String(err?.message || err).split('\n')[0]);
        } finally {
          await browser.close();
        }
      })
    );
  } finally {
    await server.close();
  }
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} verificações passaram. Capturas em ${path.relative(process.cwd(), OUT)}/`);
  process.exit(failed.length ? 1 : 0);
}

main();
