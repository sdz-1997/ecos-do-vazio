import { rng } from '../audio/dsp.js';

/**
 * Lettering cut with a knife. Each glyph is a list of straight cuts on a 0..1 grid
 * ([x0, y0, x1, y1], y down) in the order a hand would make them; nobody carves a curve.
 */
const GLYPHS = {
  A: [0.86, [[0.42, 0, 0.0, 1], [0.44, 0.02, 0.86, 1], [0.16, 0.66, 0.72, 0.62]]],
  C: [0.7, [[0.66, 0.1, 0.3, 0.0], [0.32, 0.0, 0.02, 0.36], [0.02, 0.34, 0.06, 0.74], [0.04, 0.72, 0.34, 1.0], [0.3, 1.0, 0.7, 0.86]]],
  D: [0.74, [[0.06, 0, 0.04, 1], [0.0, 0.02, 0.46, 0.14], [0.44, 0.12, 0.74, 0.52], [0.74, 0.48, 0.42, 0.9], [0.46, 0.88, 0.0, 1.0]]],
  E: [0.62, [[0.05, 0, 0.03, 1], [0.0, 0.03, 0.6, 0.0], [0.03, 0.49, 0.48, 0.46], [0.0, 0.98, 0.62, 0.95]]],
  Ê: [0.62, [[0.05, 0, 0.03, 1], [0.0, 0.03, 0.6, 0.0], [0.03, 0.49, 0.48, 0.46], [0.0, 0.98, 0.62, 0.95], [0.12, -0.12, 0.32, -0.3], [0.3, -0.3, 0.52, -0.12]]],
  I: [0.12, [[0.07, 0, 0.05, 1]]],
  M: [0.96, [[0.08, 0.02, 0.0, 1], [0.08, 0.0, 0.48, 0.66], [0.46, 0.68, 0.86, 0.0], [0.86, 0.0, 0.96, 1]]],
  O: [0.8, [[0.4, 0.0, 0.0, 0.46], [0.0, 0.42, 0.38, 1.0], [0.34, 1.0, 0.8, 0.54], [0.8, 0.56, 0.38, 0.0]]],
  P: [0.64, [[0.05, 0, 0.03, 1], [0.0, 0.02, 0.62, 0.22], [0.64, 0.2, 0.04, 0.55]]],
  R: [0.72, [[0.05, 0, 0.03, 1], [0.0, 0.02, 0.64, 0.24], [0.66, 0.22, 0.04, 0.52], [0.1, 0.48, 0.72, 1.0]]],
  S: [0.66, [[0.64, 0.1, 0.24, 0.0], [0.26, 0.0, 0.03, 0.27], [0.02, 0.25, 0.64, 0.7], [0.66, 0.68, 0.34, 1.0], [0.38, 1.0, 0.0, 0.88]]],
  U: [0.76, [[0.02, 0, 0.06, 0.8], [0.04, 0.76, 0.36, 1.0], [0.32, 1.0, 0.72, 0.76], [0.7, 0.8, 0.76, 0.0]]],
  V: [0.84, [[0.0, 0, 0.42, 1], [0.84, 0.0, 0.4, 1]]],
  Z: [0.76, [[0.02, 0.04, 0.76, 0.0], [0.76, 0.0, 0.0, 0.98], [0.0, 0.98, 0.76, 0.93]]],
  ' ': [0.4, []],
};

