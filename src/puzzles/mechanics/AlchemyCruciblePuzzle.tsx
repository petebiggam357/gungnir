import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PuzzleConfig } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  config: PuzzleConfig;
  onSolve: () => void;
  onError: () => void;
}

export const AlchemyCruciblePuzzle: React.FC<Props> = ({ config, onSolve, onError }) => {
  const elements = config.availableElements || [];
  const target = config.targetSequence || [];
  const [sequence, setSequence] = useState<string[]>([]);

  const addElement = (id: string) => {
    if (sequence.length >= target.length) return;
    soundEngine.playClick();
    setSequence((prev) => [...prev, id]);
  };

  const reset = () => {
    soundEngine.playClick();
    setSequence([]);
  };

  const distill = () => {
    if (
      sequence.length === target.length &&
      sequence.every((val, i) => val === target[i])
    ) {
      soundEngine.playSolveChord();
      onSolve();
    } else {
      soundEngine.playError();
      onError();
    }
  };

  const fillPct = target.length > 0 ? Math.round((sequence.length / target.length) * 100) : 0;
  const activeColor =
    sequence.length > 0
      ? elements.find((e) => e.id === sequence[sequence.length - 1])?.color || '#c9a25e'
      : '#c9a25e';

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Animated Glass Alembic with Rising Liquid Level */}
      <div className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border-2 border-brass/60 bg-obsidian/95 shadow-[0_0_40px_rgba(201,162,94,0.2)]">
        {/* Rising Liquid */}
        <div
          className="absolute inset-x-0 bottom-0 transition-all duration-700 ease-out"
          style={{
            height: `${fillPct}%`,
            background: `linear-gradient(to top, ${activeColor}bb, ${activeColor}44)`
          }}
        />
        {/* Rim Highlight */}
        <div className="pointer-events-none absolute inset-2 rounded-full border border-white/10" />

        <div className="z-10 flex flex-wrap justify-center gap-1.5 px-4">
          {sequence.length === 0 ? (
            <span className="text-xs italic text-vellum/60">Empty Alembic</span>
          ) : (
            sequence.map((id, idx) => {
              const el = elements.find((e) => e.id === id);
              return (
                <span
                  key={`${id}-${idx}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/50 bg-void/90 text-lg shadow-md"
                  style={{ color: el?.color }}
                >
                  {el?.symbol}
                </span>
              );
            })
          )}
        </div>
      </div>

      {/* Element Flasks */}
      <div className="flex flex-wrap justify-center gap-3">
        {elements.map((el) => (
          <button
            key={el.id}
            type="button"
            onClick={() => addElement(el.id)}
            className="flex flex-col items-center gap-1 rounded-xl border border-brass/40 bg-obsidian/90 px-4 py-3 transition hover:-translate-y-1 hover:border-gold hover:shadow-[0_6px_18px_rgba(201,162,94,0.2)]"
          >
            <span className="text-2xl" style={{ color: el.color }}>
              {el.symbol}
            </span>
            <span className="text-xs font-medium text-parchment">{el.name}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="flex items-center gap-1.5 rounded-lg border border-brass/40 bg-obsidian px-4 py-2 text-sm text-parchment hover:border-gold"
        >
          <RotateCcw className="h-4 w-4" /> Purge
        </button>
        <button
          type="button"
          onClick={distill}
          className="rounded-lg bg-gradient-to-r from-brass to-gold px-5 py-2 text-sm font-bold text-obsidian shadow-lg transition hover:brightness-110"
        >
          Transmute
        </button>
      </div>
    </div>
  );
};
