import { LibraryWingId, PublicDomainBook } from '../../types/gungnir';
import { EXPANDED_PUBLIC_DOMAIN_BOOKS } from './expandedBooks';
import { GRAND_EXPANSION_BOOKS } from './grandExpansionBooks';

export const LIBRARY_WINGS: {
  id: LibraryWingId;
  name: string;
  subtitle: string;
  hotspot: { left: string; top: string; width: string; height: string };
  accent: string;
}[] = [
  {
    id: 'norse',
    name: 'Norse & Eddic Wing',
    subtitle: 'Runes, Hávamál & Northern Lore',
    hotspot: { left: '6%', top: '22%', width: '14%', height: '52%' },
    accent: '#58b4d1'
  },
  {
    id: 'hermetic',
    name: 'Hermetic & Alchemical Wing',
    subtitle: 'Corpus Hermeticum, Paracelsus & Agrippa',
    hotspot: { left: '22%', top: '18%', width: '14%', height: '55%' },
    accent: '#e8c476'
  },
  {
    id: 'kabbalah',
    name: 'Kabbalah & Western Esotericism',
    subtitle: 'Sepher Yetzirah, Rosicrucians & Tarot',
    hotspot: { left: '37%', top: '16%', width: '13%', height: '52%' },
    accent: '#c9a25e'
  },
  {
    id: 'eastern',
    name: 'Eastern & Dharmic Wing',
    subtitle: 'Tao Te Ching, I Ching & Upanishads',
    hotspot: { left: '51%', top: '16%', width: '13%', height: '52%' },
    accent: '#e08d47'
  },
  {
    id: 'egyptian_gnostic',
    name: 'Egyptian & Gnostic Wing',
    subtitle: 'Book of the Dead, Pistis Sophia & Oracles',
    hotspot: { left: '65%', top: '18%', width: '14%', height: '55%' },
    accent: '#7ec8b0'
  },
  {
    id: 'sacred_geometry',
    name: 'Sacred Geometry & Astronomy',
    subtitle: 'Euclid, Plato’s Timaeus & Pythagoras',
    hotspot: { left: '80%', top: '22%', width: '14%', height: '52%' },
    accent: '#b49be8'
  }
];

