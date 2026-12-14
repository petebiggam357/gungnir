import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Crosshair, Highlighter, Sparkles, X } from 'lucide-react';
import celestialCeilingImg from '../../assets/art/celestial-ceiling.jpg';
import gungnirCrestImg from '../../assets/art/gungnir-crest.png';
import texMosaicFloorImg from '../../assets/art/tex-mosaic-floor.webp';
import texMahoganyImg from '../../assets/art/tex-mahogany.webp';
import texDarkMarbleImg from '../../assets/art/tex-dark-marble.webp';
import texAlabasterMarbleImg from '../../assets/art/tex-alabaster-marble.webp';
import { LIBRARY_WINGS, PUBLIC_DOMAIN_BOOKS } from '../catalog/publicDomainBooks';
import { CELESTIAL_CONSTELLATIONS, ConstellationLore } from '../data/constellations';
import { PublicDomainBook } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';
import { CLASSICAL_PLAYLIST, ClassicalTrack, classicalPlayer } from '../../audio/ClassicalPlayer';
import { COMPOSER_PORTRAITS } from '../../audio/ComposerEtching';
import { GramophoneModal } from '../../audio/GramophoneModal';
import { EmeraldTabletModal } from '../EmeraldTabletModal';
import { HIDDEN_LATIN_SECRETS, HiddenLatinSecret } from '../../latin/hiddenLatinSecrets';
import { HiddenLatinModal } from '../../latin/HiddenLatinModal';
import {
  createBookSpineTexture,
  createDustMoteTexture,
  createEmeraldTabletTexture,
  createFillerBookTexture,
  createLatinInscriptionPlaqueTexture,
  createPillarEmblemTexture,
  createRecordSleeveTexture,
  createWingPlaqueTexture
} from './textures';

interface Props {
  onOpenBook: (book: PublicDomainBook, initialChapterIndex?: number) => void;
  hasMosaicKey: boolean;
  onDiscoverMosaicKey: () => void;
  discoveredLatinSecrets: string[];
  onDiscoverLatinSecret: (secretId: string) => void;
  onPinToGrimoire: (title: string, excerpt: string, sourceId: string) => void;
  onOpenLatinCourse: () => void;
}

interface BookMeshRecord {
  mesh: THREE.Mesh;
  book: PublicDomainBook;
  baseX: number;
  pullDir: number; // +1 for left wall (pulls right), -1 for right wall (pulls left)
}

interface StarNodeRecord {
  mesh: THREE.Mesh;
  halo: THREE.Mesh;
  constellation: ConstellationLore;
}

