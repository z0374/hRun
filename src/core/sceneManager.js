export class SceneManager {
  constructor() {
    this.scrollX = 0;
    this.sceneIndex = 0;
    this.transitionAlpha = 0;
  }

  reset() {
    this.scrollX = 0;
    this.sceneIndex = 0;
    this.transitionAlpha = 0;
  }

  update(dt, speed, phase, progress) {
    this.scrollX += speed * dt;
    if (phase.isPhaseOne && phase.scenes.length > 0) {
      const nextIdx = Math.min(
        phase.scenes.length - 1,
        Math.floor(progress * phase.scenes.length)
      );
      if (nextIdx !== this.sceneIndex) {
        this.sceneIndex = nextIdx;
        this.transitionAlpha = 1;
      }
    }
    if (this.transitionAlpha > 0) {
      this.transitionAlpha = Math.max(0, this.transitionAlpha - dt * 1.8);
    }
  }
}
