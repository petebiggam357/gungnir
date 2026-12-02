import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import antiqueWorldMapImg from '../assets/art/antique-world-map.jpg';
import { MYSTERY_VAULTS } from '../vaults/vaultData';
import { MysteryVault } from '../types/gungnir';
import { soundEngine } from '../audio/SoundEngine';

export const VAULT_GEO: Record<
  string,
  { lat: number; lon: number; keyFigures: string; crestGlyph: string; bannerStyle: 'cross' | 'stripe' | 'saltire' | 'circle' }
> = {
  eleusinian: { lat: 38.04, lon: 23.54, keyFigures: 'Eumolpidae, Kerykes, Cicero', crestGlyph: '🌾', bannerStyle: 'stripe' },
  hermetic: { lat: 31.2, lon: 29.92, keyFigures: 'Hermes Trismegistus, Zosimos, Marsilio Ficino', crestGlyph: '☿', bannerStyle: 'circle' },
  'norse-seidr': { lat: 64.14, lon: -21.94, keyFigures: 'Snorri Sturluson, Völva Seeresses', crestGlyph: 'ᚨ', bannerStyle: 'cross' },
  pythagorean: { lat: 39.08, lon: 17.13, keyFigures: 'Pythagoras of Samos, Philolaus, Archytas', crestGlyph: '△', bannerStyle: 'circle' },
  kabbalah: { lat: 32.96, lon: 35.5, keyFigures: 'Isaac Luria, Moses de León, Abraham Abulafia', crestGlyph: '✡', bannerStyle: 'stripe' },
  mithraic: { lat: 41.9, lon: 12.5, keyFigures: 'Roman Patres, Celsus, Porphyry', crestGlyph: '☉', bannerStyle: 'saltire' },
  gnostic: { lat: 26.05, lon: 32.24, keyFigures: 'Valentinus, Nag Hammadi Scribes', crestGlyph: '✦', bannerStyle: 'circle' },
  neoplatonic: { lat: 37.98, lon: 23.73, keyFigures: 'Plotinus, Iamblichus, Hypatia, Proclus', crestGlyph: 'Ω', bannerStyle: 'cross' },
  vedic: { lat: 25.32, lon: 82.97, keyFigures: 'Yajnavalkya, Patanjali, Vedic Rishis', crestGlyph: 'ॐ', bannerStyle: 'stripe' },
  taoist: { lat: 32.4, lon: 111.0, keyFigures: 'Laozi, Zhuangzi, Zhang Sanfeng', crestGlyph: '☯', bannerStyle: 'circle' },
  rosicrucian: { lat: 48.52, lon: 9.05, keyFigures: 'Johann Valentin Andreae, Robert Fludd, Michael Maier', crestGlyph: '✠', bannerStyle: 'cross' },
  orphic: { lat: 41.5, lon: 25.4, keyFigures: 'Orpheus, Onomacritus, Derveni Commentator', crestGlyph: '𝄞', bannerStyle: 'saltire' }
};

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/**
 * Generates a bright, museum-grade Antique Ivory-Tan Parchment Globe with
 * colorized vintage cartographic continents, sepia coastlines, compass roses,
 * and crisp latitude/longitude graticules.
 */