/** One knife cut: deep in the middle, torn along the grain, with a lit lip and a shaded one. */
export function cut(g, r, x0, y0, x1, y1, width, tone = '#d8ccb0') {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const steps = Math.max(10, Math.round(len / 2.2));
  const bow = (r() - 0.5) * len * 0.035;
  const heavy = 0.16 + r() * 0.2; // the knife bites early, then slides out
  const left = [];
  const right = [];
  let a = r();
  let b = r();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const body = t < heavy ? Math.pow(t / heavy, 0.7) : Math.pow(1 - (t - heavy) / (1 - heavy), 0.62);
    a += (r() - 0.5) * 0.4 - (a - 0.5) * 0.2;
    b += (r() - 0.5) * 0.4 - (b - 0.5) * 0.2;
    const cx = x0 + dx * t + nx * bow * Math.sin(Math.PI * t);
    const cy = y0 + dy * t + ny * bow * Math.sin(Math.PI * t);
    const splinter = r() < 0.018 ? width * 0.7 * r() : 0;
    left.push([cx + nx * width * 0.5 * body * (0.75 + a * 0.5) + nx * splinter, cy + ny * width * 0.5 * body * (0.75 + a * 0.5) + ny * splinter]);
    right.push([cx - nx * width * 0.5 * body * (0.75 + b * 0.5), cy - ny * width * 0.5 * body * (0.75 + b * 0.5)]);
  }
  const trace = (pts, rest) => {
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    if (rest) for (let i = rest.length - 1; i >= 0; i--) g.lineTo(rest[i][0], rest[i][1]);
  };
  trace(left, right);
  g.closePath();
  g.fillStyle = tone;
  g.fill();
  // The far wall of the groove sits in shadow
  g.save();
  g.clip();
  const mid = left.map(([x, y], i) => [(x * 0.42 + right[i][0] * 0.58), (y * 0.42 + right[i][1] * 0.58)]);
  const shadeLeft = nx * 0.5 + ny < 0;
  trace(shadeLeft ? left : right, mid);
  g.closePath();
  g.fillStyle = 'rgba(38, 28, 18, 0.5)';
  g.fill();
  g.globalAlpha = 0.35;
  g.lineWidth = Math.max(0.6, width * 0.05);
  for (let k = 0; k < 4; k++) {
    const o = (r() - 0.5) * width * 0.7;
    g.beginPath();
    g.moveTo(x0 + nx * o, y0 + ny * o);
    g.lineTo(x1 + nx * (o + (r() - 0.5) * width * 0.3), y1 + ny * o);
    g.strokeStyle = k & 1 ? '#fff6dc' : '#1c140c';
    g.stroke();
  }
  g.restore();
}

/** Returns a canvas with the given lines carved into it; `size` is the letter height in CSS pixels. */
export function carve(lines, size, { seed = 7, tone, weight = 0.085, gap = 0.2, leading = 1.3 } = {}) {
  const r = rng(seed);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const width = (line) => [...line].reduce((w, ch) => w + ((GLYPHS[ch]?.[0] ?? 0.4) + gap) * size, 0);
  const pad = size * 0.38;
  const w = Math.max(...lines.map(width)) + pad * 2;
  const h = size * (1 + leading * (lines.length - 1)) + pad * 2;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w * dpr);
  canvas.height = Math.ceil(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  canvas.style.margin = `${-pad}px`;
  const g = canvas.getContext('2d');
  g.scale(dpr, dpr);
  lines.forEach((line, row) => {
    let x = pad;
    const y = pad + row * leading * size;
    for (const ch of line) {
      const [adv, cuts] = GLYPHS[ch] || GLYPHS[' '];
      const sx = size * (0.96 + r() * 0.1);
      const sy = size * (0.95 + r() * 0.12);
      const oy = (r() - 0.5) * size * 0.07;
      for (const [x0, y0, x1, y1] of cuts) {
        const j = () => (r() - 0.5) * size * 0.04;
        const ax = x + x0 * sx + j();
        const ay = y + y0 * sy + oy + j();
        const bx = x + x1 * sx + j();
        const by = y + y1 * sy + oy + j();
        const len = Math.hypot(bx - ax, by - ay) || 1;
        const ux = (bx - ax) / len;
        const uy = (by - ay) / len;
        // Hacked over and over along the same line; every pass starts early and runs past the corner
        const passes = 3 + Math.floor(r() * 3);
        for (let k = 0; k < passes; k++) {
          const main = k === passes - 1;
          const side = main ? 0 : (r() - 0.5) * size * 0.085;
          const from = -size * (0.03 + r() * 0.06);
          const over = size * (main ? 0.05 + r() * 0.08 : r() * 0.2 - 0.06);
          const turn = main ? 0 : (r() - 0.5) * size * 0.06;
          g.globalAlpha = main ? 1 : 0.5 + r() * 0.4;
          cut(g, r, ax + ux * from - uy * side, ay + uy * from + ux * side, bx + ux * over - uy * (side + turn), by + uy * over + ux * (side + turn), size * weight * (main ? 0.9 + r() * 0.35 : 0.22 + r() * 0.34), tone);
        }
        g.globalAlpha = 1;
      }
      x += (adv + gap) * size;
    }
  });
  return canvas;
}

