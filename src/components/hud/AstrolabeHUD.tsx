import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  FlaskConical,
  GraduationCap,
  KeyRound,
  Map,
  NotebookPen,
  Settings,
  Sparkles,
  Volume2,
  VolumeX
} from 'lucide-react';
import { AppView } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';
import gungnirCrestImg from '../../assets/art/gungnir-crest.png';

interface Props {
  activeView: AppView;
  libraryUnlocked: boolean;
  councilAccessible: boolean;
  councilUnlocked: boolean;
  solvedCount: number;
  archivistSandbox: boolean;
  soundMuted: boolean;
  onNavigate: (view: AppView) => void;
  onToggleSandbox: () => void;
  onToggleMute: () => void;
}

export const AstrolabeHUD: React.FC<Props> = ({
  activeView,
  libraryUnlocked,
  councilAccessible,
  councilUnlocked,
  solvedCount,
  archivistSandbox,
  soundMuted,
  onNavigate,
  onToggleSandbox,
  onToggleMute
}) => {
  const [showSettings, setShowSettings] = useState(false);

  const navItems: {
    id: AppView;
    label: string;
    icon: React.ReactNode;
    requiresUnlock: boolean;
  }[] = [
    { id: 'sanctum', label: 'Gate', icon: <KeyRound className="h-4 w-4" />, requiresUnlock: false },
    { id: 'puzzle', label: `Trials (${solvedCount}/33)`, icon: <Sparkles className="h-4 w-4" />, requiresUnlock: false },
    { id: 'library', label: 'Library', icon: <BookOpen className="h-4 w-4" />, requiresUnlock: true },
    { id: 'latin', label: 'Latin', icon: <GraduationCap className="h-4 w-4" />, requiresUnlock: false },
    { id: 'vaults', label: 'Vaults', icon: <Compass className="h-4 w-4" />, requiresUnlock: true },
    { id: 'constellation', label: 'Constellation', icon: <Sparkles className="h-4 w-4" />, requiresUnlock: true },
    { id: 'atlas', label: 'Atlas', icon: <Map className="h-4 w-4" />, requiresUnlock: true },
    { id: 'lexicon', label: 'Glyphs', icon: <FlaskConical className="h-4 w-4" />, requiresUnlock: true },
    { id: 'grimoire', label: 'Grimoire', icon: <NotebookPen className="h-4 w-4" />, requiresUnlock: true },
    ...(councilAccessible
      ? [
          {
            id: 'council' as AppView,
            label: councilUnlocked ? 'Council' : 'Sanctum ?',
            icon: <Sparkles className="h-4 w-4 text-crimson" />,
            requiresUnlock: false
          }
        ]
      : [])
  ];

  return (
    <>
      {/* Bottom Diegetic Brass Astrolabe Dock (subtle auto-recede during 3D exploration) */}
      <nav
        aria-label="Living Astrolabe Navigation"
        className={`fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-brass/45 bg-obsidian/80 px-3 py-1.5 shadow-[0_0_35px_rgba(0,0,0,0.85)] backdrop-blur-md transition-opacity duration-300 ${
          activeView === 'library' ? 'opacity-65 hover:opacity-100' : 'opacity-100'
        }`}
      >
        {/* Official Gungnir Raven Crest Emblem */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNavigate('sanctum');
          }}
          title="Return to Sanctum Gate"
          className="mr-1 hidden h-8 w-8 items-center justify-center rounded-full border border-gold/45 bg-void/90 p-1 transition hover:border-gold sm:flex"
        >
          <img
            src={gungnirCrestImg}
            alt="Gungnir Crest"
            className="h-full w-full object-contain"
          />
        </button>

        {navItems.map((item) => {
          const locked = item.requiresUnlock && !libraryUnlocked;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              disabled={locked}
              onClick={() => {
                soundEngine.playClick();
                onNavigate(item.id);
              }}
              title={locked ? 'Solve all 33 Trials (or enable Archivist Sandbox) to enter' : item.label}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-gradient-to-r from-brass to-gold font-bold text-obsidian shadow'
                  : locked
                  ? 'cursor-not-allowed text-vellum/25'
                  : 'text-parchment/85 hover:bg-brass/15 hover:text-gold'
              }`}
            >
              {item.icon}
              <span className="hidden md:inline">{item.label}</span>
            </button>
          );
        })}

        <div className="mx-1 h-5 w-px bg-brass/30" />

        <button
          type="button"
          onClick={onToggleMute}
          className="rounded-full p-1.5 text-brass hover:bg-brass/15 hover:text-gold"
          title={soundMuted ? 'Unmute Ambient Audio' : 'Mute Ambient Audio'}
        >
          {soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => setShowSettings((v) => !v)}
          className="rounded-full p-1.5 text-brass hover:bg-brass/15 hover:text-gold"
          title="Observatory Settings"
        >
          <Settings className="h-4 w-4" />
        </button>
      </nav>

      {/* Settings Popover */}
      {showSettings && (
        <div className="fixed bottom-20 right-6 z-50 w-80 rounded-2xl border border-brass/50 bg-obsidian/95 p-5 shadow-2xl backdrop-blur-md">
          <h3 className="font-serif text-base font-bold text-gold">Observatory Settings</h3>
          <p className="mt-1 text-xs text-vellum/75">
            Gungnir v0.0.1-alpha • Open-Source Esoteric Library
          </p>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-brass/30 bg-void/80 p-3">
            <div>
              <div className="text-xs font-semibold text-parchment">Archivist Sandbox</div>
              <div className="text-[11px] text-vellum/65">
                Unlock Library &amp; Vaults immediately for research/testing
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleSandbox();
              }}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                archivistSandbox
                  ? 'bg-aether text-obsidian'
                  : 'border border-brass/40 text-vellum'
              }`}
            >
              {archivistSandbox ? 'ON' : 'OFF'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowSettings(false)}
            className="mt-4 w-full rounded-lg border border-brass/30 py-1.5 text-xs text-parchment hover:border-gold"
          >
            Close
          </button>
        </div>
      )}
    </>
  );
};
