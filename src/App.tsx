import React, { useEffect, useState } from 'react';
import { AppView, GrimoireNote, GungnirState, PublicDomainBook } from './types/gungnir';
import { DEFAULT_STATE, loadGungnirState, saveGungnirState } from './utils/storage';
import { soundEngine } from './audio/SoundEngine';
import { AmbientCanvas } from './components/fx/AmbientCanvas';
import { SanctumGate } from './components/SanctumGate';
import { AstrolabeHUD } from './components/hud/AstrolabeHUD';
import { PuzzleChamber } from './puzzles/PuzzleChamber';
import { InteractiveLibrary } from './library/InteractiveLibrary';
import { CodexReader } from './library/CodexReader';
import { MysterySchoolVaults } from './vaults/MysterySchoolVaults';
import { SyncretismConstellation } from './atlas/SyncretismConstellation';
import { SacredAtlas } from './atlas/SacredAtlas';
import { SymbolLexicon } from './lexicon/SymbolLexicon';
import { SeekerGrimoire } from './grimoire/SeekerGrimoire';
import { CouncilOfGodheads } from './council/CouncilOfGodheads';
import { LatinAcademy } from './latin/LatinAcademy';

export const App: React.FC = () => {
  const [state, setState] = useState<GungnirState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState<AppView>('sanctum');
  const [openBook, setOpenBook] = useState<PublicDomainBook | null>(null);
  const [openBookChapter, setOpenBookChapter] = useState<number>(0);
  const [selectedVaultId, setSelectedVaultId] = useState<string | null>(null);
  const [councilPassagePrompt, setCouncilPassagePrompt] = useState<string | null>(null);

  useEffect(() => {
    void loadGungnirState().then((s) => {
      setState(s);
      soundEngine.setMuted(s.soundMuted);
      soundEngine.setVolume(s.soundVolume);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      void saveGungnirState(state);
    }
  }, [state, loaded]);

  useEffect(() => {
    const scale = Math.max(95, Math.min(150, state.uiTextScale || 118));
    document.documentElement.style.fontSize = `${scale}%`;
  }, [state.uiTextScale]);

  const libraryUnlocked = state.solvedPuzzles.length >= 33;
  const secretKeys = state.secretKeys || [];
  const councilAccessible = state.councilUnlocked || secretKeys.length >= 3;

  const grantSecretKey = (key: string) => {
    setState((prev) => {
      const existing = prev.secretKeys || [];
      if (existing.includes(key)) return prev;
      return { ...prev, secretKeys: [...existing, key] };
    });
  };

  const handlePuzzleSolved = (id: number) => {
    setState((prev) => {
      if (prev.solvedPuzzles.includes(id)) return prev;
      return {
        ...prev,
        solvedPuzzles: [...prev.solvedPuzzles, id].sort((a, b) => a - b)
      };
    });
  };

  const handleToggleBookmark = (bookId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.includes(bookId)
        ? prev.bookmarks.filter((b) => b !== bookId)
        : [...prev.bookmarks, bookId]
    }));
  };

  const handleCacheFullText = (bookId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      cachedBooks: { ...prev.cachedBooks, [bookId]: text }
    }));
  };

  const handleAddGrimoireNote = (note: Omit<GrimoireNote, 'id' | 'createdAt'>) => {
    setState((prev) => ({
      ...prev,
      grimoireNotes: [
        {
          ...note,
          id: `note-${Date.now()}`,
          createdAt: new Date().toISOString()
        },
        ...prev.grimoireNotes
      ]
    }));
  };

  const handleDeleteGrimoireNote = (id: string) => {
    setState((prev) => ({
      ...prev,
      grimoireNotes: prev.grimoireNotes.filter((n) => n.id !== id)
    }));
  };

  const handlePinToGrimoire = (title: string, excerpt: string, sourceId: string) => {
    handleAddGrimoireNote({
      title: `Pinned: ${title}`,
      sourceType: 'book',
      sourceId,
      excerpt,
      note: 'Pinned from the Gungnir Library for further study.',
      tags: ['pinned']
    });
  };

  const handleDiscoverLatinSecret = (secretId: string) => {
    setState((prev) => {
      const existing = prev.discoveredLatinSecrets || [];
      if (existing.includes(secretId)) return prev;
      return { ...prev, discoveredLatinSecrets: [...existing, secretId] };
    });
  };

  const handleCompleteLatinLesson = (lessonId: string) => {
    setState((prev) => {
      const existing = prev.completedLatinLessons || [];
      if (existing.includes(lessonId)) return prev;
      return { ...prev, completedLatinLessons: [...existing, lessonId] };
    });
  };

  const handleSelectVaultFromMap = (vaultId: string) => {
    setSelectedVaultId(vaultId);
    setView('vaults');
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-void text-parchment">
      <AmbientCanvas intensity={view === 'sanctum' || view === 'library' ? 'mystic' : 'calm'} />

      {view === 'sanctum' && (
        <SanctumGate
          solvedCount={state.solvedPuzzles.length}
          libraryUnlocked={libraryUnlocked}
          secretDiscoveredCount={secretKeys.length}
          councilUnlocked={state.councilUnlocked}
          onBeginTrials={() => setView('puzzle')}
          onEnterLibrary={() => setView('library')}
          onDiscoverSanctumKey={() => grantSecretKey('raven_eye')}
          onEnterCouncil={() => setView('council')}
        />
      )}

      {view === 'puzzle' && (
        <PuzzleChamber
          puzzleId={state.currentPuzzleId}
          solvedPuzzles={state.solvedPuzzles}
          onSelectPuzzle={(id) => setState((prev) => ({ ...prev, currentPuzzleId: id }))}
          onPuzzleSolved={handlePuzzleSolved}
          onEnterLibrary={() => setView('library')}
        />
      )}

      {view === 'library' && (
        <InteractiveLibrary
          onOpenBook={(book, chapterIdx = 0) => {
            setOpenBookChapter(chapterIdx);
            setOpenBook(book);
          }}
          bookmarks={state.bookmarks}
          hasMosaicKey={secretKeys.includes('mosaic_pillar')}
          onDiscoverMosaicKey={() => grantSecretKey('mosaic_pillar')}
          discoveredLatinSecrets={state.discoveredLatinSecrets || []}
          onDiscoverLatinSecret={handleDiscoverLatinSecret}
          onPinToGrimoire={handlePinToGrimoire}
          onOpenLatinCourse={() => setView('latin')}
        />
      )}

      {view === 'latin' && (
        <LatinAcademy
          completedLessons={state.completedLatinLessons || []}
          discoveredLatinSecrets={state.discoveredLatinSecrets || []}
          onCompleteLesson={handleCompleteLatinLesson}
          onPinToGrimoire={handlePinToGrimoire}
          onEnterLibrary={libraryUnlocked ? () => setView('library') : undefined}
        />
      )}

      {view === 'vaults' && (
        <MysterySchoolVaults
          initialVaultId={selectedVaultId}
          onOpenBook={(book) => {
            setOpenBookChapter(0);
            setOpenBook(book);
          }}
          onPinToGrimoire={handlePinToGrimoire}
        />
      )}

      {view === 'constellation' && (
        <SyncretismConstellation onSelectVault={handleSelectVaultFromMap} />
      )}

      {view === 'atlas' && <SacredAtlas onSelectVault={handleSelectVaultFromMap} />}

      {view === 'lexicon' && (
        <SymbolLexicon onDiscoverEuclidKey={() => grantSecretKey('euclid_47')} />
      )}

      {view === 'grimoire' && (
        <SeekerGrimoire
          notes={state.grimoireNotes}
          onAddNote={handleAddGrimoireNote}
          onDeleteNote={handleDeleteGrimoireNote}
        />
      )}

      {view === 'council' && (
        <CouncilOfGodheads
          councilUnlocked={state.councilUnlocked}
          secretKeys={secretKeys}
          initialPrompt={councilPassagePrompt}
          onClearInitialPrompt={() => setCouncilPassagePrompt(null)}
          onUnlockCouncil={() => setState((prev) => ({ ...prev, councilUnlocked: true }))}
        />
      )}

      <AstrolabeHUD
        activeView={view}
        libraryUnlocked={libraryUnlocked}
        councilAccessible={councilAccessible}
        councilUnlocked={state.councilUnlocked}
        solvedCount={state.solvedPuzzles.length}
        soundMuted={state.soundMuted}
        uiTextScale={state.uiTextScale || 118}
        onChangeTextScale={(nextScale) =>
          setState((prev) => ({
            ...prev,
            uiTextScale: Math.max(95, Math.min(150, nextScale))
          }))
        }
        onNavigate={(v) => setView(v)}
        onToggleMute={() =>
          setState((prev) => {
            const next = !prev.soundMuted;
            soundEngine.setMuted(next);
            return { ...prev, soundMuted: next };
          })
        }
      />

      {openBook && (
        <CodexReader
          book={openBook}
          initialChapterIndex={openBookChapter}
          isBookmarked={state.bookmarks.includes(openBook.id)}
          councilUnlocked={state.councilUnlocked}
          onToggleBookmark={handleToggleBookmark}
          onPinToGrimoire={handlePinToGrimoire}
          onAskCouncil={(bookTitle, passage) => {
            setOpenBook(null);
            setCouncilPassagePrompt(
              `Analyze this passage from "${bookTitle}" and connect it to parallel mystery school traditions:\n\n"${passage}"`
            );
            setView('council');
          }}
          onClose={() => setOpenBook(null)}
        />
      )}
    </div>
  );
};

export default App;
