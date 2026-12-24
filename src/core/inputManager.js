export class InputManager {
  constructor(canvas, onJump, onSlide, onSlideRelease = null) {
    this.canvas = canvas;
    this.onJump = onJump;
    this.onSlide = onSlide;
    this.onSlideRelease = onSlideRelease;
    this._slidingHold = false;
    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        this.onJump?.();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        this._slidingHold = true;
        this.onSlide?.();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        this._slidingHold = false;
        this.onSlideRelease?.();
      }
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      this.onJump?.();
    });

    const btnJump = document.getElementById('btn-jump');
    const btnSlide = document.getElementById('btn-slide');

    if (btnJump) {
      btnJump.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.onJump?.();
      });
    }

    if (btnSlide) {
      const startSlide = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this._slidingHold = true;
        this.onSlide?.();
      };
      const endSlide = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this._slidingHold = false;
        this.onSlideRelease?.();
      };

      btnSlide.addEventListener('pointerdown', startSlide);
      btnSlide.addEventListener('pointerup', endSlide);
      btnSlide.addEventListener('pointercancel', endSlide);
      btnSlide.addEventListener('pointerleave', (e) => {
        if (this._slidingHold) endSlide(e);
      });
    }
  }
}
