// DOM UI layer and event handlers

import { formatTime } from './utils.js';

export class UIManager {
  constructor(game, renderer, audio) {
    this.game = game;
    this.renderer = renderer;
    this.audio = audio;

    this.initDOM();
    this.initListeners();
    this.updateUI();
  }

  initDOM() {
    this.dom = {
      hud: {
        timer: document.getElementById('timer-val'),
        score: document.getElementById('score-val'),
        mistakes: document.getElementById('mistake-val'),
        counter: document.getElementById('counter-text'),
        btnHint: document.getElementById('btn-hint'),
        btnPause: document.getElementById('btn-pause'),
        btnMute: document.getElementById('btn-mute'),
        dots: [document.getElementById('dot-1'), document.getElementById('dot-2'), document.getElementById('dot-3')]
      },
      overlays: {
        start: document.getElementById('overlay-start'),
        pause: document.getElementById('overlay-pause'),
        complete: document.getElementById('overlay-complete'),
        gameover: document.getElementById('overlay-gameover'),
        summary: document.getElementById('overlay-summary')
      },
      buttons: {
        start: document.getElementById('btn-start-game'),
        resume: document.getElementById('btn-resume'),
        restartLvl: document.getElementById('btn-restart-lvl'),
        quitTitle: document.getElementById('btn-quit-title'),
        nextLevel: document.getElementById('btn-next-level'),
        retry: document.getElementById('btn-retry'),
        playAgain: document.getElementById('btn-play-again')
      },
      completeStats: {
        title: document.getElementById('complete-title'),
        stars: document.getElementById('complete-stars'),
        time: document.getElementById('stat-time'),
        mistakes: document.getElementById('stat-mistakes'),
        score: document.getElementById('stat-score')
      },
      summaryStats: {
        score: document.getElementById('summary-total-score'),
        time: document.getElementById('summary-total-time')
      }
    };
  }

