// Layout geometry, HUD rendering, Twin Lens, markers, and overlays for Twinlight Atelier.

import { PANEL_W, PANEL_H, SCENES, TOTAL_DIFFS } from './scenes.js';

export const STAGE_W = 1280;
export const STAGE_H = 720;
export const LENS_RADIUS = 62;
export const LENS_ZOOM = 1.8;

export const LAYOUT = {
  leftPanel: { x: 40, y: 92, w: PANEL_W, h: PANEL_H },
  rightPanel: { x: 652, y: 92, w: PANEL_W, h: PANEL_H },
  btnMute: { x: 1096, y: 14, w: 42, h: 36 },
  btnPause: { x: 1146, y: 14, w: 42, h: 36 },
  btnRestart: { x: 1196, y: 14, w: 44, h: 36 },
  btnHint: { x: 834, y: 584, w: 132, h: 92 },
  btnLens: { x: 978, y: 584, w: 120, h: 92 },
  btnAtlas: { x: 1110, y: 584, w: 114, h: 92 },
  atlasBack: { x: 1044, y: 20, w: 196, h: 42 },
  overlayPrimary: { x: 448, y: 424, w: 184, h: 50 },
  overlaySecondary: { x: 648, y: 424, w: 184, h: 50 },
  overlayTertiary: { x: 548, y: 486, w: 184, h: 42 },
};

export function getAtlasCardRect(index) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return {
    x: 54 + col * 398,
    y: 108 + row * 288,
    w: 376,
    h: 266,
  };
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function drawGoldFrame(ctx, x, y, w, h, urgency = 0) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#0c1224';
  ctx.fillRect(x, y, w, h);
  ctx.restore();

  ctx.save();
  const borderColor = urgency > 0.5 ? '#ef5a52' : '#e8b34b';
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = urgency > 0.5 ? 2.4 : 1.8;
  ctx.strokeRect(x - 1, y - 1, w + 2, h + 2);

  ctx.strokeStyle = urgency > 0.5 ? 'rgba(239, 90, 82, 0.45)' : '#7b5d27';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 5, y - 5, w + 10, h + 10);

  // Corner brass rivets
  const corners = [
    [x - 3, y - 3],
    [x + w + 3, y - 3],
    [x - 3, y + h + 3],
    [x + w + 3, y + h + 3],
  ];
  ctx.fillStyle = borderColor;
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawFoundMarker(ctx, x, y, radius, age) {
  const pop = age < 0.35 ? 1 + Math.sin((1 - age / 0.35) * Math.PI * 0.5) * 0.42 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pop, pop);

  ctx.shadowColor = 'rgba(232, 179, 75, 0.65)';
  ctx.shadowBlur = 10;
  ctx.strokeStyle = '#ffd977';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(16, 24, 46, 0.78)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 2.4, 0, Math.PI * 2);
  ctx.stroke();

  // Checkmark medallion at top-right of ring
  const bx = radius * 0.72;
  const by = -radius * 0.72;
  ctx.fillStyle = '#e8b34b';
  ctx.beginPath();
  ctx.arc(bx, by, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#10182e';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 4.2, by + 0.5);
  ctx.lineTo(bx - 1.2, by + 3.6);
  ctx.lineTo(bx + 4.5, by - 3.2);
  ctx.stroke();
  ctx.restore();
}

