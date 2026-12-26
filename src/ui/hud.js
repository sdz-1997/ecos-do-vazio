import { CONFIG } from '../core/config.js';

const MAX_TOASTS = 3;
// Diagnóstico de desempenho: abra o jogo com ?fps na URL
const SHOW_FPS = new URLSearchParams(window.location.search).has('fps');
const TOAST_DEFAULT_DURATION = 3.6;
const TOAST_EXIT_DURATION = 0.36;
const COMPASS_HALF_SPAN_PX = 108;
// Positive bearing maps right (+X); verify against player controller if sign differs.
const BEARING_RIGHT_SIGN = 1;

const SPEAKER_ON_SVG = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z"></path>
    <path d="M16.5 8.5a5 5 0 0 1 0 7"></path>
    <path d="M19 6a8.5 8.5 0 0 1 0 12"></path>
  </svg>
`;

const SPEAKER_OFF_SVG = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z"></path>
    <line x1="17" y1="9" x2="21.5" y2="15"></line>
    <line x1="21.5" y1="9" x2="17" y2="15"></line>
  </svg>
`;

const EYE_HIDDEN_SVG = `
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 12c2.8 3.2 5.8 4.8 9 4.8s6.2-1.6 9-4.8"></path>
    <line x1="12" y1="16.8" x2="12" y2="19"></line>
    <line x1="7.2" y1="15.7" x2="6" y2="17.6"></line>
    <line x1="16.8" y1="15.7" x2="18" y2="17.6"></line>
  </svg>
`;

const EYE_HALF_SVG = `
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.5 12.2C5.2 9.4 8.4 8 12 8s6.8 1.4 9.5 4.2c-2.7 2.8-5.9 4.2-9.5 4.2s-6.8-1.4-9.5-4.2z"></path>
    <circle cx="12" cy="12.2" r="2"></circle>
    <line x1="3" y1="10.2" x2="21" y2="10.2"></line>
  </svg>
`;

const EYE_OPEN_SVG = `
  <svg class="hud-stealth__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2 12c2.9-4 6.2-6 10-6s7.1 2 10 6c-2.9 4-6.2 6-10 6s-7.1-2-10-6z"></path>
    <circle cx="12" cy="12" r="2.7"></circle>
  </svg>
`;

const VICTORY_EPILOGUE =
  'Ao atravessar o arco, a lua fendeu-se em silêncio e o vento extinguiu-se. Aquela floresta jamais pertenceu à Terra — era apenas a fenda esquecida entre o Céu, a Terra, o Purgatório e o Inferno. Em algum lugar além do nevoeiro, os ecos ainda pronunciam o seu nome.';

const DEFAULT_DEATH_REASON =
  'As sombras reclamaram sua consciência antes que a fenda pudesse se abrir.';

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

function buildControlsMarkup(isCompact = false) {
  const items = [
    ['WASD', 'Mover'],
    ['Mouse', 'Olhar'],
    ['Shift', 'Correr'],
    ['C / Ctrl', 'Agachar'],
    ['E', 'Interagir'],
    ['F', 'Lanterna'],
    ['Q', 'Pulso'],
    ['Clique', 'Golpear'],
  ];
  return items
    .map(
      ([key, label]) =>
        `<span class="control-hint${isCompact ? ' control-hint--compact' : ''}"><span class="kbd">${key}</span><span>${label}</span></span>`
    )
    .join('');
}

/**
 * Create and mount the dark-horror editorial UI layer.
 *
 * @param {HTMLElement} rootEl
 * @param {{ on?: Function, off?: Function, emit?: Function }} eventBus
 * @param {{
 *   onStart?: Function,
 *   onResume?: Function,
 *   onRestart?: Function,
 *   onQualityChange?: Function,
 *   onMuteToggle?: Function,
 *   onCloseLore?: Function,
 * }} actions
 */
