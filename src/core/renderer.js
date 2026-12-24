import { getGroundY } from './physics.js';
import { PHASE_01_BG_FILE } from '../data/phases.js';

const SHEET_KEYS = [
  './src/assets/scenery/phase-01/phase-01-sheet.png',
  './src/assets/scenery/phase-01/8316003203353179790_2.png',
];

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
    const w = Math.max(320, Math.round(rect.width || window.innerWidth || 1280));
    const h = Math.max(240, Math.round(rect.height || window.innerHeight || 720));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  _resolveSheet(images) {
    for (const k of SHEET_KEYS) {
      const entry = images?.[k];
      if (entry?.ok && entry.img && entry.img.naturalWidth > 0) {
        return entry.img;
      }
    }
    return null;
  }

  render(state, phase, sceneManager, player, pursuer, obstacles, collectibles, images, cameraOffset) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const groundY = getGroundY(h);

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.translate(cameraOffset.x || 0, cameraOffset.y || 0);

    // 1. Fundo base + background panorâmico da Fase 1 (céu + pista)
    const [c1, c2] = phase.palette || ['#2a1038', '#e11d48', '#f59e0b'];
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, c1);
    sky.addColorStop(1, c2);
    ctx.fillStyle = sky;
    ctx.fillRect(-20, -20, w + 40, h + 40);

    let hasBg = false;
    const bgEntry = images?.[PHASE_01_BG_FILE];
    if (phase.isPhaseOne && bgEntry?.ok && bgEntry.img && bgEntry.img.naturalWidth > 0) {
      hasBg = true;
      this._drawPanorama(ctx, bgEntry.img, w, h, sceneManager.scrollX * 0.16, 1);
    }

    // 2. Faixas panorâmicas da Fase 1: Condomínio -> Corredor comercial (3x) -> Coffee and Kisses
    let hasLoadedScene = hasBg;
    const tProg = sceneManager.transitionProgress ?? 1;
    const isTransitioning = tProg < 1 && sceneManager.prevSceneIndex !== sceneManager.sceneIndex;

    if (phase.isPhaseOne && phase.scenes?.length) {
      const idx = sceneManager.sceneIndex;
      const prevIdx = sceneManager.prevSceneIndex;
      const scene = phase.scenes[idx] || phase.scenes[0];
      const prevScene = phase.scenes[prevIdx] || scene;

      const prevEntry = images?.[prevScene.file];
      const curEntry = images?.[scene.file];

      const stripH = Math.max(115, Math.min(220, groundY * 0.36));
      const stripBottomY = groundY + 14;

      if (isTransitioning && prevEntry?.ok && prevEntry.img && prevEntry.img.naturalWidth > 0) {
        hasLoadedScene = true;
        const outOffset = -tProg * 90;
        this._drawStripBand(ctx, prevEntry.img, w, stripBottomY, stripH, sceneManager.scrollX * 0.34 + outOffset, 1 - tProg);
      }

      if (curEntry?.ok && curEntry.img && curEntry.img.naturalWidth > 0) {
        hasLoadedScene = true;
        const inOffset = isTransitioning ? (1 - tProg) * 90 : 0;
        const alpha = isTransitioning ? Math.min(1, 0.25 + tProg * 0.75) : 1;
        this._drawStripBand(ctx, curEntry.img, w, stripBottomY, stripH, sceneManager.scrollX * 0.34 + inOffset, alpha);
      }

      const sheetImg = this._resolveSheet(images);
      if (!curEntry?.ok && sheetImg) {
        hasLoadedScene = true;
        if (isTransitioning) {
          this._drawSheetCell(ctx, sheetImg, prevIdx, w, h, sceneManager.scrollX * 0.28, 1 - tProg, -tProg * 90);
        }
        const inOffset = isTransitioning ? (1 - tProg) * 90 : 0;
        const alpha = isTransitioning ? Math.min(1, 0.25 + tProg * 0.75) : 1;
        this._drawSheetCell(ctx, sheetImg, idx, w, h, sceneManager.scrollX * 0.28, alpha, inOffset);
      }

      if (isTransitioning) {
        const dip = Math.sin(tProg * Math.PI);
        ctx.save();
        ctx.fillStyle = `rgba(18, 12, 24, ${(dip * 0.22).toFixed(3)})`;
        ctx.fillRect(-20, -20, w + 40, h + 40);
        ctx.restore();
      }
    }

    if (!hasLoadedScene) {
      this._drawBuildings(ctx, w, groundY, sceneManager.scrollX * 0.25, 110, 'rgba(15, 23, 42, 0.45)');
      this._drawBuildings(ctx, w, groundY, sceneManager.scrollX * 0.45, 70, 'rgba(30, 41, 59, 0.6)');
    }

    // 3. Coletáveis
    for (const item of collectibles || []) {
      if (item.collected) continue;
      ctx.save();
      ctx.fillStyle = item.color || '#f59e0b';
      ctx.beginPath();
      ctx.arc(item.x + item.w / 2, item.y + item.h / 2, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // 4. Obstáculos
    for (const obs of obstacles || []) {
      const edgeFade = obs.x > w - 70 ? Math.max(0.15, (w - obs.x) / 70) : 1;
      ctx.save();
      ctx.globalAlpha = edgeFade;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.beginPath();
      ctx.ellipse(obs.x + obs.w / 2, groundY + 2, obs.w * 0.52, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = obs.color || '#e11d48';
      ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#ffffff';
      ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
      ctx.restore();
    }

    // 5. Perseguidora e jogador
    this._drawPursuer(ctx, pursuer, images, groundY);
    this._drawPlayer(ctx, player, groundY);

    ctx.restore();
  }

  _drawStripBand(ctx, img, w, bottomY, targetH, scrollX, alpha) {
    const scale = targetH / img.naturalHeight;
    const drawW = Math.max(1, img.naturalWidth * scale);
    const drawH = targetH;
    const offset = -((scrollX % drawW) + drawW) % drawW;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    for (let x = offset - drawW; x < w + drawW; x += drawW) {
      ctx.drawImage(img, x, bottomY - drawH, drawW, drawH);
    }
    ctx.restore();
  }

  _drawSheetCell(ctx, sheetImg, cellIdx, w, viewH, scrollX, alpha, offsetShift = 0) {
    const cols = 3;
    const rows = 3;
    const idx = ((cellIdx % 9) + 9) % 9;
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const pad = 4;
    const cw = sheetImg.naturalWidth / cols;
    const ch = sheetImg.naturalHeight / rows;
    const sx = col * cw + pad;
    const sy = row * ch + pad;
    const sw = cw - pad * 2;
    const sh = ch - pad * 2;

    const scale = Math.max(w / sw, viewH / sh);
    const drawW = sw * scale;
    const drawH = sh * scale;
    const offset = -(((scrollX + offsetShift) % drawW) + drawW) % drawW;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    for (let x = offset - drawW; x < w + drawW; x += drawW) {
      ctx.drawImage(sheetImg, sx, sy, sw, sh, x, viewH - drawH, drawW, drawH);
    }
    ctx.restore();
  }

  _drawPanorama(ctx, img, w, viewH, scrollX, alpha) {
    const scale = Math.max(w / img.naturalWidth, viewH / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const offset = -((scrollX % drawW) + drawW) % drawW;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    for (let x = offset - drawW; x < w + drawW; x += drawW) {
      ctx.drawImage(img, x, viewH - drawH, drawW, drawH);
    }
    ctx.restore();
  }

  _drawBuildings(ctx, w, groundY, scroll, heightBase, color) {
    ctx.fillStyle = color;
    const span = 120;
    const start = -((scroll % span) + span) % span;
    for (let x = start, i = 0; x < w + span; x += span, i++) {
      const bh = heightBase + ((i * 37) % 55);
      ctx.fillRect(x, groundY - bh, span - 14, bh);
    }
  }

  _drawPursuer(ctx, pursuer, images, groundY) {
    const bob = Math.sin((pursuer.animTime || 0) * 0.65) * 4;
    const legSwing = Math.sin((pursuer.animTime || 0) * 1.6) * 14;
    const armSwing = Math.cos((pursuer.animTime || 0) * 1.6) * 10;
    const baseX = pursuer.x;
    const baseY = pursuer.y + bob;

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(baseX + 26, groundY + 2, 32, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pernas
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(baseX + 18, baseY - 34);
    ctx.lineTo(baseX + 18 + legSwing, groundY - 2);
    ctx.moveTo(baseX + 34, baseY - 34);
    ctx.lineTo(baseX + 34 - legSwing, groundY - 2);
    ctx.stroke();

    // Vestido / corpo da perseguidora (irmã da menina)
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    ctx.moveTo(baseX + 12, baseY - 76);
    ctx.lineTo(baseX + 40, baseY - 76);
    ctx.lineTo(baseX + 48, baseY - 30);
    ctx.lineTo(baseX + 4, baseY - 30);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#fff1f2';
    ctx.stroke();

    // Braço estendido na direção da fuga
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(baseX + 38, baseY - 68);
    ctx.lineTo(baseX + 56 + armSwing, baseY - 52);
    ctx.stroke();

    // Cabeça e cabelo
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(baseX + 26, baseY - 90, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4c0519';
    ctx.beginPath();
    ctx.arc(baseX + 24, baseY - 93, 15, Math.PI * 0.85, Math.PI * 2.15);
    ctx.fill();
    ctx.fillRect(baseX + 8, baseY - 93, 12, 26);

    ctx.restore();
  }

  _drawPlayer(ctx, player, groundY) {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(player.x + player.baseW / 2, groundY + 2, 26, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (player.invulnTimer > 0 && Math.floor(player.invulnTimer * 16) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }
    const h = player.sliding ? player.slideH : player.baseH;
    const stride = Math.sin((player.runAnimTime || 0) * 12) * 8;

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