function drawSparkles(ctx, sparkles) {
  ctx.save();
  for (const sp of sparkles) {
    const t = sp.age / sp.life;
    if (t >= 1) continue;
    ctx.globalAlpha = 1 - t;
    ctx.fillStyle = sp.color;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.size * (1 - t * 0.5), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawHintRing(ctx, panelRect, diff, clock) {
  const cx = panelRect.x + diff.x * panelRect.w;
  const cy = panelRect.y + diff.y * panelRect.h;
  const pulse = 0.5 + 0.5 * Math.sin(clock * 5.2);
  const r = diff.r + 14 + pulse * 8;

  ctx.save();
  ctx.strokeStyle = `rgba(98, 232, 224, ${0.55 + pulse * 0.4})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 5]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.strokeStyle = `rgba(242, 196, 100, ${0.4 + pulse * 0.45})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawHintLabel(ctx, panelRect, diff) {
  const cx = panelRect.x + diff.x * panelRect.w;
  const cy = panelRect.y + diff.y * panelRect.h;
  const label = `Hint: ${diff.label}`;
  ctx.save();
  ctx.font = '600 13px system-ui, sans-serif';
  const tw = ctx.measureText(label).width + 20;
  const lx = Math.max(panelRect.x + 8, Math.min(panelRect.x + panelRect.w - tw - 8, cx - tw * 0.5));
  const ly = cy > panelRect.y + panelRect.h * 0.72 ? cy - diff.r - 44 : cy + diff.r + 20;

  ctx.fillStyle = 'rgba(12, 19, 38, 0.9)';
  roundRectPath(ctx, lx, ly, tw, 26, 13);
  ctx.fill();
  ctx.strokeStyle = '#62e8e0';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.fillStyle = '#e8fbff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, lx + tw * 0.5, ly + 13.5);
  ctx.restore();
}

function drawLensOnPanel(ctx, panelRect, buffer, nx, ny, scene, state, isPrimary) {
  const cx = panelRect.x + nx * panelRect.w;
  const cy = panelRect.y + ny * panelRect.h;
  const r = LENS_RADIUS;

  ctx.save();
  // Drop shadow under magnifying glass
  ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#0d1428';
  ctx.fill();
  ctx.restore();

  // Zoomed painting inside lens circle
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
  ctx.clip();

  const srcW = (r * 2) / LENS_ZOOM;
  const srcH = (r * 2) / LENS_ZOOM;
  const scaleX = buffer.width / panelRect.w;
  const scaleY = buffer.height / panelRect.h;
  const sx = (nx * panelRect.w - srcW * 0.5) * scaleX;
  const sy = (ny * panelRect.h - srcH * 0.5) * scaleY;
  ctx.drawImage(
    buffer,
    sx,
    sy,
    srcW * scaleX,
    srcH * scaleY,
    cx - r,
    cy - r,
    r * 2,
    r * 2
  );

  // Subtle crosshairs inside lens
  ctx.strokeStyle = 'rgba(130, 236, 238, 0.32)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy);
  ctx.lineTo(cx + 10, cy);
  ctx.moveTo(cx, cy - 10);
  ctx.lineTo(cx, cy + 10);
  ctx.stroke();

  // Glass glare arc
  const glare = ctx.createLinearGradient(cx - r, cy - r, cx + r * 0.5, cy + r * 0.5);
  glare.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
  glare.addColorStop(0.45, 'rgba(255, 255, 255, 0.03)');
  glare.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glare;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();

  // Brass & cyan bezel
  ctx.save();
  ctx.strokeStyle = isPrimary ? '#62e8e0' : '#e8b34b';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#e8b34b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 3, 0, Math.PI * 2);
  ctx.stroke();

  // Small handle accent at bottom-right
  ctx.strokeStyle = '#b98838';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + r * 0.72, cy + r * 0.72);
  ctx.lineTo(cx + r * 0.96, cy + r * 0.96);
  ctx.stroke();

  // 1.8x tag
  ctx.fillStyle = 'rgba(14, 21, 42, 0.9)';
  roundRectPath(ctx, cx - 18, cy - r - 11, 36, 18, 9);
  ctx.fill();
  ctx.strokeStyle = isPrimary ? '#62e8e0' : '#e8b34b';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = isPrimary ? '#9bf7f2' : '#f7d889';
  ctx.font = '700 10.5px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1.8x', cx, cy - r - 1.5);
  ctx.restore();
}

function drawReticle(ctx, panelRect, nx, ny, primary) {
  const cx = panelRect.x + nx * panelRect.w;
  const cy = panelRect.y + ny * panelRect.h;
  const s = primary ? 16 : 12;
  ctx.save();
  ctx.strokeStyle = primary ? '#ffd770' : 'rgba(255, 215, 112, 0.55)';
  ctx.lineWidth = primary ? 2.4 : 1.6;
  const corners = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  for (const [dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * s, cy + dy * (s - 6));
    ctx.lineTo(cx + dx * s, cy + dy * s);
    ctx.lineTo(cx + dx * (s - 6), cy + dy * s);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = primary ? '#ffd770' : 'rgba(255, 215, 112, 0.55)';
  ctx.fill();
  ctx.restore();
}

function drawSmallButton(ctx, rect, label, active = false) {
  ctx.save();
  ctx.fillStyle = active ? '#283862' : '#172140';
  roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 8);
  ctx.fill();
  ctx.strokeStyle = active ? '#e8b34b' : 'rgba(232, 179, 75, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = active ? '#ffd875' : '#e4eaf8';
  ctx.font = '700 14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, rect.x + rect.w * 0.5, rect.y + rect.h * 0.5 + 0.5);
  ctx.restore();
}

function drawActionButton(ctx, rect, title, subtitle, accentColor, active = false, disabled = false) {
  ctx.save();
  ctx.globalAlpha = disabled ? 0.45 : 1;
  const bg = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
  if (active) {
    bg.addColorStop(0, '#23445e');
    bg.addColorStop(1, '#162942');
  } else {
    bg.addColorStop(0, '#1e2b50');
    bg.addColorStop(1, '#131c38');
  }
  ctx.fillStyle = bg;
  roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 12);
  ctx.fill();

  ctx.strokeStyle = active ? accentColor : 'rgba(232, 179, 75, 0.52)';
  ctx.lineWidth = active ? 2.4 : 1.5;
  ctx.stroke();

  ctx.fillStyle = active ? accentColor : '#f7eed9';
  ctx.font = '800 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, rect.x + rect.w * 0.5, rect.y + 34);

  ctx.fillStyle = '#aebee0';
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillText(subtitle, rect.x + rect.w * 0.5, rect.y + 64);
  ctx.restore();
}

