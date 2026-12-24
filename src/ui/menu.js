export class MenuUI {
  constructor({ onStart, onSelectPhase, onOpenSettings, onRotate }) {
    this.el = document.getElementById('menu-screen');
    this.panel = document.getElementById('phase-select-panel');
    this.grid = document.getElementById('phase-grid');

    document.getElementById('btn-start')?.addEventListener('click', onStart);
    document.getElementById('btn-open-settings')?.addEventListener('click', onOpenSettings);
    document.getElementById('btn-rotate-menu')?.addEventListener('click', onRotate);
    document.getElementById('btn-phase-select')?.addEventListener('click', () => {
      this.panel.classList.toggle('hidden');
    });
    document.getElementById('btn-close-phases')?.addEventListener('click', () => {
      this.panel.classList.add('hidden');
    });
    this.onSelectPhase = onSelectPhase;
  }

  show(storage) {
    document.getElementById('menu-record').textContent = String(storage.record || 0);
    document.getElementById('menu-current-phase').textContent = `${storage.settings.startPhase || 1}/30`;
    this._renderGrid(storage.unlockedPhase || 1);
    this.el.classList.remove('hidden');
  }

  hide() {
    this.el.classList.add('hidden');
  }

  _renderGrid(unlocked) {
    this.grid.innerHTML = '';
    for (let i = 1; i <= 30; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `phase-btn ${i <= unlocked ? 'unlocked' : ''}`;
      btn.textContent = String(i);
      if (i <= unlocked) {
        btn.addEventListener('click', () => this.onSelectPhase(i));
      }
      this.grid.appendChild(btn);
    }
  }
}
