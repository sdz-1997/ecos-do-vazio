import * as THREE from 'three';

/**
 * Deterministic PRNG for procedural creature CanvasTextures.
 */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

function configureTexture(canvas, { repeatX = 1, repeatY = 1, isColor = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeatX > 1 || repeatY > 1) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 4;
  if (isColor && 'colorSpace' in tex) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

function generateSuitTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(1013);

  ctx.fillStyle = '#0e1014';
  ctx.fillRect(0, 0, 256, 256);

  // Fine woven wool noise and subtle faint pinstripes
  for (let x = 0; x < 256; x += 2) {
    const shade = 12 + Math.floor(rand() * 10);
    ctx.fillStyle = `rgba(${shade}, ${shade + 2}, ${shade + 6}, 0.45)`;
    ctx.fillRect(x, 0, 1, 256);
  }
  for (let x = 0; x < 256; x += 12) {
    ctx.fillStyle = 'rgba(42, 48, 58, 0.22)';
    ctx.fillRect(x, 0, 1, 256);
  }

  // Horizontal weave threads
  for (let y = 0; y < 256; y += 3) {
    ctx.fillStyle = `rgba(255, 255, 255, ${0.015 + rand() * 0.02})`;
    ctx.fillRect(0, y, 256, 1);
  }

  // Damp grime near hem
  const grime = ctx.createLinearGradient(0, 160, 0, 256);
  grime.addColorStop(0, 'rgba(6, 7, 9, 0)');
  grime.addColorStop(1, 'rgba(3, 4, 5, 0.72)');
  ctx.fillStyle = grime;
  ctx.fillRect(0, 160, 256, 96);

  // Subtle vertical crease highlights
  for (let i = 0; i < 6; i++) {
    const cx = rand() * 256;
    const grad = ctx.createLinearGradient(cx - 10, 0, cx + 10, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.5, 'rgba(68, 76, 88, 0.14)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(cx - 10, 0, 20, 256);
  }

  return configureTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

function generatePaleSkinTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(2027);

  ctx.fillStyle = '#aeb3b0';
  ctx.fillRect(0, 0, 256, 256);

  // Corpse-pale mottling and bruised blotches
  for (let i = 0; i < 140; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 8 + rand() * 34;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const tone = rand();
    if (tone < 0.45) {
      g.addColorStop(0, 'rgba(130, 138, 136, 0.22)');
    } else if (tone < 0.8) {
      g.addColorStop(0, 'rgba(84, 78, 90, 0.18)');
    } else {
      g.addColorStop(0, 'rgba(205, 209, 202, 0.2)');
    }
    g.addColorStop(1, 'rgba(120, 124, 120, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Faint subsurface veins
  ctx.lineWidth = 1.1;
  for (let v = 0; v < 18; v++) {
    ctx.strokeStyle = `rgba(68, 76, 98, ${0.14 + rand() * 0.16})`;
    ctx.beginPath();
    let vx = rand() * 256;
    let vy = rand() * 256;
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 7; s++) {
      vx += (rand() - 0.5) * 32;
      vy += (rand() - 0.35) * 30;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }

  // Fine scratches and dirt flecks
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(52, 46, 42, ${0.08 + rand() * 0.16})`;
    ctx.fillRect(rand() * 256, rand() * 256, 1 + rand() * 3, 1 + rand() * 2);
  }

  return configureTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

function generateFleshTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(3049);

  ctx.fillStyle = '#4e352a';
  ctx.fillRect(0, 0, 256, 256);

  // Stretched vertical sinew bands
  for (let x = 0; x < 256; x += 3) {
    const r = 64 + Math.floor(rand() * 44);
    const g = 34 + Math.floor(rand() * 26);
    const b = 26 + Math.floor(rand() * 20);
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.28 + rand() * 0.35})`;
    ctx.fillRect(x, 0, 2 + rand() * 3, 256);
  }

  // Ribbed dark crevices & mummified patches
  for (let i = 0; i < 110; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const rx = 6 + rand() * 24;
    const ry = 18 + rand() * 52;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, ry);
    grad.addColorStop(0, rand() > 0.4 ? 'rgba(32, 16, 14, 0.34)' : 'rgba(116, 52, 38, 0.25)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx / ry, 1);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, ry, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Dried pitch streaks
  for (let i = 0; i < 20; i++) {
    const x = rand() * 256;
    ctx.fillStyle = `rgba(18, 10, 9, ${0.22 + rand() * 0.3})`;
    ctx.fillRect(x, rand() * 80, 1.5 + rand() * 4, 40 + rand() * 160);
  }

  return configureTexture(canvas, { repeatX: 1, repeatY: 2, isColor: true });
}

function generateRustedIronTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(4099);

  ctx.fillStyle = '#3d3733';
  ctx.fillRect(0, 0, 256, 256);

  // Brushed dull iron scratches
  for (let i = 0; i < 180; i++) {
    const y = rand() * 256;
    ctx.fillStyle = `rgba(${78 + Math.floor(rand() * 38)}, ${76 + Math.floor(rand() * 32)}, ${74 + Math.floor(rand() * 28)}, ${0.12 + rand() * 0.14})`;
    ctx.fillRect(rand() * 256, y, 16 + rand() * 64, 1 + rand() * 2);
  }

  // Heavy orange-brown oxidation blotches
  for (let i = 0; i < 130; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 6 + rand() * 26;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    const bright = rand();
    if (bright < 0.5) {
      grad.addColorStop(0, 'rgba(116, 48, 24, 0.52)');
    } else if (bright < 0.85) {
      grad.addColorStop(0, 'rgba(84, 34, 18, 0.45)');
    } else {
      grad.addColorStop(0, 'rgba(154, 72, 32, 0.34)');
    }
    grad.addColorStop(1, 'rgba(60, 26, 16, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rivets seam along center & borders
  ctx.fillStyle = 'rgba(24, 18, 16, 0.6)';
  ctx.fillRect(0, 124, 256, 4);
  for (let x = 14; x < 256; x += 28) {
    ctx.fillStyle = '#251e1a';
    ctx.beginPath();
    ctx.arc(x, 114, 3, 0, Math.PI * 2);
    ctx.arc(x, 138, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(148, 108, 86, 0.45)';
    ctx.beginPath();
    ctx.arc(x - 1, 113, 1.2, 0, Math.PI * 2);
    ctx.arc(x - 1, 137, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

function generateSlenderFaceTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(5101);

  // Porcelain pale base — completely featureless face
  const bg = ctx.createRadialGradient(128, 118, 16, 128, 128, 140);
  bg.addColorStop(0, '#ebeae4');
  bg.addColorStop(0.55, '#dcdbd3');
  bg.addColorStop(0.88, '#b9bab5');
  bg.addColorStop(1, '#8c8f8e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);

  // Ultra-subtle stretched temple & cheek contour shadows (no eyes/mouth)
  const leftTemple = ctx.createRadialGradient(90, 114, 2, 90, 114, 38);
  leftTemple.addColorStop(0, 'rgba(128, 132, 136, 0.14)');
  leftTemple.addColorStop(1, 'rgba(128, 132, 136, 0)');
  ctx.fillStyle = leftTemple;
  ctx.fillRect(46, 70, 90, 90);

  const rightTemple = ctx.createRadialGradient(166, 114, 2, 166, 114, 38);
  rightTemple.addColorStop(0, 'rgba(128, 132, 136, 0.14)');
  rightTemple.addColorStop(1, 'rgba(128, 132, 136, 0)');
  ctx.fillStyle = rightTemple;
  ctx.fillRect(120, 70, 90, 90);

  // Subtle parchment grain
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = `rgba(90, 92, 96, ${0.02 + rand() * 0.035})`;
    ctx.fillRect(rand() * 256, rand() * 256, 1 + rand() * 2, 1 + rand() * 2);
  }

  return configureTexture(canvas, { isColor: true });
}

function drawSmileGrin(ctx, isEmissive) {
  // Deep black void mask base
  ctx.fillStyle = isEmissive ? '#000000' : '#050608';
  ctx.fillRect(0, 0, 256, 256);

  if (!isEmissive) {
    // Faint bone outline of cheekbones emerging from darkness
    const faceGlow = ctx.createRadialGradient(128, 132, 18, 128, 128, 118);
    faceGlow.addColorStop(0, 'rgba(42, 40, 44, 0.55)');
    faceGlow.addColorStop(0.65, 'rgba(18, 18, 22, 0.35)');
    faceGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = faceGlow;
    ctx.fillRect(0, 0, 256, 256);
  }

  // Hollow dark eyes with tiny pinpoint glowing pupils
  const drawEye = (ex, ey) => {
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.ellipse(ex, ey, 22, 13, ex < 128 ? 0.14 : -0.14, 0, Math.PI * 2);
    ctx.fill();

    // Faint glowing rim + pinpoint pupil
    const iris = ctx.createRadialGradient(ex, ey, 0.5, ex, ey, 8);
    iris.addColorStop(0, '#fff7dc');
    iris.addColorStop(0.35, isEmissive ? 'rgba(235, 220, 175, 0.9)' : 'rgba(220, 204, 165, 0.8)');
    iris.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = iris;
    ctx.beginPath();
    ctx.arc(ex, ey, 8, 0, Math.PI * 2);
    ctx.fill();
  };
  drawEye(84, 86);
  drawEye(172, 86);

  // Stretched grotesque smiling mouth cavity
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(16, 132);
  ctx.quadraticCurveTo(128, 238, 240, 132);
  ctx.quadraticCurveTo(128, 166, 16, 132);
  ctx.closePath();

  // Dark blood-stained gums inside
  ctx.fillStyle = isEmissive ? '#2e0808' : '#3a0c0e';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = isEmissive ? '#4c1414' : '#631818';
  ctx.stroke();

  ctx.clip();

  // Upper & lower luminous crooked teeth
  const numTeeth = 14;
  for (let i = 0; i < numTeeth; i++) {
    const t = i / (numTeeth - 1);
    const tx = 20 + t * 216;
    const curveTop = 132 + Math.sin(t * Math.PI) * 26;
    const curveBot = 140 + Math.sin(t * Math.PI) * 74;
    const tw = 11 + Math.sin(t * Math.PI) * 4.5;
    const upperLen = 22 + Math.sin(t * Math.PI) * 18 + (i % 2 === 0 ? 4 : -2);
    const lowerLen = 19 + Math.sin(t * Math.PI) * 14 + (i % 3 === 0 ? 3 : -2);

    // Upper tooth
    ctx.fillStyle = isEmissive ? '#f6efd8' : '#efe7ce';
    ctx.beginPath();
    ctx.moveTo(tx - tw * 0.5, curveTop - 4);
    ctx.lineTo(tx + tw * 0.5, curveTop - 4);
    ctx.lineTo(tx + tw * 0.34, curveTop + upperLen);
    ctx.lineTo(tx - tw * 0.38, curveTop + upperLen - 1);
    ctx.closePath();
    ctx.fill();

    // Lower tooth
    ctx.fillStyle = isEmissive ? '#e5dbc0' : '#d9cfaf';
    ctx.beginPath();
    ctx.moveTo(tx - tw * 0.45, curveBot + 6);
    ctx.lineTo(tx + tw * 0.45, curveBot + 6);
    ctx.lineTo(tx + tw * 0.3, curveBot - lowerLen);
    ctx.lineTo(tx - tw * 0.32, curveBot - lowerLen + 1);
    ctx.closePath();
    ctx.fill();

    // Dark gap lines between teeth
    ctx.strokeStyle = '#120303';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx - tw * 0.52, curveTop);
    ctx.lineTo(tx - tw * 0.36, curveTop + upperLen);
    ctx.moveTo(tx - tw * 0.46, curveBot);
    ctx.lineTo(tx - tw * 0.32, curveBot - lowerLen);
    ctx.stroke();
  }

  ctx.restore();

  // Sharp stretched cheek creases framing grin
  if (!isEmissive) {
    ctx.strokeStyle = 'rgba(130, 32, 32, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(12, 128);
    ctx.lineTo(26, 146);
    ctx.moveTo(244, 128);
    ctx.lineTo(230, 146);
    ctx.stroke();
  }
}

function generateSmileFaceTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  drawSmileGrin(ctx, false);
  return configureTexture(canvas, { isColor: true });
}

function generateSmileEmissiveTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  drawSmileGrin(ctx, true);
  return configureTexture(canvas, { isColor: true });
}

function generateEyelessMaskTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(6197);

  // Deep midnight cobalt ceramic mask
  const grad = ctx.createRadialGradient(128, 108, 14, 128, 128, 138);
  grad.addColorStop(0, '#2a4d8f');
  grad.addColorStop(0.55, '#193262');
  grad.addColorStop(0.9, '#0f2042');
  grad.addColorStop(1, '#081226');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle nose bridge and brow highlight
  const nose = ctx.createLinearGradient(116, 86, 140, 86);
  nose.addColorStop(0, 'rgba(6, 12, 24, 0.35)');
  nose.addColorStop(0.5, 'rgba(98, 138, 210, 0.42)');
  nose.addColorStop(1, 'rgba(6, 12, 24, 0.35)');
  ctx.fillStyle = nose;
  ctx.fillRect(116, 88, 24, 72);

  // Hairline ceramic cracks
  ctx.strokeStyle = 'rgba(4, 8, 16, 0.55)';
  ctx.lineWidth = 1.4;
  for (let c = 0; c < 6; c++) {
    ctx.beginPath();
    let cx = 60 + rand() * 136;
    let cy = 20 + rand() * 160;
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) {
      cx += (rand() - 0.5) * 28;
      cy += rand() * 24;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  // Hollowed black eye sockets
  const drawSocket = (ex, ey) => {
    ctx.fillStyle = '#010204';
    ctx.beginPath();
    ctx.ellipse(ex, ey, 26, 30, ex < 128 ? 0.08 : -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Inner recessed bevel
    ctx.strokeStyle = 'rgba(4, 8, 18, 0.9)';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Viscous black pitch weeping streaks dripping down the cheeks
    const streakCount = 4;
    for (let s = 0; s < streakCount; s++) {
      const sx = ex - 16 + s * 10 + (rand() - 0.5) * 4;
      const len = 58 + rand() * 98;
      const sw = 3.5 + rand() * 6;
      const sg = ctx.createLinearGradient(sx, ey + 18, sx, ey + 18 + len);
      sg.addColorStop(0, '#010204');
      sg.addColorStop(0.75, 'rgba(3, 4, 8, 0.94)');
      sg.addColorStop(1, 'rgba(5, 8, 16, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - sw * 0.5, ey + 14, sw, len);

      // Wet highlight speck along black tar
      ctx.fillStyle = 'rgba(130, 164, 224, 0.28)';
      ctx.fillRect(sx - sw * 0.18, ey + 26, 1.3, len * 0.45);
    }
  };
  drawSocket(84, 102);
  drawSocket(172, 102);

  // Subtle dark lower edge shadow
  const chin = ctx.createLinearGradient(0, 195, 0, 256);
  chin.addColorStop(0, 'rgba(0,0,0,0)');
  chin.addColorStop(1, 'rgba(2, 4, 8, 0.65)');
  ctx.fillStyle = chin;
  ctx.fillRect(0, 195, 256, 61);

  return configureTexture(canvas, { isColor: true });
}

function generateCloakTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(7207);

  ctx.fillStyle = '#0c0d11';
  ctx.fillRect(0, 0, 256, 256);

  // Vertical fabric folds & tattered ash mottling
  for (let x = 0; x < 256; x += 6) {
    const shade = 8 + Math.floor(Math.sin(x * 0.14) * 7 + rand() * 8);
    ctx.fillStyle = `rgba(${shade}, ${shade + 1}, ${shade + 4}, 0.5)`;
    ctx.fillRect(x, 0, 5, 256);
  }
  for (let i = 0; i < 80; i++) {
    ctx.fillStyle = `rgba(38, 36, 40, ${0.06 + rand() * 0.12})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2 + rand() * 6, 18 + rand() * 64);
  }

  // Worn hem fading to soot
  const hem = ctx.createLinearGradient(0, 180, 0, 256);
  hem.addColorStop(0, 'rgba(0,0,0,0)');
  hem.addColorStop(1, 'rgba(3, 3, 4, 0.8)');
  ctx.fillStyle = hem;
  ctx.fillRect(0, 180, 256, 76);

  return configureTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

function generateBladeTexture() {
  const { canvas, ctx } = makeCanvas(128, 256);
  const rand = mulberry32(8311);

  const metal = ctx.createLinearGradient(0, 0, 128, 0);
  metal.addColorStop(0, '#44464b');
  metal.addColorStop(0.35, '#8c9199');
  metal.addColorStop(0.7, '#585350');
  metal.addColorStop(1, '#2d2624');
  ctx.fillStyle = metal;
  ctx.fillRect(0, 0, 128, 256);

  // Dried blood/pitch smears & rust patches
  for (let i = 0; i < 60; i++) {
    const x = rand() * 128;
    const y = rand() * 256;
    const r = 6 + rand() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.45 ? 'rgba(92, 22, 18, 0.48)' : 'rgba(104, 48, 24, 0.42)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, { isColor: true });
}

function generateTentacleTexture() {
  const { canvas, ctx } = makeCanvas(128, 256);
  const rand = mulberry32(9413);

  ctx.fillStyle = '#070709';
  ctx.fillRect(0, 0, 128, 256);

  // Glossy horizontal organic ridges along tar tendrils
  for (let y = 0; y < 256; y += 14) {
    const grad = ctx.createLinearGradient(0, y, 0, y + 14);
    grad.addColorStop(0, 'rgba(4, 4, 6, 0.95)');
    grad.addColorStop(0.45, 'rgba(34, 38, 46, 0.6)');
    grad.addColorStop(1, 'rgba(4, 4, 6, 0.95)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, 128, 14);
  }

  // Faint wet sheen along centerline
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = `rgba(110, 124, 148, ${0.06 + rand() * 0.08})`;
    ctx.fillRect(46 + rand() * 28, rand() * 256, 3, 18 + rand() * 36);
  }

  return configureTexture(canvas, { repeatX: 1, repeatY: 2, isColor: true });
}

let cachedTextures = null;

/**
 * Returns globally cached procedural CanvasTextures for all creature archetypes.
 */
export function getCreatureTextures() {
  if (cachedTextures) return cachedTextures;
  cachedTextures = {
    suit: generateSuitTexture(),
    paleSkin: generatePaleSkinTexture(),
    flesh: generateFleshTexture(),
    rustedIron: generateRustedIronTexture(),
    slenderFace: generateSlenderFaceTexture(),
    smileFace: generateSmileFaceTexture(),
    smileEmissive: generateSmileEmissiveTexture(),
    eyelessMask: generateEyelessMaskTexture(),
    cloak: generateCloakTexture(),
    blade: generateBladeTexture(),
    tentacle: generateTentacleTexture(),
  };
  return cachedTextures;
}

/**
 * Cleanly disposes cached procedural creature CanvasTextures.
 */
export function disposeCreatureTextures() {
  if (!cachedTextures) return;
  for (const tex of Object.values(cachedTextures)) {
    tex?.dispose?.();
  }
  cachedTextures = null;
}
