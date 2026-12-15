import { getSceneDiffs } from './scenes.js';
import {
  makeRng, paintNebulaSky, paintBrushField, paintPoly, softGlow,
  paintMountainRidge, paintReflectColumn, paintLanternGarland, paintSparkles, paintPainterlyFinish,
  paintOrb, paintGift, paintLogPile, paintWreath,
} from './paint-kit.js';

function paintPine(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  for (let tier = 0; tier < 3; tier++) {
    const ty = -tier * 16, tw = 22 - tier * 5;
    paintPoly(ctx, [[-tw, ty], [0, ty - 26], [tw, ty]], '#16313b');
    paintPoly(ctx, [[-tw * 0.65, ty - 10], [0, ty - 26], [tw * 0.65, ty - 10]], '#d4e2f5');
  }
  ctx.restore();
}

function drawSmallChalet(ctx, x, y, cw, ch) {
  ctx.fillStyle = '#3b2b33'; ctx.fillRect(x - cw * 0.5, y, cw, ch);
  paintPoly(ctx, [[x - cw * 0.62, y + 2], [x, y - ch * 0.65], [x + cw * 0.62, y + 2]], '#dde7f7');
  ctx.fillStyle = '#383044'; ctx.fillRect(x + cw * 0.22, y - ch * 0.55, 5, 10);
  softGlow(ctx, x + cw * 0.26, y - ch * 0.72, 8, '#dce4f7', 0.2);
  softGlow(ctx, x - cw * 0.16, y + ch * 0.42, 12, '#ffc362', 0.4);
  softGlow(ctx, x + cw * 0.16, y + ch * 0.42, 12, '#ffc362', 0.4);
  ctx.fillStyle = '#ffe082';
  ctx.fillRect(x - cw * 0.28, y + ch * 0.26, cw * 0.2, ch * 0.34);
  ctx.fillRect(x + cw * 0.08, y + ch * 0.26, cw * 0.2, ch * 0.34);
}

