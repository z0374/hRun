export class SettingsUI {
  constructor({ onApply, onRestart, onClose, onResetRecord }) {
    this.el = document.getElementById('settings-modal');
    this.phaseInput = document.getElementById('cfg-phase');
    this.durInput = document.getElementById('cfg-duration');
    this.speedInput = document.getElementById('cfg-speed');
    this.speedVal = document.getElementById('cfg-speed-val');
    this.audioInput = document.getElementById('cfg-audio');

    this.speedInput?.addEventListener('input', () => {
      this.speedVal.textContent = `${Number(this.speedInput.value).toFixed(2)}x`;
    });

    document.getElementById('settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      onApply({
        startPhase: Math.max(1, Math.min(30, Number(this.phaseInput.value) || 1)),
        durationSec: Math.max(25, Math.min(180, Number(this.durInput.value) || 65)),
        speedMultiplier: Number(this.speedInput.value) || 1,
        audioEnabled: Boolean(this.audioInput.checked),
      });
    });

    document.getElementById('btn-restart-match')?.addEventListener('click', () => {
      this.close();
      onRestart();
    });
    document.getElementById('btn-close-settings')?.addEventListener('click', onClose);
    document.getElementById('btn-reset-record')?.addEventListener('click', onResetRecord);
  }

  open(cfg) {
    this.phaseInput.value = cfg.startPhase;
    this.durInput.value = cfg.durationSec;
    this.speedInput.value = cfg.speedMultiplier;
    this.speedVal.textContent = `${Number(cfg.speedMultiplier).toFixed(2)}x`;
    this.audioInput.checked = cfg.audioEnabled;
    this.el.classList.remove('hidden');
  }

  close() {
    this.el.classList.add('hidden');
  }

  isOpen() {
    return !this.el.classList.contains('hidden');
  }
}
