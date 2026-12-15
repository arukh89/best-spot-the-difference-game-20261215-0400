// Deterministic painterly helpers shared across all 6 Twinlight Atelier scenes.

export function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fillSkyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function paintPoly(ctx, pts, fill, stroke = null, lw = 1.5) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function softGlow(ctx, x, y, r, color, alpha = 0.6) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(0.45, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintBrushField(ctx, rng, x, y, w, h, colors, count = 90, minLen = 10, maxLen = 32, thick = 3.2, alpha = 0.16, angle = 0, jitter = 0.25) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const px = x + rng() * w, py = y + rng() * h;
    const len = minLen + rng() * (maxLen - minLen);
    const a = angle + (rng() - 0.5) * jitter * 2;
    const dx = Math.cos(a) * len * 0.5, dy = Math.sin(a) * len * 0.5;
    ctx.strokeStyle = colors[i % colors.length];
    ctx.lineWidth = thick * (0.65 + rng() * 0.7);
    ctx.globalAlpha = alpha * (0.5 + rng() * 0.85);
    ctx.beginPath();
    ctx.moveTo(px - dx, py - dy);
    ctx.quadraticCurveTo(px, py - (rng() - 0.5) * 4, px + dx, py + dy);
    ctx.stroke();
  }
  ctx.restore();
}

export function softCloudBand(ctx, rng, w, yBase, spreadY, count, color, alpha = 0.14) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const cx = rng() * w * 1.12 - w * 0.06;
    const cy = yBase + (rng() - 0.5) * spreadY;
    const rx = 40 + rng() * 98, ry = 12 + rng() * 26;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, color);
    g.addColorStop(0.6, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha * (0.45 + rng() * 0.75);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function paintNebulaSky(ctx, rng, w, h, stops, clouds = [], starCount = 85) {
  fillSkyGradient(ctx, w, h, stops);
  paintBrushField(ctx, rng, 0, 0, w, h * 0.88, clouds.length ? clouds.map((c) => c[2]) : ['#3a447a', '#6d4975'], 70, 18, 52, 5, 0.09, -0.08, 0.22);
  for (const [yFrac, spread, col, a, cnt] of clouds) softCloudBand(ctx, rng, w, h * yFrac, spread, cnt || 12, col, a);
  paintStarfield(ctx, rng, w, h * 0.72, starCount);
}

export function paintStarfield(ctx, rng, w, maxY, count, color = '#fff7de') {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = rng() * w, y = rng() * maxY, size = 0.55 + rng() * 1.75, a = 0.28 + rng() * 0.68;
    ctx.globalAlpha = a;
    ctx.fillStyle = i % 6 === 0 ? '#ffd89b' : i % 9 === 0 ? '#a8d8ff' : i % 15 === 0 ? '#f7b2e0' : color;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    if (size > 1.75) {
      ctx.globalAlpha = a * 0.45;
      ctx.fillRect(x - size * 2.5, y - 0.5, size * 5, 1);
      ctx.fillRect(x - 0.5, y - size * 2.5, 1, size * 5);
    }
  }
  ctx.restore();
}

