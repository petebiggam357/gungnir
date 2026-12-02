import React, { useState } from 'react';
import { BookOpen, KeyRound, Sparkles } from 'lucide-react';
import sanctumGateImg from '../assets/art/sanctum-gate.jpg';
import { soundEngine } from '../audio/SoundEngine';
import { DoubleHeadedRavenLogo } from './fx/DoubleHeadedRavenLogo';

interface Props {
  solvedCount: number;
  libraryUnlocked: boolean;
  secretDiscoveredCount: number;
  councilUnlocked: boolean;
  onBeginTrials: () => void;
  onEnterLibrary: () => void;
  onDiscoverSanctumKey: () => void;
  onEnterCouncil: () => void;
}

export const SanctumGate: React.FC<Props> = ({
  solvedCount,
  libraryUnlocked,
  secretDiscoveredCount,
  councilUnlocked,
  onBeginTrials,
  onEnterLibrary,
  onDiscoverSanctumKey,
  onEnterCouncil
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  return (
    <div
      onMouseMove={handleMove}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#050609]"
    >
      {/* Full-Bleed Atmospheric Sanctum Gate Backdrop with Smooth Parallax */}
      <img
        src={sanctumGateImg}
        alt="The Sanctum Threshold of Gungnir"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-transform duration-700 ease-out"
        style={{
          transform: `scale(1.08) translate3d(${(-parallax.x * 1.4).toFixed(2)}%, ${(-parallax.y * 1.1).toFixed(2)}%, 0)`
        }}
      />

      {/* Deep Cinematic Chiaroscuro Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(10,12,18,0.22) 0%, rgba(5,6,9,0.78) 62%, rgba(4,5,8,0.97) 100%)'
        }}
      />

      {/* Architectural Burnished-Gold Hairline Border Frame */}
      <div className="pointer-events-none absolute inset-5 border border-brass/25 sm:inset-8">
        <div className="absolute -left-px -top-px h-6 w-6 border-l-2 border-t-2 border-gold/70" />
        <div className="absolute -right-px -top-px h-6 w-6 border-r-2 border-t-2 border-gold/70" />
        <div className="absolute -bottom-px -left-px h-6 w-6 border-b-2 border-l-2 border-gold/70" />
        <div className="absolute -bottom-px -right-px h-6 w-6 border-b-2 border-r-2 border-gold/70" />
      </div>

      {/* Subtle Checkered Mosaic Threshold Floor */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 opacity-25"
        style={{
          backgroundImage: 'repeating-conic-gradient(#e4d5b7 0% 25%, #050609 0% 50%)',
          backgroundSize: '42px 42px',
          transform: 'perspective(480px) rotateX(48deg)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, black 25%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 25%, transparent 100%)'
        }}
      />

      {/* Center Minimalist AAA Composition (No Cluttered Box/Card) */}
      <div className="relative z-20 flex max-w-2xl flex-col items-center px-6 text-center">
        {/* Floating Double-Headed Raven Emblem */}
        <div className="mb-3 transition-transform duration-500 hover:scale-105">
          <DoubleHeadedRavenLogo
            className="h-32 w-32 drop-shadow-[0_0_32px_rgba(232,196,118,0.4)] sm:h-36 sm:w-36"
            secretAwakened={councilUnlocked || secretDiscoveredCount > 0}
            onSecretEyeClick={() => {
              soundEngine.playClick();
              onDiscoverSanctumKey();
            }}
          />
        </div>

        {/* Fine Hairline Subtitle */}
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.38em] text-brass/90">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-brass/70" />
          <span>Arcane Observatory &amp; Mystery Library</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-brass/70" />
        </div>

        {/* Monumental Engraved Title */}
        <h1 className="mt-3 font-serif text-6xl font-normal tracking-[0.26em] text-gold drop-shadow-[0_6px_30px_rgba(0,0,0,0.95)] sm:text-7xl">
          GUNGNIR
        </h1>

        <p className="mt-4 max-w-lg font-serif text-base italic leading-relaxed text-vellum/85">
          Walk the candlelit nave, gaze into the painted heavens, and unseal thirty-three
          ancient mysteries guarded between the Two Pillars.
        </p>

        {/* Minimalist Seal Counter */}
        <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.28em] text-brass/80">
          Seals Unbound &nbsp;·&nbsp;{' '}
          <span className="text-gold">{solvedCount} / 33</span>
        </div>

        {/* Clean Gilded Hairline Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.startAmbientDrone();
              soundEngine.playClick();
              onBeginTrials();
            }}
            className="group flex items-center gap-2.5 border border-gold/80 bg-gold/10 px-7 py-3 text-xs font-bold uppercase tracking-[0.22em] text-gold backdrop-blur-sm transition-all duration-300 hover:bg-gold hover:text-obsidian hover:shadow-[0_0_35px_rgba(232,196,118,0.45)]"
          >
            <KeyRound className="h-4 w-4" />
            {solvedCount === 0 ? 'Step to the Threshold' : `Resume Trials (${solvedCount}/33)`}
          </button>

          {libraryUnlocked && (
            <button
              type="button"
              onClick={() => {
                soundEngine.startAmbientDrone();
                soundEngine.playClick();
                onEnterLibrary();
              }}
              className="flex items-center gap-2.5 border border-aether/70 bg-aether/10 px-7 py-3 text-xs font-bold uppercase tracking-[0.22em] text-aether backdrop-blur-sm transition-all duration-300 hover:bg-aether hover:text-obsidian hover:shadow-[0_0_30px_rgba(88,180,209,0.4)]"
            >
              <BookOpen className="h-4 w-4" /> Enter 3D Library
            </button>
          )}

          {councilUnlocked && (
            <button
              type="button"
              onClick={() => {
                soundEngine.startAmbientDrone();
                soundEngine.playSolveChord();
                onEnterCouncil();
              }}
              className="flex items-center gap-2 border border-crimson/80 bg-crimson/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-gold backdrop-blur-sm transition-all duration-300 hover:bg-crimson/45"
            >
              <Sparkles className="h-4 w-4" /> Council of Godheads
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
