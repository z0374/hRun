import { PHYSICS } from './physics.js';

export class Player {
  constructor() {
    this.x = 220;
    this.y = 0;
    this.vy = 0;
    this.baseW = 46;
    this.baseH = 82;
    this.slideH = 44;
    this.grounded = true;
    this.jumpsUsed = 0;
    this.sliding = false;
    this.slideTimer = 0;
    this.invulnTimer = 0;
    this.slowTimer = 0;
    this.runAnimTime = 0;
  }

  reset(groundY) {
    this.y = groundY - this.baseH;
    this.vy = 0;
    this.grounded = true;
    this.jumpsUsed = 0;
    this.sliding = false;
    this.slideTimer = 0;
    this.invulnTimer = 0;
    this.slowTimer = 0;
  }

  jump(audio) {
    if (this.jumpsUsed === 0) {
      this.vy = PHYSICS.jumpVelocity;
      this.grounded = false;
      this.sliding = false;
      this.jumpsUsed = 1;
      audio?.playJump(false);
      return true;
    }
    if (this.jumpsUsed === 1) {
      this.vy = PHYSICS.doubleJumpVelocity;
      this.grounded = false;
      this.sliding = false;
      this.jumpsUsed = 2;
      audio?.playJump(true);
      return true;
    }
    return false;
  }

  slide(audio) {
    if (!this.grounded) {
      this.vy = Math.max(this.vy, 520);
    }
    this.sliding = true;
    this.slideTimer = PHYSICS.slideDuration;
    audio?.playSlide();
  }

  applyHit(damageSecInvuln = 1.1, slowSec = 1.2) {
    this.invulnTimer = Math.max(this.invulnTimer, damageSecInvuln);
    this.slowTimer = Math.max(this.slowTimer, slowSec);
  }

  update(dt, groundY) {
    this.runAnimTime += dt * (this.slowTimer > 0 ? 0.75 : 1.0);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.slowTimer > 0) this.slowTimer = Math.max(0, this.slowTimer - dt);

    if (this.sliding) {
      this.slideTimer -= dt;
      if (this.slideTimer <= 0) {
        this.sliding = false;
      }
    }

    const h = this.sliding ? this.slideH : this.baseH;
    if (!this.grounded) {
      this.vy += PHYSICS.gravity * dt;
      this.y += this.vy * dt;
      if (this.y + h >= groundY) {
        this.y = groundY - h;
        this.vy = 0;
        this.grounded = true;
        this.jumpsUsed = 0;
      }
    } else {
      this.y = groundY - h;
    }
  }

  getHitbox() {
    const h = this.sliding ? this.slideH : this.baseH;
    return { x: this.x + 6, y: this.y + 4, w: this.baseW - 12, h: h - 6 };
  }
}
