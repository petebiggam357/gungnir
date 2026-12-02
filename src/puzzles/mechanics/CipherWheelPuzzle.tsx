import React, { useMemo, useRef, useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import { PuzzleConfig } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  config: PuzzleConfig;
  onSolve: () => void;
  onError: () => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟᚠᚢ'.split('');

function decodeText(text: string, shift: number, cipherType?: string): string {
  return text
    .toUpperCase()
    .split('')
    .map((ch) => {
      const idx = ALPHABET.indexOf(ch);
      if (idx === -1) return ch;
      if (cipherType === 'atbash') {
        return ALPHABET[25 - idx];
      }
      const next = (idx - shift + 26) % 26;
      return ALPHABET[next];
    })
    .join('');
}

export const CipherWheelPuzzle: React.FC<Props> = ({ config, onSolve, onError }) => {
  const [shift, setShift] = useState(0);
  const [atbashActive, setAtbashActive] = useState(false);
  const [dragging, setDragging] = useState(false);
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const lastAngleRef = useRef<number | null>(null);
  const accumDegRef = useRef<number>(0);

  const isAtbash = config.cipherType === 'atbash';
  const decoded = useMemo(() => {
    if (isAtbash) {
      return atbashActive ? decodeText(config.encodedText || '', 0, 'atbash') : config.encodedText || '';
    }
    return decodeText(config.encodedText || '', shift, 'caesar');
  }, [config.encodedText, isAtbash, atbashActive, shift]);

  const rotationDeg = isAtbash ? (atbashActive ? 180 : 0) : -(shift * (360 / 26));

  const handleRotate = (delta: number) => {
    soundEngine.playClick();
    setShift((prev) => (prev + delta + 26) % 26);
  };

  const getPointerAngle = (e: React.PointerEvent<HTMLDivElement>): number => {
    const rect = wheelRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isAtbash) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    lastAngleRef.current = getPointerAngle(e);
    accumDegRef.current = 0;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || isAtbash || lastAngleRef.current === null) return;
    const angle = getPointerAngle(e);
    let delta = angle - lastAngleRef.current;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    lastAngleRef.current = angle;
    accumDegRef.current += delta;

    const stepDeg = 360 / 26;
    if (Math.abs(accumDegRef.current) >= stepDeg) {
      const steps = Math.trunc(accumDegRef.current / stepDeg);
      accumDegRef.current -= steps * stepDeg;
      handleRotate(-steps);
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
    lastAngleRef.current = null;
  };

  const handleCheck = () => {
    if (decoded === (config.targetPlaintext || '').toUpperCase()) {
      soundEngine.playSolveChord();
      onSolve();
    } else {
      soundEngine.playError();
      onError();
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Tactile Drag-to-Rotate Brass & Rune Concentric Wheel */}
      <div
        ref={wheelRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`relative flex h-64 w-64 select-none items-center justify-center rounded-full ${
          isAtbash ? '' : dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        title={isAtbash ? 'Atbash Mirror Wheel' : 'Drag the brass ring to rotate'}
      >
        {/* Outer Fixed Ring */}
        <svg viewBox="0 0 260 260" className="pointer-events-none absolute inset-0 h-full w-full">
          <circle cx="130" cy="130" r="124" fill="rgba(11,12,16,0.5)" stroke="rgba(201,162,94,0.55)" strokeWidth="2.2" />
          <circle cx="130" cy="130" r="96" fill="rgba(11,12,16,0.88)" stroke="rgba(201,162,94,0.35)" strokeWidth="1.5" />
          {ALPHABET.map((letter, i) => {
            const angle = (i * 360) / 26 - 90;
            const rad = (angle * Math.PI) / 180;
            const x = 130 + 110 * Math.cos(rad);
            const y = 130 + 110 * Math.sin(rad);
            return (
              <text
                key={letter}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#e8c476"
                fontSize="10"
                fontFamily="monospace"
              >
                {letter}
              </text>
            );
          })}
        </svg>

        {/* Inner Rotating Runic Ring */}
        <svg
          viewBox="0 0 260 260"
          className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-300 ease-out"
          style={{ transform: `rotate(${rotationDeg}deg)` }}
        >
          <circle cx="130" cy="130" r="88" fill="none" stroke="rgba(88,180,209,0.48)" strokeWidth="1.5" strokeDasharray="4 3" />
          {RUNES.map((rune, i) => {
            const angle = (i * 360) / 26 - 90;
            const rad = (angle * Math.PI) / 180;
            const x = 130 + 74 * Math.cos(rad);
            const y = 130 + 74 * Math.sin(rad);
            return (
              <text
                key={i}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#58b4d1"
                fontSize="11"
              >
                {rune}
              </text>
            );
          })}
        </svg>

        {/* Center Readout */}
        <div className="pointer-events-none z-10 flex flex-col items-center rounded-full border border-brass/50 bg-obsidian/95 px-5 py-4 text-center shadow-[0_0_25px_rgba(201,162,94,0.2)]">
          <span className="text-[10px] uppercase tracking-[0.2em] text-brass/80">
            {isAtbash ? 'Mirror' : `Shift +${shift}`}
          </span>
          <span className="mt-1 font-mono text-xl font-bold tracking-[0.22em] text-gold">
            {decoded}
          </span>
        </div>
      </div>

      {!isAtbash && (
        <span className="text-[11px] italic text-vellum/60">
          Drag the brass wheel directly or step with the controls below
        </span>
      )}

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {isAtbash ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setAtbashActive((v) => !v);
            }}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
              atbashActive
                ? 'border-aether bg-aether/20 text-aether'
                : 'border-brass/40 bg-obsidian text-parchment hover:border-gold'
            }`}
          >
            {atbashActive ? 'Atbash Mirror: ENGAGED' : 'Engage Atbash Mirror (A↔Z)'}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => handleRotate(-1)}
              className="flex items-center gap-1.5 rounded-lg border border-brass/40 bg-obsidian px-3 py-2 text-sm text-parchment hover:border-gold"
            >
              <RotateCcw className="h-4 w-4 text-brass" /> -1
            </button>
            <button
              type="button"
              onClick={() => handleRotate(1)}
              className="flex items-center gap-1.5 rounded-lg border border-brass/40 bg-obsidian px-3 py-2 text-sm text-parchment hover:border-gold"
            >
              +1 <RotateCw className="h-4 w-4 text-brass" />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={handleCheck}
          className="rounded-lg bg-gradient-to-r from-brass to-gold px-5 py-2 text-sm font-bold text-obsidian shadow-lg transition hover:brightness-110"
        >
          Unseal Cipher
        </button>
      </div>
    </div>
  );
};