export function createUI(rootEl, eventBus, actions = {}) {
  if (!rootEl) {
    throw new Error('createUI requires a valid rootEl container.');
  }

  rootEl.innerHTML = '';

  const shardSegsMarkup = Array.from({ length: CONFIG.TOTAL_SHARDS }, () => '<span class="hud-shards__seg"></span>').join('');
  const bladePipsMarkup = Array.from({ length: CONFIG.WEAPON_MAX_DURABILITY }, () => '<span class="blade-pip is-spent"></span>').join('');

  rootEl.innerHTML = `
    <div class="fx-layer" aria-hidden="true">
      <div class="fx-vignette"></div>
      <div class="fx-void-bleed"></div>
      <div class="fx-static"></div>
      <div class="fx-damage"></div>
      <div class="fx-pulse-flash"></div>
    </div>

    <div class="global-mute-slot">
      <button id="mute-btn" type="button" aria-label="Alternar áudio" aria-pressed="false" title="Alternar áudio">
        ${SPEAKER_ON_SVG}
      </button>
    </div>

    <div class="hud-layer is-hidden" aria-live="polite">
      <div class="hud-shards">
        <span class="hud-shards__eyebrow">Fragmentos</span>
        <div class="hud-shards__row">
          <span class="hud-shards__value" data-role="shards-count">0</span>
          <span class="hud-shards__total">/ ${CONFIG.TOTAL_SHARDS}</span>
        </div>
        <div class="hud-shards__meter" data-role="shards-meter">${shardSegsMarkup}</div>
        <div class="hud-shards__phase" data-role="phase-name">Floresta Enluarada</div>
      </div>

      <div class="hud-compass" aria-hidden="true">
        <div class="hud-compass__track">
          <div class="hud-compass__ticks"></div>
          <div class="hud-compass__center"></div>
          <div class="hud-compass__marker" data-role="compass-marker">
            <span class="hud-compass__tag" data-role="compass-tag">ECO</span>
            <span class="hud-compass__pip"></span>
          </div>
        </div>
        <div class="hud-compass__edge" data-role="compass-edge"></div>
      </div>

      <div class="hud-topright">
        <div class="hud-fps${SHOW_FPS ? '' : ' is-hidden'}" data-role="fps-badge">-- FPS</div>
        <div class="hud-pulse" data-role="pulse-box">
          <div class="hud-pulse__row">
            <span class="kbd">Q</span>
            <span>Pulso</span>
            <span class="hud-pulse__state" data-role="pulse-state">PRONTO</span>
          </div>
          <div class="hud-pulse__bar">
            <div class="hud-pulse__fill" data-role="pulse-fill"></div>
          </div>
        </div>
      </div>

      <div class="hud-reticle" data-role="reticle" aria-hidden="true">
        <span class="hud-reticle__dot"></span>
        <span class="hud-reticle__tick hud-reticle__tick--n"></span>
        <span class="hud-reticle__tick hud-reticle__tick--s"></span>
        <span class="hud-reticle__tick hud-reticle__tick--w"></span>
        <span class="hud-reticle__tick hud-reticle__tick--e"></span>
      </div>

      <div class="hud-prompt is-hidden" data-role="prompt">
        <span class="kbd">E</span>
        <span data-role="prompt-text"></span>
      </div>

      <div class="hud-vitals">
        <div class="hud-stealth" data-role="stealth-box">
          <span data-role="stealth-icon">${EYE_HALF_SVG}</span>
          <span class="hud-stealth__label" data-role="stealth-label">DISCRETO</span>
        </div>

        <div class="vital-row" data-role="health-row">
          <div class="vital-row__meta">
            <span class="vital-row__label">Vida</span>
            <span class="vital-row__value" data-role="health-val">100</span>
          </div>
          <div class="vital-bar">
            <div class="vital-bar__fill vital-bar__fill--health" data-role="health-fill"></div>
          </div>
        </div>

        <div class="vital-row">
          <div class="vital-row__meta">
            <span class="vital-row__label">Fôlego</span>
            <span class="vital-row__value" data-role="stamina-val">100</span>
          </div>
          <div class="vital-bar">
            <div class="vital-bar__fill vital-bar__fill--stamina" data-role="stamina-fill"></div>
          </div>
        </div>

        <div class="vital-row" data-role="sanity-row">
          <div class="vital-row__meta">
            <span class="vital-row__label">Lucidez</span>
            <span class="vital-row__value" data-role="sanity-val">100</span>
          </div>
          <div class="vital-bar">
            <div class="vital-bar__fill vital-bar__fill--sanity" data-role="sanity-fill"></div>
          </div>
        </div>
      </div>

      <div class="hud-gear">
        <div class="gear-block is-missing" data-role="flashlight-block">
          <div class="gear-block__header">
            <span class="gear-block__title">Lanterna</span>
            <span class="gear-block__status" data-role="flashlight-status">AUSENTE</span>
          </div>
          <div class="gear-battery" data-role="battery-track">
            <div class="gear-battery__fill" data-role="battery-fill"></div>
          </div>
        </div>

        <div class="gear-block is-missing" data-role="weapon-block">
          <div class="gear-block__header">
            <span class="gear-block__title" data-role="weapon-name">Facão Enferrujado</span>
            <span class="gear-block__status" data-role="weapon-status">AUSENTE</span>
          </div>
          <div class="blade-pips" data-role="blade-pips">${bladePipsMarkup}</div>
          <div class="gear-block__hint is-hidden" data-role="weapon-hint">Encontre uma pedra de amolar</div>
        </div>
      </div>
    </div>

    <div class="toast-container" data-role="toasts" aria-live="polite"></div>

    <section class="title-overlay" data-role="title-overlay">
      <div class="title-card">
        <h1 class="title-heading"><span class="title-heading__lead">Ecos do</span> <span class="title-heading__main">Vazio</span></h1>
        <p class="title-hook">
          Você acordou numa floresta de onde ninguém sai.
          Encontre o casebre, arme-se e reúna os dez fragmentos antes que eles encontrem você.
        </p>
        <div class="title-actions">
          <button id="start-game-btn" class="btn-editorial btn-editorial--primary" type="button">
            Entrar na floresta
          </button>
          <div data-role="title-quality-slot">
            <label class="quality-control" data-role="quality-control">
              <span class="quality-control__label">Qualidade</span>
              <select id="quality-select" aria-label="Qualidade gráfica">
                <option value="high">Alta</option>
                <option value="medium">Média</option>
                <option value="low">Baixa</option>
              </select>
            </label>
          </div>
        </div>
      </div>
      <div class="title-controls">${buildControlsMarkup(false)}</div>
    </section>

    <section class="pause-overlay is-hidden" data-role="pause-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <div class="pause-panel">
        <h2 class="pause-panel__title">Pausa</h2>
        <div class="pause-panel__buttons">
          <button id="resume-btn" class="btn-editorial btn-editorial--primary" type="button">Continuar</button>
          <button id="restart-btn" class="btn-editorial btn-editorial--secondary" type="button">Recomeçar do início</button>
        </div>
        <div class="pause-panel__quality" data-role="pause-quality-slot"></div>
        <div class="pause-controls">${buildControlsMarkup(true)}</div>
      </div>
    </section>

    <section id="end-overlay" class="is-hidden" role="dialog" aria-modal="true" aria-live="assertive">
      <div class="end-panel">
        <p class="end-panel__kicker" data-role="end-kicker"></p>
        <h2 class="end-panel__title" data-role="end-title"></h2>
        <p class="end-panel__message" data-role="end-message"></p>
        <div class="end-stats">
          <div class="end-stat">
            <span class="end-stat__label">Fragmentos</span>
            <span class="end-stat__value" data-role="stat-shards">0 / ${CONFIG.TOTAL_SHARDS}</span>
          </div>
          <div class="end-stat">
            <span class="end-stat__label">Criaturas afastadas</span>
            <span class="end-stat__value" data-role="stat-repelled">0</span>
          </div>
          <div class="end-stat">
            <span class="end-stat__label">Golpes acertados</span>
            <span class="end-stat__value" data-role="stat-hits">0</span>
          </div>
          <div class="end-stat">
            <span class="end-stat__label">Notas lidas</span>
            <span class="end-stat__value" data-role="stat-notes">0</span>
          </div>
        </div>
        <button id="play-again-btn" class="btn-editorial" type="button">Jogar novamente</button>
      </div>
    </section>

    <section class="lore-overlay is-hidden" data-role="lore-overlay" role="dialog" aria-modal="true" aria-label="Nota encontrada">
      <article class="lore-parchment">
        <p class="lore-parchment__eyebrow">Registro Encontrado</p>
        <h3 class="lore-parchment__title" data-role="lore-title"></h3>
        <p class="lore-parchment__body" data-role="lore-body"></p>
        <div class="lore-parchment__footer">
          <button id="close-lore-btn" type="button">Fechar (E ou Esc)</button>
        </div>
      </article>
    </section>
  `;

  const q = (selector) => rootEl.querySelector(selector);

  const refs = {
    fxVignette: q('.fx-vignette'),
    fxVoidBleed: q('.fx-void-bleed'),
    fxStatic: q('.fx-static'),
    fxDamage: q('.fx-damage'),
    fxPulseFlash: q('.fx-pulse-flash'),
    muteSlot: q('.global-mute-slot'),
    muteBtn: q('#mute-btn'),
    hudLayer: q('.hud-layer'),
    shardsCount: q('[data-role="shards-count"]'),
    shardsSegs: Array.from(rootEl.querySelectorAll('.hud-shards__seg')),
    phaseName: q('[data-role="phase-name"]'),
    compassMarker: q('[data-role="compass-marker"]'),
    compassTag: q('[data-role="compass-tag"]'),
    compassEdge: q('[data-role="compass-edge"]'),
    fpsBadge: q('[data-role="fps-badge"]'),
    pulseBox: q('[data-role="pulse-box"]'),
    pulseState: q('[data-role="pulse-state"]'),
    pulseFill: q('[data-role="pulse-fill"]'),
    reticle: q('[data-role="reticle"]'),
    prompt: q('[data-role="prompt"]'),
    promptText: q('[data-role="prompt-text"]'),
    stealthBox: q('[data-role="stealth-box"]'),
    stealthIcon: q('[data-role="stealth-icon"]'),
    stealthLabel: q('[data-role="stealth-label"]'),
    healthRow: q('[data-role="health-row"]'),
    healthVal: q('[data-role="health-val"]'),
    healthFill: q('[data-role="health-fill"]'),
    staminaVal: q('[data-role="stamina-val"]'),
    staminaFill: q('[data-role="stamina-fill"]'),
    sanityRow: q('[data-role="sanity-row"]'),
    sanityVal: q('[data-role="sanity-val"]'),
    sanityFill: q('[data-role="sanity-fill"]'),
    flashlightBlock: q('[data-role="flashlight-block"]'),
    flashlightStatus: q('[data-role="flashlight-status"]'),
    batteryTrack: q('[data-role="battery-track"]'),
    batteryFill: q('[data-role="battery-fill"]'),
    weaponBlock: q('[data-role="weapon-block"]'),
    weaponName: q('[data-role="weapon-name"]'),
    weaponStatus: q('[data-role="weapon-status"]'),
    bladePips: Array.from(rootEl.querySelectorAll('.blade-pip')),
    weaponHint: q('[data-role="weapon-hint"]'),
    toasts: q('[data-role="toasts"]'),
    titleOverlay: q('[data-role="title-overlay"]'),
    titleQualitySlot: q('[data-role="title-quality-slot"]'),
    pauseOverlay: q('[data-role="pause-overlay"]'),
    pauseQualitySlot: q('[data-role="pause-quality-slot"]'),
    qualityControl: q('[data-role="quality-control"]'),
    qualitySelect: q('#quality-select'),
    startBtn: q('#start-game-btn'),
    resumeBtn: q('#resume-btn'),
    restartBtn: q('#restart-btn'),
    endOverlay: q('#end-overlay'),
    endKicker: q('[data-role="end-kicker"]'),
    endTitle: q('[data-role="end-title"]'),
    endMessage: q('[data-role="end-message"]'),
    statShards: q('[data-role="stat-shards"]'),
    statRepelled: q('[data-role="stat-repelled"]'),
    statHits: q('[data-role="stat-hits"]'),
    statNotes: q('[data-role="stat-notes"]'),
    playAgainBtn: q('#play-again-btn'),
    loreOverlay: q('[data-role="lore-overlay"]'),
    loreTitle: q('[data-role="lore-title"]'),
    loreBody: q('[data-role="lore-body"]'),
    closeLoreBtn: q('#close-lore-btn'),
  };

  // Cached render snapshots to avoid redundant DOM mutations
  const cache = {
    screen: '',
    muted: null,
    quality: '',
    shards: -1,
    portalOpen: null,
    phaseIndex: -1,
    phaseName: '',
    fps: -1,
    pulseReady: null,
    pulseTenths: -1,
    healthInt: -1,
    staminaInt: -1,
    sanityInt: -1,
    stealthKey: '',
    hasFlashlight: null,
    flashlightOn: null,
    batteryLow: null,
    hasWeapon: null,
    weaponName: '',
    durability: -1,
    promptText: '',
    loreKey: '',
    edgeText: '',
    jittering: false,
    endSignature: '',
  };

  // Toast lifecycle stack driven smoothly by update(dt, state)
  const activeToasts = [];
  let pulseFlashTimer = 0;
  let hitReticleTimer = 0;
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

  function updateBladePips(hasWeapon, durability) {
    for (let i = 0; i < refs.bladePips.length; i += 1) {
      const pip = refs.bladePips[i];
      pip.classList.remove('is-spent', 'is-cracked');
      if (!hasWeapon || i >= durability) {
        pip.classList.add('is-spent');
      } else if (durability === 1 && i === 0) {
        pip.classList.add('is-cracked');
      }
    }
  }

  function syncScreenVisibility(screen, state) {
    if (cache.screen !== screen) {
      cache.screen = screen;
      refs.titleOverlay.classList.toggle('is-hidden', screen !== 'title');
      refs.toasts.classList.toggle('is-hidden', screen !== 'playing');
      refs.hudLayer.classList.toggle('is-hidden', screen !== 'playing');
      refs.pauseOverlay.classList.toggle('is-hidden', screen !== 'paused');
      refs.endOverlay.classList.toggle(
        'is-hidden',
        screen !== 'gameover' && screen !== 'victory'
      );

      // Reparent the single #quality-select node to whichever overlay is open.
      if (screen === 'title' && refs.qualityControl.parentElement !== refs.titleQualitySlot) {
        refs.titleQualitySlot.appendChild(refs.qualityControl);
      } else if (
        screen === 'paused' &&
        refs.qualityControl.parentElement !== refs.pauseQualitySlot
      ) {
        refs.pauseQualitySlot.appendChild(refs.qualityControl);
      }

      if (screen === 'title') {
        clearToasts();
        cache.endSignature = '';
      }
    }

    if (screen === 'gameover' || screen === 'victory') {
      const stats = state.stats || {};
      const prog = state.progression || {};
      const sig = `${screen}|${state.deathReason || ''}|${prog.shardsCollected}|${stats.monstersRepelled}|${stats.hitsLanded}|${stats.notesRead}|${Math.floor(state.elapsed || 0)}`;
      if (cache.endSignature !== sig) {
        cache.endSignature = sig;
        const isVictory = screen === 'victory';
        refs.endOverlay.classList.toggle('is-gameover', !isVictory);
        refs.endOverlay.classList.toggle('is-victory', isVictory);
        refs.playAgainBtn.classList.toggle('btn-editorial--crimson', !isVictory);
        refs.playAgainBtn.classList.toggle('btn-editorial--amber', isVictory);
        refs.endKicker.textContent = isVictory
          ? `A Fenda se Fechou · ${formatDuration(state.elapsed)}`
          : `Fim da Jornada · ${formatDuration(state.elapsed)}`;
        refs.endTitle.textContent = isVictory
          ? 'VOCÊ ESCAPOU DO VAZIO'
          : 'CONSUMIDO PELO VAZIO';
        refs.endMessage.textContent = isVictory
          ? VICTORY_EPILOGUE
          : state.deathReason || DEFAULT_DEATH_REASON;
        refs.statShards.textContent = `${prog.shardsCollected ?? 0} / ${prog.totalShards ?? CONFIG.TOTAL_SHARDS}`;
        refs.statRepelled.textContent = String(stats.monstersRepelled ?? 0);
        refs.statHits.textContent = String(stats.hitsLanded ?? 0);
        refs.statNotes.textContent = String(stats.notesRead ?? 0);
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

    // Sync mute button
    const muted = Boolean(state.muted);
    if (cache.muted !== muted) {
      cache.muted = muted;
      refs.muteBtn.classList.toggle('is-muted', muted);
      refs.muteBtn.setAttribute('aria-pressed', String(muted));
      refs.muteBtn.innerHTML = muted ? SPEAKER_OFF_SVG : SPEAKER_ON_SVG;
      refs.muteBtn.title = muted ? 'Ativar áudio' : 'Silenciar áudio';
    }

    // Lore modal visibility
    const lore = progression.activeLore;
    const loreKey = lore ? `${lore.title || ''}|${lore.body || ''}` : '';
    if (cache.loreKey !== loreKey) {
      cache.loreKey = loreKey;
      const open = Boolean(lore);
      refs.loreOverlay.classList.toggle('is-hidden', !open);
      refs.muteSlot.classList.toggle('is-hidden', open);
      if (open) {
        refs.loreTitle.textContent = lore.title || 'Nota sem título';
        refs.loreBody.textContent = lore.body || '';
      }
    }

    // Screen-space Horror FX layers
    const isPlaying = screen === 'playing';
    const sanityNorm = clamp01((player.sanity ?? 100) / (player.maxSanity || 100));
    const healthNorm = clamp01((player.health ?? 100) / (player.maxHealth || 100));
    const corruption = clamp01(progression.voidCorruption ?? 0);

    const damageOpacity = isPlaying
      ? clamp01((player.damageFlash ?? 0) * 0.6 + (healthNorm < 0.35 ? (0.35 - healthNorm) * 0.95 : 0))
      : 0;
    refs.fxDamage.style.opacity = damageOpacity.toFixed(3);

    const staticOpacity = isPlaying ? clamp01(player.staticIntensity ?? 0) : 0;
    refs.fxStatic.style.opacity = (staticOpacity * 0.68).toFixed(3);
    const shouldJitter = isPlaying && staticOpacity > 0.08;
    if (cache.jittering !== shouldJitter) {
      cache.jittering = shouldJitter;
      refs.fxStatic.classList.toggle('is-jittering', shouldJitter);
    }

    const crouchBoost = isPlaying && player.isCrouching ? 0.2 : 0;
    const vignetteOpacity = isPlaying
      ? clamp01((1 - sanityNorm) * 0.3 + crouchBoost)
      : 0;
    refs.fxVignette.style.opacity = vignetteOpacity.toFixed(3);

    const bleedOpacity = isPlaying ? clamp01((corruption - 0.22) * 0.3) : 0;
    refs.fxVoidBleed.style.opacity = bleedOpacity.toFixed(3);

    if (pulseFlashTimer > 0) {
      pulseFlashTimer = Math.max(0, pulseFlashTimer - safeDt);
      if (pulseFlashTimer === 0) {
        refs.fxPulseFlash.classList.remove('is-active');
      }
    }

    if (hitReticleTimer > 0) {
      hitReticleTimer = Math.max(0, hitReticleTimer - safeDt);
      if (hitReticleTimer === 0) {
        refs.reticle.classList.remove('is-hit');
      }
    }

    updateToasts(safeDt);

    if (!isPlaying) return;

    // Shards & Reality Phase
    const shards = Math.max(0, Math.min(CONFIG.TOTAL_SHARDS, progression.shardsCollected ?? 0));
    const portalOpen = Boolean(progression.portalOpen);
    if (cache.shards !== shards || cache.portalOpen !== portalOpen) {
      cache.shards = shards;
      cache.portalOpen = portalOpen;
      refs.shardsCount.textContent = String(shards);
      for (let i = 0; i < refs.shardsSegs.length; i += 1) {
        const seg = refs.shardsSegs[i];
        seg.classList.toggle('is-filled', i < shards);
        seg.classList.toggle('is-portal', portalOpen && i < shards);
      }
    }

    const phaseIdx = progression.voidPhaseIndex ?? 0;
    const phaseLabel = progression.voidPhaseName || 'Floresta Enluarada';
    if (cache.phaseIndex !== phaseIdx || cache.phaseName !== phaseLabel) {
      cache.phaseIndex = phaseIdx;
      cache.phaseName = phaseLabel;
      refs.phaseName.textContent = phaseLabel;
      refs.phaseName.className = `hud-shards__phase is-phase-${phaseIdx}`;
    }

    // Compass marker
    const bearing = normalizeAngle((combat.nearestShardBearing ?? 0) * BEARING_RIGHT_SIGN);
    const halfFov = Math.PI * 0.5;
    const ratio = Math.max(-1, Math.min(1, bearing / halfFov));
    const offsetPx = ratio * COMPASS_HALF_SPAN_PX;
    refs.compassMarker.style.transform = `translate3d(calc(-50% + ${offsetPx.toFixed(1)}px), 0, 0)`;
    refs.compassMarker.classList.toggle('is-portal', portalOpen);
    refs.compassTag.textContent = portalOpen ? 'PORTAL' : 'ECO';

    let edgeText = '';
    if (bearing > halfFov + 0.08) edgeText = 'ATRÁS ▶';
    else if (bearing < -halfFov - 0.08) edgeText = '◀ ATRÁS';
    if (cache.edgeText !== edgeText) {
      cache.edgeText = edgeText;
      refs.compassEdge.textContent = edgeText;
      refs.compassEdge.classList.toggle('is-visible', edgeText !== '');
    }

    // FPS badge (throttled ~4Hz so numbers stay legible)
    fpsRefreshTimer -= safeDt;
    if (fpsRefreshTimer <= 0) {
      fpsRefreshTimer = 0.25;
      const roundedFps = Math.max(0, Math.round(state.fps ?? 0));
      if (cache.fps !== roundedFps) {
        cache.fps = roundedFps;
        refs.fpsBadge.textContent = roundedFps > 0 ? `${roundedFps} FPS` : '-- FPS';
      }
    }

    // Void pulse cooldown
    const pulseCd = Math.max(0, combat.pulseCooldown ?? 0);
    const pulseReady = pulseCd <= 0.02;
    const pulseFillRatio = clamp01(1 - pulseCd / CONFIG.PULSE_COOLDOWN);
    refs.pulseFill.style.transform = `scaleX(${pulseFillRatio.toFixed(3)})`;
    const pulseTenths = Math.ceil(pulseCd * 10);
    if (cache.pulseReady !== pulseReady || cache.pulseTenths !== pulseTenths) {
      cache.pulseReady = pulseReady;
      cache.pulseTenths = pulseTenths;
      refs.pulseBox.classList.toggle('is-cooling', !pulseReady);
      refs.pulseState.textContent = pulseReady ? 'PRONTO' : `${(pulseTenths / 10).toFixed(1)}s`;
    }

    // Vitals
    const healthInt = Math.round(player.health ?? 100);
    const staminaNorm = clamp01((player.stamina ?? 100) / (player.maxStamina || 100));
    const staminaInt = Math.round(player.stamina ?? 100);
    const sanityInt = Math.round(player.sanity ?? 100);

    refs.healthFill.style.transform = `scaleX(${healthNorm.toFixed(3)})`;
    refs.staminaFill.style.transform = `scaleX(${staminaNorm.toFixed(3)})`;
    refs.sanityFill.style.transform = `scaleX(${sanityNorm.toFixed(3)})`;

    if (cache.healthInt !== healthInt) {
      cache.healthInt = healthInt;
      refs.healthVal.textContent = String(healthInt);
      refs.healthRow.classList.toggle('is-critical', healthInt < 30);
    }
    if (cache.staminaInt !== staminaInt) {
      cache.staminaInt = staminaInt;
      refs.staminaVal.textContent = String(staminaInt);
    }
    if (cache.sanityInt !== sanityInt) {
      cache.sanityInt = sanityInt;
      refs.sanityVal.textContent = String(sanityInt);
      refs.sanityRow.classList.toggle('is-low-sanity', sanityInt < 35);
    }

    // Stealth eye indicator
    const isCrouching = Boolean(player.isCrouching);
    const isExposed = Boolean(player.isSprinting) || (player.noiseLevel ?? 0) > 0.48;
    const isDark = !inventory.hasFlashlight || !inventory.flashlightOn;
    let stealthKey = 'visible';
    let stealthLabel = 'VISÍVEL';
    let stealthSvg = EYE_HALF_SVG;
    if (isCrouching && isDark && !isExposed) {
      stealthKey = 'hidden';
      stealthLabel = 'OCULTO';
      stealthSvg = EYE_HIDDEN_SVG;
    } else if (isCrouching && !isExposed) {
      stealthKey = 'crouch';
      stealthLabel = 'AGACHADO';
      stealthSvg = EYE_HALF_SVG;
    } else if (isExposed) {
      stealthKey = 'exposed';
      stealthLabel = 'EXPOSTO';
      stealthSvg = EYE_OPEN_SVG;
    } else if (isDark) {
      stealthKey = 'discreet';
      stealthLabel = 'DISCRETO';
      stealthSvg = EYE_HIDDEN_SVG;
    }
    if (cache.stealthKey !== stealthKey) {
      cache.stealthKey = stealthKey;
      refs.stealthLabel.textContent = stealthLabel;
      refs.stealthIcon.innerHTML = stealthSvg;
      refs.stealthBox.classList.toggle('is-hidden-state', stealthKey === 'hidden' || stealthKey === 'discreet');
      refs.stealthBox.classList.toggle('is-exposed', stealthKey === 'exposed');
    }

    // Flashlight gear
    const hasFlashlight = Boolean(inventory.hasFlashlight);
    const flashlightOn = Boolean(inventory.flashlightOn) && (inventory.battery ?? 0) > 0;
    const batteryNorm = clamp01((inventory.battery ?? 0) / CONFIG.FLASHLIGHT_MAX_BATTERY);
    const batteryLow = hasFlashlight && batteryNorm < 0.2;
    refs.batteryFill.style.transform = `scaleX(${hasFlashlight ? batteryNorm.toFixed(3) : '0'})`;

    if (
      cache.hasFlashlight !== hasFlashlight ||
      cache.flashlightOn !== flashlightOn ||
      cache.batteryLow !== batteryLow
    ) {
      cache.hasFlashlight = hasFlashlight;
      cache.flashlightOn = flashlightOn;
      cache.batteryLow = batteryLow;
      refs.flashlightBlock.classList.toggle('is-missing', !hasFlashlight);
      refs.batteryTrack.classList.toggle('is-low', batteryLow);
      if (!hasFlashlight) {
        refs.flashlightStatus.textContent = 'AUSENTE';
        refs.flashlightStatus.className = 'gear-block__status';
      } else if (batteryNorm <= 0) {
        refs.flashlightStatus.textContent = 'SEM CARGA';
        refs.flashlightStatus.className = 'gear-block__status is-warn';
      } else if (flashlightOn) {
        refs.flashlightStatus.textContent = '[F] LIGADA';
        refs.flashlightStatus.className = 'gear-block__status is-on';
      } else {
        refs.flashlightStatus.textContent = '[F] APAGADA';
        refs.flashlightStatus.className = 'gear-block__status';
      }
    }

    // Weapon durability
    const hasWeapon = Boolean(inventory.hasWeapon);
    const weaponName = inventory.weaponName || 'Facão Enferrujado';
    const durability = Math.max(0, Math.min(CONFIG.WEAPON_MAX_DURABILITY, inventory.weaponDurability ?? 0));
    if (
      cache.hasWeapon !== hasWeapon ||
      cache.weaponName !== weaponName ||
      cache.durability !== durability
    ) {
      cache.hasWeapon = hasWeapon;
      cache.weaponName = weaponName;
      cache.durability = durability;
      refs.weaponName.textContent = weaponName;
      refs.weaponBlock.classList.toggle('is-missing', !hasWeapon);
      updateBladePips(hasWeapon, durability);

      if (!hasWeapon) {
        refs.weaponStatus.textContent = 'AUSENTE';
        refs.weaponStatus.className = 'gear-block__status';
        refs.weaponHint.classList.add('is-hidden');
      } else if (durability === 0) {
        refs.weaponStatus.textContent = 'QUEBRADO';
        refs.weaponStatus.className = 'gear-block__status is-warn';
        refs.weaponHint.classList.remove('is-hidden');
      } else if (durability === 1) {
        refs.weaponStatus.textContent = `RACHADO · ${durability}/${inventory.maxDurability || CONFIG.WEAPON_MAX_DURABILITY}`;
        refs.weaponStatus.className = 'gear-block__status is-warn';
        refs.weaponHint.classList.add('is-hidden');
      } else {
        refs.weaponStatus.textContent = `${durability} / ${inventory.maxDurability || CONFIG.WEAPON_MAX_DURABILITY}`;
        refs.weaponStatus.className = 'gear-block__status';
        refs.weaponHint.classList.add('is-hidden');
      }
    }

    // Center contextual prompt
    const promptStr = lore ? '' : extractPromptText(progression.activePrompt);
    if (cache.promptText !== promptStr) {
      cache.promptText = promptStr;
      refs.prompt.classList.toggle('is-hidden', promptStr === '');
      refs.reticle.classList.toggle('is-interactive', promptStr !== '');
      refs.promptText.textContent = promptStr;
    }
  }

  // Event wiring
  const onStartClick = () => actions.onStart?.();
  const onResumeClick = () => actions.onResume?.();
  const onRestartClick = () => actions.onRestart?.();
  const onPlayAgainClick = () => actions.onRestart?.();
  const onMuteClick = () => actions.onMuteToggle?.();
  const onCloseLoreClick = () => actions.onCloseLore?.();
  const onQualityChange = (event) => actions.onQualityChange?.(event.target.value);

  refs.startBtn.addEventListener('click', onStartClick);
  refs.resumeBtn.addEventListener('click', onResumeClick);
  refs.restartBtn.addEventListener('click', onRestartClick);
  refs.playAgainBtn.addEventListener('click', onPlayAgainClick);
  refs.muteBtn.addEventListener('click', onMuteClick);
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

    bind('void:pulse', () => {
      pulseFlashTimer = 0.55;
      refs.fxPulseFlash.classList.add('is-active');
    });

    bind('weapon:hit', () => {
      hitReticleTimer = 0.18;
      refs.reticle.classList.add('is-hit');
    });
  }

  function dispose() {
    refs.startBtn.removeEventListener('click', onStartClick);
    refs.resumeBtn.removeEventListener('click', onResumeClick);
    refs.restartBtn.removeEventListener('click', onRestartClick);
    refs.playAgainBtn.removeEventListener('click', onPlayAgainClick);
    refs.muteBtn.removeEventListener('click', onMuteClick);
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
    dispose,
  };
}
