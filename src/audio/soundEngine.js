/**
 * Procedural Web Audio API sound engine for ECOS DO VAZIO.
 * Zero external audio files — 100% synthesized ambience, drones, heartbeat, static, and SFX.
 */

const MASTER_ACTIVE_GAIN = 0.7;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Generates reusable noise buffers (white, pink, brown) once during init.
 */
function createNoiseBuffer(ctx, type, durationSec) {
  const sampleRate = ctx.sampleRate || 44100;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'white') {
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  } else if (type === 'pink') {
    // Paul Kellet pink noise approximation
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
      data[i] = clamp(sample, -1, 1);
    }
  } else {
    // Brown noise with soft leaky integration
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = clamp(lastOut * 3.2, -1, 1);
    }
  }

  return buffer;
}

/**
 * Generates a short dark forest / void cavern impulse response for subtle reverb.
 */
function createCaveImpulse(ctx, durationSec = 1.6, decay = 2.6) {
  const sampleRate = ctx.sampleRate || 44100;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const channel = buffer.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay);
      const raw = (Math.random() * 2 - 1) * env;
      // Gentle darkening over time
      lp = lp * 0.58 + raw * 0.42;
      channel[i] = lp * 0.65;
    }
  }
  return buffer;
}

export function createSoundEngine(eventBus) {
  let ctx = null;
  let ready = false;
  let disposed = false;
  let muted = false;

  // Bus nodes
  let masterGain = null;
  let compressor = null;
  let reverbNode = null;
  let reverbSend = null;

  // Shared buffers
  let whiteBuf = null;
  let pinkBuf = null;
  let brownBuf = null;

  // Continuous bed nodes
  const loopingSources = [];
  let windFilter = null;
  let windGain = null;
  let windRumbleFilter = null;
  let windRumbleGain = null;

  let droneOscA = null;
  let droneOscB = null;
  let droneOscSub = null;
  let droneFilter = null;
  let droneGain = null;

  let staticGain = null;
  let staticFilter = null;
  let humOsc = null;
  let humGain = null;

  // Dynamic simulation state
  let heartbeatTimer = 0.6;
  let currentWindGain = 0;
  let currentDroneGain = 0;
  let currentStaticGain = 0;
  let currentHumGain = 0;

  const listeners = [];

  function subscribe(event, fn) {
    if (!eventBus || typeof eventBus.on !== 'function') return;
    eventBus.on(event, fn);
    listeners.push([event, fn]);
  }

  function isAudioReady() {
    return ready && !disposed && ctx && ctx.state !== 'closed';
  }

  function safeTime() {
    return ctx ? ctx.currentTime : 0;
  }

  function init() {
    if (disposed) return;

    try {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        ctx = new AudioCtx();
      }

      if (ctx.state === 'suspended') {
        const resumePromise = ctx.resume();
        if (resumePromise && typeof resumePromise.catch === 'function') {
          resumePromise.catch(() => {});
        }
      }

      if (ready) return;

      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.22;

      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : MASTER_ACTIVE_GAIN;

      masterGain.connect(compressor);
      compressor.connect(ctx.destination);

      // Subtle atmospheric reverb send
      reverbNode = ctx.createConvolver();
      reverbNode.buffer = createCaveImpulse(ctx, 1.7, 2.7);
      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.3;
      reverbSend.connect(reverbNode);
      reverbNode.connect(masterGain);

      // Reusable noise buffers
      whiteBuf = createNoiseBuffer(ctx, 'white', 2.0);
      pinkBuf = createNoiseBuffer(ctx, 'pink', 4.0);
      brownBuf = createNoiseBuffer(ctx, 'brown', 4.0);

      // --- 1. Forest Night Wind Bed ---
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = pinkBuf;
      windSrc.loop = true;

      windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 320;
      windFilter.Q.value = 1.65;

      windGain = ctx.createGain();
      windGain.gain.value = 0.001;

      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(masterGain);
      windSrc.start();
      loopingSources.push(windSrc);

      // Secondary low canopy rumble
      const rumbleSrc = ctx.createBufferSource();
      rumbleSrc.buffer = brownBuf;
      rumbleSrc.loop = true;

      windRumbleFilter = ctx.createBiquadFilter();
      windRumbleFilter.type = 'lowpass';
      windRumbleFilter.frequency.value = 140;

      windRumbleGain = ctx.createGain();
      windRumbleGain.gain.value = 0.001;

      rumbleSrc.connect(windRumbleFilter);
      windRumbleFilter.connect(windRumbleGain);
      windRumbleGain.connect(masterGain);
      rumbleSrc.start();
      loopingSources.push(rumbleSrc);

      // --- 2. Void Sub-Bass Drone ---
      droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 95;
      droneFilter.Q.value = 2.1;

      droneGain = ctx.createGain();
      droneGain.gain.value = 0;

      droneOscA = ctx.createOscillator();
      droneOscA.type = 'sawtooth';
      droneOscA.frequency.value = 41.2; // E1

      droneOscB = ctx.createOscillator();
      droneOscB.type = 'triangle';
      droneOscB.frequency.value = 41.78; // eerie slow beating detune

      droneOscSub = ctx.createOscillator();
      droneOscSub.type = 'sine';
      droneOscSub.frequency.value = 61.74; // B1 dark fifth

      const droneMixA = ctx.createGain();
      droneMixA.gain.value = 0.35;
      const droneMixB = ctx.createGain();
      droneMixB.gain.value = 0.45;
      const droneMixSub = ctx.createGain();
      droneMixSub.gain.value = 0.25;

      droneOscA.connect(droneMixA);
      droneOscB.connect(droneMixB);
      droneOscSub.connect(droneMixSub);
      droneMixA.connect(droneFilter);
      droneMixB.connect(droneFilter);
      droneMixSub.connect(droneFilter);
      droneFilter.connect(droneGain);
      droneGain.connect(masterGain);

      droneOscA.start();
      droneOscB.start();
      droneOscSub.start();
      loopingSources.push(droneOscA, droneOscB, droneOscSub);

      // --- 3. VHS / Radio Static Crackle ---
      const staticSrc = ctx.createBufferSource();
      staticSrc.buffer = whiteBuf;
      staticSrc.loop = true;

      const staticHp = ctx.createBiquadFilter();
      staticHp.type = 'highpass';
      staticHp.frequency.value = 720;

      staticFilter = ctx.createBiquadFilter();
      staticFilter.type = 'bandpass';
      staticFilter.frequency.value = 2350;
      staticFilter.Q.value = 0.85;

      staticGain = ctx.createGain();
      staticGain.gain.value = 0;

      staticSrc.connect(staticHp);
      staticHp.connect(staticFilter);
      staticFilter.connect(staticGain);
      staticGain.connect(masterGain);
      staticSrc.start();
      loopingSources.push(staticSrc);

      // Subtle CRT/radio mains hum scaled with static
      humOsc = ctx.createOscillator();
      humOsc.type = 'sawtooth';
      humOsc.frequency.value = 60;
      const humLp = ctx.createBiquadFilter();
      humLp.type = 'lowpass';
      humLp.frequency.value = 180;
      humGain = ctx.createGain();
      humGain.gain.value = 0;

      humOsc.connect(humLp);
      humLp.connect(humGain);
      humGain.connect(masterGain);
      humOsc.start();
      loopingSources.push(humOsc);

      ready = true;
    } catch {
      // Headless or audio-restricted environments must never throw.
      ready = false;
    }
  }

  function setMuted(nextMuted) {
    muted = Boolean(nextMuted);
    if (!isAudioReady() || !masterGain) return;
    try {
      const now = safeTime();
      const target = muted ? 0 : MASTER_ACTIVE_GAIN;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(target, now + 0.14);
    } catch {
      // Ignore scheduling errors on unavailable contexts.
    }
  }

  // --- Synthesized One-Shots ---

  function triggerHeartbeat(intensity) {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();
      const amp = clamp(intensity, 0.08, 0.72);

      // First deeper thump ("lub")
      const osc1 = ctx.createOscillator();
      const g1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(72, now);
      osc1.frequency.exponentialRampToValueAtTime(34, now + 0.13);
      g1.gain.setValueAtTime(0.0001, now);
      g1.gain.linearRampToValueAtTime(amp, now + 0.015);
      g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
      osc1.connect(g1);
      g1.connect(masterGain);
      osc1.start(now);
      osc1.stop(now + 0.21);

      // Second tighter thump ("dub")
      const t2 = now + 0.19;
      const osc2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(58, t2);
      osc2.frequency.exponentialRampToValueAtTime(29, t2 + 0.11);
      g2.gain.setValueAtTime(0.0001, t2);
      g2.gain.linearRampToValueAtTime(amp * 0.68, t2 + 0.014);
      g2.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.16);
      osc2.connect(g2);
      g2.connect(masterGain);
      osc2.start(t2);
      osc2.stop(t2 + 0.18);
    } catch {}
  }

  function playFootstep(data) {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();
      const isWood = data?.surface === 'wood';
      const sprinting = Boolean(data?.sprinting);
      const vol = sprinting ? 0.22 : 0.13;
      const jitter = 0.88 + Math.random() * 0.24;

      if (isWood) {
        // Hollow wooden cabin plank thump
        const body = ctx.createOscillator();
        const bodyGain = ctx.createGain();
        body.type = 'triangle';
        body.frequency.setValueAtTime(118 * jitter, now);
        body.frequency.exponentialRampToValueAtTime(62 * jitter, now + 0.09);
        bodyGain.gain.setValueAtTime(0.0001, now);
        bodyGain.gain.linearRampToValueAtTime(vol * 1.15, now + 0.006);
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        body.connect(bodyGain);
        bodyGain.connect(masterGain);
        body.start(now);
        body.stop(now + 0.14);

        const knock = ctx.createBufferSource();
        knock.buffer = brownBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 260 * jitter;
        bp.Q.value = 2.6;
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.0001, now);
        ng.gain.linearRampToValueAtTime(vol * 0.9, now + 0.005);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
        knock.connect(bp);
        bp.connect(ng);
        ng.connect(masterGain);
        knock.start(now, Math.random() * 2.5, 0.09);
      } else {
        // Crunchy dirt / dried leaves step
        const crunch = ctx.createBufferSource();
        crunch.buffer = pinkBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime((sprinting ? 1280 : 980) * jitter, now);
        bp.frequency.exponentialRampToValueAtTime(420 * jitter, now + 0.09);
        bp.Q.value = 1.1;

        const cg = ctx.createGain();
        cg.gain.setValueAtTime(0.0001, now);
        cg.gain.linearRampToValueAtTime(vol * 1.05, now + 0.01);
        cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
        crunch.connect(bp);
        bp.connect(cg);
        cg.connect(masterGain);
        crunch.start(now, Math.random() * 2.5, 0.13);

        // Soft soil weight
        const thud = ctx.createOscillator();
        const tg = ctx.createGain();
        thud.type = 'sine';
        thud.frequency.setValueAtTime(84 * jitter, now);
        thud.frequency.exponentialRampToValueAtTime(42 * jitter, now + 0.06);
        tg.gain.setValueAtTime(0.0001, now);
        tg.gain.linearRampToValueAtTime(vol * 0.55, now + 0.007);
        tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        thud.connect(tg);
        tg.connect(masterGain);
        thud.start(now);
        thud.stop(now + 0.09);
      }
    } catch {}
  }

  function playFlashlightToggle(data) {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();
      const turningOn = data?.on !== undefined ? Boolean(data.on) : true;
      const offsets = [0, 0.032];
      const freqs = turningOn ? [2400, 3450] : [2950, 2100];

      for (let i = 0; i < 2; i++) {
        const t = now + offsets[i];
        // Crisp plastic/metal click transient
        const src = ctx.createBufferSource();
        src.buffer = whiteBuf;
        const hp = ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.value = freqs[i];
        hp.Q.value = 3.2;

        const g = ctx.createGain();
        const peak = i === 0 ? 0.18 : 0.24;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.024);

        src.connect(hp);
        hp.connect(g);
        g.connect(masterGain);
        src.start(t, Math.random() * 1.2, 0.03);
      }
    } catch {}
  }

  function playWeaponSwing() {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();
      const src = ctx.createBufferSource();
      src.buffer = pinkBuf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1150, now);
      bp.frequency.exponentialRampToValueAtTime(270, now + 0.2);
      bp.Q.value = 1.85;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.28, now + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.23);

      src.connect(bp);
      bp.connect(g);
      g.connect(masterGain);
      src.start(now, Math.random() * 2.0, 0.26);
    } catch {}
  }

  function playWeaponHit(data) {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();
      const parried = Boolean(data?.parried || data?.result?.parried);

      // Meaty crunch noise burst
      const noise = ctx.createBufferSource();
      noise.buffer = whiteBuf;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(parried ? 3200 : 1850, now);
      lp.frequency.exponentialRampToValueAtTime(320, now + 0.22);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(parried ? 0.36 : 0.32, now + 0.008);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      noise.connect(lp);
      lp.connect(ng);
      ng.connect(masterGain);
      noise.start(now, Math.random(), 0.26);

      // Heavy sub impact
      const sub = ctx.createOscillator();
      const sg = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(parried ? 145 : 120, now);
      sub.frequency.exponentialRampToValueAtTime(34, now + 0.2);
      sg.gain.setValueAtTime(0.0001, now);
      sg.gain.linearRampToValueAtTime(0.42, now + 0.006);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      sub.connect(sg);
      sg.connect(masterGain);
      sub.start(now);
      sub.stop(now + 0.26);

      // Recoil shriek from creature
      const shriek = ctx.createOscillator();
      const shriekGain = ctx.createGain();
      const shriekFilter = ctx.createBiquadFilter();
      shriek.type = 'sawtooth';
      shriek.frequency.setValueAtTime(520, now + 0.02);
      shriek.frequency.exponentialRampToValueAtTime(parried ? 1320 : 940, now + 0.09);
      shriek.frequency.exponentialRampToValueAtTime(280, now + 0.38);
      shriekFilter.type = 'bandpass';
      shriekFilter.frequency.setValueAtTime(980, now + 0.02);
      shriekFilter.Q.value = 3.5;
      shriekGain.gain.setValueAtTime(0.0001, now + 0.01);
      shriekGain.gain.linearRampToValueAtTime(0.16, now + 0.05);
      shriekGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      shriek.connect(shriekFilter);
      shriekFilter.connect(shriekGain);
      shriekGain.connect(masterGain);
      shriekGain.connect(reverbSend);
      shriek.start(now + 0.01);
      shriek.stop(now + 0.45);

      // Bright metallic clang on parry counter-hit
      if (parried) {
        const clangFreqs = [1180, 1785, 2610];
        for (let i = 0; i < clangFreqs.length; i++) {
          const osc = ctx.createOscillator();
          const cg = ctx.createGain();
          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(clangFreqs[i], now);
          osc.frequency.exponentialRampToValueAtTime(clangFreqs[i] * 0.96, now + 0.72);
          cg.gain.setValueAtTime(0.0001, now);
          cg.gain.linearRampToValueAtTime(0.16 / (i + 1), now + 0.004);
          cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.72 - i * 0.14);
          osc.connect(cg);
          cg.connect(masterGain);
          cg.connect(reverbSend);
          osc.start(now);
          osc.stop(now + 0.76);
        }
      }
    } catch {}
  }

  function playWeaponBroken() {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();

      // Shatter crunch
      const noise = ctx.createBufferSource();
      noise.buffer = whiteBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1100;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(0.32, now + 0.005);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      noise.connect(hp);
      hp.connect(ng);
      ng.connect(masterGain);
      noise.start(now, Math.random() * 0.8, 0.36);

      // Staggered metallic steel shards ringing out
      const freqs = [1640, 2190, 2780, 3420, 4120, 920];
      for (let i = 0; i < freqs.length; i++) {
        const delay = i * 0.032 + Math.random() * 0.015;
        const t = now + delay;
        const dur = i === 5 ? 1.15 : 0.45 + Math.random() * 0.25;
        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = i === 5 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freqs[i], t);
        osc.frequency.exponentialRampToValueAtTime(freqs[i] * 0.88, t + dur);
        og.gain.setValueAtTime(0.0001, t);
        og.gain.linearRampToValueAtTime(i === 5 ? 0.22 : 0.11, t + 0.004);
        og.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(og);
        og.connect(masterGain);
        og.connect(reverbSend);
        osc.start(t);
        osc.stop(t + dur + 0.04);
      }
    } catch {}
  }

  function playItemPickup(data) {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();
      const rawKind = data?.kind || data?.type || '';
      const id = data?.id || '';
      const isShard = rawKind === 'shard' || rawKind === 'artifact' || String(id).startsWith('shard_');
      const isWhetstone = rawKind === 'whetstone' || String(id).includes('whetstone');

      if (isShard) {
        // Ethereal harmonic minor-add9 chord for Artifact Shards
        const notes = [293.66, 440.0, 523.25, 659.25, 880.0]; // D4 A4 C5 E5 A5
        for (let i = 0; i < notes.length; i++) {
          const t = now + i * 0.045;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(notes[i], t);
          osc.frequency.exponentialRampToValueAtTime(notes[i] * 1.006, t + 1.85);
          const peak = i < 2 ? 0.14 : 0.09;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(peak, t + 0.06);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 1.95);
          osc.connect(g);
          g.connect(masterGain);
          g.connect(reverbSend);
          osc.start(t);
          osc.stop(t + 2.02);
        }

        // Low resonant foundation swell
        const bass = ctx.createOscillator();
        const bg = ctx.createGain();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(146.83, now);
        bass.frequency.exponentialRampToValueAtTime(73.42, now + 1.3);
        bg.gain.setValueAtTime(0.0001, now);
        bg.gain.linearRampToValueAtTime(0.22, now + 0.09);
        bg.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
        bass.connect(bg);
        bg.connect(masterGain);
        bass.start(now);
        bass.stop(now + 1.46);
      } else if (isWhetstone) {
        // Metallic sharpening scrape + reassuring warm chime
        const scrape = ctx.createBufferSource();
        scrape.buffer = pinkBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1400, now);
        bp.frequency.exponentialRampToValueAtTime(3400, now + 0.22);
        bp.Q.value = 4.2;
        const sg = ctx.createGain();
        sg.gain.setValueAtTime(0.0001, now);
        sg.gain.linearRampToValueAtTime(0.18, now + 0.03);
        sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
        scrape.connect(bp);
        bp.connect(sg);
        sg.connect(masterGain);
        scrape.start(now, Math.random() * 2.0, 0.3);

        const chime = ctx.createOscillator();
        const cg = ctx.createGain();
        chime.type = 'triangle';
        chime.frequency.setValueAtTime(587.33, now + 0.14);
        chime.frequency.setValueAtTime(880.0, now + 0.24);
        cg.gain.setValueAtTime(0.0001, now + 0.14);
        cg.gain.linearRampToValueAtTime(0.14, now + 0.16);
        cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
        chime.connect(cg);
        cg.connect(masterGain);
        cg.connect(reverbSend);
        chime.start(now + 0.14);
        chime.stop(now + 0.9);
      } else {
        // Mysterious two-tone resonant pickup chime
        const tones = [440, 659.25];
        for (let i = 0; i < tones.length; i++) {
          const t = now + i * 0.07;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(tones[i], t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(i === 0 ? 0.14 : 0.11, t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.72);
          osc.connect(g);
          g.connect(masterGain);
          g.connect(reverbSend);
          osc.start(t);
          osc.stop(t + 0.76);
        }
      }
    } catch {}
  }

  function playVoidPulse() {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();

      // Deep sonar ping sweep
      const ping = ctx.createOscillator();
      const pg = ctx.createGain();
      ping.type = 'sine';
      ping.frequency.setValueAtTime(760, now);
      ping.frequency.exponentialRampToValueAtTime(320, now + 0.65);
      ping.frequency.exponentialRampToValueAtTime(140, now + 1.8);
      pg.gain.setValueAtTime(0.0001, now);
      pg.gain.linearRampToValueAtTime(0.24, now + 0.025);
      pg.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
      ping.connect(pg);
      pg.connect(masterGain);
      pg.connect(reverbSend);
      ping.start(now);
      ping.stop(now + 1.95);

      // Sub echolocation wave
      const sub = ctx.createOscillator();
      const sg = ctx.createGain();
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(165, now);
      sub.frequency.exponentialRampToValueAtTime(48, now + 1.35);
      sg.gain.setValueAtTime(0.0001, now);
      sg.gain.linearRampToValueAtTime(0.32, now + 0.03);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      sub.connect(sg);
      sg.connect(masterGain);
      sub.start(now);
      sub.stop(now + 1.5);

      // Secondary ghost echo ping
      const echo = ctx.createOscillator();
      const eg = ctx.createGain();
      echo.type = 'sine';
      echo.frequency.setValueAtTime(1046.5, now + 0.36);
      echo.frequency.exponentialRampToValueAtTime(784, now + 1.5);
      eg.gain.setValueAtTime(0.0001, now + 0.36);
      eg.gain.linearRampToValueAtTime(0.075, now + 0.41);
      eg.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
      echo.connect(eg);
      eg.connect(reverbSend);
      echo.start(now + 0.36);
      echo.stop(now + 1.7);
    } catch {}
  }

  function playVoidPhase() {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();

      // Low brass/horn swell
      const hornFilter = ctx.createBiquadFilter();
      hornFilter.type = 'lowpass';
      hornFilter.frequency.setValueAtTime(140, now);
      hornFilter.frequency.exponentialRampToValueAtTime(760, now + 0.8);
      hornFilter.frequency.exponentialRampToValueAtTime(150, now + 3.2);
      const hornGain = ctx.createGain();
      hornGain.gain.setValueAtTime(0.0001, now);
      hornGain.gain.linearRampToValueAtTime(0.24, now + 0.55);
      hornGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
      hornFilter.connect(hornGain);
      hornGain.connect(masterGain);
      hornGain.connect(reverbSend);

      const brassFreqs = [65.41, 98.0, 130.81]; // C2 G2 C3
      for (let i = 0; i < brassFreqs.length; i++) {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(brassFreqs[i] * 0.995, now);
        osc.frequency.linearRampToValueAtTime(brassFreqs[i], now + 0.7);
        osc.connect(hornFilter);
        osc.start(now);
        osc.stop(now + 3.5);
      }

      // Dark cathedral bell toll partials
      const partials = [98.0, 196.0, 233.08, 293.66, 392.0];
      for (let i = 0; i < partials.length; i++) {
        const osc = ctx.createOscillator();
        const pg = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(partials[i], now);
        pg.gain.setValueAtTime(0.0001, now);
        pg.gain.linearRampToValueAtTime(0.18 / (i * 0.5 + 1), now + 0.015);
        pg.gain.exponentialRampToValueAtTime(0.0001, now + 3.6 - i * 0.35);
        osc.connect(pg);
        pg.connect(masterGain);
        pg.connect(reverbSend);
        osc.start(now);
        osc.stop(now + 3.8);
      }
    } catch {}
  }

  function playPortalOpened() {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();

      // Ethereal choir-like rising formant swell
      const choirFilter = ctx.createBiquadFilter();
      choirFilter.type = 'bandpass';
      choirFilter.frequency.setValueAtTime(340, now);
      choirFilter.frequency.exponentialRampToValueAtTime(1250, now + 2.4);
      choirFilter.frequency.exponentialRampToValueAtTime(680, now + 4.3);
      choirFilter.Q.value = 2.6;

      const choirGain = ctx.createGain();
      choirGain.gain.setValueAtTime(0.0001, now);
      choirGain.gain.linearRampToValueAtTime(0.28, now + 1.8);
      choirGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
      choirFilter.connect(choirGain);
      choirGain.connect(masterGain);
      choirGain.connect(reverbSend);

      const chord = [146.83, 220.0, 293.66, 349.23, 440.0, 523.25];
      for (let i = 0; i < chord.length; i++) {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? 'sawtooth' : 'triangle';
        const detune = (i - 2.5) * 4.5;
        osc.frequency.setValueAtTime(chord[i] * 0.96, now);
        osc.frequency.exponentialRampToValueAtTime(chord[i], now + 2.0);
        osc.detune.value = detune;
        osc.connect(choirFilter);
        osc.start(now);
        osc.stop(now + 4.5);
      }

      // Abyssal rumble underneath
      const rumble = ctx.createBufferSource();
      rumble.buffer = brownBuf;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(65, now);
      lp.frequency.exponentialRampToValueAtTime(220, now + 2.0);
      lp.frequency.exponentialRampToValueAtTime(80, now + 4.2);
      const rg = ctx.createGain();
      rg.gain.setValueAtTime(0.0001, now);
      rg.gain.linearRampToValueAtTime(0.45, now + 0.9);
      rg.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
      rumble.connect(lp);
      lp.connect(rg);
      rg.connect(masterGain);
      rumble.start(now, 0, 4.45);
    } catch {}
  }

  function playPlayerDamage() {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();

      // Visceral crunch
      const crunch = ctx.createBufferSource();
      crunch.buffer = whiteBuf;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2400, now);
      lp.frequency.exponentialRampToValueAtTime(210, now + 0.28);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.0001, now);
      cg.gain.linearRampToValueAtTime(0.42, now + 0.008);
      cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      crunch.connect(lp);
      lp.connect(cg);
      cg.connect(masterGain);
      crunch.start(now, Math.random() * 0.8, 0.32);

      // Deep sub gut punch
      const sub = ctx.createOscillator();
      const sg = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(118, now);
      sub.frequency.exponentialRampToValueAtTime(26, now + 0.28);
      sg.gain.setValueAtTime(0.0001, now);
      sg.gain.linearRampToValueAtTime(0.55, now + 0.007);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      sub.connect(sg);
      sg.connect(masterGain);
      sub.start(now);
      sub.stop(now + 0.36);

      // Brief shock ringing
      const ring = ctx.createOscillator();
      const rg = ctx.createGain();
      ring.type = 'sine';
      ring.frequency.setValueAtTime(2950, now);
      rg.gain.setValueAtTime(0.0001, now);
      rg.gain.linearRampToValueAtTime(0.045, now + 0.04);
      rg.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
      ring.connect(rg);
      rg.connect(masterGain);
      ring.start(now);
      ring.stop(now + 0.75);
    } catch {}
  }

  function playPaperRustle(opening) {
    if (!isAudioReady()) return;
    try {
      const now = safeTime();
      const bursts = opening ? [0, 0.08] : [0, 0.055];
      for (let i = 0; i < bursts.length; i++) {
        const t = now + bursts[i];
        const src = ctx.createBufferSource();
        src.buffer = pinkBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(opening ? 1850 + i * 500 : 2100 - i * 450, t);
        bp.Q.value = 1.4;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(i === 0 ? 0.14 : 0.09, t + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
        src.connect(bp);
        bp.connect(g);
        g.connect(masterGain);
        src.start(t, Math.random() * 2.5, 0.16);
      }
    } catch {}
  }

  // Subscribe eventBus cues
  subscribe('player:footstep', playFootstep);
  subscribe('flashlight:toggle', playFlashlightToggle);
  subscribe('weapon:swing', playWeaponSwing);
  subscribe('weapon:hit', playWeaponHit);
  subscribe('weapon:broken', playWeaponBroken);
  subscribe('item:pickup', playItemPickup);
  subscribe('void:pulse', playVoidPulse);
  subscribe('void:phase', playVoidPhase);
  subscribe('portal:opened', playPortalOpened);
  subscribe('player:damage', playPlayerDamage);
  subscribe('lore:open', () => playPaperRustle(true));
  subscribe('lore:close', () => playPaperRustle(false));

  function update(dt, elapsed, state) {
    if (!isAudioReady() || !state) return;

    try {
      const safeDt = clamp(dt || 0.016, 0.001, 0.1);
      const t = elapsed || 0;
      const screen = state.screen || 'title';
      const isPlaying = screen === 'playing';
      const corruption = clamp(state.progression?.voidCorruption ?? 0, 0, 1);
      const portalOpen = Boolean(state.progression?.portalOpen);
      const staticLvl = isPlaying ? clamp(state.player?.staticIntensity ?? 0, 0, 1) : 0;
      const healthRatio = clamp((state.player?.health ?? 100) / Math.max(1, state.player?.maxHealth ?? 100), 0, 1);
      const sanityRatio = clamp((state.player?.sanity ?? 100) / Math.max(1, state.player?.maxSanity ?? 100), 0, 1);
      const bpm = clamp(state.player?.heartbeatRate ?? 62, 42, 185);

      const smooth = 1 - Math.exp(-safeDt * 4.0);

      // Wind modulation
      const windSwell = 0.5 + 0.5 * Math.sin(t * 0.23) * Math.sin(t * 0.09 + 1.2);
      const windGust = 0.5 + 0.5 * Math.sin(t * 0.61 + 0.7);
      const screenWindScale = screen === 'paused' ? 0.35 : screen === 'title' ? 0.65 : 1.0;
      const targetWind = (0.08 + windSwell * 0.09 + corruption * 0.07) * screenWindScale;
      currentWindGain = lerp(currentWindGain, targetWind, smooth);

      if (windGain && windFilter && windRumbleGain && windRumbleFilter) {
        const now = safeTime();
        windGain.gain.setValueAtTime(currentWindGain, now);
        windFilter.frequency.setValueAtTime(240 + windSwell * 220 + windGust * 110 + corruption * 160, now);
        windRumbleGain.gain.setValueAtTime(currentWindGain * (0.95 + corruption * 0.5), now);
        windRumbleFilter.frequency.setValueAtTime(115 + corruption * 85 + windSwell * 35, now);
      }

      // Void sub-bass drone fades in as voidCorruption climbs 0 -> 1
      const droneCurve = Math.pow(corruption, 1.15);
      const portalBoost = portalOpen ? 0.14 : 0;
      const screenDroneScale = screen === 'paused' ? 0.3 : screen === 'title' ? 0.25 : 1.0;
      const targetDrone = clamp((0.02 + droneCurve * 0.28 + portalBoost) * screenDroneScale, 0, 0.38);
      currentDroneGain = lerp(currentDroneGain, targetDrone, smooth * 0.75);

      if (droneGain && droneFilter && droneOscA && droneOscB) {
        const now = safeTime();
        droneGain.gain.setValueAtTime(currentDroneGain, now);
        droneFilter.frequency.setValueAtTime(80 + corruption * 175 + (portalOpen ? 65 : 0) + Math.sin(t * 0.31) * 18, now);
        droneOscB.frequency.setValueAtTime(41.6 + corruption * 0.75 + Math.sin(t * 0.17) * 0.18, now);
      }

      // VHS / radio static scaled by state.player.staticIntensity
      const crackle = 0.78 + 0.22 * Math.sin(t * 27.3) * Math.sin(t * 11.7);
      const targetStatic = staticLvl * 0.16 * crackle;
      currentStaticGain = lerp(currentStaticGain, targetStatic, 1 - Math.exp(-safeDt * 10.0));
      const targetHum = staticLvl > 0.04 ? staticLvl * 0.055 : 0;
      currentHumGain = lerp(currentHumGain, targetHum, 1 - Math.exp(-safeDt * 7.0));

      if (staticGain && staticFilter && humGain) {
        const now = safeTime();
        staticGain.gain.setValueAtTime(currentStaticGain, now);
        staticFilter.frequency.setValueAtTime(1950 + Math.sin(t * 8.4) * 550, now);
        humGain.gain.setValueAtTime(currentHumGain, now);
      }

      // Heartbeat thump-thump scaled by BPM, low health/sanity, and threat
      if (isPlaying) {
        const stressFromHealth = clamp((0.78 - healthRatio) / 0.78, 0, 1);
        const stressFromSanity = clamp((0.78 - sanityRatio) / 0.78, 0, 1);
        const stressFromBpm = clamp((bpm - 68) / 85, 0, 1);
        const stress = Math.max(stressFromHealth, stressFromSanity * 0.9, stressFromBpm, staticLvl * 0.8);

        const beatInterval = 60 / bpm;
        heartbeatTimer -= safeDt;
        if (heartbeatTimer <= 0) {
          heartbeatTimer = beatInterval;
          if (stress > 0.08) {
            triggerHeartbeat(0.1 + stress * 0.45);
          }
        }
      } else {
        heartbeatTimer = 0.5;
      }
    } catch {
      // Never allow audio frame updates to break the simulation loop.
    }
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    ready = false;

    for (let i = 0; i < listeners.length; i++) {
      const [event, fn] = listeners[i];
      if (eventBus && typeof eventBus.off === 'function') {
        eventBus.off(event, fn);
      }
    }
    listeners.length = 0;

    for (let i = 0; i < loopingSources.length; i++) {
      try {
        loopingSources[i].stop();
        loopingSources[i].disconnect();
      } catch {}
    }
    loopingSources.length = 0;

    if (ctx) {
      try {
        const closePromise = ctx.close();
        if (closePromise && typeof closePromise.catch === 'function') {
          closePromise.catch(() => {});
        }
      } catch {}
      ctx = null;
    }
  }

  return {
    init,
    update,
    setMuted,
    dispose,
  };
}
