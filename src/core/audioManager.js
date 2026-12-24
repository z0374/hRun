export class AudioManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmTimer = null;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (!this.enabled) this.stopBgm();
  }

  unlock() {
    if (!this.enabled) return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  tone(freq, duration = 0.12, type = 'sine', gainVal = 0.08) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playJump(isDouble = false) {
    this.tone(isDouble ? 540 : 360, 0.13, 'triangle', 0.09);
  }

  playSlide() {
    this.tone(210, 0.14, 'sawtooth', 0.05);
  }

  playCollect() {
    this.tone(680, 0.08, 'sine', 0.08);
    setTimeout(() => this.tone(920, 0.1, 'triangle', 0.08), 60);
  }

  playCollision() {
    this.tone(130, 0.22, 'sawtooth', 0.12);
  }

  playAlert() {
    this.tone(780, 0.09, 'square', 0.05);
  }

  playDialogue() {
    this.tone(440, 0.05, 'sine', 0.04);
  }

  playVictory() {
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.18, 'triangle', 0.09), i * 110));
  }

  playGameOver() {
    [320, 260, 210, 150].forEach((f, i) => setTimeout(() => this.tone(f, 0.2, 'sawtooth', 0.08), i * 130));
  }

  startBgm() {
    if (!this.enabled || this.bgmTimer) return;
    let step = 0;
    const notes = [196, 220, 246, 293, 246, 220];
    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      this.tone(notes[step % notes.length], 0.12, 'triangle', 0.025);
      step++;
    }, 280);
  }

  stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}
