import React, { useState } from 'react';
import { BookOpen, Compass, FlaskConical, Highlighter, Link2, ScrollText } from 'lucide-react';
import { MYSTERY_VAULTS } from './vaultData';
import { MysteryVault, PublicDomainBook } from '../types/gungnir';
import { PUBLIC_DOMAIN_BOOKS } from '../library/catalog/publicDomainBooks';
import { soundEngine } from '../audio/SoundEngine';
import vaultsBgImg from '../assets/art/vaults-bg.webp';

interface Props {
  initialVaultId?: string | null;
  onOpenBook: (book: PublicDomainBook) => void;
  onPinToGrimoire: (title: string, excerpt: string, sourceId: string) => void;
}

export const MysterySchoolVaults: React.FC<Props> = ({
  initialVaultId,
  onOpenBook,
  onPinToGrimoire
}) => {
  const [selectedId, setSelectedId] = useState<string>(initialVaultId || MYSTERY_VAULTS[0].id);
  const [tab, setTab] = useState<'overview' | 'witness' | 'materia'>('overview');

  const vault: MysteryVault =
    MYSTERY_VAULTS.find((v) => v.id === selectedId) || MYSTERY_VAULTS[0];

  const relatedVaults = MYSTERY_VAULTS.filter((v) => vault.relatedVaultIds.includes(v.id));
  const relatedBooks = PUBLIC_DOMAIN_BOOKS.filter((b) => vault.relatedBookIds.includes(b.id));

  return (
    <div className="relative z-20 flex h-full w-full flex-col overflow-hidden">
      {/* Nano Banana 3 Subterranean Archive Gallery Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${vaultsBgImg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#0b0d14]/82"
      />
      {/* Header */}
      <div className="border-b border-brass/30 bg-obsidian/95 px-6 py-4">
        <div className="text-[11px] uppercase tracking-[0.22em] text-aether">
          Comparative Esoteric Scholarship • Source-Cited Knowledge Base
        </div>
        <h2 className="font-serif text-xl font-bold text-gold">
          Ancient Mystery School Vaults
        </h2>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Vault Directory */}
        <aside className="w-64 shrink-0 overflow-y-auto border-r border-brass/25 bg-obsidian/80 p-3 pb-28">
          <div className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brass/80">
            12 Indexed Traditions
          </div>
          <div className="space-y-1">
            {MYSTERY_VAULTS.map((v) => {
              const active = v.id === vault.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedId(v.id);
                    setTab('overview');
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left transition ${
                    active
                      ? 'border border-gold/50 bg-brass/15 text-gold'
                      : 'text-parchment/80 hover:bg-brass/10'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: v.color }}
                  />
                  <div className="min-w-0">
                    <div className="truncate font-serif text-sm font-semibold">{v.name}</div>
                    <div className="truncate text-[10px] text-vellum/60">{v.era}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Erowid-Style Structured Vault Entry */}
        <main className="flex-1 overflow-y-auto p-6 pb-28">
          <div className="mx-auto max-w-4xl space-y-6">
            {/* Title Banner */}
            <div className="rounded-2xl border border-brass/35 bg-obsidian/90 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-aether">
                    {vault.tradition} • {vault.region}
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-bold text-gold">{vault.name}</h3>
                  <p className="mt-1 text-xs text-brass">Active Era: {vault.era}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onPinToGrimoire(vault.name, vault.summary, vault.id);
                  }}
                  className="flex items-center gap-1.5 rounded-lg border border-aether/40 bg-aether/10 px-3 py-1.5 text-xs text-aether hover:bg-aether/20"
                >
                  <Highlighter className="h-3.5 w-3.5" /> Pin Vault to Grimoire
                </button>
              </div>
              <p className="mt-4 font-serif text-base leading-relaxed text-parchment/95">
                {vault.summary}
              </p>

              {/* Section Tabs */}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-brass/20 pt-4">
                <button
                  type="button"
                  onClick={() => setTab('overview')}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    tab === 'overview'
                      ? 'bg-gold text-obsidian'
                      : 'border border-brass/30 text-parchment hover:border-gold'
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" /> Lineage &amp; Practices
                </button>
                <button
                  type="button"
                  onClick={() => setTab('witness')}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    tab === 'witness'
                      ? 'bg-gold text-obsidian'
                      : 'border border-brass/30 text-parchment hover:border-gold'
                  }`}
                >
                  <ScrollText className="h-3.5 w-3.5" /> Historical Witness Accounts
                </button>
                <button
                  type="button"
                  onClick={() => setTab('materia')}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    tab === 'materia'
                      ? 'bg-gold text-obsidian'
                      : 'border border-brass/30 text-parchment hover:border-gold'
                  }`}
                >
                  <FlaskConical className="h-3.5 w-3.5" /> Materia &amp; Sacra
                </button>
              </div>
            </div>

            {/* Tab Content */}
            {tab === 'overview' && (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-brass/30 bg-obsidian/80 p-5">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brass">
                    Historical Lineage
                  </h4>
                  <p className="mt-2 font-serif text-sm leading-relaxed text-parchment/90">
                    {vault.lineage}
                  </p>
                </div>
                <div className="rounded-xl border border-brass/30 bg-obsidian/80 p-5">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brass">
                    Documented Rites &amp; Methods
                  </h4>
                  <ul className="mt-2 space-y-2 font-serif text-sm text-parchment/90">
                    {vault.practices.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-gold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tab === 'witness' && (
              <div className="space-y-4">
                {vault.witnessAccounts.map((acc) => (
                  <blockquote
                    key={acc.source}
                    className="rounded-xl border border-brass/35 bg-obsidian/85 p-5"
                  >
                    <p className="font-serif text-base italic leading-relaxed text-parchment">
                      “{acc.excerpt}”
                    </p>
                    <footer className="mt-3 text-xs text-aether">
                      — {acc.source} ({acc.date})
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}

            {tab === 'materia' && (
              <div className="grid gap-4 sm:grid-cols-2">
                {vault.materiaSacra.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-xl border border-brass/35 bg-obsidian/85 p-5"
                  >
                    <div className="text-[11px] uppercase tracking-wider text-aether">{m.role}</div>
                    <div className="mt-1 font-serif text-lg font-bold text-gold">{m.name}</div>
                    <p className="mt-2 text-sm text-parchment/85">{m.notes}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Cross-Referenced Books & Syncretic Links */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-brass/30 bg-obsidian/80 p-5">
                <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
                  <BookOpen className="h-4 w-4" /> Primary Public-Domain Texts
                </h4>
                <div className="space-y-2">
                  {relatedBooks.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => onOpenBook(b)}
                      className="flex w-full items-center justify-between rounded-lg border border-brass/25 bg-void/70 px-3 py-2 text-left text-xs hover:border-gold"
                    >
                      <span className="font-serif font-semibold text-gold">{b.title}</span>
                      <span className="text-aether">Read →</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-brass/30 bg-obsidian/80 p-5">
                <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
                  <Link2 className="h-4 w-4" /> Syncretic Cross-Links
                </h4>
                <div className="flex flex-wrap gap-2">
                  {relatedVaults.map((rv) => (
                    <button
                      key={rv.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedId(rv.id);
                      }}
                      className="rounded-full border border-aether/40 bg-aether/10 px-3 py-1.5 text-xs text-aether hover:bg-aether/20"
                    >
                      {rv.name} →
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
