import { getSceneDiffs } from './scenes.js';
import {
  makeRng, fillSkyGradient, paintBrushField, paintPoly, softGlow, softCloudBand,
  paintFoliageCluster, paintSparkles, paintPainterlyFinish, paintOrb,
} from './paint-kit.js';

function drawFish(ctx, x, y, len, bodyColor, stripeColor, flip = 1, spotted = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(flip, 1);
  ctx.fillStyle = bodyColor;
  ctx.beginPath(); ctx.ellipse(0, 0, len, len * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  paintPoly(ctx, [[-len * 0.85, 0], [-len * 1.4, -len * 0.45], [-len * 1.4, len * 0.45]], bodyColor);
  ctx.fillStyle = stripeColor;
  if (spotted) {
    ctx.beginPath();
    ctx.arc(-2, -2, len * 0.18, 0, Math.PI * 2);
    ctx.arc(4, 2, len * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect(-len * 0.35, -len * 0.45, len * 0.22, len * 0.9);
    ctx.fillRect(len * 0.1, -len * 0.42, len * 0.18, len * 0.84);
  }
  ctx.fillStyle = '#0c1220';
  ctx.beginPath(); ctx.arc(len * 0.5, -len * 0.12, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawFanCoral(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 2.2;
  for (let i = -4; i <= 4; i++) {
    const a = -Math.PI / 2 + i * 0.26;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.5, Math.cos(a) * r, Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.28; ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.88, Math.PI * 1.15, Math.PI * 1.85); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawBranchCoral(ctx, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 4.5;
  for (const [x1, y1, x2, y2] of [[0, 0, -10, -18], [0, 0, 2, -24], [0, 0, 12, -16], [-6, -10, -16, -24], [7, -9, 17, -22]]) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  ctx.restore();
}

function drawKelpBlade(ctx, x, yBot, height, sway, color) {
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, yBot);
  ctx.bezierCurveTo(x - sway, yBot - height * 0.35, x + sway, yBot - height * 0.7, x - sway * 0.4, yBot - height);
  ctx.stroke();
  ctx.fillStyle = color;
  for (let i = 1; i <= 5; i++) {
    const t = i / 6, lx = x + Math.sin(t * Math.PI * 2) * sway * 0.5, ly = yBot - height * t;
    ctx.beginPath(); ctx.ellipse(lx + (i % 2 === 0 ? 7 : -7), ly, 7.5, 2.8, i % 2 === 0 ? -0.4 : 0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawShell(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y); ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.7, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,245,230,0.45)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(-r * 0.2, 0, r * 0.45, 0, Math.PI * 1.5); ctx.stroke();
  ctx.restore();
}

export function draw(ctx, w, h, side) {
  const rng = makeRng(518423);
  const diffs = getSceneDiffs('reef');

  fillSkyGradient(ctx, w, h, [[0, '#186285'], [0.24, '#11456b'], [0.6, '#0d2e52'], [1, '#081933']]);
  paintBrushField(ctx, rng, 0, h * 0.08, w, h * 0.75, ['#1e7094', '#165278', '#2a8aa6', '#0e3759'], 125, 18, 54, 3.5, 0.12, -0.06, 0.12);
  softCloudBand(ctx, rng, w, h * 0.34, 65, 12, '#2d8fa8', 0.14);

  for (let i = 0; i < 6; i++) {
    const rx = w * (0.08 + i * 0.17);
    const beam = ctx.createLinearGradient(rx, 0, rx + 85, h * 0.88);
    beam.addColorStop(0, 'rgba(155,244,250,0.24)'); beam.addColorStop(0.6, 'rgba(110,215,232,0.08)'); beam.addColorStop(1, 'rgba(110,215,232,0)');
    paintPoly(ctx, [[rx - 22, 0], [rx + 32, 0], [rx + 110, h * 0.9], [rx + 18, h * 0.9]], beam);
  }

  for (let i = 0; i < 34; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(182,248,252,0.28)' : 'rgba(115,224,238,0.2)';
    ctx.fillRect(rng() * w, 3 + rng() * 20, 22 + rng() * 52, 2.2);
  }

  ctx.fillStyle = '#0c2a47';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.68);
  ctx.quadraticCurveTo(w * 0.18, h * 0.52, w * 0.36, h * 0.66);
  ctx.quadraticCurveTo(w * 0.66, h * 0.56, w, h * 0.64);
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

  ctx.save();
  ctx.translate(w * 0.60, h * 0.17); ctx.rotate(-0.14);
  ctx.fillStyle = 'rgba(12,42,72,0.65)';
  ctx.beginPath();
  ctx.moveTo(22, 0); ctx.quadraticCurveTo(2, -16, -14, -22); ctx.quadraticCurveTo(-8, -4, -14, 0);
  ctx.quadraticCurveTo(-8, 4, -14, 22); ctx.quadraticCurveTo(2, 16, 22, 0); ctx.fill();
  ctx.restore();

  softGlow(ctx, w * 0.92, h * 0.17, 16, '#88f2e8', 0.28);
  ctx.fillStyle = 'rgba(130,242,235,0.7)';
  ctx.beginPath(); ctx.arc(w * 0.92, h * 0.17, 7, Math.PI, 0); ctx.fill();

  // Sunken stone temple arch + Diff 2: sun medallion
  {
    const d2 = diffs[2], ax = d2.x * w, ay = d2.y * h + 38;
    ctx.fillStyle = '#163854';
    ctx.fillRect(ax - 68, ay - 30, 26, 140);
    ctx.fillRect(ax + 42, ay - 30, 26, 140);
    ctx.fillRect(ax + 84, ay + 48, 20, 62);
    ctx.beginPath();
    ctx.arc(ax, ay - 30, 68, Math.PI, 0);
    ctx.lineTo(ax + 42, ay - 30);
    ctx.arc(ax, ay - 30, 42, 0, Math.PI, true);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(10,26,44,0.55)'; ctx.lineWidth = 1.4;
    for (let yOff = -12; yOff <= 80; yOff += 22) {
      ctx.beginPath();
      ctx.moveTo(ax - 68, ay + yOff); ctx.lineTo(ax - 42, ay + yOff);
      ctx.moveTo(ax + 42, ay + yOff); ctx.lineTo(ax + 68, ay + yOff);
      ctx.stroke();
    }
    if (side === 0) {
      const mx = d2.x * w, my = d2.y * h;
      softGlow(ctx, mx, my, 20, '#ffd478', 0.35);
      ctx.fillStyle = '#e0b15a';
      ctx.beginPath(); ctx.arc(mx, my, 9.5, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Sandy sea floor & reef shelves
  ctx.fillStyle = '#15324c';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.quadraticCurveTo(w * 0.28, h * 0.66, w * 0.56, h * 0.74);
  ctx.quadraticCurveTo(w * 0.82, h * 0.81, w, h * 0.70);
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

  const sandG = ctx.createLinearGradient(0, h * 0.78, 0, h);
  sandG.addColorStop(0, '#234c64'); sandG.addColorStop(1, '#316278');
  ctx.fillStyle = sandG;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.82);
  ctx.quadraticCurveTo(w * 0.35, h * 0.76, w * 0.72, h * 0.83);
  ctx.lineTo(w, h * 0.78); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
  paintBrushField(ctx, rng, 0, h * 0.81, w, h * 0.19, ['#467d94', '#2a566e', '#6cb2bd'], 75, 16, 44, 2.2, 0.22, -0.04, 0.08);

  for (const [cx, cy, cr, col] of [[w * 0.24, h * 0.73, 28, '#c9518a'], [w * 0.36, h * 0.76, 22, '#9958c9'], [w * 0.68, h * 0.75, 26, '#e06c8e'], [w * 0.80, h * 0.74, 24, '#e6844e']]) {
    drawFanCoral(ctx, cx, cy, cr, col);
  }
  for (const [cx, cy, cs, col] of [[w * 0.06, h * 0.77, 1.0, '#d9577c'], [w * 0.45, h * 0.76, 0.9, '#8b62d9'], [w * 0.77, h * 0.79, 0.95, '#e87854'], [w * 0.95, h * 0.82, 1.1, '#d15c9e']]) {
    drawBranchCoral(ctx, cx, cy, cs, col);
  }

  for (const [fx, fy, fl, bc, sc] of [
    [w * 0.56, h * 0.44, 5.5, '#ff9c54', '#fff0b8'], [w * 0.59, h * 0.46, 5.0, '#ffa866', '#fff0b8'], [w * 0.54, h * 0.47, 4.8, '#ff8e47', '#fff0b8'],
    [w * 0.72, h * 0.62, 5.5, '#59e0d2', '#d4fffb'], [w * 0.75, h * 0.64, 5.0, '#4cd1c4', '#d4fffb'], [w * 0.71, h * 0.65, 4.5, '#68ebe0', '#d4fffb'],
    [w * 0.16, h * 0.51, 5.2, '#f29bc1', '#ffe8f3'], [w * 0.19, h * 0.53, 4.6, '#f29bc1', '#ffe8f3'],
  ]) drawFish(ctx, fx, fy, fl, bc, sc, 1);

  drawKelpBlade(ctx, w * 0.03, h * 0.95, 130, 14, '#186353');
  drawKelpBlade(ctx, w * 0.06, h * 0.94, 108, -12, '#227a66');
  drawKelpBlade(ctx, w * 0.085, h * 0.92, 85, 10, '#1a6b59');

  // Diff 0: Surface silver fish school
  {
    const d0 = diffs[0], fx = d0.x * w, fy = d0.y * h;
    drawFish(ctx, fx - 24, fy - 8, 9, '#9de3ee', '#d8f9ff', 1);
    drawFish(ctx, fx - 6, fy + 8, 8, '#8ad3e0', '#d8f9ff', 1);
    drawFish(ctx, fx + 14, fy - 10, 9, '#9de3ee', '#d8f9ff', 1);
    if (side === 1) drawFish(ctx, fx + 20, fy + 7, 9, '#b5eff7', '#ffffff', 1);
  }

  // Diff 1: Bioluminescent Jellyfish
  {
    const d1 = diffs[1], jx = d1.x * w, jy = d1.y * h;
    const bellCol = side === 0 ? '#f06ba8' : '#3ee6c4', glowCol = side === 0 ? '#ff8ec6' : '#6bffdf';
    softGlow(ctx, jx, jy, 42, glowCol, 0.42);
    ctx.strokeStyle = glowCol; ctx.lineWidth = 1.6;
    for (let t = -2; t <= 2; t++) {
      ctx.beginPath(); ctx.moveTo(jx + t * 5, jy + 4);
      ctx.quadraticCurveTo(jx + t * 7 + 5, jy + 20, jx + t * 4 - 3, jy + 34); ctx.stroke();
    }
    ctx.fillStyle = bellCol;
    ctx.beginPath(); ctx.arc(jx, jy + 4, 17, Math.PI, 0); ctx.closePath(); ctx.fill();
  }

  // Diff 3: Gliding Sea Turtle
  {
    const d3 = diffs[3], sc = side === 0 ? 1.05 : 0.64;
    ctx.save();
    ctx.translate(d3.x * w, d3.y * h); ctx.scale(sc, sc);
    ctx.fillStyle = '#3b8278';
    ctx.beginPath(); ctx.ellipse(6, -15, 6, 15, 0.45, 0, Math.PI * 2); ctx.ellipse(-6, 15, 5, 13, -0.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2d635c'; ctx.beginPath(); ctx.ellipse(0, 0, 20, 14, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5aa692'; ctx.beginPath(); ctx.ellipse(-2, -1, 13, 8, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#479484'; ctx.beginPath(); ctx.ellipse(22, -4, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Diff 6: Rising pearl bubble stream
  {
    const d6 = diffs[6], bx = d6.x * w, by = d6.y * h;
    const pts = side === 0 ? [[-6, 16, 4], [4, 7, 5.5], [-4, -3, 4.5], [5, -13, 6], [-2, -23, 3.8]] : [[-5, 14, 4.5], [4, 0, 5.5], [-3, -15, 4.2]];
    ctx.strokeStyle = 'rgba(182,244,255,0.85)'; ctx.fillStyle = 'rgba(182,244,255,0.24)'; ctx.lineWidth = 1.4;
    for (const [dx, dy, r] of pts) {
      ctx.beginPath(); ctx.arc(bx + dx, by + dy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }

  // Diff 5: Hero Angelfish
  drawFish(ctx, diffs[5].x * w, diffs[5].y * h, 18, '#f0a643', '#232845', -1, side === 1);

  // Diff 7: Staghorn Coral cluster
  {
    const d7 = diffs[7], cx = d7.x * w, cy = d7.y * h;
    ctx.save();
    ctx.strokeStyle = side === 0 ? '#e87354' : '#9c64df'; ctx.lineCap = 'round'; ctx.lineWidth = 6;
    for (const [x1, y1, x2, y2] of [[0, 26, -16, -8], [0, 26, 0, -20], [0, 26, 18, -6], [-10, 4, -22, -12], [10, 6, 22, -10]]) {
      ctx.beginPath(); ctx.moveTo(cx + x1, cy + y1); ctx.lineTo(cx + x2, cy + y2); ctx.stroke();
    }
    ctx.restore();
  }

  // Diff 4: Giant Clam with glowing pearl
  {
    const d4 = diffs[4], cx = d4.x * w, cy = d4.y * h;
    ctx.fillStyle = '#4c5b7d';
    ctx.beginPath(); ctx.ellipse(cx, cy + 8, 24, 11, 0, 0, Math.PI); ctx.fill();
    if (side === 0) {
      ctx.fillStyle = '#68799e';
      ctx.beginPath(); ctx.ellipse(cx, cy - 6, 22, 10, -0.15, Math.PI, 0); ctx.fill();
      softGlow(ctx, cx, cy + 2, 28, '#fff6c7', 0.68);
      ctx.fillStyle = '#fffaf0';
      ctx.beginPath(); ctx.arc(cx, cy + 2, 7.5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#58688c';
      ctx.beginPath(); ctx.ellipse(cx, cy + 6, 24, 10, 0, Math.PI, 0); ctx.fill();
    }
  }

  // Diff 8: Crimson Starfish
  {
    const d8 = diffs[8], sx = d8.x * w + (side === 0 ? -15 : 15), sy = d8.y * h;
    ctx.save();
    ctx.translate(sx, sy); ctx.fillStyle = '#eb5e55';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 13 : 5, a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // Diff 9: Kelp forest + Golden Seahorse
  {
    const d9 = diffs[9], kx = d9.x * w, ky = d9.y * h;
    ctx.strokeStyle = '#1e6e5c'; ctx.lineWidth = 5;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(kx + i * 11, h * 0.92);
      ctx.bezierCurveTo(kx + i * 11 - 10, ky + 30, kx + i * 11 + 10, ky - 20, kx + i * 11 - 4, ky - 55);
      ctx.stroke();
    }
    drawKelpBlade(ctx, w * 0.96, h * 0.96, 138, 12, '#17594b');
    if (side === 1) {
      softGlow(ctx, kx, ky, 18, '#ffd466', 0.35);
      ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(kx, ky - 6, 6, -Math.PI * 0.8, Math.PI * 0.7);
      ctx.arc(kx + 1, ky + 6, 4.5, -Math.PI * 0.4, Math.PI * 1.1);
      ctx.stroke();
      ctx.fillStyle = '#f2b84b';
      ctx.beginPath(); ctx.arc(kx + 1, ky - 11, 4, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Diff 10: Sunken gold coin cluster
  if (side === 0) {
    const d10 = diffs[10], gx = d10.x * w, gy = d10.y * h;
    softGlow(ctx, gx, gy, 22, '#ffd666', 0.38);
    ctx.fillStyle = '#f0c04e';
    for (const [dx, dy] of [[-9, 3], [2, -2], [11, 4]]) {
      ctx.beginPath(); ctx.ellipse(gx + dx, gy + dy, 6.5, 4, 0.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  paintFoliageCluster(ctx, rng, w * 0.08, h * 0.92, 38, 26, ['#9c3f76', '#c75290', '#6c2d5c'], 20, 'coral');
  paintFoliageCluster(ctx, rng, w * 0.44, h * 0.94, 34, 20, ['#288078', '#3fb0a2', '#1d5e5c'], 18, 'coral');
  paintFoliageCluster(ctx, rng, w * 0.92, h * 0.93, 36, 24, ['#874596', '#b85ec4', '#5c2d6e'], 18, 'coral');
  drawShell(ctx, w * 0.20, h * 0.92, 7, '#e8b999');
  drawShell(ctx, w * 0.64, h * 0.93, 6.5, '#f0d2b6');
  drawShell(ctx, w * 0.84, h * 0.91, 7.5, '#d99891');

  paintSparkles(ctx, rng, 0, h * 0.05, w, h * 0.82, 68, ['#9ff7ff', '#72ffd8', '#f5a9e6'], 0.7, 2.1, 0.48);

  // v3 density: extra fish schools, anemone orbs, shells, coral bits.
  drawFish(ctx, w * 0.34, h * 0.17, 6, '#ffd166', '#fff3c4', 1);
  drawFish(ctx, w * 0.37, h * 0.20, 5.2, '#ffb44b', '#fff3c4', 1);
  drawFish(ctx, w * 0.62, h * 0.22, 5.6, '#7ee0d2', '#d4fffb', -1);
  drawFish(ctx, w * 0.18, h * 0.55, 5.6, '#f29bc1', '#ffe8f3', 1);
  drawFish(ctx, w * 0.84, h * 0.46, 5.4, '#9de3ee', '#d8f9ff', -1);
  drawFish(ctx, w * 0.48, h * 0.62, 5, '#ffa866', '#fff0b8', 1);
  paintOrb(ctx, w * 0.10, h * 0.80, 5, '#f06ba8');
  paintOrb(ctx, w * 0.52, h * 0.93, 4.6, '#3ee6c4');
  paintOrb(ctx, w * 0.93, h * 0.79, 4.8, '#ffd166');
  paintOrb(ctx, w * 0.08, h * 0.33, 3.8, '#9ff7ff');
  paintOrb(ctx, w * 0.95, h * 0.30, 3.8, '#f5a9e6');
  drawShell(ctx, w * 0.14, h * 0.93, 7, '#f0d2b6');
  drawShell(ctx, w * 0.42, h * 0.89, 6.5, '#e8b999');
  drawShell(ctx, w * 0.66, h * 0.95, 7, '#d99891');
  drawBranchCoral(ctx, w * 0.24, h * 0.80, 0.75, '#e06c8e');
  drawBranchCoral(ctx, w * 0.88, h * 0.90, 0.8, '#9958c9');

  paintPainterlyFinish(ctx, rng, w, h);
}