export function draw(ctx, w, h, side) {
  const rng = makeRng(621559);
  const diffs = getSceneDiffs('alpine');

  paintNebulaSky(ctx, rng, w, h * 0.64,
    [[0, '#0a1230'], [0.32, '#212452'], [0.68, '#663a66'], [1, '#c4716e']],
    [[0.17, 36, '#64deb8', 0.16, 12], [0.24, 34, '#8d75db', 0.14, 10], [0.42, 34, '#de8273', 0.15, 10]], 95
  );

  // Diff 0: Crescent moon orientation
  {
    const d0 = diffs[0], mx = d0.x * w, my = d0.y * h;
    softGlow(ctx, mx, my, 54, '#fff1c9', 0.34);
    ctx.fillStyle = '#fff6db'; ctx.beginPath(); ctx.arc(mx, my, 14.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#181e47'; ctx.beginPath(); ctx.arc(mx + (side === 0 ? 6 : -6), my - 2, 12.2, 0, Math.PI * 2); ctx.fill();
  }

  paintMountainRidge(ctx, rng, w, h * 0.42, 102, 18, '#28335c', 'rgba(218,232,255,0.28)', 48, '#a6c2ed');
  paintMountainRidge(ctx, rng, w, h * 0.48, 74, 22, '#344170', 'rgba(205,222,250,0.2)', 34, '#b8d0f5');
  paintMountainRidge(ctx, rng, w, h * 0.53, 44, 26, '#233054');

  // Diff 1: High ridge beacon cabin (side 1 only)
  if (side === 1) {
    const d1 = diffs[1], cx = d1.x * w, cy = d1.y * h;
    softGlow(ctx, cx, cy, 22, '#ffcb6b', 0.52);
    ctx.fillStyle = '#1e2136'; ctx.fillRect(cx - 10, cy - 6, 20, 14);
    paintPoly(ctx, [[cx - 12, cy - 6], [cx, cy - 16], [cx + 12, cy - 6]], '#1e2136');
    ctx.fillStyle = '#ffe082'; ctx.fillRect(cx - 4, cy - 2, 8, 6);
  }

  for (const [px, py, ps] of [
    [0.04, 0.51, 0.65], [0.09, 0.50, 0.58], [0.36, 0.51, 0.62], [0.40, 0.50, 0.7],
    [0.44, 0.52, 0.85], [0.49, 0.51, 0.68], [0.54, 0.50, 0.6], [0.76, 0.50, 0.64],
    [0.90, 0.52, 0.72], [0.95, 0.51, 0.8],
  ]) paintPine(ctx, w * px, h * py, ps);

  drawSmallChalet(ctx, w * 0.47, h * 0.47, 36, 24);
  drawSmallChalet(ctx, w * 0.94, h * 0.52, 34, 22);

  const sg = ctx.createLinearGradient(0, h * 0.54, 0, h);
  sg.addColorStop(0, '#8ba2c9'); sg.addColorStop(0.5, '#b6cae6'); sg.addColorStop(1, '#dce8f8');
  ctx.fillStyle = sg; ctx.fillRect(0, h * 0.54, w, h * 0.46);
  paintBrushField(ctx, rng, 0, h * 0.55, w, h * 0.45, ['#9bb2d9', '#eaf2ff', '#7d94bd', '#d4e2f7'], 105, 18, 48, 3.8, 0.26, -0.04, 0.14);

  // Winding icy pond / creek with glassy reflections
  ctx.fillStyle = '#254269';
  ctx.beginPath();
  ctx.moveTo(w * 0.34, h * 0.61);
  ctx.quadraticCurveTo(w * 0.55, h * 0.76, w * 0.36, h);
  ctx.lineTo(w * 0.72, h);
  ctx.quadraticCurveTo(w * 0.70, h * 0.76, w * 0.51, h * 0.61);
  ctx.closePath(); ctx.fill();
  paintReflectColumn(ctx, rng, w * 0.49, h * 0.64, h * 0.76, 18, '#ffd478', 0.22);
  paintReflectColumn(ctx, rng, w * 0.55, h * 0.80, h * 0.96, 22, '#9bc4f2', 0.25);

  paintPine(ctx, w * 0.04, h * 0.59, 1.15);
  paintPine(ctx, w * 0.96, h * 0.60, 1.2);

  // Left Alpine Chalet + Diff 2 (smoke puffs) + Diff 3 (attic window glow)
  {
    const cx = w * 0.18, cy = h * 0.48;
    ctx.fillStyle = '#483f54'; ctx.fillRect(w * 0.27, h * 0.34, 14, 34);
    const d2 = diffs[2];
    const puffs = side === 0 ? [[0, 14, 6], [8, 2, 7.5], [18, -10, 8.5], [30, -20, 9]] : [[0, 14, 6], [10, 0, 7.5]];
    ctx.fillStyle = 'rgba(225,232,248,0.58)';
    for (const [dx, dy, r] of puffs) {
      ctx.beginPath(); ctx.arc(d2.x * w - 16 + dx, d2.y * h + dy, r, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = '#4f3834'; ctx.fillRect(cx - 56, cy, 112, 72);
    ctx.fillStyle = '#6b4735'; ctx.fillRect(cx - 54, cy + 54, 18, 18);
    paintPoly(ctx, [[cx - 68, cy + 2], [cx, cy - 42], [cx + 68, cy + 2]], '#2d2129');
    paintPoly(ctx, [[cx - 68, cy - 1], [cx, cy - 46], [cx + 68, cy - 1], [cx + 58, cy + 3], [cx, cy - 36], [cx - 58, cy + 3]], '#e8f0fc');
    paintLanternGarland(ctx, cx - 58, cy + 3, cx + 58, cy + 3, 6, 5, 0.42, '#ffc35e', ['#ffbe55', '#e86a48']);

    for (const wx of [cx - 34, cx + 14]) {
      softGlow(ctx, wx + 10, cy + 28, 24, '#ffc35e', 0.45);
      ctx.fillStyle = '#ffe082'; ctx.fillRect(wx, cy + 18, 20, 22);
      ctx.strokeStyle = '#3d2a26'; ctx.lineWidth = 1.4; ctx.strokeRect(wx, cy + 18, 20, 22);
    }

    const d3 = diffs[3], ax = d3.x * w, ay = d3.y * h;
    if (side === 0) { softGlow(ctx, ax, ay, 22, '#ffca68', 0.58); ctx.fillStyle = '#ffe799'; }
    else ctx.fillStyle = '#23283d';
    ctx.beginPath(); ctx.arc(ax, ay, 8.5, 0, Math.PI * 2); ctx.fill();
  }

  // Right Alpine Lodge & Clock Steeple + Diff 4, 5, 7
  {
    const lx = w * 0.66, ly = h * 0.45;
    ctx.fillStyle = '#53495d'; ctx.fillRect(w * 0.80, h * 0.42, 46, 84);
    softGlow(ctx, w * 0.84, h * 0.49, 14, '#ffc868', 0.45);
    ctx.fillStyle = '#ffe28c'; ctx.fillRect(w * 0.832, h * 0.46, 10, 16);
    paintPoly(ctx, [[w * 0.795, h * 0.42], [w * 0.84, h * 0.39], [w * 0.885, h * 0.42]], '#2c273c');

    if (side === 0) {
      const d5 = diffs[5], vx = d5.x * w, vy = d5.y * h;
      ctx.strokeStyle = '#1b1d2e'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(vx, vy + 10); ctx.lineTo(vx, vy - 10);
      ctx.moveTo(vx - 10, vy - 4); ctx.lineTo(vx + 10, vy - 4);
      ctx.stroke();
    }

    ctx.fillStyle = '#5c433c'; ctx.fillRect(lx - 66, ly, 122, 82);
    paintPoly(ctx, [[lx - 76, ly + 2], [lx - 5, ly - 38], [lx + 66, ly + 2]], '#e7effb');
    paintLanternGarland(ctx, lx - 66, ly + 2, lx + 56, ly + 2, 6, 5, 0.42, '#ffc35e', ['#ffbe55', '#e86a48']);

    const d4 = diffs[4], wx = d4.x * w, wy = d4.y * h;
    softGlow(ctx, wx, wy, 24, '#ffc563', 0.42);
    ctx.fillStyle = '#ffe38c'; ctx.fillRect(wx - 11, wy - 12, 22, 24);
    ctx.fillStyle = side === 0 ? '#b8383f' : '#2a7d72';
    ctx.fillRect(wx - 19, wy - 12, 7, 24);
    ctx.fillRect(wx + 12, wy - 12, 7, 24);

    const d7 = diffs[7];
    ctx.fillStyle = '#332222'; ctx.fillRect(d7.x * w - 8, d7.y * h - 10, 16, 30);
    const skx = d7.x * w + (side === 0 ? -18 : 18), sky = d7.y * h + 4;
    ctx.strokeStyle = '#d48244'; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(skx - 3, sky + 16); ctx.lineTo(skx + 3, sky - 18);
    ctx.moveTo(skx + 2, sky + 16); ctx.lineTo(skx + 8, sky - 18);
    ctx.stroke();
  }

  // Diff 6: Village Snowman
  {
    const d6 = diffs[6], sc = side === 0 ? 1.05 : 0.66;
    ctx.save();
    ctx.translate(d6.x * w, d6.y * h + 14); ctx.scale(sc, sc);
    ctx.fillStyle = '#eef4ff';
    ctx.beginPath(); ctx.arc(0, -6, 13, 0, Math.PI * 2); ctx.arc(0, -23, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c83e3b'; ctx.fillRect(-8, -16, 16, 4);
    ctx.fillStyle = '#1f2130'; ctx.fillRect(-7, -34, 14, 3); ctx.fillRect(-5, -41, 10, 8);
    ctx.restore();
  }

  // Diff 8: Stone arched bridge + streetlamp
  {
    const d8 = diffs[8], bx = d8.x * w, by = d8.y * h;
    ctx.fillStyle = '#474f6b';
    ctx.beginPath();
    ctx.moveTo(bx - 62, by + 22); ctx.quadraticCurveTo(bx, by - 4, bx + 62, by + 22);
    ctx.lineTo(bx + 62, by + 40); ctx.quadraticCurveTo(bx, by + 18, bx - 62, by + 40);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1b1f2e'; ctx.fillRect(bx - 2, by - 26, 4, 34);
    if (side === 0) { softGlow(ctx, bx, by - 28, 32, '#ffc764', 0.65); ctx.fillStyle = '#ffeb9e'; }
    else ctx.fillStyle = '#38415c';
    ctx.beginPath(); ctx.arc(bx, by - 28, 6.5, 0, Math.PI * 2); ctx.fill();
  }

  ctx.fillStyle = 'rgba(116,140,178,0.45)';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.ellipse(w * (0.28 + i * 0.022), h * (0.88 - i * 0.015), 3.5, 1.8, -0.3, 0, Math.PI * 2); ctx.fill();
  }

  // Diff 9: Foreground wooden sleigh
  {
    const d9 = diffs[9], slx = d9.x * w, sly = d9.y * h;
    ctx.strokeStyle = '#332933'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(slx - 32, sly + 16); ctx.lineTo(slx + 26, sly + 16);
    ctx.quadraticCurveTo(slx + 36, sly + 16, slx + 34, sly + 4); ctx.stroke();
    paintPoly(ctx, [[slx - 28, sly - 10], [slx + 22, sly - 4], [slx + 26, sly + 11], [slx - 24, sly + 11]], '#8e2d35');
    ctx.fillStyle = '#f2c65e';
    if (side === 0) { ctx.beginPath(); ctx.arc(slx, sly + 3, 5.5, 0, Math.PI * 2); ctx.fill(); }
    else ctx.fillRect(slx - 22, sly + 2, 42, 3.5);
  }

  // Diff 11: Snowy fence posts
  {
    const d11 = diffs[11], fx = d11.x * w, fy = d11.y * h;
    ctx.strokeStyle = '#473634'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(fx - 38, fy); ctx.lineTo(fx + 38, fy); ctx.stroke();
    for (const dx of (side === 0 ? [-32, -11, 11, 32] : [-28, 0, 28])) {
      ctx.fillStyle = '#4e3935'; ctx.fillRect(fx + dx - 3.5, fy - 12, 7, 24);
      ctx.fillStyle = '#eef5ff'; ctx.beginPath(); ctx.arc(fx + dx, fy - 12, 4.5, Math.PI, 0); ctx.fill();
    }
  }

  // Diff 10: Curled winter red fox (side 1 only)
  if (side === 1) {
    const d10 = diffs[10], fx = d10.x * w, fy = d10.y * h;
    ctx.fillStyle = '#d95c32';
    ctx.beginPath(); ctx.ellipse(fx, fy + 3, 13, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(fx + 10, fy + 6, 9, 4.5, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f5f7ff'; ctx.beginPath(); ctx.arc(fx + 16, fy + 4, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e26a3b'; ctx.beginPath(); ctx.arc(fx - 9, fy - 3, 6, 0, Math.PI * 2); ctx.fill();
    paintPoly(ctx, [[fx - 13, fy - 7], [fx - 11, fy - 14], [fx - 7, fy - 8]], '#e26a3b');
  }

  // v3 density: gifts, lantern orbs, log piles, wreaths, mini pines.
  paintGift(ctx, w * 0.08, h * 0.63, 1, '#b93b37', '#f2c65e');
  paintGift(ctx, w * 0.34, h * 0.71, 0.9, '#2b6b8a', '#ffd166');
  paintGift(ctx, w * 0.92, h * 0.60, 0.95, '#3d7a5a', '#f28bb4');
  paintGift(ctx, w * 0.40, h * 0.93, 0.85, '#6b4a8a', '#7ee0d2');
  paintOrb(ctx, w * 0.26, h * 0.56, 5, '#ffb44b');
  paintOrb(ctx, w * 0.54, h * 0.65, 4.6, '#ffd166');
  paintOrb(ctx, w * 0.80, h * 0.51, 4.6, '#ff8e6b');
  paintOrb(ctx, w * 0.10, h * 0.30, 4.2, '#ffe8be');
  paintLogPile(ctx, w * 0.14, h * 0.93);
  paintLogPile(ctx, w * 0.84, h * 0.95);
  paintWreath(ctx, w * 0.16, h * 0.36, 9);
  paintWreath(ctx, w * 0.60, h * 0.38, 9);
  paintPine(ctx, w * 0.44, h * 0.72, 0.55);
  paintPine(ctx, w * 0.06, h * 0.85, 0.6);
  paintPine(ctx, w * 0.97, h * 0.72, 0.55);

  paintPine(ctx, w * 0.03, h * 0.99, 1.05);
  paintPine(ctx, w * 0.98, h * 0.99, 0.98);
  paintSparkles(ctx, rng, 0, 0, w, h, 96, ['#f5f8ff', '#dceeff', '#ffe8be'], 0.8, 2.3, 0.62);
  paintPainterlyFinish(ctx, rng, w, h);
}
