import { RECIPES, loudness } from './dsp.js';

// Renders every sound nobody recorded, in the order they are first needed, and hands them over as they finish
self.onmessage = ({ data: skip }) => {
  for (const [name, make] of Object.entries(RECIPES)) if (!skip.includes(name)) render(name, make);
  self.postMessage({ done: true });
};

function render(name, make) {
  make().forEach((take, index) => {
    const channels = take instanceof Float32Array ? [take] : take;
    const level = Math.max(...channels.map(loudness));
    self.postMessage({ name, index, channels, level }, channels.map((c) => c.buffer));
  });
}
