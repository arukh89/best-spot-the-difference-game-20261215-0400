import { getSceneDiffs } from './scenes.js';
import {
  makeRng, paintNebulaSky, paintBrushField, paintPoly, softGlow, softCloudBand,
  paintWater, paintReflectColumn, paintFoliageCluster, paintPalmFrond, paintMonsteraLeaf,
  paintHangingLantern, paintLanternGarland, paintSparkles, paintPainterlyFinish,
  paintJar, paintOrb, paintMiniPot, paintBookStack,
} from './paint-kit.js';

function drawOrchidBloom(ctx, x, y, petalColor, coreColor, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i / 5) * Math.PI * 2 - Math.PI / 2);
    ctx.fillStyle = petalColor;
    ctx.beginPath(); ctx.ellipse(0, -7, 4.6, 7.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = coreColor;
  ctx.beginPath(); ctx.arc(0, 0, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawButterfly(ctx, x, y, colA, colB, s = 1, rot = -0.3) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = colA;
  ctx.beginPath();
  ctx.ellipse(-5, -3, 5.5, 3.8, -0.4, 0, Math.PI * 2);
  ctx.ellipse(5, -3, 5.5, 3.8, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = colB;
  ctx.beginPath();
  ctx.ellipse(-4, 3, 3.8, 2.8, 0.3, 0, Math.PI * 2);
  ctx.ellipse(4, 3, 3.8, 2.8, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#181a24';
  ctx.fillRect(-0.8, -5, 1.6, 10);
  ctx.restore();
}

function drawPottedPlant(ctx, rng, x, y, potW, potH, leafCols, bloomCol = null) {
  paintPoly(ctx, [[x - potW * 0.5, y], [x + potW * 0.5, y], [x + potW * 0.36, y + potH], [x - potW * 0.36, y + potH]], '#a8543a');
  ctx.fillStyle = '#c46a4b';
  ctx.fillRect(x - potW * 0.54, y - 2, potW * 1.08, 3);
  paintFoliageCluster(ctx, rng, x, y - 6, potW * 0.8, 9, leafCols, 10, 'leaf');
  if (bloomCol) {
    drawOrchidBloom(ctx, x - 3, y - 10, bloomCol, '#ffe999', 0.45);
    drawOrchidBloom(ctx, x + 5, y - 8, bloomCol, '#ffe999', 0.4);
  }
}

export function draw(ctx, w, h, side) {
  const rng = makeRng(209113);
  const diffs = getSceneDiffs('glasshouse');

  paintNebulaSky(ctx, rng, w, h * 0.66,
    [[0, '#0b142e'], [0.42, '#182b4f'], [0.82, '#2a4a69'], [1, '#1a2d3e']],
    [[0.2, 46, '#5c84b8', 0.18, 10], [0.36, 40, '#44768c', 0.14, 10]], 75
  );

  softGlow(ctx, w * 0.30, h * 0.19, 70, '#d9ecff', 0.32);
  ctx.fillStyle = '#eef5ff';
  ctx.beginPath(); ctx.arc(w * 0.30, h * 0.19, 17, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.strokeStyle = 'rgba(195, 232, 255, 0.08)';
  ctx.lineWidth = 10;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(w * (0.08 + i * 0.16), 0);
    ctx.lineTo(w * (0.02 + i * 0.16), h * 0.52);
    ctx.stroke();
  }
  ctx.strokeStyle = '#1e2736';
  for (let i = -4; i <= 4; i++) {
    ctx.lineWidth = i % 2 === 0 ? 4.2 : 2.2;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + i * 76, h * 0.62);
    ctx.quadraticCurveTo(w * 0.5 + i * 48, h * 0.14, w * 0.5, -20);
    ctx.stroke();
  }
  for (let r = 1; r <= 4; r++) {
    const yy = r * h * 0.135;
    ctx.lineWidth = r === 4 ? 5.5 : 2.5;
    ctx.beginPath(); ctx.moveTo(0, yy); ctx.quadraticCurveTo(w * 0.5, yy - 24, w, yy); ctx.stroke();
  }
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath(); ctx.arc((i + 0.5) * (w / 9), h * 0.42, 16, Math.PI, 0); ctx.stroke();
  }
  ctx.restore();

  // Layered palm fronds & leafy botanical clusters
  for (const [px, py, len, ang, dr, col, cnt] of [
    [w * 0.02, h * 0.54, 128, -0.78, 34, '#184237', 16],
    [w * 0.08, h * 0.58, 118, -0.45, 28, '#235947', 15],
    [w * 0.98, h * 0.52, 132, -2.35, -34, '#184237', 16],
    [w * 0.92, h * 0.58, 118, -2.65, -28, '#235947', 15],
    [w * 0.48, h * 0.56, 98, -1.9, -18, '#1b473b', 13],
    [w * 0.52, h * 0.56, 98, -1.25, 18, '#215444', 13],
  ]) paintPalmFrond(ctx, px, py, len, ang, dr, col, cnt);

  paintFoliageCluster(ctx, rng, w * 0.14, h * 0.46, 78, 72, ['#14362e', '#1f4f40', '#2d6c51', '#387d5c'], 44, 'leaf');
  paintFoliageCluster(ctx, rng, w * 0.85, h * 0.44, 74, 70, ['#14362e', '#1f4f40', '#2d6c51', '#387d5c'], 44, 'leaf');
  paintFoliageCluster(ctx, rng, w * 0.50, h * 0.50, 108, 46, ['#163b32', '#235645', '#2e6b53'], 42, 'leaf');

  softCloudBand(ctx, rng, w, h * 0.52, 34, 10, '#8fe0cf', 0.11);
  paintLanternGarland(ctx, w * 0.02, h * 0.14, w * 0.34, h * 0.10, 16, 4, 0.52, '#ffbe62', ['#f5a94c', '#e66c5c']);
  paintLanternGarland(ctx, w * 0.66, h * 0.10, w * 0.98, h * 0.14, 16, 4, 0.52, '#ffbe62', ['#f5a94c', '#e66c5c']);

  for (const [ox, oy, pc, cc, sc] of [
    [w * 0.13, h * 0.34, '#c483eb', '#fff09c', 0.65], [w * 0.16, h * 0.38, '#c483eb', '#fff09c', 0.55],
    [w * 0.39, h * 0.46, '#f282a8', '#ffe38f', 0.62], [w * 0.42, h * 0.43, '#f282a8', '#ffe38f', 0.55],
    [w * 0.61, h * 0.45, '#ff9c6e', '#fff2a6', 0.6], [w * 0.65, h * 0.48, '#f0d7a8', '#e65a7b', 0.58],
    [w * 0.88, h * 0.38, '#d97be6', '#ffe994', 0.62],
  ]) drawOrchidBloom(ctx, ox, oy, pc, cc, sc);

  // Diff 0: Central hanging brass chandelier lamp
  {
    const d0 = diffs[0], cx = d0.x * w, cy = d0.y * h;
    ctx.strokeStyle = '#252129';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, cy - 12); ctx.stroke();
    if (side === 0) softGlow(ctx, cx, cy + 6, 52, '#ffc764', 0.58);
    ctx.fillStyle = '#8b6a38';
    ctx.beginPath(); ctx.moveTo(cx - 20, cy + 2); ctx.quadraticCurveTo(cx, cy - 18, cx + 20, cy + 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = side === 0 ? '#ffe79e' : '#3b4459';
    ctx.beginPath(); ctx.arc(cx, cy + 8, 9, 0, Math.PI * 2); ctx.fill();
  }
  paintHangingLantern(ctx, w * 0.22, h * 0.22, 0.9, true, '#ffbe62', '#eba044');
  paintHangingLantern(ctx, w * 0.78, h * 0.22, 0.9, true, '#ffbe62', '#eba044');

  // Diff 2: Perched glasshouse finch
  {
    const d2 = diffs[2], bx = d2.x * w, by = d2.y * h;
    ctx.strokeStyle = '#242c3b';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(bx - 36, by + 10); ctx.lineTo(bx + 36, by + 10); ctx.stroke();
    if (side === 0) {
      ctx.fillStyle = '#e6b25b';
      ctx.beginPath(); ctx.ellipse(bx, by + 1, 9, 6, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2c2938';
      ctx.beginPath(); ctx.arc(bx - 7, by - 4, 4.5, 0, Math.PI * 2); ctx.fill();
      paintPoly(ctx, [[bx + 7, by + 2], [bx + 16, by + 6], [bx + 6, by + 6]], '#2c2938');
    }
  }

  // Conservatory flagstone floor
  ctx.fillStyle = '#202636';
  ctx.fillRect(0, h * 0.62, w, h * 0.38);
  paintBrushField(ctx, rng, 0, h * 0.62, w, h * 0.38, ['#283145', '#1d2433', '#2e3a4a'], 70, 14, 34, 4, 0.28, 0, 0.15);
  ctx.strokeStyle = '#151a24';
  ctx.lineWidth = 1.2;
  for (let row = 0; row < 6; row++) {
    const fy = h * (0.64 + row * 0.062);
    ctx.beginPath(); ctx.moveTo(0, fy); ctx.lineTo(w, fy); ctx.stroke();
    for (let col = 0; col < 10; col++) {
      const fx = col * 64 + (row % 2) * 32;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 12, fy + h * 0.062); ctx.stroke();
    }
  }

  // Tiered plant shelves on BOTH left & right walls
  ctx.fillStyle = '#362724';
  for (const [sx, sy, sw] of [[w * 0.015, h * 0.49, w * 0.13], [w * 0.015, h * 0.59, w * 0.14], [w * 0.84, h * 0.39, w * 0.14], [w * 0.83, h * 0.48, w * 0.15]]) {
    ctx.fillRect(sx, sy, sw, 6);
  }
  for (const [px, py, ph] of [[w * 0.025, h * 0.42, h * 0.24], [w * 0.13, h * 0.42, h * 0.24], [w * 0.85, h * 0.34, h * 0.18], [w * 0.96, h * 0.34, h * 0.18]]) {
    ctx.fillRect(px, py, 4, ph);
  }
  for (const [px, py, pw, ph, lc, bc] of [
    [w * 0.05, h * 0.45, 13, 11, ['#2d6b4c', '#3d8a60'], '#f07eb8'],
    [w * 0.10, h * 0.45, 12, 11, ['#265c42', '#357855'], '#f5c756'],
    [w * 0.06, h * 0.55, 14, 11, ['#22523c', '#387c5b'], '#c985eb'],
    [w * 0.12, h * 0.55, 12, 11, ['#2c694b', '#418f64'], null],
    [w * 0.88, h * 0.35, 13, 10, ['#2c6b4e', '#3e8c64'], '#ff9468'],
    [w * 0.93, h * 0.35, 12, 10, ['#235740', '#367c57'], '#f0d989'],
    [w * 0.88, h * 0.44, 14, 10, ['#276146', '#3d8660'], '#ea78b4'],
    [w * 0.94, h * 0.44, 12, 10, ['#1e4c38', '#317050'], null],
  ]) drawPottedPlant(ctx, rng, px, py, pw, ph, lc, bc);

  // Diff 4: Mosaic tile band
  {
    const d4 = diffs[4], tx = d4.x * w - 58, ty = d4.y * h - 14;
    ctx.fillStyle = '#1b202e';
    ctx.fillRect(tx, ty, 116, 28);
    if (side === 0) {
      for (let i = 0; i < 8; i++) {
        const cx = tx + 8 + i * 14;
        paintPoly(ctx, [[cx, ty + 4], [cx + 6, ty + 14], [cx, ty + 24], [cx - 6, ty + 14]], i % 2 === 0 ? '#b58d56' : '#3e5970');
      }
    } else {
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#b58d56' : '#3e5970';
        ctx.fillRect(tx + 4 + i * 11, ty + 4, 6, 20);
      }
    }
  }

  // Reflecting fountain pool + koi shapes
  ctx.save();
  ctx.fillStyle = '#484f63';
  ctx.beginPath(); ctx.ellipse(w * 0.50, h * 0.77, 122, 46, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#68718a'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(w * 0.50, h * 0.77, 110, 38, 0, 0, Math.PI * 2); ctx.clip();
  paintWater(ctx, rng, w * 0.28, h * 0.67, w * 0.44, h * 0.22, '#1f495c', '#0e2233', ['#7cc3d0', '#ffe09b', '#4d929e']);
  paintReflectColumn(ctx, rng, w * 0.50, h * 0.70, h * 0.85, 22, '#ffe099', 0.24);
  for (const [kx, ky, ang, col] of [[w * 0.40, h * 0.78, 0.35, '#f26d3d'], [w * 0.59, h * 0.79, -2.5, '#ff9a52'], [w * 0.47, h * 0.81, -0.2, '#e85b3a']]) {
    ctx.save();
    ctx.translate(kx, ky); ctx.rotate(ang); ctx.globalAlpha = 0.78; ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, 0, 11, 4.2, 0, 0, Math.PI * 2); ctx.fill();
    paintPoly(ctx, [[-10, 0], [-17, -4.5], [-17, 4.5]], col);
    ctx.fillStyle = '#fff3e0';
    ctx.beginPath(); ctx.arc(3, -1, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Lily pads + Diff 3: extra pink lotus bloom
  for (const [px, py, pr] of [[w * 0.44, h * 0.76, 17], [w * 0.54, h * 0.78, 15], [diffs[3].x * w + 18, diffs[3].y * h + 4, 16]]) {
    ctx.fillStyle = '#2d6c4d';
    ctx.beginPath(); ctx.ellipse(px, py, pr, pr * 0.55, 0, 0.2, Math.PI * 2 - 0.2); ctx.fill();
  }
  drawOrchidBloom(ctx, w * 0.44, h * 0.75, '#f29bc1', '#ffe17d', 0.85);
  drawOrchidBloom(ctx, w * 0.51, h * 0.77, '#f8e6d0', '#ffcf5c', 0.75);
  if (side === 1) drawOrchidBloom(ctx, diffs[3].x * w + 16, diffs[3].y * h + 1, '#ff7db4', '#fff099', 0.95);

  // Diff 1: Hero orchid cluster on left stone pedestal
  {
    const d1 = diffs[1], ox = d1.x * w, oy = d1.y * h;
    ctx.fillStyle = '#4d5061'; ctx.fillRect(ox - 18, oy + 26, 36, 52);
    ctx.fillStyle = '#62667a'; ctx.fillRect(ox - 22, oy + 24, 44, 6);
    paintPoly(ctx, [[ox - 22, oy + 14], [ox + 22, oy + 14], [ox + 16, oy + 34], [ox - 16, oy + 34]], '#a85940');
    ctx.strokeStyle = '#336b4b'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(ox, oy + 14); ctx.quadraticCurveTo(ox - 22, oy - 16, ox + 12, oy - 28);
    ctx.moveTo(ox + 4, oy + 14); ctx.quadraticCurveTo(ox + 24, oy - 6, ox + 18, oy - 20);
    ctx.stroke();
    const petal = side === 0 ? '#e3559e' : '#f2b738', core = side === 0 ? '#ffe596' : '#852e4e';
    softGlow(ctx, ox, oy - 6, 36, petal, 0.28);
    drawOrchidBloom(ctx, ox - 10, oy - 10, petal, core, 1.15);
    drawOrchidBloom(ctx, ox + 10, oy - 22, petal, core, 1.05);
    drawOrchidBloom(ctx, ox + 16, oy - 3, petal, core, 1.0);
  }

  // Diff 6: Wooden shelf on lower-left with terracotta pots (4 vs 3)
  {
    const d6 = diffs[6], sx = d6.x * w, sy = d6.y * h;
    ctx.fillStyle = '#473028';
    ctx.fillRect(sx - 44, sy + 12, 88, 9);
    ctx.fillRect(sx - 38, sy + 21, 7, 26);
    ctx.fillRect(sx + 31, sy + 21, 7, 26);
    for (const dx of (side === 0 ? [-30, -10, 10, 30] : [-26, 0, 26])) {
      paintPoly(ctx, [[sx + dx - 7, sy], [sx + dx + 7, sy], [sx + dx + 5, sy + 12], [sx + dx - 5, sy + 12]], '#b45a3d');
      ctx.fillStyle = '#336b48';
      ctx.beginPath(); ctx.arc(sx + dx, sy - 4, 5, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Diff 7: Wrought iron side table with moved firefly glass cloche
  {
    const d7 = diffs[7], tx = d7.x * w, ty = d7.y * h;
    ctx.fillStyle = '#252936';
    ctx.fillRect(tx - 32, ty + 12, 64, 6);
    ctx.fillRect(tx - 24, ty + 18, 4, 34);
    ctx.fillRect(tx + 20, ty + 18, 4, 34);
    const cx = tx + (side === 0 ? -13 : 13), cy = ty;
    softGlow(ctx, cx, cy, 24, '#aef58c', 0.45);
    ctx.fillStyle = 'rgba(205,245,225,0.36)';
    ctx.beginPath(); ctx.arc(cx, cy + 2, 10, Math.PI, 0); ctx.lineTo(cx + 10, cy + 12); ctx.lineTo(cx - 10, cy + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e5ff9c';
    ctx.beginPath(); ctx.arc(cx - 2, cy + 4, 2, 0, Math.PI * 2); ctx.arc(cx + 3, cy + 7, 1.8, 0, Math.PI * 2); ctx.fill();
  }

  // Diff 5: Copper watering can
  {
    const d5 = diffs[5], sc = side === 0 ? 1.08 : 0.68;
    ctx.save();
    ctx.translate(d5.x * w, d5.y * h); ctx.scale(sc, sc);
    ctx.fillStyle = '#c87443'; ctx.fillRect(-14, -10, 26, 24);
    ctx.fillStyle = '#e0935e'; ctx.fillRect(-12, -8, 7, 20);
    ctx.strokeStyle = '#9e532b'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(12, 0, 10, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-28, -10); ctx.stroke();
    ctx.fillStyle = '#e0935e';
    ctx.beginPath(); ctx.arc(-29, -11, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  drawButterfly(ctx, w * 0.37, h * 0.48, '#72d9f5', '#429ec4', 0.9, -0.35);
  drawButterfly(ctx, w * 0.63, h * 0.42, '#ffae63', '#e06358', 0.85, 0.3);
  drawButterfly(ctx, w * 0.41, h * 0.62, '#e89bf2', '#a85cc9', 0.72, -0.2);
  paintSparkles(ctx, rng, w * 0.08, h * 0.16, w * 0.84, h * 0.68, 45, ['#d5ff9e', '#ffe08f', '#9fe8ff'], 0.9, 2.2, 0.55);

  // Framing monstera & palm leaves in all 4 corners
  paintMonsteraLeaf(ctx, w * 0.01, h * 0.98, 66, -0.55, '#133329', '#2c664f');
  paintMonsteraLeaf(ctx, w * 0.05, h * 1.0, 56, -1.05, '#1d4b3b', '#367a5e');
  paintMonsteraLeaf(ctx, w * 0.99, h * 0.98, 66, -2.55, '#133329', '#2c664f');
  paintMonsteraLeaf(ctx, w * 0.95, h * 1.0, 56, -2.10, '#1d4b3b', '#367a5e');
  paintPalmFrond(ctx, -6, h * 0.04, 88, 0.45, 22, '#133329', 11);
  paintPalmFrond(ctx, w + 6, h * 0.04, 88, 2.68, -22, '#133329', 11);

  // Floor clutter: fallen petals, small pots, tools, seed trays (identical
  // both sides) so the flagstone floor is a hiding place, not a void.
  paintBrushField(ctx, rng, w * 0.06, h * 0.78, w * 0.88, h * 0.20, ['#2c4a3e', '#3d5c4a', '#5c4a6b'], 54, 10, 28, 2.4, 0.28, 0, 0.08);
  paintSparkles(ctx, rng, w * 0.08, h * 0.80, w * 0.84, h * 0.18, 42, ['#f2a8c8', '#ffe08f', '#a8e8c8'], 0.8, 1.9, 0.5);
  for (const [fx, fy, fs, col] of [[0.22, 0.93, 1, '#b86a4a'], [0.58, 0.95, 0.85, '#8a6a9c'], [0.70, 0.90, 0.75, '#4a8a7a'], [0.38, 0.97, 0.7, '#c89a5a']]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(w * fx - 10 * fs, h * fy - 12 * fs); ctx.lineTo(w * fx + 10 * fs, h * fy - 12 * fs);
    ctx.lineTo(w * fx + 7 * fs, h * fy); ctx.lineTo(w * fx - 7 * fs, h * fy); ctx.closePath(); ctx.fill();
    paintFoliageCluster(ctx, rng, w * fx, h * fy - 16 * fs, 12 * fs, 8 * fs, ['#2e7a5a', '#48a87a', '#e47eb8'], 10, 'leaf');
  }

  // v3 density: shelf pots, potion jars, firefly orbs, seed books.
  paintMiniPot(ctx, w * 0.06, h * 0.36, 1, '#a8543c', '#f28bb4');
  paintMiniPot(ctx, w * 0.94, h * 0.38, 1, '#3d697a', '#ffd166');
  paintMiniPot(ctx, w * 0.64, h * 0.64, 0.9, '#6b4a8a', '#7ee0d2');
  paintMiniPot(ctx, w * 0.36, h * 0.66, 0.85, '#b86a4a', '#ffae63');
  paintJar(ctx, w * 0.58, h * 0.90, 1, '#4a8a7a', '#e8b34b');
  paintJar(ctx, w * 0.905, h * 0.90, 0.9, '#8a5aa8', '#f2d492');
  paintJar(ctx, w * 0.10, h * 0.58, 0.85, '#3d7a8a', '#ffd166');
  paintOrb(ctx, w * 0.18, h * 0.20, 4.6, '#ffe08f');
  paintOrb(ctx, w * 0.84, h * 0.15, 4.2, '#9fe8ff');
  paintOrb(ctx, w * 0.44, h * 0.33, 4, '#f2a8c8');
  paintOrb(ctx, w * 0.70, h * 0.48, 4, '#d5ff9e');
  paintBookStack(ctx, w * 0.08, h * 0.92, ['#3d697a', '#a8543c', '#4a8a5a']);
  paintBookStack(ctx, w * 0.68, h * 0.97, ['#6b4a8a', '#c89a5a']);

  paintPainterlyFinish(ctx, rng, w, h);
}
