import { RECIPES, loudness } from './dsp.js';

// Renders every sound once, in the order they are first needed, and hands them over as they finish
for (const [name, make] of Object.entries(RECIPES)) {
  make().forEach((take, index) => {
    const channels = take instanceof Float32Array ? [take] : take;
    const level = Math.max(...channels.map(loudness));
    self.postMessage({ name, index, channels, level }, channels.map((c) => c.buffer));
  });
}
self.postMessage({ done: true });
