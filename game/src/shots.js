// Deterministic screenshot staging (?shot=cover|hint|lens|atlas) using real game state.

import { SCENES } from './scenes.js';

export function getShotParam() {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('shot') || '').toLowerCase();
  if (!raw) return null;
  if (raw === 'start') return 'cover';
  if (raw === 'play') return 'lens';
  if (raw === 'end') return 'atlas';
  return raw;
}

export function applyShotStaging(shot, state, loadScene) {
  if (!shot) return false;

  if (shot === 'cover') {
    loadScene(0, false);
    state.mode = 'play';
    // Mark the obvious finds (beacon, sail, window, deck lantern); the 3
    // left are the fair-but-subtle ones (lantern count, gull, barrel).
    state.found = [0, 1, 5, 6];
    state.foundTimes = { 0: -5, 1: -4, 5: -3, 6: -2 };
    state.streak = 4;
    state.score = 1450;
    state.timeLeft = 47;
    state.hintsLeft = 3;
    state.mistakes = 0;
    state.lensActive = false;
    state.hint = null;
    state.reticle.visible = false;
    state.toast = { text: 'Found: Deck lantern shifted \u00b7 streak x4', age: 0.4 };
    return true;
  }

  if (shot === 'market') {
    // Dense-cover alternative: Night Market mid-play, obvious finds marked.
    loadScene(3, false);
    state.mode = 'play';
    state.found = [0, 1, 5, 6, 8];
    state.foundTimes = { 0: -5, 1: -4, 5: -3, 6: -2, 8: -1 };
    state.streak = 4;
    state.score = 1750;
    state.timeLeft = 58;
    state.hintsLeft = 3;
    state.mistakes = 0;
    state.lensActive = false;
    state.hint = null;
    state.reticle.visible = false;
    state.toast = { text: 'Found: Spice mound pigment \u00b7 streak x4', age: 0.4 };
    return true;
  }

  if (shot === 'hint') {
    loadScene(1, false);
    state.mode = 'play';
    state.found = [0, 2, 5];
    state.foundTimes = { 0: -5, 2: -4, 5: -3 };
    state.streak = 2;
    state.score = 850;
    state.timeLeft = 108;
    state.hintsLeft = 2;
    state.mistakes = 0;
    state.lensActive = false;
    state.hint = { diffIndex: 1, timer: 8 };
    state.reticle.visible = false;
    state.toast = null;
    return true;
  }

  if (shot === 'lens') {
    loadScene(2, false);
    state.mode = 'play';
    state.found = [0, 1, 3, 4, 6, 8];
    state.foundTimes = { 0: -6, 1: -5, 3: -4, 4: -3, 6: -2, 8: -1 };
    state.streak = 3;
    state.score = 2150;
    state.timeLeft = 88;
    state.hintsLeft = 2;
    state.mistakes = 1;
    state.lensActive = true;
    state.lensPos = { side: 1, nx: 0.67, ny: 0.73 };
    state.hint = null;
    state.reticle.visible = false;
    state.toast = null;
    return true;
  }

  if (shot === 'atlas') {
    loadScene(0, false);
    state.mode = 'atlas';
    state.progress = {
      unlockedIndex: 5,
      stars: {
        harbor: 3,
        glasshouse: 3,
        observatory: 2,
        market: 2,
        reef: 1,
        alpine: 2,
      },
      bestScore: {
        harbor: 2420,
        glasshouse: 2680,
        observatory: 2350,
        market: 2140,
        reef: 1890,
        alpine: 1710,
      },
      bestFound: {
        harbor: SCENES[0].diffs.length,
        glasshouse: SCENES[1].diffs.length,
        observatory: SCENES[2].diffs.length,
        market: SCENES[3].diffs.length,
        reef: SCENES[4].diffs.length,
        alpine: SCENES[5].diffs.length,
      },
    };
    return true;
  }

  return false;
}
