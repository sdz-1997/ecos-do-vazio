import { mulberry32 } from '../world/noise.js';
import { POSTERS } from '../world/story.js';

function grainOver(canvas, g, r) {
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

/** A sheet torn from a ruled school notebook. */
export function notebookPage(canvas, w, h, seed = 3) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const g = canvas.getContext('2d');
  g.scale(dpr, dpr);
  const r = mulberry32(seed);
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
  grainOver(canvas, g, r);
}

/** Five people, drawn in the few greys a copier leaves. */
function portrait(p, face) {
  const oval = (c, x, y, rx, ry, a0 = 0, a1 = 7) => {
    p.fillStyle = c;
    p.beginPath();
    p.ellipse(x, y, rx, ry, 0, a0, a1);
    p.fill();
  };
  const bar = (c, x, y, w, h) => {
    p.fillStyle = c;
    p.fillRect(x, y, w, h);
  };
  const thin = face === 'thin';
  if (face === 'woman') oval('#1c1c1c', 48, 58, 29, 42); // hair down to the shoulders
  oval('#2d2d2d', 48, 122, thin ? 38 : 47, 38);
  bar('#7f7f7f', thin ? 41 : 38, 72, thin ? 14 : 20, 18);
  oval('#9a9a9a', 48, 52, thin ? 16 : face === 'smile' ? 23 : 20, 27);
  if (face === 'old') {
    oval('#c9c9c9', 30, 46, 5, 12);
    oval('#c9c9c9', 66, 46, 5, 12);
    oval('#8a8a8a', 48, 31, 17, 9, 3.1, 6.3);
    bar('#4a4a4a', 33, 44, 13, 9);
    bar('#4a4a4a', 50, 44, 13, 9);
    bar('#a8a8a8', 35, 46, 9, 5);
    bar('#a8a8a8', 52, 46, 9, 5);
    bar('#4a4a4a', 45, 47, 6, 2);
    bar('#cfcfcf', 38, 63, 20, 5);
  } else if (face === 'smile') {
    oval('#3a3a3a', 48, 30, 27, 13, 3.0, 6.4); // cap
    bar('#3a3a3a', 20, 30, 56, 5);
  } else {
    oval('#1c1c1c', 48, 32, thin ? 18 : 22, 15, 3.0, 6.4);
    if (face === 'woman') oval('#9a9a9a', 48, 46, 16, 12);
    else {
      bar('#1c1c1c', thin ? 30 : 27, 30, 5, 18);
      bar('#1c1c1c', thin ? 61 : 64, 30, 5, 18);
    }
  }
  if (face !== 'old') {
    bar('#333', 35, 46, 10, 3);
    bar('#333', 51, 46, 10, 3);
  }
  if (thin) {
    oval('#6a6a6a', 37, 60, 4, 9);
    oval('#6a6a6a', 59, 60, 4, 9);
  }
  bar('#5d5d5d', 46, 50, 4, 10);
  if (face === 'smile') {
    // Too wide, too many teeth
    oval('#141414', 48, 62, 17, 11, 0, 3.15);
    for (let i = 0; i < 9; i++) bar('#e2e2e2', 34 + i * 3.2, 62, 2.4, 5 - Math.abs(i - 4) * 0.5);
  } else {
    bar('#333', 40, 66, 16, 2);
    if (face === 'man') oval('#5d5d5d', 48, 72, 15, 8, 0, 3.15);
  }
}

