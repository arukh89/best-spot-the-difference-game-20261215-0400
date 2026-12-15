import { getSceneDiffs } from './scenes.js';
import {
  makeRng, paintNebulaSky, paintBrushField, paintPoly, softGlow, paintStoneBlocks,
  paintHangingLantern, paintLanternGarland, paintLitWindows, paintReflectColumn,
  paintSparkles, paintPainterlyFinish, paintJar, paintOrb, paintBookStack, paintCrate,
} from './paint-kit.js';

function drawFruitCrate(ctx, rng, x, y, w, h, fruitCols) {
  ctx.fillStyle = '#472d25'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#241614'; ctx.lineWidth = 1.4; ctx.strokeRect(x, y, w, h);
  for (let i = 0; i < 11; i++) {
    ctx.fillStyle = fruitCols[i % fruitCols.length];
    ctx.beginPath(); ctx.arc(x + 5 + rng() * (w - 10), y + 2 + rng() * 6, 3.8 + rng() * 1.6, 0, Math.PI * 2); ctx.fill();
  }
}

function drawPerson(ctx, x, y, scale, rimColor) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(scale, scale);
  paintPoly(ctx, [[-8, 28], [-6, 4], [6, 4], [8, 28]], '#151224');
  ctx.fillStyle = '#151224';
  ctx.beginPath(); ctx.arc(0, -3, 5.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = rimColor; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(0, -3, 5.2, -0.6, 0.9); ctx.stroke();
  ctx.restore();
}

