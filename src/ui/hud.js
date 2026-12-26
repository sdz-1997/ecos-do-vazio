import '@fontsource/im-fell-english/latin-400.css';
import '@fontsource/im-fell-english-sc/latin-400.css';
import '@fontsource/reenie-beanie/latin-400.css';
import { CONFIG, ITEMS } from '../core/config.js';
import { ending, FORGOTTEN_SHORT, INTRO } from '../world/story.js';
import { missingPoster, notebookPage } from './paper.js';

const MAX_TOASTS = 1;
// Diagnóstico de desempenho: abra o jogo com ?fps na URL
const SHOW_FPS = new URLSearchParams(window.location.search).has('fps');
const TOAST_DEFAULT_DURATION = 4.6;
const TOAST_EXIT_DURATION = 0.7;
const COMPASS_HALF_SPAN_PX = 110;
// Positive bearing maps right (+X); verify against player controller if sign differs.
const BEARING_RIGHT_SIGN = 1;

const DEFAULT_DEATH = 'Você não viu o que era.';

function normalizeAngle(rad) {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function clamp01(value) {
  if (!Number.isFinite(value)) return 0;
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function formatDuration(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function extractPromptText(prompt) {
  if (!prompt) return '';
  if (typeof prompt === 'string') return prompt.trim();
  if (typeof prompt === 'object' && typeof prompt.label === 'string') {
    return prompt.label.trim();
  }
  return '';
}

function normalizeTone(tone) {
  if (!tone) return 'neutral';
  const t = String(tone).toLowerCase();
  if (t === 'amber' || t === 'shard' || t === 'portal' || t === 'gold') return 'amber';
  if (t === 'danger' || t === 'crimson' || t === 'error' || t === 'warning') return 'danger';
  if (t === 'lore' || t === 'info') return 'info';
  return 'neutral';
}

const CONTROLS =
  'WASD anda, mouse olha, F lanterna, C agacha, Shift corre, E pega e lê, clique usa o facão, 1 a 5 usa o que tem no bolso, Q solta o pulso, Tab mostra o bolso, Esc para.';

/**
 * Menus, notes and the in-game markings. The rule for play: two small lines in the
 * corner, a battery, a ring at the bottom, and nothing else unless something changed.
 *
 * @param {HTMLElement} rootEl
 * @param {{ on?: Function, off?: Function, emit?: Function }} eventBus
 * @param {{
 *   onStart?: Function,
 *   onResume?: Function,
 *   onRestart?: Function,
 *   onQualityChange?: Function,
 *   onMuteToggle?: Function,
 *   onVolumeChange?: (value: number) => void,
 *   onCloseLore?: Function,
 * }} actions
 */
export function createUI(rootEl, eventBus, actions = {}) {
  if (!rootEl) {
    throw new Error('createUI requires a valid rootEl container.');
  }

  rootEl.innerHTML = '';

  rootEl.innerHTML = `
    <div class="fx-damage" aria-hidden="true"></div>

    <div class="hud-layer is-hidden">
      <div class="hud-task"><b data-role="task"></b><span data-role="count"></span></div>
      <div class="hud-battery" data-role="battery" aria-hidden="true"><i data-role="charge"></i></div>
      <div class="hud-bearing" data-role="bearing" aria-hidden="true">
        <svg viewBox="0 0 24 30"><path d="M2 2.5 L6.5 1 L12.4 15.5 L18.8 0.6 L22 3.2 L13.6 22.8 L12.1 29 L10.4 22.4 Z"/></svg>
      </div>
      <div class="hud-fps${SHOW_FPS ? '' : ' is-hidden'}" data-role="fps-badge"></div>
      <div class="hud-dot" data-role="reticle" aria-hidden="true"></div>
      <svg class="hud-pulse" data-role="pulse-box" viewBox="0 0 60 60" aria-hidden="true">
        <path data-role="pulse-fill" pathLength="1" d="M30 5.5 C43 4.6 55.2 16 54.6 30.4 C54.4 44 43.6 55 29.4 54.6 C15.6 54.4 5 43.4 5.4 29.6 C5.6 16.4 16.4 5.8 31.6 5.2"/>
      </svg>
      <div class="hud-act" data-role="prompt">
        <span data-role="prompt-text"></span>
        <div class="hud-ring"><b data-role="prompt-verb"></b><i>E</i></div>
      </div>
      <ul class="hud-pocket" data-role="pocket">
        ${Object.entries(ITEMS).map(([k, i]) => `<li data-item="${k}" class="is-hidden"><i>${i.key}</i><span>${i.name}</span><b></b></li>`).join('')}
      </ul>
      <div class="hud-body" data-role="vitals">
        ${[['health', 'vida'], ['stamina', 'fôlego'], ['sanity', 'lucidez'], ['blade', 'facão']]
          .map(([key, word]) => `<div class="stroke stroke--${key}" data-role="${key}"><span>${word}</span><i><u></u></i></div>`)
          .join('')}
      </div>
    </div>

    <div class="toast-container" data-role="toasts" aria-live="polite"></div>

    <section class="screen title-overlay" data-role="title-overlay">
      <h1>Ecos do Vazio</h1>
      <div class="menu">
        <button id="start-game-btn" type="button">Entrar</button>
        <div data-role="title-options">
          <div class="menu__options" data-role="options">
            <label>Qualidade
              <select id="quality-select" aria-label="Qualidade gráfica">
                <option value="high">alta</option>
                <option value="medium">média</option>
                <option value="low">baixa</option>
              </select>
            </label>
            <label class="menu__volume">Volume
              <input id="volume-range" type="range" min="0" max="100" step="5" value="100" />
              <output for="volume-range" data-role="volume-value">100%</output>
            </label>
            <button id="mute-btn" type="button" aria-pressed="false">Som ligado</button>
            <button id="scares-btn" type="button" aria-pressed="true">Sustos fortes</button>
          </div>
        </div>
      </div>
      <p class="aside">${CONTROLS}<br />Melhor de fone, com a luz apagada.</p>
    </section>

    <section class="screen pause-overlay is-hidden" data-role="pause-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <h2 data-role="pause-task">Parado</h2>
      <div class="menu">
        <button id="resume-btn" type="button">Voltar</button>
        <button id="restart-btn" type="button">Começar de novo</button>
        <div data-role="pause-options"></div>
      </div>
      <p class="end-message is-hidden" data-role="forgot"></p>
      <p class="aside">${CONTROLS}</p>
    </section>

    <section id="end-overlay" class="screen is-hidden" role="dialog" aria-modal="true" aria-live="assertive">
      <h2 data-role="end-title"></h2>
      <p class="end-message" data-role="end-message"></p>
      <p class="end-tally" data-role="end-tally"></p>
      <div class="menu">
        <button id="wake-btn" type="button">Acordar no poste</button>
        <button id="play-again-btn" type="button">Começar do zero</button>
      </div>
    </section>

    <section class="intro is-hidden" data-role="intro" aria-live="polite">
      <p data-role="intro-line"></p>
      <button type="button" id="skip-intro-btn">Pular</button>
    </section>

    <section class="screen lore-overlay is-hidden" data-role="lore-overlay" role="dialog" aria-modal="true" aria-label="Bilhete">
      <article class="page">
        <canvas data-role="page" aria-hidden="true"></canvas>
        <h3 data-role="lore-title"></h3>
        <p data-role="lore-body"></p>
      </article>
      <p class="lore-aside" data-role="lore-aside"></p>
      <button id="close-lore-btn" type="button">Guardar</button>
    </section>
  `;

  const q = (selector) => rootEl.querySelector(selector);

  const role = (name) => q(`[data-role="${name}"]`);
  const refs = {
    fxDamage: q('.fx-damage'),
    muteBtn: q('#mute-btn'),
    volume: q('#volume-range'),
    volumeValue: role('volume-value'),
    hudLayer: q('.hud-layer'),
    task: role('task'),
    count: role('count'),
    battery: role('battery'),
    charge: role('charge'),
    bearing: role('bearing'),
    fpsBadge: role('fps-badge'),
    pulseBox: role('pulse-box'),
    pulseFill: role('pulse-fill'),
    reticle: role('reticle'),
    prompt: role('prompt'),
    promptText: role('prompt-text'),
    promptVerb: role('prompt-verb'),
    toasts: role('toasts'),
    titleOverlay: role('title-overlay'),
    titleOptions: role('title-options'),
    pauseOverlay: role('pause-overlay'),
    pauseTask: role('pause-task'),
    pauseOptions: role('pause-options'),
    options: role('options'),
    qualitySelect: q('#quality-select'),
    startBtn: q('#start-game-btn'),
    resumeBtn: q('#resume-btn'),
    restartBtn: q('#restart-btn'),
    endOverlay: q('#end-overlay'),
    endTitle: role('end-title'),
    endMessage: role('end-message'),
    endTally: role('end-tally'),
    playAgainBtn: q('#play-again-btn'),
    wakeBtn: q('#wake-btn'),
    scaresBtn: q('#scares-btn'),
    forgot: role('forgot'),
    intro: role('intro'),
    introLine: role('intro-line'),
    skipBtn: q('#skip-intro-btn'),
    pocket: Object.fromEntries(Object.keys(ITEMS).map((k) => [k, q(`[data-item="${k}"]`)])),
    pocketList: role('pocket'),
    loreOverlay: role('lore-overlay'),
    page: role('page'),
    loreTitle: role('lore-title'),
    loreBody: role('lore-body'),
    loreAside: role('lore-aside'),
    closeLoreBtn: q('#close-lore-btn'),
  };

  /** Each stroke shows itself for a moment when its value moves, and stays while it is low. */
  const strokes = Object.fromEntries(
    ['health', 'stamina', 'sanity', 'blade'].map((key) => {
      const el = role(key);
      return [key, { el, fill: el.querySelector('u'), value: -1, shown: null, hold: 0, low: null }];
    })
  );
  function setStroke(s, value, dt, { low = 0.3, hold = 1.8, always = false, step = 0.004 } = {}) {
    if (Math.abs(value - s.value) >= step) {
      if (s.value >= 0) s.hold = hold;
      s.value = value;
      s.fill.style.transform = `scaleX(${value.toFixed(3)})`;
    }
    s.hold = Math.max(0, s.hold - dt);
    const shown = always || s.hold > 0 || value < low;
    if (shown !== s.shown) s.el.classList.toggle('is-shown', (s.shown = shown));
    if (value < low !== s.low) s.el.classList.toggle('is-low', (s.low = value < low));
  }

  // Cached render snapshots to avoid redundant DOM mutations
  const cache = {
    screen: '', muted: null, quality: '', shards: -1, fps: -1, pulseReady: null, blade: -1,
    promptText: '', loreKey: '', endSignature: '', behind: null, portal: null, task: '', charge: -1, lamp: null,
  };

  // Toast lifecycle stack driven smoothly by update(dt, state)
  const activeToasts = [];
  let hitReticleTimer = 0;
  let pocketHold = 0;
  let pocketShown = false;
  let tabDown = false;

  // --- First words ---
  let introAt = -1;
  let introLeft = 0;
  let introDone = null;
  function introNext() {
    introAt++;
    if (introAt >= INTRO.length) {
      introAt = -1;
      refs.intro.classList.add('is-hidden');
      const done = introDone;
      introDone = null;
      done?.();
      return;
    }
    refs.introLine.textContent = INTRO[introAt];
    refs.introLine.classList.remove('is-in');
    void refs.introLine.offsetWidth; // restart the fade
    refs.introLine.classList.add('is-in');
    introLeft = 1.9 + INTRO[introAt].length * 0.052;
  }
  function playIntro(done) {
    introDone = done;
    introAt = -1;
    refs.intro.classList.remove('is-hidden');
    introNext();
  }
  function endIntro() {
    if (!introDone) return;
    introAt = INTRO.length;
    introNext();
  }
  const onIntroKey = (e) => {
    if (e.code === 'Tab') {
      if (cache.screen === 'playing') e.preventDefault();
      tabDown = e.type === 'keydown';
    }
    if (e.type !== 'keydown' || e.repeat || !introDone) return;
    if (e.code === 'Escape') endIntro();
    else if (e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyE') introNext();
    else return;
    e.preventDefault();
    e.stopPropagation();
  };
  window.addEventListener('keydown', onIntroKey, true);
  window.addEventListener('keyup', onIntroKey, true);
  let fpsRefreshTimer = 0;

  function showToast(text, tone = 'neutral') {
    const content = typeof text === 'string' ? text.trim() : '';
    if (!content) return;

    while (activeToasts.length >= MAX_TOASTS) {
      const oldest = activeToasts.shift();
      oldest.el.remove();
    }

    const el = document.createElement('div');
    el.className = `toast toast--${normalizeTone(tone)}`;
    el.textContent = content;
    refs.toasts.appendChild(el);

    activeToasts.push({
      el,
      remaining: TOAST_DEFAULT_DURATION,
      leaving: false,
    });
  }

  function clearToasts() {
    while (activeToasts.length > 0) {
      const item = activeToasts.pop();
      item.el.remove();
    }
  }

  function updateToasts(dt) {
    if (activeToasts.length === 0) return;
    const step = Math.min(Math.max(dt || 0, 0), 0.25);
    for (let i = activeToasts.length - 1; i >= 0; i -= 1) {
      const toast = activeToasts[i];
      toast.remaining -= step;
      if (!toast.leaving && toast.remaining <= TOAST_EXIT_DURATION) {
        toast.leaving = true;
        toast.el.classList.add('is-leaving');
      }
      if (toast.remaining <= 0) {
        toast.el.remove();
        activeToasts.splice(i, 1);
      }
    }
  }

  function syncScreenVisibility(screen, state) {
    if (cache.screen !== screen) {
      cache.screen = screen;
      refs.titleOverlay.classList.toggle('is-hidden', screen !== 'title');
      refs.toasts.classList.toggle('is-hidden', screen !== 'playing');
      // A slider that keeps the focus would swallow the walking keys
      if (screen === 'playing' && rootEl.contains(document.activeElement)) document.activeElement.blur();
      refs.hudLayer.classList.toggle('is-hidden', screen !== 'playing');
      refs.pauseOverlay.classList.toggle('is-hidden', screen !== 'paused');
      refs.endOverlay.classList.toggle(
        'is-hidden',
        screen !== 'gameover' && screen !== 'victory'
      );

      // One set of options, moved to whichever menu is open
      if (screen === 'title') refs.titleOptions.appendChild(refs.options);
      else if (screen === 'paused') {
        refs.pauseOptions.appendChild(refs.options);
        const n = CONFIG.MEMORY - (state.progression?.memory ?? CONFIG.MEMORY);
        refs.forgot.classList.toggle('is-hidden', n < 1);
        refs.forgot.textContent = `Você já esqueceu ${FORGOTTEN_SHORT.slice(0, n).join(', ')}.`;
      }

      if (screen === 'title') {
        clearToasts();
        cache.endSignature = '';
      }
    }

    if (screen === 'gameover' || screen === 'victory') {
      const prog = state.progression || {};
      const sig = `${screen}|${state.deathReason || ''}|${prog.deaths}|${prog.memory}|${prog.remembered.length}|${Math.floor(state.elapsed || 0)}`;
      if (cache.endSignature !== sig) {
        cache.endSignature = sig;
        const won = screen === 'victory';
        const found = prog.shardsCollected ?? 0;
        refs.endOverlay.classList.toggle('is-gameover', !won);
        const end = won ? ending(prog) : null;
        const lost = !won && prog.memory < 1;
        refs.endTitle.textContent = won ? end.title : lost ? 'Você ficou' : 'Você morreu';
        refs.endMessage.textContent = won ? end.text : lost ? `${state.deathReason || DEFAULT_DEATH}\nVocê acorda no poste e não lembra o que veio fazer. Então senta e espera alguém passar.` : state.deathReason || DEFAULT_DEATH;
        refs.endTally.textContent = won
          ? `Levou ${formatDuration(state.elapsed)}. ${prog.deaths ? `Morreu ${prog.deaths} ${prog.deaths > 1 ? 'vezes' : 'vez'}.` : 'Sem morrer nenhuma vez.'}`
          : `Durou ${formatDuration(state.elapsed)}. Achou ${found} de ${CONFIG.TOTAL_SHARDS}.${lost ? '' : ` Vai acordar sem lembrar ${FORGOTTEN_SHORT[CONFIG.MEMORY - prog.memory - 1]}.`}`;
        refs.wakeBtn.classList.toggle('is-hidden', won || lost);
        refs.playAgainBtn.textContent = won ? 'Jogar outra vez' : 'Começar do zero';
      }
    }
  }

  function update(dt, state) {
    if (!state) return;

    const safeDt = Math.min(Math.max(dt || 0, 0), 0.25);
    const screen = state.screen || 'title';
    const player = state.player || {};
    const inventory = state.inventory || {};
    const combat = state.combat || {};
    const progression = state.progression || {};

    syncScreenVisibility(screen, state);

    // Sync quality select
    if (state.quality && cache.quality !== state.quality) {
      cache.quality = state.quality;
      refs.qualitySelect.value = state.quality;
    }

    if (cache.volume !== state.volume) {
      cache.volume = state.volume;
      const percent = Math.round(state.volume * 100);
      refs.volume.value = String(percent);
      refs.volume.style.setProperty('--fill', `${percent}%`);
      refs.volumeValue.textContent = `${percent}%`;
    }

    // Sync mute button
    const muted = Boolean(state.muted);
    if (cache.muted !== muted) {
      cache.muted = muted;
      refs.muteBtn.setAttribute('aria-pressed', String(muted));
      refs.muteBtn.textContent = muted ? 'Som desligado' : 'Som ligado';
    }

    const caught = (state.mood?.caught || 0) > 0;
    if (caught !== cache.caught) rootEl.classList.toggle('is-caught', (cache.caught = caught));
    if (cache.scares !== state.scares) {
      cache.scares = state.scares;
      refs.scaresBtn.setAttribute('aria-pressed', String(state.scares));
      refs.scaresBtn.textContent = state.scares ? 'Sustos fortes' : 'Sustos leves';
    }
    if (introDone && (introLeft -= safeDt) <= 0) introNext();

    // Lore modal visibility
    const lore = progression.activeLore;
    const loreKey = lore ? `${lore.title || ''}|${lore.body || ''}` : '';
    if (cache.loreKey !== loreKey) {
      cache.loreKey = loreKey;
      const open = Boolean(lore);
      refs.loreOverlay.classList.toggle('is-hidden', !open);
      if (open) {
        refs.loreTitle.textContent = lore.title || '';
        refs.loreBody.textContent = lore.body || '';
        const sheet = refs.page.parentElement;
        const poster = lore.poster;
        sheet.classList.toggle('page--poster', Boolean(poster));
        refs.loreAside.textContent = lore.aside || '';
        if (poster) {
          const art = missingPoster(760, poster);
          refs.page.width = art.width;
          refs.page.height = art.height;
          refs.page.getContext('2d').drawImage(art, 0, 0);
        } else notebookPage(refs.page, sheet.offsetWidth || 480, sheet.offsetHeight || 320, (lore.body || '').length);
      }
    }

    // Screen-space Horror FX layers
    const isPlaying = screen === 'playing';
    const sanityNorm = clamp01((player.sanity ?? 100) / (player.maxSanity || 100));
    const healthNorm = clamp01((player.health ?? 100) / (player.maxHealth || 100));

    const damageOpacity = isPlaying
      ? clamp01((player.damageFlash ?? 0) * 0.6 + (healthNorm < 0.35 ? (0.35 - healthNorm) * 0.95 : 0))
      : 0;
    refs.fxDamage.style.opacity = damageOpacity.toFixed(3);

    if (hitReticleTimer > 0) {
      hitReticleTimer = Math.max(0, hitReticleTimer - safeDt);
      if (hitReticleTimer === 0) {
        refs.reticle.classList.remove('is-hit');
      }
    }

    updateToasts(safeDt);

    if (!isPlaying) return;

    const shards = Math.max(0, Math.min(CONFIG.TOTAL_SHARDS, progression.shardsCollected ?? 0));
    if (cache.shards !== shards) {
      cache.shards = shards;
      refs.count.textContent = shards ? `${shards} de ${CONFIG.TOTAL_SHARDS}` : '';
    }

    const task = progression.slip ? progression.slip : progression.portalOpen ? 'Corra pro arco' : inventory.hasFlashlight || shards ? 'Ache os dez pedaços do arco' : 'Entre no casebre';
    if (cache.task !== task) {
      cache.task = task;
      refs.task.textContent = task;
      if (!progression.slip) refs.pauseTask.textContent = task;
    }

    // The pocket shows itself when something goes in or out, and while Tab is held
    const items = inventory.items || {};
    let any = false;
    for (const k in ITEMS) {
      const n = items[k] || 0;
      const wound = k !== 'music' ? '' : inventory.musicLeft > 0 ? 'tocando' : inventory.musicCooldown > 0 ? `${Math.ceil(inventory.musicCooldown)}s` : '';
      const text = wound || (n > 1 ? String(n) : '');
      if (n) any = true;
      if (cache[k] === `${n}|${text}`) continue;
      const count = (cache[k] || '0|').split('|')[0] !== String(n);
      cache[k] = `${n}|${text}`;
      refs.pocket[k].classList.toggle('is-hidden', !n);
      refs.pocket[k].lastElementChild.textContent = text;
      if (count) pocketHold = 5;
    }
    pocketHold = Math.max(0, pocketHold - safeDt);
    const open = any && (pocketHold > 0 || tabDown || inventory.musicLeft > 0);
    if (open !== pocketShown) refs.pocketList.classList.toggle('is-shown', (pocketShown = open));

    // A single notch slides along the top edge towards the nearest piece (or the arch)
    const bearing = normalizeAngle((combat.nearestShardBearing ?? 0) * BEARING_RIGHT_SIGN);
    const ratio = Math.max(-1, Math.min(1, bearing / (Math.PI * 0.5)));
    refs.bearing.style.transform = `translate3d(${(ratio * COMPASS_HALF_SPAN_PX).toFixed(1)}px, 0, 0) rotate(${(-ratio * 38).toFixed(1)}deg)`;
    const behind = Math.abs(bearing) > Math.PI * 0.5;
    if (cache.behind !== behind) refs.bearing.classList.toggle('is-behind', (cache.behind = behind));
    const portalOpen = Boolean(progression.portalOpen);
    if (cache.portal !== portalOpen) refs.bearing.classList.toggle('is-portal', (cache.portal = portalOpen));

    // FPS badge (throttled ~4Hz so numbers stay legible)
    fpsRefreshTimer -= safeDt;
    if (fpsRefreshTimer <= 0) {
      fpsRefreshTimer = 0.25;
      const roundedFps = Math.max(0, Math.round(state.fps ?? 0));
      if (cache.fps !== roundedFps) {
        cache.fps = roundedFps;
        refs.fpsBadge.textContent = `${roundedFps} fps`;
      }
    }

    const pulseCd = Math.max(0, combat.pulseCooldown ?? 0);
    const pulseReady = pulseCd <= 0.02;
    if (!pulseReady) refs.pulseFill.style.strokeDashoffset = clamp01(pulseCd / CONFIG.PULSE_COOLDOWN).toFixed(3);
    if (cache.pulseReady !== pulseReady) refs.pulseBox.classList.toggle('is-cooling', !(cache.pulseReady = pulseReady));

    setStroke(strokes.health, healthNorm, safeDt, { low: 0.5, hold: 4 });
    setStroke(strokes.stamina, clamp01((player.stamina ?? 100) / (player.maxStamina || 100)), safeDt, { low: 0.35, hold: 0.7 });
    setStroke(strokes.sanity, sanityNorm, safeDt, { low: 0.45, hold: 2.5, step: 0.02 });
    const lamp = Boolean(inventory.hasFlashlight);
    if (cache.lamp !== lamp) refs.battery.classList.toggle('is-hidden', !(cache.lamp = lamp));
    const charge = Math.ceil(clamp01((inventory.battery ?? 0) / CONFIG.FLASHLIGHT_MAX_BATTERY) * 20) / 20;
    if (cache.charge !== charge) {
      cache.charge = charge;
      refs.charge.style.transform = `scaleX(${charge})`;
      refs.battery.classList.toggle('is-low', charge < 0.25);
    }
    const blade = inventory.hasWeapon ? clamp01((inventory.weaponDurability ?? 0) / CONFIG.WEAPON_MAX_DURABILITY) : 1;
    setStroke(strokes.blade, blade, safeDt, { low: 0.21, hold: 3 });

    // Center contextual prompt
    const promptStr = lore ? '' : extractPromptText(progression.activePrompt);
    if (cache.promptText !== promptStr) {
      cache.promptText = promptStr;
      refs.prompt.classList.toggle('is-ready', promptStr !== '');
      refs.reticle.classList.toggle('is-interactive', promptStr !== '');
      if (promptStr) {
        refs.promptText.textContent = promptStr;
        refs.promptVerb.textContent = promptStr.split(' ')[0];
      }
    }
  }

  // Event wiring
  const onStartClick = () => actions.onStart?.();
  const onResumeClick = () => actions.onResume?.();
  const onRestartClick = () => actions.onRestart?.();
  const onPlayAgainClick = () => actions.onRestart?.();
  const onVolumeInput = () => actions.onVolumeChange?.(Number(refs.volume.value) / 100);
  const onMuteClick = () => actions.onMuteToggle?.();
  const onCloseLoreClick = () => actions.onCloseLore?.();
  const onQualityChange = (event) => actions.onQualityChange?.(event.target.value);

  refs.startBtn.addEventListener('click', onStartClick);
  refs.resumeBtn.addEventListener('click', onResumeClick);
  refs.restartBtn.addEventListener('click', onRestartClick);
  refs.playAgainBtn.addEventListener('click', onPlayAgainClick);
  refs.wakeBtn.addEventListener('click', () => actions.onWake?.());
  refs.scaresBtn.addEventListener('click', () => actions.onScaresToggle?.());
  refs.skipBtn.addEventListener('click', endIntro);
  refs.introLine.addEventListener('click', introNext);
  refs.muteBtn.addEventListener('click', onMuteClick);
  refs.volume.addEventListener('input', onVolumeInput);
  refs.closeLoreBtn.addEventListener('click', onCloseLoreClick);
  refs.qualitySelect.addEventListener('change', onQualityChange);

  // Subtle non-toast visual reactions to gameplay events
  const unsubscribers = [];
  if (eventBus && typeof eventBus.on === 'function') {
    const bind = (ev, handler) => {
      const off = eventBus.on(ev, handler);
      if (typeof off === 'function') {
        unsubscribers.push(off);
      } else if (typeof eventBus.off === 'function') {
        unsubscribers.push(() => eventBus.off(ev, handler));
      }
    };

    bind('weapon:hit', () => {
      hitReticleTimer = 0.18;
      refs.reticle.classList.add('is-hit');
    });
  }

  function dispose() {
    window.removeEventListener('keydown', onIntroKey, true);
    window.removeEventListener('keyup', onIntroKey, true);
    refs.startBtn.removeEventListener('click', onStartClick);
    refs.resumeBtn.removeEventListener('click', onResumeClick);
    refs.restartBtn.removeEventListener('click', onRestartClick);
    refs.playAgainBtn.removeEventListener('click', onPlayAgainClick);
    refs.muteBtn.removeEventListener('click', onMuteClick);
    refs.volume.removeEventListener('input', onVolumeInput);
    refs.closeLoreBtn.removeEventListener('click', onCloseLoreClick);
    refs.qualitySelect.removeEventListener('change', onQualityChange);

    for (const off of unsubscribers) {
      off();
    }
    unsubscribers.length = 0;
    clearToasts();
    rootEl.innerHTML = '';
  }

  return {
    update,
    showToast,
    playIntro,
    endIntro,
    dispose,
  };
}