export const CORE_PUBLIC_DOMAIN_BOOKS: PublicDomainBook[] = [
  {
    id: 'poetic-edda',
    title: 'The Poetic Edda (Hávamál & Völuspá)',
    author: 'Anonymous (Icelandic Oral Tradition)',
    translator: 'Henry Adams Bellows',
    year: '1923 (Trans.)',
    publicDomainBasis: 'Published 1923 (US Public Domain)',
    wing: 'norse',
    tradition: 'Norse Eddic Tradition',
    summary:
      'Contains the Völuspá (Prophecy of the Seeress) and Hávamál (Sayings of the High One), including Odin’s nine-night sacrifice upon Yggdrasil to win the runes.',
    spineColor: '#1b3644',
    accentColor: '#58b4d1',
    gutenbergId: 14726,
    archiveUrl: 'https://archive.org/details/poeticedda00bell',
    chapters: [
      {
        title: 'Hávamál — Rúnatal (Stanzas 138–141)',
        content:
          'I ween that I hung on the windy tree, hung there for nights full nine; with the spear I was wounded, and offered I was to Odin, myself to myself, on the tree that none may ever know what root beneath it runs.\n\nNo bread did they give me nor a drink from a horn; downwards I peered; I took up the runes, screaming I took them, then back I fell from thence.\n\nNine mighty songs I learned from the great son of Bölthorn, Bestla’s father; and a drink of the precious mead I got, poured out from Odrerir. Then I began to thrive, and wisdom to get, I grew and well I was; each word led me on to another word, each deed to another deed.'
      },
      {
        title: 'Völuspá — The Creation & Yggdrasil',
        content:
          'Hearing I ask from the holy races, from Heimdall’s sons, both high and low; thou wilt, Valfather, that well I relate old tales I remember of men long ago.\n\nAn ash I know, Yggdrasil its name, with water white is the great tree wet; thence come the dews that fall in the dales, green by Urth’s well does it ever stand.\n\nThence come the maidens mighty in wisdom, three from the dwelling down neath the tree; Urth is one named, Verthandi the next—on the wood they scored—and Skuld the third. Laws they made there, and life allotted to the sons of men, and set their fates.'
      },
      {
        title: 'Hávamál — Ljóðatal (The Eighteen Charms)',
        content:
          'The songs I know that king’s wives know not, nor men that are sons of men. The first is called help, and help it can bring thee in sorrow and pain and sickness great.\n\nA second I know, that men shall need who leechcraft long to use.\nA third I know, if great is my need of fetters to hold my foe; blunt do I make mine enemy’s blade, nor bites his sword or staff.\n\nA thirteenth I know, if the son of a warrior with water I sprinkle and bless: he shall not fall though he fares to the fight, nor sink beneath the sword.\n\nAn eighteenth I know, that ne’er will I tell to maiden or wife of man—save alone to her who holds me in arms, or else to my sister is shown.'
      }
    ]
  },
  {
    id: 'prose-edda',
    title: 'The Prose Edda',
    author: 'Snorri Sturluson',
    translator: 'Arthur Gilchrist Brodeur',
    year: '1916 (Trans.)',
    publicDomainBasis: 'Published 1916 (Public Domain)',
    wing: 'norse',
    tradition: 'Norse Mythography',
    summary:
      'Snorri Sturluson’s 13th-century handbook of Norse cosmology, skaldic kennings, Gylfaginning (The Beguiling of Gylfi), and the crafting of Gungnir.',
    spineColor: '#23303d',
    accentColor: '#8ecae6',
    gutenbergId: 18947,
    archiveUrl: 'https://archive.org/details/proseedda00snorrich',
    chapters: [
      {
        title: 'Gylfaginning — The Well of Mimir & Gungnir',
        content:
          'Under the root of the ash that turns toward the Frost-Giants is Mimir’s Well, wherein wisdom and understanding are hidden; and he is called Mimir who keeps the well. He is full of ancient lore, since he drinks of the well from the Gjallarhorn.\n\nAllfather came thither and craved one drink from the well; but he did not get it until he had laid his eye in pledge.'
      }
    ]
  },
  {
    id: 'corpus-hermeticum',
    title: 'The Corpus Hermeticum (Thrice-Greatest Hermes)',
    author: 'Hermes Trismegistus (Alexandrian)',
    translator: 'G.R.S. Mead',
    year: '1906 (Trans.)',
    publicDomainBasis: 'Published 1906 (Public Domain)',
    wing: 'hermetic',
    tradition: 'Greco-Egyptian Hermeticism',
    summary:
      'Foundational treatises of late-antique Hermetic philosophy, opening with Poimandres (The Shepherd of Men) on Nous, Light, and the ascent of the soul.',
    spineColor: '#4a3519',
    accentColor: '#e8c476',
    archiveUrl: 'https://archive.org/details/thricegreatesthe01meaduoft',
    chapters: [
      {
        title: 'Poimandres — The Vision of Light',
        content:
          'Once on a time, when I had begun to think about the things that are, and my thoughts had soared high aloft, while my bodily senses had been put under restraint by sleep... methought a Being more than vast, in size beyond all bounds, called out my name and saith: What wouldst thou hear and see, and what hast thou in mind to learn and know?\n\nI am Poimandres, the Mind of the Sovereignty. Knowest thou what thou wouldst have? I know what thou desirest, for I am with thee everywhere. Hold in thy mind all thou wouldst know, and I will teach thee.'
      },
      {
        title: 'Poimandres — The Ascent Through the Seven Spheres',
        content:
          'And thereupon the man mounts upward through the structure of the heavens. And to the first zone he gives the energy of growth and waning; unto the second zone, device of evils now inactive; unto the third, the guile of the desires; unto the fourth, the arrogance of rule; unto the fifth, unholy daring and the rashness of audacity; unto the sixth, the striving after wealth by evil means; and unto the seventh zone, the falsehood that lies in wait.\n\nAnd then, stripped of all the workings of the structure, he enters into the Eighth Nature (the Ogdoad), possessing his own proper power, and sings, together with those who are, hymns to the Father.'
      },
      {
        title: 'Corpus Hermeticum XIII — The Secret Sermon on the Mountain',
        content:
          'Tat: Now, Father, thou hast made the general teaching plain to me, in riddles speaking of Rebirth; I pray thee tell me plainly how this Rebirth comes to pass.\n\nHermes: What may I say, my son? I have naught else to tell, except that seeing in myself an unfeigned vision brought about by God’s mercy, I have gone forth out of myself into an immortal body; and I am now not what I was before, but I am born in Mind (Nous).'
      }
    ]
  },
  {
    id: 'kybalion',
    title: 'The Kybalion',
    author: 'Three Initiates',
    year: '1908',
    publicDomainBasis: 'Published 1908 (Public Domain)',
    wing: 'hermetic',
    tradition: 'Modern Hermetic Philosophy',
    summary:
      'Concise exposition of the Seven Hermetic Principles: Mentalism, Correspondence, Vibration, Polarity, Rhythm, Cause & Effect, and Gender.',
    spineColor: '#523a1e',
    accentColor: '#f3d078',
    gutenbergId: 14209,
    archiveUrl: 'https://archive.org/details/kybalionstudyofh00thre',
    chapters: [
      {
        title: 'Chapter II — The Seven Hermetic Principles',
        content:
          'The Principles of Truth are Seven; he who knows these, understandingly, possesses the Magic Key before whose touch all the Doors of the Temple fly open.\n\n1. The Principle of Mentalism: THE ALL is MIND; The Universe is Mental.\n2. The Principle of Correspondence: As above, so below; as below, so above.\n3. The Principle of Vibration: Nothing rests; everything moves; everything vibrates.\n4. The Principle of Polarity: Everything is Dual; everything has poles.\n5. The Principle of Rhythm: Everything flows, out and in.\n6. The Principle of Cause and Effect: Every Cause has its Effect.\n7. The Principle of Gender: Gender is in everything.'
      },
      {
        title: 'Chapter III — Mental Transmutation',
        content:
          'Mind, as well as metals and elements, may be transmuted from state to state, degree to degree, condition to condition, pole to pole, vibration to vibration. True Hermetic Transmutation is a Mental Art.\n\nIf the Universe is Mental in its nature, then Mental Transmutation must be the art of changing the conditions of the Universe, along the lines of Matter, Force, and Mind.'
      },
      {
        title: 'Chapter IV — THE ALL',
        content:
          'Under, and back of, the Universe of Time, Space and Change, is ever to be found The Substantial Reality—the Fundamental Truth. That which is the Fundamental Truth—the Substantial Reality—is beyond true naming, but the Wise Men call it THE ALL.\n\nTHE ALL must be Infinite, for there is nothing else to define, confine, bound, limit, or restrict THE ALL. It must be Eternal, for there is nothing else to ever cause it to be.'
      }
    ]
  },
  {
    id: 'emerald-tablet',
    title: 'The Emerald Tablet (Tabula Smaragdina)',
    author: 'Attributed to Hermes Trismegistus',
    translator: 'Sir Isaac Newton (c. 1680)',
    year: 'c. 1680',
    publicDomainBasis: '17th-Century Manuscript (Public Domain)',
    wing: 'hermetic',
    tradition: 'Hermetic Alchemy',
    summary:
      'The cryptic thirteen-precept cornerstone of Western and Arabic alchemy, preserved here in Isaac Newton’s own English translation.',
    spineColor: '#1d4436',
    accentColor: '#7ec8b0',
    archiveUrl: 'https://archive.org/details/isaacnewtonemeraldtablet',
    chapters: [
      {
        title: 'Isaac Newton’s Translation',
        content:
          'Tis true without lying, certain & most true.\nThat which is below is like that which is above & that which is above is like that which is below to do the miracles of one only thing.\nAnd as all things have been & arose from one by the mediation of one: so all things have their birth from this one thing by adaptation.\nThe Sun is its father, the moon its mother, the wind hath carried it in its belly, the earth is its nurse.\nThe father of all perfection in the whole world is here.\nIts force or power is entire if it be converted into earth.\nSeparate thou the earth from the fire, the subtle from the gross sweetly with great industry.\nIt ascends from the earth to the heaven & again it descends to the earth & receives the force of things superior & inferior.\nBy this means you shall have the glory of the whole world & thereby all obscurity shall fly from you.'
      }
    ]
  },
  {
    id: 'occult-philosophy',
    title: 'Three Books of Occult Philosophy',
    author: 'Heinrich Cornelius Agrippa',
    translator: 'James Freake (1651)',
    year: '1533 / 1651',
    publicDomainBasis: '16th/17th-Century Text (Public Domain)',
    wing: 'hermetic',
    tradition: 'Renaissance Natural Magic',
    summary:
      'Agrippa’s monumental Renaissance encyclopedia dividing magic into Natural (Elemental), Celestial (Mathematical/Astral), and Ceremonial (Intellectual).',
    spineColor: '#4f2428',
    accentColor: '#e8c476',
    archiveUrl: 'https://archive.org/details/threebooksofoccu00agri',
    chapters: [
      {
        title: 'Book I, Ch. 1 — What Magic Is',
        content:
          'Magic is a faculty of wonderful virtue, full of most high mysteries, containing the most profound contemplation of most secret things, together with the nature, power, quality, substance, and virtues thereof, as also the knowledge of whole nature.\n\nIt instructs us concerning the differing and agreement of things amongst themselves, whence it produces its wonderful effects, by uniting the virtues of things through the application of them one to the other.'
      }
    ]
  },
  {
    id: 'sepher-yetzirah',
    title: 'Sepher Yetzirah (Book of Formation)',
    author: 'Classical Kabbalistic Tradition',
    translator: 'W. Wynn Westcott',
    year: '1887 (Trans.)',
    publicDomainBasis: 'Published 1887 (Public Domain)',
    wing: 'kabbalah',
    tradition: 'Early Jewish Mysticism & Kabbalah',
    summary:
      'The oldest extant treatise on Hebrew cosmological mysticism, describing the 32 Paths of Wisdom—the 10 Sephiroth and 22 Hebrew letters.',
    spineColor: '#3a2947',
    accentColor: '#c9a25e',
    gutenbergId: 66957,
    archiveUrl: 'https://archive.org/details/sepheryetzirah00west',
    chapters: [
      {
        title: 'Chapter I — The Thirty-Two Paths of Wisdom',
        content:
          'In thirty-two mysterious paths of Wisdom did Yah, the Lord of Hosts, the God of Israel, the Living God, the King of the Universe, El Shaddai, Merciful and Gracious, High and Exalted, Dwelling in Eternity, Whose Name is Holy, engrave and create His Universe by three Sepharim: Number, Word, and Writing.\n\nTen are the Sephiroth of Nothingness, and twenty-two are the Foundation Letters: three Mothers, seven Doubles, and twelve Simples.'
      },
      {
        title: 'Chapter II — The Twenty-Two Foundation Letters',
        content:
          'Twenty-two basal letters: He engraved them, He hewed them out, He weighed them, He permuted them, and He combined them, and He formed with them the soul of all that was formed and the soul of all that shall be formed.\n\nThree Mothers (Aleph, Mem, Shin): a great, concealed, and wonderful mystery, sealed with six rings; from them proceed Air, Water, and Fire.'
      },
      {
        title: 'Chapter IV & V — The Seven Doubles & Twelve Simples',
        content:
          'Seven double letters (Bet, Gimel, Dalet, Kaf, Pe, Resh, Tav): their foundation is Wisdom, Wealth, Seed, Life, Dominion, Peace, and Grace. They correspond to the seven planets, seven days of creation, and seven gates of the soul.\n\nTwelve simple letters: their foundation is Sight, Hearing, Smell, Speech, Taste, Coition, Action, Walking, Anger, Laughter, Thought, and Sleep—corresponding to the twelve signs of the Zodiac.'
      }
    ]
  },
  {
    id: 'pictorial-key-tarot',
    title: 'The Pictorial Key to the Tarot',
    author: 'Arthur Edward Waite',
    year: '1910',
    publicDomainBasis: 'Published 1910 (Public Domain)',
    wing: 'kabbalah',
    tradition: 'Western Esoteric Tarot',
    summary:
      'A.E. Waite’s classic companion to the Pamela Colman Smith Tarot deck, explaining the symbolism of all 22 Major Arcana and 56 Minor Arcana.',
    spineColor: '#2d2342',
    accentColor: '#e8c476',
    gutenbergId: 15517,
    archiveUrl: 'https://archive.org/details/pictorialkeytota00wait',
    chapters: [
      {
        title: 'Part I — The Veil and Its Symbols',
        content:
          'The true Tarot is symbolism; it speaks no other language and offers no other signs. Given the inward meaning of its emblems, they do become a kind of alphabet which is capable of indefinite combinations and makes true sense in all.'
      }
    ]
  },
  {
    id: 'fama-fraternitatis',
    title: 'Fama Fraternitatis (Rosicrucian Manifesto)',
    author: 'Anonymous (Tübingen Circle)',
    translator: 'Thomas Vaughan (1652)',
    year: '1614 / 1652',
    publicDomainBasis: '17th-Century Manifesto (Public Domain)',
    wing: 'kabbalah',
    tradition: 'Rosicrucianism',
    summary:
      'The 1614 call for a universal reformation of arts and sciences, recounting the travels of Father C.R.C. and the unsealing of his seven-sided vault.',
    spineColor: '#562129',
    accentColor: '#e8c476',
    archiveUrl: 'https://archive.org/details/famafraternitati00vaug',
    chapters: [
      {
        title: 'The Discovery of the Vault',
        content:
          'After 120 years, the door of the vault was opened, and there appeared to our sight a Vault of seven sides and corners, every side five foot broad, and the height of eight foot. Although the Sun never shined in this Vault, nevertheless it was enlightened with another sun, which had learned this from the Sun, and was situated in the upper part in the center of the ceiling.'
      }
    ]
  },
  {
    id: 'tao-te-ching',
    title: 'Tao Te Ching',
    author: 'Laozi',
    translator: 'James Legge',
    year: '1891 (Trans.)',
    publicDomainBasis: 'Published 1891 (Public Domain)',
    wing: 'eastern',
    tradition: 'Classical Daoism',
    summary:
      'The foundational 81-chapter Daoist classic on the ineffable Way (Dao), Wu Wei (effortless action), and the harmony of opposites.',
    spineColor: '#3d2c1b',
    accentColor: '#e08d47',
    gutenbergId: 216,
    archiveUrl: 'https://archive.org/details/sacredbookschina39legg',
    chapters: [
      {
        title: 'Chapter 1 — The Way That Can Be Spoken',
        content:
          'The Tao that can be trodden is not the enduring and unchanging Tao. The name that can be named is not the enduring and unchanging name.\n\nConceived of as having no name, it is the Originator of heaven and earth; conceived of as having a name, it is the Mother of all things.\n\nUnder these two aspects, it is really the same; but as development takes place, it receives the different names. Together we call them the Mystery. Where the Mystery is the deepest is the gate of all that is subtle and wonderful.'
      },
      {
        title: 'Chapter 16 — Returning to the Root',
        content:
          'The (state of) vacancy should be brought to the utmost degree, and that of stillness guarded with unwearying vigor. All things alike go through their processes of activity, and then we see them return to their original state.\n\nWhen things in the vegetable world have displayed their luxuriant growth, we see each of them return to its root. This returning to their root is what we call the state of stillness; and that stillness may be called a reporting that they have fulfilled their appointed end.'
      },
      {
        title: 'Chapter 42 & 81 — The Mother of Ten Thousand Things',
        content:
          'The Tao produced One; One produced Two; Two produced Three; Three produced All things. All things leave behind them the Obscurity (out of which they have come), and go forward to embrace the Brightness (into which they have emerged), while they are harmonized by the Breath of Vacancy.\n\nSincere words are not fine; fine words are not sincere. Those who are skilled (in the Tao) do not dispute (about it); the disputatious are not skilled in it.'
      }
    ]
  },
  {
    id: 'i-ching',
    title: 'The I Ching (Book of Changes)',
    author: 'King Wen & Duke of Zhou (trad.)',
    translator: 'James Legge',
    year: '1882 (Trans.)',
    publicDomainBasis: 'Published 1882 (Public Domain)',
    wing: 'eastern',
    tradition: 'Chinese Cosmology & Divination',
    summary:
      'Ancient system of 64 six-line hexagrams mapping dynamic transformation between Yin and Yang.',
    spineColor: '#452b18',
    accentColor: '#f3a953',
    gutenbergId: 68149,
    archiveUrl: 'https://archive.org/details/yiking00legg',
    chapters: [
      {
        title: 'Hexagram 11 — Tâi (Peace)',
        content:
          'Tâi intimates that (under its conditions) there will be great progress and success. The small is departing and the great is coming.\n\nHeaven and earth are in communication, and all things have free course. The strong is within, the weak is without; the way of the superior man is waxing.'
      }
    ]
  },
  {
    id: 'upanishads',
    title: 'The Upanishads (Sacred Books of the East)',
    author: 'Vedic Sages',
    translator: 'F. Max Müller',
    year: '1879 (Trans.)',
    publicDomainBasis: 'Published 1879 (Public Domain)',
    wing: 'eastern',
    tradition: 'Vedanta / Indian Contemplative',
    summary:
      'Philosophical dialogues exploring Brahman (Ultimate Reality), Atman (Self), meditation, and non-dual realization.',
    spineColor: '#4c261d',
    accentColor: '#e8a87c',
    gutenbergId: 3283,
    archiveUrl: 'https://archive.org/details/upanishads01mull',
    chapters: [
      {
        title: 'Katha Upanishad — The Razor’s Edge',
        content:
          'Arise, awake! Having reached the Great Ones, learn! The sharp edge of a razor is difficult to pass over; thus the wise say the path to Salvation is hard.\n\nHe who has perceived That which is without sound, without touch, without form, without decay, without taste, eternal, without smell, without beginning, without end, beyond the Great, and unchangeable—is freed from the jaws of death.'
      },
      {
        title: 'Mandukya Upanishad — The Four Quarters & AUM',
        content:
          'Om! This imperishable word is the whole of this visible universe. Its explanation is as follows: What has become, what is becoming, what will become—verily, all of this is Om. And what is beyond these three states of the world of time—that too, verily, is Om.\n\nAll this, verily, is Brahman. This Self is Brahman. This same Self has four quarters: Vaishvanara (Waking), Taijasa (Dreaming), Prajna (Deep Sleep), and Turiya (the Fourth, pure non-dual awareness).'
      }
    ]
  },
  {
    id: 'egyptian-book-of-dead',
    title: 'The Egyptian Book of the Dead (Papyrus of Ani)',
    author: 'New Kingdom Scribes',
    translator: 'E.A. Wallis Budge',
    year: '1895 (Trans.)',
    publicDomainBasis: 'Published 1895 (Public Domain)',
    wing: 'egyptian_gnostic',
    tradition: 'Ancient Egyptian Funerary Mysteries',
    summary:
      'Funerary spells, hymns to Ra, and Spell 125 (The Weighing of the Heart in the Hall of Two Truths).',
    spineColor: '#193b37',
    accentColor: '#7ec8b0',
    gutenbergId: 7145,
    archiveUrl: 'https://archive.org/details/bookofdeadpapyr00budg',
    chapters: [
      {
        title: 'Spell 125 — The Hall of Ma’at',
        content:
          'Homage to thee, O great God, thou Lord of Truth! I have come to thee, O my Lord, and I have brought myself hither that I may behold thy beauties. I know thee, and I know thy name, and I know the names of the two and forty gods who exist with thee in this Hall of Maāti.\n\nI have not committed sin against men. I have not oppressed the poor. I have not caused any man to weep. I am pure, I am pure, I am pure!'
      }
    ]
  },
  {
    id: 'pistis-sophia',
    title: 'Pistis Sophia (A Gnostic Miscellany)',
    author: 'Alexandrian Gnostics',
    translator: 'G.R.S. Mead',
    year: '1896 (Trans.)',
    publicDomainBasis: 'Published 1896 (Public Domain)',
    wing: 'egyptian_gnostic',
    tradition: 'Alexandrian Gnosticism',
    summary:
      '4th-century Coptic codex detailing the fall and repentance of Sophia through the thirteen aeons and the mysteries of the Light-World.',
    spineColor: '#213640',
    accentColor: '#8cd3c7',
    archiveUrl: 'https://archive.org/details/pistissophiaagn00mead',
    chapters: [
      {
        title: 'Book I — The Light-Vesture',
        content:
          'When Jesus had risen from the dead, he spent eleven years discoursing with his disciples, teaching them only as far as the regions of the first commandment and the regions of the first mystery.\n\nAnd it came to pass, as he sat upon the Mount of Olives, a great Light-Power descended upon him, shining exceedingly beyond all measure.'
      }
    ]
  },
  {
    id: 'euclid-elements',
    title: "Euclid's Elements (Vol. I)",
    author: 'Euclid of Alexandria',
    translator: 'Thomas L. Heath',
    year: '1908 (Trans.)',
    publicDomainBasis: 'Published 1908 (Public Domain)',
    wing: 'sacred_geometry',
    tradition: 'Alexandrian Geometry',
    summary:
      'The axiomatic foundation of plane and solid geometry, culminating in the construction of the five Platonic solids.',
    spineColor: '#2a2744',
    accentColor: '#b49be8',
    gutenbergId: 21076,
    archiveUrl: 'https://archive.org/details/thirteenbooksofe00eucl',
    chapters: [
      {
        title: 'Book I — Definitions, Postulates & Common Notions',
        content:
          '1. A point is that which has no part.\n2. A line is breadthless length.\n3. The extremities of a line are points.\n...\nPostulate 1: To draw a straight line from any point to any point.\nPostulate 3: To describe a circle with any center and distance.\nCommon Notion 1: Things which are equal to the same thing are also equal to one another.'
      },
      {
        title: 'Proposition I.1 — The Vesica Piscis & Equilateral Triangle',
        content:
          'On a given finite straight line AB, to construct an equilateral triangle.\nWith center A and distance AB, describe the circle BCD; with center B and distance BA, describe the circle ACE; and from the point C, in which the circles cut one another, to the points A, B let the straight lines CA, CB be joined. Therefore the triangle ABC is equilateral.'
      },
      {
        title: 'Proposition I.47 — The Pythagorean Theorem (47th Problem)',
        content:
          'In right-angled triangles, the square on the side subtending the right angle is equal to the squares on the sides containing the right angle (a² + b² = c²).\n\nDemonstrated by dropping a perpendicular from the right angle to the base of the hypotenuse square and proving the equality of the resulting rectangles to the squares on the two legs—most famously exemplified by the 3-4-5 right triangle.'
      }
    ]
  },
  {
    id: 'plato-timaeus',
    title: 'Timaeus',
    author: 'Plato',
    translator: 'Benjamin Jowett',
    year: '1892 (Trans.)',
    publicDomainBasis: 'Published 1892 (Public Domain)',
    wing: 'sacred_geometry',
    tradition: 'Platonic & Pythagorean Academy',
    summary:
      'Plato’s cosmological dialogue describing the Demiurge, the World-Soul’s harmonic ratios, and the five regular polyhedra.',
    spineColor: '#31264a',
    accentColor: '#c9b6f2',
    gutenbergId: 1572,
    archiveUrl: 'https://archive.org/details/dialoguesofplato03plat',
    chapters: [
      {
        title: 'The World-Soul & The Five Solids',
        content:
          'God desired that all things should be good and nothing bad, so far as this was attainable. Finding the whole visible sphere not at rest, but moving in an irregular and disorderly fashion, out of disorder he brought order, considering that this was in every way better than the other.\n\nTo fire we assign the pyramid (tetrahedron), to earth the cube, to air the octahedron, to water the icosahedron, and the fifth figure (dodecahedron) God used for embroidering the constellations on the whole heaven.'
      }
    ]
  }
];

export const PUBLIC_DOMAIN_BOOKS: PublicDomainBook[] = [
  ...CORE_PUBLIC_DOMAIN_BOOKS,
  ...EXPANDED_PUBLIC_DOMAIN_BOOKS,
  ...GRAND_EXPANSION_BOOKS
];