function drawTopBar(ctx, state, scene) {
  ctx.save();
  const topGrad = ctx.createLinearGradient(0, 0, 0, 66);
  topGrad.addColorStop(0, '#0c1224');
  topGrad.addColorStop(1, 'rgba(16, 24, 46, 0.92)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, STAGE_W, 64);
  ctx.strokeStyle = 'rgba(232, 179, 75, 0.32)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 64);
  ctx.lineTo(STAGE_W, 64);
  ctx.stroke();

  // Brand title
  ctx.fillStyle = '#f2c15a';
  ctx.font = '700 27px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Twinlight Atelier', 40, 28);
  ctx.fillStyle = '#8fa1c9';
  ctx.font = '600 12px system-ui, sans-serif';
  ctx.fillText('TWIN PAINTING INSPECTION', 42, 49);

  // Scene title & tier
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fbf5e6';
  ctx.font = '700 24px Georgia, "Times New Roman", serif';
  ctx.fillText(scene.title, 560, 24);
  ctx.fillStyle = '#b9c8e8';
  ctx.font = '600 14px system-ui, sans-serif';
  ctx.fillText(`Scene ${scene.index + 1} of ${SCENES.length} · ${scene.tier}`, 560, 47);

  // Score
  ctx.textAlign = 'right';
  ctx.fillStyle = '#93a6cf';
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.fillText('SCORE', 944, 17);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 30px system-ui, sans-serif';
  ctx.fillText(state.score.toLocaleString('en-US'), 944, 42);

  // Streak badge
  const sx = 964;
  const sw = 112;
  ctx.fillStyle = state.streak > 1 ? '#e8b34b' : '#1b2646';
  roundRectPath(ctx, sx, 13, sw, 38, 10);
  ctx.fill();
  ctx.strokeStyle = '#e8b34b';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = state.streak > 1 ? '#10182e' : '#e8b34b';
  ctx.font = '800 22px system-ui, sans-serif';
  ctx.fillText(`x${state.streak} STRK`, sx + sw * 0.5, 33);

  drawSmallButton(ctx, LAYOUT.btnMute, state.muted ? 'MUTE' : 'SND', state.muted);
  drawSmallButton(ctx, LAYOUT.btnPause, state.mode === 'pause' ? 'PLAY' : 'II', state.mode === 'pause');
  drawSmallButton(ctx, LAYOUT.btnRestart, 'RST', false);
  ctx.restore();
}

