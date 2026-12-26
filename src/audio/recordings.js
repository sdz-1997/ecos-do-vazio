import { loudness } from './dsp.js';

/**
 * Field recordings (CC0, credited in src/assets/CREDITS.md), cut by tools/build-audio.py.
 * They replace the synthesised take of the same name; if one fails to load, the
 * synthesised version, where there is one, is rendered instead.
 */
const files = import.meta.glob('../assets/audio/*.mp3', { eager: true, query: '?url', import: 'default' });
/** Loops and, for the ones with a pulse, how long a bar lasts: the seam has to fall on it. */
const LOOPS = { wind: 0, night: 0, fire: 0, fizz: 0, dread: 0, chase: 1.6 };

const takes = Object.entries(files).map(([path, url]) => {
  const [, name, index] = path.match(/([A-Za-z]+)-(\d+)\.mp3$/);
  return { name, index: Number(index), url };
});

export const RECORDED = [...new Set(takes.map((t) => t.name))];

/** MP3 adds silence at both ends, so loops are rebuilt here: trim, then fold the tail into the head. */
function seamless(x, rate, bar) {
  const trim = Math.floor(rate * 0.08);
  const body = x.subarray(trim, x.length - trim);
  const k = Math.floor(rate * 1.2);
  let n = body.length - k;
  if (bar) n = Math.round(Math.floor(n / (bar * rate)) * bar * rate);
  const out = body.slice(0, n);
  for (let i = 0; i < k; i++) {
    const a = (i / k) * (Math.PI / 2);
    out[i] = body[i] * Math.sin(a) + body[out.length + i] * Math.cos(a);
  }
  return out;
}

/** Decodes every take. `store` receives { name, index, channels, level }; `fail` a name to synthesise. */
export async function loadRecordings(rate, store, fail) {
  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const failed = new Set();
  await Promise.all(
    takes.map(async ({ name, index, url }) => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(String(res.status));
        const audio = await new Ctx(1, 1, rate).decodeAudioData(await res.arrayBuffer());
        let data = audio.getChannelData(0);
        if (name in LOOPS) data = seamless(data, rate, LOOPS[name]);
        store({ name, index, channels: [data], level: loudness(data) });
      } catch {
        failed.add(name);
      }
    })
  );
  for (const name of failed) fail(name);
}
