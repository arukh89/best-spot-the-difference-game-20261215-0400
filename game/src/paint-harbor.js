import { getSceneDiffs } from './scenes.js';
import {
  makeRng, paintNebulaSky, paintBrushField, paintPoly, softGlow, softCloudBand,
  paintMountainRidge, paintWater, paintReflectColumn, paintFoliageCluster, paintStoneBlocks,
  paintCrate, paintHangingLantern, paintLanternGarland, paintLitWindows, paintReedCluster,
  paintSparkles, paintPainterlyFinish, paintJar, paintOrb, paintMiniPot,
} from './paint-kit.js';

function drawSailboat(ctx, x, y, scale, sailCol, trimCol, isHero = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  paintPoly(ctx, [[-58, 26], [60, 21], [40, 46], [-42, 46]], '#1c1526');
  ctx.fillStyle = '#332538';
  ctx.fillRect(-46, 26, 94, 6);
  ctx.fillStyle = trimCol;
  ctx.fillRect(-45, 31, 90, 4.5);
  ctx.strokeStyle = '#3d2c38';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-55, 25); ctx.lineTo(-76, 17);
  ctx.stroke();

  ctx.fillStyle = '#2d2233';
  ctx.fillRect(-24, 14, 38, 12);
  ctx.fillStyle = '#ffd67a';
  for (const px of [-14, -2, 9]) {
    ctx.beginPath(); ctx.arc(px, 20, 2.5, 0, Math.PI * 2); ctx.fill();
  }

  ctx.strokeStyle = '#3b2c38';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-2, 26); ctx.lineTo(-2, -88);
  ctx.moveTo(-2, 16); ctx.lineTo(48, 15);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(235, 220, 198, 0.32)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-2, -86); ctx.lineTo(-74, 17);
  ctx.moveTo(-2, -86); ctx.lineTo(54, 21);
  ctx.stroke();

  paintPoly(ctx, [[-2, -88], [15, -84], [-2, -80]], sailCol);
  ctx.fillStyle = '#efe4cf';
  ctx.beginPath();
  ctx.moveTo(1, -82);
  ctx.quadraticCurveTo(46, -28, 48, 14);
  ctx.lineTo(1, 16);
  ctx.closePath();
  ctx.fill();
  paintPoly(ctx, [[1, -26], [36, -15], [42, 4], [1, 4]], sailCol);
  paintPoly(ctx, [[-5, -72], [-48, 13], [-5, 16]], '#d8cab4');
  if (isHero) paintHangingLantern(ctx, -28, 11, 0.72, true, '#ffbe58', '#f2783d');
  ctx.restore();
}

