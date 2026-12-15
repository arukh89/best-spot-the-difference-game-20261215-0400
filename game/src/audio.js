// WebAudio procedural sound effects for Twinlight Atelier (no external audio files)

const NOTE_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  setMuted(muted) {
    this.muted = !!muted;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, startOffset, duration, type = 'sine', peakGain = 0.14, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + duration);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peakGain, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  playFind(streak = 1) {
    const idx = Math.min(NOTE_SCALE.length - 1, Math.max(0, streak - 1));
    const base = NOTE_SCALE[idx];
    this.tone(base, 0, 0.16, 'triangle', 0.14);
    this.tone(base * 1.25, 0.06, 0.22, 'sine', 0.12);
    this.tone(base * 1.5, 0.12, 0.30, 'sine', 0.10);
  }

  playWrong() {
    this.tone(155, 0, 0.18, 'sawtooth', 0.09, 82);
    this.tone(110, 0.04, 0.22, 'triangle', 0.11, 68);
  }

  playHint() {
    this.tone(698.46, 0, 0.18, 'sine', 0.09);
    this.tone(932.33, 0.08, 0.26, 'sine', 0.08);
  }

  playLens(active) {
    this.tone(active ? 540 : 420, 0, 0.09, 'sine', 0.07, active ? 740 : 310);
  }

  playClear() {
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((f, i) => {
      this.tone(f, i * 0.08, 0.38, 'triangle', 0.12);
    });
  }

  playTimeUp() {
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((f, i) => {
      this.tone(f, i * 0.11, 0.26, 'triangle', 0.10);
    });
  }
}