function drawBottomBar(ctx, state, scene) {
  const total = scene.diffs.length;
  const foundCount = state.found.length;
  const leftCount = total - foundCount;
  const timeFrac = Math.max(0, Math.min(1, state.timeLeft / scene.timeLimit));

  ctx.save();
  ctx.fillStyle = 'rgba(13, 19, 38, 0.94)';
  roundRectPath(ctx, 40, 560, 1200, 142, 14);
  ctx.fill();
  ctx.strokeStyle = timeFrac < 0.2 ? 'rgba(239, 90, 82, 0.72)' : 'rgba(232, 179, 75, 0.42)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Left: BIG "N LEFT" counter + diff pips
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#f2c15a';
  ctx.font = '900 54px system-ui, sans-serif';
  const numStr = String(leftCount);
  ctx.fillText(numStr, 62, 628);
  const numW = ctx.measureText(numStr).width;
  ctx.fillStyle = '#f6eedc';
  ctx.font = '800 30px system-ui, sans-serif';
  ctx.fillText('LEFT', 62 + numW + 10, 626);

  // Pips row
  const pipR = total > 10 ? 9.5 : 11;
  const pipGap = total > 10 ? 25 : 29;
  const pipY = 668;
  for (let i = 0; i < total; i++) {
    const px = 73 + i * pipGap;
    const isFound = state.found.includes(i);
    ctx.beginPath();
    ctx.arc(px, pipY, pipR, 0, Math.PI * 2);
    if (isFound) {
      ctx.fillStyle = '#e8b34b';
      ctx.fill();
      ctx.strokeStyle = '#10182e';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(px - 4, pipY);
      ctx.lineTo(px - 1, pipY + 3.2);
      ctx.lineTo(px + 4.5, pipY - 3.2);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#121b36';
      ctx.fill();
      ctx.strokeStyle = state.hint && state.hint.diffIndex === i ? '#62e8e0' : '#7b6232';
      ctx.lineWidth = state.hint && state.hint.diffIndex === i ? 2.4 : 1.6;
      ctx.stroke();
    }
  }

  // Center: Timer readout + thick pressure bar + mistakes
  const barX = 412;
  const barW = 402;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#93a6cf';
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.fillText('TIME REMAINING', barX, 594);

  const urgent = timeFrac < 0.25;
  const warn = timeFrac < 0.48;
  ctx.fillStyle = urgent ? '#ff6b6b' : warn ? '#f6b84e' : '#ffffff';
  ctx.font = '800 38px system-ui, sans-serif';
  ctx.fillText(formatTime(state.timeLeft), barX + 128, 592);

  ctx.textAlign = 'right';
  ctx.fillStyle = state.mistakes > 0 ? '#ff8b8b' : '#9ab0d8';
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.fillText(`MISTAKES: ${state.mistakes}`, barX + barW, 594);

  // Timer bar track
  ctx.fillStyle = '#141e3c';
  roundRectPath(ctx, barX, 624, barW, 22, 11);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232, 179, 75, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  if (timeFrac > 0) {
    const fillW = Math.max(16, barW * timeFrac);
    const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    if (urgent) {
      barGrad.addColorStop(0, '#ef4444');
      barGrad.addColorStop(1, '#ff7b5c');
    } else if (warn) {
      barGrad.addColorStop(0, '#f59e0b');
      barGrad.addColorStop(1, '#ffd06b');
    } else {
      barGrad.addColorStop(0, '#44cbbd');
      barGrad.addColorStop(1, '#e8b34b');
    }
    ctx.fillStyle = barGrad;
    roundRectPath(ctx, barX + 2, 626, fillW - 4, 18, 9);
    ctx.fill();
  }

  ctx.textAlign = 'left';
  if (foundCount > 0) {
    // Found-so-far story strip: each discovery told as a short phrase, so the
    // frame itself narrates progress (the #1 rival's winning device).
    const phrases = state.found.map((i) => scene.diffs[i].label.toLowerCase());
    let strip = 'Found so far: ' + phrases.join(' \u00b7 ');
    ctx.font = '600 13px system-ui, sans-serif';
    while (strip.length > 24 && ctx.measureText(strip).width > barW) {
      phrases.shift();
      strip = 'Found so far: \u2026 ' + phrases.join(' \u00b7 ');
    }
    ctx.fillStyle = '#cdb98a';
    ctx.fillText(strip, barX, 674);
  } else {
    ctx.fillStyle = '#899cc4';
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.fillText('Click either panel \u00b7 Arrows+Enter \u00b7 [H] Hint \u00b7 [L] Lens \u00b7 [1-6] Scene', barX, 674);
  }

  // Action buttons
  drawActionButton(
    ctx,
    LAYOUT.btnHint,
    'HINT',
    `${state.hintsLeft} left [H]`,
    '#62e8e0',
    !!state.hint,
    state.hintsLeft <= 0 && !state.hint
  );
  drawActionButton(
    ctx,
    LAYOUT.btnLens,
    'LENS',
    '1.8x [L]',
    '#62e8e0',
    state.lensActive,
    false
  );
  drawActionButton(
    ctx,
    LAYOUT.btnAtlas,
    'ATLAS',
    '6 Scenes [A]',
    '#e8b34b',
    false,
    false
  );
  ctx.restore();
}