/** Tally marks, four and a slash, the way days get counted on a wall. */
export function tally(canvas, count, total, tone) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const H = 30;
  const W = 150;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;
  const g = canvas.getContext('2d');
  g.scale(dpr, dpr);
  const r = rng(21);
  for (let i = 0; i < total; i++) {
    const group = Math.floor(i / 5);
    const k = i % 5;
    const x = 7 + group * 66 + k * 11;
    const jitter = [r() * 3 - 1.5, r() * 4 - 2, r() * 3 - 1.5, r() * 4 - 2];
    const on = i < count;
    g.globalAlpha = on ? 1 : 0.16;
    const seedR = rng(40 + i);
    if (k < 4) cut(g, seedR, x + jitter[0], 4 + jitter[1], x + jitter[2] - 1, 25 + jitter[3], on ? 4.2 : 2, tone);
    else cut(g, seedR, x - 48, 21 + jitter[1], x + 3, 7 + jitter[3], on ? 4.2 : 2, tone);
  }
}

/** A sheet torn from a ruled school notebook. */
export function notebookPage(canvas, w, h, seed = 3) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const g = canvas.getContext('2d');
  g.scale(dpr, dpr);
  const r = rng(seed);
  // Outline: the left side came off a spiral, the bottom was torn by hand
  g.beginPath();
  g.moveTo(16, 5);
  g.lineTo(w - 7, 3 + r() * 3);
  g.lineTo(w - 5, h - 26);
  for (let x = w - 5; x > 14; x -= 5 + r() * 9) g.lineTo(x, h - 16 - r() * 9 - Math.sin(x * 0.012) * 8);
  for (let y = h - 26; y > 8; y -= 17) {
    g.lineTo(16 - r() * 3, y);
    g.lineTo(12, y - 3);
    g.lineTo(20 + r() * 3, y - 5);
    g.lineTo(21, y - 11);
    g.lineTo(11 + r() * 3, y - 12);
  }
  g.closePath();
  g.save();
  g.shadowColor = 'rgba(0,0,0,.75)';
  g.shadowBlur = 26;
  g.shadowOffsetY = 12;
  g.fillStyle = '#cfc6ab';
  g.fill();
  g.restore();
  g.clip();
  g.strokeStyle = 'rgba(70, 96, 128, .34)';
  g.lineWidth = 1;
  for (let y = 74; y < h; y += 30) {
    g.beginPath();
    g.moveTo(0, y + 0.5);
    g.lineTo(w, y + 0.5 + (r() - 0.5));
    g.stroke();
  }
  g.strokeStyle = 'rgba(158, 58, 52, .42)';
  g.beginPath();
  g.moveTo(66.5, 0);
  g.lineTo(66.5, h);
  g.stroke();
  // Damp, mud and handling
  for (let k = 0; k < 9; k++) {
    const x = r() * w;
    const y = r() * h;
    const rad = 30 + r() * 130;
    const s = g.createRadialGradient(x, y, rad * 0.1, x, y, rad);
    const a = 0.05 + r() * 0.13;
    s.addColorStop(0, `rgba(84, 62, 34, ${a * 0.5})`);
    s.addColorStop(0.86, `rgba(84, 62, 34, ${a})`);
    s.addColorStop(1, 'rgba(84, 62, 34, 0)');
    g.fillStyle = s;
    g.fillRect(0, 0, w, h);
  }
  for (const [x0, y0, x1, y1] of [[0, h * 0.49, w, h * 0.5], [w * 0.53, 0, w * 0.52, h]]) {
    const along = x1 - x0 > y1 - y0;
    const f = along ? g.createLinearGradient(0, y0 - 9, 0, y0 + 9) : g.createLinearGradient(x0 - 9, 0, x0 + 9, 0);
    f.addColorStop(0, 'rgba(40,28,14,0)');
    f.addColorStop(0.48, 'rgba(40,28,14,.24)');
    f.addColorStop(0.52, 'rgba(255,250,228,.3)');
    f.addColorStop(1, 'rgba(255,250,228,0)');
    g.fillStyle = f;
    if (along) g.fillRect(0, y0 - 9, w, 18);
    else g.fillRect(x0 - 9, 0, 18, h);
  }
  const px = g.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < px.data.length; i += 4) {
    if (!px.data[i + 3]) continue;
    const n = (r() + r() - 1) * 15;
    px.data[i] += n;
    px.data[i + 1] += n;
    px.data[i + 2] += n * 0.9;
  }
  g.putImageData(px, 0, 0);
}
