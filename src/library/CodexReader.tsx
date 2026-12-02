import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Columns2,
  ExternalLink,
  Highlighter,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { PublicDomainBook } from '../types/gungnir';
import { PUBLIC_DOMAIN_BOOKS } from './catalog/publicDomainBooks';
import { openExternalLink } from '../utils/storage';
import { soundEngine } from '../audio/SoundEngine';
import { IlluminatedPlate } from './plates/IlluminatedPlate';
import parchmentImg from '../assets/art/codex-parchment.jpg';
import shelfBackdropImg from '../assets/art/shelf-backdrop.jpg';

interface Props {
  book: PublicDomainBook;
  initialChapterIndex?: number;
  isBookmarked: boolean;
  councilUnlocked?: boolean;
  onToggleBookmark: (bookId: string) => void;
  onPinToGrimoire: (title: string, excerpt: string, sourceId: string) => void;
  onAskCouncil?: (bookTitle: string, passage: string) => void;
  onClose: () => void;
}

interface PageSpread {
  leftTitle?: string;
  leftContent?: string;
  isCoverPlate?: boolean;
  rightTitle: string;
  rightContent: string;
  chapterIndex: number;
}

export const CodexReader: React.FC<Props> = ({
  book,
  initialChapterIndex = 0,
  isBookmarked,
  councilUnlocked = false,
  onToggleBookmark,
  onPinToGrimoire,
  onAskCouncil,
  onClose
}) => {
  const [spreadIdx, setSpreadIdx] = useState(initialChapterIndex);
  const [flipState, setFlipState] = useState<'idle' | 'next' | 'prev'>('idle');
  const [fontSize, setFontSize] = useState(16);
  const [compareBookId, setCompareBookId] = useState<string>('');
  const [fullPages, setFullPages] = useState<string[] | null>(null);
  const leftPageRef = useRef<HTMLDivElement | null>(null);
  const rightPageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (leftPageRef.current) leftPageRef.current.scrollTop = 0;
    if (rightPageRef.current) rightPageRef.current.scrollTop = 0;
  }, [spreadIdx, book.id, compareBookId]);

  useEffect(() => {
    let cancelled = false;
    setFullPages(null);
    setSpreadIdx(initialChapterIndex);

    // Load full unabridged locally bundled edition from public/books/<id>.json
    void fetch(`./books/${book.id}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { pages?: string[] } | null) => {
        if (!cancelled && data?.pages && data.pages.length > 0) {
          setFullPages(data.pages);
        }
      })
      .catch(() => {
        // Fallback cleanly to built-in chapters
      });

    return () => {
      cancelled = true;
    };
  }, [book.id, initialChapterIndex]);

  const compareBook = useMemo(
    () => PUBLIC_DOMAIN_BOOKS.find((b) => b.id === compareBookId) || null,
    [compareBookId]
  );

  const spreads: PageSpread[] = useMemo(() => {
    if (fullPages && fullPages.length > 0) {
      const list: PageSpread[] = [
        {
          isCoverPlate: true,
          rightTitle: `${book.title} — Page 1`,
          rightContent: fullPages[0],
          chapterIndex: 0
        }
      ];
      for (let p = 1; p < fullPages.length; p += 2) {
        list.push({
          leftTitle: `${book.title} — Page ${p + 1}`,
          leftContent: fullPages[p],
          rightTitle:
            p + 1 < fullPages.length
              ? `${book.title} — Page ${p + 2}`
              : 'Finis (End of Volume)',
          rightContent:
            p + 1 < fullPages.length
              ? fullPages[p + 1]
              : `End of ${book.title} (${fullPages.length} pages — ${book.publicDomainBasis}).`,
          chapterIndex: Math.floor(p / 2) + 1
        });
      }
      return list;
    }

    const list: PageSpread[] = [];
    book.chapters.forEach((ch, idx) => {
      if (idx === 0) {
        list.push({
          isCoverPlate: true,
          rightTitle: ch.title,
          rightContent: ch.content,
          chapterIndex: idx
        });
      } else {
        const words = ch.content.split(/\s+/);
        if (words.length > 95) {
          const mid = Math.ceil(words.length / 2);
          list.push({
            leftTitle: ch.title,
            leftContent: words.slice(0, mid).join(' '),
            rightTitle: `${ch.title} (cont.)`,
            rightContent: words.slice(mid).join(' '),
            chapterIndex: idx
          });
        } else {
          list.push({
            leftTitle: book.title,
            leftContent: `${book.summary}\n\nTradition: ${book.tradition}\nProvenance: ${book.publicDomainBasis}`,
            rightTitle: ch.title,
            rightContent: ch.content,
            chapterIndex: idx
          });
        }
      }
    });
    return list;
  }, [book, fullPages]);

  const current = spreads[spreadIdx] || spreads[0];
  const nextSpread = spreads[spreadIdx + 1] || current;
  const prevSpread = spreads[spreadIdx - 1] || current;

  const turnPage = (dir: 'next' | 'prev') => {
    if (flipState !== 'idle') return;
    if (dir === 'next' && spreadIdx >= spreads.length - 1) return;
    if (dir === 'prev' && spreadIdx <= 0) return;

    soundEngine.playPageTurn();
    setFlipState(dir);
    setTimeout(() => {
      setSpreadIdx((i) => (dir === 'next' ? i + 1 : i - 1));
      setFlipState('idle');
    }, 780);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') turnPage('next');
      if (e.key === 'ArrowLeft') turnPage('prev');
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [spreadIdx, flipState]);

  const renderLeftContent = (spread: PageSpread) => {
    if (compareBook) {
      return (
        <article>
          <div className="text-[10px] uppercase tracking-widest text-[#7a5a2d]">
            Comparative Study • {compareBook.tradition}
          </div>
          <h4 className="mt-1 font-serif text-lg font-bold text-[#3b2812]">
            {compareBook.title} — {compareBook.chapters[0]?.title}
          </h4>
          <div className="my-3 h-px bg-[#8c6d46]/40" />
          <p
            className="whitespace-pre-line font-serif leading-relaxed"
            style={{ fontSize: `${fontSize}px` }}
          >
            {compareBook.chapters[0]?.content}
          </p>
        </article>
      );
    }

    if (spread.isCoverPlate) {
      return (
        <div className="my-auto flex flex-col items-center text-center">
          <IlluminatedPlate wing={book.wing} title={book.title} />
          <h3 className="mt-4 font-serif text-xl font-bold text-[#3b2812]">{book.title}</h3>
          <p className="mt-1 text-xs italic text-[#5a3e1b]">
            {book.author}
            {book.translator ? ` • Trans. ${book.translator}` : ''}
          </p>
          <p className="mt-3 max-w-sm font-serif text-xs leading-relaxed text-[#3b2812]/85">
            {book.summary}
          </p>
        </div>
      );
    }

    return (
      <article>
        <h4 className="font-serif text-lg font-bold text-[#3b2812]">{spread.leftTitle}</h4>
        <div className="my-3 h-px bg-[#8c6d46]/40" />
        <p
          className="whitespace-pre-line font-serif leading-relaxed"
          style={{ fontSize: `${fontSize}px` }}
        >
          {spread.leftContent}
        </p>
      </article>
    );
  };

  const renderRightContent = (spread: PageSpread, spreadNumber: number) => (
    <article>
      <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#7a5a2d]">
        <span>{book.tradition}</span>
        <span>
          Spread {spreadNumber} of {spreads.length}
        </span>
      </div>
      <h4 className="mt-1 font-serif text-xl font-bold text-[#3b2812]">{spread.rightTitle}</h4>
      <div className="my-3 h-px bg-[#8c6d46]/40" />
      <p
        className="whitespace-pre-line font-serif leading-relaxed"
        style={{ fontSize: `${fontSize}px` }}
      >
        {spread.rightContent}
      </p>
    </article>
  );

  // Underlying stationary left/right spreads during a 180-degree leaf turn
  const baseLeftSpread = flipState === 'prev' ? prevSpread : current;
  const baseRightSpread = flipState === 'next' ? nextSpread : current;
  const baseRightNum = flipState === 'next' ? spreadIdx + 2 : spreadIdx + 1;

  // Front & back faces of the physically turning 3D leaf
  const leafFrontSpread = flipState === 'next' ? current : prevSpread;
  const leafFrontNum = flipState === 'next' ? spreadIdx + 1 : spreadIdx;
  const leafBackSpread = flipState === 'next' ? nextSpread : current;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-5">
      {/* Top Lectern Toolbar */}
      <div className="z-20 mb-3 flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 rounded-xl border border-brass/40 bg-obsidian/95 px-5 py-2.5 shadow-xl">
        <div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-aether">
            {book.tradition} • {book.publicDomainBasis}
          </span>
          <h2 className="font-serif text-lg font-bold text-gold">{book.title}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Full-Book Page Jump Scrubber */}
          {spreads.length > 2 && (
            <div className="flex items-center gap-2 rounded-lg border border-brass/35 bg-void/90 px-2.5 py-1 text-[11px] text-vellum">
              <span className="font-mono text-gold">
                {spreadIdx + 1}/{spreads.length}
              </span>
              <input
                type="range"
                min={0}
                max={spreads.length - 1}
                value={spreadIdx}
                onChange={(e) => setSpreadIdx(Number.parseInt(e.target.value, 10))}
                className="w-20 accent-gold sm:w-28"
                title="Jump to any spread in the full book"
              />
            </div>
          )}

          <div className="flex items-center gap-1 rounded-lg border border-brass/35 bg-void/90 px-2 py-1">
            <Columns2 className="h-3.5 w-3.5 text-brass" />
            <select
              value={compareBookId}
              onChange={(e) => {
                soundEngine.playPageTurn();
                setCompareBookId(e.target.value);
              }}
              aria-label="Compare side-by-side with another tome"
              className="max-w-[150px] bg-transparent text-xs text-parchment focus:outline-none"
            >
              <option value="" className="bg-obsidian text-parchment">
                Compare Tome...
              </option>
              {PUBLIC_DOMAIN_BOOKS.filter((b) => b.id !== book.id).map((b) => (
                <option key={b.id} value={b.id} className="bg-obsidian text-parchment">
                  {b.title}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setFontSize((s) => Math.max(13, s - 1))}
            className="rounded border border-brass/30 px-2 py-1 text-xs text-parchment hover:border-gold"
          >
            A-
          </button>
          <button
            type="button"
            onClick={() => setFontSize((s) => Math.min(21, s + 1))}
            className="rounded border border-brass/30 px-2 py-1 text-xs text-parchment hover:border-gold"
          >
            A+
          </button>

          {councilUnlocked && onAskCouncil && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onAskCouncil(
                  book.title,
                  `${current.rightTitle}: ${current.rightContent.slice(0, 420)}`
                );
              }}
              className="flex items-center gap-1 rounded-lg border border-gold/60 bg-crimson/25 px-3 py-1 text-xs font-semibold text-gold hover:bg-crimson/40"
            >
              <Sparkles className="h-3.5 w-3.5" /> Ask Council
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onToggleBookmark(book.id);
            }}
            className={`flex items-center gap-1 rounded-lg border px-3 py-1 text-xs transition ${
              isBookmarked
                ? 'border-gold bg-gold/20 text-gold'
                : 'border-brass/30 text-parchment hover:border-gold'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onPinToGrimoire(
                book.title,
                current.rightContent.slice(0, 260) + '...',
                book.id
              );
            }}
            className="flex items-center gap-1 rounded-lg border border-aether/40 bg-aether/10 px-3 py-1 text-xs text-aether hover:bg-aether/20"
          >
            <Highlighter className="h-3.5 w-3.5" /> Pin
          </button>

          <button
            type="button"
            onClick={() => openExternalLink(book.archiveUrl)}
            className="flex items-center gap-1 rounded-lg border border-brass/30 px-3 py-1 text-xs text-vellum hover:border-gold"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Provenance
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-brass/30 p-1.5 text-vellum hover:border-crimson hover:text-red-300"
            aria-label="Return Tome to Shelf"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Photorealistic Carved Mahogany & Brass Reading Lectern */}
      <div className="book-stage relative flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden rounded-3xl border-2 border-[#6e4d2c] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.98)] sm:p-8">
        <img
          src={shelfBackdropImg}
          alt="Mahogany Lectern Backdrop"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover brightness-[0.35] blur-[2px]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(232,196,118,0.12), rgba(10,7,4,0.88) 72%)'
          }}
        />

        {/* Physical Leather-Bound Open Tome with Stacked Gilded Page Edges */}
        <div
          className="relative z-10 flex h-full max-h-[73vh] w-full max-w-5xl rounded-xl p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.95)]"
          style={{
            backgroundColor: book.spineColor,
            boxShadow:
              '0 28px 70px rgba(0,0,0,0.95), inset 0 0 18px rgba(0,0,0,0.85), 0 0 0 2px rgba(201,162,94,0.45)'
          }}
        >
          {/* Left Stacked Paper-Block Thickness */}
          <div className="page-stack-left hidden w-3.5 shrink-0 rounded-l-sm sm:block" />

          {/* Open Two-Page Spread Container */}
          <div className="relative grid flex-1 grid-cols-1 overflow-visible md:grid-cols-2">
            {/* Crimson Silk Bookmark Ribbon */}
            {isBookmarked && (
              <div className="pointer-events-none absolute left-1/2 top-0 z-40 h-32 w-3.5 -translate-x-1/2 rounded-b-sm bg-gradient-to-b from-crimson via-red-900 to-red-950 shadow-lg" />
            )}

            {/* Stationary Left Page */}
            <div
              ref={leftPageRef}
              className="relative flex flex-col justify-between overflow-y-auto border-r border-[#8c6d46]/60 p-6 text-[#1e1810] sm:p-9"
              style={{
                backgroundImage: `url(${parchmentImg})`,
                backgroundSize: 'cover',
                boxShadow: 'inset -26px 0 38px rgba(32, 18, 6, 0.34)'
              }}
            >
              {renderLeftContent(baseLeftSpread)}

              <button
                type="button"
                disabled={spreadIdx === 0 || flipState !== 'idle'}
                onClick={() => turnPage('prev')}
                className="group mt-4 flex items-center gap-1 self-start rounded px-2 py-1 text-xs font-bold text-[#5a3e1b] transition hover:bg-[#8c6d46]/20 disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                Turn Back
              </button>
            </div>

            {/* Stationary Right Page */}
            <div
              ref={rightPageRef}
              className="relative flex flex-col justify-between overflow-y-auto p-6 text-[#1e1810] sm:p-9"
              style={{
                backgroundImage: `url(${parchmentImg})`,
                backgroundSize: 'cover',
                boxShadow: 'inset 26px 0 38px rgba(32, 18, 6, 0.34)'
              }}
            >
              {renderRightContent(baseRightSpread, baseRightNum)}

              {/* Interactive Curling Bottom-Right Corner Button */}
              <button
                type="button"
                disabled={spreadIdx >= spreads.length - 1 || flipState !== 'idle'}
                onClick={() => turnPage('next')}
                className="group mt-4 flex items-center gap-1 self-end rounded px-2 py-1 text-xs font-bold text-[#5a3e1b] transition hover:bg-[#8c6d46]/20 disabled:opacity-30"
              >
                Turn Page
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              {spreadIdx < spreads.length - 1 && flipState === 'idle' && (
                <button
                  type="button"
                  onClick={() => turnPage('next')}
                  aria-label="Curl corner to turn page"
                  className="absolute bottom-0 right-0 h-11 w-11 cursor-pointer transition-all duration-300 hover:h-16 hover:w-16"
                  style={{
                    background:
                      'linear-gradient(135deg, transparent 48%, rgba(60,38,14,0.28) 50%, #e7d5af 53%, #cbb282 100%)',
                    boxShadow: '-3px -3px 8px rgba(0,0,0,0.22)'
                  }}
                />
              )}
            </div>

            {/* True 180-Degree Double-Sided 3D Turning Page Leaf */}
            {flipState !== 'idle' && (
              <div
                className={`book-leaf pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-1/2 md:block ${
                  flipState === 'next' ? 'animate-page-next' : 'animate-page-prev'
                }`}
              >
                {/* Front Face (Right Page lifting off) */}
                <div
                  className="book-leaf-face absolute inset-0 overflow-hidden p-9 text-[#1e1810]"
                  style={{
                    backgroundImage: `url(${parchmentImg})`,
                    backgroundSize: 'cover',
                    boxShadow:
                      'inset 26px 0 38px rgba(32,18,6,0.38), 10px 0 28px rgba(0,0,0,0.45)'
                  }}
                >
                  {renderRightContent(leafFrontSpread, leafFrontNum)}
                </div>

                {/* Back Face (Incoming Left Page settling across the spine) */}
                <div
                  className="book-leaf-face book-leaf-back absolute inset-0 overflow-hidden p-9 text-[#1e1810]"
                  style={{
                    backgroundImage: `url(${parchmentImg})`,
                    backgroundSize: 'cover',
                    boxShadow:
                      'inset -26px 0 38px rgba(32,18,6,0.38), -10px 0 28px rgba(0,0,0,0.45)'
                  }}
                >
                  {renderLeftContent(leafBackSpread)}
                </div>
              </div>
            )}
          </div>

          {/* Right Stacked Paper-Block Thickness */}
          <div className="page-stack-right hidden w-3.5 shrink-0 rounded-r-sm sm:block" />
        </div>
      </div>
    </div>
  );
};
