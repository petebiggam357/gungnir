import { GungnirState } from '../types/gungnir';

const STORAGE_KEY = 'gungnir_state_v1';

export const DEFAULT_STATE: GungnirState = {
  solvedPuzzles: [],
  currentPuzzleId: 1,
  archivistSandbox: false,
  soundMuted: false,
  soundVolume: 0.35,
  bookmarks: [],
  cachedBooks: {},
  secretKeys: [],
  councilUnlocked: false,
  completedLatinLessons: [],
  discoveredLatinSecrets: [],
  uiTextScale: 118,
  grimoireNotes: [
    {
      id: 'init-note-1',
      title: 'On the 33 Gates of Gungnir',
      sourceType: 'custom',
      sourceId: 'sanctum',
      excerpt: 'Nine nights I hung on the wind-rocked tree, pierced with a spear...',
      note: 'Record observations from the three trials here. Highlights from public-domain tomes and Mystery School Vaults can be pinned directly into this Grimoire.',
      tags: ['initiation', 'havamal', 'notes'],
      createdAt: '2026-12-01T00:00:00.000Z'
    }
  ]
};

declare global {
  interface Window {
    gungnirAPI?: {
      loadState: (key: string) => Promise<unknown>;
      saveState: (key: string, value: unknown) => Promise<boolean>;
      openExternal: (url: string) => Promise<boolean>;
      platform: string;
    };
  }
}

export async function loadGungnirState(): Promise<GungnirState> {
  try {
    if (window.gungnirAPI) {
      const data = (await window.gungnirAPI.loadState(STORAGE_KEY)) as Partial<GungnirState> | null;
      if (data) return { ...DEFAULT_STATE, ...data };
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<GungnirState>) };
    }
  } catch {
    // Fallback to default state
  }
  return DEFAULT_STATE;
}

export async function saveGungnirState(state: GungnirState): Promise<void> {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (window.gungnirAPI) {
      await window.gungnirAPI.saveState(STORAGE_KEY, state);
    }
  } catch {
    // Ignore storage write errors in restricted environments
  }
}

export function openExternalLink(url: string): void {
  if (window.gungnirAPI) {
    void window.gungnirAPI.openExternal(url);
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