function drawCoiledRope(ctx, x, y, rx, ry, col = '#b89462') {
  ctx.save();
  for (const [lw, sc] of [[3.5, '#33241c'], [2, col]]) {
    ctx.strokeStyle = sc;
    ctx.lineWidth = lw;
    for (let i = 3; i >= 1; i--) {
      ctx.beginPath();
      ctx.ellipse(x, y - (3 - i) * 2.2, rx * (i / 3), ry * (i / 3), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawGull(ctx, gx, gy, s) {
  ctx.save();
  ctx.strokeStyle = '#251e3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(gx - 12 * s, gy + 3 * s);
  ctx.quadraticCurveTo(gx - 5 * s, gy - 6 * s, gx, gy);
  ctx.quadraticCurveTo(gx + 5 * s, gy - 6 * s, gx + 12 * s, gy + 3 * s);
  ctx.stroke();
  ctx.restore();
}

export function draw(ctx, w, h, side) {
  const rng = makeRng(104729);
  const diffs = getSceneDiffs('harbor');
  const horizonY = h * 0.56;

  paintNebulaSky(ctx, rng, w, h * 0.62,
    [[0, '#0c1330'], [0.28, '#1e2452'], [0.58, '#623a68'], [0.82, '#c46858'], [1, '#f2a663']],
    [[0.18, 56, '#7a528a', 0.24, 14], [0.33, 46, '#c76c6e', 0.22, 12], [0.45, 36, '#f2a162', 0.22, 12]], 95
  );

  const mx = w * 0.45, my = h * 0.16;
  softGlow(ctx, mx, my, 66, '#ffe5a8', 0.34);
  ctx.fillStyle = '#fff3cf';
  ctx.beginPath(); ctx.arc(mx, my, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1b204a';
  ctx.beginPath(); ctx.arc(mx + 6.5, my - 3, 14, 0, Math.PI * 2); ctx.fill();

  drawGull(ctx, w * 0.27, h * 0.13, 0.7);
  drawGull(ctx, w * 0.32, h * 0.17, 0.56);

  paintMountainRidge(ctx, rng, w, horizonY - 30, 56, 24, '#2c2b54', 'rgba(220,136,112,0.28)', 34, '#6e4e73');
  paintMountainRidge(ctx, rng, w, horizonY - 14, 38, 28, '#202446', 'rgba(180,114,104,0.2)', 24);
  paintMountainRidge(ctx, rng, w, horizonY - 4, 22, 34, '#171f39');

  paintWater(ctx, rng, 0, horizonY, w, h - horizonY, '#2b3460', '#0a1228', ['#f2a66b', '#829ad1', '#4d699e', '#ffd185', '#d97562']);
  softCloudBand(ctx, rng, w, horizonY + 12, 20, 12, '#f09f65', 0.16);
  paintReflectColumn(ctx, rng, mx, horizonY + 6, h * 0.96, 24, '#ffe4a6', 0.34);
  paintReflectColumn(ctx, rng, mx, horizonY + 10, h * 0.92, 10, '#fff4cf', 0.28);
  paintSparkles(ctx, rng, 0, horizonY + 8, w, h - horizonY - 16, 75, ['#ffe09e', '#9cc6f5', '#ffb373'], 0.8, 2.0, 0.45);

  // Left headland + keeper cottage + Lighthouse (Diff 0)
  paintPoly(ctx, [[0, horizonY + 14], [w * 0.22, horizonY + 4], [w * 0.27, horizonY + 28], [0, horizonY + 42]], '#151b33');
  paintFoliageCluster(ctx, rng, w * 0.06, horizonY + 12, 28, 12, ['#162d36', '#214247', '#0f1f29'], 18);
  paintFoliageCluster(ctx, rng, w * 0.21, horizonY + 16, 20, 10, ['#162d36', '#214247', '#0f1f29'], 14);

  ctx.fillStyle = '#2d2b44';
  ctx.fillRect(w * 0.04, horizonY - 12, 34, 24);
  paintPoly(ctx, [[w * 0.03, horizonY - 12], [w * 0.07, horizonY - 24], [w * 0.11, horizonY - 12]], '#472a3b');
  softGlow(ctx, w * 0.068, horizonY - 2, 14, '#ffc262', 0.45);
  ctx.fillStyle = '#ffdc82';
  ctx.fillRect(w * 0.056, horizonY - 6, 7, 8);
  ctx.fillRect(w * 0.078, horizonY - 6, 7, 8);

  const d0 = diffs[0], lx = d0.x * w, ly = d0.y * h;
  ctx.fillStyle = '#272c44';
  ctx.fillRect(lx - 15, horizonY + 4, 30, 14);
  paintPoly(ctx, [[lx - 12, horizonY + 6], [lx - 6.5, ly + 8], [lx + 6.5, ly + 8], [lx + 12, horizonY + 6]], '#d6dae6');
  paintPoly(ctx, [[lx + 2, ly + 8], [lx + 6.5, ly + 8], [lx + 12, horizonY + 6], [lx + 3, horizonY + 6]], 'rgba(20,26,52,0.24)');
  ctx.fillStyle = '#a83e42';
  ctx.fillRect(lx - 8.5, ly + 22, 17, 13);
  ctx.fillRect(lx - 10, ly + 46, 20, 14);
  ctx.fillStyle = '#ffd578';
  ctx.fillRect(lx - 2, ly + 37, 4, 6);
  ctx.fillRect(lx - 2, ly + 64, 4, 6);
  ctx.fillStyle = '#1d2238';
  ctx.fillRect(lx - 10, ly + 5, 20, 4);
  ctx.strokeStyle = '#1d2238';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(lx - 9, ly + 1, 18, 4);
  paintPoly(ctx, [[lx - 8, ly - 6], [lx, ly - 17], [lx + 8, ly - 6]], '#1d2238');

  if (side === 0) {
    softGlow(ctx, lx, ly - 1, 40, '#ffd46e', 0.65);
    const beam = ctx.createLinearGradient(lx, ly, lx + 210, ly - 32);
    beam.addColorStop(0, 'rgba(255,228,138,0.45)');
    beam.addColorStop(0.55, 'rgba(255,212,118,0.16)');
    beam.addColorStop(1, 'rgba(255,212,118,0)');
    paintPoly(ctx, [[lx + 4, ly - 5], [lx + 215, ly - 48], [lx + 215, ly + 24], [lx + 4, ly + 4]], beam);
    const beamL = ctx.createLinearGradient(lx, ly, lx - 90, ly - 14);
    beamL.addColorStop(0, 'rgba(255,224,130,0.25)');
    beamL.addColorStop(1, 'rgba(255,224,130,0)');
    paintPoly(ctx, [[lx - 4, ly - 4], [lx - 92, ly - 24], [lx - 92, ly + 12], [lx - 4, ly + 4]], beamL);
    ctx.fillStyle = '#fff8c7';
  } else {
    ctx.fillStyle = '#333b56';
  }
  ctx.fillRect(lx - 5, ly - 6, 10, 10);

  // Right quay cottages & stone retaining wall
  paintStoneBlocks(ctx, rng, w * 0.60, horizonY - 4, w * 0.40, 50, 4, '#242b44', '#505b80');
  ctx.fillStyle = '#131728';
  for (const ax of [0.65, 0.74, 0.88]) {
    ctx.beginPath();
    ctx.arc(w * ax, horizonY + 26, 9, Math.PI, 0);
    ctx.lineTo(w * ax + 9, horizonY + 46);
    ctx.lineTo(w * ax - 9, horizonY + 46);
    ctx.closePath();
    ctx.fill();
  }

  for (const [cx, cy, cw, ch, roof, wall, bg] of [
    [w * 0.59, horizonY - 42, 46, 40, '#31233a', '#3e3d57', 1],
    [w * 0.71, horizonY - 88, 52, 86, '#3d2842', '#464561', 1],
    [w * 0.85, horizonY - 82, 54, 80, '#462b3d', '#504b66', 1],
    [w * 0.66, horizonY - 58, 64, 56, '#3d283b', '#4b4966', 0],
    [w * 0.77, horizonY - 76, 78, 74, '#542f3f', '#615975', 0],
    [w * 0.89, horizonY - 62, 66, 60, '#3b2b45', '#4a4763', 0],
  ]) {
    if (!bg) {
      ctx.fillStyle = '#332838';
      ctx.fillRect(cx + cw * 0.72, cy - 26, 8, 18);
      softGlow(ctx, cx + cw * 0.76, cy - 34, 10, '#cfd5eb', 0.16);
    }
    ctx.fillStyle = wall;
    ctx.fillRect(cx, cy, cw, ch);
    paintPoly(ctx, [[cx - (bg ? 4 : 6), cy], [cx + cw * 0.5, cy - (bg ? 20 : 26)], [cx + cw + (bg ? 4 : 6), cy]], roof);
    if (bg) paintLitWindows(ctx, rng, cx + 8, cy + 8, 3, 2, 7, 9, 6, 8, 0.78, ['#ffd87e', '#ffae52']);
  }

  for (const [wx, wy, ww, wh] of [
    [w * 0.68, horizonY - 46, 10, 14], [w * 0.71, horizonY - 46, 10, 14], [w * 0.695, horizonY - 24, 12, 16],
    [w * 0.785, horizonY - 26, 13, 17], [w * 0.818, horizonY - 26, 13, 17],
    [w * 0.915, horizonY - 46, 12, 15], [w * 0.948, horizonY - 46, 12, 15], [w * 0.92, horizonY - 22, 13, 16],
  ]) {
    softGlow(ctx, wx + ww * 0.5, wy + wh * 0.5, 20, '#ffbc5c', 0.34);
    ctx.fillStyle = '#ffd57e';
    ctx.fillRect(wx, wy, ww, wh);
    paintReflectColumn(ctx, rng, wx + ww * 0.5, horizonY + 26, horizonY + 115, 8, '#ffb95e', 0.2);
  }

  paintLanternGarland(ctx, w * 0.60, horizonY - 44, w * 0.77, horizonY - 62, 14, 4, 0.58, '#ffba52', ['#f26a44', '#ffbd4a']);
  paintLanternGarland(ctx, w * 0.77, horizonY - 62, w * 0.99, horizonY - 50, 12, 4, 0.58, '#ffba52', ['#f26a44', '#ffbd4a']);

  // Diff 5: Cottage dormer window pattern
  {
    const d5 = diffs[5], wx = d5.x * w, wy = d5.y * h;
    softGlow(ctx, wx, wy, 26, '#ffc266', 0.48);
    ctx.save();
    ctx.fillStyle = '#ffe08d';
    ctx.strokeStyle = '#2d2336';
    if (side === 0) {
      ctx.beginPath();
      ctx.arc(wx, wy - 3, 9, Math.PI, 0);
      ctx.lineTo(wx + 9, wy + 12);
      ctx.lineTo(wx - 9, wy + 12);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.stroke();
    } else {
      ctx.fillRect(wx - 10, wy - 10, 20, 22);
      ctx.lineWidth = 1.8;
      ctx.strokeRect(wx - 10, wy - 10, 20, 22);
      ctx.beginPath();
      ctx.moveTo(wx, wy - 10); ctx.lineTo(wx, wy + 12);
      ctx.moveTo(wx - 10, wy + 1); ctx.lineTo(wx + 10, wy + 1);
      ctx.stroke();
    }
    ctx.restore();
  }

  paintFoliageCluster(ctx, rng, w * 0.60, horizonY - 18, 26, 22, ['#1b373e', '#28524d', '#152834'], 26);
  paintFoliageCluster(ctx, rng, w * 0.98, horizonY - 20, 22, 24, ['#1b373e', '#28524d', '#152834'], 20);
  paintLanternGarland(ctx, lx + 8, ly + 4, w * 0.25, horizonY - 24, 18, 3, 0.56, '#ffba52', ['#f26a44', '#f7b948']);

  // Midground wooden pier + lantern posts (Diff 2)
  ctx.save();
  ctx.fillStyle = '#2a2232';
  ctx.fillRect(w * 0.14, horizonY + 8, w * 0.34, 9);
  for (const pxNorm of [0.16, 0.22, 0.29, 0.36, 0.43]) {
    ctx.fillStyle = '#1b1523';
    ctx.fillRect(w * pxNorm - 3, horizonY + 14, 6, 18);
  }
  ctx.fillStyle = '#201826';
  for (const pxNorm of [0.18, 0.25, 0.34, 0.43]) ctx.fillRect(w * pxNorm - 2.5, horizonY - 26, 5, 42);
  ctx.strokeStyle = '#1b1520';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(w * 0.18, horizonY - 24);
  ctx.quadraticCurveTo(w * 0.29, horizonY - 12, w * 0.43, horizonY - 24);
  ctx.stroke();

  const d2 = diffs[2];
  for (const lxNorm of (side === 0 ? [0.215, 0.285, 0.34, 0.395] : [0.215, 0.285, 0.395])) {
    const lxPos = w * lxNorm;
    paintHangingLantern(ctx, lxPos, d2.y * h - 14, 0.85, true, '#ffba52', '#f06e44');
    paintReflectColumn(ctx, makeRng(Math.floor(lxPos)), lxPos, horizonY + 20, horizonY + 95, 7, '#ffae4c', 0.26);
  }
  ctx.restore();

  // Second smaller sailboat + moored skiff
  drawSailboat(ctx, w * 0.41, h * 0.61, 0.46, '#c77f42', '#e0a958', false);
  paintReflectColumn(ctx, rng, w * 0.41, h * 0.65, h * 0.77, 16, '#1c2442', 0.32);

  paintPoly(ctx, [[w * 0.68, h * 0.66], [w * 0.76, h * 0.65], [w * 0.74, h * 0.69], [w * 0.69, h * 0.69]], '#2a2232');
  paintHangingLantern(ctx, w * 0.73, h * 0.63, 0.55, true);
  paintReflectColumn(ctx, rng, w * 0.72, h * 0.69, h * 0.76, 12, '#ffb659', 0.22);

  // Diff 1: Hero Sailboat
  {
    const d1 = diffs[1], bx = d1.x * w, by = d1.y * h;
    drawSailboat(ctx, bx, by, 1.12, side === 0 ? '#cf4b42' : '#2ea69c', side === 0 ? '#e05b4c' : '#3fc4b6', true);
    paintReflectColumn(ctx, rng, bx, by + 52, by + 165, 42, '#18203c', 0.38);
    paintReflectColumn(ctx, rng, bx - 22, by + 44, by + 110, 10, '#ffbe58', 0.24);
  }

  // Diff 3: Dusk Gulls
  {
    const d3 = diffs[3];
    drawGull(ctx, d3.x * w - 42, d3.y * h + 12, 0.85);
    drawGull(ctx, d3.x * w - 20, d3.y * h - 10, 0.72);
    if (side === 1) drawGull(ctx, d3.x * w + 4, d3.y * h + 2, 1.0);
  }

  // Diff 4: Floating barrel
  if (side === 0) {
    const d4 = diffs[4], fx = d4.x * w, fy = d4.y * h;
    ctx.save();
    ctx.strokeStyle = 'rgba(202,224,255,0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(fx, fy + 10, 24, 6.5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#6b4433';
    ctx.beginPath(); ctx.ellipse(fx, fy, 14.5, 11.5, -0.12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#261a18';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(fx - 7, fy - 10); ctx.lineTo(fx - 5, fy + 10);
    ctx.moveTo(fx + 5, fy - 10); ctx.lineTo(fx + 7, fy + 10);
    ctx.stroke();
    ctx.restore();
  }

  // Foreground dock + crates, barrels, coiled rope/hose + Diff 6: deck lantern
  paintPoly(ctx, [[w * 0.50, h], [w * 0.63, h * 0.76], [w, h * 0.72], [w, h]], '#1b1623');
  paintBrushField(ctx, rng, w * 0.56, h * 0.76, w * 0.44, h * 0.24, ['#2d2336', '#3d2e3d'], 38, 18, 46, 2.5, 0.22, -0.05, 0.08);
  ctx.strokeStyle = '#34293c';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 8; i++) {
    const py = h * (0.76 + i * 0.031);
    ctx.beginPath(); ctx.moveTo(w * (0.62 - i * 0.015), py); ctx.lineTo(w, py - 5); ctx.stroke();
  }
  ctx.fillStyle = '#2b2030';
  ctx.fillRect(w * 0.64, h * 0.68, 14, 42);
  ctx.fillRect(w * 0.94, h * 0.65, 16, 46);
  ctx.fillStyle = '#403142';
  ctx.fillRect(w * 0.63, h * 0.67, 16, 5);
  ctx.fillRect(w * 0.93, h * 0.64, 18, 5);

  paintCrate(ctx, w * 0.74, h * 0.79, 32, 26);
  paintCrate(ctx, w * 0.87, h * 0.84, 38, 30);
  paintCrate(ctx, w * 0.89, h * 0.76, 26, 20);
  ctx.fillStyle = '#5c3c2e';
  ctx.fillRect(w * 0.82, h * 0.83, 22, 28);
  ctx.strokeStyle = '#24181a';
  ctx.lineWidth = 2;
  ctx.strokeRect(w * 0.82, h * 0.83, 22, 28);
  ctx.fillRect(w * 0.82, h * 0.89, 22, 3);
  drawCoiledRope(ctx, w * 0.66, h * 0.90, 15, 7, '#c49f66');
  drawCoiledRope(ctx, w * 0.59, h * 0.95, 13, 6, '#7a8a9c');

  const d6 = diffs[6];
  paintHangingLantern(ctx, d6.x * w + (side === 0 ? -15 : 15), d6.y * h + (side === 0 ? 8 : -10), 0.95, true, '#ffbe58', '#f58442');

  // Foreground left pier corner, bollard, coiled rope, rocks & reeds
  paintPoly(ctx, [[0, h * 0.80], [w * 0.14, h * 0.87], [w * 0.19, h], [0, h]], '#14111d');
  ctx.fillStyle = '#292132';
  ctx.fillRect(w * 0.08, h * 0.75, 13, 38);
  drawCoiledRope(ctx, w * 0.05, h * 0.92, 13, 6, '#b58f5a');
  paintFoliageCluster(ctx, rng, w * 0.02, h * 0.84, 18, 12, ['#1e2433', '#2d3345'], 10, 'oval');
  paintReedCluster(ctx, rng, w * 0.03, h * 0.86, 12, 34, '#102229');
  paintReedCluster(ctx, rng, w * 0.97, h * 0.74, 10, 32, '#102229');

  // Water + pier clutter: small identical objects on both sides so the dark
  // areas read as places differences could hide, not empty stage.
  paintSparkles(ctx, rng, w * 0.04, h * 0.60, w * 0.52, h * 0.34, 70, ['#ffd98a', '#9fd8e8', '#f2a65a'], 0.8, 2.0, 0.5);
  paintBrushField(ctx, rng, w * 0.03, h * 0.62, w * 0.54, h * 0.32, ['#2a4a6b', '#3d6a8a', '#7a5a7a'], 64, 12, 34, 2.2, 0.3, 0, 0.06);
  for (const [fx, fy, fs] of [[0.10, 0.66, 1], [0.30, 0.72, 0.8], [0.44, 0.64, 0.9], [0.18, 0.88, 1.1], [0.40, 0.92, 0.85], [0.52, 0.80, 0.75]]) {
    ctx.fillStyle = '#6b4632';
    ctx.beginPath(); ctx.ellipse(w * fx, h * fy, 9 * fs, 5 * fs, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8b34b';
    ctx.fillRect(w * fx - 1.5, h * fy - 8 * fs, 3, 6 * fs);
    softGlow(ctx, w * fx, h * fy - 8 * fs, 10 * fs, '#ffbe58', 0.35);
  }
  paintCrate(ctx, w * 0.68, h * 0.90, 26, 20);
  paintCrate(ctx, w * 0.93, h * 0.92, 24, 18);
  drawCoiledRope(ctx, w * 0.80, h * 0.95, 12, 6, '#a8b8c8');

  // v3 density: gulls, quay flower boxes, dock jars, extra buoys (identical
  // both panels, clear of every diff centre).
  drawGull(ctx, w * 0.26, h * 0.14, 1); drawGull(ctx, w * 0.88, h * 0.12, 0.85);
  drawGull(ctx, w * 0.48, h * 0.09, 0.7);
  paintMiniPot(ctx, w * 0.72, h * 0.57, 0.95, '#a8543c', '#f28bb4');
  paintMiniPot(ctx, w * 0.95, h * 0.55, 0.85, '#3d697a', '#ffd166');
  paintMiniPot(ctx, w * 0.46, h * 0.59, 0.8, '#6b4a8a', '#f2a65a');
  paintJar(ctx, w * 0.58, h * 0.90, 1, '#3d7a8a', '#e8b34b');
  paintJar(ctx, w * 0.635, h * 0.93, 0.8, '#b8543c', '#f2d492');
  paintJar(ctx, w * 0.15, h * 0.95, 0.9, '#4a6b9c', '#e8b34b');
  paintOrb(ctx, w * 0.08, h * 0.60, 5.5, '#ffb44b');
  paintOrb(ctx, w * 0.62, h * 0.64, 5, '#7ee0d2');
  paintOrb(ctx, w * 0.36, h * 0.82, 4.6, '#ff8e6b');
  paintOrb(ctx, w * 0.30, h * 0.55, 4.2, '#ffd166');
  paintOrb(ctx, w * 0.68, h * 0.59, 4.2, '#f28bb4');

  paintPainterlyFinish(ctx, rng, w, h);
}
