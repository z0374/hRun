export const SCREENS = {
  MENU: 'MENU',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  GAME_OVER: 'GAME_OVER',
  PHASE_CLEAR: 'PHASE_CLEAR',
  VICTORY: 'VICTORY',
};

export class GameState {
  constructor(storageData) {
    this.screen = SCREENS.MENU;
    this.phaseNumber = storageData.settings.startPhase || 1;
    this.unlockedPhase = storageData.unlockedPhase || 1;
    this.record = storageData.record || 0;
    this.score = 0;
    this.phaseScore = 0;
    this.dignity = 100;
    this.elapsed = 0;
    this.duration = storageData.settings.durationSec || 65;
    this.speedMultiplier = storageData.settings.speedMultiplier || 1;
    this.segment = 'INÍCIO';
    this.progress = 0;
  }

  getSegment() {
    if (this.progress < 0.30) return 'INÍCIO';
    if (this.progress < 0.72) return 'MEIO';
    return 'FIM';
  }
}
