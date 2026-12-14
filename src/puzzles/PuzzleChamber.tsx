import React, { useState } from 'react';
import { BookOpen, CheckCircle2, HelpCircle, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { PuzzleDefinition } from '../types/gungnir';
import { PUZZLES_33 } from './data/puzzles33';
import { CipherWheelPuzzle } from './mechanics/CipherWheelPuzzle';
import { MagicSquarePuzzle } from './mechanics/MagicSquarePuzzle';
import { AlchemyCruciblePuzzle } from './mechanics/AlchemyCruciblePuzzle';
import { SigilTracePuzzle } from './mechanics/SigilTracePuzzle';
import { HarmonicStringsPuzzle } from './mechanics/HarmonicStringsPuzzle';
import { StarAstrolabePuzzle } from './mechanics/StarAstrolabePuzzle';
import { CodexRevealPuzzle } from './mechanics/CodexRevealPuzzle';
import { ChronosLockPuzzle } from './mechanics/ChronosLockPuzzle';
import chamberBgImg from '../assets/art/chamber-bg.webp';

interface Props {
  puzzleId: number;
  solvedPuzzles: number[];
  onSelectPuzzle: (id: number) => void;
  onPuzzleSolved: (id: number) => void;
  onEnterLibrary: () => void;
}

export const PuzzleChamber: React.FC<Props> = ({
  puzzleId,
  solvedPuzzles,
  onSelectPuzzle,
  onPuzzleSolved,
  onEnterLibrary
}) => {
  const puzzle: PuzzleDefinition =
    PUZZLES_33.find((p) => p.id === puzzleId) || PUZZLES_33[0];
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<'none' | 'error' | 'solved'>('none');

  const isSolved = solvedPuzzles.includes(puzzle.id);
  const allSolved = solvedPuzzles.length >= 33;

  const handleSolve = () => {
    setFeedback('solved');
    onPuzzleSolved(puzzle.id);
  };

  const handleError = () => {
    setFeedback('error');
    setTimeout(() => setFeedback('none'), 1600);
  };

  const renderMechanic = () => {
    const common = {
      key: puzzle.id,
      config: puzzle.config,
      onSolve: handleSolve,
      onError: handleError
    };
    switch (puzzle.mechanic) {
      case 'cipher_wheel':
        return <CipherWheelPuzzle {...common} />;
      case 'magic_square':
        return <MagicSquarePuzzle {...common} />;
      case 'alchemy_crucible':
        return <AlchemyCruciblePuzzle {...common} />;
      case 'sigil_trace':
        return <SigilTracePuzzle {...common} />;
      case 'harmonic_strings':
        return <HarmonicStringsPuzzle {...common} />;
      case 'star_astrolabe':
        return <StarAstrolabePuzzle {...common} />;
      case 'codex_reveal':
        return <CodexRevealPuzzle {...common} />;
      case 'chronos_lock':
        return <ChronosLockPuzzle {...common} />;
    }
  };

  const trialLabel =
    puzzle.trial === 'earth'
      ? 'Trial I • Earth & Stone'
      : puzzle.trial === 'fire'
      ? 'Trial II • Fire & Mercury'
      : 'Trial III • Aether & Starlight';

  return (
    <div className="relative z-20 flex h-full w-full flex-col overflow-y-auto px-6 pb-24 pt-6">
      {/* Nano Banana 3 Architectural Rotunda Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${chamberBgImg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(11,13,20,0.68) 0%, rgba(11,13,20,0.88) 72%, rgba(7,8,13,0.96) 100%)'
        }}
      />

      {/* Top 33-Chamber Progress Strip */}
      <div className="mx-auto mb-5 flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 rounded-xl border border-brass/30 bg-obsidian/85 px-4 py-3 backdrop-blur-md">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-brass">{trialLabel}</div>
          <div className="font-serif text-lg font-bold text-gold">
            {solvedPuzzles.length} / 33 Seals Unbound
          </div>
        </div>

        {/* 33-Dot Seal Matrix */}
        <div className="flex flex-wrap gap-1">
          {PUZZLES_33.map((p) => {
            const done = solvedPuzzles.includes(p.id);
            const active = p.id === puzzle.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setFeedback('none');
                  setShowHint(false);
                  onSelectPuzzle(p.id);
                }}
                title={`Chamber ${p.id}: ${p.title}`}
                className={`h-6 w-6 rounded text-[10px] font-mono font-bold transition ${
                  active
                    ? 'border border-aether bg-aether/25 text-aether ring-1 ring-aether'
                    : done
                    ? 'border border-gold/60 bg-gold/20 text-gold'
                    : 'border border-brass/25 bg-void/80 text-vellum/50 hover:border-brass/60'
                }`}
              >
                {p.id}
              </button>
            );
          })}
        </div>

        {allSolved && (
          <button
            type="button"
            onClick={onEnterLibrary}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-brass to-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-obsidian shadow-[0_0_20px_rgba(232,196,118,0.4)] hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" /> Enter Grand Library
          </button>
        )}
      </div>

      {/* Main Two-Column Chamber */}
      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Historical Codex & Lore */}
        <div className="flex flex-col justify-between rounded-2xl border border-brass/35 bg-obsidian/85 p-6 backdrop-blur-md lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-aether">
                {puzzle.subtitle}
              </span>
              <span className="rounded-full border border-brass/30 px-2.5 py-0.5 text-[11px] text-brass">
                {puzzle.era}
              </span>
            </div>

            <h2 className="mt-2 font-serif text-2xl font-bold text-gold">{puzzle.title}</h2>
            <p className="mt-1 text-xs uppercase tracking-wider text-vellum/65">
              Tradition: {puzzle.tradition}
            </p>

            <div className="mt-5 rounded-xl border border-brass/25 bg-void/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brass">
                <BookOpen className="h-4 w-4" /> {puzzle.codexTitle}
              </div>
              <p className="mt-2 font-serif text-sm leading-relaxed text-parchment/90">
                {puzzle.codexLore}
              </p>
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-medium text-aether hover:underline"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                {showHint ? 'Conceal Hint Codex' : 'Consult Hint Codex'}
              </button>
              {showHint && (
                <p className="mt-2 rounded-lg border border-aether/30 bg-aether/10 p-3 text-xs text-aether">
                  {puzzle.hint}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-brass/20 pt-4">
            <button
              type="button"
              disabled={puzzle.id <= 1}
              onClick={() => {
                setFeedback('none');
                setShowHint(false);
                onSelectPuzzle(puzzle.id - 1);
              }}
              className="flex items-center gap-1 rounded-lg border border-brass/30 px-3 py-1.5 text-xs text-parchment disabled:opacity-35 hover:border-gold"
            >
              <ChevronLeft className="h-4 w-4" /> Prev Chamber
            </button>
            <button
              type="button"
              disabled={puzzle.id >= 33}
              onClick={() => {
                setFeedback('none');
                setShowHint(false);
                onSelectPuzzle(puzzle.id + 1);
              }}
              className="flex items-center gap-1 rounded-lg border border-brass/30 px-3 py-1.5 text-xs text-parchment disabled:opacity-35 hover:border-gold"
            >
              Next Chamber <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right: Interactive Animated Mechanism */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-brass/35 bg-obsidian/85 p-6 backdrop-blur-md lg:col-span-7">
          <p className="mb-6 max-w-lg text-center font-serif text-base text-parchment">
            {puzzle.prompt}
          </p>

          {renderMechanic()}

          {feedback === 'error' && (
            <div className="mt-4 rounded-lg border border-crimson/60 bg-crimson/20 px-4 py-2 text-xs text-red-200">
              The seal resists. Re-examine the Codex and try again.
            </div>
          )}

          {(isSolved || feedback === 'solved') && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-gold/50 bg-gold/10 px-5 py-3">
              <CheckCircle2 className="h-5 w-5 text-gold" />
              <span className="text-sm font-semibold text-gold">
                Seal {puzzle.id} Unbound!
              </span>
              {puzzle.id < 33 ? (
                <button
                  type="button"
                  onClick={() => {
                    setFeedback('none');
                    setShowHint(false);
                    onSelectPuzzle(puzzle.id + 1);
                  }}
                  className="rounded-md bg-gold px-3 py-1 text-xs font-bold text-obsidian hover:brightness-110"
                >
                  Proceed to Chamber {puzzle.id + 1} →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onEnterLibrary}
                  className="rounded-md bg-gold px-3 py-1 text-xs font-bold text-obsidian hover:brightness-110"
                >
                  Unseal Grand Library →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
