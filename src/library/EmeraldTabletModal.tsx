import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Highlighter,
  RotateCw,
  Sparkles,
  X
} from 'lucide-react';
import { soundEngine } from '../audio/SoundEngine';

interface TabletVerse {
  numeral: string;
  latin: string;
  newtonEnglish: string;
  keyWords: { latin: string; meaning: string; grammar: string }[];
}

export const EMERALD_TABLET_VERSES: TabletVerse[] = [
  {
    numeral: 'I',
    latin: 'Vērum, sine mendāciō, certum et vērissimum.',
    newtonEnglish: 'Tis true without lying, certain & most true.',
    keyWords: [
      { latin: 'vērum', meaning: 'true', grammar: 'neut. nom. sg.' },
      { latin: 'sine mendāciō', meaning: 'without falsehood', grammar: 'prep. + abl.' },
      { latin: 'vērissimum', meaning: 'most true', grammar: 'superlative adj.' }
    ]
  },
  {
    numeral: 'II',
    latin: 'Quod est īnferius est sīcut quod est superius, et quod est superius est sīcut quod est īnferius, ad perpetranda mīrācula reī ūnīus.',
    newtonEnglish:
      'That which is below is like that which is above & that which is above is like that which is below to do the miracles of one only thing.',
    keyWords: [
      { latin: 'quod', meaning: 'that which', grammar: 'rel. pron. neut.' },
      { latin: 'īnferius / superius', meaning: 'below / above', grammar: 'comp. adj.' },
      { latin: 'reī ūnīus', meaning: 'of one thing', grammar: 'gen. sg.' }
    ]
  },
  {
    numeral: 'III',
    latin: 'Et sīcut omnēs rēs fuērunt ab ūnō, mediātiōne ūnīus: sīc omnēs rēs nātae fuērunt ab hāc ūnā rē, adaptātiōne.',
    newtonEnglish:
      'And as all things have been & arose from one by the mediation of one: so all things have their birth from this one thing by adaptation.',
    keyWords: [
      { latin: 'omnēs rēs', meaning: 'all things', grammar: 'nom. pl.' },
      { latin: 'ab ūnō', meaning: 'from one', grammar: 'prep. + abl.' },
      { latin: 'nātae fuērunt', meaning: 'were born', grammar: 'perf. pass.' }
    ]
  },
  {
    numeral: 'IV',
    latin: 'Pater eius est Sōl, māter eius Lūna; portāvit illud ventus in ventre suō; nūtrīx eius terra est.',
    newtonEnglish:
      'The Sun is its father, the moon its mother, the wind hath carried it in its belly, the earth is its nurse.',
    keyWords: [
      { latin: 'Pater / Māter', meaning: 'father / mother', grammar: '3rd decl. nom.' },
      { latin: 'portāvit', meaning: 'carried', grammar: 'perf. 3rd sg.' },
      { latin: 'ventus', meaning: 'wind', grammar: '2nd decl. nom.' }
    ]
  },
  {
    numeral: 'V',
    latin: 'Pater omnis telesmī tōtīus mundī est hīc. Vīs eius integra est, sī versa fuerit in terram.',
    newtonEnglish:
      'The father of all perfection in the whole world is here. Its force or power is entire if it be converted into earth.',
    keyWords: [
      { latin: 'tōtīus mundī', meaning: 'of the whole world', grammar: 'gen. sg.' },
      { latin: 'vīs eius', meaning: 'its force / power', grammar: 'nom. + gen.' },
      { latin: 'integra', meaning: 'whole, unblemished', grammar: 'fem. nom. sg.' }
    ]
  },
  {
    numeral: 'VI',
    latin: 'Sēparābis terram ab igne, subtīle ā spissō, suāviter, cum magnō ingeniō.',
    newtonEnglish:
      'Separate thou the earth from the fire, the subtle from the gross sweetly with great industry.',
    keyWords: [
      { latin: 'sēparābis', meaning: 'you shall separate', grammar: 'fut. 2nd sg.' },
      { latin: 'ab igne', meaning: 'from fire', grammar: 'prep. + abl.' },
      { latin: 'cum magnō ingeniō', meaning: 'with great skill', grammar: 'abl. of manner' }
    ]
  },
  {
    numeral: 'VII',
    latin: 'Ascendit ā terrā in caelum, iterumque descendit in terram, et recipit vim superiōrum et īnferiōrum.',
    newtonEnglish:
      'It ascends from the earth to the heaven & again it descends to the earth & receives the force of things superior & inferior.',
    keyWords: [
      { latin: 'ascendit', meaning: 'it ascends', grammar: 'pres. 3rd sg.' },
      { latin: 'in caelum', meaning: 'into heaven', grammar: 'in + acc.' },
      { latin: 'recipit vim', meaning: 'receives power', grammar: 'pres. + acc.' }
    ]
  },
  {
    numeral: 'VIII',
    latin: 'Sīc habēbis glōriam tōtīus mundī. Ideō fugiet ā tē omnis obscūritās.',
    newtonEnglish:
      'By this means you shall have the glory of the whole world & thereby all obscurity shall fly from you.',
    keyWords: [
      { latin: 'habēbis', meaning: 'you shall have', grammar: 'fut. 2nd sg.' },
      { latin: 'fugiet', meaning: 'will flee', grammar: 'fut. 3rd sg.' },
      { latin: 'omnis obscūritās', meaning: 'all obscurity / darkness', grammar: 'nom. sg.' }
    ]
  },
  {
    numeral: 'IX',
    latin: 'Hīc est tōtīus fortitūdinis fortitūdō fortis: quia vincet omnem rem subtīlem, omnemque solidam penetrābit.',
    newtonEnglish:
      'Its force is above all force. For it vanquishes every subtle thing & penetrates every solid thing.',
    keyWords: [
      { latin: 'fortitūdō fortis', meaning: 'strong fortitude', grammar: '3rd decl.' },
      { latin: 'vincet', meaning: 'will conquer', grammar: 'fut. 3rd sg.' },
      { latin: 'penetrābit', meaning: 'will penetrate', grammar: 'fut. 3rd sg.' }
    ]
  },
  {
    numeral: 'X',
    latin: 'Sīc mundus creātus est. Hinc erunt adaptātiōnēs mīrābilēs, quārum modus est hīc.',
    newtonEnglish:
      'So was the world created. From this are & do come admirable adaptations whereof the means (or process) is here in this.',
    keyWords: [
      { latin: 'sīc', meaning: 'thus, so', grammar: 'adverb' },
      { latin: 'creātus est', meaning: 'was created', grammar: 'perf. pass.' },
      { latin: 'modus', meaning: 'manner, measure', grammar: '2nd decl. nom.' }
    ]
  },
  {
    numeral: 'XI',
    latin: 'Itaque vocātus sum Hermēs Trismegistus, habēns trēs partēs philosophiae tōtīus mundī. Complētum est quod dīxī dē operātiōne Sōlis.',
    newtonEnglish:
      'Hence I am called Hermes Trismegist, having the three parts of the philosophy of the whole world. That which I have said of the operation of the Sun is accomplished & ended.',
    keyWords: [
      { latin: 'vocātus sum', meaning: 'I have been called', grammar: 'perf. pass. 1st sg.' },
      { latin: 'trēs partēs', meaning: 'three parts', grammar: 'acc. pl.' },
      { latin: 'dē operātiōne Sōlis', meaning: 'of the operation of the Sun', grammar: 'prep. + abl. + gen.' }
    ]
  }
];