export function draw(ctx, w, h, side) {
  const rng = makeRng(411233);
  const diffs = getSceneDiffs('market');

  paintNebulaSky(ctx, rng, w, h * 0.56,
    [[0, '#0f1028'], [0.42, '#2d1e4a'], [0.8, '#66344f'], [1, '#994f4a']],
    [[0.18, 36, '#a85a73', 0.2, 10], [0.32, 30, '#db7c56', 0.14, 8]], 58
  );

  paintStoneBlocks(ctx, rng, 0, h * 0.24, w * 0.34, h * 0.42, 6, '#232037', '#3f3859');
  paintStoneBlocks(ctx, rng, w * 0.65, h * 0.20, w * 0.35, h * 0.46, 7, '#272238', '#463c5e');
  paintLitWindows(ctx, rng, w * 0.04, h * 0.28, 3, 1, 18, 16, 10, 8, 0.85, ['#ffca68', '#ffad4d']);
  paintLitWindows(ctx, rng, w * 0.69, h * 0.24, 3, 1, 16, 15, 14, 8, 0.85, ['#ffca68', '#ffad4d']);
  ctx.fillStyle = '#181424';
  ctx.fillRect(0, h * 0.34, w * 0.33, 5);
  ctx.fillRect(w * 0.66, h * 0.31, w * 0.34, 5);

  ctx.fillStyle = '#17152b'; ctx.fillRect(w * 0.34, h * 0.26, w * 0.31, h * 0.38);
  paintStoneBlocks(ctx, rng, w * 0.34, h * 0.26, w * 0.31, h * 0.16, 3, '#221f36', '#383254');

  ctx.save();
  ctx.fillStyle = '#382a42';
  ctx.beginPath();
  ctx.arc(w * 0.495, h * 0.48, 52, Math.PI, 0);
  ctx.lineTo(w * 0.495 + 52, h * 0.64); ctx.lineTo(w * 0.495 - 52, h * 0.64); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5a4d6e'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(w * 0.495, h * 0.48, 52, Math.PI, 0); ctx.stroke();
  softGlow(ctx, w * 0.495, h * 0.54, 54, '#ffab52', 0.36);
  ctx.fillStyle = '#c4533c'; ctx.fillRect(w * 0.43, h * 0.49, 24, 9);
  ctx.fillStyle = '#3d697a'; ctx.fillRect(w * 0.51, h * 0.50, 26, 9);
  paintHangingLantern(ctx, w * 0.46, h * 0.42, 0.5, true);
  paintHangingLantern(ctx, w * 0.53, h * 0.43, 0.46, true);
  ctx.restore();

  ctx.fillStyle = '#191628';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.24); ctx.quadraticCurveTo(w * 0.18, h * 0.14, w * 0.35, h * 0.24);
  ctx.lineTo(w * 0.35, h * 0.27); ctx.lineTo(0, h * 0.27); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(w * 0.64, h * 0.21); ctx.quadraticCurveTo(w * 0.82, h * 0.11, w, h * 0.21);
  ctx.lineTo(w, h * 0.24); ctx.lineTo(w * 0.64, h * 0.24); ctx.closePath(); ctx.fill();

  // Diff 4: Rooftop nightbird (side 1 only)
  if (side === 1) {
    const d4 = diffs[4], bx = d4.x * w, by = d4.y * h;
    ctx.fillStyle = '#141222';
    ctx.beginPath(); ctx.ellipse(bx, by + 4, 8, 5.5, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(bx + 6, by - 2, 4, 0, Math.PI * 2); ctx.fill();
    paintPoly(ctx, [[bx - 6, by + 5], [bx - 16, by + 9], [bx - 6, by + 9]], '#141222');
  }

  // Diff 1: Overhead festoon wire (5 vs 4 lanterns)
  {
    const d1 = diffs[1];
    ctx.strokeStyle = '#1a1524'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(w * 0.22, h * 0.14); ctx.quadraticCurveTo(w * 0.49, h * 0.21, w * 0.76, h * 0.13); ctx.stroke();
    const xs = side === 0 ? [0.32, 0.40, 0.48, 0.56, 0.64] : [0.32, 0.42, 0.54, 0.64];
    xs.forEach((xn, i) => {
      const ly = d1.y * h + Math.sin(((xn - 0.32) / 0.32) * Math.PI) * 14 - 4;
      paintHangingLantern(ctx, w * xn, ly, 0.88, true, '#ff9c47', i % 2 === 0 ? '#e8533b' : '#f2ad43');
    });
  }

  paintLanternGarland(ctx, w * 0.34, h * 0.32, w * 0.65, h * 0.32, 10, 4, 0.58, '#ffae4f', ['#e8583c', '#f5b247']);
  paintHangingLantern(ctx, w * 0.04, h * 0.36, 0.72, true, '#ffae4f', '#e8583c');
  ctx.fillStyle = '#334d6e'; ctx.fillRect(w * 0.29, h * 0.27, 14, 34);
  ctx.strokeStyle = '#e0b058'; ctx.lineWidth = 1; ctx.strokeRect(w * 0.29 + 2, h * 0.27 + 2, 10, 30);

  // Diff 5: Vertical silk banner (moon vs diamond)
  {
    const d5 = diffs[5], sx = d5.x * w, sy = d5.y * h;
    ctx.fillStyle = '#8b2f3f'; ctx.fillRect(sx - 12, sy - 24, 24, 52);
    ctx.strokeStyle = '#e7b95e'; ctx.lineWidth = 1.5; ctx.strokeRect(sx - 10, sy - 22, 20, 48);
    ctx.fillStyle = '#f5d27a';
    if (side === 0) { ctx.beginPath(); ctx.arc(sx, sy + 2, 6, 0, Math.PI * 2); ctx.fill(); }
    else paintPoly(ctx, [[sx, sy - 6], [sx + 7, sy + 2], [sx, sy + 10], [sx - 7, sy + 2]], '#f5d27a');
  }

  // Diff 2: Corner shop hanging lantern sign
  {
    const d2 = diffs[2], lx = d2.x * w, ly = d2.y * h;
    ctx.strokeStyle = '#1b1622'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(lx + 24, ly - 10); ctx.lineTo(lx, ly - 10); ctx.stroke();
    paintHangingLantern(ctx, lx, ly - 8, 1.25, side === 0, '#ffbd59', '#f0793c');
  }

  // Diff 0: Left spice stall awning stripes
  {
    const d0 = diffs[0], ax = d0.x * w - 70, ay = d0.y * h - 18, aw = 148, ah = 36, sw = aw / 8;
    ctx.fillStyle = '#2b1d1b';
    ctx.fillRect(ax + 4, ay + ah, 5, h * 0.22);
    ctx.fillRect(ax + aw - 10, ay + ah, 5, h * 0.22);
    for (let i = 0; i < 8; i++) {
      const col = side === 0 ? (i % 2 === 0 ? '#c8433b' : '#eba644') : (i % 2 === 0 ? '#2b8a89' : '#e6b85c');
      paintPoly(ctx, [[ax + i * sw + 8, ay], [ax + (i + 1) * sw + 8, ay], [ax + (i + 1) * sw, ay + ah], [ax + i * sw, ay + ah]], col);
    }
    softGlow(ctx, d0.x * w, ay + ah + 16, 46, '#ffb859', 0.26);
  }

  ctx.fillStyle = '#2b1d1b';
  ctx.fillRect(w * 0.63, h * 0.42, 5, h * 0.22);
  ctx.fillRect(w * 0.94, h * 0.42, 5, h * 0.22);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#3f456e' : '#c9934c';
    ctx.fillRect(w * 0.62 + i * 24, h * 0.37, 24, 24);
  }
  softGlow(ctx, w * 0.78, h * 0.48, 46, '#ffb859', 0.26);

  drawPerson(ctx, w * 0.47, h * 0.56, 0.85, '#ffb759');
  drawPerson(ctx, w * 0.52, h * 0.57, 0.78, '#ff9f47');
  drawPerson(ctx, w * 0.58, h * 0.58, 0.9, '#ffd078');

  // Diff 3: Hanging copper tea kettle
  if (side === 0) {
    const d3 = diffs[3], kx = d3.x * w, ky = d3.y * h;
    ctx.strokeStyle = '#1c1824'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(kx, ky - 18); ctx.lineTo(kx, ky - 5); ctx.stroke();
    ctx.fillStyle = '#cf7d46';
    ctx.beginPath(); ctx.ellipse(kx, ky + 3, 10, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#cf7d46'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(kx + 8, ky + 3); ctx.lineTo(kx + 16, ky - 3); ctx.stroke();
  }

  // Cobblestone market alley floor + puddle reflections
  ctx.fillStyle = '#191929'; ctx.fillRect(0, h * 0.63, w, h * 0.37);
  paintBrushField(ctx, rng, 0, h * 0.64, w, h * 0.36, ['#27263d', '#332b45', '#1d2236'], 80, 12, 30, 3.5, 0.35, 0, 0.12);
  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#2d2c47' : '#232238';
    ctx.beginPath(); ctx.ellipse(rng() * w, h * 0.64 + rng() * h * 0.34, 7 + rng() * 8, 3 + rng() * 2.5, 0, 0, Math.PI * 2); ctx.fill();
  }
  softGlow(ctx, w * 0.24, h * 0.72, 74, '#ff9f47', 0.24);
  softGlow(ctx, w * 0.50, h * 0.69, 64, '#ffb95e', 0.22);
  softGlow(ctx, w * 0.78, h * 0.72, 74, '#ff9f47', 0.24);
  paintReflectColumn(ctx, rng, w * 0.495, h * 0.65, h * 0.92, 24, '#ffa64f', 0.16);
  paintReflectColumn(ctx, rng, w * 0.15, h * 0.68, h * 0.95, 16, '#ff9547', 0.14);

  // Left market stall counter + Diff 8: Spice mound color
  ctx.fillStyle = '#3d2825'; ctx.fillRect(w * 0.05, h * 0.58, w * 0.39, 32);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#d9483b' : '#e89a3c';
    ctx.fillRect(w * 0.07 + i * 11, h * 0.47, 4, 16);
  }
  const spiceColors = ['#d96b38', side === 0 ? '#f0be3d' : '#c93838', '#7b9e4b'];
  const spiceXs = [w * 0.18, diffs[8].x * w, w * 0.31];
  const by = diffs[8].y * h;
  spiceXs.forEach((sx, i) => {
    paintPoly(ctx, [[sx - 15, by + 6], [sx, by - 12], [sx + 15, by + 6]], spiceColors[i]);
    ctx.fillStyle = '#5a3a2e'; ctx.fillRect(sx - 16, by + 5, 32, 7);
  });

  drawFruitCrate(ctx, rng, w * 0.02, h * 0.76, 44, 28, ['#f27c38', '#ffb347']);
  drawFruitCrate(ctx, rng, w * 0.04, h * 0.86, 48, 30, ['#d93b48', '#f25c54']);
  drawFruitCrate(ctx, rng, w * 0.64, h * 0.62, 42, 24, ['#6ea847', '#f0c243']);
  ctx.fillStyle = '#755a42';
  ctx.beginPath(); ctx.ellipse(w * 0.94, h * 0.89, 20, 14, -0.2, 0, Math.PI * 2); ctx.fill();

  // Diff 6: Cobalt ceramic amphora
  {
    const d6 = diffs[6], vx = d6.x * w, vy = d6.y * h;
    ctx.fillStyle = '#6f2e3a'; ctx.fillRect(vx - 34, vy + 14, 68, 20);
    ctx.strokeStyle = '#e0a958'; ctx.lineWidth = 1.4; ctx.strokeRect(vx - 31, vy + 17, 62, 14);
    ctx.save();
    ctx.translate(vx, vy + 18); ctx.scale(1, side === 0 ? 1.05 : 0.62);
    ctx.fillStyle = '#335d96';
    ctx.beginPath(); ctx.ellipse(0, -18, 13, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5889c4'; ctx.fillRect(-6, -42, 12, 8);
    ctx.restore();
  }

  // Diff 7: Low wooden stool with moved brass tea tray
  {
    const d7 = diffs[7], sx = d7.x * w, sy = d7.y * h;
    ctx.fillStyle = '#472f29';
    ctx.fillRect(sx - 34, sy + 6, 68, 10);
    ctx.fillRect(sx - 28, sy + 16, 8, 22);
    ctx.fillRect(sx + 20, sy + 16, 8, 22);
    const tx = sx + (side === 0 ? -13 : 13);
    ctx.fillStyle = '#e0ad4f'; ctx.fillRect(tx - 13, sy + 2, 26, 4);
    ctx.fillStyle = '#b57b34'; ctx.beginPath(); ctx.arc(tx, sy - 3, 6, 0, Math.PI * 2); ctx.fill();
  }

  // Diff 9: Right noodle cart + steam + lacquer bowl stack
  {
    const d9 = diffs[9], cx = d9.x * w, cy = d9.y * h;
    ctx.fillStyle = '#3d2a28'; ctx.fillRect(cx - 46, cy + 8, 92, 42);
    ctx.fillStyle = '#573c35'; ctx.fillRect(cx - 50, cy + 4, 100, 8);
    ctx.fillStyle = '#6f7385'; ctx.fillRect(cx - 34, cy - 10, 24, 14);
    softGlow(ctx, cx - 22, cy - 26, 26, '#f7e5c6', 0.28);
    ctx.strokeStyle = 'rgba(250,238,218,0.35)'; ctx.lineWidth = 2;
    for (const dx of [-27, -18]) {
      ctx.beginPath(); ctx.moveTo(cx + dx, cy - 12); ctx.quadraticCurveTo(cx + dx - 6, cy - 24, cx + dx + 3, cy - 36); ctx.stroke();
    }
    const count = side === 0 ? 3 : 4;
    for (let i = 0; i < count; i++) {
      const bowlY = cy - i * 6;
      ctx.fillStyle = i % 2 === 0 ? '#b93b37' : '#2a2433';
      ctx.beginPath(); ctx.arc(cx + 12, bowlY, 10, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#e4b35b'; ctx.fillRect(cx + 2, bowlY - 1, 20, 2);
    }
  }

  paintSparkles(ctx, rng, 0, h * 0.16, w, h * 0.78, 42, ['#ffb85c', '#ffd98a', '#ff7c4d'], 0.8, 2.0, 0.48);

  // v3 density: spice jars, hanging orbs, fabric bolts, alley crates.
  paintJar(ctx, w * 0.08, h * 0.56, 1.05, '#c8433b', '#f2d492');
  paintJar(ctx, w * 0.135, h * 0.58, 0.9, '#2b8a89', '#e8b34b');
  paintJar(ctx, w * 0.90, h * 0.58, 1, '#e89a3c', '#8b2f3f');
  paintJar(ctx, w * 0.955, h * 0.66, 0.85, '#3d697a', '#ffd166');
  paintJar(ctx, w * 0.44, h * 0.90, 0.95, '#7b9e4b', '#f2d492');
  paintOrb(ctx, w * 0.38, h * 0.30, 5, '#ffb44b');
  paintOrb(ctx, w * 0.60, h * 0.33, 4.6, '#ff7c4d');
  paintOrb(ctx, w * 0.58, h * 0.60, 4.4, '#ffd98a');
  paintOrb(ctx, w * 0.20, h * 0.66, 4.2, '#7ee0d2');
  paintBookStack(ctx, w * 0.46, h * 0.71, ['#8b2f3f', '#2b8a89', '#e89a3c']);
  paintBookStack(ctx, w * 0.70, h * 0.90, ['#334d7a', '#c8433b']);
  paintCrate(ctx, w * 0.34, h * 0.94, 28, 21);
  paintCrate(ctx, w * 0.62, h * 0.96, 26, 19);

  paintPainterlyFinish(ctx, rng, w, h);
}
