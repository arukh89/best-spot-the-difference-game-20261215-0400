// Main game state, loop, scene buffer caching, progress persistence, and __twinlight API.

import { PANEL_W, PANEL_H, SCENES } from './scenes.js';
import { SoundEngine } from './audio.js';
import { LAYOUT, STAGE_W, STAGE_H, renderFrame } from './hud.js';
import { bindInput } from './input.js';
import { getShotParam, applyShotStaging } from './shots.js';
import { draw as drawHarbor } from './paint-harbor.js';
import { draw as drawGlasshouse } from './paint-glasshouse.js';
import { draw as drawObservatory } from './paint-observatory.js';
import { draw as drawMarket } from './paint-market.js';
import { draw as drawReef } from './paint-reef.js';
import { draw as drawAlpine } from './paint-alpine.js';

const STORAGE_KEY = 'twinlight_atelier_v1';

const PAINTERS = {
  harbor: drawHarbor,
  glasshouse: drawGlasshouse,
  observatory: drawObservatory,
  market: drawMarket,
  reef: drawReef,
  alpine: drawAlpine,
};

function defaultProgress() {
  return {
    unlockedIndex: 0,
    stars: {},
    bestScore: {},
    bestFound: {},
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return {
      unlockedIndex: Math.max(0, Math.min(SCENES.length - 1, Number(parsed.unlockedIndex) || 0)),
      stars: parsed.stars || {},
      bestScore: parsed.bestScore || {},
      bestFound: parsed.bestFound || {},
    };
  } catch {
    return defaultProgress();
  }
}

function saveProgress(progress, staged) {
  if (staged) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage failures in restricted modes
  }
}

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const sound = new SoundEngine();

const state = {
  mode: 'play', // 'play' | 'pause' | 'clear' | 'timeup' | 'atlas'
  sceneIndex: 0,
  found: [],
  foundTimes: {},
  score: 0,
  streak: 1,
  timeLeft: SCENES[0].timeLimit,
  hintsLeft: 3,
  mistakes: 0,
  muted: false,
  lensActive: false,
  lensPos: { side: 0, nx: 0.5, ny: 0.5 },
  reticle: { visible: false, side: 0, nx: 0.5, ny: 0.5 },
  hint: null,
  toast: null,
  sparkles: [],
  wrongMarks: [],
  shakeTime: 0,
  clock: 0,
  lastClearScore: 0,
  lastTimeBonus: 0,
  lastStars: 0,
  progress: loadProgress(),
  staged: false,
};

let panelBuffers = [null, null];
const thumbBuffers = new Array(SCENES.length).fill(null);

function renderSceneBuffers(scene) {
  const painter = PAINTERS[scene.id];
  const scale = 2; // 2x backing buffer for crisp 1.8x Twin Lens zoom
  panelBuffers = [0, 1].map((side) => {
    const off = document.createElement('canvas');
    off.width = PANEL_W * scale;
    off.height = PANEL_H * scale;
    const octx = off.getContext('2d');
    octx.scale(scale, scale);
    painter(octx, PANEL_W, PANEL_H, side);
    return off;
  });
}

function ensureThumbBuffers() {
  for (let i = 0; i < SCENES.length; i++) {
    if (thumbBuffers[i]) continue;
    const off = document.createElement('canvas');
    off.width = 348;
    off.height = 166;
    const octx = off.getContext('2d');
    const sx = off.width / PANEL_W;
    const sy = off.height / PANEL_H;
    octx.scale(sx, sy);
    PAINTERS[SCENES[i].id](octx, PANEL_W, PANEL_H, 0);
    thumbBuffers[i] = off;
  }
}

function spawnSparkles(panelRect, nx, ny) {
  const cx = panelRect.x + nx * PANEL_W;
  const cy = panelRect.y + ny * PANEL_H;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + (i % 2) * 0.2;
    const spd = 34 + (i % 3) * 24;
    state.sparkles.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      size: 2.5 + (i % 3),
      age: 0,
      life: 0.48 + (i % 2) * 0.14,
      color: i % 2 === 0 ? '#ffe696' : '#f2b749',
    });
  }
}

function loadScene(index, resetScore = false) {
  const clamped = Math.max(0, Math.min(SCENES.length - 1, index));
  const scene = SCENES[clamped];
  state.sceneIndex = clamped;
  state.mode = 'play';
  state.found = [];
  state.foundTimes = {};
  if (resetScore) state.score = 0;
  state.streak = 1;
  state.timeLeft = scene.timeLimit;
  state.hintsLeft = 3;
  state.mistakes = 0;
  state.hint = null;
  state.toast = null;
  state.wrongMarks = [];
  state.sparkles = [];
  state.shakeTime = 0;
  renderSceneBuffers(scene);
}

function completeScene(scene) {
  state.mode = 'clear';
  const timeFrac = state.timeLeft / scene.timeLimit;
  const stars = timeFrac >= 0.45 && state.mistakes <= 1 ? 3 : (timeFrac >= 0.2 || state.mistakes <= 3 ? 2 : 1);
  const timeBonus = Math.round(state.timeLeft * 6);
  state.score += timeBonus;
  state.lastTimeBonus = timeBonus;
  state.lastClearScore = state.score;
  state.lastStars = stars;

  state.progress.stars[scene.id] = Math.max(state.progress.stars[scene.id] || 0, stars);
  state.progress.bestScore[scene.id] = Math.max(state.progress.bestScore[scene.id] || 0, state.score);
  state.progress.bestFound[scene.id] = scene.diffs.length;
  if (state.sceneIndex + 1 > state.progress.unlockedIndex) {
    state.progress.unlockedIndex = Math.min(SCENES.length - 1, state.sceneIndex + 1);
  }
  saveProgress(state.progress, state.staged);
  sound.playClear();
}

