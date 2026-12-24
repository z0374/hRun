import { GameState, SCREENS } from './gameState.js';
import { LevelManager } from './levelManager.js';
import { SceneManager } from './sceneManager.js';
import { Renderer } from './renderer.js';
import { GameLoop } from './gameLoop.js';
import { Player } from './player.js';
import { Pursuer } from './pursuer.js';
import { Camera } from './camera.js';
import { InputManager } from './inputManager.js';
import { AudioManager } from './audioManager.js';
import { createObstacle } from './obstacle.js';
import { createCollectible } from './collectible.js';
import { checkObstacleCollisions, checkCollectibleCollisions } from './collision.js';
import { getGroundY } from './physics.js';
import { PHASE_01_DIALOGUES } from '../data/dialogues.js';
import { pickRandom } from '../utils/random.js';
import { loadStorage, saveStorage } from '../utils/storage.js';
import { applyOrientation, tryLandscapeLockAndFullscreen } from '../utils/responsive.js';
import { HudUI } from '../ui/hud.js';
import { MenuUI } from '../ui/menu.js';
import { SettingsUI } from '../ui/settings.js';
import { GameOverUI } from '../ui/gameOver.js';
import { VictoryUI } from '../ui/victory.js';

export class Game {
  constructor() {
    this.storage = loadStorage();
    this.state = new GameState(this.storage);
    this.levelManager = new LevelManager();
    this.sceneManager = new SceneManager();
    this.player = new Player();
    this.pursuer = new Pursuer();
    this.camera = new Camera();
    this.audio = new AudioManager();
    this.audio.setEnabled(this.storage.settings.audioEnabled);

    this.shellEl = document.getElementById('stage-shell');
    this.canvas = document.getElementById('game-canvas');
    this.renderer = new Renderer(this.canvas);

    this.obstacles = [];
    this.collectibles = [];
    this.obsTimer = 1.2;
    this.colTimer = 0.9;
    this.forceRotate = false;
    this.autoRotate = true;
    this.dialogueTimer = 0;

    this.hud = new HudUI({
      onOpenSettings: () => this.openSettings(),
      onRotate: () => this.toggleRotate(),
    });

    this.menu = new MenuUI({
      onStart: () => this.startPhase(this.state.phaseNumber),
      onSelectPhase: (num) => this.startPhase(num),
      onOpenSettings: () => this.openSettings(),
      onRotate: () => this.toggleRotate(),
    });

    this.settings = new SettingsUI({
      onApply: (cfg) => this.applySettings(cfg),
      onRestart: () => this.startPhase(this.state.phaseNumber),
      onClose: () => this.closeSettings(),
      onResetRecord: () => this.resetRecord(),
    });

    this.gameOver = new GameOverUI({
      onRetry: () => this.startPhase(this.state.phaseNumber),
      onMenu: () => this.showMenu(),
    });

    this.victory = new VictoryUI({
      onMenu: () => this.showMenu(),
    });

    this.input = new InputManager(
      this.canvas,
      () => this.handleJump(),
      () => this.handleSlide()
    );

    this._bindGlobalUI();
    this.loop = new GameLoop((dt) => this.update(dt), () => this.render());
    this.syncUI();
  }

