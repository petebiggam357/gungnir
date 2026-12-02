import React from 'react';
import { PublicDomainBook } from '../types/gungnir';

interface Props {
  book: PublicDomainBook;
  index: number;
  isBookmarked: boolean;
  isLifting: boolean;
  onHover: (book: PublicDomainBook) => void;
  onSelect: (book: PublicDomainBook) => void;
}

const HEIGHTS = ['h-[296px]', 'h-[268px]', 'h-[282px]', 'h-[258px]', 'h-[290px]'];
const WIDTHS = ['w-[60px]', 'w-[52px]', 'w-[66px]', 'w-[56px]', 'w-[62px]'];

/**
 * Renders a photorealistic antique leather-bound book spine with:
 * - Bump-mapped SVG leather grain texture
 * - 3D cylindrical specular & edge shading
 * - 5 raised horizontal binding cords (hubs) with beveled shadow & highlight
 * - Stitched cloth headband & visible gilded page-block edge on hover
 * - Embossed gold-leaf title & author lettering
 */
export const RealisticBookSpine: React.FC<Props> = ({
  book,
  index,
  isBookmarked,
  isLifting,
  onHover,
  onSelect
}) => {
  const hClass = HEIGHTS[index % HEIGHTS.length];
  const wClass = WIDTHS[index % WIDTHS.length];
  const filterId = `leather-grain-${index}`;

  return (
    <button
      type="button"
      onMouseEnter={() => onHover(book)}
      onClick={() => onSelect(book)}
      className={`group relative shrink-0 select-none text-left transition-all duration-500 ease-out hover:-translate-y-6 hover:scale-[1.06] ${hClass} ${wClass} ${
        isLifting ? '-translate-y-16 scale-110 opacity-0' : ''
      }`}
      style={{
        transformOrigin: 'bottom center',
        filter: 'drop-shadow(6px 10px 10px rgba(0, 0, 0, 0.88))'
      }}
      title={`${book.title} — ${book.author}`}
    >
      {/* Top 3D Gilded Page-Block Edge (peeks out realistically as the book tilts forward on hover) */}
      <div
        className="pointer-events-none absolute -top-2 left-1 right-1 h-2.5 rounded-t-sm opacity-80 transition-all duration-300 group-hover:-top-3 group-hover:h-3.5"
        style={{
          background:
            'repeating-linear-gradient(90deg, #b89b64 0px, #e6d3a7 1.5px, #8c6d3b 3px)',
          transform: 'skewX(-18deg)',
          boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.6)'
        }}
      />

      {/* Main Cylindrical Leather Spine */}
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-t-[4px] rounded-b-[2px] border-x border-t border-black/70"
        style={{
          backgroundColor: book.spineColor,
          boxShadow:
            'inset 1px 1px 0 rgba(255,235,190,0.18), inset -2px 0 6px rgba(0,0,0,0.75)'
        }}
      >
        {/* Procedural Bump-Mapped Leather Grain Overlay */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35 mix-blend-overlay"
          aria-hidden="true"
        >
          <filter id={filterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              seed={index + 7}
              result="noise"
            />
            <feDiffuseLighting
              in="noise"
              lightingColor="#f5e6c8"
              surfaceScale="1.6"
            >
              <feDistantLight azimuth="45" elevation="55" />
            </feDiffuseLighting>
          </filter>
          <rect width="100%" height="100%" filter={`url(#${filterId})`} />
        </svg>

        {/* Cylindrical 3D Specular & Shadow Shading */}
        <div className="spine-cylinder-shade pointer-events-none absolute inset-0" />

        {/* Worn Aged Vignette at Top & Bottom Caps */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 12%, transparent 88%, rgba(0,0,0,0.68) 100%)'
          }}
        />

        {/* Stitched Cloth Headband */}
        <div
          className="relative z-10 h-1.5 w-full opacity-85"
          style={{
            background: `repeating-linear-gradient(90deg, ${book.accentColor} 0px, ${book.accentColor} 2px, #1a120b 2px, #1a120b 4px)`
          }}
        />

        {/* Upper Raised Leather Binding Hubs (Cords) */}
        <div className="relative z-10 space-y-2.5 px-0.5 pt-2">
          <div className="h-[5px] w-full rounded-full bg-gradient-to-b from-white/20 via-black/35 to-black/80 shadow-[0_2px_3px_rgba(0,0,0,0.85)]" />
          <div
            className="mx-1 h-[1.5px] opacity-75"
            style={{ backgroundColor: book.accentColor }}
          />
          <div className="h-[5px] w-full rounded-full bg-gradient-to-b from-white/20 via-black/35 to-black/80 shadow-[0_2px_3px_rgba(0,0,0,0.85)]" />
        </div>

        {/* Gold-Leaf Embossed Title Plate (Vertical) */}
        <div className="relative z-10 my-1 flex flex-1 items-center justify-center overflow-hidden px-1">
          <div
            className="flex h-[90%] w-[82%] items-center justify-center rounded-[2px] border border-black/40 px-0.5 py-2 shadow-[inset_0_0_8px_rgba(0,0,0,0.65)]"
            style={{ backgroundColor: 'rgba(10, 8, 6, 0.34)' }}
          >
            <span
              className="line-clamp-2 text-center font-serif text-[10.5px] font-bold leading-tight tracking-[0.06em]"
              style={{
                color: '#efd08b',
                textShadow: '0 1px 2px rgba(0,0,0,0.95), 0 0 6px rgba(232,196,118,0.25)',
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                transform: 'rotate(180deg)'
              }}
            >
              {book.title}
            </span>
          </div>
        </div>

        {/* Lower Raised Binding Hubs & Gold Filigree */}
        <div className="relative z-10 space-y-2 px-0.5 pb-2.5">
          <div className="h-[5px] w-full rounded-full bg-gradient-to-b from-white/20 via-black/35 to-black/80 shadow-[0_2px_3px_rgba(0,0,0,0.85)]" />
          <div className="flex items-center justify-center gap-1">
            {isBookmarked && (
              <span
                className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_6px_#e8c476]"
                title="Bookmarked"
              />
            )}
            <span
              className="font-mono text-[8px] tracking-widest opacity-80"
              style={{ color: book.accentColor }}
            >
              {book.year.slice(0, 4)}
            </span>
          </div>
          <div className="h-[5px] w-full rounded-full bg-gradient-to-b from-white/20 via-black/35 to-black/80 shadow-[0_2px_3px_rgba(0,0,0,0.85)]" />
        </div>
      </div>

      {/* Warm Hover Rim-Light */}
      <div className="pointer-events-none absolute inset-0 rounded-t-[4px] opacity-0 ring-1 ring-gold/75 transition-opacity duration-300 group-hover:opacity-100" />
    </button>
  );
};
