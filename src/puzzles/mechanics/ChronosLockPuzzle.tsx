import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { PuzzleConfig } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  config: PuzzleConfig;
  onSolve: () => void;
  onError: () => void;
}

export const ChronosLockPuzzle: React.FC<Props> = ({ config, onSolve, onError }) => {
  const tumblers = config.tumblers || [];
  const [indices, setIndices] = useState<number[]>(tumblers.map(() => 0));

  const stepTumbler = (idx: number, delta: number) => {
    soundEngine.playClick();
    setIndices((prev) =>
      prev.map((val, i) => {
        if (i !== idx) return val;
        const len = tumblers[idx].choices.length;
        return (val + delta + len) % len;
      })
    );
  };

  const unlock = () => {
    const ok = tumblers.every((t, i) => indices[i] === t.targetIndex);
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
      <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
        {tumblers.map((t, idx) => (
          <div
            key={t.id}
            className="flex flex-col items-center justify-between rounded-xl border border-brass/40 bg-obsidian/90 p-3 text-center shadow-inner"
          >
            <span className="text-[11px] uppercase tracking-wider text-brass/85">{t.label}</span>
            <button
              type="button"
              onClick={() => stepTumbler(idx, -1)}
              className="my-1 rounded p-1 text-brass hover:bg-brass/15 hover:text-gold"
              aria-label={`Previous ${t.label}`}
            >
              <ChevronUp className="h-5 w-5" />
            </button>
            <div className="min-h-[2.5rem] flex items-center justify-center font-serif text-sm font-bold text-parchment">
              {t.choices[indices[idx]]}
            </div>
            <button
              type="button"
              onClick={() => stepTumbler(idx, 1)}
              className="my-1 rounded p-1 text-brass hover:bg-brass/15 hover:text-gold"
              aria-label={`Next ${t.label}`}
            >
              <ChevronDown className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={unlock}
        className="rounded-lg bg-gradient-to-r from-brass to-gold px-6 py-2 text-sm font-bold text-obsidian shadow-lg transition hover:brightness-110"
      >
        Engage Mechanism
      </button>
    </div>
  );
};