function drawOverlayModal(ctx, title, subtitle, lines, primaryLabel, secondaryLabel, tertiaryLabel = null, stars = 0) {
  ctx.save();
  ctx.fillStyle = 'rgba(7, 11, 24, 0.78)';
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  const mx = 370, my = 152, mw = 540, mh = tertiaryLabel ? 404 : 360;
  ctx.fillStyle = '#111a34';
  roundRectPath(ctx, mx, my, mw, mh, 18);
  ctx.fill();
  ctx.strokeStyle = '#e8b34b';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(232, 179, 75, 0.35)';
  ctx.lineWidth = 1;
  roundRectPath(ctx, mx + 8, my + 8, mw - 16, mh - 16, 12);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f2c15a';
  ctx.font = '700 34px Georgia, "Times New Roman", serif';
  ctx.fillText(title, mx + mw * 0.5, my + 58);

  ctx.fillStyle = '#b9c8e8';
  ctx.font = '600 16px system-ui, sans-serif';
  ctx.fillText(subtitle, mx + mw * 0.5, my + 92);

  if (stars > 0) {
    ctx.font = '700 38px system-ui, sans-serif';
    let sStr = '';
    for (let i = 0; i < 3; i++) sStr += i < stars ? '★ ' : '☆ ';
    ctx.fillStyle = '#f2c15a';
    ctx.fillText(sStr.trim(), mx + mw * 0.5, my + 144);
  }

  let ly = stars > 0 ? my + 188 : my + 148;
  ctx.font = '600 18px system-ui, sans-serif';
  ctx.fillStyle = '#f3ede0';
  for (const line of lines) {
    ctx.fillText(line, mx + mw * 0.5, ly);
    ly += 30;
  }

  drawSmallButton(ctx, LAYOUT.overlayPrimary, primaryLabel, true);
  drawSmallButton(ctx, LAYOUT.overlaySecondary, secondaryLabel, false);
  if (tertiaryLabel) {
    drawSmallButton(ctx, LAYOUT.overlayTertiary, tertiaryLabel, false);
  }
  ctx.restore();
}

