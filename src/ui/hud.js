export class HudUI {
  constructor({ onOpenSettings, onRotate }) {
    this.bannerTimer = null;
    document.getElementById('btn-settings-hud')?.addEventListener('click', onOpenSettings);
    document.getElementById('btn-rotate-hud')?.addEventListener('click', onRotate);
  }

  update(state) {
    const pct = Math.round(state.progress * 100);
    document.getElementById('hud-phase').textContent = `Fase ${state.phaseNumber}/30`;
    document.getElementById('hud-segment').textContent = state.segment;
    document.getElementById('hud-progress-bar').style.width = `${pct}%`;
    document.getElementById('hud-progress-text').textContent = `${pct}%`;
    document.getElementById('hud-dignity-bar').style.width = `${Math.round(state.dignity)}%`;
    document.getElementById('hud-dignity-text').textContent = String(Math.round(state.dignity));
    document.getElementById('hud-score').textContent = String(Math.floor(state.score));
    document.getElementById('hud-record').textContent = String(state.record);
  }

  showBanner(sub, title) {
    const el = document.getElementById('phase-banner');
    document.getElementById('phase-banner-sub').textContent = sub;
    document.getElementById('phase-banner-title').textContent = title;
    el.classList.remove('hidden');
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  showDialogue(speaker, text) {
    const el = document.getElementById('dialogue-box');
    document.getElementById('dialogue-speaker').textContent = speaker;
    document.getElementById('dialogue-text').textContent = text;
    el.classList.remove('hidden');
  }

  hideDialogue() {
    document.getElementById('dialogue-box')?.classList.add('hidden');
  }
}
