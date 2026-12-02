export interface ConstellationLore {
  id: string;
  name: string;
  latinTitle: string;
  tradition: string;
  keyStar: string;
  /** Star coordinates in 0..100 SVG viewBox */
  stars: [number, number][];
  /** Pairs of star indices to connect */
  edges: [number, number][];
  lore: string;
  hiddenSecret: string;
}

export const CELESTIAL_CONSTELLATIONS: ConstellationLore[] = [
  {
    id: 'orion',
    name: 'Orion',
    latinTitle: 'Sah • The Celestial Hunter',
    tradition: 'Ancient Egyptian & Hermetic',
    keyStar: 'Betelgeuse & Rigel',
    stars: [
      [18, 28],
      [25, 29],
      [20, 38],
      [22, 38],
      [24, 38],
      [19, 49],
      [26, 48]
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
      [5, 6]
    ],
    lore:
      'Known to the Egyptians as Sah, the soul of Osiris striding across the southern heavens. The Pyramid Texts proclaim that the awakened soul ascends to become an imperishable star beside Orion.',
    hiddenSecret:
      'Its three belt stars mirror the alignment of Giza and represent the three Hermetic pillars of Light, Life, and Mind.'
  },
  {
    id: 'sirius',
    name: 'Canis Major (Sirius)',
    latinTitle: 'Sopdet • The Blazing Star',
    tradition: 'Egyptian & Speculative Masonry',
    keyStar: 'Sirius (Alpha Canis Majoris)',
    stars: [
      [33, 56],
      [37, 61],
      [31, 64],
      [39, 69],
      [43, 66]
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4]
    ],
    lore:
      'The brightest star in Earth’s night sky. Its heliacal rising in midsummer heralded the life-giving inundation of the Nile and the sacred Egyptian New Year.',
    hiddenSecret:
      'In speculative Masonry and Hermetic temples, Sirius is veiled as the Blazing Star shining at the center of the Mosaic Pavement.'
  },
  {
    id: 'ursa-major',
    name: 'Ursa Major',
    latinTitle: 'Saptarishi • Odin’s Wagon',
    tradition: 'Vedic & Norse Eddic',
    keyStar: 'Dubhe & Alkaid',
    stars: [
      [34, 18],
      [39, 20],
      [43, 23],
      [47, 26],
      [53, 25],
      [54, 31],
      [48, 32]
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3]
    ],
    lore:
      'Venerated in India as the Saptarishi (Seven Great Sages) and in the North as Karlsvagn / Odin’s Wain revolving eternally around the World Axis without ever setting.',
    hiddenSecret:
      'Its two outer bowl stars (Dubhe and Merak) point unerringly to Polaris—the cosmic nail fastening the dome of Yggdrasil.'
  },
  {
    id: 'draco',
    name: 'Draco',
    latinTitle: 'Ladon • The Polar Serpent',
    tradition: 'Orphic & Egyptian',
    keyStar: 'Thuban (Ancient Pole Star)',
    stars: [
      [47, 42],
      [52, 40],
      [57, 43],
      [55, 48],
      [50, 52],
      [46, 56]
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5]
    ],
    lore:
      'Coiled around the north celestial pole, Draco guards the golden apples of the Hesperides. Five thousand years ago, its star Thuban was the true North Star aligned with the Great Pyramid’s descending passage.',
    hiddenSecret:
      'To alchemists, the circumpolar Dragon is the Ouroboros—the eternal cycle of Time encircling the unmoving center.'
  },
  {
    id: 'lyra',
    name: 'Lyra',
    latinTitle: 'The Harp of Orpheus',
    tradition: 'Orphic & Pythagorean',
    keyStar: 'Vega (Alpha Lyrae)',
    stars: [
      [65, 22],
      [68, 26],
      [64, 29],
      [69, 33],
      [65, 34]
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 4],
      [4, 3],
      [3, 1]
    ],
    lore:
      'The celestial lyre of Orpheus whose seven strings charmed stones, rivers, and the lords of Hades—placed among the stars by the Muses.',
    hiddenSecret:
      'Because of axial precession, Vega was the North Star in 12,000 BCE and will return to the polar throne in 14,000 CE.'
  },
  {
    id: 'cygnus',
    name: 'Cygnus',
    latinTitle: 'The Northern Cross',
    tradition: 'Classical & Rosicrucian',
    keyStar: 'Deneb',
    stars: [
      [75, 20],
      [75, 29],
      [75, 40],
      [67, 29],
      [83, 29]
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 1],
      [1, 4]
    ],
    lore:
      'Soaring directly along the luminous river of the Milky Way, Cygnus forms a grand celestial cross over the Great Rift—the dark dust lane called the Road of Souls.',
    hiddenSecret:
      'In Rosicrucian star-lore, Cygnus marks the heavenly Rose Cross suspended between the solar and lunar hemispheres.'
  },
  {
    id: 'taurus',
    name: 'Taurus',
    latinTitle: 'The Mithraic Bull & Pleiades',
    tradition: 'Mithraic & Mesopotamian',
    keyStar: 'Aldebaran & The Pleiades',
    stars: [
      [14, 62],
      [19, 66],
      [23, 69],
      [18, 72],
      [13, 75],
      [26, 63]
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 5]
    ],
    lore:
      'From c. 4300 to 2150 BCE, the vernal equinox rose in Taurus. The Roman Mithraic Tauroctony encodes the turning of the Great Year from the Age of the Bull to the Age of Aries.',
    hiddenSecret:
      'Aldebaran is one of the Four Royal Stars of Persia, Watcher of the East.'
  },
  {
    id: 'scorpius',
    name: 'Scorpius',
    latinTitle: 'The Gate of Antares',
    tradition: 'Mithraic & Kabbalistic',
    keyStar: 'Antares (Heart of the Scorpion)',
    stars: [
      [74, 58],
      [77, 62],
      [79, 67],
      [83, 72],
      [87, 70],
      [86, 65]
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5]
    ],
    lore:
      'Directly opposite Taurus across the ecliptic, Scorpius stands guard at the Autumnal Equinox. Its crimson heart Antares faces Aldebaran across the sky.',
    hiddenSecret:
      'In alchemy, Scorpius governs Putrefaction (Nigredo)—the necessary descent before spiritual renewal.'
  },
  {
    id: 'corvus',
    name: 'Corvus',
    latinTitle: 'The Raven of Prophecy',
    tradition: 'Norse & Delphic',
    keyStar: 'Gienah & Algorab',
    stars: [
      [53, 70],
      [59, 69],
      [60, 76],
      [54, 77]
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0]
    ],
    lore:
      'Sacred to Apollo at Delphi and echoed in Odin’s twin ravens Huginn and Muninn, Corvus perches upon the coils of Hydra beside the Cup (Crater).',
    hiddenSecret:
      'In Roman Mithraism, Corax (the Raven) is the very first degree of initiation—the winged messenger between worlds.'
  },
  {
    id: 'ophiuchus',
    name: 'Ophiuchus',
    latinTitle: 'The Serpent Bearer • Asclepius',
    tradition: 'Hermetic & Greek Medicine',
    keyStar: 'Rasalhague',
    stars: [
      [62, 46],
      [58, 53],
      [66, 53],
      [60, 61],
      [65, 61]
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 4]
    ],
    lore:
      'Standing with one foot upon Scorpius while grasping the twin halves of Serpens, Ophiuchus embodies Asclepius—the healer who learned the secret of resurrection from a serpent.',
    hiddenSecret:
      'Though the Sun passes through Ophiuchus each December, it remains the hidden 13th constellation of the ecliptic.'
  }
];