function drawAtlasScreen(ctx, state, thumbBuffers) {
  ctx.save();
  const bg = ctx.createRadialGradient(STAGE_W * 0.5, STAGE_H * 0.45, 80, STAGE_W * 0.5, STAGE_H * 0.5, 760);
  bg.addColorStop(0, '#182447');
  bg.addColorStop(1, '#0b1020');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Header
  ctx.fillStyle = '#0c1224';
  ctx.fillRect(0, 0, STAGE_W, 82);
  ctx.strokeStyle = 'rgba(232, 179, 75, 0.38)';
  ctx.beginPath();
  ctx.moveTo(0, 82);
  ctx.lineTo(STAGE_W, 82);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f2c15a';
  ctx.font = '700 30px Georgia, "Times New Roman", serif';
  ctx.fillText('Twinlight Atelier — Gallery Atlas', 54, 38);

  const totalStars = SCENES.reduce((acc, s) => acc + (state.progress.stars[s.id] || 0), 0);
  const totalFoundBest = SCENES.reduce((acc, s) => acc + (state.progress.bestFound[s.id] || 0), 0);
  ctx.fillStyle = '#b9c8e8';
  ctx.font = '600 15px system-ui, sans-serif';
  ctx.fillText(
    `6 Paintings · ${totalFoundBest}/${TOTAL_DIFFS} Differences Spotted · ${totalStars}/${SCENES.length * 3} Stars`,
    54,
    64
  );

  drawSmallButton(ctx, LAYOUT.atlasBack, 'Return to Painting [A]', true);

  // 6 scene cards
  for (let i = 0; i < SCENES.length; i++) {
    const s = SCENES[i];
    const rect = getAtlasCardRect(i);
    const unlocked = i <= state.progress.unlockedIndex;
    const isCurrent = i === state.sceneIndex;
    const stars = state.progress.stars[s.id] || 0;
    const bestScore = state.progress.bestScore[s.id] || 0;

    ctx.save();
    ctx.fillStyle = isCurrent ? '#1b284d' : '#121b36';
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 14);
    ctx.fill();
    ctx.strokeStyle = isCurrent ? '#f2c15a' : unlocked ? 'rgba(232, 179, 75, 0.5)' : 'rgba(130, 148, 188, 0.25)';
    ctx.lineWidth = isCurrent ? 2.6 : 1.5;
    ctx.stroke();

    // Thumbnail painting
    const tx = rect.x + 14;
    const ty = rect.y + 14;
    const tw = rect.w - 28;
    const th = 166;
    if (thumbBuffers[i]) {
      ctx.drawImage(thumbBuffers[i], tx, ty, tw, th);
    }
    ctx.strokeStyle = '#c89b44';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(tx, ty, tw, th);

    if (!unlocked) {
      ctx.fillStyle = 'rgba(10, 15, 30, 0.65)';
      ctx.fillRect(tx, ty, tw, th);
      ctx.fillStyle = '#dce5f8';
      ctx.textAlign = 'center';
      ctx.font = '700 15px system-ui, sans-serif';
      ctx.fillText('LOCKED — Clear Previous Scene', tx + tw * 0.5, ty + th * 0.5);
    }

    // Scene info footer
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fbf5e6';
    ctx.font = '700 20px Georgia, "Times New Roman", serif';
    ctx.fillText(`${i + 1}. ${s.title}`, rect.x + 16, rect.y + 206);

    ctx.fillStyle = '#9cb0d8';
    ctx.font = '600 13.5px system-ui, sans-serif';
    ctx.fillText(`${s.tier} · ${s.diffs.length} Differences`, rect.x + 16, rect.y + 230);

    // Stars & best score
    ctx.textAlign = 'right';
    ctx.fillStyle = stars > 0 ? '#f2c15a' : '#4a5778';
    ctx.font = '700 20px system-ui, sans-serif';
    let starStr = '';
    for (let k = 0; k < 3; k++) starStr += k < stars ? '★' : '☆';
    ctx.fillText(starStr, rect.x + rect.w - 16, rect.y + 206);

    ctx.fillStyle = bestScore > 0 ? '#dce6fb' : '#6c7c9e';
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.fillText(bestScore > 0 ? `Best: ${bestScore.toLocaleString('en-US')}` : 'Unexplored', rect.x + rect.w - 16, rect.y + 230);

    ctx.restore();
  }
  ctx.restore();
}

