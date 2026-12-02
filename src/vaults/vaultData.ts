import { MysteryVault } from '../types/gungnir';

export const MYSTERY_VAULTS: MysteryVault[] = [
  {
    id: 'eleusinian',
    name: 'Eleusinian Mysteries',
    tradition: 'Hellenic / Attic',
    era: 'c. 1600 BCE – 392 CE',
    region: 'Eleusis, Greece',
    coords: { x: 55, y: 42 },
    eraRange: [-1600, 392],
    color: '#e8c476',
    summary:
      'The most famous initiatory cult of classical Greece, celebrating the descent and return of Persephone and offering initiates (mystai & epoptai) a direct encounter with renewal beyond death.',
    lineage:
      'Administered by the Eumolpidae and Kerykes families at the Telesterion of Eleusis for nearly two millennia until closed under Theodosius I in 392 CE.',
    practices: [
      'Lesser Mysteries (Agrai, spring purification) and Greater Mysteries (Boedromion, autumn)',
      'Sacred procession along the Sacred Way from Athens to Eleusis',
      'Fasting followed by drinking the kykeon (barley, water, pennyroyal mint)',
      'Dromena (sacred drama), Legomena (spoken formulae), and Deiknymena (revealed objects) inside the darkened Telesterion'
    ],
    witnessAccounts: [
      {
        source: 'Homeric Hymn to Demeter (lines 480–482)',
        date: 'c. 6th Century BCE',
        excerpt:
          'Blessed is he among men upon earth who has seen these mysteries; but he who is uninitiated and has no part in them never has a lot of like good things once he is dead, down in the darkness and gloom.'
      },
      {
        source: 'Cicero, De Legibus II.14',
        date: 'c. 51 BCE',
        excerpt:
          'We have been given a reason not only to live in joy, but also to die with better hope.'
      }
    ],
    materiaSacra: [
      { name: 'Kykeon', role: 'Ritual Beverage', notes: 'Barley groats, spring water, and Mentha pulegium (pennyroyal).' },
      { name: 'Ear of Wheat', role: 'Epoptic Emblem', notes: 'Reaped in silence at the climax of the Telesterion revelation.' }
    ],
    relatedVaultIds: ['orphic', 'pythagorean', 'neoplatonic'],
    relatedBookIds: ['plato-timaeus'],
    keySymbols: ['wheat', 'torch', 'pomegranate']
  },
  {
    id: 'hermetic',
    name: 'Alexandrian Hermeticism',
    tradition: 'Greco-Egyptian',
    era: 'c. 1st – 4th Century CE',
    region: 'Alexandria, Egypt',
    coords: { x: 58, y: 49 },
    eraRange: [100, 400],
    color: '#58b4d1',
    summary:
      'Syncretic philosophical and contemplative school attributing its revelations to Hermes Trismegistus ("Thrice-Greatest Hermes"), uniting Greek Nous philosophy with Egyptian temple cosmology.',
    lineage:
      'Flourished in Roman-era Egypt, preserved in Greek (Corpus Hermeticum), Latin (Asclepius), and Coptic (Nag Hammadi Codex VI), and rediscovered in Renaissance Florence by Marsilio Ficino (1463).',
    practices: [
      'Noetic ascent through the seven planetary spheres (Poimandres)',
      'Silent contemplation and hymns of rebirth (Corpus Hermeticum XIII)',
      'Alchemical correspondence ("As Above, So Below")'
    ],
    witnessAccounts: [
      {
        source: 'Corpus Hermeticum I (Poimandres)',
        date: 'c. 2nd Century CE',
        excerpt:
          'Having said this, He looked me full in the face for a long time, so that I trembled at His aspect. Then, when He raised His head again, I saw in my own Mind (Nous) the Light that consists of countless powers.'
      }
    ],
    materiaSacra: [
      { name: 'Emerald Tablet', role: 'Cosmological Epitome', notes: '13-precept Latin/Arabic alchemical synthesis.' },
      { name: 'Incense of the Sun', role: 'Devotional Offering', notes: 'Frankincense and myrrh used in Hermetic prayers.' }
    ],
    relatedVaultIds: ['neoplatonic', 'gnostic', 'rosicrucian'],
    relatedBookIds: ['corpus-hermeticum', 'emerald-tablet', 'kybalion'],
    keySymbols: ['ouroboros', 'monas', 'caduceus']
  },
  {
    id: 'norse-seidr',
    name: 'Norse Eddic & Seiðr Lore',
    tradition: 'Nordic / Germanic',
    era: 'c. 200 – 1250 CE',
    region: 'Scandinavia & Iceland',
    coords: { x: 50, y: 20 },
    eraRange: [200, 1250],
    color: '#7ec8b0',
    summary:
      'Northern initiatory mythos centered on Odin’s ordeal upon Yggdrasil, the 24 Elder Futhark runes, Mimir’s Well of Memory, and the ecstatic prophetic practice of Seiðr.',
    lineage:
      'Preserved in Elder Futhark runestones, skaldic poetry, the Poetic Edda (Codex Regius), and Snorri Sturluson’s Prose Edda in medieval Iceland.',
    practices: [
      'Útiseta ("sitting out" in solitude at crossroads or burial mounds for visionary insight)',
      'Varðlokkur (choral spirit-calling songs described in Eiríks saga rauða)',
      'Runic carving and galdr (chanted incantations)'
    ],
    witnessAccounts: [
      {
        source: 'Hávamál, Stanza 138 (Poetic Edda)',
        date: 'c. 10th Century CE',
        excerpt:
          'I ween that I hung on the windy tree, hung there for nights full nine; with the spear I was wounded, and offered I was to Odin, myself to myself.'
      }
    ],
    materiaSacra: [
      { name: 'Elder Futhark Runes', role: 'Sacred Alphabet', notes: '24-character phonetic and symbolic system.' },
      { name: 'Gungnir', role: 'Odin’s Spear', notes: 'Dwarven-forged spear inscribed with runes on its point.' }
    ],
    relatedVaultIds: ['pythagorean', 'kabbalah'],
    relatedBookIds: ['poetic-edda', 'prose-edda'],
    keySymbols: ['ansuz', 'yggdrasil', 'vegvisir']
  },
  {
    id: 'pythagorean',
    name: 'Pythagorean School of Croton',
    tradition: 'Hellenic / Italic',
    era: 'c. 530 – 400 BCE',
    region: 'Croton, Southern Italy',
    coords: { x: 49, y: 41 },
    eraRange: [-530, -400],
    color: '#b49be8',
    summary:
      'Philosophical brotherhood founded by Pythagoras of Samos, teaching that "all is number," the harmony of the spheres, mathematical purification, and metempsychosis.',
    lineage:
      'Divided into Akousmatikoi (listeners to oral maxims) and Mathematikoi (advanced researchers of geometry, harmonics, and astronomy); later revived as Neopythagoreanism.',
    practices: [
      'Five-year initiatory silence (echemythia)',
      'Evening memory-review (recalling every deed of the day before sleep)',
      'Harmonic monochord contemplation and Tetractys oath'
    ],
    witnessAccounts: [
      {
        source: 'Iamblichus, Life of Pythagoras',
        date: 'c. 300 CE',
        excerpt:
          'Before rising from bed, they were accustomed to review in memory the actions of the previous day, and before sleeping, to examine how they had spent the hours.'
      }
    ],
    materiaSacra: [
      { name: 'Monochord', role: 'Harmonic Instrument', notes: 'Single-stringed wooden resonator demonstrating 2:1, 3:2, and 4:3 ratios.' },
      { name: 'Tetractys', role: 'Geometric Oath', notes: 'Triangular arrangement of 10 points (1+2+3+4).' }
    ],
    relatedVaultIds: ['eleusinian', 'neoplatonic', 'orphic'],
    relatedBookIds: ['euclid-elements', 'plato-timaeus'],
    keySymbols: ['tetractys', 'pentagram']
  },
  {
    id: 'kabbalah',
    name: 'Classical Kabbalah',
    tradition: 'Jewish Mysticism',
    era: 'c. 2nd – 16th Century CE',
    region: 'Galilee, Provence & Safed',
    coords: { x: 63, y: 47 },
    eraRange: [200, 1600],
    color: '#c9a25e',
    summary:
      'Contemplative and textual tradition mapping the emanation of the Infinite (Ain Soph) through ten Sephiroth and twenty-two Hebrew letters.',
    lineage:
      'Evolved from Merkabah chariot mysticism and the Sepher Yetzirah through medieval Provence/Spain (Bahir, Zohar) to Isaac Luria’s 16th-century Safed circle.',
    practices: [
      'Hitbodedut (secluded meditative prayer)',
      'Letter permutation (Tzeruf) and Gematria contemplation',
      'Mapping the Tree of Life (Otz Chiim)'
    ],
    witnessAccounts: [
      {
        source: 'Sepher Yetzirah 1:1',
        date: 'c. 3rd–6th Century CE',
        excerpt:
          'In thirty-two mysterious paths of Wisdom did Yah engrave and create His Universe by three Sepharim: Number, Word, and Writing.'
      }
    ],
    materiaSacra: [
      { name: 'Tree of Life Diagram', role: 'Cosmological Map', notes: '10 Sephiroth connected by 22 paths.' }
    ],
    relatedVaultIds: ['hermetic', 'rosicrucian', 'gnostic'],
    relatedBookIds: ['sepher-yetzirah', 'pictorial-key-tarot'],
    keySymbols: ['tree_of_life']
  },
  {
    id: 'mithraic',
    name: 'Roman Mithraism',
    tradition: 'Hellenistic-Roman Mystery',
    era: 'c. 1st – 4th Century CE',
    region: 'Rome, Ostia & Frontier Garrisons',
    coords: { x: 46, y: 39 },
    eraRange: [50, 395],
    color: '#e05a47',
    summary:
      'Subterranean seven-grade initiatory brotherhood centered on Mithras, the Tauroctony star-map, and the soul’s ascent through the seven planetary spheres.',
    lineage:
      'Practiced in subterranean vaulted Mithraea across the Roman Empire from Britain to Syria; structured into seven grades: Corax, Nymphus, Miles, Leo, Perses, Heliodromus, Pater.',
    practices: [
      'Seven-grade initiation rituals inside star-painted underground Mithraea',
      'Communal ritual banquet reclining along stone benches',
      'Contemplation of the Zodiac and planetary metals'
    ],
    witnessAccounts: [
      {
        source: 'Origen, Contra Celsum 6.22',
        date: 'c. 248 CE',
        excerpt:
          'There is a symbol of two orbits in heaven—the one of the fixed stars and the other assigned to the planets—and of the soul’s passage through them, represented as a seven-gated ladder.'
      }
    ],
    materiaSacra: [
      { name: 'Tauroctony Relief', role: 'Astral Icon', notes: 'Encoded map of constellations along the celestial equator.' }
    ],
    relatedVaultIds: ['hermetic', 'eleusinian'],
    relatedBookIds: ['plato-timaeus'],
    keySymbols: ['ladder', 'zodiac']
  },
  {
    id: 'gnostic',
    name: 'Alexandrian Gnosticism',
    tradition: 'Late Antique Gnostic',
    era: 'c. 1st – 4th Century CE',
    region: 'Alexandria & Nag Hammadi',
    coords: { x: 57, y: 53 },
    eraRange: [100, 400],
    color: '#8cd3c7',
    summary:
      'Diverse contemplative schools (Valentinian, Sethian, Thomasine) emphasizing direct experiential knowledge (gnōsis) of the divine spark within.',
    lineage:
      'Rediscovered in 1945 via the Coptic Nag Hammadi Library alongside the Askew (Pistis Sophia) and Bruce Codices.',
    practices: [
      'Contemplative ascent past planetary archons using luminous passwords',
      'Apophatic silence and hymnody (e.g., Hymn of the Pearl)'
    ],
    witnessAccounts: [
      {
        source: 'Gospel of Thomas, Logion 70 (Nag Hammadi)',
        date: 'c. 2nd Century CE',
        excerpt:
          'If you bring forth what is within you, what you bring forth will save you.'
      }
    ],
    materiaSacra: [
      { name: 'Papyrus Codices', role: 'Preserved Scriptures', notes: '13 leather-bound Coptic codices buried in Upper Egypt.' }
    ],
    relatedVaultIds: ['hermetic', 'neoplatonic', 'kabbalah'],
    relatedBookIds: ['pistis-sophia'],
    keySymbols: ['sophia', 'abraxas']
  },
  {
    id: 'neoplatonic',
    name: 'Neoplatonic Academy',
    tradition: 'Late Antique Philosophy',
    era: 'c. 244 – 529 CE',
    region: 'Rome, Alexandria & Athens',
    coords: { x: 54, y: 44 },
    eraRange: [244, 529],
    color: '#9c7bb5',
    summary:
      'Synthesized Plato, Aristotle, and Pythagorean mathematics into a rigorous metaphysics of The One (Hen), Intellect (Nous), and Soul (Psyche), practiced by Plotinus, Iamblichus, and Hypatia.',
    lineage:
      'Founded by Plotinus in Rome, developed into theurgy by Iamblichus, taught in Alexandria by Hypatia, and preserved in Athens until 529 CE.',
    practices: [
      'Philosophical dialectic and geometric contemplation',
      'Henosis (contemplative union with The One)',
      'Theurgy (ritual harmonization of the soul with cosmic principles)'
    ],
    witnessAccounts: [
      {
        source: 'Porphyry, Life of Plotinus 23',
        date: 'c. 301 CE',
        excerpt:
          'To this god who has neither shape nor form, who is established above Intellect and all the intelligible world, Plotinus was united four times while I was with him.'
      }
    ],
    materiaSacra: [
      { name: 'Astrolabe & Conics', role: 'Alexandrian Instruments', notes: 'Studied and crafted by Hypatia and Synesius.' }
    ],
    relatedVaultIds: ['pythagorean', 'hermetic', 'eleusinian'],
    relatedBookIds: ['plato-timaeus', 'euclid-elements'],
    keySymbols: ['monas', 'tetractys']
  },
  {
    id: 'vedic',
    name: 'Vedic & Upanishadic Rishis',
    tradition: 'Indian Contemplative',
    era: 'c. 1500 – 300 BCE',
    region: 'Varanasi & Indo-Gangetic Plain',
    coords: { x: 76, y: 52 },
    eraRange: [-1500, -300],
    color: '#e8a87c',
    summary:
      'Forest-dwelling sages investigating the non-dual identity of Atman (inner awareness) and Brahman (cosmic ground) through breath, mantra, and inquiry.',
    lineage:
      'Transmitted orally in the Upanishads and systematized in Patanjali’s Yoga Sutras and later Śrī Vidyā Tantra.',
    practices: [
      'Pranayama (breath regulation) and Dhyana (meditative absorption)',
      'Neti-neti ("not this, not this") philosophical inquiry',
      'Sri Yantra geometric meditation'
    ],
    witnessAccounts: [
      {
        source: 'Chandogya Upanishad 6.8.7',
        date: 'c. 7th Century BCE',
        excerpt:
          'That which is the finest essence—this whole world has that as its soul. That is Reality. That is Atman. Tat Tvam Asi (That Thou Art).'
      }
    ],
    materiaSacra: [
      { name: 'Sri Yantra', role: 'Sacred Diagram', notes: 'Nine interlocking triangles around the central Bindu.' }
    ],
    relatedVaultIds: ['taoist', 'pythagorean'],
    relatedBookIds: ['upanishads'],
    keySymbols: ['sri_yantra']
  },
  {
    id: 'taoist',
    name: 'Daoist Internal Alchemy (Neidan)',
    tradition: 'Chinese Daoist',
    era: 'c. 500 BCE – 1500 CE',
    region: 'Mount Wudang & Louguantai',
    coords: { x: 84, y: 46 },
    eraRange: [-500, 1500],
    color: '#e08d47',
    summary:
      'Uses the human body as an alchemical crucible to refine Jing (essence), Qi (vitality), and Shen (spirit) back into primordial unity with the Dao.',
    lineage:
      'Rooted in Laozi’s Tao Te Ching, Zhuangzi, and the Yìjīng; matured in the Tang–Song Quanzhen ("Complete Perfection") monastic schools.',
    practices: [
      'Microcosmic Orbit (Xiao Zhoutian) breath circulation',
      'Wu Wei (non-forcing alignment with natural flow)',
      'I Ching hexagram contemplation'
    ],
    witnessAccounts: [
      {
        source: 'Tao Te Ching, Ch. 16 (trans. Legge)',
        date: 'c. 4th Century BCE',
        excerpt:
          'The (state of) vacancy should be brought to the utmost degree, and that of stillness guarded with unwearying vigor. All things alike go through their processes of activity, and then we see them return to their original state.'
      }
    ],
    materiaSacra: [
      { name: 'Lo Shu & Bagua', role: 'Cosmological Maps', notes: 'Eight trigrams and 3×3 magic square.' }
    ],
    relatedVaultIds: ['vedic', 'hermetic'],
    relatedBookIds: ['tao-te-ching', 'i-ching'],
    keySymbols: ['taijitu']
  },
  {
    id: 'rosicrucian',
    name: 'Rosicrucian Brotherhood',
    tradition: 'Early Modern European Esoteric',
    era: '1614 – 1700 CE',
    region: 'Tübingen, Kassel & Prague',
    coords: { x: 48, y: 31 },
    eraRange: [1614, 1700],
    color: '#8f2d38',
    summary:
      '17th-century philosophical movement announced by the Fama Fraternitatis, calling for a synthesis of Hermeticism, Kabbalah, Paracelsian medicine, and natural science.',
    lineage:
      'Emerged from the Tübingen circle (Johann Valentin Andreae) and influenced Robert Fludd, Michael Maier, and the early Royal Society.',
    practices: [
      'Symbolic study of the seven-sided Vault of C.R.C.',
      'Chymical allegory and universal reformation of learning'
    ],
    witnessAccounts: [
      {
        source: 'Fama Fraternitatis',
        date: '1614 CE',
        excerpt:
          'Although the Sun never shined in this Vault, nevertheless it was enlightened with another sun, which had learned this from the Sun.'
      }
    ],
    materiaSacra: [
      { name: 'Rose Cross', role: 'Order Emblem', notes: 'Union of solar gold/cross and blooming mystic rose.' }
    ],
    relatedVaultIds: ['hermetic', 'kabbalah'],
    relatedBookIds: ['fama-fraternitatis', 'occult-philosophy'],
    keySymbols: ['monas', 'rose_cross']
  },
  {
    id: 'orphic',
    name: 'Orphic Mysteries',
    tradition: 'Archaic Greek',
    era: 'c. 6th Century BCE – 4th Century CE',
    region: 'Thrace, Athens & Magna Graecia',
    coords: { x: 53, y: 40 },
    eraRange: [-600, 400],
    color: '#d4a373',
    summary:
      'Poetic mystery tradition attributed to the mythic singer Orpheus, preserving gold funerary lamellae ("Passports for the Dead") instructing the soul in the underworld.',
    lineage:
      'Recorded on the Derveni Papyrus (c. 340 BCE) and gold leaf tablets buried with initiates in Thurii, Petelia, and Hipponion.',
    practices: [
      'Orphic hymns and musical purification',
      'Ascetic vegetarianism (Orphikos bios)',
      'Memory of the "Child of Earth and Starry Heaven" formula'
    ],
    witnessAccounts: [
      {
        source: 'Petelia Gold Tablet',
        date: 'c. 4th Century BCE',
        excerpt:
          'Say: I am a child of Earth and Starry Heaven, but my race is of Heaven alone. Give me quickly the cold water flowing forth from the Lake of Memory.'
      }
    ],
    materiaSacra: [
      { name: 'Gold Lamellae', role: 'Funerary Tablets', notes: 'Inscribed thin gold sheets guiding the soul past Lethe to Mnemosyne.' }
    ],
    relatedVaultIds: ['eleusinian', 'pythagorean', 'neoplatonic'],
    relatedBookIds: ['plato-timaeus'],
    keySymbols: ['lyre']
  }
];
