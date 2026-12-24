export class VictoryUI {
  constructor({ onMenu }) {
    this.el = document.getElementById('victory-screen');
    document.getElementById('btn-vic-menu')?.addEventListener('click', onMenu);
  }

  show(score, record) {
    document.getElementById('vic-score').textContent = String(score);
    document.getElementById('vic-record').textContent = String(record);
    this.el.classList.remove('hidden');
  }

  hide() {
    this.el.classList.add('hidden');
  }
}