export function paintSparkles(ctx, rng, x, y, w, h, count, colors, minR = 0.9, maxR = 2.6, alpha = 0.65) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const sx = x + rng() * w, sy = y + rng() * h, r = minR + rng() * (maxR - minR);
    ctx.globalAlpha = alpha * (0.35 + rng() * 0.65);
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > maxR * 0.72) {
      ctx.globalAlpha = alpha * 0.22;
      ctx.beginPath();
      ctx.arc(sx, sy, r * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function paintMountainRidge(ctx, rng, w, baseY, amp, steps, fill, mistColor = null, mistH = 42, rimColor = null) {
  ctx.save();
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * w;
    const wave = Math.sin(i * 0.65 + rng() * 0.45) * amp * 0.58;
    pts.push([x, baseY - Math.abs(wave) - rng() * amp * 0.45]);
  }
  paintPoly(ctx, [[0, baseY + 130], ...pts, [w, baseY + 130]], fill);
  if (rimColor) {
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  if (mistColor) {
    const mg = ctx.createLinearGradient(0, baseY - amp, 0, baseY + mistH);
    mg.addColorStop(0, 'rgba(0,0,0,0)');
    mg.addColorStop(1, mistColor);
    ctx.fillStyle = mg;
    ctx.fill();
  }
  ctx.restore();
}

export function paintWater(ctx, rng, x, y, w, h, topColor, botColor, shimmerColors) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, topColor);
  g.addColorStop(0.5, topColor);
  g.addColorStop(1, botColor);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  paintBrushField(ctx, rng, x, y + 4, w, h - 8, shimmerColors, 115, 14, 48, 2.4, 0.11, 0, 0.04);
  ctx.save();
  for (let i = 0; i < 160; i++) {
    const rx = x + rng() * w, ry = y + Math.pow(rng(), 1.15) * h;
    const rw = 8 + rng() * 34 * (0.35 + ((ry - y) / Math.max(1, h)) * 0.9);
    ctx.globalAlpha = 0.1 + rng() * 0.22;
    ctx.fillStyle = shimmerColors[i % shimmerColors.length];
    ctx.fillRect(rx - rw * 0.5, ry, rw, 1 + rng() * 1.9);
  }
  ctx.restore();
}

export function paintReflectColumn(ctx, rng, cx, yStart, yEnd, width, color, alpha = 0.34) {
  ctx.save();
  const steps = Math.max(10, Math.floor((yEnd - yStart) / 3.4));
  for (let i = 0; i < steps; i++) {
    const t = i / steps, ry = yStart + t * (yEnd - yStart);
    const wobble = Math.sin(t * 18 + rng() * 2.2) * (2.5 + t * 8);
    const rw = width * (0.48 + rng() * 0.85 + t * 0.55);
    ctx.globalAlpha = alpha * (1 - t * 0.5) * (0.45 + rng() * 0.6);
    ctx.fillStyle = color;
    ctx.fillRect(cx + wobble - rw * 0.5, ry, rw, 2.1);
  }
  ctx.restore();
}

export function paintLeaf(ctx, x, y, len, wid, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.45, -wid, len, 0);
  ctx.quadraticCurveTo(len * 0.45, wid, 0, 0);
  ctx.fill();
  ctx.restore();
}

export function paintPalmFrond(ctx, x, y, len, angle, droop, color, leafCount = 14) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.55, droop * 0.35, len, droop);
  ctx.stroke();
  for (let i = 1; i <= leafCount; i++) {
    const t = i / (leafCount + 1), px = len * t, py = droop * t * t;
    const lLen = len * 0.36 * Math.sin(t * Math.PI);
    paintLeaf(ctx, px, py, lLen, 2.6, -0.85 + t * 0.35, color);
    paintLeaf(ctx, px, py, lLen, 2.6, 0.85 + t * 0.25, color);
  }
  ctx.restore();
}

export function paintMonsteraLeaf(ctx, x, y, size, angle, color, veinColor = '#468a69') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(size * 0.45, -size * 0.65, size * 0.95, -size * 0.38, size, 0);
  ctx.bezierCurveTo(size * 0.95, size * 0.38, size * 0.45, size * 0.65, 0, 0);
  ctx.fill();
  ctx.strokeStyle = veinColor;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.lineTo(size * 0.88, 0);
  for (let i = 1; i <= 3; i++) {
    const px = size * (0.25 + i * 0.18);
    ctx.moveTo(px, 0); ctx.lineTo(px + size * 0.12, -size * 0.28);
    ctx.moveTo(px, 0); ctx.lineTo(px + size * 0.12, size * 0.28);
  }
  ctx.stroke();
  ctx.restore();
}