interface Props {
  onClose: () => void;
  onPinToGrimoire: (title: string, excerpt: string, sourceId: string) => void;
  onOpenLatinCourse?: () => void;
}

export const EmeraldTabletModal: React.FC<Props> = ({
  onClose,
  onPinToGrimoire,
  onOpenLatinCourse
}) => {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [activeTab, setActiveTab] = useState<'text' | 'lore'>('text');
  const [selectedWord, setSelectedWord] = useState<{
    latin: string;
    meaning: string;
    grammar: string;
  } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 18, ry: nx * 22 });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-emerald-400/55 bg-obsidian/95 shadow-[0_0_80px_rgba(16,185,129,0.28)]">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/30 bg-gradient-to-r from-[#071f17] via-obsidian to-[#071f17] px-6 py-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-emerald-300">
              Hermetic Relic Replica • Bookshelf Artifact
            </div>
            <h2 className="font-serif text-2xl font-bold text-gold">
              Tabula Smaragdina — The Emerald Tablet of Thoth-Hermes
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {onOpenLatinCourse && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                  onOpenLatinCourse();
                }}
                className="flex items-center gap-1.5 rounded-xl border border-gold/45 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-gold hover:bg-gold/20"
              >
                <GraduationCap className="h-3.5 w-3.5" /> Study Latin Course
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="rounded-lg border border-emerald-400/40 p-1.5 text-emerald-200 hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body Split */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Left: Interactive 3D-Tiltable Carved Emerald Stone Replica */}
          <div className="flex flex-col items-center justify-center border-b border-emerald-500/20 bg-gradient-to-b from-[#04140e] to-void p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              className="relative flex w-full max-w-[330px] cursor-grab items-center justify-center py-2"
              style={{ perspective: '1000px' }}
            >
              <div
                className="relative w-full rounded-2xl border-2 border-emerald-300/65 p-5 shadow-[0_20px_60px_rgba(16,185,129,0.35),inset_0_0_40px_rgba(52,211,153,0.28)] transition-transform duration-150"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
                  background:
                    'linear-gradient(135deg, #064e3b 0%, #0d7a56 32%, #043829 65%, #0a6345 100%)'
                }}
              >
                {!flipped ? (
                  /* OBVERSE: Carved Gold-Leaf Latin Emerald Tablet */
                  <div className="rounded-xl border border-gold/55 bg-black/20 p-4 text-center">
                    <div className="font-serif text-[10px] tracking-[0.35em] text-gold/90 uppercase">
                      ✦ HERMES TRISMEGISTVS • THOTH ✦
                    </div>
                    <div className="my-2 h-px w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
                    <div className="font-serif text-lg font-bold tracking-[0.18em] text-[#f4d786] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                      TABVLA SMARAGDINA
                    </div>
                    <div className="mt-3 space-y-2 font-serif text-[10.5px] leading-relaxed tracking-wider text-[#e8d59b]/95">
                      <p>VERVM, SINE MENDACIO, CERTVM ET VERISSIMVM.</p>
                      <p>
                        QVOD EST INFERIVS EST SICVT QVOD EST SVPERIVS, ET QVOD EST SVPERIVS EST
                        SICVT QVOD EST INFERIVS.
                      </p>
                      <p>PATER EIVS EST SOL, MATER EIVS LVNA; PORTAVIT ILLVD VENTVS.</p>
                      <p>
                        ASCENDIT A TERRA IN CAELVM, ITERVMQVE DESCENDIT IN TERRAM, ET RECIPIT VIM
                        SVPERIORVM ET INFERIORVM.
                      </p>
                      <p>SIC MVNDVS CREATVS EST.</p>
                    </div>
                    <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
                    <div className="mt-2 font-mono text-[9px] tracking-[0.28em] text-emerald-200/80">
                      SOL ☉ • LUNA ☽ • MERCURIUS ☿
                    </div>
                  </div>
                ) : (
                  /* REVERSE: Hermetic Seal of Thoth (rotated back so text reads cleanly) */
                  <div
                    className="rounded-xl border border-gold/55 bg-black/25 p-5 text-center"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <div className="font-serif text-[10px] tracking-[0.3em] text-emerald-200/90 uppercase">
                      Reverse Carving • Sigillum Thoth
                    </div>
                    <svg viewBox="0 0 180 180" className="mx-auto my-3 h-36 w-36">
                      <circle cx="90" cy="90" r="78" fill="none" stroke="#e8c476" strokeWidth="1.5" />
                      <circle cx="90" cy="90" r="66" fill="none" stroke="#6ee7b7" strokeWidth="0.9" strokeDasharray="3 3" />
                      <polygon points="90,22 148,124 32,124" fill="none" stroke="#e8c476" strokeWidth="1.6" />
                      <polygon points="90,158 148,56 32,56" fill="none" stroke="#6ee7b7" strokeWidth="1.4" />
                      <circle cx="90" cy="90" r="14" fill="#064e3b" stroke="#e8c476" strokeWidth="1.6" />
                      <circle cx="90" cy="90" r="4" fill="#f4d786" />
                    </svg>
                    <div className="font-serif text-xs font-bold tracking-[0.2em] text-gold">
                      QUOD SUPERIUS • SICUT INFERIUS
                    </div>
                    <p className="mt-2 font-serif text-[11px] italic text-emerald-100/85">
                      “As above, so below; as within, so without — the seal of the Threefold
                      Master of Wisdom.”
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPageTurn();
                  setFlipped((f) => !f);
                }}
                className="flex items-center gap-1.5 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
              >
                <RotateCw className="h-3.5 w-3.5" />
                {flipped ? 'View Latin Obverse' : 'Flip to Reverse Seal'}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onPinToGrimoire(
                    'Tabula Smaragdina (Emerald Tablet of Thoth-Hermes)',
                    'Verum, sine mendacio, certum et verissimum. Quod est inferius est sicut quod est superius — Isaac Newton translation (1680).',
                    'emerald-tablet-replica'
                  );
                }}
                className="flex items-center gap-1.5 rounded-xl border border-brass/45 bg-void px-3.5 py-2 text-xs font-semibold text-gold hover:border-gold"
              >
                <Highlighter className="h-3.5 w-3.5" /> Pin to Grimoire
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-vellum/55">
              Move cursor over the emerald slab to tilt and catch the carved gold light.
            </p>
          </div>

          {/* Right: Latin Text + Newton Translation + Word Glosses & Lore */}
          <div className="flex flex-col p-6 lg:col-span-7">
            <div className="flex gap-2 border-b border-brass/25 pb-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('text');
                }}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  activeTab === 'text'
                    ? 'bg-emerald-500 text-obsidian font-bold'
                    : 'border border-brass/30 text-vellum/80 hover:border-gold'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" /> Latin &amp; Newton Translation
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('lore');
                }}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  activeTab === 'lore'
                    ? 'bg-emerald-500 text-obsidian font-bold'
                    : 'border border-brass/30 text-vellum/80 hover:border-gold'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" /> Thoth &amp; Historical Lineage
              </button>
            </div>

            {selectedWord && activeTab === 'text' && (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-gold/50 bg-gold/10 px-4 py-2.5 text-xs">
                <div>
                  <span className="font-serif text-sm font-bold text-gold">
                    {selectedWord.latin}
                  </span>{' '}
                  <span className="font-mono text-[11px] text-aether">
                    ({selectedWord.grammar})
                  </span>{' '}
                  — <span className="text-parchment">{selectedWord.meaning}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedWord(null)}
                  className="text-vellum/60 hover:text-gold"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {activeTab === 'text' ? (
              <div className="mt-4 max-h-[54vh] space-y-3 overflow-y-auto pr-1">
                {EMERALD_TABLET_VERSES.map((v) => (
                  <div
                    key={v.numeral}
                    className="rounded-xl border border-emerald-500/20 bg-void/80 p-4"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 rounded bg-emerald-500/20 px-2 py-0.5 font-serif text-xs font-bold text-emerald-300">
                        {v.numeral}
                      </span>
                      <div className="flex-1">
                        <div className="font-serif text-sm font-semibold text-gold">
                          {v.latin}
                        </div>
                        <div className="mt-1 font-serif text-xs italic text-parchment/85">
                          “{v.newtonEnglish}”
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {v.keyWords.map((kw) => (
                            <button
                              key={kw.latin}
                              type="button"
                              onClick={() => {
                                soundEngine.playClick();
                                setSelectedWord(kw);
                              }}
                              className="rounded-full border border-emerald-400/35 bg-emerald-950/60 px-2.5 py-0.5 text-[10px] text-emerald-200 transition hover:border-gold hover:text-gold"
                            >
                              {kw.latin}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 max-h-[54vh] space-y-4 overflow-y-auto pr-1 font-serif text-sm leading-relaxed text-parchment/90">
                <p>
                  The <strong>Emerald Tablet</strong> (<em>Tabula Smaragdina</em>) is the most
                  celebrated compact text of the Hermetic tradition, attributed to{' '}
                  <strong>Hermes Trismegistus</strong> — the Hellenistic syncretism of the
                  Egyptian god of wisdom and writing, <strong>Thoth</strong> (Djehuty), and Greek
                  Hermes.
                </p>
                <p>
                  Its earliest surviving witnesses appear in 8th–9th century Arabic treatises,
                  notably the <em>Kitāb Sirr al-Khalīqa</em> (“Book of the Secret of Creation”)
                  associated with Balīnūs (Apollonius of Tyana), which tells of discovering an
                  inscribed emerald slab beneath a statue of Hermes in a subterranean vault.
                </p>
                <p>
                  Translated into Latin in the 12th century by <strong>Hugo of Santalla</strong>{' '}
                  and printed in the famous 1541 Nuremberg Vulgate edition (<em>De Alchemia</em>),
                  the Latin verses above inspired Albertus Magnus, Roger Bacon, and{' '}
                  <strong>Sir Isaac Newton</strong>, whose own ~1680 English translation (Keynes
                  MS. 28, King’s College, Cambridge) is presented beside the Latin here.
                </p>
                <p>
                  In the 20th century, the legend of Thoth’s inscribed emerald tablets also
                  inspired modern esoteric retellings known as the <em>Emerald Tablets of Thoth</em>,
                  weaving Atlantean and Egyptian temple symbolism around the ancient Hermetic axiom:{' '}
                  <em>Quod est īnferius est sīcut quod est superius</em>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
