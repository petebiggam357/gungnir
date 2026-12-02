import React from 'react';
import satieImg from '../assets/composers/satie.jpg';
import beethovenImg from '../assets/composers/beethoven.jpg';
import bachImg from '../assets/composers/bach.jpg';
import chopinImg from '../assets/composers/chopin.jpg';
import debussyImg from '../assets/composers/debussy.jpg';
import mozartImg from '../assets/composers/mozart.jpg';
import vivaldiImg from '../assets/composers/vivaldi.jpg';
import tchaikovskyImg from '../assets/composers/tchaikovsky.jpg';
import schubertImg from '../assets/composers/schubert.jpg';
import lisztImg from '../assets/composers/liszt.jpg';
import rachmaninoffImg from '../assets/composers/rachmaninoff.jpg';
import saintsaensImg from '../assets/composers/saintsaens.jpg';

interface Props {
  composerId: string;
  className?: string;
}

export const COMPOSER_PORTRAITS: Record<string, { src: string; alt: string }> = {
  'satie-gymnopedie': { src: satieImg, alt: 'Erik Satie (Public Domain Portrait)' },
  'beethoven-moonlight': { src: beethovenImg, alt: 'Ludwig van Beethoven (Public Domain Portrait)' },
  'bach-cello-suite': { src: bachImg, alt: 'Johann Sebastian Bach (Public Domain Portrait)' },
  'chopin-nocturne': { src: chopinImg, alt: 'Frédéric Chopin (Public Domain Portrait)' },
  'debussy-clair-de-lune': { src: debussyImg, alt: 'Claude Debussy (Public Domain Portrait)' },
  'mozart-lacrimosa': { src: mozartImg, alt: 'Wolfgang Amadeus Mozart (Public Domain Portrait)' },
  'vivaldi-winter': { src: vivaldiImg, alt: 'Antonio Vivaldi (Public Domain Portrait)' },
  'tchaikovsky-swan-lake': { src: tchaikovskyImg, alt: 'Pyotr Ilyich Tchaikovsky (Public Domain Portrait)' },
  'schubert-serenade': { src: schubertImg, alt: 'Franz Schubert (Public Domain Portrait)' },
  'liszt-liebestraum': { src: lisztImg, alt: 'Franz Liszt (Public Domain Portrait)' },
  'rachmaninoff-prelude': { src: rachmaninoffImg, alt: 'Sergei Rachmaninoff (Public Domain Portrait)' },
  'saintsaens-danse-macabre': { src: saintsaensImg, alt: 'Camille Saint-Saëns (Public Domain Portrait)' }
};

/**
 * Renders authentic Public-Domain historical portraits of each classical composer
 * framed in an antique Victorian gilded cameo medallion.
 */
export const ComposerEtching: React.FC<Props> = ({ composerId, className = 'h-24 w-24' }) => {
  const portrait = COMPOSER_PORTRAITS[composerId] || COMPOSER_PORTRAITS['mozart-lacrimosa'];

  return (
    <div
      className={`relative overflow-hidden rounded-full border-2 border-brass/80 bg-[#1a130c] shadow-[0_4px_14px_rgba(0,0,0,0.75)] ${className}`}
    >
      <img
        src={portrait.src}
        alt={portrait.alt}
        className="h-full w-full object-cover object-top sepia-[0.22] contrast-[1.08]"
      />
      {/* Antique Cameo Inner Rim Vignette */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          boxShadow: 'inset 0 0 12px rgba(20, 12, 5, 0.72), inset 0 0 0 2px rgba(232, 196, 118, 0.4)'
        }}
      />
    </div>
  );
};
