import React, { useEffect, useState } from 'react';
import { ArrowDown, Compass, Highlighter, Sparkles } from 'lucide-react';
import celestialCeilingImg from '../assets/art/celestial-ceiling.jpg';
import { CELESTIAL_CONSTELLATIONS, ConstellationLore } from './data/constellations';
import { soundEngine } from '../audio/SoundEngine';

interface Props {
  onLookDown: () => void;
  onPinToGrimoire: (title: string, excerpt: string, sourceId: string) => void;
}

export const CelestialCeiling: React.FC<Props> = ({ onLookDown, onPinToGrimoire }) => {
  const [selected, setSelected] = useState<ConstellationLore>(CELESTIAL_CONSTELLATIONS[0]);
  const [rotation, setRotation] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'Escape') {
        soundEngine.playClick();
        onLookDown();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onLookDown]);

  return (
    <div className="relative z-30 flex h-full w-full flex-col overflow-hidden bg-[#05070e]">
      {/* Top Dome Bar */}
      <div className="z-30 flex flex-wrap items-center justify-between gap-3 border-b border-brass/35 bg-obsidian/90 px-6 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onLookDown();
            }}
            className="flex items-center gap-1.5 rounded-lg border border-brass/45 bg-void px-3 py-1.5 text-xs font-semibold text-gold hover:border-gold"
          >
            <ArrowDown className="h-3.5 w-3.5" /> Look Down to Library
          </button>
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-aether">
              Vaulted Celestial Fresco • Interactive Skymap
            </div>
            <h2 className="font-serif text-lg font-bold text-gold">
              The Star Dome of Gungnir
            </h2>
          </div>
        </div>

        {/* Sidereal Rotation Slider */}
        <div className="flex items-center gap-2 rounded-lg border border-brass/30 bg-void/85 px-3 py-1.5 text-xs">
          <Compass className="h-3.5 w-3.5 text-brass" />
          <span className="text-vellum/75">Sidereal Rotation</span>
          <input
            type="range"
            min={-180}
            max={180}
            value={rotation}
            onChange={(e) => setRotation(Number.parseInt(e.target.value, 10))}
            className="w-28 accent-gold"
          />
          <span className="w-10 font-mono text-[11px] text-gold">{rotation}°</span>
        </div>
      </div>

      {/* Main Split: Vaulted Dome Fresco + Hidden Constellation Lore Panel */}
      <div className="relative flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Vaulted Ceiling Fresco with Interactive Constellations */}
        <div className="relative flex-1 overflow-hidden bg-black">
          <img
            src={celestialCeilingImg}
            alt="Vaulted Celestial Ceiling Fresco"
            className="h-full w-full object-cover object-center opacity-75 transition-transform duration-500"
            style={{ transform: `scale(1.12) rotate(${rotation * 0.25}deg)` }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(5,7,14,0.82)_100%)]" />

          {/* Interactive SVG Constellation Overlay */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {/* Golden Ecliptic & Polar Rings */}
            <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(232,196,118,0.28)" strokeWidth="0.35" strokeDasharray="1.5 1.5" />
            <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(88,180,209,0.22)" strokeWidth="0.3" />
            <circle cx="50" cy="50" r="1.2" fill="#e8c476" />

            {CELESTIAL_CONSTELLATIONS.map((c) => {
              const isSelected = c.id === selected.id;
              const cx = c.stars.reduce((acc, s) => acc + s[0], 0) / c.stars.length;
              const cy = c.stars.reduce((acc, s) => acc + s[1], 0) / c.stars.length;

              return (
                <g
                  key={c.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelected(c);
                    setShowSecret(false);
                  }}
                  className="cursor-pointer"
                >
                  {/* Constellation Lines */}
                  {c.edges.map(([a, b], idx) => (
                    <line
                      key={idx}
                      x1={c.stars[a][0]}
                      y1={c.stars[a][1]}
                      x2={c.stars[b][0]}
                      y2={c.stars[b][1]}
                      stroke={isSelected ? '#58b4d1' : 'rgba(232,196,118,0.55)'}
                      strokeWidth={isSelected ? '0.65' : '0.32'}
                    />
                  ))}

                  {/* Stars */}
                  {c.stars.map(([sx, sy], idx) => (
                    <g key={idx}>
                      {isSelected && (
                        <circle cx={sx} cy={sy} r="1.8" fill="#58b4d1" opacity="0.35" />
                      )}
                      <circle
                        cx={sx}
                        cy={sy}
                        r={isSelected ? '0.95' : '0.65'}
                        fill={isSelected ? '#ffffff' : '#f5dfa0'}
                      />
                    </g>
                  ))}

                  {/* Label */}
                  <text
                    x={cx}
                    y={cy - 3.5}
                    textAnchor="middle"
                    fill={isSelected ? '#58b4d1' : '#e8c476'}
                    fontSize={isSelected ? '2.8' : '2.2'}
                    fontFamily="serif"
                    fontWeight={isSelected ? 'bold' : 'normal'}
                  >
                    {c.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Lore & Hidden Secret Drawer */}
        <aside className="flex w-full shrink-0 flex-col justify-between border-t border-brass/35 bg-obsidian/95 p-6 pb-28 lg:w-96 lg:border-l lg:border-t-0">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-aether">
              {selected.tradition}
            </div>
            <h3 className="mt-1 font-serif text-3xl font-bold text-gold">{selected.name}</h3>
            <p className="text-xs italic text-brass">{selected.latinTitle}</p>
            <div className="mt-2 inline-block rounded-full border border-brass/35 bg-void px-3 py-0.5 text-[11px] text-vellum">
              Key Star: <span className="font-semibold text-gold">{selected.keyStar}</span>
            </div>

            <p className="mt-4 font-serif text-sm leading-relaxed text-parchment/90">
              {selected.lore}
            </p>

            {/* Hidden Esoteric Star Lore Reveal */}
            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSolveChord();
                  setShowSecret((v) => !v);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-aether/50 bg-aether/15 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-aether transition hover:bg-aether/25"
              >
                <Sparkles className="h-4 w-4" />
                {showSecret ? 'Conceal Hidden Star Lore' : 'Unveil Hidden Star Lore'}
              </button>

              {showSecret && (
                <div className="mt-3 rounded-xl border border-gold/45 bg-gold/10 p-4 font-serif text-xs leading-relaxed text-gold">
                  {selected.hiddenSecret}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onPinToGrimoire(
                `Star Lore: ${selected.name}`,
                `${selected.lore} ${selected.hiddenSecret}`,
                selected.id
              );
            }}
            className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-lg border border-brass/40 bg-void py-2 text-xs font-semibold text-gold hover:border-gold"
          >
            <Highlighter className="h-3.5 w-3.5" /> Pin Star Lore to Grimoire
          </button>
        </aside>
      </div>
    </div>
  );
};
