import * as THREE from 'three';
import { PublicDomainBook } from '../../types/gungnir';

/**
 * Generates a realistic Black & White Checkered Marble Mosaic Pavement texture
 * with subtle marble veining and grout lines.
 */
export function createMosaicFloorTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const tiles = 4;
  const step = size / tiles;

  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      const isLight = (x + y) % 2 === 0;
      ctx.fillStyle = isLight ? '#d8ceb8' : '#111318';
      ctx.fillRect(x * step, y * step, step, step);

      // Subtle marble veining
      ctx.save();
      ctx.strokeStyle = isLight ? 'rgba(90, 78, 60, 0.14)' : 'rgba(201, 162, 94, 0.11)';
      ctx.lineWidth = 1.4;
      for (let v = 0; v < 4; v++) {
        ctx.beginPath();
        const sx = x * step + ((v * 37 + x * 19) % step);
        const sy = y * step;
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(
          x * step + step * 0.3,
          y * step + step * 0.35,
          x * step + step * 0.7,
          y * step + step * 0.65,
          x * step + ((sx + 48) % step),
          y * step + step
        );
        ctx.stroke();
      }
      ctx.restore();

      // Grout bevel
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x * step + 1, y * step + 1, step - 2, step - 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates dark antique carved mahogany wood grain texture.
 */
export function createMahoganyWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#2a180d');
  grad.addColorStop(0.5, '#3b2213');
  grad.addColorStop(1, '#24140b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 160; i++) {
    const x = (i * 17) % 512;
    ctx.strokeStyle =
      i % 2 === 0 ? 'rgba(18, 9, 4, 0.34)' : 'rgba(110, 66, 36, 0.16)';
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 8, 170, x - 8, 340, x + 3, 512);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a burnished brass wing end-cap plaque with engraved serif lettering.
 */
export function createWingPlaqueTexture(
  title: string,
  subtitle: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  // Dark obsidian-bronze plate
  const bg = ctx.createLinearGradient(0, 0, 1024, 320);
  bg.addColorStop(0, '#19130c');
  bg.addColorStop(0.5, '#2b2013');
  bg.addColorStop(1, '#140f09');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 320);

  // Double engraved brass frame
  ctx.strokeStyle = '#d9b36c';
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, 988, 284);
  ctx.strokeStyle = 'rgba(232, 196, 118, 0.5)';
  ctx.lineWidth = 3;
  ctx.strokeRect(34, 34, 956, 252);

  // Corner rivets
  const rivets: [number, number][] = [
    [52, 52],
    [972, 52],
    [52, 268],
    [972, 268]
  ];
  ctx.fillStyle = '#e8c476';
  for (const [rx, ry] of rivets) {
    ctx.beginPath();
    ctx.arc(rx, ry, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Title
  ctx.fillStyle = '#f2d388';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase(), 512, 134, 880);

  // Ornamental divider
  ctx.strokeStyle = 'rgba(232, 196, 118, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(220, 182);
  ctx.lineTo(804, 182);
  ctx.stroke();

  // Subtitle
  ctx.fillStyle = '#c9a25e';
  ctx.font = 'italic 30px Georgia, serif';
  ctx.fillText(subtitle, 512, 224, 860);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}



