import React, { useState } from 'react';
import { Lock, Sparkles } from 'lucide-react';
import { soundEngine } from '../audio/SoundEngine';
import chamberBgImg from '../assets/art/chamber-bg.webp';

interface GlyphPart {
  id: string;
  label: string;
  meaning: string;
  svg: React.ReactNode;
}

interface SacredGlyph {
  id: string;
  name: string;
  tradition: string;
  era: string;
  summary: string;
  innerMystery: string;
  parts: GlyphPart[];
}

const GLYPHS: SacredGlyph[] = [
  {
    id: 'monas',
    name: 'Monas Hieroglyphica',
    tradition: 'Elizabethan Hermeticism (John Dee)',
    era: '1564 CE',
    summary:
      'A unified geometric sigil synthesizing Astronomy, Alchemy, and Mathematics into twenty-four theorems.',
    innerMystery:
      'Theorem XVIII: When the solar disk, lunar crescent, elemental cross, and fire of Aries are awakened in unity, the Monad encodes both the planetary orbits and the transmutation of the seeker’s mind.',
    parts: [
      {
        id: 'moon',
        label: 'Crescent of Luna',
        meaning: 'Reflective soul, silver, and the receptive lunar tide crowning the glyph.',
        svg: <path d="M 35 24 A 15 15 0 0 0 65 24 A 12 12 0 0 1 35 24 Z" fill="none" strokeWidth="2.6" />
      },
      {
        id: 'sun',
        label: 'Disk & Point of Sol',
        meaning: 'The solar circle with its central point (Bindu)—gold, spirit, and the generative center.',
        svg: (
          <>
            <circle cx="50" cy="40" r="11" fill="none" strokeWidth="2.6" />
            <circle cx="50" cy="40" r="2.4" fill="currentColor" />
          </>
        )
      },
      {
        id: 'cross',
        label: 'Cross of the Elements',
        meaning: 'The four Aristotelian elements (Fire, Air, Water, Earth) intersecting at right angles.',
        svg: (
          <>
            <line x1="50" y1="51" x2="50" y2="75" strokeWidth="2.6" />
            <line x1="36" y1="63" x2="64" y2="63" strokeWidth="2.6" />
          </>
        )
      },
      {
        id: 'aries',
        label: 'Horns of Aries',
        meaning: 'The vernal equinox and alchemical fire (Ignis) initiating transformation from below.',
        svg: (
          <>
            <path d="M 50 75 Q 38 75 35 86" fill="none" strokeWidth="2.6" />
            <path d="M 50 75 Q 62 75 65 86" fill="none" strokeWidth="2.6" />
          </>
        )
      }
    ]
  },
  {
    id: 'square_compasses',
    name: 'Square, Compasses & 47th Problem',
    tradition: 'Speculative Masonry & Euclidean Geometry',
    era: 'Classical – 1717 CE',
    summary:
      'Emblems of moral rectitude, circumscribing passions, and the Pythagorean 3-4-5 right triangle (Euclid I.47).',
    innerMystery:
      'Keystone II Unsealed: From the 3-4-5 right triangle (3² + 4² = 5²) rises the perfect square of the Lodge. Remember the Latin motto of Equilibrium: ORDO AB CHAO.',
    parts: [
      {
        id: 'compasses',
        label: 'The Compasses (Circumscribing)',
        meaning: 'Spirit, measure, and the bounds of the celestial sphere.',
        svg: <path d="M 50 14 L 22 72 M 50 14 L 78 72" fill="none" strokeWidth="2.8" />
      },
      {
        id: 'square',
        label: 'The Try Square (90°)',
        meaning: 'Earthly rectitude, truth, and the Rough Ashlar perfected.',
        svg: <path d="M 24 58 L 50 84 L 76 58" fill="none" strokeWidth="3" />
      },
      {
        id: 'euclid_47',
        label: 'Blazing Star & 47th Problem (3-4-5)',
        meaning:
          'Pythagoras’s Eureka (3² + 4² = 5²) & the Central Letter G — Geometry and the Grand Architect.',
        svg: (
          <>
            <polygon points="41,56 59,56 41,41" fill="none" strokeWidth="2.2" />
            <text x="50" y="38" textAnchor="middle" fontSize="11" fontWeight="bold">
              G
            </text>
          </>
        )
      }
    ]
  },
  {
    id: 'ansuz',
    name: 'Ansuz (Elder Futhark ᚨ)',
    tradition: 'Norse Runic Tradition',
    era: 'c. 2nd–8th Century CE',
    summary:
      'The fourth rune of the Elder Futhark, associated with Odin, divine breath (önd), and poetic inspiration.',
    innerMystery:
      'Rúnatal Stanza 139: The vertical stave is Yggdrasil’s axis; the two downward twigs are Huginn and Muninn whispering memory into mortal speech.',
    parts: [
      {
        id: 'stave',
        label: 'Vertical Stave (Axis Mundi)',
        meaning: 'The upright world-pillar connecting Asgard, Midgard, and the roots of Yggdrasil.',
        svg: <line x1="42" y1="16" x2="42" y2="84" strokeWidth="3.5" strokeLinecap="round" />
      },
      {
        id: 'upper-twig',
        label: 'Upper Breath Twig',
        meaning: 'Inspiration (önd) descending from higher awareness into speech.',
        svg: <line x1="42" y1="22" x2="66" y2="38" strokeWidth="3.5" strokeLinecap="round" />
      },
      {
        id: 'lower-twig',
        label: 'Lower Whisper Twig',
        meaning: 'Articulated rune-song (galdr) and Odin’s whisper transmitted to the seeker.',
        svg: <line x1="42" y1="42" x2="66" y2="58" strokeWidth="3.5" strokeLinecap="round" />
      }
    ]
  },
  {
    id: 'tetractys',
    name: 'The Pythagorean Tetractys',
    tradition: 'Pythagorean School (Croton)',
    era: 'c. 530 BCE',
    summary:
      'Ten sacred points arranged in four rows (1+2+3+4), encoding geometric dimension and musical harmony.',
    innerMystery:
      'Musica Universalis: The ratios 2:1 (Octave), 3:2 (Fifth), and 4:3 (Fourth) emerge directly from adjacent rows of the Tetractys.',
    parts: [
      {
        id: 'monad',
        label: 'Row 1 — The Monad (Point)',
        meaning: 'Unity, dimensionless origin, and the source of all number.',
        svg: <circle cx="50" cy="22" r="3.6" />
      },
      {
        id: 'dyad',
        label: 'Row 2 — The Dyad (Line)',
        meaning: 'Polarity and the 2:1 Octave ratio.',
        svg: (
          <>
            <circle cx="42" cy="40" r="3.6" />
            <circle cx="58" cy="40" r="3.6" />
          </>
        )
      },
      {
        id: 'triad',
        label: 'Row 3 — The Triad (Plane)',
        meaning: 'Surface, triangle, and the 3:2 Perfect Fifth.',
        svg: (
          <>
            <circle cx="34" cy="58" r="3.6" />
            <circle cx="50" cy="58" r="3.6" />
            <circle cx="66" cy="58" r="3.6" />
          </>
        )
      },
      {
        id: 'tetrad',
        label: 'Row 4 — The Tetrad (Solid)',
        meaning: 'Three-dimensional space (tetrahedron) and the 4:3 Perfect Fourth.',
        svg: (
          <>
            <circle cx="26" cy="76" r="3.6" />
            <circle cx="42" cy="76" r="3.6" />
            <circle cx="58" cy="76" r="3.6" />
            <circle cx="74" cy="76" r="3.6" />
          </>
        )
      }
    ]
  },
  {
    id: 'hexagram',
    name: 'The Hermetic Hexagram',
    tradition: 'Hermetic Alchemy & Kabbalah',
    era: 'Late Antiquity – Renaissance',
    summary:
      'Two interlocking equilateral triangles uniting ascending Fire and descending Water in dynamic equilibrium.',
    innerMystery:
      'Tabula Smaragdina: That which is below is like that which is above; their union creates the Quintessence (Aether) at the central hearth.',
    parts: [
      {
        id: 'fire-tri',
        label: 'Ascending Triangle of Fire (🜂)',
        meaning: 'Solar aspiration, volatility, and upward spiritual refinement.',
        svg: <polygon points="50,14 82,70 18,70" fill="none" strokeWidth="2.6" />
      },
      {
        id: 'water-tri',
        label: 'Descending Triangle of Water (🜄)',
        meaning: 'Lunar receptivity, condensation, and grounding into form.',
        svg: <polygon points="50,86 82,30 18,30" fill="none" strokeWidth="2.6" />
      },
      {
        id: 'aether-core',
        label: 'Central Quintessence',
        meaning: 'The still solar point where opposites reconcile without annihilation.',
        svg: <circle cx="50" cy="50" r="6" fill="none" strokeWidth="2.4" />
      }
    ]
  },
  {
    id: 'ouroboros',
    name: 'The Alchemical Ouroboros',
    tradition: 'Alexandrian Alchemy (Chrysopoeia)',
    era: 'c. 3rd Century CE',
    summary:
      'The self-devouring serpent from the Chrysopoeia of Cleopatra, bearing the Greek inscription Hen to Pan ("The All is One").',
    innerMystery:
      'Distillation & Return: Every ending feeds the next beginning; in the circular alembic, vapor ascends, condenses, and renews the Prima Materia.',
    parts: [
      {
        id: 'serpent-ring',
        label: 'The Eternal Ring',
        meaning: 'Cyclical time, conservation of essence, and the closed alchemical vessel.',
        svg: <circle cx="50" cy="50" r="32" fill="none" strokeWidth="4" strokeDasharray="175 18" />
      },
      {
        id: 'jaws',
        label: 'Head & Tail Nexus',
        meaning: 'The threshold of renewal where Solve (dissolution) meets Coagula (rebirth).',
        svg: <polygon points="50,14 60,22 50,26 42,20" fill="none" strokeWidth="2.4" />
      },
      {
        id: 'hen-to-pan',
        label: 'Center — Hen to Pan',
        meaning: 'The Greek maxim "One is the All" inscribed within the oldest surviving alchemical diagram.',
        svg: (
          <text x="50" y="53" textAnchor="middle" fontSize="9.5" fontFamily="serif">
            ΕΝ ΤΟ ΠΑΝ
          </text>
        )
      }
    ]
  }
];

