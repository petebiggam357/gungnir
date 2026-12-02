export interface LatinVocabItem {
  id: string;
  latin: string;
  genitiveOrPrincipal: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'preposition' | 'phrase';
  genderOrConj: string;
  pronunciation: string;
  meaning: string;
  derivatives: string[];
  moduleId: string;
}

export interface LatinQuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LatinLesson {
  id: string;
  moduleId: string;
  number: number;
  title: string;
  latinSubtitle: string;
  summary: string;
  explanation: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  examples: {
    latin: string;
    english: string;
    note: string;
  }[];
  quiz: LatinQuizQuestion[];
}

export interface LatinModule {
  id: string;
  romanNumeral: string;
  title: string;
  latinTitle: string;
  description: string;
}

export const LATIN_MODULES: LatinModule[] = [
  {
    id: 'mod-1',
    romanNumeral: 'I',
    title: 'Alphabet, Sound & First Words',
    latinTitle: 'Litterae et Sonus',
    description: 'Master Classical Roman pronunciation, vowel length (macrons), and timeless Latin mottos.'
  },
  {
    id: 'mod-2',
    romanNumeral: 'II',
    title: 'Nouns & The Case System',
    latinTitle: 'Prima et Secunda Declinatio',
    description: 'Understand how Latin word endings encode subject, possession, and object across 1st and 2nd declensions.'
  },
  {
    id: 'mod-3',
    romanNumeral: 'III',
    title: 'Verbs, Action & Being',
    latinTitle: 'Verba et Esse',
    description: 'Conjugate present-tense verbs and the irregular verb esse ("to be") to build complete Latin sentences.'
  },
  {
    id: 'mod-4',
    romanNumeral: 'IV',
    title: 'Adjectives & Prepositions',
    latinTitle: 'Adiectiva et Praepositiones',
    description: 'Match adjectives in gender, number, and case, and navigate space with prepositions like in, ad, per, and sine.'
  },
  {
    id: 'mod-5',
    romanNumeral: 'V',
    title: 'Third Declension & Imperatives',
    latinTitle: 'Tertia Declinatio et Imperativus',
    description: 'Unlock high-frequency 3rd-declension nouns (lux, rex, mens, veritas, lapis) and command forms.'
  },
  {
    id: 'mod-6',
    romanNumeral: 'VI',
    title: 'Hermetic Latin & Tabula Smaragdina',
    latinTitle: 'Lingua Hermetica',
    description: 'Read and translate authentic Renaissance Hermetic epigraphs and the Latin Emerald Tablet line by line.'
  }
];