export function createBookSpineTexture(book: PublicDomainBook): THREE.CanvasTexture {
  const w = 256;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Base leather color
  ctx.fillStyle = book.spineColor;
  ctx.fillRect(0, 0, w, h);

  // Fine leather speckle grain
  for (let i = 0; i < 2400; i++) {
    const x = (i * 73) % w;
    const y = (i * 197) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.16)' : 'rgba(255,235,190,0.06)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Cylindrical spine lighting gradient
  const cyl = ctx.createLinearGradient(0, 0, w, 0);
  cyl.addColorStop(0, 'rgba(0,0,0,0.68)');
  cyl.addColorStop(0.22, 'rgba(255,235,195,0.14)');
  cyl.addColorStop(0.5, 'rgba(255,255,255,0.03)');
  cyl.addColorStop(0.82, 'rgba(0,0,0,0.34)');
  cyl.addColorStop(1, 'rgba(0,0,0,0.74)');
  ctx.fillStyle = cyl;
  ctx.fillRect(0, 0, w, h);

  // 5 Raised Horizontal Binding Cords (Hubs)
  const hubYs = [90, 175, 815, 895, 960];
  for (const hy of hubYs) {
    const hg = ctx.createLinearGradient(0, hy - 12, 0, hy + 14);
    hg.addColorStop(0, 'rgba(255,235,190,0.28)');
    hg.addColorStop(0.45, 'rgba(0,0,0,0.15)');
    hg.addColorStop(1, 'rgba(0,0,0,0.75)');
    ctx.fillStyle = hg;
    ctx.fillRect(0, hy - 10, w, 24);

    // Gold-leaf pinstripe beside hub
    ctx.fillStyle = 'rgba(232, 196, 118, 0.65)';
    ctx.fillRect(18, hy - 14, w - 36, 3);
  }

  // Dark recessed label cartouche for crisp title legibility
  ctx.fillStyle = 'rgba(8, 6, 4, 0.42)';
  ctx.fillRect(28, 210, w - 56, 575);
  ctx.strokeStyle = book.accentColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 210, w - 56, 575);

  // Vertical Gold-Embossed Book Title
  ctx.save();
  ctx.translate(w / 2, 498);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#f3d486';
  ctx.shadowColor = 'rgba(0,0,0,0.95)';
  ctx.shadowBlur = 4;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const shortTitle =
    book.title.length > 32 ? `${book.title.slice(0, 30)}…` : book.title;
  ctx.fillText(shortTitle, 0, -14, 535);

  ctx.fillStyle = '#c9a25e';
  ctx.font = 'italic 22px Georgia, serif';
  const shortAuthor =
    book.author.length > 34 ? `${book.author.slice(0, 32)}…` : book.author;
  ctx.fillText(shortAuthor, 0, 24, 520);
  ctx.restore();

  // Year stamped at foot
  ctx.fillStyle = '#e8c476';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(book.year.slice(0, 4), w / 2, 862);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}



export function createFillerBookTexture(
  baseColor: string,
  accent: string
): THREE.CanvasTexture {
  const w = 128;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, w, h);

  const cyl = ctx.createLinearGradient(0, 0, w, 0);
  cyl.addColorStop(0, 'rgba(0,0,0,0.72)');
  cyl.addColorStop(0.25, 'rgba(255,235,190,0.12)');
  cyl.addColorStop(0.85, 'rgba(0,0,0,0.45)');
  cyl.addColorStop(1, 'rgba(0,0,0,0.78)');
  ctx.fillStyle = cyl;
  ctx.fillRect(0, 0, w, h);

  for (const hy of [60, 120, 380, 440]) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, hy, w, 12);
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.45;
    ctx.fillRect(10, hy - 4, w - 20, 2);
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}



/**
 * Generates a realistic fluted classical marble column texture (dark obsidian for Boaz,
 * luminous alabaster-white for Jachin) with vertical fluting shadows and veining.
 */
