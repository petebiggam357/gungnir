import React, { useState } from 'react';
import {
  CheckCircle2,
  GraduationCap,
  Highlighter,
  ScrollText,
  Sparkles,
  X
} from 'lucide-react';
import { HiddenLatinSecret } from './hiddenLatinSecrets';
import { soundEngine } from '../audio/SoundEngine';

interface Props {
  secret: HiddenLatinSecret;
  alreadyDiscovered: boolean;
  onDecoded: (secretId: string) => void;
  onClose: () => void;
  onPinToGrimoire: (title: string, excerpt: string, sourceId: string) => void;
  onOpenLatinCourse?: () => void;
}

export const HiddenLatinModal: React.FC<Props> = ({
  secret,
  alreadyDiscovered,
  onDecoded,
  onClose,
  onPinToGrimoire,
  onOpenLatinCourse
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [decoded, setDecoded] = useState(alreadyDiscovered);
  const [wrongAttempt, setWrongAttempt] = useState(false);

  const handleCheck = (idx: number) => {
    setSelectedIdx(idx);
    if (idx === secret.correctOptionIndex) {
      soundEngine.playSolveChord();
      setWrongAttempt(false);
      setDecoded(true);
      onDecoded(secret.id);
    } else {
      soundEngine.playClick();
      setWrongAttempt(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl border border-gold/55 bg-obsidian/95 p-6 shadow-[0_0_65px_rgba(232,196,118,0.22)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-aether">
              <ScrollText className="h-3.5 w-3.5" />
              Hidden Latin Epigraph • {secret.locationName}
            </div>
            <h3 className="mt-1.5 font-serif text-2xl font-bold tracking-wide text-gold">
              {secret.macronized}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="rounded-lg border border-brass/35 p-1.5 text-vellum hover:border-gold hover:text-gold"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Word-by-Word Latin Vocabulary Hints */}
        <div className="mt-4">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brass">
            Vocabulary Clues (Glossa Latina)
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {secret.words.map((w) => (
              <div
                key={w.word}
                className="rounded-lg border border-brass/30 bg-void/85 px-2.5 py-1.5 text-[11px]"
              >
                <span className="font-serif font-bold text-gold">{w.word}</span>{' '}
                <span className="text-vellum/60">({w.grammar})</span>
                <div className="text-[10px] text-aether">{w.meaning}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Decode Challenge or Decoded Archive */}
        {!decoded ? (
          <div className="mt-5 rounded-xl border border-gold/35 bg-void/90 p-4">
            <div className="text-xs font-bold text-parchment">{secret.quizPrompt}</div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {secret.quizOptions.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleCheck(idx)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                    selectedIdx === idx && wrongAttempt
                      ? 'border-crimson bg-crimson/20 text-red-200'
                      : 'border-brass/30 bg-obsidian/80 text-parchment hover:border-gold hover:text-gold'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {wrongAttempt && (
              <p className="mt-2.5 text-[11px] text-red-300">
                Not quite — check the vocabulary clues above and try again!
              </p>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <div className="rounded-xl border border-emerald-400/45 bg-emerald-500/10 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> Epigraph Decoded &amp; Archived
              </div>
              <div className="mt-1 font-serif text-lg font-bold text-gold">
                “{secret.translation}”
              </div>
            </div>

            <p className="font-serif text-xs leading-relaxed text-parchment/90">
              {secret.esotericMeaning}
            </p>
            <div className="rounded-xl border border-brass/25 bg-void/80 p-3 text-[11px] text-vellum/80">
              <div className="font-semibold text-aether">Grammatical Analysis</div>
              <p className="mt-0.5">{secret.grammarNote}</p>
              <div className="mt-2 font-semibold text-brass">Historical Origin</div>
              <p className="mt-0.5">{secret.origin}</p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onPinToGrimoire(
                    `Latin Epigraph: ${secret.latin}`,
                    `${secret.macronized} — "${secret.translation}". ${secret.esotericMeaning}`,
                    secret.id
                  );
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-brass/40 bg-void py-2 text-xs font-semibold text-gold hover:border-gold"
              >
                <Highlighter className="h-3.5 w-3.5" /> Pin to Grimoire
              </button>
              {onOpenLatinCourse && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onClose();
                    onOpenLatinCourse();
                  }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-aether/45 bg-aether/15 py-2 text-xs font-semibold text-aether hover:bg-aether/25"
                >
                  <GraduationCap className="h-3.5 w-3.5" /> Open Schola Latina
                </button>
              )}
            </div>
          </div>
        )}

        {!decoded && (
          <div className="mt-3 flex items-center justify-between text-[11px] text-vellum/55">
            <span className="flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-gold" /> Decode to record in Schola Latina
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
