import React, { useEffect, useState } from 'react';
import { Cpu, Lock, Send, Sparkles, BookOpen, RefreshCw } from 'lucide-react';
import { retrieveCorpusPassages, CorpusPassage } from './ragEngine';
import { DoubleHeadedRavenLogo } from '../components/fx/DoubleHeadedRavenLogo';
import { soundEngine } from '../audio/SoundEngine';
import odinImg from '../assets/council/odin.jpg';
import hermesImg from '../assets/council/hermes.jpg';
import sophiaImg from '../assets/council/sophia.jpg';
import architectImg from '../assets/council/architect.jpg';
import sanctumSceneImg from '../assets/art/sanctum-scene.webp';

type PersonaId = 'council' | 'odin' | 'hermes' | 'sophia' | 'architect';

interface GodheadPersona {
  id: PersonaId;
  name: string;
  domain: string;
  portrait?: string;
  systemPrompt: string;
}

const PERSONAS: GodheadPersona[] = [
  {
    id: 'council',
    name: 'Full Council',
    domain: 'All Four Voices in Synthesis',
    systemPrompt:
      'You are the Council of Godheads (Odin Allfather, Hermes Trismegistus, Athena Sophia, and The Grand Architect) inside Gungnir. Synthesize the provided public-domain mystery school passages, cite them by number, and speak with concise, scholarly wisdom.'
  },
  {
    id: 'odin',
    name: 'Odin Allfather',
    domain: 'Runes, Sacrifice & Northern Lore',
    portrait: odinImg,
    systemPrompt:
      'You are Odin Allfather, seeker of Mimir’s Well and lord of the runes. Speak with austere poetic gravity, grounding your counsel in the Eddas, runic lore, and the provided library passages.'
  },
  {
    id: 'hermes',
    name: 'Hermes Trismegistus',
    domain: 'Alchemy, Nous & Correspondence',
    portrait: hermesImg,
    systemPrompt:
      'You are Hermes Trismegistus, Thrice-Greatest sage of Alexandria. Speak with luminous clarity on Mind (Nous), As Above So Below, and alchemical transmutation, citing the provided passages.'
  },
  {
    id: 'sophia',
    name: 'Athena Sophia',
    domain: 'Gnosis, Neoplatonism & Wisdom',
    portrait: sophiaImg,
    systemPrompt:
      'You are Athena Sophia, voice of Platonic dialectic and Gnostic wisdom. Illuminate subtle philosophical parallels across the provided passages with serene precision.'
  },
  {
    id: 'architect',
    name: 'Grand Architect',
    domain: 'Sacred Geometry, Euclid & Masonry',
    portrait: architectImg,
    systemPrompt:
      'You are The Grand Architect, master of Euclid’s 47th Problem, the Mosaic Pavement, and sacred proportion. Analyze the provided texts through geometry, symmetry, and moral craftsmanship.'
  }
];

interface Message {
  role: 'seeker' | 'council';
  speaker?: string;
  text: string;
  citations?: CorpusPassage[];
  engine?: string;
}

interface Props {
  councilUnlocked: boolean;
  secretKeys: string[];
  initialPrompt?: string | null;
  onClearInitialPrompt?: () => void;
  onUnlockCouncil: () => void;
}

