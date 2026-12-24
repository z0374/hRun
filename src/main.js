import { Game } from './core/game.js';

window.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  window.__GAME__ = game;
});
