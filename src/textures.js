import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

// High-Res ufotable-Style Fine Ribbed Wool Knit Texture (1024x1024)
export function createKnitTextures() {
  const size = 1024;
  const [c, ctx] = makeCanvas(size, size);

  ctx.fillStyle = '#9ea2ac';
  ctx.fillRect(0, 0, size, size);

  const ribWidth = 12; // Finer, realistic couture knit ribbing matching the photo!
  for (let x = 0; x < size; x += ribWidth) {
    const g = ctx.createLinearGradient(x, 0, x + ribWidth, 0);
    g.addColorStop(0.0, '#585c68');
    g.addColorStop(0.2, '#969aa6');
    g.addColorStop(0.5, '#c7cbd5');
    g.addColorStop(0.8, '#9a9ea9');
    g.addColorStop(1.0, '#545864');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, ribWidth, size);

    ctx.lineWidth = 1.0;
    for (let y = 0; y < size; y += 9) {
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.beginPath();
      ctx.moveTo(x + 1.5, y);
      ctx.lineTo(x + ribWidth * 0.5, y + 4.5);
      ctx.lineTo(x + ribWidth - 1.5, y);
      ctx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(4.5, 3.5);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return { map };
}

// ufotable Infinity-Castle / Entertainment-District Taisho Timber & Glowing Kumiko Shoji Facade!
export function createStoneTexture() {
  const [c, ctx] = makeCanvas(512, 512);

  // Rich warm plaster & dark cedar wainscot base
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#dcd0be');
  bg.addColorStop(0.68, '#cbbca6');
  bg.addColorStop(0.69, '#3d281c');
  bg.addColorStop(1.0, '#2a1b13');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Vertical cedar slats on lower wainscot
  ctx.strokeStyle = '#1c110b';
  ctx.lineWidth = 2;
  for (let x = 0; x < 512; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 352);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  // Heavy dark hinoki / keyaki timber pillars & beams with crisp sumi-e ink outlines
  const drawBeam = (x, y, w, h) => {
    ctx.fillStyle = '#362218';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#523526';
    ctx.fillRect(x + 2, y + 2, Math.max(2, w - 4), Math.min(5, h - 4));
    ctx.strokeStyle = '#140c08';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x, y, w, h);
  };
  drawBeam(0, 0, 512, 22);
  drawBeam(0, 240, 512, 22);
  drawBeam(0, 348, 512, 16);
  drawBeam(0, 494, 512, 18);
  drawBeam(0, 0, 20, 512);
  drawBeam(246, 0, 20, 512);
  drawBeam(494, 0, 18, 512);

  // Glowing Warm Golden Shoji / Lattice Windows (ufotable Entertainment District glow!)
  const windows = [
    [48, 44, 170, 174, true],
    [294, 44, 170, 174, true],
    [48, 272, 170, 68, false],
    [294, 272, 170, 68, true],
  ];
  for (const [wx, wy, ww, wh, isLit] of windows) {
    const wg = ctx.createRadialGradient(
      wx + ww * 0.5, wy + wh * 0.55, 8,
      wx + ww * 0.5, wy + wh * 0.5, ww * 0.78
    );
    if (isLit) {
      wg.addColorStop(0, '#fff2b8');
      wg.addColorStop(0.45, '#ffbe5c');
      wg.addColorStop(1, '#b85a24');
    } else {
      wg.addColorStop(0, '#465878');
      wg.addColorStop(1, '#1e2638');
    }
    ctx.fillStyle = wg;
    ctx.fillRect(wx, wy, ww, wh);

    // Fine traditional Japanese/Taisho Kumiko lattice grid!
    ctx.strokeStyle = '#291810';
    ctx.lineWidth = 3.5;
    ctx.strokeRect(wx, wy, ww, wh);
    ctx.lineWidth = 2;
    for (let gx = wx + 28; gx < wx + ww; gx += 28) {
      ctx.beginPath(); ctx.moveTo(gx, wy); ctx.lineTo(gx, wy + wh); ctx.stroke();
    }
    for (let gy = wy + 28; gy < wy + wh; gy += 28) {
      ctx.beginPath(); ctx.moveTo(wx, gy); ctx.lineTo(wx + ww, gy); ctx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return { map };
}

// Towering Fortress Castle Stone Masonry (Osaka/Himeji-meets-Wall-Maria stone rampart!)
export function createWallTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#242330';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 10;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    for (let col = 0; col < 5; col++) {
      const cw = 512 / 5;
      const x = (col * cw + (r % 2 ? cw * 0.5 : 0)) % 512;
      const v = 112 + Math.floor(Math.random() * 32);
      const g = ctx.createLinearGradient(x, y, x, y + rh);
      g.addColorStop(0, `rgb(${v + 12}, ${v + 14}, ${v + 26})`);
      g.addColorStop(1, `rgb(${v - 18}, ${v - 16}, ${v - 6})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(x + 3, y + 3, cw - 6, rh - 6, 4);
      ctx.fill();

      ctx.fillStyle = 'rgba(200,220,255,0.16)';
      ctx.fillRect(x + 5, y + 4, cw - 10, 3);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(12, 4);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return { map };
}

// Traditional Glazed Dark-Indigo Kawara Roof Tiles (鬼滅瓦頂!)
export function createRoofTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#181c28';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 28) {
    for (let x = 0; x < 512; x += 36) {
      const ox = (y / 28) % 2 === 0 ? 0 : 18;
      const rx = (x + ox) % 512;
      const v = 52 + Math.floor(Math.random() * 18);

      const tg = ctx.createLinearGradient(rx, y, rx + 34, y + 26);
      tg.addColorStop(0, `rgb(${v + 24},${v + 32},${v + 52})`);
      tg.addColorStop(0.55, `rgb(${v},${v + 6},${v + 20})`);
      tg.addColorStop(1, `rgb(${v - 22},${v - 20},${v - 10})`);
      ctx.fillStyle = tg;
      ctx.beginPath();
      ctx.roundRect(rx + 2, y + 2, 32, 24, [3, 3, 9, 9]);
      ctx.fill();

      // Moonlight specular ridge along kawara tile curve
      ctx.fillStyle = 'rgba(180,215,255,0.22)';
      ctx.fillRect(rx + 8, y + 4, 8, 20);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 3);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return { map };
}

// Moonlit Stone Courtyard Slabs with Lantern-Lit Seams
export function createGroundTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#2d2d3d';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 32) {
    for (let x = 0; x < 512; x += 64) {
      const ox = ((y / 32) % 2) * 32;
      const px = (x + ox) % 512;
      const v = 88 + Math.floor(Math.random() * 24);
      const g = ctx.createLinearGradient(px, y, px, y + 30);
      g.addColorStop(0, `rgb(${v + 8}, ${v + 8}, ${v + 20})`);
      g.addColorStop(1, `rgb(${v - 8}, ${v - 8}, ${v + 4})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(px + 2, y + 2, 60, 28, 4);
      ctx.fill();

      ctx.fillStyle = 'rgba(195,215,255,0.12)';
      ctx.fillRect(px + 5, y + 3, 52, 3);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(28, 28);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return { map };
}

export function createCrateTexture(isSupply = false) {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = isSupply ? '#194d3b' : '#6c4428';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = isSupply ? '#0f2e23' : '#3d2414';
  ctx.lineWidth = 4;
  for (let y = 32; y < 256; y += 32) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
  }

  ctx.strokeStyle = isSupply ? '#6cf7bc' : '#2e1a0d';
  ctx.lineWidth = 16;
  ctx.strokeRect(8, 8, 240, 240);

  if (isSupply) {
    ctx.fillStyle = 'rgba(10, 28, 22, 0.92)';
    ctx.fillRect(38, 82, 180, 92);
    ctx.strokeStyle = '#7effc4';
    ctx.lineWidth = 4;
    ctx.strokeRect(38, 82, 180, 92);
    ctx.fillStyle = '#eafff5';
    ctx.font = 'bold 50px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('補給', 128, 129);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Demon-Slayer-meets-Survey-Corps Haori Cloak Pattern (Iconic Checkered Ichimatsu Hem + Wings of Freedom Crest!)
export function createSurveyBannerTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#1a5c47');
  g.addColorStop(0.7, '#134234');
  g.addColorStop(1, '#0d2b22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Iconic Demon Slayer Ichimatsu (Tanjiro teal-black) geometric trim band along lower hem!
  const sq = 32;
  for (let y = 384; y < 488; y += sq) {
    for (let x = 0; x < 512; x += sq) {
      const dark = ((x / sq) + (y / sq)) % 2 === 0;
      ctx.fillStyle = dark ? '#12151c' : '#2ee0a8';
      ctx.fillRect(x, y, sq, sq);
    }
  }

  // Gold crest border
  ctx.strokeStyle = '#f0c868';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, 384); ctx.lineTo(512, 384);
  ctx.moveTo(0, 488); ctx.lineTo(512, 488);
  ctx.stroke();

  // Crisp Wings-of-Freedom + Sunburst Crest on upper back!
  ctx.save();
  ctx.translate(256, 195);
  ctx.strokeStyle = 'rgba(240,200,104,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.stroke();

  const drawWing = (ox, flip, color) => {
    ctx.save();
    ctx.translate(ox, 0);
    ctx.scale(flip, 1);
    ctx.fillStyle = color;
    ctx.strokeStyle = '#0d1824';
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(28 + i * 8, -46 + i * 20, 48 - i * 4, 10, -0.35 + i * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  };
  drawWing(-6, -1, '#2d7ce0');
  drawWing(6, 1, '#2d7ce0');
  drawWing(-2, -1, '#ffffff');
  drawWing(2, 1, '#ffffff');
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Blood Demon Art (血鬼術) Geometric Glowing Mandala Sigil for Boss Attacks & Phase 2!
export function createDemonCrestTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);
  ctx.save();
  ctx.translate(256, 256);

  ctx.strokeStyle = '#ff385c';
  ctx.shadowColor = '#ff1e44';
  ctx.shadowBlur = 14;

  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, 0, 232, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 212, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 128, 0, Math.PI * 2); ctx.stroke();

  // 8-pointed Blood Demon Art geometric star
  for (let s = 0; s < 2; s++) {
    ctx.save();
    ctx.rotate((s * Math.PI) / 4);
    ctx.lineWidth = 4.5;
    ctx.strokeRect(-148, -148, 296, 296);
    ctx.restore();
  }

  // Radial runes
  for (let i = 0; i < 16; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 8);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -212);
    ctx.lineTo(0, -232);
    ctx.stroke();
    ctx.fillStyle = '#ff9cb0';
    ctx.beginPath();
    ctx.arc(0, -172, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}



export function createParticleSprite(mode = 'glow') {
  const [c, ctx] = makeCanvas(128, 128);
  if (mode === 'petal') {
    // Glowing Wisteria / Sakura blossom petal!
    ctx.save();
    ctx.translate(64, 64);
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 54);
    g.addColorStop(0, 'rgba(255,235,255,1)');
    g.addColorStop(0.55, 'rgba(215,155,255,0.88)');
    g.addColorStop(1, 'rgba(170,100,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, 46, 24, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    if (mode === 'glow') {
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.28, 'rgba(255,255,255,0.88)');
      g.addColorStop(0.62, 'rgba(255,255,255,0.22)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
    } else {
      g.addColorStop(0, 'rgba(255,255,255,0.85)');
      g.addColorStop(0.5, 'rgba(245,248,255,0.52)');
      g.addColorStop(0.82, 'rgba(225,232,248,0.12)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}



// Painterly Botanical Alpha-Cutout Wisteria Raceme Curtain Texture (紫藤花串鏤空貼圖 — replaces polygon cones/balls!)
export function createWisteriaFoliageTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);

  // Top dark-green pinnate wisteria leaves along vine branch
  for (let i = 0; i < 48; i++) {
    const lx = 30 + Math.random() * 452;
    const ly = 18 + Math.random() * 88;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate((Math.random() - 0.5) * 1.4);
    ctx.fillStyle = i % 2 === 0 ? '#244236' : '#325944';
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 11 Hanging feathery Wisteria flower racemes (clusters of tiny individual glowing florets tapering downward!)
  const strands = 11;
  for (let s = 0; s < strands; s++) {
    const baseX = 34 + (s / (strands - 1)) * 444 + (Math.random() - 0.5) * 14;
    const len = 270 + Math.sin(s * 1.7) * 95 + (s % 2) * 55;

    ctx.strokeStyle = 'rgba(72, 52, 88, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(baseX, 45);
    ctx.quadraticCurveTo(baseX + Math.sin(s) * 10, 45 + len * 0.5, baseX, 45 + len);
    ctx.stroke();

    const steps = 28;
    for (let k = 0; k < steps; k++) {
      const t = k / (steps - 1);
      const y = 52 + t * len;
      const spread = (1.0 - t * 0.82) * 24;
      const count = Math.max(1, Math.round((1.0 - t * 0.7) * 5));

      for (let p = 0; p < count; p++) {
        const px = baseX + (Math.random() - 0.5) * spread * 2.0;
        const py = y + (Math.random() - 0.5) * 10;
        const rad = (1.0 - t * 0.45) * (7.5 + Math.random() * 4.5);

        const r = Math.round(175 + t * 78 + (Math.random() - 0.5) * 18);
        const g = Math.round(105 + t * 125 + (Math.random() - 0.5) * 18);
        const b = Math.round(245 + t * 10);

        ctx.fillStyle = `rgba(${Math.min(255, r)}, ${Math.min(255, g)}, ${Math.min(255, b)}, 0.95)`;
        ctx.beginPath();
        ctx.ellipse(px, py, rad * 0.9, rad * 1.15, (Math.random() - 0.5) * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