  _bindGlobalUI() {
    document.getElementById('btn-jump')?.addEventListener('click', () => this.handleJump());
    document.getElementById('btn-slide')?.addEventListener('click', () => this.handleSlide());
    document.getElementById('btn-skip-dialogue')?.addEventListener('click', () => {
      this.dialogueTimer = 0;
      this.hud.hideDialogue();
    });
    document.getElementById('btn-next-phase')?.addEventListener('click', () => {
      if (this.state.phaseNumber < 30) {
        this.startPhase(this.state.phaseNumber + 1);
      } else {
        this.showVictory();
      }
    });
    document.getElementById('btn-pc-menu')?.addEventListener('click', () => this.showMenu());

    const handleResize = () => {
      applyOrientation(this.shellEl, this.forceRotate || this.autoRotate);
      requestAnimationFrame(() => {
        this.renderer.resize();
        this.render();
      });
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', () => setTimeout(handleResize, 120));

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state.screen === SCREENS.PLAYING) {
        this.state.screen = SCREENS.PAUSED;
        this.audio.stopBgm();
      } else if (!document.hidden && this.state.screen === SCREENS.PAUSED && !this.settings.isOpen()) {
        this.state.screen = SCREENS.PLAYING;
        this.audio.startBgm();
      }
    });
  }

  toggleRotate() {
    this.forceRotate = !this.forceRotate;
    applyOrientation(this.shellEl, this.forceRotate || this.autoRotate);
    requestAnimationFrame(() => {
      this.renderer.resize();
      this.render();
    });
  }

  async startPhase(phaseNumber) {
    this.audio.unlock();
    this.audio.startBgm();

    const clamped = Math.max(1, Math.min(30, phaseNumber));
    const phase = this.levelManager.getPhase(clamped);
    await this.levelManager.preloadPhaseAssets(phase);

    this.state.phaseNumber = clamped;
    this.state.screen = SCREENS.PLAYING;
    this.state.phaseScore = 0;
    this.state.dignity = 100;
    this.state.elapsed = 0;
    this.state.progress = 0;
    this.state.segment = 'INÍCIO';

    this.obstacles = [];
    this.collectibles = [];
    this.obsTimer = 1.0;
    this.colTimer = 0.8;
    this.sceneManager.reset();

    const groundY = getGroundY(this.renderer.height);
    this.player.reset(groundY);
    this.pursuer.reset(groundY);

    this.hud.showBanner(phase.location, phase.name);
    const introLine = pickRandom(PHASE_01_DIALOGUES.intro);
    this.showDialogue(introLine.speaker, introLine.text, 3.2);
    this.audio.playAlert();

    tryLandscapeLockAndFullscreen(this.shellEl);
    this.syncUI();
    this.loop.start();
  }

  showDialogue(speaker, text, duration = 2.6) {
    this.dialogueTimer = duration;
    this.hud.showDialogue(speaker, text);
    this.audio.playDialogue();
  }

  handleJump() {
    if (this.state.screen !== SCREENS.PLAYING) return;
    this.audio.unlock();
    this.player.jump(this.audio);
  }

  handleSlide() {
    if (this.state.screen !== SCREENS.PLAYING) return;
    this.audio.unlock();
    this.player.slide(this.audio);
  }

  openSettings() {
    if (this.state.screen === SCREENS.PLAYING) {
      this.state.screen = SCREENS.PAUSED;
      this.audio.stopBgm();
    }
    this.settings.open(this.storage.settings);
  }

  closeSettings() {
    this.settings.close();
    if (this.state.screen === SCREENS.PAUSED) {
      this.state.screen = SCREENS.PLAYING;
      this.audio.startBgm();
    }
  }

  applySettings(cfg) {
    this.storage.settings = cfg;
    this.state.duration = cfg.durationSec;
    this.state.speedMultiplier = cfg.speedMultiplier;
    this.audio.setEnabled(cfg.audioEnabled);
    saveStorage(this.storage);
    this.settings.close();
    if (this.state.screen === SCREENS.PAUSED) {
      this.state.screen = SCREENS.PLAYING;
      this.audio.startBgm();
    }
    this.syncUI();
  }

  resetRecord() {
    this.storage.record = 0;
    this.state.record = 0;
    saveStorage(this.storage);
    this.syncUI();
  }

  showMenu() {
    this.state.screen = SCREENS.MENU;
    this.audio.stopBgm();
    this.syncUI();
  }

  showVictory() {
    this.state.screen = SCREENS.VICTORY;
    this.audio.stopBgm();
    this.audio.playVictory();
    this.victory.show(this.state.score, this.state.record);
    this.syncUI();
  }

  update(dt) {
    if (this.state.screen !== SCREENS.PLAYING) return;

    const phase = this.levelManager.getPhase(this.state.phaseNumber);
    const groundY = getGroundY(this.renderer.height);

    this.state.elapsed += dt;
    this.state.progress = Math.min(1, this.state.elapsed / this.state.duration);
    this.state.segment = this.state.getSegment();

    const segMult = this.state.segment === 'INÍCIO' ? 0.85 : this.state.segment === 'FIM' ? 1.28 : 1.0;
    const slowMult = this.player.slowTimer > 0 ? 0.72 : 1.0;
    const speed = phase.baseSpeed * this.state.speedMultiplier * segMult * slowMult;

    this.sceneManager.update(dt, speed, phase, this.state.progress);
    this.player.update(dt, groundY);
    this.pursuer.update(dt, groundY, this.state.segment);
    this.camera.update(dt);

    // Pontuação contínua
    this.state.score += dt * 18 * segMult;
    this.state.phaseScore += dt * 18 * segMult;

    // Diálogo temporizado
    if (this.dialogueTimer > 0) {
      this.dialogueTimer -= dt;
      if (this.dialogueTimer <= 0) this.hud.hideDialogue();
    }

    // Spawn de obstáculos
    this.obsTimer -= dt;
    if (this.obsTimer <= 0) {
      this.obstacles.push(createObstacle(this.state.segment, this.renderer.width, groundY));
      const baseInterval = this.state.segment === 'FIM' ? 1.05 : this.state.segment === 'MEIO' ? 1.35 : 1.75;
      this.obsTimer = baseInterval * (0.8 + Math.random() * 0.5);
    }

    // Spawn de itens
    this.colTimer -= dt;
    if (this.colTimer <= 0) {
      this.collectibles.push(createCollectible(this.renderer.width, groundY));
      this.colTimer = 1.4 + Math.random() * 1.1;
    }

    // Mover obstáculos
    for (const obs of this.obstacles) obs.x -= speed * dt;
    this.obstacles = this.obstacles.filter((o) => o.x + o.w > -80);

    // Mover itens
    for (const item of this.collectibles) {
      item.x -= speed * dt;
      item.phase += dt * 4.5;
      item.y = item.baseY + Math.sin(item.phase) * 9;
    }
    this.collectibles = this.collectibles.filter((c) => c.x + c.w > -80 && !c.collected);

    // Colisões
    checkObstacleCollisions(this.player, this.obstacles, {
      onObstacleHit: (obs) => {
        this.state.dignity = Math.max(0, this.state.dignity - obs.damage);
        this.player.applyHit(1.1, 1.1);
        this.pursuer.pushCloser(0.28);
        this.camera.triggerShake(10, 0.25);
        this.audio.playCollision();
        const line = pickRandom(PHASE_01_DIALOGUES.collision);
        this.showDialogue(line.speaker, line.text, 2.0);
      },
    });

    checkCollectibleCollisions(this.player, this.collectibles, {
      onCollect: (item) => {
        this.state.score += item.points;
        this.state.phaseScore += item.points;
        this.state.dignity = Math.min(100, this.state.dignity + item.dignity);
        this.pursuer.pullBack(0.12);
        this.audio.playCollect();
      },
    });

    // Recorde
    if (Math.floor(this.state.score) > this.storage.record) {
      this.storage.record = Math.floor(this.state.score);
      this.state.record = this.storage.record;
      saveStorage(this.storage);
    }

    // Game Over
    if (this.state.dignity <= 0) {
      this.state.screen = SCREENS.GAME_OVER;
      this.audio.stopBgm();
      this.audio.playGameOver();
      this.gameOver.show(Math.floor(this.state.score), this.state.record, Math.round(this.state.progress * 100));
      this.syncUI();
      return;
    }

    // Conclusão de fase
    if (this.state.progress >= 1) {
      this.completePhase(phase);
    }

    this.hud.update(this.state);
    const rect = this.shellEl?.getBoundingClientRect();
    const vw = rect?.width || this.renderer.width;
    const vh = rect?.height || this.renderer.height;
    const camOffset = this.camera?.offset || this.camera?.getOffset?.() || { x: 0, y: 0 };
    const pursuerTopY = (this.pursuer?.y ?? 0) - 148 + (camOffset.y ?? 0);
    const pursuerCenterX = (this.pursuer?.x ?? 0) + 34 + (camOffset.x ?? 0);
    this.hud.positionDialogueAbovePursuer(pursuerCenterX, pursuerTopY, vw, vh);
  }

  completePhase(phase) {
    this.state.screen = SCREENS.PHASE_CLEAR;
    this.audio.stopBgm();
    this.audio.playVictory();
    this.state.score += phase.bonus;

    if (Math.floor(this.state.score) > this.storage.record) {
      this.storage.record = Math.floor(this.state.score);
      this.state.record = this.storage.record;
    }
    if (this.state.phaseNumber < 30) {
      this.storage.unlockedPhase = Math.max(this.storage.unlockedPhase, this.state.phaseNumber + 1);
      this.state.unlockedPhase = this.storage.unlockedPhase;
    }
    saveStorage(this.storage);

    document.getElementById('pc-bonus').textContent = `+${phase.bonus}`;
    document.getElementById('pc-score').textContent = String(Math.floor(this.state.score));
    document.getElementById('pc-dignity').textContent = String(Math.round(this.state.dignity));
    document.getElementById('phaseclear-hook').textContent = phase.hook;
    document.getElementById('phaseclear-screen').classList.remove('hidden');
  }

  render() {
    const phase = this.levelManager.getPhase(this.state.phaseNumber);
    this.renderer.render(
      this.state,
      phase,
      this.sceneManager,
      this.player,
      this.pursuer,
      this.obstacles,
      this.collectibles,
      this.levelManager.images,
      this.camera.getOffset()
    );
  }

  syncUI() {
    applyOrientation(this.shellEl, this.forceRotate || this.autoRotate);
    this.renderer.resize();

    const isPlaying = this.state.screen === SCREENS.PLAYING || this.state.screen === SCREENS.PAUSED;
    document.getElementById('hud').classList.toggle('hidden', !isPlaying);
    document.getElementById('mobile-controls').classList.toggle('hidden', !isPlaying);
    document.getElementById('phaseclear-screen').classList.toggle('hidden', this.state.screen !== SCREENS.PHASE_CLEAR);

    if (this.state.screen === SCREENS.MENU) {
      this.menu.show(this.storage);
    } else {
      this.menu.hide();
    }

    if (this.state.screen !== SCREENS.GAME_OVER) this.gameOver.hide();
    if (this.state.screen !== SCREENS.VICTORY) this.victory.hide();
    this.hud.update(this.state);
    const rect = this.shellEl?.getBoundingClientRect();
    const vw = rect?.width || this.renderer.width;
    const vh = rect?.height || this.renderer.height;
    const camOffset = this.camera?.offset || this.camera?.getOffset?.() || { x: 0, y: 0 };
    const pursuerTopY = (this.pursuer?.y ?? 0) - 148 + (camOffset.y ?? 0);
    const pursuerCenterX = (this.pursuer?.x ?? 0) + 34 + (camOffset.x ?? 0);
    this.hud.positionDialogueAbovePursuer(pursuerCenterX, pursuerTopY, vw, vh);
  }
}