export const ThreeLibraryScene: React.FC<Props> = ({
  onOpenBook,
  hasMosaicKey,
  onDiscoverMosaicKey,
  discoveredLatinSecrets,
  onDiscoverLatinSecret,
  onPinToGrimoire,
  onOpenLatinCourse
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredBook, setHoveredBook] = useState<PublicDomainBook | null>(null);
  const [hoveredStar, setHoveredStar] = useState<ConstellationLore | null>(null);
  const [hoveredKeystone, setHoveredKeystone] = useState(false);
  const [hoveredGramophone, setHoveredGramophone] = useState(false);
  const [hoveredEmeraldTablet, setHoveredEmeraldTablet] = useState(false);
  const [showEmeraldTablet, setShowEmeraldTablet] = useState(false);
  const [hoveredLatinSecret, setHoveredLatinSecret] = useState<HiddenLatinSecret | null>(null);
  const [activeLatinSecret, setActiveLatinSecret] = useState<HiddenLatinSecret | null>(null);
  const [hoveredRecordTrack, setHoveredRecordTrack] = useState<ClassicalTrack | null>(null);
  const [inspectedRecordTrack, setInspectedRecordTrack] = useState<ClassicalTrack | null>(null);
  const [showGramophone, setShowGramophone] = useState(false);
  const [nowPlayingTitle, setNowPlayingTitle] = useState<string | null>(
    classicalPlayer.isPlaying() && classicalPlayer.getCurrentTrack()
      ? `${classicalPlayer.getCurrentTrack()!.composer} — ${classicalPlayer.getCurrentTrack()!.title}`
      : null
  );

  useEffect(() => {
    return classicalPlayer.subscribe((track, playing) => {
      setNowPlayingTitle(playing && track ? `${track.composer} — ${track.title}` : null);
    });
  }, []);
  const [activeConstellation, setActiveConstellation] = useState<ConstellationLore | null>(null);
  const [showStarSecret, setShowStarSecret] = useState(false);
  const [pointerLocked, setPointerLocked] = useState(false);
  const [currentZone, setCurrentZone] = useState('Grand Nave');

  // Keep latest callbacks in refs so the Three.js loop stays stable
  const callbacksRef = useRef({ onOpenBook, onDiscoverMosaicKey });
  callbacksRef.current = { onOpenBook, onDiscoverMosaicKey };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene & Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#07080d');
    scene.fog = new THREE.FogExp2('#0b0908', 0.028);

    const camera = new THREE.PerspectiveCamera(64, width / height, 0.1, 90);
    camera.position.set(0, 1.75, 13.5);
    camera.rotation.order = 'YXZ';

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];

    // Lighting
    const ambient = new THREE.AmbientLight('#362c22', 0.9);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight('#4f6d99', '#2b1c0e', 0.65);
    scene.add(hemi);

    // Warm Chandelier Point Lights along the Grand Nave
    const chandelierLights: THREE.PointLight[] = [];
    const lightZs = [9, 1, -7, -14];
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#cfa85c',
      metalness: 0.78,
      roughness: 0.28
    });
    disposables.push(brassMat);

    lightZs.forEach((lz) => {
      const pl = new THREE.PointLight('#ffbe6b', 22, 18, 1.5);
      pl.position.set(0, 5.2, lz);
      scene.add(pl);
      chandelierLights.push(pl);

      // Suspended Brass Chandelier Ring
      const ringGeo = new THREE.TorusGeometry(0.95, 0.04, 10, 32);
      const ring = new THREE.Mesh(ringGeo, brassMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 5.4, lz);
      scene.add(ring);
      disposables.push(ringGeo);

      const chainGeo = new THREE.CylinderGeometry(0.025, 0.025, 4.5, 8);
      const chain = new THREE.Mesh(chainGeo, brassMat);
      chain.position.set(0, 7.65, lz);
      scene.add(chain);
      disposables.push(chainGeo);
    });

    // Shared TextureLoader & Anisotropy for Nano Banana 3 PBR Textures
    const texLoader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const loadPbrTex = (url: string, repX: number, repY: number) => {
      const t = texLoader.load(url);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repX, repY);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAniso;
      return t;
    };

    // 1. Reflective Nero Marquina & Ivory Travertine Marble Mosaic Floor (Nano Banana 3 PBR)
    const floorTex = loadPbrTex(texMosaicFloorImg, 4.5, 9.5);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      bumpMap: floorTex,
      bumpScale: 0.014,
      roughness: 0.22,
      metalness: 0.16
    });
    const floorGeo = new THREE.PlaneGeometry(18, 38);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -1);
    scene.add(floor);
    disposables.push(floorTex, floorMat, floorGeo);

    // 2. Hidden Mosaic Keystone on the Floor between the Two Pillars
    const keystoneGeo = new THREE.CylinderGeometry(0.42, 0.48, 0.04, 6);
    const keystoneMat = new THREE.MeshStandardMaterial({
      color: '#e8c476',
      emissive: '#c9a25e',
      emissiveIntensity: 0.22,
      metalness: 0.85,
      roughness: 0.2
    });
    const keystoneMesh = new THREE.Mesh(keystoneGeo, keystoneMat);
    keystoneMesh.position.set(0, 0.02, 7.5);
    scene.add(keystoneMesh);
    disposables.push(keystoneGeo, keystoneMat);

    // 3. Two Monumental Emblematic 3D Pillars — Boaz (Moon / Nero Marble) & Jachin (Sun / Alabaster Marble)
    const darkMarbleTex = loadPbrTex(texDarkMarbleImg, 1, 2);
    const lightMarbleTex = loadPbrTex(texAlabasterMarbleImg, 1, 2);
    const boazMat = new THREE.MeshStandardMaterial({
      map: darkMarbleTex,
      bumpMap: darkMarbleTex,
      bumpScale: 0.02,
      roughness: 0.28,
      metalness: 0.22
    });
    const jachinMat = new THREE.MeshStandardMaterial({
      map: lightMarbleTex,
      bumpMap: lightMarbleTex,
      bumpScale: 0.018,
      roughness: 0.3,
      metalness: 0.14
    });
    const plinthGeo = new THREE.BoxGeometry(1.32, 0.42, 1.32);
    const torusBaseGeo = new THREE.TorusGeometry(0.5, 0.11, 14, 28);
    const shaftGeo = new THREE.CylinderGeometry(0.41, 0.46, 5.1, 28);
    const collarGeo = new THREE.TorusGeometry(0.47, 0.08, 12, 28);
    const abacusGeo = new THREE.BoxGeometry(1.24, 0.24, 1.24);
    const emblemRimGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.05, 28);
    const emblemFaceGeo = new THREE.CircleGeometry(0.32, 32);
    disposables.push(
      darkMarbleTex,
      lightMarbleTex,
      boazMat,
      jachinMat,
      plinthGeo,
      torusBaseGeo,
      shaftGeo,
      collarGeo,
      abacusGeo,
      emblemRimGeo,
      emblemFaceGeo
    );

    // Left Pillar — BOAZ (Lunar / Dark Fluted Marble + Glowing Sculpted Moon)
    const boazGroup = new THREE.Group();
    boazGroup.position.set(-2.8, 0, 7.5);
    const bPlinth = new THREE.Mesh(plinthGeo, boazMat);
    bPlinth.position.y = 0.21;
    boazGroup.add(bPlinth);
    const bBase = new THREE.Mesh(torusBaseGeo, brassMat);
    bBase.rotation.x = Math.PI / 2;
    bBase.position.y = 0.48;
    boazGroup.add(bBase);
    const bShaft = new THREE.Mesh(shaftGeo, boazMat);
    bShaft.position.y = 3.02;
    boazGroup.add(bShaft);
    const bCollar = new THREE.Mesh(collarGeo, brassMat);
    bCollar.rotation.x = Math.PI / 2;
    bCollar.position.y = 5.56;
    boazGroup.add(bCollar);
    const bAbacus = new THREE.Mesh(abacusGeo, boazMat);
    bAbacus.position.y = 5.78;
    boazGroup.add(bAbacus);

    const boazEmblemTex = createPillarEmblemTexture('B', 'moon');
    const boazEmblemMat = new THREE.MeshStandardMaterial({
      map: boazEmblemTex,
      roughness: 0.3,
      metalness: 0.55
    });
    const bRim = new THREE.Mesh(emblemRimGeo, brassMat);
    bRim.rotation.x = Math.PI / 2;
    bRim.position.set(0, 2.35, 0.44);
    boazGroup.add(bRim);
    const bEmblem = new THREE.Mesh(emblemFaceGeo, boazEmblemMat);
    bEmblem.position.set(0, 2.35, 0.472);
    boazGroup.add(bEmblem);

    // Sculpted Silver Moon & Gilded Crescent Halo crowning Boaz
    const moonCrown = new THREE.Group();
    moonCrown.position.y = 6.52;
    const moonOrbGeo = new THREE.SphereGeometry(0.46, 28, 22);
    const moonOrbMat = new THREE.MeshStandardMaterial({
      color: '#dce8f5',
      emissive: '#7ba7cc',
      emissiveIntensity: 0.45,
      roughness: 0.55,
      metalness: 0.18
    });
    moonCrown.add(new THREE.Mesh(moonOrbGeo, moonOrbMat));
    const crescentGeo = new THREE.TorusGeometry(0.62, 0.045, 12, 32, Math.PI * 1.25);
    const crescent = new THREE.Mesh(crescentGeo, brassMat);
    crescent.rotation.z = -Math.PI * 0.15;
    moonCrown.add(crescent);
    const moonLight = new THREE.PointLight('#9ec7eb', 9, 9);
    moonCrown.add(moonLight);
    boazGroup.add(moonCrown);
    scene.add(boazGroup);
    disposables.push(boazEmblemTex, boazEmblemMat, moonOrbGeo, moonOrbMat, crescentGeo);

    // Right Pillar — JACHIN (Solar / Alabaster Fluted Marble + Radiant Sculpted Sun)
    const jachinGroup = new THREE.Group();
    jachinGroup.position.set(2.8, 0, 7.5);
    const jPlinth = new THREE.Mesh(plinthGeo, jachinMat);
    jPlinth.position.y = 0.21;
    jachinGroup.add(jPlinth);
    const jBase = new THREE.Mesh(torusBaseGeo, brassMat);
    jBase.rotation.x = Math.PI / 2;
    jBase.position.y = 0.48;
    jachinGroup.add(jBase);
    const jShaft = new THREE.Mesh(shaftGeo, jachinMat);
    jShaft.position.y = 3.02;
    jachinGroup.add(jShaft);
    const jCollar = new THREE.Mesh(collarGeo, brassMat);
    jCollar.rotation.x = Math.PI / 2;
    jCollar.position.y = 5.56;
    jachinGroup.add(jCollar);
    const jAbacus = new THREE.Mesh(abacusGeo, jachinMat);
    jAbacus.position.y = 5.78;
    jachinGroup.add(jAbacus);

    const jachinEmblemTex = createPillarEmblemTexture('J', 'sun');
    const jachinEmblemMat = new THREE.MeshStandardMaterial({
      map: jachinEmblemTex,
      roughness: 0.3,
      metalness: 0.55
    });
    const jRim = new THREE.Mesh(emblemRimGeo, brassMat);
    jRim.rotation.x = Math.PI / 2;
    jRim.position.set(0, 2.35, 0.44);
    jachinGroup.add(jRim);
    const jEmblem = new THREE.Mesh(emblemFaceGeo, jachinEmblemMat);
    jEmblem.position.set(0, 2.35, 0.472);
    jachinGroup.add(jEmblem);

    // Radiant Burnished-Gold Sun with 12 Sculpted Solar Rays crowning Jachin
    const sunCrown = new THREE.Group();
    sunCrown.position.y = 6.52;
    const sunOrbGeo = new THREE.SphereGeometry(0.46, 28, 22);
    const sunOrbMat = new THREE.MeshStandardMaterial({
      color: '#ffdf80',
      emissive: '#e89b2d',
      emissiveIntensity: 0.72,
      roughness: 0.25,
      metalness: 0.65
    });
    sunCrown.add(new THREE.Mesh(sunOrbGeo, sunOrbMat));
    const rayGeo = new THREE.ConeGeometry(0.065, 0.36, 8);
    for (let r = 0; r < 12; r++) {
      const angle = (r / 12) * Math.PI * 2;
      const ray = new THREE.Mesh(rayGeo, brassMat);
      ray.position.set(Math.cos(angle) * 0.62, Math.sin(angle) * 0.62, 0);
      ray.rotation.z = angle - Math.PI / 2;
      sunCrown.add(ray);
    }
    const sunLight = new THREE.PointLight('#ffca66', 12, 10);
    sunCrown.add(sunLight);
    jachinGroup.add(sunCrown);
    scene.add(jachinGroup);
    disposables.push(jachinEmblemTex, jachinEmblemMat, sunOrbGeo, sunOrbMat, rayGeo);

    // 4. Vaulted Painted Celestial Ceiling Dome (Look Up with Mouse!)
    const ceilingTex = texLoader.load(celestialCeilingImg);
    ceilingTex.colorSpace = THREE.SRGBColorSpace;
    const domeGeo = new THREE.SphereGeometry(
      21,
      48,
      24,
      0,
      Math.PI * 2,
      0,
      Math.PI * 0.52
    );
    const domeMat = new THREE.MeshBasicMaterial({
      map: ceilingTex,
      side: THREE.BackSide
    });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.set(0, 4.5, -1);
    scene.add(dome);
    disposables.push(ceilingTex, domeGeo, domeMat);

    // 5. Hidden Interactive Stars Mounted Over the Painted Ceiling Dome
    const starNodes: StarNodeRecord[] = [];
    const starGeo = new THREE.SphereGeometry(0.42, 12, 12);
    const haloGeo = new THREE.RingGeometry(0.55, 0.85, 24);
    disposables.push(starGeo, haloGeo);

    CELESTIAL_CONSTELLATIONS.forEach((constellation, idx) => {
      const angle = (idx / CELESTIAL_CONSTELLATIONS.length) * Math.PI * 2 + 0.35;
      const polar = 0.28 + (idx % 3) * 0.24; // high up in the dome
      const radius = 19.6;

      const sx = radius * Math.sin(polar) * Math.cos(angle);
      const sy = 4.5 + radius * Math.cos(polar);
      const sz = -1 + radius * Math.sin(polar) * Math.sin(angle);

      // Nearly invisible by default so seeker must discover hidden stars by panning up
      const sMat = new THREE.MeshBasicMaterial({
        color: '#f5dfa0',
        transparent: true,
        opacity: 0.12
      });
      const hMat = new THREE.MeshBasicMaterial({
        color: '#58b4d1',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0
      });
      disposables.push(sMat, hMat);

      const sMesh = new THREE.Mesh(starGeo, sMat);
      sMesh.position.set(sx, sy, sz);
      scene.add(sMesh);

      const hMesh = new THREE.Mesh(haloGeo, hMat);
      hMesh.position.set(sx, sy, sz);
      hMesh.lookAt(0, 1.75, -1);
      scene.add(hMesh);

      starNodes.push({ mesh: sMesh, halo: hMesh, constellation });
    });

    // 6. Six Towering 3D Mahogany Bookcase Wings with Brass Section Plaques & Titled 3D Books
    const woodTex = loadPbrTex(texMahoganyImg, 2, 2);
    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      bumpMap: woodTex,
      bumpScale: 0.016,
      roughness: 0.48,
      metalness: 0.1
    });
    const pageEdgeMat = new THREE.MeshStandardMaterial({
      color: '#d8c59e',
      roughness: 0.8
    });
    disposables.push(woodTex, woodMat, pageEdgeMat);

    const fillerColors = [
      ['#2d1814', '#c9a25e'],
      ['#1a2634', '#8fb8d6'],
      ['#1e2e24', '#c9a25e'],
      ['#362116', '#e8c476'],
      ['#2a1c30', '#c9a25e']
    ];
    const fillerMats = fillerColors.map(([col, acc]) => {
      const t = createFillerBookTexture(col, acc);
      const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.65 });
      disposables.push(t, m);
      return m;
    });

    const bookRecords: BookMeshRecord[] = [];
    const wingPositions: {
      wingIndex: number;
      x: number;
      z: number;
      facingSign: number; // +1 = left wall facing +X, -1 = right wall facing -X
    }[] = [
      { wingIndex: 0, x: -5.6, z: 5.5, facingSign: 1 },
      { wingIndex: 1, x: -5.6, z: -2.0, facingSign: 1 },
      { wingIndex: 2, x: -5.6, z: -9.5, facingSign: 1 },
      { wingIndex: 3, x: 5.6, z: 5.5, facingSign: -1 },
      { wingIndex: 4, x: 5.6, z: -2.0, facingSign: -1 },
      { wingIndex: 5, x: 5.6, z: -9.5, facingSign: -1 }
    ];

    const shelfYs = [0.65, 1.45, 2.25, 3.05, 3.85];

    wingPositions.forEach(({ wingIndex, x, z, facingSign }) => {
      const wing = LIBRARY_WINGS[wingIndex];
      const wingBooks = PUBLIC_DOMAIN_BOOKS.filter((b) => b.wing === wing.id);

      // Bookcase Backboard
      const backGeo = new THREE.BoxGeometry(0.25, 5.4, 6.2);
      const back = new THREE.Mesh(backGeo, woodMat);
      back.position.set(x - facingSign * 0.42, 2.7, z);
      scene.add(back);
      disposables.push(backGeo);

      // Side Pilasters (End-Caps)
      const sideGeo = new THREE.BoxGeometry(0.95, 5.4, 0.26);
      disposables.push(sideGeo);
      [-3.1, 3.1].forEach((dz) => {
        const pilaster = new THREE.Mesh(sideGeo, woodMat);
        pilaster.position.set(x, 2.7, z + dz);
        scene.add(pilaster);
      });

      // Top Cornice
      const corniceGeo = new THREE.BoxGeometry(1.15, 0.38, 6.6);
      const cornice = new THREE.Mesh(corniceGeo, woodMat);
      cornice.position.set(x, 5.45, z);
      scene.add(cornice);
      disposables.push(corniceGeo);

      // Horizontal Shelf Planks
      const plankGeo = new THREE.BoxGeometry(0.9, 0.1, 6.1);
      disposables.push(plankGeo);
      shelfYs.forEach((sy) => {
        const plank = new THREE.Mesh(plankGeo, woodMat);
        plank.position.set(x, sy - 0.36, z);
        scene.add(plank);
      });

      // Burnished Brass Wing Section Plaque (Mounted on Top Cornice Facing Nave)
      const plaqueTex = createWingPlaqueTexture(wing.name, wing.subtitle);
      const plaqueMat = new THREE.MeshStandardMaterial({
        map: plaqueTex,
        roughness: 0.35,
        metalness: 0.45
      });
      const plaqueGeo = new THREE.BoxGeometry(0.08, 0.72, 2.9);
      const plaque = new THREE.Mesh(plaqueGeo, plaqueMat);
      plaque.position.set(x + facingSign * 0.56, 4.95, z);
      scene.add(plaque);
      disposables.push(plaqueTex, plaqueMat, plaqueGeo);

      // Populate Shelves: 3 Accessible Tiers of Readable Titled Books + Antique Fillers Above
      let bookCursor = 0;
      shelfYs.forEach((sy, tierIdx) => {
        const isReadableTier = tierIdx === 1 || tierIdx === 2 || tierIdx === 3;
        const slots = 18;
        const startZ = z - 2.75;
        const stepZ = 5.5 / slots;

        for (let s = 0; s < slots; s++) {
          // Leave a centered 2-slot display niche on the Hermetic wing eye-level shelf for the Emerald Tablet Replica
          if (wing.id === 'hermetic' && tierIdx === 2 && (s === 8 || s === 9)) {
            continue;
          }

          const bz = startZ + s * stepZ + stepZ * 0.5;
          const placeReadable =
            isReadableTier &&
            s >= 1 &&
            s <= 16 &&
            bookCursor < wingBooks.length;

          if (placeReadable) {
            const book = wingBooks[bookCursor++];
            const bH = 0.54 + (bookCursor % 3) * 0.04;
            const bW = 0.38; // depth into shelf
            const bT = 0.14; // spine thickness along Z

            const spineTex = createBookSpineTexture(book);
            const coverMat = new THREE.MeshStandardMaterial({
              color: book.spineColor,
              roughness: 0.65
            });
            const spineMat = new THREE.MeshStandardMaterial({
              map: spineTex,
              roughness: 0.48,
              metalness: 0.15
            });
            disposables.push(spineTex, coverMat, spineMat);

            // BoxGeometry material order: +X, -X, +Y, -Y, +Z, -Z
            const mats =
              facingSign === 1
                ? [spineMat, pageEdgeMat, pageEdgeMat, pageEdgeMat, coverMat, coverMat]
                : [pageEdgeMat, spineMat, pageEdgeMat, pageEdgeMat, coverMat, coverMat];

            const bGeo = new THREE.BoxGeometry(bW, bH, bT);
            const bMesh = new THREE.Mesh(bGeo, mats);
            const bx = x + facingSign * 0.12;
            bMesh.position.set(bx, sy - 0.31 + bH / 2, bz);
            scene.add(bMesh);
            disposables.push(bGeo);

            bookRecords.push({
              mesh: bMesh,
              book,
              baseX: bx,
              pullDir: facingSign
            });
          } else {
            // Atmospheric Antique Filler Volume
            const fH = 0.44 + ((s * 7 + tierIdx * 3) % 5) * 0.032;
            const fT = 0.09 + (s % 3) * 0.025;
            const fGeo = new THREE.BoxGeometry(0.35, fH, fT);
            const fMat = fillerMats[(s + tierIdx + wingIndex) % fillerMats.length];
            const fMesh = new THREE.Mesh(fGeo, fMat);
            fMesh.position.set(x + facingSign * 0.08, sy - 0.31 + fH / 2, bz);
            scene.add(fMesh);
            disposables.push(fGeo);
          }
        }
      });
    });

    // 6a. Physical 3D Emerald Tablet of Thoth-Hermes Replica on the Hermetic Bookshelf
    const emeraldTabletGroup = new THREE.Group();
    const emeraldBaseX = -5.42;
    emeraldTabletGroup.position.set(emeraldBaseX, 2.25, -2.0);
    // Slight museum-easel tilt facing the Grand Nave (+X)
    emeraldTabletGroup.rotation.z = -0.14;

    const emeraldFaceTex = createEmeraldTabletTexture();
    const emeraldFaceMat = new THREE.MeshStandardMaterial({
      map: emeraldFaceTex,
      emissive: '#0c7a52',
      emissiveIntensity: 0.34,
      roughness: 0.18,
      metalness: 0.25
    });
    const emeraldEdgeMat = new THREE.MeshStandardMaterial({
      color: '#0d8a5e',
      emissive: '#064e3b',
      emissiveIntensity: 0.45,
      roughness: 0.14,
      metalness: 0.35
    });
    const emeraldSlabGeo = new THREE.BoxGeometry(0.055, 0.56, 0.4);
    const emeraldSlabMesh = new THREE.Mesh(emeraldSlabGeo, [
      emeraldFaceMat, // +X facing the nave
      emeraldEdgeMat,
      emeraldEdgeMat,
      emeraldEdgeMat,
      emeraldEdgeMat,
      emeraldEdgeMat
    ]);
    emeraldTabletGroup.add(emeraldSlabMesh);

    // Ornate Brass Easel Cradle resting on the mahogany shelf
    const cradleBaseGeo = new THREE.BoxGeometry(0.16, 0.03, 0.44);
    const cradleBase = new THREE.Mesh(cradleBaseGeo, brassMat);
    cradleBase.position.set(0.02, -0.3, 0);
    emeraldTabletGroup.add(cradleBase);

    const emeraldGlow = new THREE.PointLight('#34d399', 2.4, 3.2);
    emeraldGlow.position.set(0.32, 0.02, 0);
    emeraldTabletGroup.add(emeraldGlow);

    scene.add(emeraldTabletGroup);
    disposables.push(emeraldFaceTex, emeraldFaceMat, emeraldEdgeMat, emeraldSlabGeo, cradleBaseGeo);

    // 6a-2. Seven Hidden Carved Latin Inscription Plaques (Inscriptiones Occultae)
    interface LatinPlaqueRecord {
      mesh: THREE.Mesh;
      mat: THREE.MeshStandardMaterial;
      secret: HiddenLatinSecret;
    }
    const latinPlaqueRecords: LatinPlaqueRecord[] = [];
    const latinPlaqueGeo = new THREE.BoxGeometry(0.92, 0.26, 0.035);
    disposables.push(latinPlaqueGeo);

    HIDDEN_LATIN_SECRETS.forEach((secret) => {
      const pTex = createLatinInscriptionPlaqueTexture(secret.latin);
      const pMat = new THREE.MeshStandardMaterial({
        map: pTex,
        emissive: '#c9a25e',
        emissiveIntensity: 0.08,
        roughness: 0.42,
        metalness: 0.55
      });
      const pMesh = new THREE.Mesh(latinPlaqueGeo, pMat);
      pMesh.position.set(secret.position[0], secret.position[1], secret.position[2]);
      pMesh.rotation.y = secret.rotationY;
      scene.add(pMesh);
      disposables.push(pTex, pMat);
      latinPlaqueRecords.push({ mesh: pMesh, mat: pMat, secret });
    });

    // End Walls (North & South Sanctuary Arches)
    const endWallGeo = new THREE.BoxGeometry(14, 7, 0.6);
    const northWall = new THREE.Mesh(endWallGeo, woodMat);
    northWall.position.set(0, 3.5, -16.2);
    scene.add(northWall);
    const southWall = new THREE.Mesh(endWallGeo, woodMat);
    southWall.position.set(0, 3.5, 16.2);
    scene.add(southWall);
    disposables.push(endWallGeo);

    // 6b. Detailed 3D Victorian Mahogany Side Table, Brass-Horn Gramophone & Open Slatted Crate of 12 Titled Records
    const gramophoneGroup = new THREE.Group();
    gramophoneGroup.position.set(-2.75, 0, 10.6);
    gramophoneGroup.rotation.y = 0.55;

    // Beveled Mahogany Tabletop + Ornate Apron + Brass Inlay Trim + Green Baize Runner + Lower Stretcher Shelf
    const tableTopGeo = new THREE.BoxGeometry(1.68, 0.06, 0.96);
    const tableTop = new THREE.Mesh(tableTopGeo, woodMat);
    tableTop.position.y = 0.89;
    gramophoneGroup.add(tableTop);

    const tableTrimGeo = new THREE.BoxGeometry(1.72, 0.02, 1.0);
    const tableTrim = new THREE.Mesh(tableTrimGeo, brassMat);
    tableTrim.position.y = 0.855;
    gramophoneGroup.add(tableTrim);

    const apronGeo = new THREE.BoxGeometry(1.52, 0.11, 0.82);
    const apron = new THREE.Mesh(apronGeo, woodMat);
    apron.position.y = 0.8;
    gramophoneGroup.add(apron);

    const lowerShelfGeo = new THREE.BoxGeometry(1.44, 0.04, 0.74);
    const lowerShelf = new THREE.Mesh(lowerShelfGeo, woodMat);
    lowerShelf.position.y = 0.24;
    gramophoneGroup.add(lowerShelf);

    const feltMat = new THREE.MeshStandardMaterial({ color: '#193326', roughness: 0.92 });
    const runnerGeo = new THREE.BoxGeometry(1.48, 0.008, 0.74);
    const runner = new THREE.Mesh(runnerGeo, feltMat);
    runner.position.y = 0.925;
    gramophoneGroup.add(runner);

    // Turned Victorian Lathe Spindle Legs
    const legPts = [
      new THREE.Vector2(0.022, 0),
      new THREE.Vector2(0.036, 0.08),
      new THREE.Vector2(0.022, 0.18),
      new THREE.Vector2(0.045, 0.36),
      new THREE.Vector2(0.026, 0.56),
      new THREE.Vector2(0.048, 0.72),
      new THREE.Vector2(0.042, 0.86)
    ];
    const legGeo = new THREE.LatheGeometry(legPts, 16);
    [
      [-0.7, -0.38],
      [0.7, -0.38],
      [-0.7, 0.38],
      [0.7, 0.38]
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, woodMat);
      leg.position.set(lx, 0, lz);
      gramophoneGroup.add(leg);
    });

    // Stepped Victorian Gramophone Mahogany Plinth + Brass Corner Moldings + Side Hand-Crank
    const gramBaseGeo = new THREE.BoxGeometry(0.54, 0.06, 0.54);
    const gramBase = new THREE.Mesh(gramBaseGeo, woodMat);
    gramBase.position.set(-0.34, 0.96, 0);
    gramophoneGroup.add(gramBase);

    const gramBoxGeo = new THREE.BoxGeometry(0.46, 0.2, 0.46);
    const gramBox = new THREE.Mesh(gramBoxGeo, woodMat);
    gramBox.position.set(-0.34, 1.08, 0);
    gramophoneGroup.add(gramBox);

    const gramTopTrimGeo = new THREE.BoxGeometry(0.5, 0.03, 0.5);
    const gramTopTrim = new THREE.Mesh(gramTopTrimGeo, brassMat);
    gramTopTrim.position.set(-0.34, 1.19, 0);
    gramophoneGroup.add(gramTopTrim);

    // Side Brass Winding Crank
    const crankShaftGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.14, 10);
    const crankShaft = new THREE.Mesh(crankShaftGeo, brassMat);
    crankShaft.rotation.z = Math.PI / 2;
    crankShaft.position.set(-0.06, 1.07, 0.05);
    gramophoneGroup.add(crankShaft);
    const crankArmGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.1, 10);
    const crankArm = new THREE.Mesh(crankArmGeo, brassMat);
    crankArm.position.set(0.01, 1.02, 0.05);
    gramophoneGroup.add(crankArm);

    // Knurled Brass Platter Rim + Green Felt + Spinning Glossy 78RPM Shellac Disc + Crimson Label
    const platterRimGeo = new THREE.CylinderGeometry(0.215, 0.22, 0.03, 32);
    const platterRim = new THREE.Mesh(platterRimGeo, brassMat);
    platterRim.position.set(-0.34, 1.22, 0);
    gramophoneGroup.add(platterRim);

    const vinylMat = new THREE.MeshStandardMaterial({
      color: '#0b0b0e',
      roughness: 0.22,
      metalness: 0.42
    });
    const platterGeo = new THREE.CylinderGeometry(0.198, 0.198, 0.016, 32);
    const platterMesh = new THREE.Mesh(platterGeo, vinylMat);
    platterMesh.position.set(-0.34, 1.242, 0);
    const labelGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.019, 24);
    const labelMat = new THREE.MeshStandardMaterial({ color: '#7a1f28', roughness: 0.55 });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    platterMesh.add(labelMesh);
    const spindleGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.04, 10);
    const spindleMesh = new THREE.Mesh(spindleGeo, brassMat);
    spindleMesh.position.y = 0.015;
    platterMesh.add(spindleMesh);
    gramophoneGroup.add(platterMesh);

    // 3D Curved Brass Tonearm & Circular Mica Reproducer Head
    const tonearmGeo = new THREE.CylinderGeometry(0.012, 0.018, 0.26, 12);
    const tonearm3D = new THREE.Mesh(tonearmGeo, brassMat);
    tonearm3D.position.set(-0.23, 1.29, -0.14);
    tonearm3D.rotation.z = 0.92;
    tonearm3D.rotation.y = 0.42;
    gramophoneGroup.add(tonearm3D);
    const reproGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.022, 20);
    const repro3D = new THREE.Mesh(reproGeo, brassMat);
    repro3D.rotation.x = Math.PI / 2;
    repro3D.position.set(-0.22, 1.275, -0.02);
    gramophoneGroup.add(repro3D);

    // Flared Victorian Morning-Glory Brass Acoustic Horn + Supporting Elbow Bracket
    const bracketGeo = new THREE.CylinderGeometry(0.016, 0.022, 0.34, 12);
    const bracket = new THREE.Mesh(bracketGeo, brassMat);
    bracket.position.set(-0.5, 1.32, -0.2);
    bracket.rotation.z = -0.22;
    gramophoneGroup.add(bracket);

    const hornPts = [
      new THREE.Vector2(0.024, 0),
      new THREE.Vector2(0.042, 0.14),
      new THREE.Vector2(0.095, 0.3),
      new THREE.Vector2(0.22, 0.45),
      new THREE.Vector2(0.35, 0.54)
    ];
    const hornGeo = new THREE.LatheGeometry(hornPts, 28);
    const hornMat = new THREE.MeshStandardMaterial({
      color: '#e5c273',
      metalness: 0.88,
      roughness: 0.2,
      side: THREE.DoubleSide
    });
    const hornMesh = new THREE.Mesh(hornGeo, hornMat);
    hornMesh.position.set(-0.46, 1.44, -0.18);
    hornMesh.rotation.x = 0.88;
    hornMesh.rotation.z = -0.35;
    gramophoneGroup.add(hornMesh);

    // Open-Top Slatted Wooden Record Crate (Real Individual Slats & Brass Corner Brackets!)
    const crateCenterX = 0.38;
    const crateBaseY = 0.945;
    const crateFloorGeo = new THREE.BoxGeometry(0.46, 0.024, 0.54);
    const crateFloor = new THREE.Mesh(crateFloorGeo, woodMat);
    crateFloor.position.set(crateCenterX, crateBaseY, 0);
    gramophoneGroup.add(crateFloor);

    const sideSlatGeo = new THREE.BoxGeometry(0.022, 0.06, 0.54);
    const frontSlatGeo = new THREE.BoxGeometry(0.46, 0.06, 0.022);
    const postGeo = new THREE.BoxGeometry(0.036, 0.26, 0.036);
    [0.055, 0.135, 0.215].forEach((sy) => {
      [-0.22, 0.22].forEach((dx) => {
        const slat = new THREE.Mesh(sideSlatGeo, woodMat);
        slat.position.set(crateCenterX + dx, crateBaseY + sy, 0);
        gramophoneGroup.add(slat);
      });
      [-0.26, 0.26].forEach((dz) => {
        const fslat = new THREE.Mesh(frontSlatGeo, woodMat);
        fslat.position.set(crateCenterX, crateBaseY + sy, dz);
        gramophoneGroup.add(fslat);
      });
    });
    [
      [-0.22, -0.26],
      [0.22, -0.26],
      [-0.22, 0.26],
      [0.22, 0.26]
    ].forEach(([dx, dz]) => {
      const post = new THREE.Mesh(postGeo, brassMat);
      post.position.set(crateCenterX + dx, crateBaseY + 0.13, dz);
      gramophoneGroup.add(post);
    });

    // ALL 12 Physical 3D Record Sleeves Standing Inside the Crate with Real Composer Portraits & Titles!
    interface RecordSleeveRecord {
      mesh: THREE.Mesh;
      track: ClassicalTrack;
      baseY: number;
    }
    const recordSleeveRecords: RecordSleeveRecord[] = [];
    const sleeveGeo = new THREE.BoxGeometry(0.36, 0.36, 0.016);
    const sleeveEdgeMat = new THREE.MeshStandardMaterial({ color: '#d8c59e', roughness: 0.78 });
    disposables.push(sleeveGeo, sleeveEdgeMat);

    CLASSICAL_PLAYLIST.forEach((track, i) => {
      const portraitUrl = COMPOSER_PORTRAITS[track.id]?.src || '';
      const coverTex = createRecordSleeveTexture(
        track.title,
        track.composer,
        track.year,
        track.sleeveColor,
        portraitUrl
      );
      const coverMat = new THREE.MeshStandardMaterial({
        map: coverTex,
        roughness: 0.62
      });
      disposables.push(coverTex, coverMat);

      const mats = [
        sleeveEdgeMat,
        sleeveEdgeMat,
        sleeveEdgeMat,
        sleeveEdgeMat,
        coverMat,
        coverMat
      ];
      const sMesh = new THREE.Mesh(sleeveGeo, mats);
      const sz = -0.21 + (i / (CLASSICAL_PLAYLIST.length - 1)) * 0.42;
      const baseY = crateBaseY + 0.195;
      sMesh.position.set(crateCenterX, baseY, sz);
      sMesh.rotation.x = -0.1;
      gramophoneGroup.add(sMesh);
      recordSleeveRecords.push({ mesh: sMesh, track, baseY });
    });

    // Warm Lamp Glow over the Gramophone Table
    const gramLight = new THREE.PointLight('#ffd694', 8, 6.5);
    gramLight.position.set(0, 2.0, 0.2);
    gramophoneGroup.add(gramLight);

    // Click target specifically for the Gramophone body/horn (separate from individual 3D sleeves!)
    const gramHitGeo = new THREE.BoxGeometry(0.75, 1.0, 0.75);
    const gramHitMat = new THREE.MeshBasicMaterial({ visible: false });
    const gramHitMesh = new THREE.Mesh(gramHitGeo, gramHitMat);
    gramHitMesh.position.set(-0.34, 1.35, 0);
    gramophoneGroup.add(gramHitMesh);

    scene.add(gramophoneGroup);
    disposables.push(
      tableTopGeo,
      tableTrimGeo,
      apronGeo,
      lowerShelfGeo,
      feltMat,
      runnerGeo,
      legGeo,
      gramBaseGeo,
      gramBoxGeo,
      gramTopTrimGeo,
      crankShaftGeo,
      crankArmGeo,
      platterRimGeo,
      vinylMat,
      platterGeo,
      labelGeo,
      labelMat,
      spindleGeo,
      tonearmGeo,
      reproGeo,
      bracketGeo,
      hornGeo,
      hornMat,
      crateFloorGeo,
      sideSlatGeo,
      frontSlatGeo,
      postGeo,
      gramHitGeo,
      gramHitMat
    );

    // Grand Official Gungnir Raven Crest Presiding on the North Sanctuary Wall
    const crestTex = texLoader.load(gungnirCrestImg);
    crestTex.colorSpace = THREE.SRGBColorSpace;
    const crestMat = new THREE.MeshStandardMaterial({
      map: crestTex,
      transparent: true,
      roughness: 0.35,
      metalness: 0.45
    });
    const northCrestGeo = new THREE.PlaneGeometry(4.2, 3.65);
    const northCrest = new THREE.Mesh(northCrestGeo, crestMat);
    northCrest.position.set(0, 3.65, -15.82);
    scene.add(northCrest);

    // Subtle Embossed Gungnir Crest Medallions on the Bookcase End-Cap Pilasters
    const endCapCrestGeo = new THREE.PlaneGeometry(0.56, 0.49);
    wingPositions.forEach(({ x, z, facingSign }) => {
      const med = new THREE.Mesh(endCapCrestGeo, crestMat);
      med.position.set(x + facingSign * 0.49, 4.95, z + 2.65);
      med.rotation.y = facingSign === 1 ? Math.PI / 2 : -Math.PI / 2;
      scene.add(med);
    });
    disposables.push(crestTex, crestMat, northCrestGeo, endCapCrestGeo);

    // 7. Soft Blurry Bokeh 3D Golden Dust Motes
    const moteCount = 340;
    const motePos = new Float32Array(moteCount * 3);
    const moteSpeeds = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 11;
      motePos[i * 3 + 1] = 0.5 + Math.random() * 8.2;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 28;
      moteSpeeds[i] = 0.002 + Math.random() * 0.0045;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteTex = createDustMoteTexture();
    const moteMat = new THREE.PointsMaterial({
      map: moteTex,
      color: '#f5dfa0',
      size: 0.14,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);
    disposables.push(moteGeo, moteTex, moteMat);

    // Camera & Input State
    let yaw = 0;
    let pitch = 0.02;
    let isDragging = false;
    let dragMoved = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    const pointerNDC = new THREE.Vector2(0, 0);
    const keys = new Set<string>();

    let hoveredBookRec: BookMeshRecord | null = null;
    let hoveredStarRec: StarNodeRecord | null = null;
    let hoveredSleeveRec: RecordSleeveRecord | null = null;
    let hoveredLatinRec: LatinPlaqueRecord | null = null;
    let isEmeraldHit = false;
    let isKeystoneHit = false;
    let isGramophoneHit = false;

    const raycaster = new THREE.Raycaster();
    const bookMeshes = bookRecords.map((r) => r.mesh);
    const starMeshes = starNodes.map((s) => s.mesh);
    const sleeveMeshes = recordSleeveRecords.map((r) => r.mesh);
    const latinMeshes = latinPlaqueRecords.map((r) => r.mesh);

    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
        keys.add(e.code);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code);

    const onPointerDown = (e: PointerEvent) => {
      if (document.pointerLockElement === renderer.domElement) return;
      isDragging = true;
      dragMoved = false;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (document.pointerLockElement === renderer.domElement) {
        yaw -= e.movementX * 0.0024;
        pitch = Math.max(-1.18, Math.min(1.48, pitch - e.movementY * 0.0024));
        pointerNDC.set(0, 0);
        return;
      }

      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastMouseX;
        const dy = e.clientY - lastMouseY;
        if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
        yaw -= dx * 0.0045;
        pitch = Math.max(-1.18, Math.min(1.48, pitch + dy * 0.0042));
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onClick = () => {
      if (dragMoved) return;
      if (isEmeraldHit) {
        soundEngine.playSolveChord();
        setShowEmeraldTablet(true);
        return;
      }
      if (hoveredLatinRec) {
        soundEngine.playPageTurn();
        setActiveLatinSecret(hoveredLatinRec.secret);
        return;
      }
      if (hoveredBookRec) {
        soundEngine.playPageTurn();
        callbacksRef.current.onOpenBook(hoveredBookRec.book, 0);
        return;
      }
      if (hoveredStarRec) {
        soundEngine.playSolveChord();
        setShowStarSecret(false);
        setActiveConstellation(hoveredStarRec.constellation);
        return;
      }
      if (hoveredSleeveRec) {
        soundEngine.playPageTurn();
        setInspectedRecordTrack(hoveredSleeveRec.track);
        setShowGramophone(true);
        return;
      }
      if (isGramophoneHit) {
        soundEngine.playClick();
        setInspectedRecordTrack(null);
        setShowGramophone(true);
        return;
      }
      if (isKeystoneHit) {
        soundEngine.playSolveChord();
        callbacksRef.current.onDiscoverMosaicKey();
      }
    };

    const onPointerLockChange = () => {
      setPointerLocked(document.pointerLockElement === renderer.domElement);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize);
    document.addEventListener('pointerlockchange', onPointerLockChange);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('click', onClick);

    let animId = 0;
    let clock = 0;
    let walkBob = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      clock += 0.016;

      // Movement (Arrow Keys or WASD)
      const speed = 0.095;
      const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
      const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      let moved = false;

      if (keys.has('ArrowUp') || keys.has('KeyW')) {
        camera.position.addScaledVector(forward, speed);
        moved = true;
      }
      if (keys.has('ArrowDown') || keys.has('KeyS')) {
        camera.position.addScaledVector(forward, -speed);
        moved = true;
      }
      if (keys.has('ArrowLeft') || keys.has('KeyA')) {
        camera.position.addScaledVector(right, -speed);
        moved = true;
      }
      if (keys.has('ArrowRight') || keys.has('KeyD')) {
        camera.position.addScaledVector(right, speed);
        moved = true;
      }

      // Collision bounds inside the Grand Nave
      camera.position.x = Math.max(-4.35, Math.min(4.35, camera.position.x));
      camera.position.z = Math.max(-14.2, Math.min(14.5, camera.position.z));

      if (moved) {
        walkBob += 0.16;
        camera.position.y = 1.75 + Math.sin(walkBob) * 0.032;
      } else {
        camera.position.y += (1.75 - camera.position.y) * 0.1;
      }

      camera.rotation.y = yaw;
      camera.rotation.x = pitch;

      // Update Zone Label
      if (pitch > 0.62) {
        setCurrentZone('Celestial Dome Ceiling • Search the Stars');
      } else if (camera.position.z > 9) {
        setCurrentZone('Sanctum Threshold • Two Pillars');
      } else if (camera.position.z > 1.5) {
        setCurrentZone(
          camera.position.x < 0 ? 'Norse & Eddic Wing' : 'Eastern & Dharmic Wing'
        );
      } else if (camera.position.z > -5.5) {
        setCurrentZone(
          camera.position.x < 0
            ? 'Hermetic & Alchemical Wing'
            : 'Egyptian & Gnostic Wing'
        );
      } else {
        setCurrentZone(
          camera.position.x < 0
            ? 'Kabbalah & Western Esotericism'
            : 'Sacred Geometry & Astronomy'
        );
      }

      // Subtle Candlelight Flicker
      chandelierLights.forEach((l, i) => {
        l.intensity = 21 + Math.sin(clock * 4.5 + i * 2.1) * 1.6;
      });

      // Gently float bokeh dust motes organically upward & rotate Solar/Lunar Pillar Crowns
      const posAttr = moteGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        let py = posAttr.getY(i) + moteSpeeds[i];
        if (py > 8.8) py = 0.4;
        posAttr.setY(i, py);
        posAttr.setX(i, posAttr.getX(i) + Math.sin(clock * 0.7 + i) * 0.0012);
      }
      posAttr.needsUpdate = true;
      sunCrown.rotation.z = clock * 0.18;
      moonCrown.rotation.y = clock * 0.22;
      if (classicalPlayer.isPlaying()) {
        platterMesh.rotation.y += 0.06;
      }

      // Raycast Books, Hidden Ceiling Stars, and Floor Keystone
      raycaster.setFromCamera(pointerNDC, camera);

      const bookHits = raycaster.intersectObjects(bookMeshes, false);
      const nextBook =
        bookHits.length > 0 && bookHits[0].distance < 7.5
          ? bookRecords.find((r) => r.mesh === bookHits[0].object) || null
          : null;

      if (nextBook !== hoveredBookRec) {
        hoveredBookRec = nextBook;
        setHoveredBook(nextBook ? nextBook.book : null);
        if (nextBook) soundEngine.playClick();
      }

      // Smooth 3D Slide-Out Animation on Hovered Book
      for (const rec of bookRecords) {
        const targetX =
          rec === hoveredBookRec ? rec.baseX + rec.pullDir * 0.22 : rec.baseX;
        rec.mesh.position.x += (targetX - rec.mesh.position.x) * 0.16;
      }

      // Raycast Hidden Ceiling Stars (only when looking upward)
      let nextStar: StarNodeRecord | null = null;
      if (pitch > 0.25) {
        const starHits = raycaster.intersectObjects(starMeshes, false);
        if (starHits.length > 0) {
          nextStar = starNodes.find((s) => s.mesh === starHits[0].object) || null;
        }
      }
      if (nextStar !== hoveredStarRec) {
        hoveredStarRec = nextStar;
        setHoveredStar(nextStar ? nextStar.constellation : null);
        if (nextStar) soundEngine.playClick();
      }

      for (const s of starNodes) {
        const active = s === hoveredStarRec;
        const sm = s.mesh.material as THREE.MeshBasicMaterial;
        const hm = s.halo.material as THREE.MeshBasicMaterial;
        sm.opacity += ((active ? 0.95 : 0.1) - sm.opacity) * 0.15;
        hm.opacity += ((active ? 0.85 : 0.0) - hm.opacity) * 0.15;
      }

      // Raycast Mosaic Keystone & Victorian Gramophone Table
      const keyHits = raycaster.intersectObject(keystoneMesh, false);
      const hitKey = keyHits.length > 0 && keyHits[0].distance < 5.5;
      if (hitKey !== isKeystoneHit) {
        isKeystoneHit = hitKey;
        setHoveredKeystone(hitKey);
      }

      // Raycast Individual 3D Record Sleeves in the Slatted Crate (lifts sleeve upward on hover!)
      const sleeveHits = raycaster.intersectObjects(sleeveMeshes, false);
      const nextSleeve =
        sleeveHits.length > 0 && sleeveHits[0].distance < 6.0
          ? recordSleeveRecords.find((r) => r.mesh === sleeveHits[0].object) || null
          : null;

      if (nextSleeve !== hoveredSleeveRec) {
        hoveredSleeveRec = nextSleeve;
        setHoveredRecordTrack(nextSleeve ? nextSleeve.track : null);
        if (nextSleeve) soundEngine.playClick();
      }

      for (const srec of recordSleeveRecords) {
        const targetY = srec === hoveredSleeveRec ? srec.baseY + 0.16 : srec.baseY;
        srec.mesh.position.y += (targetY - srec.mesh.position.y) * 0.18;
      }

      const gramHits = raycaster.intersectObject(gramHitMesh, false);
      const hitGram = !nextSleeve && gramHits.length > 0 && gramHits[0].distance < 7.0;
      if (hitGram !== isGramophoneHit) {
        isGramophoneHit = hitGram;
        setHoveredGramophone(hitGram);
      }

      // Raycast 3D Emerald Tablet of Thoth Replica on the Hermetic Bookshelf
      const emeraldHits = raycaster.intersectObject(emeraldSlabMesh, false);
      const hitEmerald = emeraldHits.length > 0 && emeraldHits[0].distance < 7.5;
      if (hitEmerald !== isEmeraldHit) {
        isEmeraldHit = hitEmerald;
        setHoveredEmeraldTablet(hitEmerald);
        if (hitEmerald) soundEngine.playClick();
      }
      const targetEmeraldX = isEmeraldHit ? emeraldBaseX + 0.18 : emeraldBaseX;
      emeraldTabletGroup.position.x += (targetEmeraldX - emeraldTabletGroup.position.x) * 0.16;
      emeraldGlow.intensity = isEmeraldHit
        ? 4.2
        : 2.2 + Math.sin(clock * 2.2) * 0.45;

      // Raycast Hidden Carved Latin Inscription Plaques
      const latinHits = raycaster.intersectObjects(latinMeshes, false);
      const nextLatin =
        latinHits.length > 0 && latinHits[0].distance < 7.0
          ? latinPlaqueRecords.find((r) => r.mesh === latinHits[0].object) || null
          : null;
      if (nextLatin !== hoveredLatinRec) {
        hoveredLatinRec = nextLatin;
        setHoveredLatinSecret(nextLatin ? nextLatin.secret : null);
        if (nextLatin) soundEngine.playClick();
      }
      for (const lrec of latinPlaqueRecords) {
        const targetGlow = lrec === hoveredLatinRec ? 0.58 : 0.08;
        lrec.mat.emissiveIntensity += (targetGlow - lrec.mat.emissiveIntensity) * 0.15;
      }

      renderer.domElement.style.cursor =
        hoveredBookRec ||
        hoveredStarRec ||
        hoveredSleeveRec ||
        hoveredLatinRec ||
        isEmeraldHit ||
        isKeystoneHit ||
        isGramophoneHit
          ? 'pointer'
          : isDragging
          ? 'grabbing'
          : 'grab';

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('click', onClick);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const togglePointerLock = () => {
    const canvas = containerRef.current?.querySelector('canvas');
    if (!canvas) return;
    if (document.pointerLockElement === canvas) {
      document.exitPointerLock();
    } else {
      void canvas.requestPointerLock?.();
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-void">
      {/* Three.js 3D Walkable Library Canvas */}
      <div ref={containerRef} className="h-full w-full" />

      {/* Center Reticle (visible during Pointer Lock) */}
      {pointerLocked && (
        <div className="pointer-events-none fixed left-1/2 top-1/2 z-30 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/80 bg-gold/40" />
      )}

      {/* Minimal Top Zone Whisper */}
      <div className="pointer-events-none absolute left-1/2 top-4 z-20 -translate-x-1/2 rounded-full border border-brass/30 bg-obsidian/70 px-5 py-1.5 text-center backdrop-blur-md">
        <div className="font-serif text-xs tracking-[0.22em] text-gold uppercase">
          {currentZone}
        </div>
        <div className="text-[10px] text-vellum/60">
          Arrow Keys / WASD to Walk • Drag Mouse to Look Around &amp; Upward
        </div>
      </div>

      {/* Subtle Optional Pointer-Lock Toggle */}
      <button
        type="button"
        onClick={togglePointerLock}
        className="absolute right-5 top-4 z-20 flex items-center gap-1.5 rounded-full border border-brass/35 bg-obsidian/75 px-3 py-1.5 text-[11px] text-vellum/80 backdrop-blur-md transition hover:border-gold hover:text-gold"
        title="Toggle First-Person Mouse Lock (Esc to release)"
      >
        <Crosshair className="h-3.5 w-3.5" />
        {pointerLocked ? 'FPS Lock: ON' : 'Free Look'}
      </button>

      {/* Hovered 3D Emerald Tablet of Thoth Replica Tooltip */}
      {hoveredEmeraldTablet && (
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-emerald-400/75 bg-[#041f16]/95 px-6 py-3 text-center shadow-[0_12px_45px_rgba(16,185,129,0.35)] backdrop-blur-md">
          <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-emerald-300">
            Carved Emerald Relic Replica • Click to Lift &amp; Inspect
          </div>
          <div className="mt-0.5 font-serif text-lg font-bold text-gold">
            Tabula Smaragdina — The Emerald Tablet of Thoth
          </div>
          <div className="text-xs italic text-emerald-100/80">
            Latin Obverse, Reverse Hermetic Seal &amp; Isaac Newton’s 1680 Translation
          </div>
        </div>
      )}

      {/* Hovered Hidden Latin Inscription Plaque Tooltip */}
      {hoveredLatinSecret && !hoveredEmeraldTablet && (
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-gold/65 bg-obsidian/92 px-5 py-2.5 text-center shadow-[0_0_30px_rgba(232,196,118,0.3)] backdrop-blur-md">
          <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-aether">
            ✦ Hidden Latin Epigraph • Click to Translate &amp; Archive
          </div>
          <div className="mt-0.5 font-serif text-base font-bold tracking-wider text-gold">
            {hoveredLatinSecret.latin}
          </div>
          <div className="text-[11px] text-vellum/75">
            {discoveredLatinSecrets.includes(hoveredLatinSecret.id)
              ? `Decoded: “${hoveredLatinSecret.translation}”`
              : hoveredLatinSecret.locationName}
          </div>
        </div>
      )}

      {/* Hovered 3D Book Floating Inspection Strip */}
      {hoveredBook && !hoveredEmeraldTablet && !hoveredLatinSecret && (
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-gold/55 bg-obsidian/92 px-6 py-3 text-center shadow-[0_12px_40px_rgba(0,0,0,0.9)] backdrop-blur-md">
          <div className="text-[10px] uppercase tracking-[0.22em] text-aether">
            {hoveredBook.tradition} • Click to Lift onto Lectern
          </div>
          <div className="mt-0.5 font-serif text-lg font-bold text-gold">
            {hoveredBook.title}
          </div>
          <div className="text-xs text-vellum/75">
            {hoveredBook.author} ({hoveredBook.year})
          </div>
        </div>
      )}

      {/* Hovered Hidden Ceiling Star Glint Tooltip */}
      {hoveredStar && !hoveredBook && (
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-full border border-aether/60 bg-obsidian/90 px-5 py-2 text-xs text-aether shadow-[0_0_25px_rgba(88,180,209,0.4)] backdrop-blur-md">
          ✦ Hidden Star Discovered — Click to Unveil
        </div>
      )}

      {/* Hovered Hidden Mosaic Floor Keystone Tooltip */}
      {hoveredKeystone && !hoveredBook && !hoveredStar && (
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-full border border-gold/70 bg-obsidian/90 px-5 py-2 text-xs font-mono text-gold shadow-[0_0_25px_rgba(232,196,118,0.45)] backdrop-blur-md">
          {hasMosaicKey
            ? '✦ Mosaic Keystone I Already Unsealed'
            : '✦ Click to Unseal the Hidden Mosaic Keystone'}
        </div>
      )}

      {/* Hovered Individual 3D Record Sleeve Tooltip */}
      {hoveredRecordTrack && !hoveredBook && !hoveredStar && (
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-gold/70 bg-obsidian/92 px-5 py-2.5 text-center shadow-2xl backdrop-blur-md">
          <div className="text-[10px] uppercase tracking-[0.22em] text-aether">
            78 RPM Shellac Record • Click to Grab &amp; Inspect Album
          </div>
          <div className="font-serif text-base font-bold text-gold">
            {hoveredRecordTrack.title}
          </div>
          <div className="text-xs text-vellum/80">
            {hoveredRecordTrack.composer} ({hoveredRecordTrack.year})
          </div>
        </div>
      )}

      {/* Hovered Victorian Gramophone Tooltip */}
      {hoveredGramophone && !hoveredRecordTrack && !hoveredBook && !hoveredStar && (
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-gold/65 bg-obsidian/92 px-5 py-2.5 text-center shadow-2xl backdrop-blur-md">
          <div className="text-[10px] uppercase tracking-[0.22em] text-aether">
            Victorian Acoustic Phonograph &amp; Record Crate
          </div>
          <div className="font-serif text-sm font-bold text-gold">
            {nowPlayingTitle
              ? `Now Playing: ${nowPlayingTitle} — Click to Control Gramophone`
              : 'Click to Open Gramophone & Browse All 12 Records'}
          </div>
        </div>
      )}

      {/* Victorian Gramophone & Wooden Record Crate Modal */}
      {showGramophone && (
        <GramophoneModal
          initialInspectedTrack={inspectedRecordTrack}
          onClose={() => {
            setShowGramophone(false);
            setInspectedRecordTrack(null);
          }}
          onTrackStateChange={(playing, title) =>
            setNowPlayingTitle(playing ? title : null)
          }
        />
      )}

      {/* Carved 3D Emerald Tablet of Thoth Replica Modal */}
      {showEmeraldTablet && (
        <EmeraldTabletModal
          onClose={() => setShowEmeraldTablet(false)}
          onPinToGrimoire={onPinToGrimoire}
          onOpenLatinCourse={onOpenLatinCourse}
        />
      )}

      {/* Hidden Latin Inscription Decoder Modal */}
      {activeLatinSecret && (
        <HiddenLatinModal
          secret={activeLatinSecret}
          alreadyDiscovered={discoveredLatinSecrets.includes(activeLatinSecret.id)}
          onDecoded={onDiscoverLatinSecret}
          onClose={() => setActiveLatinSecret(null)}
          onPinToGrimoire={onPinToGrimoire}
          onOpenLatinCourse={onOpenLatinCourse}
        />
      )}

      {/* Hidden Constellation Lore Modal (When a Hidden Ceiling Star is Clicked) */}
      {activeConstellation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-gold/50 bg-obsidian/95 p-6 shadow-[0_0_60px_rgba(88,180,209,0.25)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-aether">
                  Hidden Celestial Fresco Lore • {activeConstellation.tradition}
                </div>
                <h3 className="mt-1 font-serif text-3xl font-bold text-gold">
                  {activeConstellation.name}
                </h3>
                <p className="text-xs italic text-brass">
                  {activeConstellation.latinTitle} • Key Star: {activeConstellation.keyStar}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveConstellation(null)}
                className="rounded-lg border border-brass/30 p-1.5 text-vellum hover:border-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 font-serif text-sm leading-relaxed text-parchment/90">
              {activeConstellation.lore}
            </p>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSolveChord();
                  setShowStarSecret((v) => !v);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-aether/50 bg-aether/15 py-2 text-xs font-bold uppercase tracking-wider text-aether hover:bg-aether/25"
              >
                <Sparkles className="h-4 w-4" />
                {showStarSecret ? 'Conceal Inner Star Mystery' : 'Unveil Inner Star Mystery'}
              </button>
              {showStarSecret && (
                <div className="mt-3 rounded-xl border border-gold/45 bg-gold/10 p-3.5 font-serif text-xs leading-relaxed text-gold">
                  {activeConstellation.hiddenSecret}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onPinToGrimoire(
                  `Ceiling Star Lore: ${activeConstellation.name}`,
                  `${activeConstellation.lore} ${activeConstellation.hiddenSecret}`,
                  activeConstellation.id
                );
              }}
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border border-brass/40 bg-void py-2 text-xs font-semibold text-gold hover:border-gold"
            >
              <Highlighter className="h-3.5 w-3.5" /> Pin Star Lore to Grimoire
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
