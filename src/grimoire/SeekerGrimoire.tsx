import React, { useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';
import { GrimoireNote } from '../types/gungnir';
import { soundEngine } from '../audio/SoundEngine';
import vaultsBgImg from '../assets/art/vaults-bg.webp';

interface Props {
  notes: GrimoireNote[];
  onAddNote: (note: Omit<GrimoireNote, 'id' | 'createdAt'>) => void;
  onDeleteNote: (id: string) => void;
}

export const SeekerGrimoire: React.FC<Props> = ({ notes, onAddNote, onDeleteNote }) => {
  const [title, setTitle] = useState('');
  const [noteText, setNoteText] = useState('');
  const [tags, setTags] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !noteText.trim()) return;
    soundEngine.playPageTurn();
    onAddNote({
      title: title.trim(),
      sourceType: 'custom',
      sourceId: 'seeker',
      excerpt: '',
      note: noteText.trim(),
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    });
    setTitle('');
    setNoteText('');
    setTags('');
  };

  const exportMarkdown = () => {
    const md = notes
      .map(
        (n) =>
          `## ${n.title}\n*Source: ${n.sourceType} (${n.sourceId}) • ${n.createdAt}*\n\n${
            n.excerpt ? `> ${n.excerpt}\n\n` : ''
          }${n.note}\n\nTags: ${n.tags.join(', ')}\n\n---`
      )
      .join('\n\n');
    const blob = new Blob([`# Gungnir — Seeker's Grimoire\n\n${md}`], {
      type: 'text/markdown;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gungnir-grimoire.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative z-20 flex h-full w-full flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${vaultsBgImg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#0b0d14]/86"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brass/30 bg-obsidian/95 px-6 py-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-aether">
            Personal Research Notebook • Local Offline Storage
          </div>
          <h2 className="font-serif text-xl font-bold text-gold">
            The Seeker&apos;s Grimoire ({notes.length} Entries)
          </h2>
        </div>

        <button
          type="button"
          onClick={exportMarkdown}
          className="flex items-center gap-1.5 rounded-lg border border-brass/40 bg-brass/15 px-3 py-1.5 text-xs font-semibold text-gold hover:bg-brass/25"
        >
          <Download className="h-3.5 w-3.5" /> Export Markdown
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 pb-28">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-12">
          {/* New Field Note Form */}
          <form
            onSubmit={handleCreate}
            className="space-y-3 rounded-2xl border border-brass/35 bg-obsidian/90 p-5 lg:col-span-5"
          >
            <h3 className="font-serif text-lg font-bold text-gold">Inscribe New Field Note</h3>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title of observation..."
              className="w-full rounded-lg border border-brass/30 bg-void px-3 py-2 text-xs text-parchment focus:border-aether focus:outline-none"
            />
            <textarea
              rows={5}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Record cross-references, symbolic parallels, or translations..."
              className="w-full rounded-lg border border-brass/30 bg-void px-3 py-2 text-xs text-parchment focus:border-aether focus:outline-none"
            />
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Tags (comma-separated, e.g. hermetic, runes)"
              className="w-full rounded-lg border border-brass/30 bg-void px-3 py-2 text-xs text-parchment focus:border-aether focus:outline-none"
            />
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-brass to-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-obsidian hover:brightness-110"
            >
              <Plus className="h-4 w-4" /> Inscribe Entry
            </button>
          </form>

          {/* Saved Notes */}
          <div className="space-y-4 lg:col-span-7">
            {notes.map((n) => (
              <div
                key={n.id}
                className="rounded-xl border border-brass/30 bg-obsidian/85 p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-aether">
                      {n.sourceType} • {new Date(n.createdAt).toLocaleDateString()}
                    </div>
                    <h4 className="font-serif text-lg font-bold text-gold">{n.title}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteNote(n.id)}
                    className="rounded p-1 text-vellum/50 hover:text-red-400"
                    aria-label="Delete note"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {n.excerpt && (
                  <blockquote className="mt-2 border-l-2 border-brass/50 pl-3 font-serif text-xs italic text-vellum/80">
                    “{n.excerpt}”
                  </blockquote>
                )}

                <p className="mt-2 whitespace-pre-line font-serif text-sm text-parchment/90">
                  {n.note}
                </p>

                {n.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {n.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-brass/25 bg-void px-2 py-0.5 text-[10px] text-brass"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
