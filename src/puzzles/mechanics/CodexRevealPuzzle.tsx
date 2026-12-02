import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PuzzleConfig } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  config: PuzzleConfig;
  onSolve: () => void;
  onError: () => void;
}

export const CodexRevealPuzzle: React.FC<Props> = ({ config, onSolve, onError }) => {
  const lines = config.manuscriptLines || [];
  const clue = config.hiddenClue || 'AUREA';
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [answer, setAnswer] = useState('');

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim().toUpperCase() === (config.revealAnswer || '').toUpperCase()) {
      soundEngine.playSolveChord();
      onSolve();
    } else {
      soundEngine.playError();
      onError();
    }
  };

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-4">
      {/* Palimpsest Parchment with Interactive Prism Lens */}
      <div
        onMouseMove={handleMove}
        className="relative w-full cursor-crosshair overflow-hidden rounded-xl border border-brass/50 bg-[#1a1510] p-6 shadow-inner"
      >
        {/* Base Latin Manuscript */}
        <div className="space-y-2.5 font-serif text-sm italic leading-relaxed text-vellum/55 select-none">
          {lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {/* Hidden Undertext revealed only under the Arcane Prism Lens */}
        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-amber-950/90 via-obsidian/90 to-sky-950/90 p-6"
          style={{
            WebkitMaskImage: `radial-gradient(circle 75px at ${pos.x}% ${pos.y}%, black 45%, transparent 100%)`,
            maskImage: `radial-gradient(circle 75px at ${pos.x}% ${pos.y}%, black 45%, transparent 100%)`
          }}
        >
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-aether">
            <Sparkles className="h-3.5 w-3.5" /> Undertext Revealed
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tracking-[0.35em] text-gold drop-shadow-[0_0_12px_rgba(232,196,118,0.8)]">
            {clue}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex w-full max-w-xs gap-2">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Enter revealed key..."
          className="flex-1 rounded-lg border border-brass/40 bg-obsidian px-3 py-2 font-mono text-sm uppercase tracking-widest text-gold placeholder:text-vellum/40 focus:border-aether focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-brass to-gold px-4 py-2 text-sm font-bold text-obsidian hover:brightness-110"
        >
          Verify
        </button>
      </form>
    </div>
  );
};