export function renderFrame(ctx, state, scene, panelBuffers, thumbBuffers) {
  ctx.save();
  ctx.clearRect(0, 0, STAGE_W, STAGE_H);

  if (state.mode === 'atlas') {
    drawAtlasScreen(ctx, state, thumbBuffers);
    ctx.restore();
    return;
  }

  // Deep navy studio background
  const bg = ctx.createRadialGradient(STAGE_W * 0.5, STAGE_H * 0.44, 60, STAGE_W * 0.5, STAGE_H * 0.5, 760);
  bg.addColorStop(0, '#182447');
  bg.addColorStop(1, '#0b1020');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Subtle screen shake on wrong click
  let sx = 0, sy = 0;
  if (state.shakeTime > 0) {
    const amp = state.shakeTime * 18;
    sx = Math.sin(state.clock * 75) * amp;
    sy = Math.cos(state.clock * 62) * amp * 0.6;
  }

  drawTopBar(ctx, state, scene);

  ctx.save();
  ctx.translate(sx, sy);

  // Panel headers ORIGINAL / TWIN
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 12.5px system-ui, sans-serif';
  for (const [label, rect] of [
    ['ORIGINAL', LAYOUT.leftPanel],
    ['TWIN', LAYOUT.rightPanel],
  ]) {
    const cx = rect.x + rect.w * 0.5;
    ctx.fillStyle = '#151f3e';
    roundRectPath(ctx, cx - 56, 68, 112, 20, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(232, 179, 75, 0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#ebd08a';
    ctx.fillText(label, cx, 78.5);
  }

  const timeFrac = state.timeLeft / scene.timeLimit;
  const urgency = timeFrac < 0.2 ? 0.5 + 0.5 * Math.sin(state.clock * 8) : 0;

  // Painting panels
  drawGoldFrame(ctx, LAYOUT.leftPanel.x, LAYOUT.leftPanel.y, LAYOUT.leftPanel.w, LAYOUT.leftPanel.h, urgency);
  drawGoldFrame(ctx, LAYOUT.rightPanel.x, LAYOUT.rightPanel.y, LAYOUT.rightPanel.w, LAYOUT.rightPanel.h, urgency);

  if (panelBuffers[0] && panelBuffers[1]) {
    ctx.drawImage(panelBuffers[0], LAYOUT.leftPanel.x, LAYOUT.leftPanel.y, LAYOUT.leftPanel.w, LAYOUT.leftPanel.h);
    ctx.drawImage(panelBuffers[1], LAYOUT.rightPanel.x, LAYOUT.rightPanel.y, LAYOUT.rightPanel.w, LAYOUT.rightPanel.h);
  }

  // Found markers on BOTH panels
  for (const idx of state.found) {
    const d = scene.diffs[idx];
    const age = state.clock - (state.foundTimes[idx] ?? -10);
    drawFoundMarker(ctx, LAYOUT.leftPanel.x + d.x * PANEL_W, LAYOUT.leftPanel.y + d.y * PANEL_H, d.r, age);
    drawFoundMarker(ctx, LAYOUT.rightPanel.x + d.x * PANEL_W, LAYOUT.rightPanel.y + d.y * PANEL_H, d.r, age);
  }

  // Hint pulsing ring + faint label
  if (state.hint) {
    const hd = scene.diffs[state.hint.diffIndex];
    if (hd) {
      drawHintRing(ctx, LAYOUT.leftPanel, hd, state.clock);
      drawHintRing(ctx, LAYOUT.rightPanel, hd, state.clock);
      drawHintLabel(ctx, LAYOUT.rightPanel, hd);
    }
  }

  // Wrong-click red X bursts
  for (const wc of state.wrongMarks) {
    const t = wc.age / wc.life;
    if (t >= 1) continue;
    const panel = wc.side === 0 ? LAYOUT.leftPanel : LAYOUT.rightPanel;
    const wx = panel.x + wc.nx * PANEL_W;
    const wy = panel.y + wc.ny * PANEL_H;
    ctx.save();
    ctx.globalAlpha = 1 - t;
    ctx.strokeStyle = '#ff5959';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(wx - 12, wy - 12);
    ctx.lineTo(wx + 12, wy + 12);
    ctx.moveTo(wx + 12, wy - 12);
    ctx.lineTo(wx - 12, wy + 12);
    ctx.stroke();
    ctx.fillStyle = '#ff8a8a';
    ctx.font = '800 18px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('-5s', wx, wy - 18 - t * 18);
    ctx.restore();
  }

  // Keyboard reticle
  if (state.reticle.visible && state.mode === 'play') {
    drawReticle(ctx, LAYOUT.leftPanel, state.reticle.nx, state.reticle.ny, state.reticle.side === 0);
    drawReticle(ctx, LAYOUT.rightPanel, state.reticle.nx, state.reticle.ny, state.reticle.side === 1);
  }

  // Twin Lens magnifiers on BOTH panels
  if (state.lensActive && state.mode === 'play' && panelBuffers[0] && panelBuffers[1]) {
    const lx = state.lensPos.nx;
    const ly = state.lensPos.ny;
    drawLensOnPanel(ctx, LAYOUT.leftPanel, panelBuffers[0], lx, ly, scene, state, state.lensPos.side === 0);
    drawLensOnPanel(ctx, LAYOUT.rightPanel, panelBuffers[1], lx, ly, scene, state, state.lensPos.side === 1);
  }

  drawSparkles(ctx, state.sparkles);
  ctx.restore(); // end shake

  drawBottomBar(ctx, state, scene);

  // Toast banner for last discovered diff
  if (state.toast && state.toast.age < 2.2) {
    const alpha = state.toast.age > 1.6 ? (2.2 - state.toast.age) / 0.6 : 1;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '700 14px system-ui, sans-serif';
    const tw = Math.max(210, ctx.measureText(state.toast.text).width + 32);
    const tx = STAGE_W * 0.5 - tw * 0.5;
    ctx.fillStyle = 'rgba(13, 21, 42, 0.92)';
    roundRectPath(ctx, tx, 98, tw, 28, 14);
    ctx.fill();
    ctx.strokeStyle = '#e8b34b';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = '#ffe59c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.toast.text, STAGE_W * 0.5, 112.5);
    ctx.restore();
  }

  // Modals
  if (state.mode === 'pause') {
    drawOverlayModal(
      ctx,
      'Atelier Paused',
      `${scene.title} · ${scene.diffs.length - state.found.length} differences remaining`,
      ['Take a breath and inspect carefully.', 'Press P to resume or A to view the Atlas.'],
      'Resume [P]',
      'Restart [R]',
      'Gallery Atlas [A]'
    );
  } else if (state.mode === 'clear') {
    const hasNext = state.sceneIndex < SCENES.length - 1;
    drawOverlayModal(
      ctx,
      'Painting Restored!',
      `${scene.title} · All ${scene.diffs.length} Differences Found`,
      [
        `Scene Score: ${state.lastClearScore.toLocaleString('en-US')}   (Time Bonus: +${state.lastTimeBonus})`,
        `Mistakes: ${state.mistakes}   ·   Time Remaining: ${formatTime(state.timeLeft)}`,
      ],
      hasNext ? 'Next Scene [Enter]' : 'View Atlas [Enter]',
      'Replay [R]',
      'Gallery Atlas [A]',
      state.lastStars
    );
  } else if (state.mode === 'timeup') {
    drawOverlayModal(
      ctx,
      'Twilight Faded',
      `${scene.title} · Time Expired`,
      [
        `Spotted ${state.found.length} of ${scene.diffs.length} differences`,
        'Use Twin Lens [L] and Hints [H] to catch subtle details.',
      ],
      'Retry Scene [R]',
      'Gallery Atlas [A]'
    );
  }

  ctx.restore();
}
