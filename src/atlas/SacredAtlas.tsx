import React, { useState } from 'react';
import { Compass, Flag, Users } from 'lucide-react';
import { MYSTERY_VAULTS } from '../vaults/vaultData';
import { MysteryVault } from '../types/gungnir';
import { ThreeGlobe, VAULT_GEO } from './ThreeGlobe';
import { soundEngine } from '../audio/SoundEngine';

interface Props {
  onSelectVault: (vaultId: string) => void;
}

function formatYear(year: number): string {
  return year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;
}

export const SacredAtlas: React.FC<Props> = ({ onSelectVault }) => {
  const [year, setYear] = useState(200);
  const [focusedVault, setFocusedVault] = useState<MysteryVault>(MYSTERY_VAULTS[1]);

  const activeVaults = MYSTERY_VAULTS.filter(
    (v) => year >= v.eraRange[0] && year <= v.eraRange[1]
  );

  return (
    <div className="relative z-20 flex h-full w-full flex-col overflow-hidden bg-void/95">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brass/30 bg-obsidian/95 px-6 py-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.24em] text-aether">
            3D Holographic Armillary Globe • 1600 BCE – 1700 CE
          </div>
          <h2 className="font-serif text-xl font-bold text-gold">
            Sacred Atlas &amp; Timeline Globe
          </h2>
        </div>

        {/* Epoch Scrubber */}
        <div className="flex items-center gap-3 rounded-xl border border-brass/35 bg-void/90 px-4 py-2">
          <Compass className="h-4 w-4 text-brass" />
          <input
            type="range"
            min={-1600}
            max={1700}
            step={25}
            value={year}
            onChange={(e) => setYear(Number.parseInt(e.target.value, 10))}
            className="w-40 accent-gold sm:w-56"
          />
          <span className="w-20 text-right font-mono text-sm font-bold text-gold">
            {formatYear(year)}
          </span>
        </div>
      </div>

      {/* Main Split: 3D Spinning Globe + Selected Flag Pin Dossier */}
      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        <div className="relative flex-1 bg-[radial-gradient(circle_at_center,_rgba(26,38,58,0.45)_0%,_rgba(7,8,11,1)_75%)]">
          <ThreeGlobe
            year={year}
            selectedVaultId={focusedVault.id}
            onSelectVaultPin={(v) => setFocusedVault(v)}
          />
          <div className="pointer-events-none absolute left-4 top-3 rounded-full border border-brass/25 bg-obsidian/70 px-3 py-1 text-[10px] text-vellum/75 backdrop-blur-sm">
            Drag to Spin Globe • Click any 3D Flag Pin ({activeVaults.length} Active in {formatYear(year)})
          </div>
        </div>

        {/* Right Flag Pin Dossier Panel */}
        <aside className="flex w-full shrink-0 flex-col justify-between overflow-y-auto border-t border-brass/30 bg-obsidian/95 p-6 pb-28 lg:w-96 lg:border-l lg:border-t-0">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-aether">
              <Flag className="h-3.5 w-3.5" style={{ color: focusedVault.color }} />
              {focusedVault.region}
            </div>
            <h3 className="mt-1 font-serif text-2xl font-bold text-gold">
              {focusedVault.name}
            </h3>
            <p className="text-xs text-brass">
              {focusedVault.tradition} • {focusedVault.era}
            </p>

            {/* Key Historical Figures */}
            <div className="mt-4 rounded-xl border border-brass/25 bg-void/80 p-3.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brass">
                <Users className="h-3.5 w-3.5" /> Key Figures &amp; Lineage
              </div>
              <p className="mt-1 font-serif text-xs text-gold">
                {VAULT_GEO[focusedVault.id]?.keyFigures}
              </p>
            </div>

            <p className="mt-4 font-serif text-sm leading-relaxed text-parchment/90">
              {focusedVault.summary}
            </p>

            {/* Active Epoch Quick-Jump Flags */}
            <div className="mt-5">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brass/80">
                Active Schools in {formatYear(year)}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeVaults.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setFocusedVault(v);
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[11px] transition ${
                      v.id === focusedVault.id
                        ? 'border-gold bg-gold/15 text-gold'
                        : 'border-brass/25 bg-void text-vellum/75 hover:border-brass'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onSelectVault(focusedVault.id);
            }}
            className="mt-6 w-full rounded-lg bg-gradient-to-r from-brass to-gold py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian hover:brightness-110"
          >
            Enter {focusedVault.name} Vault →
          </button>
        </aside>
      </div>
    </div>
  );
};