export const LATIN_LESSONS: LatinLesson[] = [
  // MODULE I
  {
    id: 'lat-1-1',
    moduleId: 'mod-1',
    number: 1,
    title: 'Classical Pronunciation & Vowels',
    latinSubtitle: 'De Pronuntiatione Classica',
    summary: 'Learn how educated Romans spoke: pure vowels, hard consonants, and the macron (ā, ē, ī, ō, ū).',
    explanation: [
      'Classical Latin is remarkably phonetic: every letter is pronounced, and there are no silent letters.',
      'Macrons (horizontal bars over vowels: ā, ē, ī, ō, ū) indicate a long vowel held roughly twice as long as a short vowel. Vowel length can change meaning — for example, liber ("book") vs. līber ("free").',
      'Key Classical consonant rules: C is always hard like "k" (Cicero = "Kikero"); V is pronounced like English "w" (vēnī, vīdī, vīcī = "way-nee, wee-dee, wee-kee"); G is always hard as in "gold".'
    ],
    table: {
      headers: ['Letter / Diphthong', 'Classical Sound', 'Example', 'Meaning'],
      rows: [
        ['ā / a', '"ah" in father / shorter "uh"', 'stella, pāx', 'star, peace'],
        ['ē / e', '"ey" in they / "eh" in met', 'vērum, terra', 'true, earth'],
        ['ī / i', '"ee" in machine / "ih" in sit', 'vīta, in', 'life, in'],
        ['ō / o', '"oh" in more / "aw" in off', 'sōl, ordo', 'sun, order'],
        ['ū / u', '"oo" in moon / "oo" in put', 'lūx, mundus', 'light, world'],
        ['ae / oe / au', '"eye" / "oy" / "ow"', 'caelum, aurum', 'sky, gold'],
        ['c / g / v', 'hard "k" / hard "g" / "w"', 'caelum, verbum', 'heaven, word']
      ]
    },
    examples: [
      { latin: 'Lūx et vēritās', english: 'Light and truth', note: 'Pronounced: looks et way-ree-tahs' },
      { latin: 'Aurum et argentum', english: 'Gold and silver', note: 'au sounds like "ow" in "how"' },
      { latin: 'Caelum et terra', english: 'Heaven and earth', note: 'Caelum = "kye-loom" in Classical Latin' }
    ],
    quiz: [
      {
        prompt: 'In Classical Latin pronunciation, how is the letter "V" in "vēritās" pronounced?',
        options: ['Like English "v" in victory', 'Like English "w" in water', 'Like English "f" in fire', 'Silent'],
        correctIndex: 1,
        explanation: 'In Classical Roman pronunciation, consonantal V was pronounced like English "w" ("way-ree-tahs").'
      },
      {
        prompt: 'What does a macron (bar) over a Latin vowel indicate?',
        options: ['A silent letter', 'A plural noun', 'A long vowel held roughly twice as long', 'A capital letter'],
        correctIndex: 2,
        explanation: 'Macrons mark vowel length (quantity), which distinguishes words and grammatical endings.'
      }
    ]
  },
  {
    id: 'lat-1-2',
    moduleId: 'mod-1',
    number: 2,
    title: 'Word Order & First Mottoes',
    latinSubtitle: 'Ordo Verborum',
    summary: 'Discover why Latin has no "the" or "a", and why verbs often sit at the end of a sentence.',
    explanation: [
      'Latin has no definite or indefinite articles ("the", "a", "an"). Context tells you whether "stella" means "a star" or "the star".',
      'Standard Classical word order is Subject – Object – Verb (SOV), though emphasis can shift words freely because endings—not position—reveal grammar.',
      'In carved inscriptions and proverbs, the verb "est" ("is") is frequently omitted for dramatic brevity.'
    ],
    examples: [
      { latin: 'Sapientia potentia est.', english: 'Wisdom is power.', note: 'Literally: Wisdom power is.' },
      { latin: 'Vēritās līberat.', english: 'Truth sets free.', note: 'No article "the" needed in Latin.' },
      { latin: 'Ars longa, vīta brevis.', english: 'Art [is] long, life [is] short.', note: 'Ellipsis of "est".' }
    ],
    quiz: [
      {
        prompt: 'How do you say "the star" vs. "a star" in Latin?',
        options: ['Ille stella vs. unus stella', 'Both are simply "stella"', 'Stellam vs. stellae', 'The stella vs. a stella'],
        correctIndex: 1,
        explanation: 'Latin has no articles ("the" or "a"); "stella" covers both depending on context.'
      },
      {
        prompt: 'What is the most common neutral word order in Classical Latin prose?',
        options: ['Verb – Subject – Object', 'Subject – Object – Verb', 'Object – Verb – Subject', 'Adjective – Verb – Subject'],
        correctIndex: 1,
        explanation: 'Latin typically places the verb at the end: Subject – Object – Verb (SOV).'
      }
    ]
  },
  {
    id: 'lat-1-3',
    moduleId: 'mod-1',
    number: 3,
    title: 'Essential Conjunctions & Negation',
    latinSubtitle: 'Et, Sed, Non, Sine',
    summary: 'Connect ideas with core Latin particles used in virtually every Classical and Hermetic text.',
    explanation: [
      'Small linking words carry enormous weight in Latin reading: et ("and"), -que (attached to the end of the second word, meaning "and", as in senātus populusque), sed ("but"), aut ("or"), and nōn ("not").',
      'Nōn almost always stands directly before the word it negates.',
      'Notice how "sine" ("without") appears in the very first line of the Emerald Tablet: Vērum, sine mendāciō ("True, without falsehood").'
    ],
    table: {
      headers: ['Latin', 'Meaning', 'Usage Example'],
      rows: [
        ['et / -que', 'and', 'sōl et lūna / terra caelumque'],
        ['sed', 'but', 'vīta brevis, sed ars longa'],
        ['nōn', 'not', 'nōn est mendācium'],
        ['aut / vel', 'or', 'lūx aut umbra'],
        ['sine', 'without (+ abl.)', 'sine mendāciō (without lie)']
      ]
    },
    examples: [
      { latin: 'Sōl et lūna in caelō sunt.', english: 'The sun and moon are in the sky.', note: 'sunt = "are" (3rd pl.)' },
      { latin: 'Vērum, sine mendāciō.', english: 'True, without falsehood.', note: 'Opening words of Tabula Smaragdina.' }
    ],
    quiz: [
      {
        prompt: 'What does the enclitic suffix "-que" mean in "terra caelumque"?',
        options: ['without', 'or', 'and', 'under'],
        correctIndex: 2,
        explanation: '"-que" is attached to the end of the second word and means "and" ("earth and heaven").'
      },
      {
        prompt: 'Translate "sine mendāciō":',
        options: ['with truth', 'without falsehood', 'above the sky', 'through shadow'],
        correctIndex: 1,
        explanation: 'sine means "without", and mendāciō (ablative of mendācium) means "falsehood / lie".'
      }
    ]
  },

  // MODULE II
  {
    id: 'lat-2-1',
    moduleId: 'mod-2',
    number: 4,
    title: 'The Five Core Grammatical Cases',
    latinSubtitle: 'Casus Nominum',
    summary: 'Learn what Nominative, Genitive, Dative, Accusative, and Ablative endings actually do.',
    explanation: [
      'In English, word order tells you who does what: "The raven sees the star" vs. "The star sees the raven." In Latin, the ending on each noun does that job.',
      'The 5 essential cases you will see on every page of Latin are: Nominative (subject), Genitive ("of" / possession), Dative ("to/for" indirect object), Accusative (direct object), and Ablative ("by/with/from/in").',
      'Dictionary entries always list two forms: Nominative singular + Genitive singular (e.g., terra, terrae). The genitive ending tells you which declension family the noun belongs to!'
    ],
    table: {
      headers: ['Case', 'Core Function', 'English Keyword'],
      rows: [
        ['Nominative', 'Subject of the verb', '(who/what does the action)'],
        ['Genitive', 'Possession / description', 'of ___ / ___’s'],
        ['Dative', 'Indirect object', 'to ___ / for ___'],
        ['Accusative', 'Direct object / motion toward', '(receives the action)'],
        ['Ablative', 'Means, manner, place, separation', 'by / with / from / in ___']
      ]
    },
    examples: [
      { latin: 'Stella lūcet.', english: 'The star shines.', note: 'stella = Nominative (subject)' },
      { latin: 'Lūx stellae', english: 'The light of the star', note: 'stellae = Genitive ("of the star")' },
      { latin: 'Stellam videō.', english: 'I see the star.', note: 'stellam = Accusative (direct object)' }
    ],
    quiz: [
      {
        prompt: 'Which Latin case expresses possession ("of the earth", "of wisdom")?',
        options: ['Nominative', 'Genitive', 'Accusative', 'Vocative'],
        correctIndex: 1,
        explanation: 'The Genitive case marks possession and is translated with "of".'
      },
      {
        prompt: 'Which case marks the direct object of a transitive verb?',
        options: ['Ablative', 'Dative', 'Accusative', 'Nominative'],
        correctIndex: 2,
        explanation: 'The Accusative case identifies the direct object receiving the verb’s action.'
      }
    ]
  },
  {
    id: 'lat-2-2',
    moduleId: 'mod-2',
    number: 5,
    title: 'First Declension Nouns (-a, -ae)',
    latinSubtitle: 'Prima Declinatio',
    summary: 'Decline 1st-declension nouns like sapientia (wisdom), terra (earth), and stella (star).',
    explanation: [
      'First declension nouns end in -a in the nominative singular and -ae in the genitive singular. Nearly all of them are grammatically feminine (exceptions are masculine occupations like poēta, "poet", and nauta, "sailor").',
      'To decline any 1st-declension noun, remove -ae from the genitive singular to get the stem (terr-), then attach the endings below.',
      'Pay special attention to the long -ā in the ablative singular (terrā = "from/in/with the earth") vs. short -a in the nominative singular (terra = "earth").'
    ],
    table: {
      headers: ['Case', 'Singular (terra)', 'Plural (terrae)'],
      rows: [
        ['Nominative', 'terra', 'terrae'],
        ['Genitive', 'terrae', 'terrārum'],
        ['Dative', 'terrae', 'terrīs'],
        ['Accusative', 'terram', 'terrās'],
        ['Ablative', 'terrā', 'terrīs']
      ]
    },
    examples: [
      { latin: 'Interiōra terrae', english: 'The interior parts of the earth', note: 'terrae = genitive singular' },
      { latin: 'In tenebrīs', english: 'In the shadows / darkness', note: 'tenebrīs = ablative plural' },
      { latin: 'Sapientiam quaerō.', english: 'I seek wisdom.', note: 'sapientiam = accusative singular' }
    ],
    quiz: [
      {
        prompt: 'What case and number is "stellārum" (from stella, stellae)?',
        options: ['Nominative singular', 'Genitive plural ("of the stars")', 'Accusative singular', 'Ablative plural'],
        correctIndex: 1,
        explanation: '-ārum is the 1st-declension Genitive plural ending ("of the stars").'
      },
      {
        prompt: 'In "Sapientiam quaerō" (I seek wisdom), why does sapientia end in -am?',
        options: ['It is plural', 'It is the direct object (Accusative singular)', 'It means "of wisdom"', 'It is a verb'],
        correctIndex: 1,
        explanation: '-am is the 1st-declension Accusative singular ending for a direct object.'
      }
    ]
  },
  {
    id: 'lat-2-3',
    moduleId: 'mod-2',
    number: 6,
    title: 'Second Declension Nouns (-us / -um, -ī)',
    latinSubtitle: 'Secunda Declinatio',
    summary: 'Master masculine (-us / -er) and neuter (-um) nouns like mundus, liber, verbum, and templum.',
    explanation: [
      'Second declension nouns have -ī in the genitive singular. Masculine nouns typically end in -us (mundus, "world") or -er (liber, "book"), while neuter nouns end in -um (verbum, "word"; templum, "temple"; astrum, "star").',
      'Golden Neuter Rule (applies to ALL Latin declensions): For every neuter noun, the Nominative and Accusative are always identical, and in the plural they always end in -a (e.g., astrum → astra, "stars"; verbum → verba, "words").'
    ],
    table: {
      headers: ['Case', 'Masc. Sg. (mundus)', 'Masc. Pl. (mundī)', 'Neut. Sg. (verbum)', 'Neut. Pl. (verba)'],
      rows: [
        ['Nominative', 'mundus', 'mundī', 'verbum', 'verba'],
        ['Genitive', 'mundī', 'mundōrum', 'verbī', 'verbōrum'],
        ['Dative', 'mundō', 'mundīs', 'verbō', 'verbīs'],
        ['Accusative', 'mundum', 'mundōs', 'verbum', 'verba'],
        ['Ablative', 'mundō', 'mundīs', 'verbō', 'verbīs']
      ]
    },
    examples: [
      { latin: 'Ad astra', english: 'To the stars', note: 'astra = neuter accusative plural of astrum' },
      { latin: 'Anima mundī', english: 'The soul of the world', note: 'mundī = genitive singular' },
      { latin: 'In prīncipiō erat verbum.', english: 'In the beginning was the word.', note: 'prīncipiō = abl. sg., verbum = nom. sg.' }
    ],
    quiz: [
      {
        prompt: 'What is the Nominative and Accusative plural of the neuter noun "astrum" (star)?',
        options: ['astrī', 'astrōs', 'astra', 'astrīs'],
        correctIndex: 2,
        explanation: 'All neuter nouns in Latin end in -a in the Nominative and Accusative plural: astra.'
      },
      {
        prompt: 'Translate "Anima mundī":',
        options: ['The world of the soul', 'The soul of the world', 'Souls in the world', 'To the world'],
        correctIndex: 1,
        explanation: 'Anima (nom. sg.) = soul; mundī (gen. sg.) = of the world.'
      }
    ]
  },

  // MODULE III
  {
    id: 'lat-3-1',
    moduleId: 'mod-3',
    number: 7,
    title: 'The Verb "To Be" (Esse)',
    latinSubtitle: 'Verbum Esse',
    summary: 'Master sum, es, est, sumus, estis, sunt — the backbone of Latin philosophy and inscriptions.',
    explanation: [
      'Like in English, the verb "to be" (esse) is irregular, and it is the single most frequent verb in Latin.',
      'Because the ending of every Latin verb encodes the subject pronoun ("I", "you", "he/she/it", "we", "you all", "they"), subject pronouns like ego ("I") are omitted unless emphasized.',
      'Crucial rule: "Esse" links a subject to a predicate nominative, NOT an accusative! So "Truth is light" is Vēritās est lūx (both nominative).'
    ],
    table: {
      headers: ['Person', 'Singular', 'Plural'],
      rows: [
        ['1st (I / we)', 'sum (I am)', 'sumus (we are)'],
        ['2nd (you / y’all)', 'es (you are)', 'estis (you all are)'],
        ['3rd (he,she,it / they)', 'est (is)', 'sunt (are)']
      ]
    },
    examples: [
      { latin: 'Cōgitō, ergō sum.', english: 'I think, therefore I am.', note: 'Descartes’ famous formula using sum.' },
      { latin: 'Quod est īnferius est sīcut quod est superius.', english: 'That which is below is like that which is above.', note: 'Emerald Tablet verse 2.' }
    ],
    quiz: [
      {
        prompt: 'Which form of esse means "they are"?',
        options: ['est', 'sumus', 'sunt', 'estis'],
        correctIndex: 2,
        explanation: 'sunt is the 3rd-person plural present indicative of esse ("they are").'
      },
      {
        prompt: 'Translate "Discipulī sumus":',
        options: ['I am a student', 'We are students', 'They are students', 'You are a student'],
        correctIndex: 1,
        explanation: 'sumus = "we are", discipulī = nominative plural "students".'
      }
    ]
  },
  {
    id: 'lat-3-2',
    moduleId: 'mod-3',
    number: 8,
    title: 'Personal Verb Endings & 1st Conjugation (-āre)',
    latinSubtitle: 'Prima Coniugatio',
    summary: 'Learn the universal active endings (-ō, -s, -t, -mus, -tis, -nt) with 1st-conjugation verbs.',
    explanation: [
      'Every regular Latin active verb in the present tense uses the exact same six personal endings: -ō (I), -s (you), -t (he/she/it), -mus (we), -tis (you all), -nt (they).',
      'First conjugation verbs have an infinitive ending in -āre, such as amāre ("to love"), vocāre ("to call"), līberāre ("to free"), and coāgulāre ("to bind/coagulate").',
      'Drop -re from the infinitive to get the present stem (amā-), then add the personal endings (note: amā + ō contracts to amō).'
    ],
    table: {
      headers: ['Person', 'Ending', 'amō, amāre (to love)', 'Meaning'],
      rows: [
        ['1st sg.', '-ō', 'amō', 'I love'],
        ['2nd sg.', '-s', 'amās', 'you love'],
        ['3rd sg.', '-t', 'amat', 'he/she/it loves'],
        ['1st pl.', '-mus', 'amāmus', 'we love'],
        ['2nd pl.', '-tis', 'amātis', 'you (pl.) love'],
        ['3rd pl.', '-nt', 'amant', 'they love']
      ]
    },
    examples: [
      { latin: 'Vēritās nōs līberat.', english: 'Truth sets us free.', note: 'līberat = 3rd sg. of līberō, -āre' },
      { latin: 'Sapientiam amāmus.', english: 'We love wisdom.', note: 'amāmus = 1st pl.' }
    ],
    quiz: [
      {
        prompt: 'What does "vocant" (from vocō, vocāre, "to call") mean?',
        options: ['I call', 'He calls', 'We call', 'They call'],
        correctIndex: 3,
        explanation: 'The ending -nt always marks 3rd-person plural ("they").'
      },
      {
        prompt: 'Which ending marks "we" (1st-person plural) on a Latin verb?',
        options: ['-tis', '-mus', '-nt', '-s'],
        correctIndex: 1,
        explanation: '-mus is the universal 1st-person plural active ending ("we").'
      }
    ]
  },
  {
    id: 'lat-3-3',
    moduleId: 'mod-3',
    number: 9,
    title: 'Second Conjugation Verbs (-ēre)',
    latinSubtitle: 'Secunda Coniugatio',
    summary: 'Conjugate -ēre verbs like vidēre (to see), lūcēre (to shine), habēre (to have), and tacēre (to be silent).',
    explanation: [
      'Second conjugation verbs are identified by -eō in the 1st principal part and long -ēre in the infinitive (e.g., videō, vidēre = "to see"; lūceō, lūcēre = "to shine").',
      'Unlike 1st conjugation, the stem vowel -e- stays visible in the 1st person singular: videō ("I see"), lūceō ("I shine"), habeō ("I have").'
    ],
    table: {
      headers: ['Person', 'videō, vidēre (to see)', 'lūceō, lūcēre (to shine)'],
      rows: [
        ['1st sg.', 'videō (I see)', 'lūceō (I shine)'],
        ['2nd sg.', 'vidēs (you see)', 'lūcēs (you shine)'],
        ['3rd sg.', 'videt (sees)', 'lūcet (shines)'],
        ['1st pl.', 'vidēmus (we see)', 'lūcēmus (we shine)'],
        ['2nd pl.', 'vidētis (you pl. see)', 'lūcētis (you pl. shine)'],
        ['3rd pl.', 'vident (they see)', 'lūcent (they shine)']
      ]
    },
    examples: [
      { latin: 'Lūx in tenebrīs lūcet.', english: 'The light shines in the darkness.', note: 'lūcet = 3rd sg. of lūceō' },
      { latin: 'Stellās in caelō vidēmus.', english: 'We see the stars in the sky.', note: 'stellās = acc. pl., vidēmus = 1st pl.' }
    ],
    quiz: [
      {
        prompt: 'Translate "Stellam vidēs":',
        options: ['I see the star', 'You see the star', 'The star shines', 'They see the stars'],
        correctIndex: 1,
        explanation: 'vidēs = 2nd singular ("you see"); stellam = accusative singular ("the star").'
      },
      {
        prompt: 'What does "lūcent" mean?',
        options: ['It shines', 'We shine', 'They shine', 'Shine!'],
        correctIndex: 2,
        explanation: 'lūcent = 3rd-person plural present active ("they shine").'
      }
    ]
  },

  // MODULE IV
  {
    id: 'lat-4-1',
    moduleId: 'mod-4',
    number: 10,
    title: 'Noun–Adjective Agreement',
    latinSubtitle: 'Concordantia Adiectivorum',
    summary: 'Match 1st/2nd declension adjectives (-us, -a, -um) in Gender, Number, and Case.',
    explanation: [
      'A Latin adjective must agree with the noun it modifies in three ways: Gender (masculine, feminine, neuter), Number (singular or plural), and Case.',
      'Most common adjectives use 2nd-declension endings for masculine (-us) and neuter (-um), and 1st-declension endings for feminine (-a): magnus, magna, magnum ("great"); vērus, vēra, vērum ("true"); occultus, occulta, occultum ("hidden").',
      'Adjectives frequently follow their noun unless they express size, quantity, or emphasis (e.g., Magnum Opus = "Great Work"; Lapis Occultus = "Hidden Stone").'
    ],
    table: {
      headers: ['Gender', 'Nom. Sg.', 'Acc. Sg.', 'Example'],
      rows: [
        ['Masculine', 'magnus', 'magnum', 'liber magnus (great book)'],
        ['Feminine', 'magna', 'magnam', 'sapientia magna (great wisdom)'],
        ['Neuter', 'magnum', 'magnum', 'templum magnum (great temple)']
      ]
    },
    examples: [
      { latin: 'Magnum Opus', english: 'The Great Work', note: 'Neuter nominative singular agreement.' },
      { latin: 'Via antīqua', english: 'The ancient path', note: 'Feminine nominative singular agreement.' },
      { latin: 'Verbum vērum', english: 'A true word', note: 'Neuter nominative singular agreement.' }
    ],
    quiz: [
      {
        prompt: 'Which form of "antīquus, -a, -um" correctly modifies the feminine noun "stella"?',
        options: ['stella antīquus', 'stella antīqua', 'stella antīquum', 'stella antīquī'],
        correctIndex: 1,
        explanation: 'stella is feminine nominative singular, so the adjective must take the feminine -a ending: antīqua.'
      },
      {
        prompt: 'Why is it "Magnum Opus" rather than "Magnus Opus"?',
        options: ['Opus is neuter', 'Opus is plural', 'Opus is a verb', 'Magnum is always neuter'],
        correctIndex: 0,
        explanation: 'Opus ("work") is a neuter 3rd-declension noun, so its adjective takes the neuter form magnum.'
      }
    ]
  },
  {
    id: 'lat-4-2',
    moduleId: 'mod-4',
    number: 11,
    title: 'Prepositions of Motion & Place',
    latinSubtitle: 'Praepositiones',
    summary: 'Distinguish Accusative prepositions (ad, per, in "into") from Ablative prepositions (ex, ā/ab, sine, in "in").',
    explanation: [
      'Every Latin preposition governs a specific case — almost always either the Accusative or the Ablative.',
      'General intuition: Accusative prepositions express motion toward or through (ad "to/toward", per "through", in + acc. "into"). Ablative prepositions express location, separation, or accompaniment (in + abl. "in/on", ex/ē "out of", ā/ab "away from", cum "with", sine "without", sub "under").'
    ],
    table: {
      headers: ['Preposition', 'Case Governed', 'Meaning', 'Example'],
      rows: [
        ['ad', 'Accusative', 'to, toward', 'ad astra (to the stars)'],
        ['per', 'Accusative', 'through', 'per aspera (through hardships)'],
        ['ex / ē', 'Ablative', 'out of, from', 'ex tenebrīs (out of darkness)'],
        ['ā / ab', 'Ablative', 'away from, by', 'ab chaō (from chaos)'],
        ['in', 'Abl. (place) / Acc. (motion)', 'in, on / into', 'in caelō (in heaven) / in templum (into the temple)'],
        ['sub', 'Abl. (place) / Acc. (motion)', 'under', 'sub rosā (under the rose)']
      ]
    },
    examples: [
      { latin: 'Sub rosā', english: 'Under the rose (in secret)', note: 'rosā = ablative singular of rosa.' },
      { latin: 'Ex tenebrīs in lūcem', english: 'Out of darkness into light', note: 'ex + ablative; in + accusative (motion into).' }
    ],
    quiz: [
      {
        prompt: 'What is the difference between "in templō" (ablative) and "in templum" (accusative)?',
        options: [
          'Singular vs. plural',
          '"in the temple" (location) vs. "into the temple" (motion)',
          'Past vs. present',
          'There is no difference'
        ],
        correctIndex: 1,
        explanation: 'With "in", Ablative indicates static location ("in/on") while Accusative indicates motion ("into").'
      },
      {
        prompt: 'Translate "Ex tenebrīs":',
        options: ['Into the darkness', 'Out of the darkness', 'Under the darkness', 'Through the darkness'],
        correctIndex: 1,
        explanation: 'ex + ablative means "out of / from".'
      }
    ]
  },
  {
    id: 'lat-4-3',
    moduleId: 'mod-4',
    number: 12,
    title: 'Relative Pronouns & "Quod"',
    latinSubtitle: 'Pronomen Relativum',
    summary: 'Unlock "quī, quae, quod" ("who, which, that") — essential for reading philosophical axioms.',
    explanation: [
      'The relative pronoun quī (masc.), quae (fem.), quod (neut.) introduces relative clauses ("who", "which", "that").',
      'In philosophical and Hermetic Latin, neuter singular "quod" very often stands on its own to mean "that which" or "what".',
      'You will encounter this immediately in the Emerald Tablet: Quod est īnferius est sīcut quod est superius ("That which is below is like that which is above").'
    ],
    examples: [
      { latin: 'Quod erat dēmōnstrandum (Q.E.D.)', english: 'Which was to be demonstrated', note: 'Euclid’s famous closing formula in Latin.' },
      { latin: 'Quod superius, sīcut īnferius', english: 'What is above, like what is below', note: 'Hermetic Principle of Correspondence.' }
    ],
    quiz: [
      {
        prompt: 'In mathematical proofs, what does "Quod erat dēmōnstrandum" (Q.E.D.) mean?',
        options: ['What must be hidden', 'Which was to be demonstrated', 'That which shines above', 'Where truth begins'],
        correctIndex: 1,
        explanation: 'Quod ("which") erat ("was") dēmōnstrandum ("to be demonstrated").'
      },
      {
        prompt: 'In "Quod est īnferius", what does "quod" mean?',
        options: ['Who (plural)', 'That which / what', 'Because of', 'Always'],
        correctIndex: 1,
        explanation: 'Neuter singular quod frequently acts as an indefinite relative: "that which".'
      }
    ]
  },

  // MODULE V
  {
    id: 'lat-5-1',
    moduleId: 'mod-5',
    number: 13,
    title: 'Third Declension Power Nouns',
    latinSubtitle: 'Tertia Declinatio',
    summary: 'Learn the largest noun family in Latin: lūx (light), rēx (king), mēns (mind), vēritās (truth), lapis (stone).',
    explanation: [
      'Third declension nouns are recognized by the Genitive singular ending -is (e.g., lūx, lūcis; rēx, rēgis; lapis, lapidis; vēritās, vēritātis; sōl, sōlis).',
      'Their nominative singular shapes vary widely, so ALWAYS learn the genitive singular to find the true stem! Drop -is from the genitive (lūc-, lapid-, vēritāt-) before adding endings.'
    ],
    table: {
      headers: ['Case', 'Masc./Fem. Sg. (lapis)', 'Masc./Fem. Pl. (lapidēs)', 'Neuter Sg. (opus)', 'Neuter Pl. (opera)'],
      rows: [
        ['Nominative', 'lapis', 'lapidēs', 'opus', 'opera'],
        ['Genitive', 'lapidis', 'lapidum', 'operis', 'operum'],
        ['Dative', 'lapidī', 'lapidibus', 'operī', 'operibus'],
        ['Accusative', 'lapidem', 'lapidēs', 'opus', 'opera'],
        ['Ablative', 'lapide', 'lapidibus', 'opere', 'operibus']
      ]
    },
    examples: [
      { latin: 'Lapis Philosophorum', english: 'The Philosophers’ Stone', note: 'lapis = nom. sg.; philosophorum = gen. pl.' },
      { latin: 'Inveniēs occultum lapidem.', english: 'You shall find the hidden stone.', note: 'lapidem = acc. sg. (VITRIOL inscription).' }
    ],
    quiz: [
      {
        prompt: 'What is the true stem of "lūx, lūcis" (light)?',
        options: ['lūx-', 'lūc-', 'lūci-', 'lu-'],
        correctIndex: 1,
        explanation: 'Drop -is from the genitive singular (lūcis) to get the stem lūc- (giving lūcem, lūce, lūcēs).'
      },
      {
        prompt: 'In "occultum lapidem", what case is "lapidem"?',
        options: ['Nominative singular', 'Genitive singular', 'Accusative singular', 'Ablative plural'],
        correctIndex: 2,
        explanation: '-em is the 3rd-declension masculine/feminine Accusative singular ending.'
      }
    ]
  },
  {
    id: 'lat-5-2',
    moduleId: 'mod-5',
    number: 14,
    title: 'Imperatives: Commands & Injunctions',
    latinSubtitle: 'Modus Imperativus',
    summary: 'Form direct commands like Nōsce (Know!), Solve (Dissolve!), Coāgulā (Bind!), and Audē (Dare!).',
    explanation: [
      'Latin imperatives are wonderfully simple to form: take the present infinitive and drop the final -re!',
      'Examples: vīsitāre → vīsitā! ("visit!"); coāgulāre → coāgulā! ("coagulate!"); tacēre → tacē! ("be silent!"); solvere → solve! ("dissolve!"); nōscere → nōsce! ("know!").',
      'To command more than one person (plural imperative), add -te to the stem (e.g., audēte! "dare, all of you!").'
    ],
    table: {
      headers: ['Infinitive', 'Singular Command', 'Plural Command', 'Meaning'],
      rows: [
        ['vīsitāre', 'vīsitā!', 'vīsitāte!', 'visit!'],
        ['audēre', 'audē!', 'audēte!', 'dare!'],
        ['solvere', 'solve!', 'solvite!', 'dissolve! / loosen!'],
        ['nōscere', 'nōsce!', 'nōscite!', 'know!'],
        ['venīre', 'venī!', 'venīte!', 'come!']
      ]
    },
    examples: [
      { latin: 'Sapere audē!', english: 'Dare to know! (Dare to be wise!)', note: 'Horace’s motto of Enlightenment; audē = imperative.' },
      { latin: 'Solve et coāgulā!', english: 'Dissolve and coagulate!', note: 'Two imperatives joined by et.' }
    ],
    quiz: [
      {
        prompt: 'How do you form the singular imperative from "tacēre" (to be silent)?',
        options: ['tacet', 'tacē', 'tacēns', 'tacō'],
        correctIndex: 1,
        explanation: 'Drop -re from the infinitive tacēre to get the singular imperative: tacē! ("be silent!").'
      },
      {
        prompt: 'Translate Horace’s motto "Sapere audē!":',
        options: ['Silence is wisdom', 'Dare to be wise / Dare to know', 'Seek wisdom always', 'Wisdom conquers fear'],
        correctIndex: 1,
        explanation: 'sapere (infinitive, "to be wise/know") + audē (imperative, "dare!").'
      }
    ]
  },
  {
    id: 'lat-5-3',
    moduleId: 'mod-5',
    number: 15,
    title: 'Perfect Tense: What Has Been Done',
    latinSubtitle: 'Tempus Perfectum',
    summary: 'Recognize completed past actions like vēnī, vīdī, vīcī and aedificāvit ("has built").',
    explanation: [
      'The Latin Perfect tense translates both English simple past ("built", "saw") and present perfect ("has built", "has seen").',
      'It uses a dedicated set of personal endings attached to the perfect stem: -ī (I), -istī (you), -it (he/she/it), -imus (we), -istis (you pl.), -ērunt (they).',
      'Notice the -v- marker in many 1st-conjugation perfects: aedificāvit ("she built / has built"), creāvit ("he created").'
    ],
    table: {
      headers: ['Person', 'Perfect Ending', 'Example (vīdī = I saw)'],
      rows: [
        ['1st sg.', '-ī', 'vīdī (I saw)'],
        ['2nd sg.', '-istī', 'vīdistī (you saw)'],
        ['3rd sg.', '-it', 'vīdit (he/she saw)'],
        ['1st pl.', '-imus', 'vīdimus (we saw)'],
        ['2nd pl.', '-istis', 'vīdistis (you pl. saw)'],
        ['3rd pl.', '-ērunt', 'vīdērunt (they saw)']
      ]
    },
    examples: [
      { latin: 'Vēnī, vīdī, vīcī.', english: 'I came, I saw, I conquered.', note: 'Three 1st-singular perfect verbs (-ī).' },
      { latin: 'Sapientia aedificāvit sibi domum.', english: 'Wisdom has built herself a house.', note: 'aedificāvit = 3rd sg. perfect.' }
    ],
    quiz: [
      {
        prompt: 'What tense and person is "aedificāvit"?',
        options: ['Present 1st singular', 'Perfect 3rd singular ("built / has built")', 'Future 2nd singular', 'Imperative plural'],
        correctIndex: 1,
        explanation: 'The ending -it on the perfect stem aedificāv- marks 3rd-person singular perfect active.'
      },
      {
        prompt: 'Why do all three words in "Vēnī, vīdī, vīcī" end in -ī?',
        options: ['They are genitive nouns', 'They are 1st-person singular perfect verbs ("I ...")', 'They are plural adjectives', 'They are imperatives'],
        correctIndex: 1,
        explanation: '-ī is the 1st-person singular perfect active ending.'
      }
    ]
  },

  // MODULE VI
  {
    id: 'lat-6-1',
    moduleId: 'mod-6',
    number: 16,
    title: 'Reading Alchemical & Philosophical Mottoes',
    latinSubtitle: 'Symbola et Sententiae',
    summary: 'Decode classic Latin epigraphs found in Renaissance emblems and hidden throughout the Gungnir Library.',
    explanation: [
      'Renaissance scholars, astronomers, and Hermetic philosophers distilled entire treatises into compact 3-to-7-word Latin epigraphs.',
      'By combining the case endings, imperatives, and prepositions you learned in Modules I–V, you can now read inscriptions directly without a translator.',
      'Tip: Walk through the 3D Grand Library and look closely at pillar plinths, bookcase pilasters, and sanctuary walls to discover 7 concealed Latin inscriptions!'
    ],
    examples: [
      { latin: 'Per aspera ad astra', english: 'Through hardships to the stars', note: 'per + acc., ad + acc.' },
      { latin: 'Vīsitā interiōra terrae', english: 'Visit the interior of the earth', note: 'Opening of the V.I.T.R.I.O.L. acrostic.' },
      { latin: 'Ordo ab chaō', english: 'Order out of chaos', note: 'ab + ablative (chaō).' }
    ],
    quiz: [
      {
        prompt: 'Translate "Ordo ab chaō":',
        options: ['Chaos over order', 'Order out of chaos', 'Order and chaos', 'Toward the chaos'],
        correctIndex: 1,
        explanation: 'Ordo (nom. "order") + ab ("from / out of") + chaō (abl. "chaos").'
      },
      {
        prompt: 'In "Vīsitā interiōra terrae", what case is "terrae"?',
        options: ['Genitive singular ("of the earth")', 'Accusative singular', 'Ablative plural', 'Imperative'],
        correctIndex: 0,
        explanation: 'terrae is 1st-declension Genitive singular ("of the earth").'
      }
    ]
  },
  {
    id: 'lat-6-2',
    moduleId: 'mod-6',
    number: 17,
    title: 'Tabula Smaragdina — Verses I to IV',
    latinSubtitle: 'Lectio Tabulae Smaragdinae I',
    summary: 'Read the opening four Latin verses of the Emerald Tablet of Hermes-Thoth with grammar commentary.',
    explanation: [
      'The Latin Vulgate of the Tabula Smaragdina (printed in Nuremberg in 1541) became the foundational Hermetic text of Europe. Sir Isaac Newton studied and translated it directly from this Latin.',
      'Notice the comparative adjectives superius ("higher/above") and īnferius ("lower/below"), and the family metaphors Pater ("father") and Māter ("mother") — both 3rd-declension nouns.'
    ],
    examples: [
      {
        latin: 'Vērum, sine mendāciō, certum et vērissimum.',
        english: 'It is true, without lying, certain and most true.',
        note: 'vērissimum = superlative ("most true").'
      },
      {
        latin: 'Quod est īnferius est sīcut quod est superius.',
        english: 'That which is below is like that which is above.',
        note: 'sīcut = "just as / like".'
      },
      {
        latin: 'Pater eius est Sōl, māter eius Lūna.',
        english: 'The Sun is its father, the Moon its mother.',
        note: 'eius = genitive of is/ea/id ("of it / its").'
      }
    ],
    quiz: [
      {
        prompt: 'In "Pater eius est Sōl, māter eius Lūna", what does "eius" mean?',
        options: ['Always', 'Its / of it', 'Above', 'With'],
        correctIndex: 1,
        explanation: 'eius is the genitive singular pronoun meaning "of him / of her / of it (its)".'
      },
      {
        prompt: 'What degree of adjective is "vērissimum" (from vērus, "true")?',
        options: ['Positive ("true")', 'Comparative ("truer")', 'Superlative ("most true")', 'Adverb'],
        correctIndex: 2,
        explanation: 'The suffix -issim- forms the superlative in Latin: vērissimum = "most true".'
      }
    ]
  },
  {
    id: 'lat-6-3',
    moduleId: 'mod-6',
    number: 18,
    title: 'Tabula Smaragdina — Ascent & Mastery',
    latinSubtitle: 'Lectio Tabulae Smaragdinae II',
    summary: 'Translate the climactic verses of the Emerald Tablet: Ascendit ā terrā in caelum.',
    explanation: [
      'In the closing verses of the Emerald Tablet, active present verbs describe the continuous circulation between earth and heaven: ascendit ("it ascends"), descendit ("it descends"), recipit ("it receives"), and fugit ("it flees").',
      'Inspect the physical 3D Emerald Tablet Replica on the Hermetic & Alchemical bookshelf in the Grand Library to examine every verse side by side with Newton’s translation!'
    ],
    examples: [
      {
        latin: 'Ascendit ā terrā in caelum, iterumque descendit in terram.',
        english: 'It ascends from the earth to the heaven, and again it descends to the earth.',
        note: 'ā + abl. (from earth); in + acc. (into heaven/earth).'
      },
      {
        latin: 'Sīc mundus creātus est.',
        english: 'Thus the world was created.',
        note: 'creātus est = 3rd sg. perfect passive ("was created").'
      }
    ],
    quiz: [
      {
        prompt: 'Translate "Ascendit ā terrā in caelum":',
        options: [
          'It descends from heaven to earth',
          'It ascends from the earth into heaven',
          'Heaven and earth are one',
          'The earth is beneath heaven'
        ],
        correctIndex: 1,
        explanation: 'ascendit ("ascends") + ā terrā ("from the earth") + in caelum ("into heaven").'
      },
      {
        prompt: 'What does "Sīc mundus creātus est" mean?',
        options: ['The world is eternal', 'Thus the world was created', 'Light fills the world', 'Know the whole world'],
        correctIndex: 1,
        explanation: 'sīc ("thus/so") + mundus ("world") + creātus est ("was created").'
      }
    ]
  }
];

