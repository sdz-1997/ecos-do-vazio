import { CONFIG } from '../core/config.js';
import { RATE } from './dsp.js';
import { loadRecordings, RECORDED } from './recordings.js';

/**
 * Plays the field recordings and the sounds rendered by dsp.js: a 3D mix that follows the player's head,
 * two rooms (forest, cabin), and a small director that decides who is heard and when.
 */

/** Loudest moment of each sound at arm's length, in dB as measured by loudness(). */
const MIX = {
  stepDirt: -31, stepWood: -31, wind: -33, night: -38, heart: -30, rustle: -30, metal: -26, paper: -29,
  swing: -26, hit: -17, wound: -16, breathIn: -33, breathOut: -34, creak: -30, treeCreak: -24, snap: -20,
  owl: -22, fire: -25, pulse: -17, shard: -22, broken: -18, sharpen: -26, static: -21, switchOn: -30,
  switchOff: -31, growl: -17, scream: -11, rasp: -19, laugh: -19, knife: -23, presence: -19, siren: -11,
  sirenSpeak: -14, heavyStep: -15, void: -31, rupture: -17, portalOpen: -15, portal: -19,
  knock: -16, tap: -21, whisper: -25, glass: -17, ignite: -20, fizz: -23, thud: -17, rope: -22, bark: -20, gate: -26,
  windup: -25, bag: -28, panic: -26, musicBox: -21, sting: -8, riser: -18, dread: -29, chase: -22,
};
const MASTER = 1.25;
const MAX_VOICES = 26;

