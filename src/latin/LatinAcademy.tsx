import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  GraduationCap,
  Layers,
  Lock,
  RotateCcw,
  ScrollText,
  Sparkles,
  Table2
} from 'lucide-react';
import {
  LATIN_LESSONS,
  LATIN_MODULES,
  LATIN_VOCABULARY,
  LatinLesson
} from './latinCurriculum';
import { HIDDEN_LATIN_SECRETS } from './hiddenLatinSecrets';
import { soundEngine } from '../audio/SoundEngine';
import sanctumSceneImg from '../assets/art/sanctum-scene.webp';

interface Props {
  completedLessons: string[];
  discoveredLatinSecrets: string[];
  onCompleteLesson: (lessonId: string) => void;
  onPinToGrimoire: (title: string, excerpt: string, sourceId: string) => void;
  onEnterLibrary?: () => void;
}

type AcademyTab = 'lessons' | 'flashcards' | 'grammar' | 'inscriptions';

export const LatinAcademy: React.FC<Props> = ({
  completedLessons,
  discoveredLatinSecrets,
  onCompleteLesson,
  onPinToGrimoire,
  onEnterLibrary
}) => {
  const [tab, setTab] = useState<AcademyTab>('lessons');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(LATIN_MODULES[0].id);
  const [activeLesson, setActiveLesson] = useState<LatinLesson>(LATIN_LESSONS[0]);

  // Quiz state for active lesson
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Flashcards state
  const [vocabFilter, setVocabFilter] = useState<string>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const filteredVocab = useMemo(() => {
    if (vocabFilter === 'all') return LATIN_VOCABULARY;
    return LATIN_VOCABULARY.filter(
      (v) => v.moduleId === vocabFilter || v.partOfSpeech === vocabFilter
    );
  }, [vocabFilter]);

  const currentCard = filteredVocab[cardIndex % Math.max(1, filteredVocab.length)];

  const moduleLessons = useMemo(
    () => LATIN_LESSONS.filter((l) => l.moduleId === selectedModuleId),
    [selectedModuleId]
  );

  const rankTitle = useMemo(() => {
    const n = completedLessons.length;
    if (n >= 18) return 'Magister Latinitatis';
    if (n >= 13) return 'Lector Hermeticus';
    if (n >= 8) return 'Scriptor Antiquus';
    if (n >= 3) return 'Discipulus';
    return 'Tiro (Initiate)';
  }, [completedLessons.length]);

  const handleSelectLesson = (lesson: LatinLesson) => {
    soundEngine.playPageTurn();
    setActiveLesson(lesson);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    const allCorrect = activeLesson.quiz.every(
      (q, idx) => quizAnswers[idx] === q.correctIndex
    );
    if (allCorrect) {
      soundEngine.playSolveChord();
      onCompleteLesson(activeLesson.id);
    } else {
      soundEngine.playClick();
    }
  };

  const allQuizAnswered = activeLesson.quiz.every((_, idx) => quizAnswers[idx] !== undefined);
  const allQuizCorrect =
    quizSubmitted &&
    activeLesson.quiz.every((q, idx) => quizAnswers[idx] === q.correctIndex);

  return (
    <div className="relative z-20 flex h-full w-full flex-col overflow-hidden pb-20 text-parchment">
      {/* Nano Banana 3 Observatory Nave Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${sanctumSceneImg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#0b0d14]/86"
      />
      {/* Header Banner */}
      <header className="border-b border-brass/35 bg-obsidian/90 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/45 bg-gradient-to-br from-brass/25 to-void text-gold shadow">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-aether">
                Schola Latina • Classical &amp; Hermetic Latin Course
              </div>
              <h1 className="font-serif text-2xl font-bold text-gold">
                Lingua Antiqua Academy
              </h1>
            </div>
          </div>

          {/* Progress Telemetry */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="rounded-xl border border-brass/35 bg-void/80 px-3.5 py-2">
              <div className="text-[10px] uppercase tracking-wider text-vellum/60">Rank</div>
              <div className="font-serif font-bold text-gold">{rankTitle}</div>
            </div>
            <div className="rounded-xl border border-brass/35 bg-void/80 px-3.5 py-2">
              <div className="text-[10px] uppercase tracking-wider text-vellum/60">Lessons</div>
              <div className="font-mono font-bold text-aether">
                {completedLessons.length} / {LATIN_LESSONS.length}
              </div>
            </div>
            <div className="rounded-xl border border-brass/35 bg-void/80 px-3.5 py-2">
              <div className="text-[10px] uppercase tracking-wider text-vellum/60">
                Hidden 3D Inscriptions
              </div>
              <div className="font-mono font-bold text-emerald-400">
                {discoveredLatinSecrets.length} / {HIDDEN_LATIN_SECRETS.length}
              </div>
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mx-auto mt-4 flex max-w-7xl flex-wrap gap-2">
          {[
            { id: 'lessons' as AcademyTab, label: 'Course Curriculum (18 Lessons)', icon: <BookOpen className="h-3.5 w-3.5" /> },
            { id: 'flashcards' as AcademyTab, label: `Vocabularium (${LATIN_VOCABULARY.length} Cards)`, icon: <Layers className="h-3.5 w-3.5" /> },
            { id: 'grammar' as AcademyTab, label: 'Grammar Tables', icon: <Table2 className="h-3.5 w-3.5" /> },
            {
              id: 'inscriptions' as AcademyTab,
              label: `Hidden Inscriptions (${discoveredLatinSecrets.length}/${HIDDEN_LATIN_SECRETS.length})`,
              icon: <Eye className="h-3.5 w-3.5" />
            }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTab(t.id);
              }}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                tab === t.id
                  ? 'bg-gradient-to-r from-brass to-gold text-obsidian shadow'
                  : 'border border-brass/30 bg-void/70 text-vellum/80 hover:border-gold hover:text-gold'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mx-auto max-w-7xl">
          {/* TAB 1: STRUCTURED CURRICULUM */}
          {tab === 'lessons' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Sidebar: Modules & Lessons */}
              <aside className="space-y-4 lg:col-span-4">
                <div className="rounded-2xl border border-brass/35 bg-obsidian/85 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-aether">
                    Six Modules • Beginner to Hermetic Latin
                  </div>
                  <div className="mt-3 space-y-2">
                    {LATIN_MODULES.map((mod) => {
                      const modLessons = LATIN_LESSONS.filter((l) => l.moduleId === mod.id);
                      const modDone = modLessons.filter((l) => completedLessons.includes(l.id)).length;
                      const active = selectedModuleId === mod.id;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setSelectedModuleId(mod.id);
                            if (modLessons[0]) handleSelectLesson(modLessons[0]);
                          }}
                          className={`w-full rounded-xl border p-3 text-left transition ${
                            active
                              ? 'border-gold/70 bg-brass/15'
                              : 'border-brass/20 bg-void/70 hover:border-brass/50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif text-xs font-bold text-gold">
                              Module {mod.romanNumeral} • {mod.latinTitle}
                            </span>
                            <span className="font-mono text-[10px] text-aether">
                              {modDone}/{modLessons.length}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs font-medium text-parchment/90">
                            {mod.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Lessons in Selected Module */}
                <div className="rounded-2xl border border-brass/35 bg-obsidian/85 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-brass">
                    Lessons in Module
                  </div>
                  <div className="mt-3 space-y-2">
                    {moduleLessons.map((lesson) => {
                      const done = completedLessons.includes(lesson.id);
                      const isSelected = activeLesson.id === lesson.id;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => handleSelectLesson(lesson)}
                          className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                            isSelected
                              ? 'border-gold bg-gold/10'
                              : 'border-brass/20 bg-void/65 hover:border-brass/50'
                          }`}
                        >
                          <div className="mt-0.5">
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            ) : (
                              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-brass/50 text-[10px] font-mono text-brass">
                                {lesson.number}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-parchment">{lesson.title}</div>
                            <div className="font-serif text-[11px] italic text-vellum/65">
                              {lesson.latinSubtitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>

              {/* Right Main Lesson Pane */}
              <main className="space-y-5 lg:col-span-8">
                <article className="rounded-2xl border border-brass/40 bg-obsidian/90 p-6 shadow-xl">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brass/25 pb-4">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-aether">
                        Lesson {activeLesson.number} of {LATIN_LESSONS.length} • {activeLesson.latinSubtitle}
                      </div>
                      <h2 className="mt-1 font-serif text-3xl font-bold text-gold">
                        {activeLesson.title}
                      </h2>
                      <p className="mt-1 text-sm text-vellum/80">{activeLesson.summary}</p>
                    </div>
                    {completedLessons.includes(activeLesson.id) && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                        <Award className="h-3.5 w-3.5" /> Mastered
                      </span>
                    )}
                  </div>

                  {/* Explanation Paragraphs */}
                  <div className="mt-5 space-y-3 font-serif text-[15px] leading-relaxed text-parchment/90">
                    {activeLesson.explanation.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  {/* Optional Paradigm Table */}
                  {activeLesson.table && (
                    <div className="mt-6 overflow-x-auto rounded-xl border border-brass/35 bg-void/85">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-brass/30 bg-brass/15 text-gold">
                            {activeLesson.table.headers.map((h) => (
                              <th key={h} className="px-3.5 py-2.5 font-serif font-bold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {activeLesson.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="border-b border-brass/15 last:border-0 hover:bg-brass/5"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3.5 py-2 ${
                                    cIdx === 0 ? 'font-semibold text-aether' : 'text-parchment/90'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Annotated Examples */}
                  <div className="mt-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-brass">
                      Exempla (Annotated Readings)
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {activeLesson.examples.map((ex, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-brass/25 bg-void/80 p-3.5"
                        >
                          <div className="font-serif text-base font-bold text-gold">{ex.latin}</div>
                          <div className="mt-0.5 text-xs font-medium text-parchment">
                            “{ex.english}”
                          </div>
                          <div className="mt-1.5 text-[11px] italic text-aether/90">{ex.note}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Lesson Drill / Quiz */}
                  <div className="mt-7 rounded-2xl border border-gold/40 bg-void/90 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-gold">
                        <Sparkles className="h-4 w-4 text-aether" />
                        Exercitium • Lesson Mastery Check
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onPinToGrimoire(
                            `Latin Lesson ${activeLesson.number}: ${activeLesson.title}`,
                            activeLesson.examples
                              .map((e) => `${e.latin} — "${e.english}"`)
                              .join(' | '),
                            activeLesson.id
                          );
                        }}
                        className="rounded-lg border border-brass/35 px-2.5 py-1 text-[11px] text-brass hover:border-gold hover:text-gold"
                      >
                        Pin to Grimoire
                      </button>
                    </div>

                    <div className="mt-4 space-y-5">
                      {activeLesson.quiz.map((q, qIdx) => {
                        const chosen = quizAnswers[qIdx];
                        return (
                          <div key={qIdx} className="space-y-2">
                            <div className="text-sm font-semibold text-parchment">
                              {qIdx + 1}. {q.prompt}
                            </div>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {q.options.map((opt, oIdx) => {
                                const isChosen = chosen === oIdx;
                                const isRight = oIdx === q.correctIndex;
                                let style =
                                  'border-brass/25 bg-obsidian/70 text-parchment/85 hover:border-gold/60';
                                if (quizSubmitted) {
                                  if (isRight) {
                                    style =
                                      'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-semibold';
                                  } else if (isChosen && !isRight) {
                                    style = 'border-crimson bg-crimson/20 text-red-200';
                                  }
                                } else if (isChosen) {
                                  style = 'border-gold bg-gold/20 text-gold font-semibold';
                                }

                                return (
                                  <button
                                    key={oIdx}
                                    type="button"
                                    onClick={() => {
                                      soundEngine.playClick();
                                      setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                                      if (quizSubmitted) setQuizSubmitted(false);
                                    }}
                                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${style}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {quizSubmitted && (
                              <div className="rounded-lg border border-brass/25 bg-obsidian/70 px-3 py-2 text-xs text-aether">
                                {q.explanation}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={!allQuizAnswered}
                        onClick={handleSubmitQuiz}
                        className={`rounded-xl px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                          allQuizAnswered
                            ? 'bg-gradient-to-r from-brass to-gold text-obsidian shadow hover:brightness-110'
                            : 'cursor-not-allowed border border-brass/25 bg-void text-vellum/40'
                        }`}
                      >
                        Verify Answers
                      </button>

                      {allQuizCorrect && (
                        <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                          <CheckCircle2 className="h-4 w-4" /> Optime! Lesson Complete.
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </main>
            </div>
          )}

          {/* TAB 2: VOCABULARIUM FLASHCARDS */}
          {tab === 'flashcards' && currentCard && (
            <div className="mx-auto max-w-2xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Words' },
                    { id: 'noun', label: 'Nouns' },
                    { id: 'verb', label: 'Verbs' },
                    { id: 'adjective', label: 'Adjectives' },
                    { id: 'preposition', label: 'Prepositions' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setVocabFilter(f.id);
                        setCardIndex(0);
                        setCardFlipped(false);
                      }}
                      className={`rounded-full px-3 py-1 text-xs transition ${
                        vocabFilter === f.id
                          ? 'bg-gold font-bold text-obsidian'
                          : 'border border-brass/30 bg-obsidian/80 text-vellum/80 hover:border-gold'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs text-aether">
                  Card {(cardIndex % filteredVocab.length) + 1} / {filteredVocab.length}
                </span>
              </div>

              {/* Interactive Flip Card */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPageTurn();
                  setCardFlipped((f) => !f);
                }}
                className="group relative flex min-h-[290px] w-full flex-col items-center justify-center rounded-3xl border border-gold/45 bg-gradient-to-br from-obsidian via-void to-obsidian p-8 text-center shadow-[0_18px_60px_rgba(0,0,0,0.85)] transition hover:border-gold"
              >
                <div className="absolute right-5 top-4 text-[10px] uppercase tracking-[0.2em] text-vellum/50">
                  {cardFlipped ? 'Meaning & Grammar' : 'Click Card to Flip'}
                </div>

                {!cardFlipped ? (
                  <>
                    <span className="rounded-full border border-brass/40 bg-brass/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brass">
                      {currentCard.partOfSpeech} • {currentCard.genderOrConj}
                    </span>
                    <div className="mt-5 font-serif text-5xl font-bold text-gold">
                      {currentCard.latin}
                    </div>
                    <div className="mt-2 font-serif text-lg italic text-vellum/75">
                      {currentCard.genitiveOrPrincipal}
                    </div>
                    <div className="mt-4 rounded-full border border-aether/30 bg-aether/10 px-4 py-1 font-mono text-xs text-aether">
                      Classical sound: “{currentCard.pronunciation}”
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-xs uppercase tracking-[0.22em] text-brass">
                      {currentCard.latin}, {currentCard.genitiveOrPrincipal}
                    </div>
                    <div className="mt-3 font-serif text-3xl font-bold text-parchment">
                      {currentCard.meaning}
                    </div>
                    <div className="mt-5 text-xs text-vellum/75">
                      <span className="font-semibold text-aether">English Derivatives: </span>
                      {currentCard.derivatives.join(', ')}
                    </div>
                  </>
                )}
              </button>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCardFlipped(false);
                    setCardIndex((i) => (i - 1 + filteredVocab.length) % filteredVocab.length);
                  }}
                  className="flex items-center gap-1.5 rounded-xl border border-brass/40 bg-obsidian px-4 py-2 text-xs font-semibold text-parchment hover:border-gold hover:text-gold"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCardFlipped((f) => !f);
                  }}
                  className="flex items-center gap-1.5 rounded-xl border border-aether/40 bg-aether/15 px-4 py-2 text-xs font-semibold text-aether hover:bg-aether/25"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Flip Card
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCardFlipped(false);
                    setCardIndex((i) => (i + 1) % filteredVocab.length);
                  }}
                  className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brass to-gold px-4 py-2 text-xs font-bold text-obsidian hover:brightness-110"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: GRAMMAR QUICK REFERENCE */}
          {tab === 'grammar' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-brass/35 bg-obsidian/90 p-5">
                <h3 className="font-serif text-xl font-bold text-gold">
                  Noun Declension Endings (1st, 2nd, 3rd)
                </h3>
                <p className="mt-1 text-xs text-vellum/70">
                  Match any noun’s ending to identify its grammatical role in a Latin sentence.
                </p>
                <div className="mt-4 overflow-x-auto rounded-xl border border-brass/25 bg-void/85">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-brass/30 bg-brass/15 text-gold">
                        <th className="px-3 py-2">Case</th>
                        <th className="px-3 py-2">1st (f.)</th>
                        <th className="px-3 py-2">2nd (m. / n.)</th>
                        <th className="px-3 py-2">3rd (m.f. / n.)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brass/15">
                      <tr><td className="px-3 py-2 font-semibold text-aether">Nom. Sg.</td><td className="px-3 py-2">-a</td><td className="px-3 py-2">-us / -um</td><td className="px-3 py-2">(varies)</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">Gen. Sg.</td><td className="px-3 py-2">-ae</td><td className="px-3 py-2">-ī</td><td className="px-3 py-2">-is</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">Dat. Sg.</td><td className="px-3 py-2">-ae</td><td className="px-3 py-2">-ō</td><td className="px-3 py-2">-ī</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">Acc. Sg.</td><td className="px-3 py-2">-am</td><td className="px-3 py-2">-um</td><td className="px-3 py-2">-em / (nom)</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">Abl. Sg.</td><td className="px-3 py-2">-ā</td><td className="px-3 py-2">-ō</td><td className="px-3 py-2">-e</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">Nom. Pl.</td><td className="px-3 py-2">-ae</td><td className="px-3 py-2">-ī / -a</td><td className="px-3 py-2">-ēs / -a</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">Gen. Pl.</td><td className="px-3 py-2">-ārum</td><td className="px-3 py-2">-ōrum</td><td className="px-3 py-2">-um</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">Acc. Pl.</td><td className="px-3 py-2">-ās</td><td className="px-3 py-2">-ōs / -a</td><td className="px-3 py-2">-ēs / -a</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">Dat./Abl. Pl.</td><td className="px-3 py-2">-īs</td><td className="px-3 py-2">-īs</td><td className="px-3 py-2">-ibus</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-2xl border border-brass/35 bg-obsidian/90 p-5">
                <h3 className="font-serif text-xl font-bold text-gold">
                  Verb Endings &amp; Esse ("To Be")
                </h3>
                <p className="mt-1 text-xs text-vellum/70">
                  Active personal endings are universal across conjugations.
                </p>
                <div className="mt-4 overflow-x-auto rounded-xl border border-brass/25 bg-void/85">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-brass/30 bg-brass/15 text-gold">
                        <th className="px-3 py-2">Person</th>
                        <th className="px-3 py-2">Present Active</th>
                        <th className="px-3 py-2">Perfect Active</th>
                        <th className="px-3 py-2">Esse (Present)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brass/15">
                      <tr><td className="px-3 py-2 font-semibold text-aether">1st sg. (I)</td><td className="px-3 py-2">-ō / -m</td><td className="px-3 py-2">-ī</td><td className="px-3 py-2">sum</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">2nd sg. (you)</td><td className="px-3 py-2">-s</td><td className="px-3 py-2">-istī</td><td className="px-3 py-2">es</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">3rd sg. (he/she/it)</td><td className="px-3 py-2">-t</td><td className="px-3 py-2">-it</td><td className="px-3 py-2">est</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">1st pl. (we)</td><td className="px-3 py-2">-mus</td><td className="px-3 py-2">-imus</td><td className="px-3 py-2">sumus</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">2nd pl. (you all)</td><td className="px-3 py-2">-tis</td><td className="px-3 py-2">-istis</td><td className="px-3 py-2">estis</td></tr>
                      <tr><td className="px-3 py-2 font-semibold text-aether">3rd pl. (they)</td><td className="px-3 py-2">-nt</td><td className="px-3 py-2">-ērunt</td><td className="px-3 py-2">sunt</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: HIDDEN LATIN INSCRIPTIONS CODEX */}
          {tab === 'inscriptions' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-obsidian/90 p-5">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-aether">
                    Inscriptiones Occultae • Hidden 3D Library Epigraphs
                  </div>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-gold">
                    Concealed Latin Carvings of the Grand Hall
                  </h2>
                  <p className="mt-1 text-xs text-vellum/80">
                    Seven brass-and-obsidian Latin epigraphs are hidden throughout the 3D Library — on pillar plinths, bookcase pilasters, and sanctuary walls. Discover and translate each one in the 3D hall to archive it here.
                  </p>
                </div>
                {onEnterLibrary && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onEnterLibrary();
                    }}
                    className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brass to-gold px-4 py-2 text-xs font-bold text-obsidian shadow hover:brightness-110"
                  >
                    <Compass className="h-4 w-4" /> Explore 3D Library
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {HIDDEN_LATIN_SECRETS.map((secret, idx) => {
                  const found = discoveredLatinSecrets.includes(secret.id);
                  return (
                    <div
                      key={secret.id}
                      className={`rounded-2xl border p-5 transition ${
                        found
                          ? 'border-gold/45 bg-obsidian/90'
                          : 'border-brass/20 bg-obsidian/55'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-aether">
                          Epigraph {idx + 1} • {found ? secret.locationName : 'Undiscovered'}
                        </span>
                        {found ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                            <ScrollText className="h-3 w-3" /> Decoded
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-brass/15 px-2.5 py-0.5 text-[10px] text-vellum/60">
                            <Lock className="h-3 w-3" /> Concealed
                          </span>
                        )}
                      </div>

                      {found ? (
                        <>
                          <div className="mt-2 font-serif text-xl font-bold tracking-wide text-gold">
                            {secret.macronized}
                          </div>
                          <div className="mt-1 text-sm font-semibold text-parchment">
                            “{secret.translation}”
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-vellum/80">
                            {secret.esotericMeaning}
                          </p>
                          <div className="mt-3 rounded-xl border border-brass/25 bg-void/80 p-3 text-[11px] text-aether">
                            <strong>Grammar:</strong> {secret.grammarNote}
                          </div>
                        </>
                      ) : (
                        <div className="mt-3 rounded-xl border border-dashed border-brass/30 bg-void/60 p-3.5 text-xs italic text-vellum/65">
                          <strong>Archivist Clue:</strong> {secret.locationClue}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
