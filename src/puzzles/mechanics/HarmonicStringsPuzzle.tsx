import React, { useState } from 'react';
import { PuzzleConfig } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  config: PuzzleConfig;
  onSolve: () => void;
  onError: () => void;
}

export const HarmonicStringsPuzzle: React.FC<Props> = ({ config, onSolve, onError }) => {
  const labels = config.stringLabels || ['String I', 'String II', 'String III', 'String IV'];
  const targets = config.targetRatios || [2.0, 1.5, 1.33, 1.0];
  const [values, setValues] = useState<number[]>(labels.map(() => 1.0));

  const updateVal = (idx: number, val: number) => {
    setValues((prev) => prev.map((v, i) => (i === idx ? val : v)));
  };

  const checkHarmonics = () => {
    const ok = targets.every((t, i) => Math.abs(values[i] - t) < 0.04);
    if (ok) {
      soundEngine.playSolveChord();
      onSolve();
    } else {
      soundEngine.playError();
      onError();
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="w-full space-y-3 rounded-xl border border-brass/40 bg-obsidian/90 p-4">
        {labels.map((label, idx) => {
          const val = values[idx];
          const aligned = Math.abs(val - targets[idx]) < 0.04;
          return (
            <div key={label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-parchment">{label}</span>
                <span className={`font-mono font-bold ${aligned ? 'text-aether' : 'text-gold'}`}>
                  {val.toFixed(2)}×
                </span>
              </div>
              {/* Animated Vibrating String Visual */}
              <div className="relative h-4 w-full overflow-hidden rounded bg-void/80">
                <svg viewBox="0 0 200 16" className="h-full w-full">
                  <path
                    d={`M 0 8 Q 50 ${8 - (val - 0.8) * 5} 100 8 T 200 8`}
                    fill="none"
                    stroke={aligned ? '#58b4d1' : '#c9a25e'}
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <input
                type="range"
                min="1.00"
                max="2.00"
                step="0.01"
                value={val}
                onChange={(e) => updateVal(idx, Number.parseFloat(e.target.value))}
                className="w-full accent-brass"
              />
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={checkHarmonics}
        className="rounded-lg bg-gradient-to-r from-brass to-gold px-6 py-2 text-sm font-bold text-obsidian shadow-lg transition hover:brightness-110"
      >
        Strike Monochord
      </button>
    </div>
  );
};