/** What each creature sounds like, by situation. `ref` is how far its voice carries before it starts to fade. */
const CAST = {
  siren: { ref: 26, idle: ['siren', 'sirenSpeak'], alert: ['siren'], windup: ['growl'], hurt: ['sirenSpeak'], every: [26, 55], reach: 170, step: 'heavyStep', stride: 3.4, rate: 0.82, stepRef: 9 },
  rake: { ref: 5, idle: ['growl'], alert: ['scream'], windup: ['growl'], hurt: ['scream'], every: [9, 20], reach: 45, step: 'stepDirt', stride: 0.85, rate: 1, stepRef: 3 },
  smile: { ref: 5, idle: ['laugh'], alert: ['laugh'], windup: ['rasp'], hurt: ['scream'], every: [13, 28], reach: 50, step: 'stepDirt', stride: 1.5, rate: 0.9, stepRef: 2.4 },
  eyeless: { ref: 4, idle: ['rasp', 'knife'], alert: ['knife', 'growl'], windup: ['rasp'], hurt: ['growl'], every: [8, 19], reach: 38, step: 'stepDirt', stride: 1.4, rate: 1.06, stepRef: 2.6 },
  slender: { ref: 7, idle: ['presence'], alert: ['presence'], windup: ['presence'], hurt: ['presence'], every: [14, 26], reach: 34, step: null, stride: 1, rate: 1, stepRef: 1 },
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const between = (a, b) => a + (b - a) * Math.random();
const pick = (list) => list[Math.floor(Math.random() * list.length)];

export function createSoundEngine(eventBus) {
  /** name -> [{ channels, level, buffer }] */
  const bank = new Map();
  const beds = new Map();
  const voices = [];
  const heard = new Map();
  const unsubscribers = [];
  let worker = null;
  let ctx = null;
  let bus = null;
  let muted = false;
  let volume = 1;
  let disposed = false;

  const ear = { x: 0, y: 1.7, z: 0, yaw: 0 };
  let screen = 'title';
  let indoors = false;
  let lastState = null;

  // --- Rendering ------------------------------------------------------------

  function store({ name, index, channels, level }) {
    if (!bank.has(name)) bank.set(name, []);
    bank.get(name)[index] = { channels, level, buffer: null };
    if (bus && (name === 'forestRoom' || name === 'cabinRoom')) hangRooms();
  }

  const silent = new Set(RECORDED);
  let recorded = -1;
  loadRecordings(RATE, (t) => { if (!disposed) store(t); }, (name) => silent.delete(name))
    .catch(() => silent.clear())
    .then(() => {
      recorded = silent.size;
      if (recorded < RECORDED.length) renderHere();
    });

  try {
    worker = new Worker(new URL('./render.worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => {
      if (!data.done) return store(data);
      worker.terminate();
      worker = null;
    };
    worker.postMessage(RECORDED);
    worker.onerror = () => {
      worker = null;
      renderHere();
    };
  } catch {
    renderHere();
  }

  /** No workers available: render on this thread, one recipe per idle slice. */
  async function renderHere() {
    const { RECIPES, loudness } = await import('./dsp.js');
    for (const [name, make] of Object.entries(RECIPES)) {
      if (disposed) return;
      if (bank.has(name) || silent.has(name)) continue;
      await new Promise((done) => setTimeout(done, 30));
      make().forEach((take, index) => {
        const channels = take instanceof Float32Array ? [take] : take;
        store({ name, index, channels, level: Math.max(...channels.map(loudness)) });
      });
    }
  }

  function bufferOf(take) {
    if (!take.buffer) {
      take.buffer = ctx.createBuffer(take.channels.length, take.channels[0].length, RATE);
      take.channels.forEach((data, i) => take.buffer.copyToChannel(data, i));
      take.channels = null;
    }
    return take.buffer;
  }

  // --- Mixer ----------------------------------------------------------------

  const gainNode = (value, to) => {
    const g = ctx.createGain();
    g.gain.value = value;
    if (to) g.connect(to);
    return g;
  };

  /** Squared, so half way on the slider sounds like half as loud. */
  const loudnessNow = () => (muted ? 0 : MASTER * volume * volume);

  function buildMixer() {
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -9;
    limiter.knee.value = 6;
    limiter.ratio.value = 10;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.16;
    limiter.connect(ctx.destination);

    const master = gainNode(loudnessNow(), limiter);
    // Everything outside passes through the cabin wall when the player is behind it
    const wall = ctx.createBiquadFilter();
    wall.type = 'lowpass';
    wall.frequency.value = 20000;
    wall.Q.value = 0.4;
    const outside = gainNode(1, wall);
    wall.connect(master);
    const forest = ctx.createConvolver();
    const cabin = ctx.createConvolver();
    forest.normalize = cabin.normalize = true;
    forest.connect(outside);
    cabin.connect(master);
    bus = {
      master, wall, outside, forest, cabin,
      body: gainNode(1, master),
      toForest: gainNode(1, forest),
      toCabin: gainNode(0, cabin),
    };
    hangRooms();
  }

  function hangRooms() {
    for (const [node, name] of [[bus.forest, 'forestRoom'], [bus.cabin, 'cabinRoom']]) {
      const take = bank.get(name)?.[0];
      if (take && !node.buffer) {
        // Convolver impulses must match the context's own rate
        const src = bufferOf(take);
        if (src.sampleRate === ctx.sampleRate) node.buffer = src;
        else resample(src).then((b) => { if (!disposed) node.buffer = b; }).catch(() => {});
      }
    }
  }

  function resample(src) {
    const off = new OfflineAudioContext(src.numberOfChannels, Math.ceil(src.duration * ctx.sampleRate), ctx.sampleRate);
    const s = off.createBufferSource();
    s.buffer = src;
    s.connect(off.destination);
    s.start();
    return off.startRendering();
  }

  const glide = (param, value, time = 0.25) => param.setTargetAtTime(value, ctx.currentTime, time);

  function init() {
    if (disposed) return;
    try {
      if (!ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        ctx = new Ctx();
        buildMixer();
      }
      if (ctx.state === 'suspended') ctx.resume()?.catch?.(() => {});
    } catch {
      ctx = null;
      bus = null;
    }
  }

  function setMuted(next) {
    muted = Boolean(next);
    if (bus) glide(bus.master.gain, loudnessNow(), 0.05);
  }

  /** @param {number} next 0 to 1 */
  function setVolume(next) {
    volume = clamp(Number(next) || 0, 0, 1);
    if (bus) glide(bus.master.gain, loudnessNow(), 0.05);
  }

  // --- Playback -------------------------------------------------------------

  function choose(name) {
    const takes = bank.get(name)?.filter(Boolean);
    if (!takes?.length) return null;
    let take = pick(takes);
    if (takes.length > 1 && take === takes.last) take = takes[(takes.indexOf(take) + 1) % takes.length];
    takes.last = take;
    return take;
  }

  const levelGain = (name, take) => Math.min(3, 10 ** (((MIX[name] ?? -24) - take.level) / 20));

  /**
   * @param {string} name recipe
   * @param {{ gain?: number, rate?: number, delay?: number, wet?: number, outside?: boolean,
   *   at?: { x: number, z: number }, y?: number, ref?: number, follow?: boolean, tag?: string }} o
   */
  function play(name, o = {}) {
    if (!bus || disposed) return null;
    if (voices.length >= MAX_VOICES) return null;
    const take = choose(name);
    if (!take) return null;
    try {
      const src = ctx.createBufferSource();
      src.buffer = bufferOf(take);
      src.playbackRate.value = (o.rate ?? 1) * between(0.96, 1.04);
      const amp = gainNode(levelGain(name, take) * (o.gain ?? 1) * between(0.88, 1.08));
      src.connect(amp);
      const voice = { src, amp, name, tag: o.tag, at: o.at, y: o.y ?? 1.4, follow: o.follow, pan: null, air: null };
      let out = amp;
      let wet = o.wet ?? 0.25;
      if (o.at) {
        const d = Math.hypot(o.at.x - ear.x, o.at.z - ear.z);
        // Leaves and damp air eat the highs long before the lows
        voice.air = ctx.createBiquadFilter();
        voice.air.type = 'lowpass';
        voice.air.Q.value = 0.4;
        voice.pan = ctx.createPanner();
        voice.pan.panningModel = 'HRTF';
        voice.pan.distanceModel = 'inverse';
        voice.pan.refDistance = o.ref ?? 4;
        voice.pan.rolloffFactor = 1.15;
        amp.connect(voice.air).connect(voice.pan);
        out = voice.pan;
        place(voice, 0);
        wet = 0.3 + 0.9 * smooth(5, 60, d);
      }
      const inside = indoors && !o.outside && !o.at;
      out.connect(o.at || o.outside ? bus.outside : bus.body);
      if (wet > 0) out.connect(gainNode(wet, inside ? bus.toCabin : bus.toForest));
      src.onended = () => {
        const i = voices.indexOf(voice);
        if (i >= 0) voices.splice(i, 1);
        out.disconnect();
      };
      src.start(ctx.currentTime + (o.delay ?? 0));
      voices.push(voice);
      heard.set(name, (heard.get(name) || 0) + 1);
      return voice;
    } catch {
      return null;
    }
  }

  function setPosition(node, x, y, z, time) {
    if (node.positionX) {
      if (time) {
        glide(node.positionX, x, time);
        glide(node.positionY, y, time);
        glide(node.positionZ, z, time);
      } else {
        node.positionX.value = x;
        node.positionY.value = y;
        node.positionZ.value = z;
      }
    } else node.setPosition(x, y, z);
  }

  function place(voice, time) {
    const d = Math.hypot(voice.at.x - ear.x, voice.at.z - ear.z);
    const cut = 900 + 17000 * Math.exp(-d / 38);
    if (time) glide(voice.air.frequency, cut, time);
    else voice.air.frequency.value = cut;
    setPosition(voice.pan, voice.at.x, voice.y, voice.at.z, time);
  }

  /** A loop that is always running once rendered; only its level moves. */
  function bed(name, target, { outside = true, at = null, y = 1, ref = 3, time = 0.6, sound = name } = {}) {
    let b = beds.get(name);
    if (!b) {
      const take = bank.get(sound)?.[0];
      if (!take || target < 0.001) return;
      const src = ctx.createBufferSource();
      src.buffer = bufferOf(take);
      src.loop = true;
      const amp = gainNode(0);
      let pan = null;
      src.connect(amp);
      if (at) {
        pan = ctx.createPanner();
        pan.panningModel = 'HRTF';
        pan.distanceModel = 'inverse';
        pan.refDistance = ref;
        pan.rolloffFactor = 1.4;
        setPosition(pan, at.x, y, at.z, 0);
        amp.connect(pan);
        pan.connect(outside ? bus.outside : bus.body);
      } else amp.connect(outside ? bus.outside : bus.body);
      src.start(0, Math.random() * src.buffer.duration);
      b = { src, amp, pan, at, unit: levelGain(sound, take), last: -1 };
      beds.set(name, b);
    }
    if (b.pan && b.at !== at) {
      b.at = at;
      setPosition(b.pan, at.x, y, at.z, 0.12);
    }
    const v = target * b.unit;
    if (Math.abs(v - b.last) > 0.0004) {
      b.last = v;
      glide(b.amp.gain, v, time);
    }
  }

  function silence(match, time = 0.25) {
    for (const v of voices) {
      if (!match(v)) continue;
      glide(v.amp.gain, 0, time);
      try { v.src.stop(ctx.currentTime + time * 5); } catch { /* already ended */ }
    }
  }

  // --- Director -------------------------------------------------------------

  /** Per-creature memory: last state heard, where it last stepped, when it speaks next. */
  const minds = new Map();
  let flames = [];
  let torch = null;
  let clock = 0;
  let nextOmen = 9;
  let heartIn = 0.5;
  let breathInNext = true;
  let breathIn = 0;
  let sirenRest = 6;
  let flareLeft = 0;
  let flareAt = { x: 0, z: 0 };

  function mindOf(c) {
    let m = minds.get(c);
    if (!m) {
      const cast = CAST[c.type];
      m = { state: c.state, x: c.x, z: c.z, next: between(2, cast ? cast.every[1] : 20), quiet: 0 };
      minds.set(c, m);
    }
    return m;
  }

  function speak(c, m, kind) {
    const cast = CAST[c.type];
    if (!cast || c.distanceToPlayer > cast.reach) return;
    const name = pick(cast[kind]);
    if (name === 'siren' && kind === 'idle') {
      if (sirenRest > 0) return; // one wail at a time over the whole forest
      sirenRest = 24;
    }
    if (kind !== 'idle') silence((v) => v.tag === c.id, 0.05);
    const deep = c.type === 'smile' && name === 'scream' ? 0.72 : c.type === 'eyeless' && name === 'growl' ? 1.2 : 1;
    play(name, { at: c, y: c.type === 'siren' ? 7 : c.type === 'rake' ? 0.8 : 1.7, ref: cast.ref, follow: true, tag: c.id, rate: deep });
    m.next = between(...cast.every);
    m.quiet = 1.1;
  }

  function directCreatures(dt, creatures) {
    let nearest = Infinity;
    sirenRest -= dt;
    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      const cast = CAST[c.type];
      if (!cast) continue;
      const m = mindOf(c);
      const d = c.distanceToPlayer;
      if (c.state !== 'FLEEING' && !c.friend && d < nearest) nearest = d;
      m.quiet -= dt;
      if (c.state !== m.state) {
        const calm = m.state !== 'CHASE' && m.state !== 'WINDUP' && m.state !== 'ATTACK' && m.state !== 'STAGGERED';
        if (c.state === 'CHASE' && calm) speak(c, m, 'alert');
        else if (c.state === 'WINDUP' && m.quiet <= 0) speak(c, m, 'windup');
        else if (c.state === 'STAGGERED' || (c.state === 'FLEEING' && m.state !== 'STAGGERED')) speak(c, m, 'hurt');
        m.state = c.state;
      }
      m.next -= dt * (c.state === 'CHASE' ? 2.2 : c.state === 'STALK' ? 1.3 : 1);
      if (m.next <= 0) {
        m.next = between(...cast.every);
        // The two who remember keep quiet, and so does anyone listening to the music
        if (c.state !== 'STAGGERED' && c.state !== 'GUARD' && c.state !== 'CALM') speak(c, m, 'idle');
      }
      // Footfalls come from distance actually covered, so they always match the body
      const walked = Math.hypot(c.x - m.x, c.z - m.z);
      if (walked > cast.stride) {
        if (walked < 6 && cast.step && d < cast.stepRef * 11) {
          play(cast.step, { at: { x: c.x, z: c.z }, y: 0.1, ref: cast.stepRef, rate: cast.rate, gain: c.state === 'CHASE' ? 1.5 : 1 });
        }
        m.x = c.x;
        m.z = c.z;
      }
    }
    return nearest;
  }

  function omen(corruption) {
    if (indoors && Math.random() < 0.6) {
      play('creak', { at: { x: ear.x + between(-2.5, 2.5), z: ear.z + between(-2.5, 2.5) }, y: between(0, 3), ref: 2 });
      return;
    }
    const a = Math.random() * Math.PI * 2;
    const d = between(9, 34);
    const at = { x: ear.x + Math.cos(a) * d, z: ear.z + Math.sin(a) * d };
    const roll = Math.random();
    if (roll < 0.22 && corruption < 0.45) play('owl', { at, y: 9, ref: 9 });
    else if (roll < 0.68) play('treeCreak', { at, y: 6, ref: 7 });
    else play('snap', { at, y: 0.3, ref: 6 });
  }

  function update(dt, elapsed, state, creatures) {
    if (!bus || !state || disposed) return;
    try {
      const step = clamp(dt || 0, 0, 0.1);
      clock += step;
      const p = state.player;
      lastState = state;
      const live = state.screen === 'playing';
      if (state.screen !== screen) {
        if (state.screen === 'gameover' || state.screen === 'victory') silence(() => true, 0.35);
        if (state.screen === 'victory') play('portalOpen', { gain: 0.6 });
        screen = state.screen;
      }

      ear.x = p.x;
      ear.y = p.y;
      ear.z = p.z;
      ear.yaw = p.yaw;
      const L = ctx.listener;
      const fx = -Math.sin(p.yaw);
      const fz = -Math.cos(p.yaw);
      if (L.positionX) {
        glide(L.positionX, p.x, 0.02);
        glide(L.positionY, p.y, 0.02);
        glide(L.positionZ, p.z, 0.02);
        glide(L.forwardX, fx, 0.02);
        glide(L.forwardZ, fz, 0.02);
      } else {
        L.setPosition(p.x, p.y, p.z);
        L.setOrientation(fx, 0, fz, 0, 1, 0);
      }

      const cabin = CONFIG.CABIN_POS;
      indoors = live && Math.abs(p.x - cabin.x) < 3.6 && Math.abs(p.z - cabin.z) < 3.0;
      const corruption = clamp(state.progression.voidCorruption || 0, 0, 1);
      const lost = state.screen === 'gameover';
      glide(bus.wall.frequency, indoors ? 1100 : lost ? 260 : screen === 'paused' ? 700 : 20000, 0.18);
      glide(bus.outside.gain, indoors ? 0.72 : screen === 'paused' ? 0.4 : 1, 0.2);
      glide(bus.toCabin.gain, indoors ? 0.9 : 0, 0.1);

      const threat = live && creatures ? directCreatures(step, creatures) : Infinity;
      for (const v of voices) if (v.follow && v.pan) place(v, 0.05);

      // The forest goes quiet when something is close. Players learn to dread that before they notice it.
      const hush = smooth(9, 27, threat);
      const mood = state.mood;
      bed('wind', (0.75 + corruption * 0.5 + mood.gust * 1.1) * (lost ? 0.5 : 1));
      // Bowed wood under everything when something is about; drums only when it runs
      bed('dread', live && !state.progression.activeLore ? smooth(0.25, 0.9, mood.dread) * (1 - mood.hunt * 0.5) : 0, { outside: false, time: 1.6 });
      bed('chase', live && !state.progression.activeLore ? smooth(0.15, 0.8, mood.hunt) * (indoors ? 0.35 : 1) : 0, { outside: false, time: mood.hunt > 0.5 ? 0.35 : 1.4 });
      bed('fizz', flareLeft > 0 && live ? Math.min(1, flareLeft / 2) : 0, { at: flareAt, y: 0.3, ref: 2.2, time: 0.15 });
      if (flareLeft > 0) flareLeft -= step;
      bed('night', lost ? 0 : hush * Math.pow(1 - corruption, 1.6), { time: hush < 0.5 ? 0.25 : 2.5 });
      bed('fire', 1, { outside: false, at: { x: cabin.x - 2.65, z: cabin.z + 1.25 }, y: 0.5, ref: 1.3 });
      // The nearest torch crackles; the voice slides over when another one becomes nearest
      let flame = null;
      let near = 24;
      for (let i = 0; i < flames.length; i++) {
        const d = Math.hypot(flames[i].x - p.x, flames[i].z - p.z);
        if (d < near) {
          near = d;
          flame = flames[i];
        }
      }
      if (flame) torch = flame;
      if (torch) bed('torch', flame ? smooth(24, 14, near) : 0, { sound: 'fire', at: torch, y: 1.6, ref: 1.1, time: 0.3 });
      bed('void', lost ? 0.7 : corruption < 0.05 ? 0 : 0.35 + corruption * 1.5, { time: 1.5 });
      bed('portal', state.progression.portalOpen && live ? 1 : 0, { at: CONFIG.PORTAL_POS, y: 3, ref: 7 });
      bed('static', live ? Math.pow(clamp(p.staticIntensity || 0, 0, 1), 1.3) : 0, { outside: false, time: 0.05 });
      if (!live || state.progression.activeLore) return;

      nextOmen -= step;
      if (nextOmen <= 0) {
        nextOmen = between(11, 30) * (1 - corruption * 0.45);
        omen(corruption);
      }

      const health = p.health / p.maxHealth;
      const sanity = p.sanity / p.maxSanity;
      const stress = Math.max(smooth(0.6, 0.1, health), smooth(0.6, 0.15, sanity) * 0.8, smooth(84, 150, p.heartbeatRate || 62), (p.staticIntensity || 0) * 0.7);
      heartIn -= step;
      if (heartIn <= 0) {
        heartIn = 60 / clamp(p.heartbeatRate || 62, 48, 170);
        if (stress > 0.1) play('heart', { gain: 0.35 + stress * 1.3, wet: 0 });
      }

      const winded = Math.max(smooth(0.6, 0.12, p.stamina / p.maxStamina), stress > 0.55 ? stress * 0.7 : 0);
      breathIn -= step;
      if (breathIn <= 0) {
        if (winded > 0.08) {
          play(breathInNext ? 'breathIn' : 'breathOut', { gain: 0.35 + winded * 1.25, rate: 0.92 + winded * 0.22, wet: 0.08 });
          breathInNext = !breathInNext;
        }
        breathIn = 1.05 - winded * 0.5;
      }
    } catch {
      // Audio must never interrupt the simulation
    }
  }

  // --- Cues -----------------------------------------------------------------

  const cues = {
    'player:footstep': (d) => {
      const crouch = lastState?.player.isCrouching;
      play(d?.surface === 'wood' ? 'stepWood' : 'stepDirt', {
        gain: d?.sprinting ? 1.5 : crouch ? 0.4 : 0.9,
        rate: d?.sprinting ? 1.07 : crouch ? 0.92 : 1,
        wet: d?.surface === 'wood' ? 0.4 : 0.1,
      });
    },
    'flashlight:toggle': (d) => play(d?.on ? 'switchOn' : 'switchOff', { wet: 0.12 }),
    'weapon:swing': () => play('swing', { wet: 0.1 }),
    'weapon:hit': (d) => play('hit', { wet: 0.35, gain: d?.result?.parried ? 1.2 : 1 }) && d?.result?.parried && play('metal', { gain: 1.6, rate: 1.2 }),
    'weapon:broken': () => play('broken', { wet: 0.4, delay: 0.03 }),
    'item:pickup': (d) => {
      const kind = d?.type || d?.kind;
      if (kind === 'shard') play('shard', { wet: 0.6 });
      else if (kind === 'whetstone') play('sharpen', { wet: 0.3 });
      else if (kind === 'weapon') play('metal', { wet: 0.4 });
      else if (kind === 'pocket') {
        play('rustle', { wet: 0.2 });
        if (d.kind === 'music') play('windup', { delay: 0.3, wet: 0.2 });
        else if (d.kind === 'bottle') play('tap', { delay: 0.12, wet: 0.2, rate: 1.7, gain: 0.5 });
      } else {
        play('rustle', { wet: 0.2 });
        play('switchOn', { delay: 0.24, wet: 0.2, rate: 0.85 });
      }
    },
    'player:damage': () => play('wound', { wet: 0.15 }),
    'void:pulse': () => play('pulse', { wet: 0.7 }),
    'void:phase': () => play('rupture', { outside: true, wet: 0.5 }),
    'portal:opened': () => play('portalOpen', { at: CONFIG.PORTAL_POS, y: 3, ref: 40 }),
    'lore:open': () => play('paper'),
    'lore:close': () => play('paper', { gain: 0.6, rate: 1.1 }),
    'game:gameover': () => play('rupture', { rate: 0.6, gain: 0.8 }),
    'item:use': (d) => {
      if (!d?.ok) return;
      if (d.item === 'bandage') play('bag', { wet: 0.1 });
      else if (d.item === 'pills') play('rustle', { wet: 0.1, rate: 1.5 }) && play('breathOut', { delay: 0.7, gain: 2, wet: 0.1 });
      else if (d.item === 'bottle' || d.item === 'flare') play('swing', { wet: 0.1, rate: 0.9 });
    },
    'item:break': (d) => play('glass', { at: d, y: 0.2, ref: 9 }),
    'flare:lit': (d) => {
      play('ignite', { at: d, y: 0.2, ref: 4 });
      flareAt = { x: d.x, z: d.z };
      flareLeft = d.seconds;
    },
    'music:start': () => {
      play('windup', { wet: 0.15 });
      play('musicBox', { delay: 0.45, wet: 0.7, tag: 'music', rate: 0.97 });
    },
    'memory:lost': () => play('whisper', { wet: 0.6, gain: 1.2, rate: 0.85 }),
    'creature:spotted': (c) => c.type === 'slender' && play('presence', { at: c, ref: 9, gain: 0.8 }),
    'creature:flinch': (c) => play('growl', { at: c, y: 0.8, ref: 6, rate: 1.25, gain: 0.8 }),
    'creature:blink': (c) => c.distanceToPlayer < 40 && play('snap', { at: { x: c.x, z: c.z }, y: 0.3, ref: 5, gain: 0.7 }),
    'creature:held': (d) => play('hit', { at: d, ref: 7 }) && play('scream', { at: d, ref: 7, rate: 0.8, delay: 0.1 }),
    'creature:remember': () => play('breathIn', { wet: 0.3, gain: 2 }),
    'siren:call': (c) => {
      silence((v) => v.tag === c.id, 0.05);
      play('siren', { at: c, y: 7, ref: 40, gain: 1.25, follow: true, tag: c.id });
      sirenRest = 30;
    },
    'cabin:knock': (d) => play('knock', { at: d, y: 1.4, ref: 3.5 }),
    scare: (d) => play(d.sound, { gain: d.gain, rate: d.rate, delay: d.delay, y: d.y, ref: d.sound === 'bark' ? 9 : d.sound === 'whisper' ? 1.6 : 4, wet: 0.35, at: d.x === undefined ? undefined : { x: d.x, z: d.z } }),
    'game:wake': () => {
      minds.clear();
      nextOmen = 14;
      flareLeft = 0;
      play('panic', { wet: 0.15 });
    },
    'game:restart': () => {
      minds.clear();
      flareLeft = 0;
      nextOmen = 9;
      sirenRest = 6;
    },
  };
  for (const [ev, fn] of Object.entries(cues)) {
    const off = eventBus?.on?.(ev, fn);
    if (off) unsubscribers.push(off);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    unsubscribers.forEach((off) => off());
    worker?.terminate();
    ctx?.close?.().catch?.(() => {});
    ctx = null;
    bus = null;
  }

  /** For automated checks: what is loaded and what is sounding right now. */
  function inspect() {
    return { output: loudnessNow(), ready: bank.size, rendering: Boolean(worker) || recorded < 0, recorded, context: ctx?.state ?? 'none', voices: voices.map((v) => v.name), heard: Object.fromEntries(heard), beds: Object.fromEntries([...beds].map(([k, b]) => [k, +b.last.toFixed(3)])) };
  }

  /** Torches that crackle: [{ x, z }] */
  function setFlames(list) {
    flames = list;
  }

  return { init, update, setMuted, setVolume, setFlames, dispose, inspect };
}
