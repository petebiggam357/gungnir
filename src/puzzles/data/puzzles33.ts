import { PuzzleDefinition } from '../../types/gungnir';

export const PUZZLES_33: PuzzleDefinition[] = [
  // =========================================================================
  // TRIAL I — EARTH & STONE (Puzzles 1–11: Ancient Alphabets & Mythic Origins)
  // =========================================================================
  {
    id: 1,
    trial: 'earth',
    title: "Hávamál's Nine Nights",
    subtitle: 'Chamber I • Elder Futhark',
    tradition: 'Norse Eddic Tradition',
    era: 'c. 2nd–8th Century CE',
    mechanic: 'cipher_wheel',
    prompt: 'Rotate the brass wheel until the four-letter cipher reveals what Odin seized from the abyss beneath Yggdrasil.',
    codexTitle: 'The Elder Futhark & Odin’s Ordeal',
    codexLore:
      'In the Poetic Edda (Hávamál, stanzas 138–139), Odin hangs nine nights upon the wind-rocked tree, pierced by his own spear Gungnir, before seizing the runes from the abyss below.',
    hint: 'Set the outer ring shift to +3 (e.g. D → A, R → O, U → R).',
    config: {
      cipherType: 'caesar',
      encodedText: 'UXQH',
      targetPlaintext: 'RUNE',
      expectedShift: 3
    }
  },
  {
    id: 2,
    trial: 'earth',
    title: 'The Atbash Veil',
    subtitle: 'Chamber II • Mirror Cipher',
    tradition: 'Hebrew & Kabbalistic',
    era: 'c. 6th Century BCE',
    mechanic: 'cipher_wheel',
    prompt: 'Activate the Atbash mirror reflection (A↔Z, B↔Y) to unveil the hidden Hermetic watchword.',
    codexTitle: 'Atbash Substitution in Antiquity',
    codexLore:
      'Atbash is a monoalphabetic mirror cipher documented in ancient Hebrew texts (e.g., Jeremiah 25:26, where Sheshach encodes Babel) and later adopted by Renaissance mystics.',
    hint: 'Engage the Atbash mirror alignment on the wheel so Z becomes A and L becomes O.',
    config: {
      cipherType: 'atbash',
      encodedText: 'OLTLH',
      targetPlaintext: 'LOGOS',
      expectedShift: 0
    }
  },
  {
    id: 3,
    trial: 'earth',
    title: 'The Lo Shu Tortoise',
    subtitle: 'Chamber III • 3×3 Magic Square',
    tradition: 'Ancient Chinese / Daoist',
    era: 'c. 650 BCE',
    mechanic: 'magic_square',
    prompt: 'Complete the Lo Shu shell so every row, column, and diagonal sums to 15 using digits 1–9.',
    codexTitle: 'The River Luo Diagram',
    codexLore:
      'Legend tells that Emperor Yu beheld a sacred tortoise emerging from the Luo River bearing a 3×3 dot pattern on its shell—the foundation of Feng Shui and Daoist cosmological number theory.',
    hint: '5 sits at the center; 2, 4, 6, 8 occupy the four corners.',
    config: {
      gridSize: 3,
      targetSum: 15,
      presetCells: [4, 9, null, 3, 5, null, 8, null, 6]
    }
  },
  {
    id: 4,
    trial: 'earth',
    title: 'Ogham Grove',
    subtitle: 'Chamber IV • Tree Alphabet',
    tradition: 'Celtic / Insular',
    era: 'c. 4th–6th Century CE',
    mechanic: 'chronos_lock',
    prompt: 'Align the three sacred Ogham tree-notches corresponding to Birch, Rowan, and Oak.',
    codexTitle: 'Beth-Luis-Nion: The Forest Script',
    codexLore:
      'Ogham notches were carved along the edges of standing stones in Ireland and Britain. Medieval Irish tracts associate each letter with a native tree—Beith (Birch), Luis (Rowan), and Duir (Oak).',
    hint: 'Select Beith (Birch), Luis (Rowan), and Duir (Oak) in order.',
    config: {
      tumblers: [
        { id: 't1', label: 'First Aicme (Birch)', choices: ['Beith (B)', 'Fearn (F)', 'Saille (S)'], targetIndex: 0 },
        { id: 't2', label: 'Second Letter (Rowan)', choices: ['Nion (N)', 'Luis (L)', 'Uath (H)'], targetIndex: 1 },
        { id: 't3', label: 'Seventh Letter (Oak)', choices: ['Coll (C)', 'Muin (M)', 'Duir (D)'], targetIndex: 2 }
      ]
    }
  },
  {
    id: 5,
    trial: 'earth',
    title: 'Weighing of the Heart',
    subtitle: 'Chamber V • Hall of Ma’at',
    tradition: 'Ancient Egyptian',
    era: 'c. 1550 BCE',
    mechanic: 'chronos_lock',
    prompt: 'Balance the Scales of Ma’at by selecting the Feather of Truth, the ibis-headed scribe, and the devourer.',
    codexTitle: 'The Book of Going Forth by Day',
    codexLore:
      'In Spell 125 of the Egyptian Book of the Dead, the deceased’s heart (Ib) is weighed against the ostrich feather of Ma’at (cosmic truth and order) while Thoth records the verdict.',
    hint: 'Feather of Ma’at • Thoth (Scribe) • Ammit (Devourer).',
    config: {
      tumblers: [
        { id: 't1', label: 'Counterweight', choices: ['Ankh', 'Feather of Ma’at', 'Scarab'], targetIndex: 1 },
        { id: 't2', label: 'Divine Scribe', choices: ['Thoth', 'Sobek', 'Khnum'], targetIndex: 0 },
        { id: 't3', label: 'Guardian Below', choices: ['Bastet', 'Ammit', 'Hathor'], targetIndex: 1 }
      ]
    }
  },
  {
    id: 6,
    trial: 'earth',
    title: 'The Pythagorean Tetractys',
    subtitle: 'Chamber VI • Musica Universalis',
    tradition: 'Pythagorean School (Croton)',
    era: 'c. 530 BCE',
    mechanic: 'harmonic_strings',
    prompt: 'Tune the 4 monochord strings to the sacred Tetractys ratios: Octave (2.0), Fifth (1.5), Fourth (1.33), and Unison (1.0).',
    codexTitle: 'The Harmonies of Croton',
    codexLore:
      'Pythagoreans swore their highest oath by the Tetractys (1+2+3+4 = 10) and discovered that musical consonance arises from simple whole-number string ratios.',
    hint: 'Set the four sliders to 2.00, 1.50, 1.33, and 1.00.',
    config: {
      stringLabels: ['Diapason (Octave)', 'Diapente (Fifth)', 'Diatessaron (Fourth)', 'Fundamental (Unison)'],
      targetRatios: [2.0, 1.5, 1.33, 1.0]
    }
  },
  {
    id: 7,
    trial: 'earth',
    title: "Delphi's Maxim",
    subtitle: 'Chamber VII • Greek Isopsephy',
    tradition: 'Delphic / Hellenic Mysteries',
    era: 'c. 6th Century BCE',
    mechanic: 'cipher_wheel',
    prompt: 'Rotate the Delphic wheel until the inscribed cipher reveals the imperative carved upon Apollo’s temple.',
    codexTitle: 'Gnōthi Seauton — Know Thyself',
    codexLore:
      'Pausanias records that the maxim "Know Thyself" was carved in the pronaos (forecourt) of the Temple of Apollo at Delphi, greeting every seeker before consulting the Pythia.',
    hint: 'Rotate the wheel to shift +5 (P → K, S → N, T → O, B → W).',
    config: {
      cipherType: 'caesar',
      encodedText: 'PSTB',
      targetPlaintext: 'KNOW',
      expectedShift: 5
    }
  },
  {
    id: 8,
    trial: 'earth',
    title: 'The Sumerian Star-Tablet',
    subtitle: 'Chamber VIII • Seven Gates',
    tradition: 'Mesopotamian / Sumerian',
    era: 'c. 2100 BCE',
    mechanic: 'star_astrolabe',
    prompt: 'Align the Mesopotamian astrolabe to Venus (Inanna), the Crescent Moon (Nanna), and the Sun (Utu).',
    codexTitle: 'Descent of Inanna',
    codexLore:
      'The oldest surviving descent myth describes Inanna passing through seven underworld gates, surrendering one vestment at each threshold before rebirth.',
    hint: 'Inner: Inanna (Venus) • Middle: Nanna (Moon) • Outer: Utu (Sun).',
    config: {
      rings: [
        { id: 'r1', label: 'Morning Star', options: ['Nergal (Mars)', 'Inanna (Venus)', 'Enki (Mercury)'], targetIndex: 1 },
        { id: 'r2', label: 'Night Luminary', options: ['Nanna (Moon)', 'Anu (Sky)', 'Enlil (Wind)'], targetIndex: 0 },
        { id: 'r3', label: 'Day Judge', options: ['Marduk (Jupiter)', 'Ninurta (Saturn)', 'Utu (Sun)'], targetIndex: 2 }
      ]
    }
  },
  {
    id: 9,
    trial: 'earth',
    title: 'The Emerald Tablet',
    subtitle: 'Chamber IX • Tabula Smaragdina',
    tradition: 'Greco-Egyptian Hermeticism',
    era: 'c. 6th–8th Century CE',
    mechanic: 'sigil_trace',
    prompt: 'Trace the Hermetic Cross of Correspondence: As Above → The One → So Below → Sol → Luna.',
    codexTitle: 'Quod est inferius est sicut quod est superius',
    codexLore:
      'Translated into Latin from Arabic sources (Kitab Sirr al-Khaliqa) and later rendered into English by Sir Isaac Newton, the Emerald Tablet condenses alchemy into cosmic correspondence.',
    hint: 'Connect nodes in sequence: As Above (Top) → The One (Center) → So Below (Bottom) → Sol (Left) → Luna (Right).',
    config: {
      nodes: [
        { id: 'ABOVE', label: 'As Above', x: 50, y: 18 },
        { id: 'LEFT', label: 'Sol', x: 20, y: 50 },
        { id: 'NEXUS', label: 'The One', x: 50, y: 50 },
        { id: 'RIGHT', label: 'Luna', x: 80, y: 50 },
        { id: 'BELOW', label: 'So Below', x: 50, y: 82 }
      ],
      targetPath: ['ABOVE', 'NEXUS', 'BELOW', 'LEFT', 'RIGHT']
    }
  },
  {
    id: 10,
    trial: 'earth',
    title: 'The Palimpsest Folio',
    subtitle: 'Chamber X • Ultraviolet Scan',
    tradition: 'Medieval Scriptorium',
    era: 'c. 1420 CE',
    mechanic: 'codex_reveal',
    prompt: 'Sweep the arcane prism light over the aged parchment to uncover the hidden botanical key word.',
    codexTitle: 'Palimpsests & Hidden Ink',
    codexLore:
      'Scribes often scraped and overwrote expensive vellum, leaving faint iron-gall traces beneath. Modern multispectral imaging—and here, our arcane prism—reveals the erased undertext.',
    hint: 'Move the lens across the center-right verses to read the 5-letter Latin word.',
    config: {
      manuscriptLines: [
        'In principio erat Verbum et lux in tenebris lucet.',
        'Herba lunaria sub rore noctis colligitur.',
        'Radix occulta sub sigillo silentii manet.',
        'Qui quaerit inveniet clavem auream.'
      ],
      hiddenClue: 'AUREA',
      revealAnswer: 'AUREA'
    }
  },
  {
    id: 11,
    trial: 'earth',
    title: 'Seal of the First Gate',
    subtitle: 'Chamber XI • Trial I Finale',
    tradition: 'Syncretic Antiquity',
    era: 'Antiquity',
    mechanic: 'alchemy_crucible',
    prompt: 'Distill the four classical roots of Empedocles in ascending order from heaviest to most subtle.',
    codexTitle: 'The Four Elements of Empedocles',
    codexLore:
      'Empedocles proposed four eternal "roots" (rhizomata)—Earth, Water, Air, and Fire—acted upon by Love (Philia) and Strife (Neikos).',
    hint: 'Click Earth, then Water, then Air, then Fire.',
    config: {
      availableElements: [
        { id: 'fire', symbol: '🜂', name: 'Fire', color: '#e05a47' },
        { id: 'water', symbol: '🜄', name: 'Water', color: '#58b4d1' },
        { id: 'earth', symbol: '🜃', name: 'Earth', color: '#8c6d46' },
        { id: 'air', symbol: '🜁', name: 'Air', color: '#e8c476' }
      ],
      targetSequence: ['earth', 'water', 'air', 'fire']
    }
  },

  // =========================================================================
  // TRIAL II — FIRE & MERCURY (Puzzles 12–22: Alchemy, Kabbalah & Renaissance)
  // =========================================================================
  {
    id: 12,
    trial: 'fire',
    title: 'The Tria Prima',
    subtitle: 'Chamber XII • Paracelsian Crucible',
    tradition: 'Renaissance Alchemy',
    era: 'c. 1530 CE',
    mechanic: 'alchemy_crucible',
    prompt: 'Combine Paracelsus’s Three Primes in the crucible: Salt (Body) → Sulfur (Soul) → Mercury (Spirit).',
    codexTitle: 'Paracelsus & the Three Principles',
    codexLore:
      'Theophrastus von Hohenheim (Paracelsus) expanded the four elements with the Tria Prima: Salt (fixedness/body), Sulfur (combustibility/soul), and Mercury (volatility/spirit).',
    hint: 'Add Salt, then Sulfur, then Mercury.',
    config: {
      availableElements: [
        { id: 'mercury', symbol: '☿', name: 'Mercury', color: '#a8d0e6' },
        { id: 'salt', symbol: '🜔', name: 'Salt', color: '#f3ead3' },
        { id: 'sulfur', symbol: '🜍', name: 'Sulfur', color: '#e8c476' },
        { id: 'antimony', symbol: '♁', name: 'Antimony', color: '#9c7bb5' }
      ],
      targetSequence: ['salt', 'sulfur', 'mercury']
    }
  },
  {
    id: 13,
    trial: 'fire',
    title: "Dürer's Melencolia Square",
    subtitle: 'Chamber XIII • 4×4 Magic Square',
    tradition: 'Northern Renaissance',
    era: '1514 CE',
    mechanic: 'magic_square',
    prompt: 'Complete Albrecht Dürer’s 4×4 Jupiter square so every row, column, and diagonal equals 34 (with 15 & 14 at bottom center).',
    codexTitle: 'Melencolia I (1514)',
    codexLore:
      'In his 1514 engraving Melencolia I, Albrecht Dürer embedded a 4×4 magic square whose bottom-center cells read 15 and 14—the exact year of the artwork’s creation.',
    hint: 'Row 1: 16, 3, 2, 13. Row 2: 5, 10, 11, 8. Row 3: 9, 6, 7, 12. Row 4: 4, 15, 14, 1.',
    config: {
      gridSize: 4,
      targetSum: 34,
      presetCells: [
        16, 3, 2, null,
        5, 10, null, 8,
        9, null, 7, 12,
        null, 15, 14, 1
      ]
    }
  },
  {
    id: 14,
    trial: 'fire',
    title: 'Trithemius Steganographia',
    subtitle: 'Chamber XIV • Hidden Letters',
    tradition: 'Renaissance Cryptography',
    era: '1499 CE',
    mechanic: 'codex_reveal',
    prompt: 'Use the prism lens to read the acrostic hidden along the illuminated margin of Abbot Trithemius’s prayer.',
    codexTitle: 'Johannes Trithemius of Sponheim',
    codexLore:
      'Abbot Trithemius authored Polygraphia and Steganographia, concealing secret messages inside innocuous Latin prayers and angelic tables.',
    hint: 'Sweep the lens over the glowing red rubricated letters to read the 5-letter key.',
    config: {
      manuscriptLines: [
        'Magnificat anima mea Dominum in aeternum.',
        'Aeternitas lucis custodit vias sapientiae.',
        'Gaudium spiritus in silentio crescit.',
        'Iter ad veritatem per umbras ducit.',
        'Scientia sacra cor purum illuminat.'
      ],
      hiddenClue: 'MAGIS',
      revealAnswer: 'MAGIS'
    }
  },
  {
    id: 15,
    trial: 'fire',
    title: 'Paths of the Sephiroth',
    subtitle: 'Chamber XV • Lightning Flash',
    tradition: 'Kabbalah',
    era: '13th–16th Century CE',
    mechanic: 'sigil_trace',
    prompt: 'Trace the descending Lightning Flash from Crown (Kether) → Wisdom (Chokhmah) → Understanding (Binah) → Beauty (Tiphareth) → Kingdom (Malkuth).',
    codexTitle: 'Otz Chiim — The Tree of Life',
    codexLore:
      'Described in the Sepher Yetzirah and Zohar, the ten Sephiroth map emanation from the boundless Ain Soph down to physical manifestation.',
    hint: 'Click Kether → Chokhmah → Binah → Tiphareth → Malkuth.',
    config: {
      nodes: [
        { id: 'KETHER', label: '1. Kether', x: 50, y: 12 },
        { id: 'CHOKHMAH', label: '2. Chokhmah', x: 76, y: 28 },
        { id: 'BINAH', label: '3. Binah', x: 24, y: 28 },
        { id: 'TIPHARETH', label: '6. Tiphareth', x: 50, y: 54 },
        { id: 'MALKUTH', label: '10. Malkuth', x: 50, y: 88 }
      ],
      targetPath: ['KETHER', 'CHOKHMAH', 'BINAH', 'TIPHARETH', 'MALKUTH']
    }
  },
  {
    id: 16,
    trial: 'fire',
    title: 'The Rosicrucian Vault',
    subtitle: 'Chamber XVI • Fama Fraternitatis',
    tradition: 'Rosicrucian',
    era: '1614 CE',
    mechanic: 'chronos_lock',
    prompt: 'Set the three Rosicrucian vault inscriptions: Year of Discovery (1604), Founder Initials (C.R.C.), and Motto.',
    codexTitle: 'Fama Fraternitatis (Kassel, 1614)',
    codexLore:
      'The anonymous 1614 manifesto Fama Fraternitatis described the discovery of Christian Rosenkreuz’s seven-sided illuminated tomb after 120 years of secrecy.',
    hint: '1604 • C.R.C. • Jesus Mihi Omnia.',
    config: {
      tumblers: [
        { id: 't1', label: 'Vault Unsealing', choices: ['1484', '1604', '1717'], targetIndex: 1 },
        { id: 't2', label: 'Founder Monogram', choices: ['C.R.C.', 'H.C.A.', 'I.N.R.I.'], targetIndex: 0 },
        { id: 't3', label: 'Altar Inscription', choices: ['Post Tenebras Lux', 'Jesus Mihi Omnia', 'Solve et Coagula'], targetIndex: 1 }
      ]
    }
  },
  {
    id: 17,
    trial: 'fire',
    title: "Alberti's Brass Disk",
    subtitle: 'Chamber XVII • Cipher Ring',
    tradition: 'Italian Renaissance',
    era: '1467 CE',
    mechanic: 'cipher_wheel',
    prompt: 'Turn Leon Battista Alberti’s copper disk until the hidden Latin word for Light emerges.',
    codexTitle: 'De Componendis Cifris',
    codexLore:
      'In 1467, Renaissance polymath Leon Battista Alberti invented the first polyalphabetic cipher disk using two concentric rotating copper plates.',
    hint: 'Set shift to +7 (S → L, B → U, E → X).',
    config: {
      cipherType: 'caesar',
      encodedText: 'SBE',
      targetPlaintext: 'LUX',
      expectedShift: 7
    }
  },
  {
    id: 18,
    trial: 'fire',
    title: 'The Magnum Opus',
    subtitle: 'Chamber XVIII • Four Color Stages',
    tradition: 'Hermetic Alchemy',
    era: 'Medieval–Renaissance',
    mechanic: 'alchemy_crucible',
    prompt: 'Guide the Great Work through its four classical chromatic stages: Nigredo (Black) → Albedo (White) → Citrinitas (Yellow) → Rubedo (Red).',
    codexTitle: 'The Four Stages of Transmutation',
    codexLore:
      'From Zosimos of Panopolis to Michael Maier, alchemists described inner and laboratory transformation as a sequence of four colors.',
    hint: 'Nigredo → Albedo → Citrinitas → Rubedo.',
    config: {
      availableElements: [
        { id: 'albedo', symbol: '☽', name: 'Albedo', color: '#e2e8f0' },
        { id: 'rubedo', symbol: '☉', name: 'Rubedo', color: '#c83e4d' },
        { id: 'nigredo', symbol: '♄', name: 'Nigredo', color: '#475569' },
        { id: 'citrinitas', symbol: '♃', name: 'Citrinitas', color: '#facc15' }
      ],
      targetSequence: ['nigredo', 'albedo', 'citrinitas', 'rubedo']
    }
  },
  {
    id: 19,
    trial: 'fire',
    title: 'Monas Hieroglyphica',
    subtitle: 'Chamber XIX • John Dee’s Theorem',
    tradition: 'Elizabethan Hermeticism',
    era: '1564 CE',
    mechanic: 'sigil_trace',
    prompt: 'Trace John Dee’s Hieroglyphic Monad from top to bottom: Moon Crescent → Solar Disk → Cross of Elements → Horns of Aries.',
    codexTitle: 'The Hieroglyphic Monad (Antwerp, 1564)',
    codexLore:
      'Mathematician and royal advisor John Dee composed 24 theorems around a single unified glyph combining the Moon, Sun, Cross of the Elements, and Aries.',
    hint: 'Connect: LUNA → SOL → CROSS → ARIES.',
    config: {
      nodes: [
        { id: 'LUNA', label: 'Crescent Moon', x: 50, y: 15 },
        { id: 'SOL', label: 'Solar Disk', x: 50, y: 38 },
        { id: 'CROSS', label: 'Elemental Cross', x: 50, y: 62 },
        { id: 'ARIES', label: 'Fire of Aries', x: 50, y: 85 }
      ],
      targetPath: ['LUNA', 'SOL', 'CROSS', 'ARIES']
    }
  },
  {
    id: 20,
    trial: 'fire',
    title: 'The I Ching Hexagram',
    subtitle: 'Chamber XX • Peace (Tai)',
    tradition: 'Chinese Classical',
    era: 'c. 1000 BCE',
    mechanic: 'chronos_lock',
    prompt: 'Compose Hexagram 11 (Tài / Peace): Heaven (☰) below and Earth (☷) above, uniting Yin and Yang.',
    codexTitle: 'The Book of Changes (Yìjīng)',
    codexLore:
      'In Hexagram 11 (Peace), Heaven’s creative energy rises from below while Earth’s receptive energy descends from above, creating mutual harmony.',
    hint: 'Upper Trigram: Kun (Earth ☷) • Lower Trigram: Qian (Heaven ☰).',
    config: {
      tumblers: [
        { id: 't1', label: 'Upper Trigram', choices: ['Qian (Heaven ☰)', 'Kun (Earth ☷)', 'Kan (Water ☵)'], targetIndex: 1 },
        { id: 't2', label: 'Lower Trigram', choices: ['Kun (Earth ☷)', 'Li (Fire ☲)', 'Qian (Heaven ☰)'], targetIndex: 2 },
        { id: 't3', label: 'Resulting Hexagram', choices: ['Pi (Stagnation)', 'Tai (Peace)', 'Gu (Decay)'], targetIndex: 1 }
      ]
    }
  },
  {
    id: 21,
    trial: 'fire',
    title: 'Copernican Spheres',
    subtitle: 'Chamber XXI • Planetary Metals',
    tradition: 'Renaissance Astronomy & Alchemy',
    era: '1543 CE',
    mechanic: 'star_astrolabe',
    prompt: 'Bind each classical luminary to its traditional alchemical metal: Saturn→Lead, Jupiter→Tin, Sun→Gold.',
    codexTitle: 'Harmonia Macrocosmica',
    codexLore:
      'Before modern chemistry, alchemists linked the seven visible wanderers of the sky to seven terrestrial metals.',
    hint: 'Saturn: Lead • Jupiter: Tin • Sun: Gold.',
    config: {
      rings: [
        { id: 'r1', label: 'Saturn (♄)', options: ['Iron', 'Lead', 'Copper'], targetIndex: 1 },
        { id: 'r2', label: 'Jupiter (♃)', options: ['Tin', 'Quicksilver', 'Silver'], targetIndex: 0 },
        { id: 'r3', label: 'Sol (☉)', options: ['Silver', 'Gold', 'Bronze'], targetIndex: 1 }
      ]
    }
  },
  {
    id: 22,
    trial: 'fire',
    title: 'Seal of the Second Gate',
    subtitle: 'Chamber XXII • Trial II Finale',
    tradition: 'Hermetic-Kabbalistic Synthesis',
    era: '16th Century CE',
    mechanic: 'cipher_wheel',
    prompt: 'Decode the alchemical acrostic concealed in the cipher to unseal the Second Gate.',
    codexTitle: 'Visita Interiora Terrae Rectificando Invenies Occultum Lapidem',
    codexLore:
      'The famous alchemical acrostic V.I.T.R.I.O.L. translates: "Visit the interior of the earth; by rectifying you shall find the hidden stone."',
    hint: 'Set shift to +4 (Z → V, M → I, X → T).',
    config: {
      cipherType: 'caesar',
      encodedText: 'ZMXVMSP',
      targetPlaintext: 'VITRIOL',
      expectedShift: 4
    }
  },

  // =========================================================================
  // TRIAL III — AETHER & STARLIGHT (Puzzles 23–33: Astral, Tarot & Odin's Eye)
  // =========================================================================
  {
    id: 23,
    trial: 'aether',
    title: 'The Antikythera Gear',
    subtitle: 'Chamber XXIII • Saros Cycle',
    tradition: 'Hellenistic Astronomy',
    era: 'c. 100 BCE',
    mechanic: 'star_astrolabe',
    prompt: 'Calibrate the Antikythera bronze mechanism to the Metonic (19-year), Saros (18-year eclipse), and Olympiad (4-year) dials.',
    codexTitle: 'The World’s Oldest Analog Computer',
    codexLore:
      'Recovered from a Roman-era shipwreck off Antikythera in 1901, this 30+ bronze gear train tracked lunar phases, eclipses, and Panhellenic games.',
    hint: '19 Years • 223 Synodic Months • 4 Years.',
    config: {
      rings: [
        { id: 'r1', label: 'Metonic Dial', options: ['12 Years', '19 Years', '28 Years'], targetIndex: 1 },
        { id: 'r2', label: 'Saros Eclipse Dial', options: ['100 Months', '223 Months', '365 Days'], targetIndex: 1 },
        { id: 'r3', label: 'Olympiad Dial', options: ['4 Years', '7 Years', '10 Years'], targetIndex: 0 }
      ]
    }
  },
  {
    id: 24,
    trial: 'aether',
    title: "The Fool's Journey",
    subtitle: 'Chamber XXIV • Major Arcana',
    tradition: 'Western Esoteric Tarot',
    era: '15th–19th Century CE',
    mechanic: 'chronos_lock',
    prompt: 'Order the three pivotal thresholds of the Major Arcana: The Fool (0) → The Hermit (IX) → The World (XXI).',
    codexTitle: 'From Trionfi to Esoteric Key',
    codexLore:
      'Originally Renaissance trick-taking cards (Tarocchi), the 22 Major Arcana were interpreted by Court de Gébelin, Éliphas Lévi, and A.E. Waite as a symbolic initiatory journey.',
    hint: '0 The Fool • IX The Hermit • XXI The World.',
    config: {
      tumblers: [
        { id: 't1', label: 'Arcanum 0', choices: ['The Magician', 'The Fool', 'The Star'], targetIndex: 1 },
        { id: 't2', label: 'Arcanum IX', choices: ['The Hermit', 'Strength', 'Justice'], targetIndex: 0 },
        { id: 't3', label: 'Arcanum XXI', choices: ['Judgement', 'The Sun', 'The World'], targetIndex: 2 }
      ]
    }
  },
  {
    id: 25,
    trial: 'aether',
    title: "Metatron's Cube",
    subtitle: 'Chamber XXV • Platonic Solids',
    tradition: 'Sacred Geometry',
    era: 'Classical Antiquity',
    mechanic: 'sigil_trace',
    prompt: 'Trace the inner Hexagram of Metatron’s Cube linking North → South-East → South-West → North.',
    codexTitle: 'The Five Solids of Timaeus',
    codexLore:
      'In Plato’s Timaeus, the cosmos is built from five regular polyhedra: Tetrahedron (Fire), Hexahedron (Earth), Octahedron (Air), Icosahedron (Water), and Dodecahedron (Aether).',
    hint: 'Connect: TOP → SE → SW → TOP (or Center).',
    config: {
      nodes: [
        { id: 'TOP', label: 'Aether Apex', x: 50, y: 15 },
        { id: 'SE', label: 'Solar Node', x: 80, y: 68 },
        { id: 'SW', label: 'Lunar Node', x: 20, y: 68 },
        { id: 'CENTER', label: 'Bindu', x: 50, y: 50 }
      ],
      targetPath: ['TOP', 'SE', 'SW', 'CENTER']
    }
  },
  {
    id: 26,
    trial: 'aether',
    title: 'The Mithraic Ladder',
    subtitle: 'Chamber XXVI • Seven Planetary Gates',
    tradition: 'Roman Mithraism',
    era: '1st–4th Century CE',
    mechanic: 'harmonic_strings',
    prompt: 'Resonate the 4 upper Mithraic gates to harmonic intervals: 2.00 (Fixed Stars), 1.75 (Saturn), 1.50 (Jupiter), 1.25 (Mars).',
    codexTitle: 'Celsus on the Seven-Gated Ladder',
    codexLore:
      'Origen (Contra Celsum 6.22) preserves a Mithraic diagram of a seven-rung ladder whose metals ascend from Lead (Saturn) up to Gold (Sun) and the eighth sphere.',
    hint: 'Tune the four strings to 2.00, 1.75, 1.50, and 1.25.',
    config: {
      stringLabels: ['Eighth Sphere', 'Lead Gate (Saturn)', 'Tin Gate (Jupiter)', 'Iron Gate (Mars)'],
      targetRatios: [2.0, 1.75, 1.5, 1.25]
    }
  },
  {
    id: 27,
    trial: 'aether',
    title: 'The Sri Yantra Bindu',
    subtitle: 'Chamber XXVII • Nine Triangles',
    tradition: 'Tantric / Śrī Vidyā',
    era: 'c. 7th Century CE',
    mechanic: 'sigil_trace',
    prompt: 'Trace the union of Shiva (upward) and Shakti (downward) into the central Bindu point.',
    codexTitle: 'Geometry of the Sri Chakra',
    codexLore:
      'The Sri Yantra interlocks four upward-pointing Shiva triangles and five downward-pointing Shakti triangles, forming 43 smaller triangles around the central Bindu.',
    hint: 'Connect: SHIVA_APEX → SHAKTI_LEFT → SHAKTI_RIGHT → BINDU.',
    config: {
      nodes: [
        { id: 'SHIVA_APEX', label: 'Shiva Apex', x: 50, y: 15 },
        { id: 'SHAKTI_LEFT', label: 'Shakti Left', x: 22, y: 38 },
        { id: 'SHAKTI_RIGHT', label: 'Shakti Right', x: 78, y: 38 },
        { id: 'BINDU', label: 'Central Bindu', x: 50, y: 55 }
      ],
      targetPath: ['SHIVA_APEX', 'SHAKTI_LEFT', 'SHAKTI_RIGHT', 'BINDU']
    }
  },
  {
    id: 28,
    trial: 'aether',
    title: "Hypatia's Conic Sections",
    subtitle: 'Chamber XXVIII • Alexandrian School',
    tradition: 'Neoplatonic Alexandria',
    era: 'c. 400 CE',
    mechanic: 'chronos_lock',
    prompt: 'Select the three conic sections studied by Hypatia of Alexandria in her commentary on Apollonius.',
    codexTitle: 'Hypatia of Alexandria',
    codexLore:
      'Astronomer, mathematician, and Neoplatonic philosopher Hypatia taught in Alexandria and authored commentaries on Diophantus and Apollonius’s Conics.',
    hint: 'Ellipse • Parabola • Hyperbola.',
    config: {
      tumblers: [
        { id: 't1', label: 'Closed Orbit (e < 1)', choices: ['Ellipse', 'Cycloid', 'Spiral'], targetIndex: 0 },
        { id: 't2', label: 'Critical Curve (e = 1)', choices: ['Helix', 'Parabola', 'Cardioid'], targetIndex: 1 },
        { id: 't3', label: 'Escape Curve (e > 1)', choices: ['Hyperbola', 'Catenary', 'Lemniscate'], targetIndex: 0 }
      ]
    }
  },
  {
    id: 29,
    trial: 'aether',
    title: 'The Pistis Sophia Hymns',
    subtitle: 'Chamber XXIX • Askew Codex',
    tradition: 'Alexandrian Gnosticism',
    era: 'c. 3rd–4th Century CE',
    mechanic: 'codex_reveal',
    prompt: 'Illuminate the Coptic-Greek palimpsest to uncover the Gnostic watchword for divine wisdom.',
    codexTitle: 'Pistis Sophia (Faith-Wisdom)',
    codexLore:
      'Preserved in the 4th-century Askew Codex and translated by G.R.S. Mead in 1896, Pistis Sophia recounts the soul’s ascent through the aeons toward the Treasury of Light.',
    hint: 'Scan the illuminated manuscript to read the 6-letter Greek word.',
    config: {
      manuscriptLines: [
        'Ex profundis tenebrarum clamavit anima.',
        'Lumen ex lumine descendit in aeones.',
        'Per fidem et cognitionem ascendit spiritus.',
        'In thesaurum lucis intrat qui vigilat.'
      ],
      hiddenClue: 'SOPHIA',
      revealAnswer: 'SOPHIA'
    }
  },
  {
    id: 30,
    trial: 'aether',
    title: 'Zodiacal Precession',
    subtitle: 'Chamber XXX • The Great Year',
    tradition: 'Hipparchus / Mithraic Astronomy',
    era: 'c. 130 BCE',
    mechanic: 'star_astrolabe',
    prompt: 'Set the Great Year astrolabe to the classical precessional cycle (~25,920 years) and the vernal equinox progression.',
    codexTitle: 'Precession of the Equinoxes',
    codexLore:
      'Discovered by Hipparchus of Nicaea, Earth’s axial wobble shifts the vernal equinox backward through the zodiac at ~1 degree every 72 years (25,920 years total).',
    hint: '72 Years/Degree • 25,920 Years • Aries → Pisces.',
    config: {
      rings: [
        { id: 'r1', label: '1° Shift Rate', options: ['36 Years', '72 Years', '144 Years'], targetIndex: 1 },
        { id: 'r2', label: 'Full Great Year', options: ['12,000 Yrs', '25,920 Yrs', '36,000 Yrs'], targetIndex: 1 },
        { id: 'r3', label: 'Equinox Direction', options: ['Aries → Pisces', 'Pisces → Aries', 'Leo → Virgo'], targetIndex: 0 }
      ]
    }
  },
  {
    id: 31,
    trial: 'aether',
    title: "Mimir's Well",
    subtitle: 'Chamber XXXI • The Pledged Eye',
    tradition: 'Norse Mythology',
    era: 'Viking Age',
    mechanic: 'codex_reveal',
    prompt: 'Pass the prism over the rippling waters of Mimir’s Well to read the Norse word for Wisdom.',
    codexTitle: 'Mímisbrunnr — Well of Memory',
    codexLore:
      'Beneath one of Yggdrasil’s roots lies Mimir’s Well, where Odin pledged one of his eyes for a single draught of cosmic foresight.',
    hint: 'Scan the water-reflection lines to read the 5-letter key.',
    config: {
      manuscriptLines: [
        'Sub radice Yggdrasil fons sapientiae latet.',
        'Oculus unus pro aeterna visione datus est.',
        'Aqua Mimis memoriae profunda servat.',
        'Qui bibit ex fonte veritatem videt.'
      ],
      hiddenClue: 'MIMIR',
      revealAnswer: 'MIMIR'
    }
  },
  {
    id: 32,
    trial: 'aether',
    title: 'Huginn & Muninn',
    subtitle: 'Chamber XXXII • Thought & Memory',
    tradition: 'Norse Eddic Tradition',
    era: 'Viking Age',
    mechanic: 'sigil_trace',
    prompt: 'Trace the twin flight of Huginn (Thought) and Muninn (Memory) returning to Odin’s High Seat (Hliðskjálf).',
    codexTitle: 'The Twin Ravens of Asgard',
    codexLore:
      'Each dawn Odin sends Huginn (Thought) and Muninn (Memory) across Midgard; at dusk they perch upon his shoulders and whisper all they have seen.',
    hint: 'Connect: MIDGARD → HUGINN → MUNINN → THRONE.',
    config: {
      nodes: [
        { id: 'MIDGARD', label: 'Midgard', x: 50, y: 82 },
        { id: 'HUGINN', label: 'Huginn (Thought)', x: 22, y: 45 },
        { id: 'MUNINN', label: 'Muninn (Memory)', x: 78, y: 45 },
        { id: 'THRONE', label: 'Hliðskjálf', x: 50, y: 18 }
      ],
      targetPath: ['MIDGARD', 'HUGINN', 'MUNINN', 'THRONE']
    }
  },
  {
    id: 33,
    trial: 'aether',
    title: 'The Spear of Gungnir',
    subtitle: 'Chamber XXXIII • The 33rd Gate',
    tradition: 'Grand Library Sanctum',
    era: 'Eternal',
    mechanic: 'cipher_wheel',
    prompt: 'Turn the final wheel to speak the name of Odin’s unerring spear and unseal the Grand Library.',
    codexTitle: 'The Unerring Spear',
    codexLore:
      'Forged by the sons of Ivaldi, Gungnir never misses its mark. With 32 chambers behind you, only one final threshold separates the seeker from the Vaults.',
    hint: 'Rotate the wheel to shift +1 (H → G, V → U, O → N, etc.).',
    config: {
      cipherType: 'caesar',
      encodedText: 'HVOHOJS',
      targetPlaintext: 'GUNGNIR',
      expectedShift: 1
    }
  }
];
