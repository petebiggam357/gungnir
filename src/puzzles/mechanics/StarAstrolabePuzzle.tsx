import React, { useState } from 'react';
import { PuzzleConfig } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  config: PuzzleConfig;
  onSolve: () => void;
  onError: () => void;
}

export const StarAstrolabePuzzle: React.FC<Props> = ({ config, onSolve, onError }) => {
  const rings = config.rings || [];
  const [selected, setSelected] = useState<number[]>(rings.map(() => 0));

  const cycleRing = (idx: number) => {
    soundEngine.playClick();
    setSelected((prev) =>
      prev.map((val, i) => (i === idx ? (val + 1) % rings[idx].options.length : val))
    );
  };

  const alignStars = () => {
    const ok = rings.every((r, i) => selected[i] === r.targetIndex);
    if (ok) {
      soundEngine.playSolveChord();
      onSolve();
    } else {
      soundEngine.playError();
      onError();
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Animated Concentric Astrolabe Visual */}
      <div className="relative flex h-56 w-56 items-center justify-center">
        <svg viewBox="0 0 220 220" className="h-full w-full">
          {rings.map((ring, i) => {
            const radius = 92 - i * 24;
            const angle = selected[i] * 120;
            return (
              <g
                key={ring.id}
                style={{
                  transform: `rotate(${angle}deg)`,
                  transformOrigin: '110px 110px',
                  transition: 'transform 450ms ease-out'
                }}
              >
                <circle
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  stroke={i === 0 ? '#c9a25e' : i === 1 ? '#58b4d1' : '#e8c476'}
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <circle cx="110" cy={110 - radius} r="5" fill="#e8c476" />
              </g>
            );
          })}
          <circle cx="110" cy="110" r="10" fill="#e8c476" opacity="0.85" />
        </svg>
      </div>

      {/* Ring Selectors */}
      <div className="grid w-full max-w-md gap-2.5">
        {rings.map((ring, idx) => (
          <button
            key={ring.id}
            type="button"
            onClick={() => cycleRing(idx)}
            className="flex items-center justify-between rounded-lg border border-brass/40 bg-obsidian/90 px-4 py-2.5 text-left transition hover:border-gold"
          >
            <span className="text-xs uppercase tracking-wider text-brass">{ring.label}</span>
            <span className="font-serif text-sm font-semibold text-gold">
              {ring.options[selected[idx]]} ↻
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={alignStars}
        className="rounded-lg bg-gradient-to-r from-brass to-gold px-6 py-2 text-sm font-bold text-obsidian shadow-lg transition hover:brightness-110"
      >
        Lock Celestial Alignment
      </button>
    </div>
  );
};
