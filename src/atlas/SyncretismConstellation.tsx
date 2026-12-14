import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MYSTERY_VAULTS } from '../vaults/vaultData';
import { soundEngine } from '../audio/SoundEngine';
import sanctumSceneImg from '../assets/art/sanctum-scene.webp';

interface Props {
  onSelectVault: (vaultId: string) => void;
}

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  eleusinian: { x: 25, y: 28 },
  orphic: { x: 18, y: 50 },
  pythagorean: { x: 35, y: 45 },
  neoplatonic: { x: 46, y: 30 },
  hermetic: { x: 56, y: 52 },
  gnostic: { x: 68, y: 36 },
  mithraic: { x: 42, y: 68 },
  kabbalah: { x: 70, y: 66 },
  rosicrucian: { x: 84, y: 48 },
  'norse-seidr': { x: 18, y: 76 },
  vedic: { x: 82, y: 22 },
  taoist: { x: 88, y: 74 }
};

export const SyncretismConstellation: React.FC<Props> = ({ onSelectVault }) => {
  const [hoveredId, setHoveredId] = useState<string | null>('hermetic');
  const activeVault = MYSTERY_VAULTS.find((v) => v.id === hoveredId) || MYSTERY_VAULTS[0];

  return (
    <div className="relative z-20 flex h-full w-full flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${sanctumSceneImg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#0b0d14]/88"
      />
      <div className="border-b border-brass/30 bg-obsidian/95 px-6 py-4">
        <div className="text-[11px] uppercase tracking-[0.22em] text-aether">
          Celestial Knowledge Graph • Cross-Cultural Transmission
        </div>
        <h2 className="font-serif text-xl font-bold text-gold">
          Syncretism Constellation
        </h2>
      </div>

      <div className="relative flex flex-1 flex-col lg:flex-row overflow-hidden">
        {/* Interactive Star Map */}
        <div className="relative flex-1 overflow-hidden bg-[radial-gradient(ellipse_at_center,_rgba(24,30,48,0.55)_0%,_rgba(7,8,11,1)_75%)] p-4">
          <svg viewBox="0 0 100 100" className="h-full w-full">
            {/* Orbital Rings */}
            <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(201,162,94,0.12)" strokeWidth="0.3" strokeDasharray="1 1.5" />
            <circle cx="50" cy="50" r="28" fill="none" stroke="rgba(88,180,209,0.14)" strokeWidth="0.3" />

            {/* Syncretic Edges */}
            {MYSTERY_VAULTS.map((vault) =>
              vault.relatedVaultIds.map((relId) => {
                if (vault.id > relId) return null;
                const a = NODE_POSITIONS[vault.id];
                const b = NODE_POSITIONS[relId];
                if (!a || !b) return null;
                const highlighted = hoveredId === vault.id || hoveredId === relId;
                return (
                  <line
                    key={`${vault.id}-${relId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={highlighted ? '#58b4d1' : 'rgba(201,162,94,0.22)'}
                    strokeWidth={highlighted ? '0.65' : '0.25'}
                    className="transition-all duration-300"
                  />
                );
              })
            )}

            {/* Star Nodes */}
            {MYSTERY_VAULTS.map((vault) => {
              const pos = NODE_POSITIONS[vault.id] || { x: 50, y: 50 };
              const isActive = hoveredId === vault.id;
              const isConnected = activeVault.relatedVaultIds.includes(vault.id);
              return (
                <g
                  key={vault.id}
                  onMouseEnter={() => setHoveredId(vault.id)}
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectVault(vault.id);
                  }}
                  className="cursor-pointer"
                >
                  {isActive && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="5.5"
                      fill="none"
                      stroke={vault.color}
                      strokeWidth="0.4"
                      opacity="0.7"
                    />
                  )}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isActive ? '2.6' : isConnected ? '2.1' : '1.6'}
                    fill={vault.color}
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 4.8}
                    textAnchor="middle"
                    fill={isActive || isConnected ? '#f3ead3' : 'rgba(228,213,183,0.65)'}
                    fontSize="2.4"
                    fontFamily="serif"
                  >
                    {vault.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Inspector Card */}
        <div className="w-full shrink-0 border-t border-brass/30 bg-obsidian/90 p-6 pb-28 lg:w-80 lg:border-l lg:border-t-0">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-aether">
            <Sparkles className="h-3.5 w-3.5" /> Selected Constellation Node
          </div>
          <h3 className="mt-2 font-serif text-2xl font-bold text-gold">{activeVault.name}</h3>
          <p className="text-xs text-brass">
            {activeVault.region} • {activeVault.era}
          </p>
          <p className="mt-3 font-serif text-sm leading-relaxed text-parchment/90">
            {activeVault.summary}
          </p>

          <div className="mt-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-brass">
              Connected Traditions
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {activeVault.relatedVaultIds.map((rid) => {
                const rv = MYSTERY_VAULTS.find((v) => v.id === rid);
                if (!rv) return null;
                return (
                  <span
                    key={rid}
                    className="rounded-full border border-aether/35 bg-aether/10 px-2.5 py-0.5 text-[11px] text-aether"
                  >
                    {rv.name}
                  </span>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectVault(activeVault.id)}
            className="mt-6 w-full rounded-lg bg-gradient-to-r from-brass to-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-obsidian hover:brightness-110"
          >
            Open Vault Dossier →
          </button>
        </div>
      </div>
    </div>
  );
};