function createAntiqueGlobeTexture(): THREE.CanvasTexture {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm ivory-tan antique parchment ocean
  const ocean = ctx.createLinearGradient(0, 0, 0, h);
  ocean.addColorStop(0, '#e8dab8');
  ocean.addColorStop(0.5, '#f2e6c9');
  ocean.addColorStop(1, '#e4d4af');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, w, h);

  // Subtle parchment grain
  for (let i = 0; i < 6500; i++) {
    const x = (i * 197) % w;
    const y = (i * 313) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(120, 92, 52, 0.06)' : 'rgba(255, 250, 235, 0.09)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Crisp sepia latitude & longitude graticules
  ctx.strokeStyle = 'rgba(110, 82, 46, 0.28)';
  ctx.lineWidth = 1.4;
  for (let lon = 0; lon <= w; lon += w / 24) {
    ctx.beginPath();
    ctx.moveTo(lon, 0);
    ctx.lineTo(lon, h);
    ctx.stroke();
  }
  for (let lat = 0; lat <= h; lat += h / 12) {
    ctx.beginPath();
    ctx.moveTo(0, lat);
    ctx.lineTo(w, lat);
    ctx.stroke();
  }

  // Emphasized Equator & Tropics
  ctx.strokeStyle = 'rgba(156, 62, 46, 0.45)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.stroke();

  // Vintage Cartographic Colorized Continents
  const drawRegion = (pts: [number, number][], fill: string, stroke = '#5c4223') => {
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    pts.forEach(([lon, lat], idx) => {
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  // Europe (muted antique sage green)
  drawRegion(
    [
      [-10, 36], [-2, 43], [3, 43], [9, 45], [16, 40], [23, 37], [28, 41],
      [34, 46], [42, 58], [32, 70], [18, 69], [10, 64], [5, 58], [-5, 51]
    ],
    '#9db086'
  );
  // British Isles & Iceland
  drawRegion([[-6, 50], [2, 51], [-2, 58], [-6, 56]], '#8da379');
  drawRegion([[-24, 64], [-14, 66], [-14, 63], [-23, 63]], '#a7b892');

  // Africa & Egypt (warm golden ochre)
  drawRegion(
    [
      [-16, 15], [-6, 35], [10, 37], [24, 32], [33, 31], [43, 12], [51, 11],
      [41, -10], [28, -33], [18, -34], [12, -16], [8, 4], [-8, 5]
    ],
    '#dbb572'
  );

  // Middle East & Anatolia (warm antique rose-terracotta)
  drawRegion(
    [
      [27, 40], [36, 41], [48, 36], [56, 25], [46, 14], [35, 29], [32, 36]
    ],
    '#d49879'
  );

  // India & Persia (soft terracotta-amber)
  drawRegion(
    [
      [48, 36], [66, 36], [76, 34], [88, 24], [80, 8], [72, 20], [60, 25]
    ],
    '#cf906b'
  );

  // East & North Asia (antique olive-parchment)
  drawRegion(
    [
      [42, 58], [60, 70], [110, 72], [162, 65], [140, 44], [122, 30],
      [108, 18], [98, 12], [88, 24], [76, 34], [64, 42]
    ],
    '#c2a878'
  );

  // Australia
  drawRegion(
    [
      [114, -22], [132, -12], [152, -26], [146, -38], [116, -34]
    ],
    '#c79f77'
  );

  // North America (soft vintage sage-tan)
  drawRegion(
    [
      [-164, 64], [-130, 68], [-92, 66], [-62, 48], [-78, 26], [-96, 18],
      [-106, 20], [-122, 38], [-138, 56]
    ],
    '#a8b38c'
  );

  // South America (warm pale ochre-green)
  drawRegion(
    [
      [-80, 10], [-60, 6], [-36, -6], [-46, -24], [-66, -52], [-74, -40], [-80, -4]
    ],
    '#c8b37c'
  );

  // Decorative Compass Roses in the Oceans
  const drawCompassRose = (cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(92, 66, 35, 0.45)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  };
  drawCompassRose(w * 0.36, h * 0.42, 44);
  drawCompassRose(w * 0.68, h * 0.64, 44);
  drawCompassRose(w * 0.14, h * 0.56, 44);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a crisp miniature heraldic flag texture with border trim,
 * historical field pattern, and central crest symbol for each Mystery School.
 */
function createHeraldicFlagTexture(vault: MysteryVault): THREE.CanvasTexture {
  const w = 256;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const meta = VAULT_GEO[vault.id] || { crestGlyph: '✦', bannerStyle: 'circle' };

  // Rich base field
  ctx.fillStyle = '#181410';
  ctx.fillRect(0, 0, w, h);

  // Heraldic pattern
  ctx.fillStyle = vault.color;
  if (meta.bannerStyle === 'cross') {
    ctx.fillRect(0, h * 0.38, w, h * 0.24);
    ctx.fillRect(w * 0.38, 0, w * 0.24, h);
  } else if (meta.bannerStyle === 'stripe') {
    ctx.fillRect(0, 0, w, h * 0.28);
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
  } else if (meta.bannerStyle === 'saltire') {
    ctx.strokeStyle = vault.color;
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, h);
    ctx.moveTo(w, 0);
    ctx.lineTo(0, h);
    ctx.stroke();
  } else {
    ctx.fillRect(0, 0, w, h);
  }

  // Gold heraldic trim border
  ctx.strokeStyle = '#f2d388';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  // Central Shield / Crest Medallion
  ctx.fillStyle = '#120f0b';
  ctx.strokeStyle = '#f2d388';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Central Crest Emblem
  ctx.fillStyle = '#f5dfa0';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(meta.crestGlyph, w / 2, h / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface Props {
  year: number;
  selectedVaultId: string | null;
  onSelectVaultPin: (vault: MysteryVault) => void;
}

export const ThreeGlobe: React.FC<Props> = ({
  year,
  selectedVaultId,
  onSelectVaultPin
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hoveredPin, setHoveredPin] = useState<MysteryVault | null>(null);
  const yearRef = useRef(year);
  yearRef.current = year;
  const selectedRef = useRef(selectedVaultId);
  selectedRef.current = selectedVaultId;
  const onSelectRef = useRef(onSelectVaultPin);
  onSelectRef.current = onSelectVaultPin;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 700;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.95, 6.2);
    camera.lookAt(0, -0.08, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];

    // Bright, Balanced Museum Studio Lighting (makes the ivory-tan antique globe crisp & clear)
    scene.add(new THREE.AmbientLight('#fff4e0', 1.45));
    const keyLight = new THREE.DirectionalLight('#fff2d6', 1.65);
    keyLight.position.set(4.5, 5.5, 6.0);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight('#b9d6f2', 0.55);
    fillLight.position.set(-5.0, 2.0, 3.0);
    scene.add(fillLight);

    // Materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#dfc07a',
      metalness: 0.84,
      roughness: 0.24
    });
    const woodMat = new THREE.MeshStandardMaterial({
      color: '#3c2112',
      roughness: 0.5,
      metalness: 0.08
    });
    disposables.push(goldMat, woodMat);

    // 1. Carved Mahogany Turned-Wood Pedestal Base
    const baseGroup = new THREE.Group();
    const footGeo = new THREE.CylinderGeometry(1.12, 1.36, 0.25, 40);
    const foot = new THREE.Mesh(footGeo, woodMat);
    foot.position.y = -2.32;
    baseGroup.add(foot);

    const stemGeo = new THREE.CylinderGeometry(0.22, 0.4, 0.65, 28);
    const stem = new THREE.Mesh(stemGeo, woodMat);
    stem.position.y = -1.92;
    baseGroup.add(stem);

    const collarGeo = new THREE.TorusGeometry(0.3, 0.05, 12, 28);
    const collar = new THREE.Mesh(collarGeo, goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = -1.66;
    baseGroup.add(collar);
    scene.add(baseGroup);
    disposables.push(footGeo, stemGeo, collarGeo);

    // 2. Burnished Gold Meridian Cradle Ring & Brass Horizon Ring
    const meridianGeo = new THREE.TorusGeometry(1.76, 0.045, 14, 64, Math.PI * 1.18);
    const meridian = new THREE.Mesh(meridianGeo, goldMat);
    meridian.rotation.z = -Math.PI * 0.59;
    meridian.position.y = 0.08;
    scene.add(meridian);

    const horizonGeo = new THREE.TorusGeometry(1.92, 0.04, 12, 64);
    const horizon = new THREE.Mesh(horizonGeo, goldMat);
    horizon.rotation.x = Math.PI / 2;
    horizon.position.y = 0.08;
    scene.add(horizon);
    disposables.push(meridianGeo, horizonGeo);

    // 3. Spinning Antique Parchment Globe Group
    const tiltPivot = new THREE.Group();
    tiltPivot.position.y = 0.08;
    tiltPivot.rotation.z = 0.2;
    scene.add(tiltPivot);

    const spinGroup = new THREE.Group();
    spinGroup.rotation.y = -2.1; // Face Mediterranean / Europe / Egypt
    tiltPivot.add(spinGroup);

    const texLoader = new THREE.TextureLoader();
    const globeTex = texLoader.load(antiqueWorldMapImg);
    globeTex.colorSpace = THREE.SRGBColorSpace;
    globeTex.anisotropy = 8;
    const globeGeo = new THREE.SphereGeometry(1.56, 64, 48);
    const globeMat = new THREE.MeshStandardMaterial({
      map: globeTex,
      roughness: 0.44,
      metalness: 0.05
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    spinGroup.add(globeMesh);
    disposables.push(globeTex, globeGeo, globeMat);

    // Subtle Holographic Golden-Aether Rim Halo
    const atmoGeo = new THREE.SphereGeometry(1.62, 36, 28);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: '#e8c476',
      transparent: true,
      opacity: 0.07,
      side: THREE.BackSide
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    spinGroup.add(atmoMesh);
    disposables.push(atmoGeo, atmoMat);

    // 4. Sleek Realistic Needle Flagpoles + Heraldic Crest Flags
    interface PinRecord {
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      flagMesh: THREE.Mesh;
      vault: MysteryVault;
    }

    const pinRecords: PinRecord[] = [];
    // Realistic thin brass needle flagpole (0.0045 radius!)
    const mastGeo = new THREE.CylinderGeometry(0.0042, 0.0052, 0.34, 8);
    const finialGeo = new THREE.SphereGeometry(0.014, 10, 10);
    const flagGeo = new THREE.PlaneGeometry(0.26, 0.16);
    const hitGeo = new THREE.SphereGeometry(0.16, 10, 10);
    const baseRingGeo = new THREE.RingGeometry(0.025, 0.052, 18);
    disposables.push(mastGeo, finialGeo, flagGeo, hitGeo, baseRingGeo);

    MYSTERY_VAULTS.forEach((vault) => {
      const geo = VAULT_GEO[vault.id] || { lat: 35, lon: 25 };
      const pos = latLonToVec3(geo.lat, geo.lon, 1.565);
      const normal = pos.clone().normalize();

      const pinGroup = new THREE.Group();
      pinGroup.position.copy(pos);
      pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

      // Thin realistic brass mast + finial tip
      const mast = new THREE.Mesh(mastGeo, goldMat);
      mast.position.y = 0.17;
      pinGroup.add(mast);

      const finial = new THREE.Mesh(finialGeo, goldMat);
      finial.position.y = 0.345;
      pinGroup.add(finial);

      // Real Heraldic Crest Flag Texture
      const flagTex = createHeraldicFlagTexture(vault);
      const fMat = new THREE.MeshStandardMaterial({
        map: flagTex,
        side: THREE.DoubleSide,
        roughness: 0.55
      });
      disposables.push(flagTex, fMat);
      const flag = new THREE.Mesh(flagGeo, fMat);
      flag.position.set(0.132, 0.255, 0);
      pinGroup.add(flag);

      // Pin base grommet ring
      const rMat = new THREE.MeshBasicMaterial({
        color: '#5c3b16',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75
      });
      disposables.push(rMat);
      const ring = new THREE.Mesh(baseRingGeo, rMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.008;
      pinGroup.add(ring);

      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      disposables.push(hitMat);
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.y = 0.22;
      pinGroup.add(hitMesh);

      spinGroup.add(pinGroup);
      pinRecords.push({ group: pinGroup, hitMesh, flagMesh: flag, vault });
    });

    // Interaction: Spin Globe with Mouse Drag + Raycast 3D Flag Pins
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let velY = 0.0018;
    let velX = 0;
    const pointer = new THREE.Vector2(-10, -10);
    const raycaster = new THREE.Raycaster();
    let currentHovered: PinRecord | null = null;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        lastX = e.clientX;
        lastY = e.clientY;
        velY = dx * 0.008;
        velX = dy * 0.004;
        spinGroup.rotation.y += velY;
        spinGroup.rotation.x = Math.max(-0.7, Math.min(0.7, spinGroup.rotation.x + velX));
      }
    };

    const onUp = () => {
      dragging = false;
    };

    const onClick = () => {
      if (moved) return;
      if (currentHovered) {
        soundEngine.playSolveChord();
        onSelectRef.current(currentHovered.vault);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 700;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);

    let animId = 0;
    let t = 0;
    const hitMeshes = pinRecords.map((p) => p.hitMesh);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      t += 0.02;

      if (!dragging) {
        spinGroup.rotation.y += velY;
        velY = velY * 0.96 + 0.0012 * 0.04;
      }

      const curYear = yearRef.current;
      pinRecords.forEach((rec, i) => {
        const active =
          curYear >= rec.vault.eraRange[0] && curYear <= rec.vault.eraRange[1];
        const isSelected = rec.vault.id === selectedRef.current;
        const targetScale = active ? (isSelected ? 1.28 : 1.0) : 0.001;
        const s = rec.group.scale.x + (targetScale - rec.group.scale.x) * 0.16;
        rec.group.scale.setScalar(s);
        rec.group.visible = s > 0.02;
        rec.flagMesh.rotation.y = Math.sin(t * 2.1 + i) * 0.16;
      });

      raycaster.setFromCamera(pointer, camera);
      const visibleHits = raycaster
        .intersectObjects(hitMeshes, false)
        .filter((h) => h.object.parent?.visible);

      const nextHover =
        visibleHits.length > 0
          ? pinRecords.find((r) => r.hitMesh === visibleHits[0].object) || null
          : null;

      if (nextHover !== currentHovered) {
        currentHovered = nextHover;
        setHoveredPin(nextHover ? nextHover.vault : null);
        if (nextHover) soundEngine.playClick();
      }

      renderer.domElement.style.cursor = currentHovered
        ? 'pointer'
        : dragging
        ? 'grabbing'
        : 'grab';

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={mountRef} className="h-full w-full" />

      {hoveredPin && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-gold/60 bg-obsidian/92 px-4 py-2 text-center shadow-2xl backdrop-blur-md">
          <div className="text-[10px] uppercase tracking-[0.2em] text-aether">
            {hoveredPin.region} • {hoveredPin.era}
          </div>
          <div className="font-serif text-base font-bold text-gold">{hoveredPin.name}</div>
          <div className="text-[11px] text-vellum/80">
            Figures: {VAULT_GEO[hoveredPin.id]?.keyFigures}
          </div>
        </div>
      )}
    </div>
  );
};
