// Canvas renderer: dual panels, ornate frames, marker rings, particles, crosshair, ambient stardust polish

import { drawScene } from './scenes.js';

export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.popups = [];
    this.ambientDust = [];
    this.shakeTime = 0;
    this.shakeIntensity = 0;

    // Initialize ambient background stardust
    for (let i = 0; i < 30; i++) {
      this.ambientDust.push({
        x: Math.random() * 600,
        y: Math.random() * 630,
        radius: Math.random() * 2 + 1,
        speed: Math.random() * 20 + 10,
        alpha: Math.random() * 0.7 + 0.3
      });
    }
  }

  triggerShake(intensity = 10, duration = 0.3) {
    this.shakeIntensity = intensity;
    this.shakeTime = duration;
  }

  addPopup(text, x, y) {
    this.popups.push({ text, x, y, vy: -45, alpha: 1.2, life: 1.0 });
  }

  addSparkles(x, y) {
    for (let i = 0; i < 25; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 140 + 50;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 4 + 2,
        color: ['#e9c46a', '#f4a261', '#2a9d8f', '#e76f51', '#fff'][Math.floor(Math.random() * 5)],
        alpha: 1.2,
        life: 0.7
      });
    }
  }

  render(state, dt) {
    const { ctx, canvas } = this;
    const width = canvas.width;
    const height = canvas.height;

    ctx.save();
    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      const ox = (Math.random() - 0.5) * this.shakeIntensity;
      const oy = (Math.random() - 0.5) * this.shakeIntensity;
      ctx.translate(ox, oy);
    }

    ctx.clearRect(0, 0, width, height);

    const panelW = 610;
    const panelH = 640;
    const leftX = 25;
    const rightX = 645;
    const topY = 40;

    // Draw Ornate Frames & Scenes
    this.drawPanel(ctx, leftX, topY, panelW, panelH, state.currentLevel, false, state.foundDiffs, state.animTime);
    this.drawPanel(ctx, rightX, topY, panelW, panelH, state.currentLevel, true, state.foundDiffs, state.animTime);

    // Center Divider Medallion
    this.drawMedallion(ctx, width / 2, topY + panelH / 2);

    // Draw Found Difference Markers on BOTH panels with glowing drop shadow
    ctx.save();
    ctx.shadowColor = '#2a9d8f';
    ctx.shadowBlur = 12;
    state.foundDiffs.forEach(diffId => {
      const diff = state.levelData.differences.find(d => d.id === diffId);
      if (diff) {
        this.drawMarker(ctx, leftX + diff.x, topY + diff.y, diff.radius, state.animTime);
        this.drawMarker(ctx, rightX + diff.x, topY + diff.y, diff.radius, state.animTime);
      }
    });
    ctx.restore();

    // Draw Hint Marker if active
    if (state.hintDiff) {
      const diff = state.levelData.differences.find(d => d.id === state.hintDiff);
      if (diff) {
        const pulse = Math.sin(state.animTime * 12) * 10 + diff.radius + 12;
        ctx.save();
        ctx.shadowColor = '#e76f51';
        ctx.shadowBlur = 18;
        ctx.strokeStyle = '#e76f51';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(leftX + diff.x, topY + diff.y, pulse, 0, Math.PI * 2);
        ctx.arc(rightX + diff.x, topY + diff.y, pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Draw Crosshair if keyboard active
    if (state.crosshair.active) {
      const activePanelX = state.crosshair.panel === 'left' ? leftX : rightX;
      const cx = activePanelX + state.crosshair.x;
      const cy = topY + state.crosshair.y;
      ctx.strokeStyle = '#faedcd';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.moveTo(cx - 30, cy); ctx.lineTo(cx + 30, cy);
      ctx.moveTo(cx, cy - 30); ctx.lineTo(cx, cy + 30);
      ctx.stroke();
    }

    // Update & draw particles
    this.particles.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.alpha -= dt / p.life;
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    this.particles = this.particles.filter(p => p.alpha > 0);

    // Update & draw popups
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    this.popups.forEach(pop => {
      pop.y += pop.vy * dt;
      pop.alpha -= dt / 1.0;
      ctx.fillStyle = '#ffb703';
      ctx.globalAlpha = Math.max(0, pop.alpha);
      ctx.fillText(pop.text, pop.x, pop.y);
    });
    this.popups = this.popups.filter(pop => pop.alpha > 0);

    ctx.restore();
  }

  drawPanel(ctx, x, y, w, h, levelId, isAltered, foundDiffs, time) {
    ctx.save();
    // Frame background with subtle glow
    ctx.shadowColor = 'rgba(212, 163, 89, 0.25)';
    ctx.shadowBlur = 15;
    ctx.fillStyle = '#1a1523';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();

    ctx.strokeStyle = '#d4a359';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.shadowBlur = 0; // reset shadow

    // Clip scene inside rounded frame
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 6, w - 12, h - 12, 10);
    ctx.clip();

    ctx.translate(x + 6, y + 6);
    drawScene(ctx, w - 12, h - 12, levelId, isAltered, foundDiffs, time);
    ctx.restore();

    // Panel Header tag
    ctx.fillStyle = 'rgba(26, 21, 35, 0.9)';
    ctx.fillRect(x + 24, y + 18, 120, 32);
    ctx.strokeStyle = '#d4a359';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 24, y + 18, 120, 32);

    ctx.fillStyle = '#faedcd';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isAltered ? 'PILIHAN (BEDA)' : 'ASLI', x + 84, y + 34);

    ctx.restore();
  }

  drawMedallion(ctx, x, y) {
    ctx.save();
    ctx.fillStyle = '#1e1926';
    ctx.shadowColor = '#d4a359';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d4a359';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.fillStyle = '#d4a359';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VS', x, y);
    ctx.restore();
  }

  drawMarker(ctx, x, y, radius, time) {
    ctx.save();
    const pulse = Math.sin(time * 7) * 5 + radius;
    ctx.strokeStyle = '#2a9d8f';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(x, y, pulse, 0, Math.PI * 2);
    ctx.stroke();

    // Checkmark badge
    ctx.fillStyle = '#2a9d8f';
    ctx.beginPath();
    ctx.arc(x + radius * 0.75, y - radius * 0.75, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + radius * 0.75 - 6, y - radius * 0.75);
    ctx.lineTo(x + radius * 0.75 - 1, y - radius * 0.75 + 5);
    ctx.lineTo(x + radius * 0.75 + 6, y - radius * 0.75 - 5);
    ctx.stroke();
    ctx.restore();
  }
}
