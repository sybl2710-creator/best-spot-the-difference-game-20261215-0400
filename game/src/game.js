// Game state manager and logic

import { LEVELS } from './scenes.js';
import { SeededRNG } from './utils.js';

export class GameState {
  constructor() {
    this.status = 'TITLE'; // TITLE, PLAYING, PAUSED, LEVEL_COMPLETE, GAME_OVER, FINAL_SUMMARY
    this.currentLevel = 1;
    this.unlockedLevel = 3;
    this.score = 0;
    this.totalScore = 0;
    this.timer = 0;
    this.totalTime = 0;
    this.mistakes = 0;
    this.maxMistakes = 5;
    this.hintsLeft = 3;
    this.foundDiffs = [];
    this.hintDiff = null;
    this.animTime = 0;
    this.levelData = LEVELS[0];

    this.crosshair = {
      active: false,
      panel: 'left', // 'left' or 'right'
      x: 305,
      y: 320
    };

    this.checkURLShotParams();
  }

  checkURLShotParams() {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    const seed = parseInt(params.get('seed') ?? '1', 10);
    const rng = new SeededRNG(seed);

    if (shot) {
      if (shot === 'play') {
        this.currentLevel = 1;
        this.levelData = LEVELS[0];
        this.foundDiffs = [1, 2, 3]; // 3 found, 5 to go
        this.score = 300;
        this.timer = 83; // 01:23
        this.status = 'PLAYING';
      } else if (shot === 'harbor') {
        this.currentLevel = 2;
        this.levelData = LEVELS[1];
        this.foundDiffs = [1, 2]; // 2 found, 6 to go
        this.score = 200;
        this.timer = 47; // 00:47
        this.status = 'PLAYING';
      } else if (shot === 'garden') {
        this.currentLevel = 3;
        this.levelData = LEVELS[2];
        this.foundDiffs = [1, 2, 3, 4]; // 4 found, 4 to go
        this.score = 400;
        this.timer = 125; // 02:05
        this.status = 'PLAYING';
      } else if (shot === 'win') {
        this.currentLevel = 1;
        this.levelData = LEVELS[0];
        this.foundDiffs = [1, 2, 3, 4, 5, 6, 7, 8]; // All found
        this.score = 1250;
        this.timer = 75;
        this.totalTime = 75;
        this.status = 'LEVEL_COMPLETE';
      }
    }
  }

  startLevel(levelId) {
    this.currentLevel = levelId;
    this.levelData = LEVELS[levelId - 1];
    this.foundDiffs = [];
    this.hintDiff = null;
    this.timer = 0;
    this.mistakes = 0;
    this.hintsLeft = 3;
    this.status = 'PLAYING';
  }

  update(dt) {
    this.animTime += dt;
    if (this.status === 'PLAYING') {
      this.timer += dt;
      this.totalTime += dt;
    }
  }

  handleClick(clickX, clickY, panel, renderer, audio) {
    if (this.status !== 'PLAYING') return;

    // Panel boundaries relative to canvas: leftX = 25, rightX = 645, width = 610, topY = 40, height = 640
    const panelW = 610;
    const panelH = 640;
    const leftX = 25;
    const rightX = 645;
    const topY = 40;

    const inLeft = clickX >= leftX && clickX <= leftX + panelW && clickY >= topY && clickY <= topY + panelH;
    const inRight = clickX >= rightX && clickX <= rightX + panelW && clickY >= topY && clickY <= topY + panelH;

    if (!inLeft && !inRight) return;

    const relX = inLeft ? clickX - leftX : clickX - rightX;
    const relY = clickY - topY;

    // Check against unfound differences
    let hitDiff = null;
    for (const diff of this.levelData.differences) {
      if (this.foundDiffs.includes(diff.id)) continue;
      const dx = relX - diff.x;
      const dy = relY - diff.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist <= diff.radius + 10) {
        hitDiff = diff;
        break;
      }
    }

    if (hitDiff) {
      // Correct click!
      this.foundDiffs.push(hitDiff.id);
      this.hintDiff = null;
      audio.playSuccess();
      const targetPanelX = inLeft ? leftX : rightX;
      renderer.addSparkles(targetPanelX + hitDiff.x, topY + hitDiff.y);
      renderer.addPopup('+100', targetPanelX + hitDiff.x, topY + hitDiff.y - 20);
      this.score += 100;

      // Check if level complete
      if (this.foundDiffs.length === this.levelData.differences.length) {
        audio.playFanfare();
        setTimeout(() => {
          this.status = 'LEVEL_COMPLETE';
          if (this.currentLevel < 3) {
            this.unlockedLevel = Math.max(this.unlockedLevel, this.currentLevel + 1);
          }
          window.dispatchEvent(new CustomEvent('levelComplete', { detail: this }));
        }, 600);
      }
    } else {
      // Wrong click!
      audio.playWrong();
      renderer.triggerShake(8, 0.25);
      this.mistakes++;
      if (this.mistakes >= this.maxMistakes) {
        this.status = 'GAME_OVER';
        window.dispatchEvent(new CustomEvent('gameOver', { detail: this }));
      }
    }
  }

  useHint(renderer, audio) {
    if (this.status !== 'PLAYING' || this.hintsLeft <= 0) return;
    const unfound = this.levelData.differences.filter(d => !this.foundDiffs.includes(d.id));
    if (unfound.length === 0) return;

    this.hintsLeft--;
    this.hintDiff = unfound[0].id;
    this.score = Math.max(0, this.score - 50);
    audio.playHint();
    renderer.addPopup('-50', 640, 50);
  }
}