  initListeners() {
    const { dom, game, renderer, audio } = this;
    const canvas = renderer.canvas;

    // Canvas click / tap
    canvas.addEventListener('click', (e) => {
      audio.init();
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;
      game.handleClick(x, y, null, renderer, audio);
      game.crosshair.active = false;
      this.updateUI();
    });

    // Buttons
    dom.buttons.start.addEventListener('click', () => {
      audio.init();
      audio.playClick();
      game.startLevel(1);
      dom.overlays.start.classList.add('hidden');
      this.updateUI();
    });

    dom.buttons.resume.addEventListener('click', () => {
      audio.playClick();
      game.status = 'PLAYING';
      dom.overlays.pause.classList.add('hidden');
    });

    dom.buttons.restartLvl.addEventListener('click', () => {
      audio.playClick();
      game.startLevel(game.currentLevel);
      dom.overlays.pause.classList.add('hidden');
      this.updateUI();
    });

    dom.buttons.quitTitle.addEventListener('click', () => {
      audio.playClick();
      game.status = 'TITLE';
      dom.overlays.pause.classList.add('hidden');
      dom.overlays.start.classList.remove('hidden');
      this.updateUI();
    });

    dom.hud.btnHint.addEventListener('click', () => {
      game.useHint(renderer, audio);
      this.updateUI();
    });

    dom.hud.btnPause.addEventListener('click', () => {
      if (game.status === 'PLAYING') {
        game.status = 'PAUSED';
        dom.overlays.pause.classList.remove('hidden');
      }
    });

    dom.hud.btnMute.addEventListener('click', () => {
      const muted = audio.toggleMute();
      dom.hud.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    dom.buttons.nextLevel.addEventListener('click', () => {
      audio.playClick();
      dom.overlays.complete.classList.add('hidden');
      if (game.currentLevel < 3) {
        game.startLevel(game.currentLevel + 1);
        this.updateUI();
      } else {
        game.status = 'FINAL_SUMMARY';
        dom.overlays.summary.classList.remove('hidden');
        dom.summaryStats.score.textContent = game.score;
        dom.summaryStats.time.textContent = formatTime(game.totalTime);
      }
    });

    dom.buttons.retry.addEventListener('click', () => {
      audio.playClick();
      dom.overlays.gameover.classList.add('hidden');
      game.startLevel(game.currentLevel);
      this.updateUI();
    });

    dom.buttons.playAgain.addEventListener('click', () => {
      audio.playClick();
      dom.overlays.summary.classList.add('hidden');
      game.score = 0;
      game.totalTime = 0;
      game.startLevel(1);
      this.updateUI();
    });

    // Level select buttons on title screen
    document.querySelectorAll('.btn-level').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lvl = parseInt(e.target.dataset.level, 10);
        if (lvl <= game.unlockedLevel) {
          audio.init();
          audio.playClick();
          game.startLevel(lvl);
          dom.overlays.start.classList.add('hidden');
          this.updateUI();
        }
      });
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      audio.init();
      if (game.status === 'PLAYING') {
        const step = 15;
        const panelW = 610;
        const panelH = 640;
        const leftX = 25;
        const rightX = 645;

        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          game.crosshair.active = true;
          game.crosshair.x = Math.max(20, game.crosshair.x - step);
          e.preventDefault();
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          game.crosshair.active = true;
          game.crosshair.x = Math.min(panelW - 20, game.crosshair.x + step);
          e.preventDefault();
        } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
          game.crosshair.active = true;
          game.crosshair.y = Math.max(20, game.crosshair.y - step);
          e.preventDefault();
        } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
          game.crosshair.active = true;
          game.crosshair.y = Math.min(panelH - 20, game.crosshair.y + step);
          e.preventDefault();
        } else if (e.key === 'Tab') {
          game.crosshair.active = true;
          game.crosshair.panel = game.crosshair.panel === 'left' ? 'right' : 'left';
          e.preventDefault();
        } else if (e.key === ' ' || e.key === 'Enter') {
          if (game.crosshair.active) {
            const panelX = game.crosshair.panel === 'left' ? leftX : rightX;
            game.handleClick(panelX + game.crosshair.x, 40 + game.crosshair.y, null, renderer, audio);
            this.updateUI();
          }
          e.preventDefault();
        } else if (e.key === 'h' || e.key === 'H') {
          game.useHint(renderer, audio);
          this.updateUI();
        } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
          game.status = 'PAUSED';
          dom.overlays.pause.classList.remove('hidden');
          e.preventDefault();
        } else if (e.key === 'r' || e.key === 'R') {
          game.startLevel(game.currentLevel);
          this.updateUI();
          e.preventDefault();
        } else if (e.key === 'm' || e.key === 'M') {
          const muted = audio.toggleMute();
          dom.hud.btnMute.textContent = muted ? '🔇' : '🔊';
          e.preventDefault();
        } else if (['1', '2', '3'].includes(e.key)) {
          const lvl = parseInt(e.key, 10);
          if (lvl <= game.unlockedLevel) {
            game.startLevel(lvl);
            this.updateUI();
          }
          e.preventDefault();
        }
      } else if (game.status === 'TITLE') {
        if (e.key === ' ' || e.key === 'Enter') {
          audio.playClick();
          game.startLevel(1);
          dom.overlays.start.classList.add('hidden');
          this.updateUI();
          e.preventDefault();
        }
      }
    });

    // Custom events from GameState
    window.addEventListener('levelComplete', (e) => {
      const g = e.detail;
      dom.overlays.complete.classList.remove('hidden');
      dom.completeStats.time.textContent = formatTime(g.timer);
      dom.completeStats.mistakes.textContent = g.mistakes;
      dom.completeStats.score.textContent = g.score;
      if (g.currentLevel === 3) {
        dom.buttons.nextLevel.textContent = 'Lihat Rekapitulasi';
      } else {
        dom.buttons.nextLevel.textContent = 'Level Berikutnya';
      }
    });

    window.addEventListener('gameOver', (e) => {
      dom.overlays.gameover.classList.remove('hidden');
    });
  }

  updateUI() {
    const { game, dom } = this;
    dom.hud.timer.textContent = formatTime(game.timer);
    dom.hud.score.textContent = game.score;
    dom.hud.mistakes.textContent = '❌'.repeat(game.mistakes) + '❤️'.repeat(Math.max(0, game.maxMistakes - game.mistakes));
    dom.hud.btnHint.textContent = `Petunjuk (${game.hintsLeft})`;

    const foundCount = game.foundDiffs.length;
    const totalCount = game.levelData.differences.length;
    const remaining = totalCount - foundCount;
    dom.hud.counter.textContent = `${foundCount} of ${totalCount} found — ${remaining} to go`;

    // Level dots
    dom.hud.dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx + 1 === game.currentLevel);
    });

    // Update level select buttons
    document.querySelectorAll('.btn-level').forEach(btn => {
      const lvl = parseInt(btn.dataset.level, 10);
      if (lvl <= game.unlockedLevel) {
        btn.classList.remove('locked');
        btn.classList.add('unlocked');
      } else {
        btn.classList.add('locked');
        btn.classList.remove('unlocked');
      }
    });
  }
}