export function paintFoliageCluster(ctx, rng, cx, cy, rx, ry, palette, count = 28, mode = 'leaf') {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const ang = rng() * Math.PI * 2, dist = Math.sqrt(rng());
    const lx = cx + Math.cos(ang) * rx * dist, ly = cy + Math.sin(ang) * ry * dist;
    const col = palette[Math.floor(rng() * palette.length)];
    ctx.globalAlpha = 0.78 + rng() * 0.22;
    if (mode === 'coral' || mode === 'oval') {
      const r = 4 + rng() * 8;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(lx, ly, r * 1.15, r * 0.82, rng() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
      if (mode === 'coral' && i % 2 === 0) {
        ctx.strokeStyle = 'rgba(255,220,245,0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    } else {
      const lLen = 10 + rng() * 14, lAng = ang + (rng() - 0.5) * 0.7;
      paintLeaf(ctx, lx - Math.cos(lAng) * lLen * 0.4, ly - Math.sin(lAng) * lLen * 0.4, lLen, 3 + rng() * 3.5, lAng, col);
    }
  }
  ctx.restore();
}

export function paintStoneBlocks(ctx, rng, x, y, w, h, rows, baseColor, hiColor, mortar = '#181c2b') {
  ctx.save();
  ctx.fillStyle = baseColor;
  ctx.fillRect(x, y, w, h);
  const rh = h / rows;
  ctx.strokeStyle = mortar;
  ctx.lineWidth = 1;
  for (let r = 0; r < rows; r++) {
    const ry = y + r * rh;
    let bx = x - (r % 2) * 14;
    while (bx < x + w) {
      const bw = 18 + rng() * 18;
      if (rng() > 0.35) {
        ctx.fillStyle = hiColor;
        ctx.globalAlpha = 0.1 + rng() * 0.18;
        ctx.fillRect(Math.max(x, bx + 1), ry + 1, Math.min(bw - 2, x + w - bx - 1), rh - 2);
      }
      ctx.globalAlpha = 0.38;
      ctx.strokeRect(Math.max(x, bx), ry, Math.min(bw, x + w - bx), rh);
      bx += bw;
    }
  }
  ctx.restore();
}

export function paintCrate(ctx, x, y, w, h, base = '#4e3730', hi = '#63473c') {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = hi;
  ctx.fillRect(x + 2, y + 2, w - 4, 4);
  ctx.strokeStyle = '#241719';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y + h);
  ctx.moveTo(x + w, y); ctx.lineTo(x, y + h);
  ctx.stroke();
}

export function paintHangingLantern(ctx, x, y, scale = 1, lit = true, glowColor = '#ffb44b', bodyColor = '#e65a3a') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (lit) softGlow(ctx, 0, 8, 30, glowColor, 0.5);
  ctx.strokeStyle = '#241a26';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -6); ctx.lineTo(0, 1);
  ctx.stroke();
  ctx.fillStyle = lit ? bodyColor : '#3a3c4a';
  ctx.beginPath();
  ctx.ellipse(0, 8, 6.5, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  if (lit) {
    const inner = ctx.createRadialGradient(0, 8, 1, 0, 8, 7);
    inner.addColorStop(0, '#fff7cf');
    inner.addColorStop(1, 'rgba(255,180,70,0)');
    ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.ellipse(0, 8, 5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#1e1620';
  ctx.fillRect(-4.5, 0, 9, 2.2);
  ctx.fillRect(-4, 15.5, 8, 2);
  ctx.restore();
}

export function paintLanternGarland(ctx, x1, y1, x2, y2, sag, count, scale = 0.65, glowColor = '#ffba52', bodyColors = ['#e85a3a', '#f2ad43']) {
  ctx.save();
  const mx = (x1 + x2) * 0.5, my = (y1 + y2) * 0.5 + sag;
  ctx.strokeStyle = '#1a1524';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.stroke();
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1), omt = 1 - t;
    const lx = omt * omt * x1 + 2 * omt * t * mx + t * t * x2;
    const ly = omt * omt * y1 + 2 * omt * t * my + t * t * y2 + 4 * scale;
    paintHangingLantern(ctx, lx, ly, scale, true, glowColor, bodyColors[i % bodyColors.length]);
  }
  ctx.restore();
}

export function paintLitWindows(ctx, rng, x, y, cols, rows, cw, ch, gx, gy, litChance = 0.65, colors = ['#ffd87a', '#ffae52', '#7eb4e8']) {
  ctx.save();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (rng() > litChance) continue;
      const wx = x + c * (cw + gx), wy = y + r * (ch + gy);
      ctx.globalAlpha = 0.55 + rng() * 0.45;
      ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
      ctx.fillRect(wx, wy, cw, ch);
      if (rng() > 0.6) {
        ctx.globalAlpha = 0.18;
        ctx.fillRect(wx - 1.5, wy - 1.5, cw + 3, ch + 3);
      }
    }
  }
  ctx.restore();
}

