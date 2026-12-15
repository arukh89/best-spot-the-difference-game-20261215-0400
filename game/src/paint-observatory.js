import { getSceneDiffs } from './scenes.js';
import {
  makeRng, paintNebulaSky, paintBrushField, paintPoly, softGlow, softCloudBand,
  paintCrate, paintLitWindows, paintLanternGarland, paintSparkles, paintPainterlyFinish,
  paintJar, paintOrb, paintBookStack,
} from './paint-kit.js';

function drawConstellation(ctx, pts) {
  ctx.save();
  ctx.strokeStyle = 'rgba(170,212,255,0.42)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  for (const [x, y] of pts) {
    softGlow(ctx, x, y, 7, '#d9ecff', 0.55);
    ctx.fillStyle = '#fff9e6';
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function draw(ctx, w, h, side) {
  const rng = makeRng(309717);
  const diffs = getSceneDiffs('observatory');

  paintNebulaSky(ctx, rng, w, h * 0.72,
    [[0, '#070a1c'], [0.34, '#131b42'], [0.7, '#2f295c'], [1, '#583b66']],
    [[0.24, 58, '#5f72cc', 0.16, 14], [0.38, 48, '#a05d94', 0.14, 12], [0.52, 42, '#4e91a8', 0.12, 10]], 155
  );

  ctx.save();
  ctx.translate(w * 0.48, h * 0.25);
  ctx.rotate(-0.36);
  softCloudBand(ctx, rng, w * 0.95, 0, 56, 18, '#9ab2f5', 0.16);
  softCloudBand(ctx, rng, w * 0.85, 8, 30, 12, '#f0a6d4', 0.1);
  ctx.restore();

  drawConstellation(ctx, [[w * 0.34, h * 0.11], [w * 0.38, h * 0.15], [w * 0.43, h * 0.13], [w * 0.46, h * 0.08]]);
  drawConstellation(ctx, [[w * 0.05, h * 0.25], [w * 0.09, h * 0.29], [w * 0.06, h * 0.34], [w * 0.12, h * 0.36]]);

  softGlow(ctx, w * 0.91, h * 0.28, 22, '#7cd9e8', 0.28);
  ctx.fillStyle = '#5daec4';
  ctx.beginPath(); ctx.arc(w * 0.91, h * 0.28, 7.5, 0, Math.PI * 2); ctx.fill();

  // Diff 0: Ringed planet tilt
  {
    const d0 = diffs[0], px = d0.x * w, py = d0.y * h;
    softGlow(ctx, px, py, 32, '#ffd49c', 0.3);
    ctx.save();
    ctx.translate(px, py);
    ctx.fillStyle = '#e8ba86';
    ctx.beginPath(); ctx.arc(0, 0, 11.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(180,112,68,0.4)';
    ctx.fillRect(-10, -3, 20, 3);
    ctx.rotate(side === 0 ? -0.42 : 0.42);
    ctx.strokeStyle = '#ffdfae'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.ellipse(0, 0, 23, 6.2, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // Diff 1: Shooting star comet (side 1 only)
  if (side === 1) {
    const d1 = diffs[1], cx = d1.x * w, cy = d1.y * h;
    const g = ctx.createLinearGradient(cx - 28, cy - 14, cx + 18, cy + 10);
    g.addColorStop(0, 'rgba(255,244,200,0)'); g.addColorStop(1, 'rgba(255,244,200,0.96)');
    ctx.strokeStyle = g; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(cx - 26, cy - 13); ctx.lineTo(cx + 16, cy + 10); ctx.stroke();
    softGlow(ctx, cx + 16, cy + 10, 15, '#fff2bd', 0.7);
  }

  // Dense nocturnal city skyline with hundreds of lit windows + Diff 4 clocktower dial
  softCloudBand(ctx, rng, w, h * 0.56, 26, 12, '#ff9e59', 0.12);
  for (const [tx, ty, tw, th, fg] of [
    [0.0, 0.46, 32, 95, 0], [0.05, 0.42, 34, 110, 0], [0.11, 0.48, 38, 95, 0], [0.18, 0.44, 42, 105, 0],
    [0.24, 0.50, 36, 85, 0], [0.69, 0.48, 36, 95, 0], [0.74, 0.41, 38, 115, 0], [0.80, 0.46, 36, 105, 0],
    [0.88, 0.42, 42, 110, 0], [0.94, 0.49, 36, 95, 0],
    [0.01, 0.52, 44, 72, 1], [0.08, 0.49, 48, 82, 1], [0.16, 0.53, 46, 70, 1],
    [0.72, 0.51, 46, 76, 1], [0.79, 0.48, 38, 86, 1], [0.89, 0.50, 56, 80, 1],
  ]) {
    ctx.fillStyle = fg ? '#1b213d' : '#141930';
    ctx.fillRect(w * tx, h * ty, tw, th);
    paintLitWindows(ctx, rng, w * tx + 4, h * ty + 6, Math.floor((tw - 7) / (fg ? 7 : 6)), Math.floor((th - 16) / (fg ? 8 : 7)),
      fg ? 3.6 : 3.2, fg ? 4.4 : 4, fg ? 3.2 : 2.8, fg ? 3.6 : 3, fg ? 0.7 : 0.62, ['#ffc96e', '#ffdf99', '#8cbcf0']);
  }

  const d4 = diffs[4], clx = d4.x * w, cly = d4.y * h;
  ctx.fillStyle = '#1f2645'; ctx.fillRect(clx - 13, cly - 10, 26, 65);
  paintPoly(ctx, [[clx - 15, cly - 10], [clx, cly - 38], [clx + 15, cly - 10]], '#181e38');
  if (side === 0) { softGlow(ctx, clx, cly, 20, '#ffd170', 0.65); ctx.fillStyle = '#ffe599'; }
  else ctx.fillStyle = '#2d3554';
  ctx.beginPath(); ctx.arc(clx, cly, 7.5, 0, Math.PI * 2); ctx.fill();

  // Detailed Copper-Brass Observatory Dome + Diff 8 motif
  ctx.save();
  const domeCx = w * 0.52, domeCy = h * 0.50, domeR = 148;
  const dg = ctx.createRadialGradient(domeCx - 48, domeCy - 72, 14, domeCx, domeCy, domeR + 24);
  dg.addColorStop(0, '#465178'); dg.addColorStop(0.55, '#283052'); dg.addColorStop(1, '#14192e');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(domeCx, domeCy, domeR, Math.PI, 0);
  ctx.lineTo(domeCx + domeR, h * 0.65); ctx.lineTo(domeCx - domeR, h * 0.65); ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.strokeStyle = '#5c4a3e'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(domeCx - domeR, domeCy); ctx.lineTo(domeCx + domeR, domeCy);
  ctx.moveTo(domeCx - domeR, domeCy + 26); ctx.lineTo(domeCx + domeR, domeCy + 26);
  ctx.stroke();

  for (const offset of [-0.72, -0.45, -0.2, 0.22, 0.48, 0.74]) {
    ctx.strokeStyle = 'rgba(196,152,88,0.45)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(domeCx + offset * domeR, domeCy);
    ctx.quadraticCurveTo(domeCx + offset * domeR * 0.62, domeCy - domeR * 0.66, domeCx, domeCy - domeR);
    ctx.stroke();
    ctx.fillStyle = 'rgba(235,186,108,0.6)';
    for (let t = 0.18; t <= 0.85; t += 0.17) {
      ctx.beginPath();
      ctx.arc(domeCx + offset * domeR * (1 - t * 0.82), domeCy - domeR * Math.sin(t * Math.PI * 0.48), 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.strokeStyle = 'rgba(18,22,42,0.6)'; ctx.lineWidth = 1.5;
  for (let x = domeCx - domeR; x <= domeCx + domeR; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, domeCy); ctx.lineTo(x, h * 0.65); ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = '#8b6e4a'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(domeCx, domeCy, domeR, Math.PI, 0); ctx.stroke();

  softGlow(ctx, w * 0.515, h * 0.36, 56, '#ffd27d', 0.26);
  const slitG = ctx.createLinearGradient(0, h * 0.21, 0, h * 0.50);
  slitG.addColorStop(0, '#0a0f26'); slitG.addColorStop(0.7, '#1d2547'); slitG.addColorStop(1, '#544042');
  paintPoly(ctx, [[w * 0.46, h * 0.205], [w * 0.57, h * 0.205], [w * 0.55, h * 0.49], [w * 0.48, h * 0.49]], slitG, '#c49652', 2);
  paintSparkles(ctx, rng, w * 0.47, h * 0.22, w * 0.08, h * 0.18, 12, ['#fff6d1', '#b5d6ff'], 0.8, 1.6, 0.8);

  const d8 = diffs[8], rx = d8.x * w, ry = d8.y * h;
  ctx.strokeStyle = '#d4a150'; ctx.fillStyle = '#f0be67'; ctx.lineWidth = 2.2;
  for (let k = -2; k <= 2; k++) {
    ctx.beginPath();
    if (side === 0) { ctx.moveTo(rx + k * 9, ry - 12); ctx.lineTo(rx + k * 12, ry + 12); ctx.stroke(); }
    else { ctx.arc(rx + k * 10, ry, 3, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();

  // Grand Glossy Brass Refractor Telescope (Diff 3)
  {
    const d3 = diffs[3], tx = d3.x * w, ty = d3.y * h;
    ctx.save();
    ctx.strokeStyle = '#47322b'; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(tx, ty + 18); ctx.lineTo(tx - 38, h * 0.68);
    ctx.moveTo(tx, ty + 18); ctx.lineTo(tx + 34, h * 0.68);
    ctx.moveTo(tx, ty + 18); ctx.lineTo(tx - 4, h * 0.68);
    ctx.stroke();
    ctx.strokeStyle = '#d4a04e'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(tx, ty + 10, 20, 0.3, Math.PI - 0.3); ctx.stroke();

    ctx.translate(tx, ty); ctx.rotate(-0.46);
    const tg = ctx.createLinearGradient(0, -14, 0, 14);
    tg.addColorStop(0, '#fff0ad'); tg.addColorStop(0.28, '#eab95d'); tg.addColorStop(0.65, '#a8722c'); tg.addColorStop(1, '#543514');
    ctx.fillStyle = tg; ctx.fillRect(-60, -11, 124, 22);
    ctx.fillStyle = 'rgba(255,250,220,0.45)'; ctx.fillRect(-56, -8, 114, 3);
    ctx.fillStyle = '#c49244'; ctx.fillRect(-28, -18, 46, 5);
    ctx.fillStyle = '#875c24'; ctx.fillRect(-70, -6, 12, 12);
    ctx.fillStyle = side === 0 ? '#c43b48' : '#32ab9f'; ctx.fillRect(-11, -13, 22, 26);
    ctx.fillStyle = '#d6a44e'; ctx.fillRect(58, -13, 8, 26);
    ctx.fillStyle = '#a3d2ff'; ctx.fillRect(65, -12, 4, 24);
    softGlow(ctx, 67, 0, 18, '#9ecfff', 0.32);
    ctx.restore();
  }

  // Rooftop stone terrace, balustrade & warm string lights
  ctx.fillStyle = '#22243a';
  ctx.fillRect(0, h * 0.64, w, h * 0.36);
  paintBrushField(ctx, rng, 0, h * 0.65, w, h * 0.35, ['#2b2e47', '#1d1f33', '#36324a'], 75, 16, 40, 4, 0.25, 0, 0.14);
  ctx.strokeStyle = '#151728'; ctx.lineWidth = 1.2;
  for (let r = 0; r < 6; r++) {
    const py = h * (0.65 + r * 0.06);
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(w, py); ctx.stroke();
  }
  ctx.fillStyle = '#383b57'; ctx.fillRect(0, h * 0.615, w, 12);
  ctx.fillStyle = '#2b2e47'; ctx.fillRect(0, h * 0.56, w, 5);
  ctx.fillStyle = '#2e314d';
  for (let i = 0; i < 19; i++) ctx.fillRect(10 + i * 31, h * 0.565, 10, 24);
  paintLanternGarland(ctx, 0, h * 0.55, w * 0.26, h * 0.57, 10, 4, 0.45, '#ffbe59', ['#ffb84d', '#f28749']);
  paintLanternGarland(ctx, w * 0.72, h * 0.57, w, h * 0.55, 10, 4, 0.45, '#ffbe59', ['#ffb84d', '#f28749']);

  paintCrate(ctx, w * 0.87, h * 0.76, 46, 34, '#3b2926', '#4f3832');
  paintCrate(ctx, w * 0.90, h * 0.69, 32, 24, '#3b2926', '#4f3832');

  // Diff 2: Armillary sphere
  {
    const d2 = diffs[2], ax = d2.x * w, ay = d2.y * h;
    ctx.fillStyle = '#3f425b'; ctx.fillRect(ax - 17, ay + 24, 34, 48);
    ctx.fillStyle = '#525673'; ctx.fillRect(ax - 21, ay + 22, 42, 6);
    ctx.save();
    ctx.translate(ax, ay); ctx.scale(side === 0 ? 0.92 : 1.32, side === 0 ? 0.92 : 1.32);
    ctx.strokeStyle = '#e6b75e'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 7, 0.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 7, 17, -0.3, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffdf8c';
    ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Diff 6: Candelabra
  {
    const d6 = diffs[6], cx = d6.x * w, cy = d6.y * h;
    ctx.strokeStyle = '#c89444'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 20); ctx.lineTo(cx, cy - 4);
    ctx.moveTo(cx - 14, cy + 6); ctx.quadraticCurveTo(cx, cy + 12, cx + 14, cy + 6);
    ctx.stroke();
    for (const dx of (side === 0 ? [-14, 0, 14] : [-14, 14])) {
      ctx.fillStyle = '#f1e4c9'; ctx.fillRect(cx + dx - 2.5, cy - 6, 5, 12);
      softGlow(ctx, cx + dx, cy - 11, 15, '#ffbf59', 0.58);
      ctx.fillStyle = '#ffe896';
      ctx.beginPath(); ctx.ellipse(cx + dx, cy - 10, 2.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Chart table with papers, books & Diff 5: Brass dividers
  {
    const d5 = diffs[5], tx = d5.x * w, ty = d5.y * h;
    ctx.fillStyle = '#3c2928';
    ctx.fillRect(tx - 68, ty + 8, 136, 12);
    ctx.fillRect(tx - 54, ty + 20, 10, 58);
    ctx.fillRect(tx + 44, ty + 20, 10, 58);
    ctx.fillStyle = '#6e2e36'; ctx.fillRect(tx - 62, ty + 1, 20, 7);
    ctx.fillStyle = '#2d4b5e'; ctx.fillRect(tx - 60, ty - 5, 18, 6);
    paintPoly(ctx, [[tx - 44, ty + 8], [tx + 28, ty + 8], [tx + 38, ty - 7], [tx - 34, ty - 7]], '#ebd8b3');
    ctx.fillStyle = '#dec498'; ctx.fillRect(tx + 38, ty + 1, 22, 7);
    ctx.strokeStyle = '#735a42'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(tx - 16, ty + 1, 6.5, 0, Math.PI * 2); ctx.stroke();
    if (side === 0) {
      ctx.strokeStyle = '#e7b95a'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(tx + 2, ty - 14); ctx.lineTo(tx - 10, ty + 6);
      ctx.moveTo(tx + 2, ty - 14); ctx.lineTo(tx + 14, ty + 6); ctx.stroke();
      ctx.fillStyle = '#ffd97e';
      ctx.beginPath(); ctx.arc(tx + 2, ty - 15, 3.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Diff 7: Observatory cat
  {
    const d7 = diffs[7], baseX = d7.x * w, baseY = d7.y * h;
    ctx.fillStyle = '#33364f'; ctx.fillRect(baseX - 6, baseY - 22, 12, 38);
    const cx = baseX + (side === 0 ? -15 : 15), cy = baseY + 4;
    ctx.fillStyle = '#111221';
    ctx.beginPath(); ctx.ellipse(cx, cy + 2, 9, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + (side === 0 ? 4 : -4), cy - 6, 5.5, 0, Math.PI * 2); ctx.fill();
    paintPoly(ctx, [[cx + (side === 0 ? 0 : -8), cy - 9], [cx + (side === 0 ? 2 : -6), cy - 16], [cx + (side === 0 ? 6 : -2), cy - 10]], '#111221');
    ctx.fillStyle = '#ffd966'; ctx.fillRect(cx + (side === 0 ? 4 : -6), cy - 7, 1.8, 1.8);
    ctx.strokeStyle = '#111221'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx - 6, cy + 4); ctx.quadraticCurveTo(cx - 16, cy - 4, cx - 12, cy - 12); ctx.stroke();
  }

  paintSparkles(ctx, rng, w * 0.05, h * 0.08, w * 0.9, h * 0.84, 34, ['#ffe39e', '#a8d4ff'], 0.8, 1.8, 0.38);

  // Terrace clutter: crates, scroll tubes, lanterns, star charts on the
  // flagstones (identical both sides) so the floor hides, not empties.
  paintBrushField(ctx, rng, w * 0.04, h * 0.80, w * 0.92, h * 0.19, ['#2a3352', '#3d4a6e', '#5c4a5e'], 58, 12, 32, 2.4, 0.3, 0, 0.07);
  paintCrate(ctx, w * 0.30, h * 0.90, 30, 24);
  paintCrate(ctx, w * 0.84, h * 0.88, 28, 22);
  paintCrate(ctx, w * 0.46, h * 0.94, 24, 18);
  for (const [fx, fy] of [[0.24, 0.95], [0.56, 0.90], [0.76, 0.96]]) {
    ctx.fillStyle = '#c8b088';
    ctx.save(); ctx.translate(w * fx, h * fy); ctx.rotate(-0.5);
    ctx.fillRect(-4, -18, 8, 36); ctx.restore();
    ctx.fillStyle = '#8a6a4a';
    ctx.beginPath(); ctx.arc(w * fx + 8, h * fy - 14, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  paintSparkles(ctx, rng, w * 0.06, h * 0.82, w * 0.88, h * 0.16, 36, ['#ffe39e', '#a8d4ff'], 0.8, 1.8, 0.45);

  // v3 density: star atlases, potion jars, candle orbs on the terrace.
  paintBookStack(ctx, w * 0.48, h * 0.90, ['#334d7a', '#8b2f3f', '#c89a5a', '#3d697a']);
  paintBookStack(ctx, w * 0.06, h * 0.72, ['#6b4a8a', '#334d7a', '#a8543c']);
  paintBookStack(ctx, w * 0.93, h * 0.96, ['#3d697a', '#c89a5a']);
  paintJar(ctx, w * 0.62, h * 0.62, 1, '#4a6b9c', '#e8b34b');
  paintJar(ctx, w * 0.30, h * 0.64, 0.9, '#7a4a8a', '#ffd166');
  paintJar(ctx, w * 0.90, h * 0.70, 0.85, '#3d8a7a', '#f2d492');
  paintOrb(ctx, w * 0.40, h * 0.13, 4.4, '#ffe39e');
  paintOrb(ctx, w * 0.95, h * 0.30, 4.2, '#a8d4ff');
  paintOrb(ctx, w * 0.24, h * 0.71, 4, '#ffb44b');
  paintOrb(ctx, w * 0.58, h * 0.80, 4, '#f2a8c8');

  paintPainterlyFinish(ctx, rng, w, h);
}