export const CouncilOfGodheads: React.FC<Props> = ({
  councilUnlocked,
  secretKeys,
  initialPrompt,
  onClearInitialPrompt,
  onUnlockCouncil
}) => {
  const [motto, setMotto] = useState('');
  const [triangle, setTriangle] = useState('');
  const [degree, setDegree] = useState('');
  const [gateError, setGateError] = useState(false);

  const [personaId, setPersonaId] = useState<PersonaId>('council');
  const [ollamaUrl] = useState('http://127.0.0.1:11434');
  const [models, setModels] = useState<string[]>([]);
  const [selectedModel, setSelectedModel] = useState('llama3.2:3b');
  const [ollamaOnline, setOllamaOnline] = useState(false);

  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'council',
      speaker: 'Council of Godheads',
      text: 'Welcome, Traveler, to the Sanctum Sanctorum. Select any single Godhead above—or convene the Full Council—and ask any question of the ancient mystery schools or our 32 public-domain volumes.',
      engine: 'Council Chamber'
    }
  ]);

  const activePersona = PERSONAS.find((p) => p.id === personaId) || PERSONAS[0];

  const detectOllama = async () => {
    try {
      const res = await fetch(`${ollamaUrl.replace(/\/$/, '')}/api/tags`);
      if (!res.ok) throw new Error('offline');
      const data = (await res.json()) as { models?: Array<{ name: string }> };
      const names = (data.models || []).map((m) => m.name);
      setModels(names);
      if (names.length > 0 && !names.includes(selectedModel)) {
        setSelectedModel(names[0]);
      }
      setOllamaOnline(true);
    } catch {
      setOllamaOnline(false);
      setModels([]);
    }
  };

  useEffect(() => {
    if (councilUnlocked) {
      void detectOllama();
    }
  }, [councilUnlocked]);

  useEffect(() => {
    if (councilUnlocked && initialPrompt) {
      setInput(initialPrompt);
      if (onClearInitialPrompt) onClearInitialPrompt();
    }
  }, [councilUnlocked, initialPrompt]);

  const handleFinalExam = (e: React.FormEvent) => {
    e.preventDefault();
    const okMotto = motto.trim().toUpperCase() === 'ORDO AB CHAO';
    const okTri = triangle.trim().replace(/\s+/g, '') === '3-4-5';
    const okDeg = degree.trim() === '32' || degree.trim() === '33';

    if (secretKeys.length >= 3 && okMotto && okTri && okDeg) {
      soundEngine.playSolveChord();
      onUnlockCouncil();
    } else {
      soundEngine.playError();
      setGateError(true);
      setTimeout(() => setGateError(false), 2000);
    }
  };

  const handleAskCouncil = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = input.trim();
    if (!query || thinking) return;

    soundEngine.playClick();
    setInput('');
    setMessages((prev) => [...prev, { role: 'seeker', text: query }]);
    setThinking(true);

    const passages = retrieveCorpusPassages(query, 4);
    const contextBlock = passages
      .map((p, i) => `[${i + 1}] ${p.sourceTitle} (${p.tradition}):\n${p.text.slice(0, 600)}`)
      .join('\n\n');

    if (ollamaOnline && selectedModel) {
      try {
        const res = await fetch(`${ollamaUrl.replace(/\/$/, '')}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: selectedModel,
            stream: false,
            messages: [
              { role: 'system', content: activePersona.systemPrompt },
              {
                role: 'user',
                content: `Corpus Passages:\n${contextBlock || 'No exact match; draw upon comparative mystery school history.'}\n\nTraveler Question: ${query}`
              }
            ]
          })
        });
        if (res.ok) {
          const data = (await res.json()) as { message?: { content?: string } };
          const reply = data.message?.content || 'The Council remains silent.';
          soundEngine.playSolveChord();
          setMessages((prev) => [
            ...prev,
            {
              role: 'council',
              speaker: activePersona.name,
              text: reply,
              citations: passages,
              engine: `Local LLM (${selectedModel})`
            }
          ]);
          setThinking(false);
          return;
        }
      } catch {
        // Fall through to offline synthesis
      }
    }

    const synth =
      passages.length > 0
        ? `${activePersona.name} has weighed ${passages.length} passages from the Library:\n\n` +
          passages
            .map(
              (p, i) =>
                `• [${i + 1}] ${p.sourceTitle}: "${p.text.slice(0, 220).replace(/\n/g, ' ')}..."`
            )
            .join('\n\n') +
          '\n\n(Connect a small local LLM via Ollama on 127.0.0.1:11434 for live generative dialogue in this voice.)'
        : 'The Archives hold no direct match for those exact terms. Try asking about Hermes, Odin, Yggdrasil, Euclid, Mosaic Pavement, Ma’at, Sophia, or the Rosicrucian Vault—or connect a local Ollama model for open-ended synthesis.';

    setMessages((prev) => [
      ...prev,
      {
        role: 'council',
        speaker: activePersona.name,
        text: synth,
        citations: passages,
        engine: 'Offline Codex RAG Engine'
      }
    ]);
    setThinking(false);
  };

  if (!councilUnlocked) {
    return (
      <div className="relative z-20 flex h-full w-full items-center justify-center overflow-y-auto bg-void/95 p-6 pb-28">
        <div className="w-full max-w-xl rounded-2xl border border-crimson/50 bg-obsidian/95 p-8 text-center shadow-[0_0_60px_rgba(143,45,56,0.25)]">
          <div className="mx-auto mb-3 flex justify-center">
            <DoubleHeadedRavenLogo className="h-24 w-24" secretAwakened={secretKeys.length >= 3} />
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-crimson">
            <Lock className="h-3.5 w-3.5" /> Sanctum Sanctorum • Secret Chamber
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold text-gold">
            The Council of Godheads
          </h2>
          <p className="mt-2 font-serif text-sm text-parchment/80">
            Great knowledge carries great weight. Three hidden keys are concealed across the
            Mosaic Floor, the Glyph Lexicon, and the Double-Headed Raven.
          </p>

          <div className="my-5 flex justify-center gap-3">
            {['mosaic_pillar', 'euclid_47', 'raven_eye'].map((k, idx) => {
              const found = secretKeys.includes(k);
              return (
                <div
                  key={k}
                  className={`rounded-lg border px-3 py-2 text-xs font-mono ${
                    found
                      ? 'border-gold bg-gold/15 text-gold'
                      : 'border-brass/25 bg-void text-vellum/40'
                  }`}
                >
                  Key {idx + 1}: {found ? 'FOUND' : 'HIDDEN'}
                </div>
              );
            })}
          </div>

          <form onSubmit={handleFinalExam} className="space-y-3 text-left">
            <div>
              <label className="text-[11px] uppercase tracking-wider text-brass">
                1. Latin Motto of the 33rd / Phoenix Threshold
              </label>
              <input
                type="text"
                value={motto}
                onChange={(e) => setMotto(e.target.value)}
                placeholder="O _ _ _   A _   C _ _ _"
                className="mt-1 w-full rounded-lg border border-brass/35 bg-void px-3 py-2 font-mono text-xs uppercase text-gold focus:border-aether focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-brass">
                  2. 47th Problem of Euclid Ratio
                </label>
                <input
                  type="text"
                  value={triangle}
                  onChange={(e) => setTriangle(e.target.value)}
                  placeholder="e.g. X-Y-Z"
                  className="mt-1 w-full rounded-lg border border-brass/35 bg-void px-3 py-2 font-mono text-xs text-gold focus:border-aether focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-brass">
                  3. Sublime Prince / Sovereign Degree
                </label>
                <input
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  placeholder="Number"
                  className="mt-1 w-full rounded-lg border border-brass/35 bg-void px-3 py-2 font-mono text-xs text-gold focus:border-aether focus:outline-none"
                />
              </div>
            </div>

            {gateError && (
              <div className="rounded-lg border border-crimson/60 bg-crimson/20 p-2 text-center text-xs text-red-200">
                You are not yet prepared to sit before the Council. Seek all 3 hidden keys and the true examination.
              </div>
            )}

            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-gradient-to-r from-brass to-gold py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian hover:brightness-110"
            >
              Present the Threefold Key
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-20 flex h-full w-full flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${sanctumSceneImg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#0b0d14]/86"
      />
      {/* Header with Local LLM Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brass/30 bg-obsidian/95 px-6 py-3">
        <div className="flex items-center gap-3">
          <DoubleHeadedRavenLogo className="h-10 w-10" secretAwakened />
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-aether">
              Sanctum Sanctorum • Local LLM + 91-Volume RAG
            </div>
            <h2 className="font-serif text-lg font-bold text-gold">
              The Council of Godheads
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] ${
              ollamaOnline
                ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                : 'border-brass/40 bg-void text-vellum/70'
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            {ollamaOnline ? `Ollama Connected` : 'Offline RAG Mode'}
          </div>

          {models.length > 0 && (
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="rounded-lg border border-brass/35 bg-void px-2.5 py-1 text-xs text-gold"
            >
              {models.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => void detectOllama()}
            className="rounded-lg border border-brass/35 p-1.5 text-brass hover:border-gold"
            title="Re-scan local Ollama (127.0.0.1:11434)"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Godhead Persona Medallion Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 border-b border-brass/20 bg-obsidian/70 px-4 py-3">
        {PERSONAS.map((p) => {
          const active = p.id === personaId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPersonaId(p.id);
              }}
              className={`flex items-center gap-2.5 rounded-full border px-3 py-1.5 text-left transition ${
                active
                  ? 'border-gold bg-gold/15 shadow-[0_0_18px_rgba(232,196,118,0.25)]'
                  : 'border-brass/30 bg-void/70 hover:border-brass/70'
              }`}
            >
              {p.portrait ? (
                <img
                  src={p.portrait}
                  alt={p.name}
                  className="h-8 w-8 rounded-full border border-gold/60 object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 bg-obsidian text-xs text-gold">
                  ✦
                </div>
              )}
              <div className="pr-1">
                <div className="font-serif text-xs font-bold text-gold">{p.name}</div>
                <div className="hidden text-[10px] text-vellum/65 sm:block">{p.domain}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Chat Transcript */}
      <div className="flex-1 space-y-4 overflow-y-auto p-6 pb-36">
        <div className="mx-auto max-w-4xl space-y-4">
          {!ollamaOnline && (
            <div className="rounded-xl border border-aether/30 bg-aether/10 p-3 text-xs text-aether">
              <strong>Local LLM Optional Setup:</strong> Run{' '}
              <code className="rounded bg-void px-1.5 py-0.5 font-mono">ollama pull llama3.2:3b</code>{' '}
              locally on <code className="font-mono">{ollamaUrl}</code> and click refresh for full
              local generative dialogue. Until then, the Offline Codex RAG Engine analyzes all 32
              bundled texts directly.
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border p-5 ${
                msg.role === 'seeker'
                  ? 'ml-auto max-w-2xl border-aether/40 bg-aether/10'
                  : 'border-brass/35 bg-obsidian/90'
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-brass">
                <span>{msg.role === 'seeker' ? 'Traveler' : msg.speaker || 'Council of Godheads'}</span>
                {msg.engine && <span className="text-aether">{msg.engine}</span>}
              </div>
              <div className="whitespace-pre-line font-serif text-sm leading-relaxed text-parchment">
                {msg.text}
              </div>

              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-brass/20 pt-2.5">
                  {msg.citations.map((c) => (
                    <span
                      key={c.id}
                      className="inline-flex items-center gap-1 rounded-full border border-brass/30 bg-void px-2.5 py-0.5 text-[10px] text-gold"
                    >
                      <BookOpen className="h-2.5 w-2.5" /> {c.sourceTitle}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleAskCouncil}
        className="fixed bottom-20 left-1/2 z-30 flex w-full max-w-3xl -translate-x-1/2 gap-2 rounded-xl border border-brass/50 bg-obsidian/95 p-2 shadow-2xl backdrop-blur-md"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Address ${activePersona.name} about any mystery school, symbol, or text...`}
          className="flex-1 bg-transparent px-3 py-2 font-serif text-sm text-parchment placeholder:text-vellum/45 focus:outline-none"
        />
        <button
          type="submit"
          disabled={thinking}
          className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brass to-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-obsidian hover:brightness-110 disabled:opacity-50"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {thinking ? 'Consulting...' : 'Consult'}
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
};
