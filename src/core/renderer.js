import { getGroundY } from './physics.js';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 1280;
    this.height = 720;
    this.dpr = 1;
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || window.innerWidth);
    const h = Math.max(240, rect.height || window.innerHeight);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  render(state, phase, sceneManager, player, pursuer, obstacles, collectibles, images, cameraOffset) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const groundY = getGroundY(h);

    ctx.save();
    ctx.translate(cameraOffset.x, cameraOffset.y);

    // 1. Céu base
    const [c1, c2, c3] = phase.palette || ['#2a1038', '#e11d48', '#f59e0b'];
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, c1);
    sky.addColorStop(1, c2);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, groundY);

    // 2. Cenários oficiais da Fase 1 (scroll contínuo + crossfade na transição)
    let hasLoadedScene = false;
    if (phase.isPhaseOne && phase.scenes?.length) {
      const idx = sceneManager.sceneIndex;
      const scene = phase.scenes[idx] || phase.scenes[0];
      const entry = images[scene.file];
      if (entry?.ok && entry.img) {
        hasLoadedScene = true;
        this._drawPanorama(ctx, entry.img, w, groundY, sceneManager.scrollX * 0.28, 0.96);
      }

      if (sceneManager.transitionAlpha > 0 && idx > 0) {
        const prevEntry = images[phase.scenes[idx - 1].file];
        if (prevEntry?.ok && prevEntry.img) {
          this._drawPanorama(
            ctx,
            prevEntry.img,
            w,
            groundY,
            sceneManager.scrollX * 0.28,
            sceneManager.transitionAlpha * 0.75
          );
        }
      }
    }

    // 3. Nuvens leves + camadas procedurais apenas se o cenário não carregou
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    for (let i = 0; i < 4; i++) {
      const nx = (((i * 340 - sceneManager.scrollX * 0.12) % (w + 260)) + (w + 260)) % (w + 260) - 130;
      ctx.beginPath();
      ctx.ellipse(nx, 66 + (i % 2) * 20, 62, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!hasLoadedScene) {
      this._drawBuildings(ctx, w, groundY, sceneManager.scrollX * 0.25, 95, 'rgba(15, 23, 42, 0.35)');
      this._drawBuildings(ctx, w, groundY, sceneManager.scrollX * 0.45, 62, 'rgba(30, 41, 59, 0.45)');
    }

    // 4. Chão e calçada com continuidade
    ctx.fillStyle = '#181424';
    ctx.fillRect(0, groundY, w, h - groundY);
    ctx.fillStyle = c3;
    ctx.fillRect(0, groundY, w, 5);

    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    const tileW = 80;
    const tileOff = -(sceneManager.scrollX % tileW);
    for (let x = tileOff; x < w + tileW; x += tileW) {
      ctx.fillRect(x, groundY + 18, 44, 6);
    }

    // Portão de chegada SAÍDA no trecho FIM
    if (state.progress > 0.90) {
      const gateX = w - Math.max(40, (1 - state.progress) * 1400);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(gateX, groundY - 140, 18, 140);
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(gateX - 38, groundY - 168, 94, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px system-ui';
      ctx.fillText('SAÍDA', gateX - 16, groundY - 148);
    }

    // Coletáveis
    for (const item of collectibles) {
      if (item.collected) continue;
      ctx.save();
      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.arc(item.x + item.w / 2, item.y + item.h / 2, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Obstáculos com contorno alto para leitura imediata
    for (const obs of obstacles) {
      ctx.save();
      ctx.fillStyle = obs.color;
      ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#ffffff';
      ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
      ctx.restore();
    }

    // Perseguidora
    this._drawPursuer(ctx, pursuer, images);

    // Protagonista
    this._drawPlayer(ctx, player);

    ctx.restore();
  }

  _drawPanorama(ctx, img, w, groundY, scrollX, alpha) {
    const scale = Math.max(w / img.width, groundY / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const offset = -((scrollX % drawW) + drawW) % drawW;

    ctx.save();
    ctx.globalAlpha = alpha;
    for (let x = offset - drawW; x < w + drawW; x += drawW) {
      ctx.drawImage(img, x, groundY - drawH, drawW, drawH);
    }
    ctx.restore();
  }

  _drawBuildings(ctx, w, groundY, scroll, heightBase, color) {
    ctx.fillStyle = color;
    const span = 120;
    const start = -(scroll % span);
    for (let x = start, i = 0; x < w + span; x += span, i++) {
      const bh = heightBase + ((i * 37) % 55);
      ctx.fillRect(x, groundY - bh, span - 14, bh);
    }
  }

  _drawPursuer(ctx, pursuer, images) {
    const frameKey = `./src/assets/characters/pursuer-frame-0${(pursuer.frameIndex % 3) + 1}.png`;
    const frameEntry = images[frameKey];
    const targetH = 126;

    if (frameEntry?.ok && frameEntry.img) {
      const img = frameEntry.img;
      const scale = targetH / img.height;
      const drawW = img.width * scale;
      const bob = Math.sin(pursuer.animTime * 2) * 3;
      ctx.drawImage(img, pursuer.x, pursuer.y - targetH + bob, drawW, targetH);
      return;
    }

    ctx.fillStyle = '#e11d48';
    ctx.fillRect(pursuer.x, pursuer.y - 110, 48, 110);
  }

  _drawPlayer(ctx, player) {
    if (player.invulnTimer > 0 && Math.floor(player.invulnTimer * 16) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }
    const h = player.sliding ? player.slideH : player.baseH;
    const stride = Math.sin(player.runAnimTime * 12) * 8;

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(player.x, player.y, player.baseW, h);

    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(player.x + player.baseW / 2, player.y - 10, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(player.x + 14, player.y + h);
    ctx.lineTo(player.x + 14 + stride, player.y + h + 10);
    ctx.moveTo(player.x + 32, player.y + h);
    ctx.lineTo(player.x + 32 - stride, player.y + h + 10);
    ctx.stroke();

    ctx.globalAlpha = 1;
  }
}
