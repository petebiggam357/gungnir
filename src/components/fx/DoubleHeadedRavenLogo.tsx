import React from 'react';
import gungnirCrestImg from '../../assets/art/gungnir-crest.png';

interface Props {
  className?: string;
  onSecretEyeClick?: () => void;
  secretAwakened?: boolean;
}

/**
 * Official Gungnir Crowned Double-Headed Raven Crest (transparent PNG)
 * with a subtle hidden secret-key hotspot over the central crown/heart.
 */
export const DoubleHeadedRavenLogo: React.FC<Props> = ({
  className = 'h-32 w-auto',
  onSecretEyeClick,
  secretAwakened = false
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={gungnirCrestImg}
        alt="Gungnir Crowned Double-Headed Raven Crest"
        className="h-full w-auto object-contain drop-shadow-[0_4px_22px_rgba(232,196,118,0.32)]"
        style={{
          filter: secretAwakened
            ? 'drop-shadow(0 0 18px rgba(88, 180, 209, 0.55))'
            : 'drop-shadow(0 4px 20px rgba(232, 196, 118, 0.3))'
        }}
      />

      {onSecretEyeClick && (
        <button
          type="button"
          onClick={onSecretEyeClick}
          aria-label="Inspect Gungnir Crest Seal"
          className="absolute left-1/2 top-[44%] h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-transparent transition hover:bg-aether/20"
        />
      )}
    </div>
  );
};