export function createFlutedMarbleTexture(variant: 'dark' | 'light'): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = variant === 'dark' ? '#171920' : '#dfd5c0';
  ctx.fillRect(0, 0, w, h);

  // 16 classical vertical flutes around the column circumference
  const flutes = 16;
  const fw = w / flutes;
  for (let i = 0; i < flutes; i++) {
    const x = i * fw;
    const g = ctx.createLinearGradient(x, 0, x + fw, 0);
    if (variant === 'dark') {
      g.addColorStop(0, 'rgba(0,0,0,0.65)');
      g.addColorStop(0.28, 'rgba(70,76,92,0.28)');
      g.addColorStop(0.5, 'rgba(15,17,22,0.55)');
      g.addColorStop(0.85, 'rgba(201,162,94,0.14)');
      g.addColorStop(1, 'rgba(0,0,0,0.7)');
    } else {
      g.addColorStop(0, 'rgba(80,68,52,0.42)');
      g.addColorStop(0.25, 'rgba(255,250,238,0.45)');
      g.addColorStop(0.55, 'rgba(130,115,92,0.26)');
      g.addColorStop(0.88, 'rgba(255,252,244,0.35)');
      g.addColorStop(1, 'rgba(72,60,44,0.48)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, fw, h);
  }

  // Subtle natural marble veining
  ctx.strokeStyle =
    variant === 'dark' ? 'rgba(201, 162, 94, 0.16)' : 'rgba(92, 76, 54, 0.16)';
  ctx.lineWidth = 1.5;
  for (let v = 0; v < 18; v++) {
    ctx.beginPath();
    const sx = (v * 31) % w;
    ctx.moveTo(sx, 0);
    ctx.bezierCurveTo(sx + 40, 170, sx - 35, 340, (sx + 25) % w, h);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an engraved brass emblem medallion for Boaz (B + Moon) or Jachin (J + Sun).
 */
export function createPillarEmblemTexture(
  letter: 'B' | 'J',
  celestial: 'moon' | 'sun'
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#15120d';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#e8c476';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(128, 128, 114, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(232,196,118,0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(128, 128, 98, 0, Math.PI * 2);
  ctx.stroke();

  // Letter B or J
  ctx.fillStyle = '#f5dfa0';
  ctx.font = 'bold 104px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 128, 118);

  // Subtitle glyph (Moon or Sun)
  ctx.fillStyle = celestial === 'moon' ? '#b8d4e8' : '#f5c249';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(celestial === 'moon' ? '☽  BOAZ' : '☉  JACHIN', 128, 194);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}



/**
 * Generates a soft, circular bokeh-blurred dust mote sprite (no hard square edges).
 */
export function createDustMoteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 246, 218, 0.95)');
  grad.addColorStop(0.28, 'rgba(242, 211, 136, 0.55)');
  grad.addColorStop(0.65, 'rgba(232, 196, 118, 0.14)');
  grad.addColorStop(1, 'rgba(232, 196, 118, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a high-DPI 3D vintage cardboard 78rpm album sleeve texture with
 * the composer's real Public-Domain portrait, song title, and gold-leaf frame.
 */
export function createRecordSleeveTexture(
  title: string,
  composer: string,
  year: string,
  sleeveColor: string,
  portraitUrl: string
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const drawFrame = (img?: HTMLImageElement) => {
    ctx.fillStyle = sleeveColor;
    ctx.fillRect(0, 0, size, size);

    // Subtle aged cardboard vignette & ring wear
    const vig = ctx.createRadialGradient(256, 256, 90, 256, 256, 360);
    vig.addColorStop(0, 'rgba(255,245,220,0.06)');
    vig.addColorStop(1, 'rgba(0,0,0,0.52)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 256, 224, 0, Math.PI * 2);
    ctx.stroke();

    // Ornate double gold-leaf border
    ctx.strokeStyle = '#d9b36c';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, size - 36, size - 36);
    ctx.strokeStyle = 'rgba(232,196,118,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, size - 56, size - 56);

    // Top banner
    ctx.fillStyle = '#e8c476';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('GUNGNIR PHONOGRAPH ARCHIVE', 256, 58);

    // Circular Cameo Portrait
    ctx.save();
    ctx.beginPath();
    ctx.arc(256, 212, 118, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    if (img) {
      ctx.drawImage(img, 138, 94, 236, 236);
    } else {
      ctx.fillStyle = '#1c150e';
      ctx.fillRect(138, 94, 236, 236);
    }
    ctx.restore();

    // Brass Cameo Rim
    ctx.strokeStyle = '#e8c476';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(256, 212, 118, 0, Math.PI * 2);
    ctx.stroke();

    // Song Title & Composer
    ctx.fillStyle = '#f5dfa0';
    ctx.font = 'bold 28px Georgia, serif';
    const shortTitle = title.length > 26 ? `${title.slice(0, 24)}…` : title;
    ctx.fillText(shortTitle, 256, 378, 440);

    ctx.fillStyle = '#d8c59e';
    ctx.font = 'italic 23px Georgia, serif';
    ctx.fillText(composer, 256, 418, 430);

    ctx.fillStyle = '#c9a25e';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(`78 R.P.M.  •  ${year}`, 256, 456);
  };

  drawFrame();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    drawFrame(img);
    tex.needsUpdate = true;
  };
  img.src = portraitUrl;

  return tex;
}

/**
 * Generates a high-resolution carved translucent emerald stone texture for the
 * 3D Emerald Tablet of Thoth-Hermes replica mounted on the Hermetic bookshelf.
 */
export function createEmeraldTabletTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Rich emerald-malachite mineral crystal gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#043828');
  grad.addColorStop(0.28, '#0c6b4b');
  grad.addColorStop(0.55, '#074f38');
  grad.addColorStop(0.82, '#0e7d57');
  grad.addColorStop(1, '#032b1e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Mineral crystalline veining & subtle jade facets
  ctx.strokeStyle = 'rgba(110, 231, 183, 0.14)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    const sx = (i * 47) % w;
    ctx.moveTo(sx, 0);
    ctx.bezierCurveTo(sx + 60, h * 0.33, sx - 55, h * 0.66, (sx + 40) % w, h);
    ctx.stroke();
  }

  // Beveled stone edge highlight & shadow
  ctx.strokeStyle = 'rgba(167, 243, 208, 0.45)';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  // Engraved Gold-Leaf Hermetic Double Border
  ctx.strokeStyle = '#e8c476';
  ctx.lineWidth = 4;
  ctx.strokeRect(26, 26, w - 52, h - 52);
  ctx.strokeStyle = 'rgba(232, 196, 118, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  // Top Hermetic Sun/Moon/Star Crest
  ctx.strokeStyle = '#f5dfa0';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(w / 2, 92, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(w / 2, 62);
  ctx.lineTo(w / 2 + 24, 108);
  ctx.lineTo(w / 2 - 24, 108);
  ctx.closePath();
  ctx.stroke();

  // Carved Gold-Inlaid Title & Latin Tabula Smaragdina Verses
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5dfa0';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.fillText('TABVLA SMARAGDINA', w / 2, 162);

  ctx.fillStyle = '#a7f3d0';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('HERMES TRISMEGISTVS • THOTH', w / 2, 192);

  // Horizontal divider
  ctx.strokeStyle = 'rgba(245, 223, 160, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(76, 212);
  ctx.lineTo(w - 76, 212);
  ctx.stroke();

  const lines = [
    'VERVM, SINE MENDACIO,',
    'CERTVM ET VERISSIMVM.',
    '',
    'QVOD EST INFERIVS EST SICVT',
    'QVOD EST SVPERIVS,',
    'ET QVOD EST SVPERIVS EST SICVT',
    'QVOD EST INFERIVS,',
    'AD PERPETRANDA MIRACVLA',
    'REI VNIVS.',
    '',
    'PATER EIVS EST SOL,',
    'MATER EIVS LVNA;',
    'PORTAVIT ILLVD VENTVS.',
    '',
    'ASCENDIT A TERRA IN CAELVM,',
    'ITERVMQVE DESCENDIT',
    'IN TERRAM.',
    '',
    'SIC MVNDVS CREATVS EST.'
  ];

  ctx.fillStyle = '#f2d896';
  ctx.font = 'bold 17px Georgia, serif';
  lines.forEach((line, idx) => {
    ctx.fillText(line, w / 2, 250 + idx * 23);
  });

  // Bottom Alchemical Glyphs
  ctx.fillStyle = '#6ee7b7';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('☉   ☽   ☿', w / 2, h - 54);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an understated dark-bronze carved Latin epigraph plaque texture
 * for the hidden Latin inscriptions concealed around the 3D Grand Library.
 */
export function createLatinInscriptionPlaqueTexture(latinText: string): THREE.CanvasTexture {
  const w = 512;
  const h = 144;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#18130e';
  ctx.fillRect(0, 0, w, h);

  // Subtle carved bronze border
  ctx.strokeStyle = 'rgba(201, 162, 94, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.fillStyle = '#d9b56e';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(latinText, w / 2, h / 2 - 4);

  ctx.fillStyle = 'rgba(201, 162, 94, 0.5)';
  ctx.font = 'italic 12px Georgia, serif';
  ctx.fillText('✦  INSCRIPTIO OCCULTA  ✦', w / 2, h - 24);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