function markFoundDiff(idx) {
  const scene = SCENES[state.sceneIndex];
  if (idx < 0 || idx >= scene.diffs.length || state.found.includes(idx)) return false;

  const d = scene.diffs[idx];
  state.found.push(idx);
  state.foundTimes[idx] = state.clock;
  state.score += 100 * state.streak;
  state.streak = Math.min(5, state.streak + 1);
  if (state.hint && state.hint.diffIndex === idx) state.hint = null;

  state.progress.bestFound[scene.id] = Math.max(state.progress.bestFound[scene.id] || 0, state.found.length);
  saveProgress(state.progress, state.staged);

  state.toast = { text: `Found: ${d.label}`, age: 0 };
  spawnSparkles(LAYOUT.leftPanel, d.x, d.y);
  spawnSparkles(LAYOUT.rightPanel, d.x, d.y);
  sound.playFind(state.streak - 1);

  if (state.found.length === scene.diffs.length) {
    completeScene(scene);
  }
  return true;
}

const actions = {
  inspectAt(side, nx, ny) {
    if (state.mode !== 'play') return;
    const scene = SCENES[state.sceneIndex];
    const px = nx * PANEL_W;
    const py = ny * PANEL_H;

    for (let i = 0; i < scene.diffs.length; i++) {
      if (state.found.includes(i)) continue;
      const d = scene.diffs[i];
      const dx = px - d.x * PANEL_W;
      const dy = py - d.y * PANEL_H;
      if (dx * dx + dy * dy <= d.r * d.r) {
        markFoundDiff(i);
        return;
      }
    }

    // Wrong click penalty: -5s, red X, shake, streak reset
    state.mistakes += 1;
    state.streak = 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.shakeTime = 0.28;
    state.wrongMarks.push({ side, nx, ny, age: 0, life: 0.7 });
    sound.playWrong();

    if (state.timeLeft <= 0) {
      state.mode = 'timeup';
      sound.playTimeUp();
    }
  },

  useHint() {
    if (state.mode !== 'play' || state.hintsLeft <= 0) return;
    const scene = SCENES[state.sceneIndex];
    const remaining = scene.diffs.map((_, i) => i).filter((i) => !state.found.includes(i));
    if (remaining.length === 0) return;
    state.hintsLeft -= 1;
    state.score = Math.max(0, state.score - 150);
    const chosen = remaining[0];
    state.hint = { diffIndex: chosen, timer: 6.5 };
    sound.playHint();
  },

  toggleLens() {
    if (state.mode !== 'play') return;
    state.lensActive = !state.lensActive;
    sound.playLens(state.lensActive);
  },

  toggleMute() {
    state.muted = !state.muted;
    sound.setMuted(state.muted);
  },

  togglePause() {
    if (state.mode === 'play') state.mode = 'pause';
    else if (state.mode === 'pause') state.mode = 'play';
  },

  restartScene() {
    loadScene(state.sceneIndex, false);
  },

  nextScene() {
    if (state.sceneIndex < SCENES.length - 1) {
      loadScene(state.sceneIndex + 1, false);
    }
  },

  selectScene(index) {
    if (index < 0 || index >= SCENES.length) return;
    if (index > state.progress.unlockedIndex) return;
    loadScene(index, false);
  },

  toggleAtlas(open) {
    if (open) {
      ensureThumbBuffers();
      state.mode = 'atlas';
    } else {
      state.mode = 'play';
    }
  },
};

const updateKeyboardReticle = bindInput(canvas, state, actions);

// Initial setup / ?shot= staging
const shot = getShotParam();
if (shot) {
  state.staged = applyShotStaging(shot, state, loadScene);
  if (state.mode === 'atlas') ensureThumbBuffers();
} else {
  loadScene(0, true);
}

// Automated playtest hook
window.__twinlight = {
  state,
  scenes: SCENES,
  findDiff(i) {
    return markFoundDiff(i);
  },
};

function syncCanvasDpr() {
  const dpr = state.staged ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(STAGE_W * dpr);
  const targetH = Math.round(STAGE_H * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

let lastTs = performance.now();
function tick(ts) {
  const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
  lastTs = ts;

  if (!state.staged) {
    state.clock += dt;
    updateKeyboardReticle(dt);

    if (state.mode === 'play') {
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      if (state.timeLeft <= 0) {
        state.mode = 'timeup';
        sound.playTimeUp();
      }
    }

    if (state.hint) {
      state.hint.timer -= dt;
      if (state.hint.timer <= 0) state.hint = null;
    }
    if (state.toast) {
      state.toast.age += dt;
      if (state.toast.age >= 2.2) state.toast = null;
    }
    if (state.shakeTime > 0) {
      state.shakeTime = Math.max(0, state.shakeTime - dt);
    }

    for (let i = state.sparkles.length - 1; i >= 0; i--) {
      const sp = state.sparkles[i];
      sp.age += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      if (sp.age >= sp.life) state.sparkles.splice(i, 1);
    }
    for (let i = state.wrongMarks.length - 1; i >= 0; i--) {
      state.wrongMarks[i].age += dt;
      if (state.wrongMarks[i].age >= state.wrongMarks[i].life) state.wrongMarks.splice(i, 1);
    }
  }

  syncCanvasDpr();
  renderFrame(ctx, state, SCENES[state.sceneIndex], panelBuffers, thumbBuffers);
  requestAnimationFrame(tick);
}

syncCanvasDpr();
renderFrame(ctx, state, SCENES[state.sceneIndex], panelBuffers, thumbBuffers);
requestAnimationFrame(tick);
