import React, { useEffect, useRef } from 'react';
import { BookOpen, KeyRound, Sparkles } from 'lucide-react';
import sanctumSceneImg from '../assets/art/sanctum-scene.webp';
import sanctumMidImg from '../assets/art/sanctum-mid.webp';
import sanctumNearImg from '../assets/art/sanctum-near.webp';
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
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
      targetX = nx;
      targetY = ny;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      el.style.setProperty('--mx', curX.toFixed(4));
      el.style.setProperty('--my', curY.toFixed(4));
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="nb-cover-stage relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-[#0b0d14]"
      style={{ '--mx': 0, '--my': 0 } as React.CSSProperties}
    >
      {/* Plane 1 (z-scene): Full-Bleed Candlelit Cathedral-Library Nave with 110% x 112% Overscan */}
      <img
        src={sanctumSceneImg}
        alt="The Sanctum Threshold of Gungnir"
        className="nb-plane pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[112%] w-[110%] max-w-none object-cover object-center"
        style={{
          transform:
            'translate3d(calc(-50% + var(--mx) * -14px), calc(-50% + var(--my) * -10px), 0)'
        }}
      />

      {/* Subtle Upper Vault Contrast Scrim for Monumental Display Title */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[44%]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11,13,20,0.78) 0%, rgba(11,13,20,0.42) 58%, rgba(11,13,20,0) 100%)'
        }}
      />

      {/* Plane 2 (z-index: 2): Quiet Upper Copy Pocket — Official Crest & Monumental GUNGNIR Display Title */}
      <header className="relative z-[2] flex flex-col items-center px-6 pt-7 text-center sm:pt-9">
        <div className="transition-transform duration-300 hover:scale-105">
          <DoubleHeadedRavenLogo
            className="h-24 w-24 drop-shadow-[0_6px_26px_rgba(11,13,20,0.9)] sm:h-28 sm:w-28"
            secretAwakened={councilUnlocked || secretDiscoveredCount > 0}
            onSecretEyeClick={() => {
              soundEngine.playClick();
              onDiscoverSanctumKey();
            }}
          />
        </div>
        <h1
          className="mt-1 font-serif font-normal tracking-[0.26em] text-[#e6c373] drop-shadow-[0_6px_28px_rgba(7,8,13,0.96)]"
          style={{ fontSize: 'clamp(2.8rem, 6.2vw, 5.1rem)', lineHeight: 1.04 }}
        >
          GUNGNIR
        </h1>
      </header>

      {/* Plane 3 (z-mid): Reference-Chained Sculptural Brass Armillary Cutout */}
      <img
        src={sanctumMidImg}
        alt=""
        aria-hidden="true"
        className="nb-plane pointer-events-none absolute left-1/2 top-1/2 z-[3] h-[108%] w-[106%] max-w-none object-cover object-center"
        style={{
          transform:
            'translate3d(calc(-50% + var(--mx) * -26px), calc(-50% + var(--my) * -18px), 0)'
        }}
      />

      {/* Plane 4 (z-near): Outer Carved Basalt Archway Pillars & Antique Brass Spandrel Rails */}
      <img
        src={sanctumNearImg}
        alt=""
        aria-hidden="true"
        className="nb-plane pointer-events-none absolute left-1/2 top-1/2 z-[4] h-[112%] w-[110%] max-w-none object-cover object-center"
        style={{
          transform:
            'translate3d(calc(-50% + var(--mx) * -38px), calc(-50% + var(--my) * -24px), 0)'
        }}
      />

      {/* Plane 5 (.cover-scrim): Grounded Dark Gradient Scrim for WCAG AA Legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[44%]"
        style={{
          background:
            'linear-gradient(to top, rgba(11,13,20,0.96) 0%, rgba(11,13,20,0.84) 48%, rgba(11,13,20,0) 100%)'
        }}
      />

      {/* Plane 6 (.cover-footer): Concise Subtitle, Seal Counter & Primary Action */}
      <footer className="relative z-[6] flex w-full max-w-2xl flex-col items-center px-6 pb-24 text-center">
        <p className="max-w-xl font-serif text-base leading-relaxed text-[#efe5cc] drop-shadow-[0_2px_10px_rgba(7,8,13,0.95)]">
          Unseal thirty-three ancient trials to enter the candlelit 3D library, Latin academy, and vaulted archives.
        </p>

        <div className="mt-3 font-mono text-xs uppercase tracking-[0.24em] text-[#d5b56e]">
          Seals Unbound &middot; <span className="font-bold text-[#f3dca0]">{solvedCount} / 33</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.startAmbientDrone();
              soundEngine.playClick();
              onBeginTrials();
            }}
            className="flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#c9a25e] to-[#e6c373] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0b0d14] shadow-[0_8px_28px_rgba(11,13,20,0.75)] transition-[filter,transform] duration-200 hover:-translate-y-0.5 hover:brightness-110"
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
              className="flex items-center gap-2.5 rounded-lg border border-[#5cb8d4]/75 bg-[#0b0d14]/85 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8fd6ec] backdrop-blur-sm transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#5cb8d4] hover:text-[#0b0d14]"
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
              className="flex items-center gap-2 rounded-lg border border-crimson/80 bg-[#0b0d14]/85 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#e6c373] backdrop-blur-sm transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-crimson/45"
            >
              <Sparkles className="h-4 w-4" /> Council of Godheads
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