/** The missing-person sheet, photocopied too many times. Used on the tree and when reading it. */
export function missingPoster(w = 512, who = 'dirceu') {
  const info = POSTERS[who] || POSTERS.dirceu;
  const canvas = document.createElement('canvas');
  const h = Math.round(w * 1.36);
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const r = mulberry32(info.seed);
  const u = w / 512;
  g.beginPath();
  g.moveTo(6 * u, 9 * u);
  for (let x = 6; x < 506; x += 9 + r() * 22) g.lineTo(x * u, (4 + r() * 7) * u);
  for (let y = 8; y < h / u - 8; y += 14 + r() * 40) g.lineTo((506 - r() * 6) * u, y * u);
  for (let x = 504; x > 8; x -= 9 + r() * 22) g.lineTo(x * u, h - (4 + r() * (x < 110 ? 22 : 7)) * u);
  for (let y = h / u - 20; y > 8; y -= 14 + r() * 40) g.lineTo((4 + r() * 6) * u, y * u);
  g.closePath();
  g.clip();
  g.fillStyle = '#b9ac8c';
  g.fillRect(0, 0, w, h);
  g.textAlign = 'center';
  g.fillStyle = '#15120e';
  g.font = `900 ${80 * u}px Impact, Haettenschweiler, 'Arial Narrow Bold', 'Arial Black', sans-serif`;
  g.fillText(info.head || 'DESAPARECIDO', w / 2, 92 * u, w * 0.86);

  // Photo: a face reduced to dots by the copier
  const [px, py, pw, ph] = [136 * u, 116 * u, 240 * u, 286 * u];
  const photo = document.createElement('canvas');
  photo.width = 96;
  photo.height = 114;
  const p = photo.getContext('2d', { willReadFrequently: true });
  p.fillStyle = '#b7b7b7';
  p.fillRect(0, 0, 96, 114);
  p.filter = 'blur(1.2px)';
  portrait(p, info.face);
  const d = p.getImageData(0, 0, 96, 114).data;
  g.fillStyle = '#a99d80';
  g.fillRect(px, py, pw, ph);
  g.fillStyle = '#15120e';
  for (let j = 0; j < 114; j++) for (let i = 0; i < 96; i++) {
    const k = 1 - d[(j * 96 + i) * 4] / 255;
    const s = Math.sqrt(k) * 1.16 * (0.92 + r() * 0.16);
    g.fillRect(px + (i / 96) * pw, py + (j / 114) * ph, (pw / 96) * s, (ph / 114) * s);
  }
  g.strokeStyle = '#15120e';
  g.lineWidth = 2 * u;
  g.strokeRect(px, py, pw, ph);
  // Somebody took a nail to the eyes
  g.lineCap = 'round';
  for (let i = 0; info.scratched && i < 46; i++) {
    const left = i % 2 ? 0.40 : 0.60;
    const cx = px + pw * (left + (r() - 0.5) * 0.12);
    const cy = py + ph * (0.42 + (r() - 0.5) * 0.05);
    const a = -0.9 + r() * 0.7;
    const l = (16 + r() * 34) * u;
    g.strokeStyle = r() > 0.35 ? 'rgba(66, 12, 8, .82)' : 'rgba(196, 184, 152, .8)';
    g.lineWidth = (1 + r() * 2.4) * u;
    g.beginPath();
    g.moveTo(cx - Math.cos(a) * l, cy - Math.sin(a) * l);
    g.lineTo(cx + Math.cos(a) * l, cy + Math.sin(a) * l * (0.8 + r() * 0.5));
    g.stroke();
  }

  g.fillStyle = '#1a1610';
  g.font = `700 ${31 * u}px 'Courier New', Courier, monospace`;
  g.fillText(info.name, w / 2, 450 * u);
  g.font = `600 ${20.5 * u}px 'Courier New', Courier, monospace`;
  info.lines.forEach((t, i) => g.fillText(t, w / 2, (490 + i * 28) * u, w * 0.9));

  for (let k = 0; k < 7; k++) {
    const x = r() * w;
    const y = r() * h;
    const rad = (40 + r() * 150) * u;
    const s = g.createRadialGradient(x, y, rad * 0.3, x, y, rad);
    const a = 0.05 + r() * 0.12;
    s.addColorStop(0, `rgba(82, 54, 24, ${a * 0.35})`);
    s.addColorStop(0.9, `rgba(82, 54, 24, ${a})`);
    s.addColorStop(1, 'rgba(82, 54, 24, 0)');
    g.fillStyle = s;
    g.fillRect(0, 0, w, h);
  }
  for (const [x0, y0, x1, y1] of [[0, h * 0.5, w, h * 0.503], [w * 0.497, 0, w * 0.5, h]]) {
    g.strokeStyle = 'rgba(40, 28, 14, .30)';
    g.lineWidth = 1.6 * u;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.strokeStyle = 'rgba(255, 246, 220, .22)';
    g.beginPath(); g.moveTo(x0 + 2 * u, y0 + 2 * u); g.lineTo(x1 + 2 * u, y1 + 2 * u); g.stroke();
  }
  grainOver(canvas, g, r);
  return canvas;
}
