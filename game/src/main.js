// Main game entry point

import { GameState } from './game.js';
import { GameRenderer } from './renderer.js';
import { audio } from './audio.js';
import { UIManager } from './ui.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const game = new GameState();
  const renderer = new GameRenderer(canvas);
  const ui = new UIManager(game, renderer, audio);

  // If screenshot query param present, hide start overlay immediately
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot) {
    document.getElementById('overlay-start').classList.add('hidden');
    if (shot === 'win') {
      const completeOverlay = document.getElementById('overlay-complete');
      if (completeOverlay) {
        completeOverlay.classList.remove('hidden');
        document.getElementById('stat-time').textContent = '01:15';
        document.getElementById('stat-mistakes').textContent = '0';
        document.getElementById('stat-score').textContent = '1250';
      }
    }
  }

  let lastTime = performance.now();

  function mainLoop(now) {
    const dt = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;

    game.update(dt);
    renderer.render(game, dt);

    requestAnimationFrame(mainLoop);
  }

  requestAnimationFrame(mainLoop);
});
