// Mouse and keyboard input handling for Twinlight Atelier.

import { LAYOUT, STAGE_W, STAGE_H, getAtlasCardRect } from './hud.js';
import { SCENES } from './scenes.js';

function hitRect(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function toStageCoords(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((clientX - r.left) / Math.max(1, r.width)) * STAGE_W,
    y: ((clientY - r.top) / Math.max(1, r.height)) * STAGE_H,
  };
}

function panelHit(x, y) {
  for (const [side, rect] of [
    [0, LAYOUT.leftPanel],
    [1, LAYOUT.rightPanel],
  ]) {
    if (hitRect(rect, x, y)) {
      return {
        side,
        nx: (x - rect.x) / rect.w,
        ny: (y - rect.y) / rect.h,
      };
    }
  }
  return null;
}

export function bindInput(canvas, state, actions) {
  const keysHeld = new Set();

  canvas.addEventListener('mousemove', (e) => {
    if (state.mode !== 'play') return;
    const pt = toStageCoords(canvas, e.clientX, e.clientY);
    const hit = panelHit(pt.x, pt.y);
    if (hit) {
      state.lensPos.side = hit.side;
      state.lensPos.nx = hit.nx;
      state.lensPos.ny = hit.ny;
    }
  });

  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    canvas.focus();
    const pt = toStageCoords(canvas, e.clientX, e.clientY);

    if (state.mode === 'atlas') {
      if (hitRect(LAYOUT.atlasBack, pt.x, pt.y)) {
        actions.toggleAtlas(false);
        return;
      }
      for (let i = 0; i < SCENES.length; i++) {
        if (hitRect(getAtlasCardRect(i), pt.x, pt.y)) {
          actions.selectScene(i);
          return;
        }
      }
      return;
    }

    if (state.mode === 'pause') {
      if (hitRect(LAYOUT.overlayPrimary, pt.x, pt.y)) actions.togglePause();
      else if (hitRect(LAYOUT.overlaySecondary, pt.x, pt.y)) actions.restartScene();
      else if (hitRect(LAYOUT.overlayTertiary, pt.x, pt.y)) actions.toggleAtlas(true);
      return;
    }

    if (state.mode === 'clear') {
      if (hitRect(LAYOUT.overlayPrimary, pt.x, pt.y)) {
        if (state.sceneIndex < SCENES.length - 1) actions.nextScene();
        else actions.toggleAtlas(true);
      } else if (hitRect(LAYOUT.overlaySecondary, pt.x, pt.y)) {
        actions.restartScene();
      } else if (hitRect(LAYOUT.overlayTertiary, pt.x, pt.y)) {
        actions.toggleAtlas(true);
      }
      return;
    }

    if (state.mode === 'timeup') {
      if (hitRect(LAYOUT.overlayPrimary, pt.x, pt.y)) actions.restartScene();
      else if (hitRect(LAYOUT.overlaySecondary, pt.x, pt.y)) actions.toggleAtlas(true);
      return;
    }

    // Top bar & bottom bar buttons
    if (hitRect(LAYOUT.btnMute, pt.x, pt.y)) return actions.toggleMute();
    if (hitRect(LAYOUT.btnPause, pt.x, pt.y)) return actions.togglePause();
    if (hitRect(LAYOUT.btnRestart, pt.x, pt.y)) return actions.restartScene();
    if (hitRect(LAYOUT.btnHint, pt.x, pt.y)) return actions.useHint();
    if (hitRect(LAYOUT.btnLens, pt.x, pt.y)) return actions.toggleLens();
    if (hitRect(LAYOUT.btnAtlas, pt.x, pt.y)) return actions.toggleAtlas(true);

    // Panel inspection click
    const hit = panelHit(pt.x, pt.y);
    if (hit) {
      state.lensPos.side = hit.side;
      state.lensPos.nx = hit.nx;
      state.lensPos.ny = hit.ny;
      actions.inspectAt(hit.side, hit.nx, hit.ny);
    }
  });

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
      e.preventDefault();
    }
    keysHeld.add(k);

    if (k === 'm') return actions.toggleMute();
    if (k === 'a' || (k === 'escape' && state.mode === 'atlas')) {
      return actions.toggleAtlas(state.mode !== 'atlas');
    }
    if (k === 'p' || (k === 'escape' && (state.mode === 'play' || state.mode === 'pause'))) {
      if (state.mode === 'play' || state.mode === 'pause') return actions.togglePause();
    }
    if (k === 'r') {
      if (state.mode !== 'atlas') return actions.restartScene();
    }

    if (k >= '1' && k <= '6') {
      const idx = Number(k) - 1;
      actions.selectScene(idx);
      return;
    }

    if (state.mode === 'clear' && (k === 'enter' || k === ' ')) {
      if (state.sceneIndex < SCENES.length - 1) actions.nextScene();
      else actions.toggleAtlas(true);
      return;
    }
    if (state.mode === 'timeup' && (k === 'enter' || k === ' ')) {
      return actions.restartScene();
    }

    if (state.mode !== 'play') return;

    if (k === 'h') return actions.useHint();
    if (k === 'l') return actions.toggleLens();

    if (k === 'tab') {
      e.preventDefault();
      state.reticle.visible = true;
      state.reticle.side = state.reticle.side === 0 ? 1 : 0;
      return;
    }

    if (k === 'enter' || k === ' ') {
      state.reticle.visible = true;
      actions.inspectAt(state.reticle.side, state.reticle.nx, state.reticle.ny);
    }
  });

  window.addEventListener('keyup', (e) => {
    keysHeld.delete(e.key.toLowerCase());
  });

  return function updateKeyboardReticle(dt) {
    if (state.mode !== 'play') return;
    let dx = 0, dy = 0;
    if (keysHeld.has('arrowleft')) dx -= 1;
    if (keysHeld.has('arrowright')) dx += 1;
    if (keysHeld.has('arrowup')) dy -= 1;
    if (keysHeld.has('arrowdown')) dy += 1;
    if (dx !== 0 || dy !== 0) {
      state.reticle.visible = true;
      state.reticle.nx = Math.max(0.03, Math.min(0.97, state.reticle.nx + dx * dt * 0.48));
      state.reticle.ny = Math.max(0.03, Math.min(0.97, state.reticle.ny + dy * dt * 0.48));
      state.lensPos.side = state.reticle.side;
      state.lensPos.nx = state.reticle.nx;
      state.lensPos.ny = state.reticle.ny;
    }
  };
}
