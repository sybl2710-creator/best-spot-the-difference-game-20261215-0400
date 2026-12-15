// Scene definitions and rich procedural drawing functions for the 3 levels (coordinates within 610x640 panel)

export const LEVELS = [
  {
    id: 1,
    title: "Pasar Senja",
    subtitle: "Pasar sore di kaki bukit Jawa",
    differences: [
      { id: 1, x: 180, y: 135, radius: 24, type: "color", desc: "Warna lampion berubah (kuning ke merah)" },
      { id: 2, x: 350, y: 320, radius: 22, type: "missing", desc: "Keranjang buah mangga hilang" },
      { id: 3, x: 470, y: 220, radius: 24, type: "text", desc: "Tanda toko berubah dari 'TOKO' ke 'KIOS'" },
      { id: 4, x: 530, y: 350, radius: 25, type: "extra", desc: "Kucing tambahan di atas peti" },
      { id: 5, x: 150, y: 440, radius: 26, type: "pattern", desc: "Corak taplak meja warung (garis ke bintik)" },
      { id: 6, x: 540, y: 160, radius: 22, type: "lamp", desc: "Lampu jendela padam" },
      { id: 7, x: 410, y: 410, radius: 25, type: "size", desc: "Ukuran roda becak lebih kecil" },
      { id: 8, x: 250, y: 130, radius: 20, type: "moved", desc: "Burung terbang dipindah posisi" }
    ]
  },
  {
    id: 2,
    title: "Pelabuhan Pagi",
    subtitle: "Pelabuhan nelayan tradisional",
    differences: [
      { id: 1, x: 150, y: 200, radius: 25, type: "color", desc: "Warna layar perahu (biru ke hijau)" },
      { id: 2, x: 380, y: 340, radius: 24, type: "missing", desc: "Peti ikan di dermaga hilang" },
      { id: 3, x: 450, y: 160, radius: 22, type: "extra", desc: "Burung camar tambahan di langit" },
      { id: 4, x: 520, y: 280, radius: 25, type: "pattern", desc: "Corak bendera mercusuar" },
      { id: 5, x: 280, y: 420, radius: 24, type: "size", desc: "Ukuran pelampung jangkar" },
      { id: 6, x: 540, y: 350, radius: 22, type: "moved", desc: "Kepiting di batu bergeser" },
      { id: 7, x: 130, y: 400, radius: 25, type: "text", desc: "Nomor lambung perahu berubah" },
      { id: 8, x: 520, y: 120, radius: 20, type: "lamp", desc: "Lampu mercusuar menyala terang" }
    ]
  },
  {
    id: 3,
    title: "Taman Kopi",
    subtitle: "Kafe kebun di bawah pohon beringin",
    differences: [
      { id: 1, x: 200, y: 280, radius: 25, type: "color", desc: "Warna payung meja kafe" },
      { id: 2, x: 350, y: 370, radius: 24, type: "missing", desc: "Cangkir kopi di atas meja hilang" },
      { id: 3, x: 480, y: 220, radius: 23, type: "extra", desc: "Kupu-kupu tambahan di tanaman" },
      { id: 4, x: 520, y: 330, radius: 25, type: "text", desc: "Tulisan menu papan tulis berubah" },
      { id: 5, x: 250, y: 430, radius: 24, type: "moved", desc: "Sepeda tua bergeser posisi" },
      { id: 6, x: 550, y: 200, radius: 22, type: "lamp", desc: "Lampu hias gantung padam" },
      { id: 7, x: 400, y: 300, radius: 24, type: "pattern", desc: "Corak pot bunga gantung" },
      { id: 8, x: 100, y: 390, radius: 25, type: "size", desc: "Ukuran batu taman" }
    ]
  }
];

