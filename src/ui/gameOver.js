export class GameOverUI {
  constructor({ onRetry, onMenu }) {
    this.el = document.getElementById('gameover-screen');
    document.getElementById('btn-go-retry')?.addEventListener('click', onRetry);
    document.getElementById('btn-go-menu')?.addEventListener('click', onMenu);
  }

  show(score, record, progressPct) {
    document.getElementById('go-score').textContent = String(score);
    document.getElementById('go-record').textContent = String(record);
    document.getElementById('go-progress').textContent = `${progressPct}%`;
    this.el.classList.remove('hidden');
  }

  hide() {
    this.el.classList.add('hidden');
  }
}