export const LATIN_VOCABULARY: LatinVocabItem[] = [
  { id: 'v1', latin: 'lūx', genitiveOrPrincipal: 'lūcis', partOfSpeech: 'noun', genderOrConj: 'f. (3rd)', pronunciation: 'looks', meaning: 'light', derivatives: ['lucid', 'illuminate', 'translucent'], moduleId: 'mod-1' },
  { id: 'v2', latin: 'vēritās', genitiveOrPrincipal: 'vēritātis', partOfSpeech: 'noun', genderOrConj: 'f. (3rd)', pronunciation: 'way-ree-tahs', meaning: 'truth', derivatives: ['verity', 'verify', 'veritable'], moduleId: 'mod-1' },
  { id: 'v3', latin: 'sapientia', genitiveOrPrincipal: 'sapientiae', partOfSpeech: 'noun', genderOrConj: 'f. (1st)', pronunciation: 'sah-pee-en-tee-ah', meaning: 'wisdom', derivatives: ['sapient', 'Homo sapiens'], moduleId: 'mod-1' },
  { id: 'v4', latin: 'stella', genitiveOrPrincipal: 'stellae', partOfSpeech: 'noun', genderOrConj: 'f. (1st)', pronunciation: 'stel-lah', meaning: 'star', derivatives: ['stellar', 'constellation'], moduleId: 'mod-2' },
  { id: 'v5', latin: 'terra', genitiveOrPrincipal: 'terrae', partOfSpeech: 'noun', genderOrConj: 'f. (1st)', pronunciation: 'tehr-rah', meaning: 'earth, land', derivatives: ['terrain', 'terrestrial', 'subterranean'], moduleId: 'mod-2' },
  { id: 'v6', latin: 'tenebrae', genitiveOrPrincipal: 'tenebrārum', partOfSpeech: 'noun', genderOrConj: 'f. pl. (1st)', pronunciation: 'teh-neh-brye', meaning: 'darkness, shadows', derivatives: ['tenebrous'], moduleId: 'mod-2' },
  { id: 'v7', latin: 'vīta', genitiveOrPrincipal: 'vītae', partOfSpeech: 'noun', genderOrConj: 'f. (1st)', pronunciation: 'wee-tah', meaning: 'life', derivatives: ['vital', 'vitality', 'vitamin'], moduleId: 'mod-2' },
  { id: 'v8', latin: 'mundus', genitiveOrPrincipal: 'mundī', partOfSpeech: 'noun', genderOrConj: 'm. (2nd)', pronunciation: 'moon-doos', meaning: 'world, universe, cosmos', derivatives: ['mundane'], moduleId: 'mod-2' },
  { id: 'v9', latin: 'liber', genitiveOrPrincipal: 'librī', partOfSpeech: 'noun', genderOrConj: 'm. (2nd)', pronunciation: 'lih-behr', meaning: 'book', derivatives: ['library', 'libretto'], moduleId: 'mod-2' },
  { id: 'v10', latin: 'verbum', genitiveOrPrincipal: 'verbī', partOfSpeech: 'noun', genderOrConj: 'n. (2nd)', pronunciation: 'wehr-boom', meaning: 'word', derivatives: ['verbal', 'verbatim', 'verb'], moduleId: 'mod-2' },
  { id: 'v11', latin: 'caelum', genitiveOrPrincipal: 'caelī', partOfSpeech: 'noun', genderOrConj: 'n. (2nd)', pronunciation: 'kye-loom', meaning: 'sky, heaven', derivatives: ['celestial', 'ceiling'], moduleId: 'mod-2' },
  { id: 'v12', latin: 'astrum', genitiveOrPrincipal: 'astrī', partOfSpeech: 'noun', genderOrConj: 'n. (2nd)', pronunciation: 'ahs-troom', meaning: 'star, constellation', derivatives: ['astronomy', 'astral', 'disaster'], moduleId: 'mod-2' },
  { id: 'v13', latin: 'templum', genitiveOrPrincipal: 'templī', partOfSpeech: 'noun', genderOrConj: 'n. (2nd)', pronunciation: 'tem-ploom', meaning: 'temple, sacred space', derivatives: ['temple', 'contemplate'], moduleId: 'mod-2' },
  { id: 'v14', latin: 'aurum', genitiveOrPrincipal: 'aurī', partOfSpeech: 'noun', genderOrConj: 'n. (2nd)', pronunciation: 'ow-room', meaning: 'gold', derivatives: ['aureate', 'Au (symbol)'], moduleId: 'mod-1' },
  { id: 'v15', latin: 'mendācium', genitiveOrPrincipal: 'mendāciī', partOfSpeech: 'noun', genderOrConj: 'n. (2nd)', pronunciation: 'men-dah-kee-oom', meaning: 'falsehood, lie', derivatives: ['mendacious'], moduleId: 'mod-6' },
  { id: 'v16', latin: 'sum', genitiveOrPrincipal: 'esse, fuī', partOfSpeech: 'verb', genderOrConj: 'irreg.', pronunciation: 'soom / es-seh', meaning: 'to be, exist', derivatives: ['essence', 'essential', 'future'], moduleId: 'mod-3' },
  { id: 'v17', latin: 'amō', genitiveOrPrincipal: 'amāre, amāvī', partOfSpeech: 'verb', genderOrConj: '1st conj.', pronunciation: 'ah-moh', meaning: 'to love', derivatives: ['amorous', 'amateur', 'amiable'], moduleId: 'mod-3' },
  { id: 'v18', latin: 'līberō', genitiveOrPrincipal: 'līberāre', partOfSpeech: 'verb', genderOrConj: '1st conj.', pronunciation: 'lee-beh-roh', meaning: 'to set free, liberate', derivatives: ['liberate', 'liberty'], moduleId: 'mod-3' },
  { id: 'v19', latin: 'videō', genitiveOrPrincipal: 'vidēre, vīdī', partOfSpeech: 'verb', genderOrConj: '2nd conj.', pronunciation: 'wih-deh-oh', meaning: 'to see, perceive', derivatives: ['video', 'vision', 'evident'], moduleId: 'mod-3' },
  { id: 'v20', latin: 'lūceō', genitiveOrPrincipal: 'lūcēre', partOfSpeech: 'verb', genderOrConj: '2nd conj.', pronunciation: 'loo-keh-oh', meaning: 'to shine, glow', derivatives: ['lucent', 'translucent'], moduleId: 'mod-3' },
  { id: 'v21', latin: 'nōscō', genitiveOrPrincipal: 'nōscere, nōvī', partOfSpeech: 'verb', genderOrConj: '3rd conj.', pronunciation: 'nohs-koh', meaning: 'to know, become acquainted with', derivatives: ['cognition', 'recognize', 'notion'], moduleId: 'mod-5' },
  { id: 'v22', latin: 'solvō', genitiveOrPrincipal: 'solvere, solvī', partOfSpeech: 'verb', genderOrConj: '3rd conj.', pronunciation: 'sohl-woh', meaning: 'to loosen, dissolve, solve', derivatives: ['solve', 'dissolve', 'solvent'], moduleId: 'mod-5' },
  { id: 'v23', latin: 'coāgulō', genitiveOrPrincipal: 'coāgulāre', partOfSpeech: 'verb', genderOrConj: '1st conj.', pronunciation: 'koh-ah-goo-loh', meaning: 'to bind together, coagulate', derivatives: ['coagulate'], moduleId: 'mod-5' },
  { id: 'v24', latin: 'audēre', genitiveOrPrincipal: 'audeō, ausus sum', partOfSpeech: 'verb', genderOrConj: '2nd semi-dep.', pronunciation: 'ow-deh-reh', meaning: 'to dare', derivatives: ['audacious', 'audacity'], moduleId: 'mod-5' },
  { id: 'v25', latin: 'ascendō', genitiveOrPrincipal: 'ascendere', partOfSpeech: 'verb', genderOrConj: '3rd conj.', pronunciation: 'ahs-ken-doh', meaning: 'to climb, ascend', derivatives: ['ascend', 'ascent'], moduleId: 'mod-6' },
  { id: 'v26', latin: 'descendō', genitiveOrPrincipal: 'descendere', partOfSpeech: 'verb', genderOrConj: '3rd conj.', pronunciation: 'deh-sken-doh', meaning: 'to descend, go down', derivatives: ['descend', 'descent'], moduleId: 'mod-6' },
  { id: 'v27', latin: 'lapis', genitiveOrPrincipal: 'lapidis', partOfSpeech: 'noun', genderOrConj: 'm. (3rd)', pronunciation: 'lah-pis', meaning: 'stone', derivatives: ['lapidary', 'dilapidated'], moduleId: 'mod-5' },
  { id: 'v28', latin: 'sōl', genitiveOrPrincipal: 'sōlis', partOfSpeech: 'noun', genderOrConj: 'm. (3rd)', pronunciation: 'sohl', meaning: 'sun', derivatives: ['solar', 'solstice'], moduleId: 'mod-5' },
  { id: 'v29', latin: 'lūna', genitiveOrPrincipal: 'lūnae', partOfSpeech: 'noun', genderOrConj: 'f. (1st)', pronunciation: 'loo-nah', meaning: 'moon', derivatives: ['lunar', 'lunation'], moduleId: 'mod-2' },
  { id: 'v30', latin: 'ars', genitiveOrPrincipal: 'artis', partOfSpeech: 'noun', genderOrConj: 'f. (3rd)', pronunciation: 'ahrs', meaning: 'art, skill, craft', derivatives: ['art', 'artifact', 'artisan'], moduleId: 'mod-5' },
  { id: 'v31', latin: 'mēns', genitiveOrPrincipal: 'mentis', partOfSpeech: 'noun', genderOrConj: 'f. (3rd)', pronunciation: 'mehns', meaning: 'mind, intellect', derivatives: ['mental', 'mentor', 'dementia'], moduleId: 'mod-5' },
  { id: 'v32', latin: 'opus', genitiveOrPrincipal: 'operis', partOfSpeech: 'noun', genderOrConj: 'n. (3rd)', pronunciation: 'oh-poos', meaning: 'work, creation, task', derivatives: ['opus', 'operate', 'cooperate'], moduleId: 'mod-5' },
  { id: 'v33', latin: 'pater', genitiveOrPrincipal: 'patris', partOfSpeech: 'noun', genderOrConj: 'm. (3rd)', pronunciation: 'pah-tehr', meaning: 'father', derivatives: ['paternal', 'patriarch'], moduleId: 'mod-6' },
  { id: 'v34', latin: 'māter', genitiveOrPrincipal: 'mātris', partOfSpeech: 'noun', genderOrConj: 'f. (3rd)', pronunciation: 'mah-tehr', meaning: 'mother', derivatives: ['maternal', 'matrix', 'matter'], moduleId: 'mod-6' },
  { id: 'v35', latin: 'occultus', genitiveOrPrincipal: '-a, -um', partOfSpeech: 'adjective', genderOrConj: '1st/2nd adj.', pronunciation: 'ohk-kool-toos', meaning: 'hidden, concealed, secret', derivatives: ['occult'], moduleId: 'mod-4' },
  { id: 'v36', latin: 'vērus', genitiveOrPrincipal: '-a, -um', partOfSpeech: 'adjective', genderOrConj: '1st/2nd adj.', pronunciation: 'way-roos', meaning: 'true, real, genuine', derivatives: ['veracity', 'verify'], moduleId: 'mod-4' },
  { id: 'v37', latin: 'magnus', genitiveOrPrincipal: '-a, -um', partOfSpeech: 'adjective', genderOrConj: '1st/2nd adj.', pronunciation: 'mahg-noos', meaning: 'great, large', derivatives: ['magnify', 'magnitude', 'magnum'], moduleId: 'mod-4' },
  { id: 'v38', latin: 'antīquus', genitiveOrPrincipal: '-a, -um', partOfSpeech: 'adjective', genderOrConj: '1st/2nd adj.', pronunciation: 'ahn-tee-kwoos', meaning: 'ancient, of old', derivatives: ['antique', 'antiquity'], moduleId: 'mod-4' },
  { id: 'v39', latin: 'superius', genitiveOrPrincipal: 'superior, -ius', partOfSpeech: 'adjective', genderOrConj: 'comparative', pronunciation: 'soo-peh-ree-oos', meaning: 'above, higher, upper', derivatives: ['superior'], moduleId: 'mod-6' },
  { id: 'v40', latin: 'īnferius', genitiveOrPrincipal: 'īnferior, -ius', partOfSpeech: 'adjective', genderOrConj: 'comparative', pronunciation: 'een-feh-ree-oos', meaning: 'below, lower', derivatives: ['inferior'], moduleId: 'mod-6' },
  { id: 'v41', latin: 'per', genitiveOrPrincipal: '+ Accusative', partOfSpeech: 'preposition', genderOrConj: 'prep.', pronunciation: 'pehr', meaning: 'through, by means of', derivatives: ['permeate', 'perceive'], moduleId: 'mod-4' },
  { id: 'v42', latin: 'sine', genitiveOrPrincipal: '+ Ablative', partOfSpeech: 'preposition', genderOrConj: 'prep.', pronunciation: 'sih-neh', meaning: 'without', derivatives: ['sinecure', 'sine qua non'], moduleId: 'mod-4' }
];
