export class InputManager {
  constructor(canvas, onJump, onSlide) {
    this.canvas = canvas;
    this.onJump = onJump;
    this.onSlide = onSlide;
    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        this.onJump();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        this.onSlide();
      }
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      this.onJump();
    });
  }
}
