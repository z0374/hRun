export class Camera {
  constructor() {
    this.shakeTimer = 0;
    this.shakeMagnitude = 0;
  }

  triggerShake(magnitude = 8, duration = 0.22) {
    this.shakeMagnitude = magnitude;
    this.shakeTimer = duration;
  }

  update(dt) {
    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    }
  }

  getOffset() {
    if (this.shakeTimer <= 0) return { x: 0, y: 0 };
    const m = this.shakeMagnitude * (this.shakeTimer / 0.22);
    return {
      x: (Math.random() * 2 - 1) * m,
      y: (Math.random() * 2 - 1) * m,
    };
  }
}
