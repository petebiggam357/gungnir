import React from 'react';
import { LibraryWingId } from '../../types/gungnir';
import plateNorse from '../../assets/plates/plate-norse.jpg';
import plateAlchemical from '../../assets/plates/plate-alchemical.jpg';
import plateKabbalah from '../../assets/plates/plate-kabbalah.jpg';
import plateAstronomy from '../../assets/plates/plate-astronomy.jpg';

interface Props {
  wing: LibraryWingId;
  title: string;
}

const WING_PLATES: Record<LibraryWingId, { src: string; caption: string }> = {
  norse: {
    src: plateNorse,
    caption: 'Yggdrasil, Huginn & Muninn • Woodcut Engraving'
  },
  hermetic: {
    src: plateAlchemical,
    caption: 'Sol, Luna & Philosopher’s Alembic • Copperplate Engraving'
  },
  kabbalah: {
    src: plateKabbalah,
    caption: 'Otz Chiim — Ten Sephiroth & Twenty-Two Paths • Copperplate'
  },
  eastern: {
    src: plateAlchemical,
    caption: 'Internal Alchemy & Polarity • Classical Woodcut'
  },
  egyptian_gnostic: {
    src: plateKabbalah,
    caption: 'Aeons of Light & Emanation • Illuminated Plate'
  },
  sacred_geometry: {
    src: plateAstronomy,
    caption: 'Harmonia Macrocosmica & Celestial Spheres • Woodcut'
  }
};

/**
 * Renders antique copperplate & woodcut engravings blended directly into
 * the aged vellum page of the Illuminated Lectern Codex.
 */
export const IlluminatedPlate: React.FC<Props> = ({ wing, title }) => {
  const plate = WING_PLATES[wing];

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-[#8c6d46]/45 bg-[#eadbc0]/70 p-3 shadow-inner">
      <div className="overflow-hidden rounded-lg border border-[#6e522e]/40">
        <img
          src={plate.src}
          alt={plate.caption}
          className="h-52 w-40 object-cover mix-blend-multiply contrast-110"
        />
      </div>
      <div className="mt-2 text-center font-serif text-[11px] italic text-[#5a3e1b]">
        {plate.caption}
      </div>
      <div className="text-center text-[9px] uppercase tracking-widest text-[#7a5a2d]/80">
        {title}
      </div>
    </div>
  );
};
