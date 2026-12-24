import { PHASES, PHASE_01_BG_FILE } from '../data/phases.js';
import { preloadImages } from '../utils/imageLoader.js';

export const SCENERY_SHEET_CANDIDATES = [
  './src/assets/scenery/phase-01/phase-01-sheet.png',
  './src/assets/scenery/phase-01/8316003203353179790_2.png',
];

export class LevelManager {
  constructor() {
    this.images = {};
    this.scenerySheet = null;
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
      PHASE_01_BG_FILE,
      ...SCENERY_SHEET_CANDIDATES,
    ];
    if (phase.isPhaseOne && Array.isArray(phase.scenes)) {
      for (const s of phase.scenes) urls.push(s.file);
    }
    const loaded = await preloadImages(urls);
    this.images = { ...this.images, ...loaded };

    const sheetEntry = SCENERY_SHEET_CANDIDATES
      .map((u) => this.images[u])
      .find((e) => e && e.ok && e.img && e.img.naturalWidth > 0);
    this.scenerySheet = sheetEntry ? sheetEntry.img : null;
  }
}