export function paintReedCluster(ctx, rng, x, y, count, height, color = '#12282d') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const rx = x + (rng() - 0.5) * 26, rh = height * (0.55 + rng() * 0.55), lean = (rng() - 0.5) * 18;
    ctx.lineWidth = 1.4 + rng() * 1.2;
    ctx.beginPath();
    ctx.moveTo(rx, y);
    ctx.quadraticCurveTo(rx + lean * 0.4, y - rh * 0.55, rx + lean, y - rh);
    ctx.stroke();
  }
  ctx.restore();
}

// Small identical clutter objects (v3 density pass). Deterministic, no rng,
// drawn the same on both panels so dark corners read as hiding places where
// a difference could sit, never as accidental differences themselves.
export function paintJar(ctx, x, y, s, body, lid) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, 0, 7, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-4, -13, 8, 5);
  ctx.fillStyle = lid; ctx.fillRect(-5, -15, 10, 3.5);
  ctx.fillStyle = 'rgba(255,246,220,0.5)'; ctx.fillRect(-4, -6, 2.4, 9);
  ctx.restore();
}

export function paintBookStack(ctx, x, y, cols) {
  cols.forEach((col, i) => {
    const bw = 26 - i * 3, by = y - i * 6;
    ctx.fillStyle = col; ctx.fillRect(x - bw / 2, by - 5, bw, 5.5);
    ctx.fillStyle = 'rgba(255,240,210,0.55)'; ctx.fillRect(x - bw / 2 + 2, by - 4, bw - 5, 1.4);
  });
}

export function paintOrb(ctx, x, y, r, col) {
  softGlow(ctx, x, y, r * 2.6, col, 0.4);
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,252,240,0.85)';
  ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.32, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,30,0.55)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x, y - r - 7); ctx.stroke();
}

export function paintMiniPot(ctx, x, y, s, pot, bloom) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = pot;
  ctx.beginPath();
  ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(5.5, 11); ctx.lineTo(-5.5, 11);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2e7a5a';
  for (const [dx, dy] of [[-6, -5], [0, -8], [6, -5], [-3, -3], [3, -3]]) {
    ctx.beginPath(); ctx.ellipse(dx, dy, 4.6, 2.6, dx * 0.09, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = bloom;
  for (const [dx, dy] of [[-5, -8], [4, -10], [0, -5]]) {
    ctx.beginPath(); ctx.arc(dx, dy, 2.7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function paintGift(ctx, x, y, s, box, ribbon) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = box; ctx.fillRect(-10, -4, 20, 14);
  ctx.fillRect(-11, -8, 22, 5);
  ctx.fillStyle = ribbon; ctx.fillRect(-2, -8, 4, 18);
  ctx.strokeStyle = ribbon; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-4, -11, 3.4, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(4, -11, 3.4, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

export function paintLogPile(ctx, x, y) {
  for (const [dx, dy] of [[-13, 0], [0, 0], [13, 0], [-6, -9], [7, -9]]) {
    ctx.fillStyle = '#5a4034';
    ctx.beginPath(); ctx.arc(x + dx, y + dy, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c8a878';
    ctx.beginPath(); ctx.arc(x + dx, y + dy, 4.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x + dx, y + dy, 2.2, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(240,248,255,0.9)';
  ctx.beginPath(); ctx.ellipse(x, y - 15, 17, 3.4, 0, 0, Math.PI * 2); ctx.fill();
}

export function paintWreath(ctx, x, y, r) {
  ctx.strokeStyle = '#2e6b4a'; ctx.lineWidth = r * 0.52;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.fillStyle = i % 2 === 0 ? '#e0483e' : '#f2c65e';
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 2.1, 0, Math.PI * 2); ctx.fill();
  }
}

export function paintPainterlyFinish(ctx, rng, w, h) {
  ctx.save();
  for (let i = 0; i < 850; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,244,218,0.038)' : 'rgba(6,9,20,0.048)';
    ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 2.2, 1 + rng() * 2.2);
  }
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.30, w * 0.5, h * 0.5, w * 0.74);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(6,9,22,0.42)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
