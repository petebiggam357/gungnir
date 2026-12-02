import React, { useMemo, useState } from 'react';
import { Search, ScrollText, X } from 'lucide-react';
import { searchConcordance } from './concordance';
import { ThreeLibraryScene } from './three/ThreeLibraryScene';
import { PublicDomainBook } from '../types/gungnir';
import { soundEngine } from '../audio/SoundEngine';

interface Props {
  onOpenBook: (book: PublicDomainBook, initialChapterIndex?: number) => void;
  bookmarks: string[];
  hasMosaicKey: boolean;
  onDiscoverMosaicKey: () => void;
  discoveredLatinSecrets: string[];
  onDiscoverLatinSecret: (secretId: string) => void;
  onPinToGrimoire: (title: string, excerpt: string, sourceId: string) => void;
  onOpenLatinCourse: () => void;
}

export const InteractiveLibrary: React.FC<Props> = ({
  onOpenBook,
  hasMosaicKey,
  onDiscoverMosaicKey,
  discoveredLatinSecrets,
  onDiscoverLatinSecret,
  onPinToGrimoire,
  onOpenLatinCourse
}) => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const concordanceHits = useMemo(
    () => (searchQuery.trim().length >= 2 ? searchConcordance(searchQuery, 16) : []),
    [searchQuery]
  );

  return (
    <div className="relative z-20 h-full w-full overflow-hidden bg-void">
      {/* Real-Time 3D Walkable Ancient Library */}
      <ThreeLibraryScene
        onOpenBook={onOpenBook}
        hasMosaicKey={hasMosaicKey}
        onDiscoverMosaicKey={onDiscoverMosaicKey}
        discoveredLatinSecrets={discoveredLatinSecrets}
        onDiscoverLatinSecret={onDiscoverLatinSecret}
        onPinToGrimoire={onPinToGrimoire}
        onOpenLatinCourse={onOpenLatinCourse}
      />

      {/* Minimal Top-Left Concordance Search Trigger */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setShowSearch((v) => !v);
        }}
        className="absolute left-5 top-4 z-20 flex items-center gap-1.5 rounded-full border border-brass/35 bg-obsidian/75 px-3.5 py-1.5 text-[11px] text-vellum/85 backdrop-blur-md transition hover:border-gold hover:text-gold"
      >
        <Search className="h-3.5 w-3.5 text-brass" /> Concordance
      </button>

      {/* Collapsible Concordance Search Overlay */}
      {showSearch && (
        <div className="absolute left-5 top-14 z-30 w-96 max-w-[90vw] rounded-2xl border border-brass/45 bg-obsidian/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-aether">
              <ScrollText className="h-3.5 w-3.5" /> 91-Volume Concordance
            </span>
            <button
              type="button"
              onClick={() => setShowSearch(false)}
              className="rounded p-1 text-vellum/60 hover:text-gold"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any term (e.g. Sophia, Yggdrasil, Mosaic)..."
            className="mt-2.5 w-full rounded-lg border border-brass/35 bg-void px-3 py-2 text-xs text-parchment placeholder:text-vellum/40 focus:border-aether focus:outline-none"
          />

          <div className="mt-3 max-h-72 space-y-2 overflow-y-auto">
            {searchQuery.trim().length < 2 ? (
              <p className="py-4 text-center font-serif text-xs italic text-vellum/55">
                Type 2+ characters to search across all 91 offline public-domain volumes.
              </p>
            ) : concordanceHits.length === 0 ? (
              <p className="py-4 text-center font-serif text-xs italic text-vellum/55">
                No matching passages found.
              </p>
            ) : (
              concordanceHits.map((hit) => (
                <button
                  key={`${hit.book.id}-${hit.chapterIndex}`}
                  type="button"
                  onClick={() => {
                    soundEngine.playPageTurn();
                    setShowSearch(false);
                    onOpenBook(hit.book, hit.chapterIndex);
                  }}
                  className="w-full rounded-xl border border-brass/25 bg-void/85 p-3 text-left transition hover:border-gold"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-aether">
                    <span className="truncate">{hit.book.title}</span>
                    <span className="text-gold">{hit.matchCount}×</span>
                  </div>
                  <div className="mt-0.5 font-serif text-xs font-semibold text-brass">
                    {hit.chapterTitle}
                  </div>
                  <p className="mt-1 line-clamp-2 font-serif text-[11px] italic text-parchment/80">
                    {hit.snippet}
                  </p>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
