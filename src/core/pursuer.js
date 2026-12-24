import { PHASE_01_PURSUER } from '../data/characters.js';
import { clamp, lerp } from '../utils/math.js';

export class Pursuer {
  constructor() {
    this.x = 76;
    this.y = 0;
    this.distanceFactor = 0.35; // 0 = encostando, 1 = longe
    this.animTime = 0;
    this.frameIndex = 0;
    this.sheetImg = null;
    this.frameImgs = [];
  }

  setAssets(sheetImg, frameImgs) {
    this.sheetImg = sheetImg;
    this.frameImgs = frameImgs || [];
  }

  reset(groundY) {
    this.distanceFactor = 0.45;
    this.y = groundY;
    this.animTime = 0;
  }

  pushCloser(amount = 0.24) {
    this.distanceFactor = clamp(this.distanceFactor - amount, 0, 1);
  }

  pullBack(amount = 0.08) {
    this.distanceFactor = clamp(this.distanceFactor + amount, 0, 1);
  }

  update(dt, groundY, segment) {
    this.animTime += dt * 9.5;
    const seq = PHASE_01_PURSUER.pingPongOrder;
    this.frameIndex = seq[Math.floor(this.animTime) % seq.length];

    const targetDist = segment === 'FIM' ? Math.min(this.distanceFactor, 0.28) : this.distanceFactor;
    this.distanceFactor = clamp(lerp(this.distanceFactor, targetDist + dt * 0.015, dt * 1.4), 0, 1);

    const minX = 36;
    const maxX = 155;
    this.x = lerp(minX, maxX, this.distanceFactor);
    this.y = groundY;
  }
}
