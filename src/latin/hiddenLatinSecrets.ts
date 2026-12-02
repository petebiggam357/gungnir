export interface HiddenLatinWord {
  word: string;
  lemma: string;
  grammar: string;
  meaning: string;
}

export interface HiddenLatinSecret {
  id: string;
  latin: string;
  macronized: string;
  translation: string;
  locationName: string;
  locationClue: string;
  origin: string;
  esotericMeaning: string;
  grammarNote: string;
  words: HiddenLatinWord[];
  quizPrompt: string;
  quizOptions: string[];
  correctOptionIndex: number;
  // 3D placement inside ThreeLibraryScene
  position: [number, number, number];
  rotationY: number;
}

export const HIDDEN_LATIN_SECRETS: HiddenLatinSecret[] = [
  {
    id: 'latin_nosce',
    latin: 'NOSCE TE IPSUM',
    macronized: 'Nōsce tē ipsum',
    translation: 'Know thyself',
    locationName: 'Plinth of the Left Pillar (Boaz)',
    locationClue: 'Inspect the lower stone base of the dark lunar pillar at the entrance.',
    origin: 'Latin rendering of the Delphic maxim Γνῶθι σεαυτόν (Gnōthi seauton), inscribed on the forecourt of the Temple of Apollo at Delphi.',
    esotericMeaning:
      'The threshold injunction of every ancient mystery school: before one can decipher the cosmos, one must examine the mirror of one’s own mind.',
    grammarNote:
      'Nōsce is the 2nd-person singular present active imperative of nōscō ("come to know"); tē ipsum is the reflexive accusative pronoun + intensive pronoun ("yourself").',
    words: [
      { word: 'Nōsce', lemma: 'nōscō, -ere', grammar: 'Imperative 2nd sg.', meaning: 'know! / become acquainted with' },
      { word: 'tē', lemma: 'tū, tuī', grammar: 'Accusative sg.', meaning: 'yourself / thee' },
      { word: 'ipsum', lemma: 'ipse, ipsa, ipsum', grammar: 'Accusative masc. sg.', meaning: 'self / very own' }
    ],
    quizPrompt: 'What does the imperative phrase "NOSCE TE IPSUM" command?',
    quizOptions: [
      'Know thyself',
      'Watch the stars',
      'Guard the temple',
      'Speak in silence'
    ],
    correctOptionIndex: 0,
    position: [-2.8, 0.24, 8.17],
    rotationY: 0
  },
  {
    id: 'latin_solve_coagula',
    latin: 'SOLVE ET COAGULA',
    macronized: 'Solve et coāgulā',
    translation: 'Dissolve and coagulate',
    locationName: 'Plinth of the Right Pillar (Jachin)',
    locationClue: 'Examine the alabaster base of the radiant solar pillar opposite Boaz.',
    origin: 'Core maxim of Western Hermetic alchemy, summarizing the two-fold operation of the Great Work (Magnum Opus).',
    esotericMeaning:
      'Break down rigid illusions and impure structures into prima materia (solve), then recombine the purified essence into higher order (coagula).',
    grammarNote:
      'Two 2nd-person singular imperatives joined by the conjunction et ("and"): solve (3rd conjugation, solvō) and coāgulā (1st conjugation, coāgulō).',
    words: [
      { word: 'Solve', lemma: 'solvō, -ere', grammar: 'Imperative 2nd sg.', meaning: 'dissolve! / loosen!' },
      { word: 'et', lemma: 'et', grammar: 'Conjunction', meaning: 'and' },
      { word: 'coāgulā', lemma: 'coāgulō, -āre', grammar: 'Imperative 2nd sg.', meaning: 'bind together! / coagulate!' }
    ],
    quizPrompt: 'Translate the alchemical command "SOLVE ET COAGULA":',
    quizOptions: [
      'Seek and you shall find',
      'Dissolve and coagulate',
      'Ascend and descend',
      'Burn and illuminate'
    ],
    correctOptionIndex: 1,
    position: [2.8, 0.24, 8.17],
    rotationY: 0
  },
  {
    id: 'latin_lux_tenebris',
    latin: 'LUX IN TENEBRIS LUCET',
    macronized: 'Lūx in tenebrīs lūcet',
    translation: 'The light shines in the darkness',
    locationName: 'North Sanctuary Wall, Beneath the Raven Crest',
    locationClue: 'Walk all the way down the nave to the far northern sanctuary wall.',
    origin: 'Classical Latin Vulgate phrasing (John 1:5), widely adopted in Renaissance illuminated manuscripts and philosophical emblems.',
    esotericMeaning:
      'Wisdom is not extinguished by ignorance; even a single spark of clear perception transforms the surrounding shadow.',
    grammarNote:
      'Lūx (3rd decl. nom. sg.) is the subject; in + tenebrīs (1st decl. ablative plural, "in darkness") denotes location; lūcet is 3rd sg. present active of lūceō ("shines").',
    words: [
      { word: 'Lūx', lemma: 'lūx, lūcis (f.)', grammar: 'Nominative sg.', meaning: 'light' },
      { word: 'in', lemma: 'in', grammar: 'Preposition (+ abl.)', meaning: 'in / within' },
      { word: 'tenebrīs', lemma: 'tenebrae, -ārum (f. pl.)', grammar: 'Ablative pl.', meaning: 'darkness / shadows' },
      { word: 'lūcet', lemma: 'lūceō, -ēre', grammar: 'Present active 3rd sg.', meaning: 'shines' }
    ],
    quizPrompt: 'What is the meaning of "LUX IN TENEBRIS LUCET"?',
    quizOptions: [
      'The light fades at dusk',
      'The light shines in the darkness',
      'Darkness conquers the sun',
      'Light is born from fire'
    ],
    correctOptionIndex: 1,
    position: [0, 1.38, -15.88],
    rotationY: 0
  },
  {
    id: 'latin_vitriol',
    latin: 'VISITA INTERIORA TERRAE',
    macronized: 'Vīsitā interiōra terrae, rēctificandō inveniēs occultum lapidem',
    translation: 'Visit the interior of the earth; by rectifying you shall find the hidden stone',
    locationName: 'Hermetic Wing Pilaster',
    locationClue: 'Check the mahogany side pilaster of the Hermetic & Alchemical bookcase wing.',
    origin: 'The celebrated V.I.T.R.I.O.L. acrostic attributed to Basilius Valentinus (Azoth, 1613).',
    esotericMeaning:
      'The seven initial letters spell VITRIOL — green vitriol (ferrous sulfate) in the laboratory, and inward psychological self-refinement in the inner work.',
    grammarNote:
      'Vīsitā (imperative "visit"), interiōra (neuter plural accusative "inner parts"), terrae (1st decl. genitive "of the earth"), rēctificandō (gerund in the ablative of means, "by rectifying").',
    words: [
      { word: 'Vīsitā', lemma: 'vīsitō, -āre', grammar: 'Imperative 2nd sg.', meaning: 'visit! / examine!' },
      { word: 'interiōra', lemma: 'interior, -ius', grammar: 'Accusative neut. pl.', meaning: 'the inner parts' },
      { word: 'terrae', lemma: 'terra, -ae (f.)', grammar: 'Genitive sg.', meaning: 'of the earth' },
      { word: 'inveniēs', lemma: 'inveniō, -īre', grammar: 'Future active 2nd sg.', meaning: 'you will find' },
      { word: 'occultum lapidem', lemma: 'occultus + lapis', grammar: 'Accusative sg.', meaning: 'the hidden stone' }
    ],
    quizPrompt: 'What does "VISITA INTERIORA TERRAE" instruct the seeker to do?',
    quizOptions: [
      'Measure the oceans of the earth',
      'Visit the interior of the earth',
      'Build a tower of stone',
      'Sail beyond the western sea'
    ],
    correctOptionIndex: 1,
    position: [-5.11, 2.05, 1.05],
    rotationY: Math.PI / 2
  },
  {
    id: 'latin_per_aspera',
    latin: 'PER ASPERA AD ASTRA',
    macronized: 'Per aspera ad astra',
    translation: 'Through hardships to the stars',
    locationName: 'Sacred Geometry & Astronomy Wing Pilaster',
    locationClue: 'Search the mahogany pilaster facing the nave on the Sacred Geometry & Astronomy wing.',
    origin: 'Classical Roman proverb echoed in Seneca’s Hercules Furens ("non est ad astra mollis e terris via").',
    esotericMeaning:
      'Celestial understanding is won only through disciplined effort, mathematical rigor, and perseverance through difficulty.',
    grammarNote:
      'Both prepositions per ("through") and ad ("to / toward") govern the accusative case: aspera (neuter plural "rough things / hardships") and astra (neuter plural "stars").',
    words: [
      { word: 'Per', lemma: 'per', grammar: 'Preposition (+ acc.)', meaning: 'through' },
      { word: 'aspera', lemma: 'asper, -era, -erum', grammar: 'Accusative neut. pl.', meaning: 'hardships / rough places' },
      { word: 'ad', lemma: 'ad', grammar: 'Preposition (+ acc.)', meaning: 'to / toward' },
      { word: 'astra', lemma: 'astrum, -ī (n.)', grammar: 'Accusative pl.', meaning: 'the stars' }
    ],
    quizPrompt: 'Choose the accurate translation of "PER ASPERA AD ASTRA":',
    quizOptions: [
      'Under the moon and stars',
      'Through hardships to the stars',
      'From ashes to gold',
      'Beyond the pillars of heaven'
    ],
    correctOptionIndex: 1,
    position: [5.11, 2.05, -6.45],
    rotationY: -Math.PI / 2
  },
  {
    id: 'latin_ars_longa',
    latin: 'ARS LONGA, VITA BREVIS',
    macronized: 'Ars longa, vīta brevis',
    translation: 'Art is long, life is short',
    locationName: 'South Entrance Wall Archway',
    locationClue: 'Turn around behind your starting position and inspect the South Sanctuary wall.',
    origin: 'Seneca’s Latin translation (De Brevitate Vitae) of the opening aphorism of Hippocrates.',
    esotericMeaning:
      'Mastery of any sacred craft — music, geometry, language, or philosophy — takes a lifetime; therefore spend your hours wisely.',
    grammarNote:
      'The verb est ("is") is omitted by ellipsis — a hallmark of concise Roman epigraphy. Ars (3rd decl. fem.) agrees with longa; vīta (1st decl. fem.) agrees with brevis.',
    words: [
      { word: 'Ars', lemma: 'ars, artis (f.)', grammar: 'Nominative sg.', meaning: 'art / craft / skill' },
      { word: 'longa', lemma: 'longus, -a, -um', grammar: 'Nom. fem. sg.', meaning: 'long / enduring' },
      { word: 'vīta', lemma: 'vīta, -ae (f.)', grammar: 'Nominative sg.', meaning: 'life' },
      { word: 'brevis', lemma: 'brevis, -e', grammar: 'Nom. fem. sg.', meaning: 'brief / short' }
    ],
    quizPrompt: 'Translate the classical Roman aphorism "ARS LONGA, VITA BREVIS":',
    quizOptions: [
      'Art is long, life is short',
      'Knowledge is power, time is gold',
      'Music endures, stone decays',
      'Truth is silent, words are brief'
    ],
    correctOptionIndex: 0,
    position: [0, 2.2, 15.88],
    rotationY: Math.PI
  },
  {
    id: 'latin_sapientia_domum',
    latin: 'SAPIENTIA AEDIFICAVIT DOMUM',
    macronized: 'Sapientia aedificāvit sibi domum',
    translation: 'Wisdom has built herself a house',
    locationName: 'Egyptian & Gnostic Wing Pilaster',
    locationClue: 'Inspect the front pilaster of the Egyptian & Gnostic bookcase across from the Hermetic wing.',
    origin: 'Latin Vulgate Proverbs 9:1, frequently carved over Renaissance libraries and collegiate halls.',
    esotericMeaning:
      'Every true library is a living temple constructed by Sophia (Sapientia) with seven pillars of the liberal arts.',
    grammarNote:
      'Sapientia (1st decl. nom. sg. "wisdom"); aedificāvit is the 3rd sg. perfect active indicative of aedificō ("built / has built"); domum is accusative sg. ("house").',
    words: [
      { word: 'Sapientia', lemma: 'sapientia, -ae (f.)', grammar: 'Nominative sg.', meaning: 'wisdom' },
      { word: 'aedificāvit', lemma: 'aedificō, -āre', grammar: 'Perfect active 3rd sg.', meaning: 'built / has built' },
      { word: 'sibi', lemma: 'suī (reflexive)', grammar: 'Dative sg.', meaning: 'for herself' },
      { word: 'domum', lemma: 'domus, -ūs (f.)', grammar: 'Accusative sg.', meaning: 'house / home' }
    ],
    quizPrompt: 'What does "SAPIENTIA AEDIFICAVIT DOMUM" mean?',
    quizOptions: [
      'Wisdom rules the heavens',
      'Wisdom has built a house',
      'Seek wisdom in silence',
      'The house of truth endures'
    ],
    correctOptionIndex: 1,
    position: [5.11, 2.05, 1.05],
    rotationY: -Math.PI / 2
  }
];