export function drawScene(ctx, width, height, levelId, isAltered, foundDiffs = [], time = 0) {
  ctx.save();
  
  // Sky / Background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  if (levelId === 1) {
    grad.addColorStop(0, '#2d1b4e');
    grad.addColorStop(0.35, '#a44a34');
    grad.addColorStop(0.65, '#e09f3e');
    grad.addColorStop(1, '#2b1d1d');
  } else if (levelId === 2) {
    grad.addColorStop(0, '#102a43');
    grad.addColorStop(0.35, '#3a86ff');
    grad.addColorStop(0.65, '#8ecae6');
    grad.addColorStop(1, '#023047');
  } else {
    grad.addColorStop(0, '#0f291e');
    grad.addColorStop(0.35, '#2d6a4f');
    grad.addColorStop(0.65, '#52b788');
    grad.addColorStop(1, '#1b4332');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  if (levelId === 1) {
    drawPasarSenja(ctx, width, height, isAltered, foundDiffs, time);
  } else if (levelId === 2) {
    drawPelabuhanPagi(ctx, width, height, isAltered, foundDiffs, time);
  } else {
    drawTamanKopi(ctx, width, height, isAltered, foundDiffs, time);
  }

  ctx.restore();
}

function drawPasarSenja(ctx, w, h, isAltered, foundDiffs, time) {
  // Sunset glow & sun disk
  const sunGrad = ctx.createRadialGradient(w * 0.75, h * 0.35, 10, w * 0.75, h * 0.35, 120);
  sunGrad.addColorStop(0, 'rgba(255, 209, 102, 0.8)');
  sunGrad.addColorStop(0.5, 'rgba(239, 131, 84, 0.4)');
  sunGrad.addColorStop(1, 'rgba(45, 27, 78, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, w, h);

  // Distant Mountain Silhouette
  ctx.fillStyle = '#1e122b';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.52);
  ctx.lineTo(w * 0.15, h * 0.42);
  ctx.lineTo(w * 0.35, h * 0.48);
  ctx.lineTo(w * 0.5, h * 0.36);
  ctx.lineTo(w * 0.7, h * 0.45);
  ctx.lineTo(w, h * 0.38);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.fill();

  // Mosque Dome & Minaret
  ctx.fillStyle = '#140c1d';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.36, 32, Math.PI, 0, false);
  ctx.fill();
  ctx.fillRect(w * 0.488, h * 0.26, 12, 40);
  // Crescent on top
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w * 0.494, h * 0.24, 6, 0.2, Math.PI * 1.8);
  ctx.stroke();

  // Distant rooftops & houses with glowing windows
  ctx.fillStyle = '#261736';
  for (let rx = 20; rx < w; rx += 55) {
    const rh = 60 + (rx % 30);
    ctx.fillRect(rx, h * 0.52 - rh, 45, rh);
    // Roof triangle
    ctx.beginPath();
    ctx.moveTo(rx - 5, h * 0.52 - rh);
    ctx.lineTo(rx + 22.5, h * 0.52 - rh - 25);
    ctx.lineTo(rx + 50, h * 0.52 - rh);
    ctx.fill();
  }

  // Two rows of string lanterns
  ctx.strokeStyle = '#3a2e2b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(10, 80);
  ctx.quadraticCurveTo(w * 0.5, 170, w - 10, 80);
  ctx.moveTo(10, 140);
  ctx.quadraticCurveTo(w * 0.5, 220, w - 10, 140);
  ctx.stroke();

  const lanternColors = ['#e9c46a', '#2a9d8f', '#e76f51', '#2a9d8f', '#e76f51', '#e9c46a', '#f4a261'];
  [60, 140, 220, 300, 380, 460, 540].forEach((lx, idx) => {
    const ly = 100 + Math.sin(lx + time * 3) * 5;
    ctx.fillStyle = (idx === 1 && isAltered) ? '#e63946' : lanternColors[idx % lanternColors.length];
    ctx.beginPath();
    ctx.arc(lx, ly, 15, 0, Math.PI * 2);
    ctx.fill();
    // Glow halo
    ctx.fillStyle = 'rgba(255, 183, 3, 0.25)';
    ctx.beginPath();
    ctx.arc(lx, ly, 25, 0, Math.PI * 2);
    ctx.fill();
    // Cap
    ctx.fillStyle = '#d4a359';
    ctx.fillRect(lx - 4, ly - 20, 8, 6);
  });

  // Birds in sky (Diff 8: moved)
  const birdOffset = (isAltered && foundDiffs.includes(8)) ? 0 : (isAltered ? 25 : 0);
  ctx.strokeStyle = '#faedcd';
  ctx.lineWidth = 2;
  drawBird(ctx, 250 + birdOffset, 120, time);
  drawBird(ctx, 278 + birdOffset, 105, time + 1.2);
  drawBird(ctx, 230 + birdOffset, 140, time + 0.5);

  // Market Stalls Background Structures
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(30, 230, 260, 260);
  ctx.fillStyle = '#3d2616';
  ctx.fillRect(310, 210, 270, 280);

  // Wooden Planks / Siding details
  ctx.strokeStyle = '#2b1a0e';
  ctx.lineWidth = 1;
  for (let py = 250; py < 480; py += 25) {
    ctx.beginPath();
    ctx.moveTo(30, py); ctx.lineTo(290, py);
    ctx.moveTo(310, py); ctx.lineTo(580, py);
    ctx.stroke();
  }

  // Striped Awnings
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = (i % 2 === 0) ? '#d90429' : '#f8f9fa';
    if (isAltered && i > 4) ctx.fillStyle = '#1d3557';
    ctx.beginPath();
    ctx.moveTo(30 + i * 28, 230);
    ctx.lineTo(30 + (i + 1) * 28, 230);
    ctx.lineTo(30 + (i + 1) * 28 + 10, 265);
    ctx.lineTo(30 + i * 28 + 10, 265);
    ctx.fill();
  }
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = (i % 2 === 0) ? '#457b9d' : '#f8f9fa';
    ctx.beginPath();
    ctx.moveTo(310 + i * 30, 210);
    ctx.lineTo(310 + (i + 1) * 30, 210);
    ctx.lineTo(310 + (i + 1) * 30 + 12, 245);
    ctx.lineTo(310 + i * 30 + 12, 245);
    ctx.fill();
  }

  // Sign boards (Diff 3: text)
  ctx.fillStyle = '#21130d';
  ctx.fillRect(410, 195, 120, 42);
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(410, 195, 120, 42);
  ctx.fillStyle = '#faedcd';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(isAltered ? 'K I O S' : 'T O K O', 470, 216);

  // Counter tables & fruit crates
  ctx.fillStyle = '#8d5b4c';
  ctx.fillRect(50, 400, 220, 80);
  ctx.fillRect(330, 380, 220, 100);

  // Tablecloth (Diff 5: pattern)
  for (let tx = 60; tx < 260; tx += 20) {
    ctx.fillStyle = isAltered ? '#1d3557' : '#e76f51';
    ctx.fillRect(tx, 400, 12, 40);
    if (isAltered) {
      ctx.fillStyle = '#f8f9fa';
      ctx.beginPath();
      ctx.arc(tx + 6, 420, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Fruit Crates & Mangos (Diff 2: missing)
  ctx.fillStyle = '#b08968';
  ctx.fillRect(320, 315, 65, 55);
  ctx.strokeStyle = '#7f5539';
  ctx.lineWidth = 2;
  ctx.strokeRect(320, 315, 65, 55);
  if (!isAltered) {
    // Stack of mangoes
    for (let mx = 330; mx < 375; mx += 14) {
      ctx.fillStyle = '#e9c46a';
      ctx.beginPath();
      ctx.ellipse(mx, 310, 8, 10, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2a9d8f';
      ctx.beginPath();
      ctx.arc(mx + 4, 303, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // More crates with watermelons & oranges
  ctx.fillStyle = '#dda15e';
  ctx.fillRect(80, 330, 50, 45);
  ctx.fillStyle = '#bc6c25';
  ctx.beginPath();
  ctx.arc(105, 325, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#283618';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(95, 325); ctx.quadraticCurveTo(105, 335, 115, 325);
  ctx.stroke();

  // Becak Rickshaw (Diff 7: size)
  const becakScale = isAltered ? 0.82 : 1.0;
  ctx.save();
  ctx.translate(410, 410);
  ctx.scale(becakScale, becakScale);
  // Wheels
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.stroke();
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 38, Math.sin(a) * 38);
    ctx.stroke();
  }
  // Hood & Seat
  ctx.fillStyle = '#264653';
  ctx.fillRect(-55, -50, 50, 55);
  ctx.fillStyle = '#e76f51';
  ctx.beginPath();
  ctx.arc(-5, -50, 25, Math.PI, 0, false);
  ctx.fill();
  ctx.restore();

  // Cat on crate (Diff 4: extra)
  if (isAltered) {
    ctx.fillStyle = '#e76f51';
    ctx.beginPath();
    ctx.arc(530, 350, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(522, 335, 7, 0, Math.PI * 2);
    ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.moveTo(516, 330); ctx.lineTo(512, 320); ctx.lineTo(520, 328);
    ctx.moveTo(528, 330); ctx.lineTo(534, 320); ctx.lineTo(526, 328);
    ctx.fill();
  }

  // Window lights (Diff 6: lamp)
  const lampLit = !isAltered;
  ctx.fillStyle = lampLit ? '#ffb703' : '#333333';
  ctx.fillRect(525, 140, 28, 38);
  ctx.strokeStyle = '#4a3525';
  ctx.lineWidth = 2;
  ctx.strokeRect(525, 140, 28, 38);
  if (lampLit) {
    ctx.fillStyle = 'rgba(255, 183, 3, 0.35)';
    ctx.beginPath();
    ctx.arc(539, 159, 32, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cobblestone ground with warm light pools
  ctx.fillStyle = '#3a2d26';
  ctx.fillRect(0, 480, w, h - 480);
  for (let cx = 15; cx < w; cx += 45) {
    for (let cy = 500; cy < h; cy += 30) {
      ctx.fillStyle = ((cx + cy) % 2 === 0) ? '#4a3b32' : '#2f231d';
      ctx.beginPath();
      ctx.ellipse(cx + (cy % 20), cy, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawPelabuhanPagi(ctx, w, h, isAltered, foundDiffs, time) {
  // Ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, h * 0.38, 0, h);
  oceanGrad.addColorStop(0, '#00b4d8');
  oceanGrad.addColorStop(0.5, '#0077b6');
  oceanGrad.addColorStop(1, '#03045e');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, h * 0.38, w, h * 0.62);

  // Sun & reflection path
  ctx.fillStyle = '#ffb703';
  ctx.beginPath();
  ctx.arc(w * 0.8, h * 0.28, 45, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 230, 109, 0.25)';
  ctx.beginPath();
  ctx.moveTo(w * 0.72, h * 0.38);
  ctx.lineTo(w * 0.88, h * 0.38);
  ctx.lineTo(w * 0.95, h);
  ctx.lineTo(w * 0.65, h);
  ctx.fill();

  // Wave lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 2;
  for (let wy = h * 0.42; wy < h; wy += 35) {
    ctx.beginPath();
    for (let wx = 0; wx < w; wx += 40) {
      ctx.quadraticCurveTo(wx + 10, wy + Math.sin(wx + time * 4) * 6, wx + 30, wy);
    }
    ctx.stroke();
  }

  // Distant mountains
  ctx.fillStyle = '#1b4332';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.38);
  ctx.lineTo(w * 0.3, h * 0.28);
  ctx.lineTo(w * 0.55, h * 0.35);
  ctx.lineTo(w * 0.8, h * 0.25);
  ctx.lineTo(w, h * 0.35);
  ctx.lineTo(w, h * 0.38);
  ctx.fill();

  // Lighthouse
  ctx.fillStyle = '#f8f9fa';
  ctx.beginPath();
  ctx.moveTo(475, 75);
  ctx.lineTo(515, 75);
  ctx.lineTo(535, 330);
  ctx.lineTo(455, 330);
  ctx.fill();

  // Lighthouse Stripes & Lantern (Diff 4: pattern, Diff 8: lamp)
  ctx.fillStyle = isAltered ? '#1d3557' : '#e63946';
  ctx.fillRect(470, 135, 50, 32);
  ctx.fillRect(465, 215, 60, 32);

  const beamLit = !isAltered;
  if (beamLit) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.moveTo(495, 70);
    ctx.lineTo(0, 120);
    ctx.lineTo(0, 220);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.arc(495, 65, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fishing Boats & Sails (Diff 1: color, Diff 7: text)
  ctx.fillStyle = '#6f1d1b';
  ctx.fillRect(70, 285, 120, 50);
  // Ribs
  ctx.strokeStyle = '#432818';
  ctx.lineWidth = 2;
  ctx.strokeRect(70, 285, 120, 50);

  ctx.fillStyle = isAltered ? '#2a9d8f' : '#1d3557';
  ctx.beginPath();
  ctx.moveTo(130, 285);
  ctx.lineTo(130, 150);
  ctx.lineTo(190, 240);
  ctx.fill();

  // Hull text (Diff 7: text)
  ctx.fillStyle = '#faedcd';
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(isAltered ? 'ID-99' : 'ID-01', 130, 318);

  // Wooden Pier & Fish crates (Diff 2: missing)
  ctx.fillStyle = '#8d5b4c';
  ctx.fillRect(260, 320, 280, 55);
  ctx.strokeStyle = '#582f0e';
  ctx.lineWidth = 2;
  ctx.strokeRect(260, 320, 280, 55);
  // Planks
  for (let px = 270; px < 530; px += 25) {
    ctx.beginPath();
    ctx.moveTo(px, 320); ctx.lineTo(px, 375);
    ctx.stroke();
  }

  if (!isAltered) {
    ctx.fillStyle = '#6d6875';
    ctx.fillRect(350, 275, 55, 45);
    ctx.strokeStyle = '#353535';
    ctx.strokeRect(350, 275, 55, 45);
    // Fish inside
    ctx.fillStyle = '#ffb703';
    ctx.fillRect(360, 285, 15, 8);
    ctx.fillRect(380, 295, 15, 8);
  }

  // Extra Seagulls (Diff 3: extra)
  if (isAltered) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2.5;
    drawBird(ctx, 450, 160, time);
    drawBird(ctx, 475, 145, time + 1);
  }

  // Anchor Buoy size (Diff 5: size)
  const buoyScale = isAltered ? 1.3 : 1.0;
  ctx.save();
  ctx.translate(280, 420);
  ctx.scale(buoyScale, buoyScale);
  ctx.fillStyle = '#e76f51';
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2, true);
  ctx.stroke();
  ctx.restore();

  // Crab moved (Diff 6: moved)
  const crabX = (isAltered && foundDiffs.includes(6)) ? 540 : (isAltered ? 568 : 540);
  ctx.fillStyle = '#e63946';
  ctx.beginPath();
  ctx.arc(crabX, 335, 10, 0, Math.PI * 2);
  ctx.fill();
  // Claws
  ctx.fillRect(crabX - 12, 332, 5, 4);
  ctx.fillRect(crabX + 7, 332, 5, 4);
}

function drawTamanKopi(ctx, w, h, isAltered, foundDiffs, time) {
  // Massive Banyan Tree Trunk & Foliage
  ctx.fillStyle = '#3a2718';
  ctx.fillRect(w * 0.42, h * 0.22, 100, 280);
  // Hanging roots
  ctx.strokeStyle = '#2d1f12';
  ctx.lineWidth = 4;
  for (let rx = w * 0.44; rx < w * 0.58; rx += 18) {
    ctx.beginPath();
    ctx.moveTo(rx, h * 0.35);
    ctx.quadraticCurveTo(rx + 8, h * 0.45, rx - 5, h * 0.55);
    ctx.stroke();
  }

  // Layered foliage clusters
  const foliageGrad = ctx.createRadialGradient(w * 0.5, h * 0.25, 30, w * 0.5, h * 0.25, 170);
  foliageGrad.addColorStop(0, '#52b788');
  foliageGrad.addColorStop(0.7, '#2d6a4f');
  foliageGrad.addColorStop(1, '#1b4332');
  ctx.fillStyle = foliageGrad;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.25, 160, 0, Math.PI * 2);
  ctx.fill();

  // Café building storefront
  ctx.fillStyle = '#7f5539';
  ctx.fillRect(350, 180, 220, 220);
  ctx.fillStyle = '#b08968';
  ctx.fillRect(370, 210, 80, 100); // Window
  ctx.strokeStyle = '#432818';
  ctx.lineWidth = 3;
  ctx.strokeRect(370, 210, 80, 100);

  // String lights in tree
  [180, 230, 280, 330, 480, 530, 580].forEach((lx, idx) => {
    ctx.fillStyle = (idx % 2 === 0) ? '#ffb703' : '#e9c46a';
    ctx.beginPath();
    ctx.arc(lx, 150 + Math.sin(lx + time * 3) * 4, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Café Umbrellas (Diff 1: color)
  ctx.fillStyle = isAltered ? '#d90429' : '#e9c46a';
  ctx.beginPath();
  ctx.arc(200, 280, 55, Math.PI, 0, false);
  ctx.fill();
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(200, 280); ctx.lineTo(200, 360);
  ctx.stroke();

  // Coffee cups on table (Diff 2: missing)
  ctx.fillStyle = '#6f1d1b';
  ctx.fillRect(170, 340, 60, 20); // Table
  if (!isAltered) {
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(190, 325, 12, 15);
    // Steam
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(193, 322); ctx.quadraticCurveTo(196, 316, 193, 310);
    ctx.stroke();
  }

  // Extra Butterfly (Diff 3: extra)
  if (isAltered) {
    ctx.fillStyle = '#ff007f';
    ctx.beginPath();
    ctx.ellipse(480, 220, 9, 6, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(488, 224, 9, 6, -0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Menu Board (Diff 4: text)
  ctx.fillStyle = '#212529';
  ctx.fillRect(480, 290, 65, 85);
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(480, 290, 65, 85);
  ctx.fillStyle = '#faedcd';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(isAltered ? 'KOPI EX' : 'LUWAK', 512, 320);

  // Bicycle moved (Diff 5: moved)
  const bikeX = (isAltered && foundDiffs.includes(5)) ? 250 : (isAltered ? 278 : 250);
  ctx.strokeStyle = '#495057';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(bikeX - 22, 420, 24, 0, Math.PI * 2);
  ctx.arc(bikeX + 22, 420, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bikeX - 22, 420); ctx.lineTo(bikeX, 390); ctx.lineTo(bikeX + 22, 420);
  ctx.stroke();

  // Hanging lamp (Diff 6: lamp)
  const lampLit = !isAltered;
  ctx.fillStyle = lampLit ? '#ffb703' : '#495057';
  ctx.beginPath();
  ctx.arc(550, 200, 14, 0, Math.PI * 2);
  ctx.fill();
  if (lampLit) {
    ctx.fillStyle = 'rgba(255, 183, 3, 0.3)';
    ctx.beginPath();
    ctx.arc(550, 200, 28, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pot pattern (Diff 7: pattern)
  ctx.fillStyle = isAltered ? '#003049' : '#bc6c25';
  ctx.fillRect(390, 260, 28, 32);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.strokeRect(390, 260, 28, 32);
  if (isAltered) {
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(398, 268, 12, 16);
  }

  // Stone size (Diff 8: size)
  const stoneSize = isAltered ? 24 : 15;
  ctx.fillStyle = '#adb5bd';
  ctx.beginPath();
  ctx.arc(100, 410, stoneSize, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6c757d';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Stone path ground
  ctx.fillStyle = '#2d3748';
  ctx.fillRect(0, 470, w, h - 470);
  for (let stx = 20; stx < w; stx += 60) {
    ctx.fillStyle = '#4a5568';
    ctx.beginPath();
    ctx.ellipse(stx, 530, 28, 14, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBird(ctx, x, y, time) {
  const wing = Math.sin(time * 8) * 7;
  ctx.beginPath();
  ctx.moveTo(x - 12, y + wing);
  ctx.lineTo(x, y - 4);
  ctx.lineTo(x + 12, y + wing);
  ctx.stroke();
}
