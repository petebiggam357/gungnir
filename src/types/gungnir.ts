export type AppView =
  | 'sanctum'
  | 'puzzle'
  | 'library'
  | 'latin'
  | 'vaults'
  | 'constellation'
  | 'atlas'
  | 'lexicon'
  | 'grimoire'
  | 'council';

export type TrialId = 'earth' | 'fire' | 'aether';

export type PuzzleMechanic =
  | 'cipher_wheel'
  | 'magic_square'
  | 'alchemy_crucible'
  | 'sigil_trace'
  | 'harmonic_strings'
  | 'star_astrolabe'
  | 'codex_reveal'
  | 'chronos_lock';

export interface PuzzleConfig {
  // cipher_wheel
  cipherType?: 'caesar' | 'atbash' | 'futhark' | 'alberti' | 'ogham' | 'isopsephy';
  encodedText?: string;
  targetPlaintext?: string;
  expectedShift?: number;
  ringAlphabet?: string[];
  // magic_square
  gridSize?: number;
  targetSum?: number;
  presetCells?: (number | null)[];
  // alchemy_crucible
  availableElements?: { id: string; symbol: string; name: string; color: string }[];
  targetSequence?: string[];
  // sigil_trace
  nodes?: { id: string; label: string; x: number; y: number }[];
  targetPath?: string[];
  // harmonic_strings
  targetRatios?: number[];
  stringLabels?: string[];
  // star_astrolabe
  rings?: { id: string; label: string; options: string[]; targetIndex: number }[];
  // codex_reveal
  hiddenClue?: string;
  manuscriptLines?: string[];
  revealAnswer?: string;
  // chronos_lock
  tumblers?: { id: string; label: string; choices: string[]; targetIndex: number }[];
}

export interface PuzzleDefinition {
  id: number; // 1..33
  trial: TrialId;
  title: string;
  subtitle: string;
  tradition: string;
  era: string;
  mechanic: PuzzleMechanic;
  prompt: string;
  codexTitle: string;
  codexLore: string;
  hint: string;
  config: PuzzleConfig;
}

export interface GrimoireNote {
  id: string;
  title: string;
  sourceType: 'book' | 'vault' | 'symbol' | 'puzzle' | 'custom';
  sourceId: string;
  excerpt: string;
  note: string;
  tags: string[];
  createdAt: string;
}

export interface GungnirState {
  solvedPuzzles: number[];
  currentPuzzleId: number;
  archivistSandbox: boolean;
  soundMuted: boolean;
  soundVolume: number;
  bookmarks: string[];
  cachedBooks: Record<string, string>;
  grimoireNotes: GrimoireNote[];
  secretKeys: string[];
  councilUnlocked: boolean;
  completedLatinLessons: string[];
  discoveredLatinSecrets: string[];
  uiTextScale: number;
}

export type LibraryWingId =
  | 'norse'
  | 'hermetic'
  | 'kabbalah'
  | 'eastern'
  | 'egyptian_gnostic'
  | 'sacred_geometry';

export interface PublicDomainBook {
  id: string;
  title: string;
  author: string;
  translator?: string;
  year: string;
  publicDomainBasis: string;
  wing: LibraryWingId;
  tradition: string;
  summary: string;
  spineColor: string;
  accentColor: string;
  gutenbergId?: number;
  archiveUrl: string;
  chapters: {
    title: string;
    content: string;
  }[];
}

export interface MysteryVault {
  id: string;
  name: string;
  tradition: string;
  era: string;
  region: string;
  coords: { x: number; y: number }; // percentage on Sacred Atlas
  eraRange: [number, number]; // negative = BCE
  color: string;
  summary: string;
  lineage: string;
  practices: string[];
  witnessAccounts: {
    source: string;
    date: string;
    excerpt: string;
  }[];
  materiaSacra: {
    name: string;
    role: string;
    notes: string;
  }[];
  relatedVaultIds: string[];
  relatedBookIds: string[];
  keySymbols: string[];
}
