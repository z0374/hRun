import { PHASES } from '../data/phases.js';
import { preloadImages } from '../utils/imageLoader.js';

export class LevelManager {
  constructor() {
    this.images = {};
  }

  getPhase(phaseNumber) {
    return PHASES[Math.max(0, Math.min(PHASES.length - 1, phaseNumber - 1))];
  }

  async preloadPhaseAssets(phase) {
    const urls = [
      './src/assets/characters/pursuer-phase-01-sheet.png',
      './src/assets/characters/pursuer-frame-01.png',
      './src/assets/characters/pursuer-frame-02.png',
      './src/assets/characters/pursuer-frame-03.png',
    ];
    if (phase.isPhaseOne && Array.isArray(phase.scenes)) {
      for (const s of phase.scenes) urls.push(s.file);
    }
    const loaded = await preloadImages(urls);
    this.images = { ...this.images, ...loaded };
  }
}
