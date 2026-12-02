import React, { useState } from 'react';
import { PuzzleConfig } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  config: PuzzleConfig;
  onSolve: () => void;
  onError: () => void;
}

export const MagicSquarePuzzle: React.FC<Props> = ({ config, onSolve, onError }) => {
  const size = config.gridSize || 3;
  const targetSum = config.targetSum || 15;
  const presets = config.presetCells || Array(size * size).fill(null);

  const [cells, setCells] = useState<(number | '')[]>(
    presets.map((v) => (v === null ? '' : v))
  );

  const handleChange = (idx: number, raw: string) => {
    if (presets[idx] !== null) return;
    soundEngine.playClick();
    const num = raw === '' ? '' : Number.parseInt(raw, 10);
    if (num !== '' && (Number.isNaN(num) || num < 1 || num > size * size)) return;
    setCells((prev) => prev.map((c, i) => (i === idx ? num : c)));
  };

  const validateSquare = () => {
    const nums = cells.map((c) => (typeof c === 'number' ? c : 0));
    const unique = new Set(nums);
    if (unique.size !== size * size || nums.some((n) => n < 1 || n > size * size)) {
      soundEngine.playError();
      onError();
      return;
    }

    for (let r = 0; r < size; r++) {
      let rowSum = 0;
      let colSum = 0;
      for (let c = 0; c < size; c++) {
        rowSum += nums[r * size + c];
        colSum += nums[c * size + r];
      }
      if (rowSum !== targetSum || colSum !== targetSum) {
        soundEngine.playError();
        onError();
        return;
      }
    }

    let d1 = 0;
    let d2 = 0;
    for (let i = 0; i < size; i++) {
      d1 += nums[i * size + i];
      d2 += nums[i * size + (size - 1 - i)];
    }
    if (d1 !== targetSum || d2 !== targetSum) {
      soundEngine.playError();
      onError();
      return;
    }

    soundEngine.playSolveChord();
    onSolve();
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="text-xs uppercase tracking-[0.2em] text-brass">
        Target Line Sum: <span className="font-bold text-gold">{targetSum}</span>
      </div>

      <div
        className="grid gap-2.5 rounded-xl border border-brass/40 bg-obsidian/90 p-4 shadow-[0_0_30px_rgba(201,162,94,0.12)]"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      >
        {cells.map((val, idx) => {
          const isFixed = presets[idx] !== null;
          return (
            <input
              key={idx}
              type="text"
              inputMode="numeric"
              maxLength={2}
              value={val}
              disabled={isFixed}
              onChange={(e) => handleChange(idx, e.target.value)}
              className={`h-14 w-14 rounded-lg border text-center font-mono text-lg font-bold transition focus:outline-none ${
                isFixed
                  ? 'border-brass/30 bg-brass/10 text-gold'
                  : 'border-aether/40 bg-void text-parchment focus:border-aether focus:ring-1 focus:ring-aether'
              }`}
            />
          );
        })}
      </div>

      <button
        type="button"
        onClick={validateSquare}
        className="rounded-lg bg-gradient-to-r from-brass to-gold px-6 py-2 text-sm font-bold text-obsidian shadow-lg transition hover:brightness-110"
      >
        Verify Magic Square
      </button>
    </div>
  );
};