interface Props {
  onDiscoverEuclidKey?: () => void;
}

export const SymbolLexicon: React.FC<Props> = ({ onDiscoverEuclidKey }) => {
  const [glyphId, setGlyphId] = useState(GLYPHS[0].id);
  const [partId, setPartId] = useState<string>(GLYPHS[0].parts[0].id);
  const [awakenedMap, setAwakenedMap] = useState<Record<string, string[]>>({});
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 50 });

  const glyph = GLYPHS.find((g) => g.id === glyphId) || GLYPHS[0];
  const activePart = glyph.parts.find((p) => p.id === partId) || glyph.parts[0];
  const awakened = awakenedMap[glyph.id] || [];
  const fullyAwakened = glyph.parts.every((p) => awakened.includes(p.id));

  const awakenPart = (pid: string) => {
    setPartId(pid);
    const prevList = awakenedMap[glyph.id] || [];
    const nextList = prevList.includes(pid) ? prevList : [...prevList, pid];
    const nowComplete = glyph.parts.every((p) => nextList.includes(p.id));

    if (nowComplete && !prevList.includes(pid)) {
      soundEngine.playSolveChord();
      if (glyph.id === 'square_compasses' && onDiscoverEuclidKey) {
        onDiscoverEuclidKey();
      }
    } else {
      soundEngine.playClick();
    }

    setAwakenedMap((m) => ({ ...m, [glyph.id]: nextList }));
  };

  const handleTabletMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 14,
      ry: (nx - 0.5) * 14,
      lx: nx * 100,
      ly: ny * 100
    });
  };

  return (
    <div className="relative z-20 flex h-full w-full flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${chamberBgImg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#0b0d14]/84"
      />
      {/* Header */}
      <div className="border-b border-brass/30 bg-obsidian/95 px-6 py-4">
        <div className="text-[10px] uppercase tracking-[0.26em] text-aether">
          Obsidian &amp; Brass Resonance Altar • Awaken Each Engraving
        </div>
        <h2 className="font-serif text-xl font-bold text-gold">
          Sacred Glyph Altar &amp; Mystery Decoder
        </h2>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto p-6 pb-28">
        <div className="mx-auto w-full max-w-5xl space-y-6">
          {/* 6 Glyph Medallion Tabs */}
          <div className="flex flex-wrap gap-2">
            {GLYPHS.map((g) => {
              const done = g.parts.every((p) => (awakenedMap[g.id] || []).includes(p.id));
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setGlyphId(g.id);
                    setPartId(g.parts[0].id);
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    g.id === glyph.id
                      ? 'bg-gradient-to-r from-brass to-gold text-obsidian shadow'
                      : 'border border-brass/30 bg-obsidian text-parchment hover:border-gold'
                  }`}
                >
                  {done && <span>✦</span>}
                  {g.name}
                </button>
              );
            })}
          </div>

          {/* Main Altar Split */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Left: 3D-Tilting Backlit Obsidian & Brass Tablet */}
            <div
              onMouseMove={handleTabletMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0, lx: 50, ly: 50 })}
              className="flex items-center justify-center p-2"
              style={{ perspective: '1100px' }}
            >
              <div
                className="relative flex h-96 w-full max-w-md items-center justify-center overflow-hidden rounded-2xl border-2 border-brass/50 bg-[#0a0c12] shadow-[0_25px_70px_rgba(0,0,0,0.95)] transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                }}
              >
                {/* Dynamic Candlelight Sheen Sweeping Across Carved Obsidian */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(circle 190px at ${tilt.lx}% ${tilt.ly}%, rgba(232,196,118,0.18), transparent 72%)`
                  }}
                />

                {/* Engraved Corner Brackets */}
                <div className="pointer-events-none absolute inset-3 border border-brass/25" />

                <svg viewBox="0 0 100 100" className="relative z-10 h-72 w-72">
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke={fullyAwakened ? '#e8c476' : 'rgba(201,162,94,0.22)'}
                    strokeWidth="0.7"
                    strokeDasharray="2 2"
                  />
                  {glyph.parts.map((part) => {
                    const isAwakened = awakened.includes(part.id);
                    const isSelected = part.id === activePart.id;
                    return (
                      <g
                        key={part.id}
                        onClick={() => awakenPart(part.id)}
                        className="cursor-pointer transition-all duration-300"
                        style={{
                          color: isSelected
                            ? '#58b4d1'
                            : isAwakened
                            ? '#f3d486'
                            : '#8c6d46',
                          stroke: isSelected
                            ? '#58b4d1'
                            : isAwakened
                            ? '#f3d486'
                            : '#8c6d46',
                          fill: isSelected
                            ? '#58b4d1'
                            : isAwakened
                            ? '#f3d486'
                            : '#8c6d46',
                          opacity: isSelected || isAwakened ? 1 : 0.42,
                          filter:
                            isSelected || isAwakened
                              ? 'drop-shadow(0 0 6px rgba(232,196,118,0.75))'
                              : 'none'
                        }}
                      >
                        {part.svg}
                      </g>
                    );
                  })}
                </svg>

                <div className="pointer-events-none absolute bottom-3 left-0 right-0 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-brass/75">
                  Awakened {awakened.length} / {glyph.parts.length} Channels — Click Engraved Strokes
                </div>
              </div>
            </div>

            {/* Right: Component Lore & Hidden Inner Mystery */}
            <div className="flex flex-col justify-between rounded-2xl border border-brass/35 bg-obsidian/90 p-6">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-aether">
                  {glyph.tradition} • {glyph.era}
                </div>
                <h3 className="mt-1 font-serif text-2xl font-bold text-gold">{glyph.name}</h3>
                <p className="mt-2 font-serif text-sm text-parchment/85">{glyph.summary}</p>

                <div className="mt-4 space-y-2">
                  {glyph.parts.map((part) => {
                    const isAwakened = awakened.includes(part.id);
                    const isSelected = part.id === activePart.id;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => awakenPart(part.id)}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          isSelected
                            ? 'border-aether bg-aether/10'
                            : isAwakened
                            ? 'border-gold/45 bg-gold/5'
                            : 'border-brass/25 bg-void/70 hover:border-brass/60'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-gold">
                          <span>{part.label}</span>
                          <span className="font-mono text-[10px] text-aether">
                            {isAwakened ? '✦ AWAKENED' : 'TAP TO IGNITE'}
                          </span>
                        </div>
                        <div className="mt-1 text-xs text-parchment/85">{part.meaning}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hidden Inner Mystery (Unlocks once all components of the glyph are awakened) */}
              <div className="mt-5 rounded-xl border border-gold/40 bg-void/90 p-4">
                {fullyAwakened ? (
                  <>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                      <Sparkles className="h-3.5 w-3.5" /> Inner Mystery Unsealed
                    </div>
                    <p className="mt-1.5 font-serif text-xs leading-relaxed text-parchment">
                      {glyph.innerMystery}
                    </p>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-xs italic text-vellum/55">
                    <Lock className="h-3.5 w-3.5 text-brass/70" />
                    Awaken all {glyph.parts.length} engraved channels on the obsidian tablet to
                    unseal the hidden Inner Mystery.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
