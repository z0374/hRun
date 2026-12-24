export class SceneManager {
  constructor() {
    this.scrollX = 0;
    this.sceneIndex = 0;
    this.prevSceneIndex = 0;
    this.transitionAlpha = 0;
    this.transitionProgress = 1; // 0 = início da transição, 1 = concluída
    this.fallbackTimer = 0;
  }

  reset() {
    this.scrollX = 0;
    this.sceneIndex = 0;
    this.prevSceneIndex = 0;
    this.transitionAlpha = 0;
    this.transitionProgress = 1;
    this.fallbackTimer = 0;
  }

  update(dt, speed, phase, progress) {
    this.scrollX += speed * dt;
    this.fallbackTimer += dt;

    if (phase.isPhaseOne && Array.isArray(phase.scenes) && phase.scenes.length > 0) {
      const n = phase.scenes.length;
      const byProgress = Math.min(n - 1, Math.floor(Math.max(0, progress) * n));
      const byTime = Math.floor(this.fallbackTimer / 7.2) % n;
      const nextIdx = progress > 0.02 ? byProgress : byTime;

      if (nextIdx !== this.sceneIndex) {
        this.prevSceneIndex = this.sceneIndex;
        this.sceneIndex = nextIdx;
        this.transitionAlpha = 1;
        this.transitionProgress = 0;
      }
    }

    if (this.transitionProgress < 1) {
      this.transitionProgress = Math.min(1, this.transitionProgress + dt * 1.15);
      // Curva ease-in-out para fade e deslize mais naturais
      const t = this.transitionProgress;
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      this.transitionAlpha = 1 - eased;
    } else {
      this.transitionAlpha = 0;
    }
  }
}
