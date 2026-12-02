import React, { useEffect, useState } from 'react';
import { Disc3, Pause, Play, RotateCw, Shuffle, Square, Volume2, X } from 'lucide-react';
import { CLASSICAL_PLAYLIST, ClassicalTrack, classicalPlayer } from './ClassicalPlayer';
import { ComposerEtching } from './ComposerEtching';
import { soundEngine } from '../audio/SoundEngine';

interface Props {
  initialInspectedTrack?: ClassicalTrack | null;
  onClose: () => void;
  onTrackStateChange?: (playing: boolean, trackTitle: string | null) => void;
}

export const GramophoneModal: React.FC<Props> = ({
  initialInspectedTrack = null,
  onClose,
  onTrackStateChange
}) => {
  const [activeTrack, setActiveTrack] = useState<ClassicalTrack | null>(
    classicalPlayer.getCurrentTrack()
  );
  const [heldTrack, setHeldTrack] = useState<ClassicalTrack | null>(initialInspectedTrack);
  const [flippedBack, setFlippedBack] = useState(false);
  const [sleeveTilt, setSleeveTilt] = useState({ rx: 0, ry: 0 });
  const [isPlaying, setIsPlaying] = useState<boolean>(classicalPlayer.isPlaying());
  const [placingId, setPlacingId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.55);
  const [crackle, setCrackle] = useState(true);
  const [progress, setProgress] = useState<number>(classicalPlayer.getProgress());

  useEffect(() => {
    const unsub = classicalPlayer.subscribe((track, playing) => {
      setActiveTrack(track);
      setIsPlaying(playing);
      onTrackStateChange?.(playing, track ? `${track.composer} — ${track.title}` : null);
    });
    const timer = window.setInterval(() => {
      setProgress(classicalPlayer.getProgress());
    }, 250);
    return () => {
      unsub();
      window.clearInterval(timer);
    };
  }, [onTrackStateChange]);

  // Tonearm sweeps realistically from outer lead-in groove (19°) to inner run-out groove (37°)
  const tonearmDeg = isPlaying ? 19 + progress * 18 : -4;

  const handlePlaceRecord = (track: ClassicalTrack) => {
    soundEngine.playClick();
    setPlacingId(track.id);
    setTimeout(() => {
      setPlacingId(null);
      setActiveTrack(track);
      classicalPlayer.setVolume(volume);
      classicalPlayer.setVinylCrackle(crackle);
      classicalPlayer.playTrack(track);
      setIsPlaying(true);
      onTrackStateChange?.(true, `${track.composer} — ${track.title}`);
    }, 340);
  };

  const handleTogglePlay = () => {
    soundEngine.playClick();
    if (!activeTrack) {
      handlePlaceRecord(CLASSICAL_PLAYLIST[0]);
      return;
    }
    const nowPlaying = classicalPlayer.togglePause();
    setIsPlaying(nowPlaying);
    onTrackStateChange?.(nowPlaying, `${activeTrack.composer} — ${activeTrack.title}`);
  };

  const handleStop = () => {
    soundEngine.playClick();
    classicalPlayer.stop();
    setIsPlaying(false);
    onTrackStateChange?.(false, null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/86 p-4 backdrop-blur-md">
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border-2 border-[#6e4d2c] bg-gradient-to-b from-[#1a120b] via-[#110c07] to-[#090705] shadow-[0_35px_100px_rgba(0,0,0,0.98)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brass/30 bg-obsidian/90 px-6 py-4">
          <div className="flex items-center gap-3">
            <Disc3 className={`h-6 w-6 text-gold ${isPlaying ? 'animate-spin' : ''}`} />
            <div>
              <div className="text-[10px] uppercase tracking-[0.26em] text-aether">
                Victorian Acoustic Phonograph • 12 Creative Commons &amp; Public-Domain Recordings
              </div>
              <h2 className="font-serif text-xl font-bold text-gold">
                The Library Gramophone &amp; Wooden Record Crate
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-brass/30 p-1.5 text-vellum hover:border-gold hover:text-gold"
            aria-label="Close Gramophone"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid flex-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
          {/* Left: Carved Wooden Record Crate OR Interactive Held Album Sleeve Inspector */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-brass">
              <span>
                {heldTrack
                  ? 'Holding Album Sleeve — Tilt to Inspect or Flip Cover'
                  : `Wooden Record Crate (${CLASSICAL_PLAYLIST.length} Shellac 78s)`}
              </span>
              {heldTrack ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setHeldTrack(null);
                    setFlippedBack(false);
                  }}
                  className="text-[11px] font-semibold text-aether hover:underline"
                >
                  ← Return Sleeve to Crate
                </button>
              ) : (
                <span className="text-[10px] italic text-vellum/60">
                  Click any record to grab &amp; inspect it
                </span>
              )}
            </div>

            {heldTrack ? (
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const nx = (e.clientX - r.left) / r.width;
                  const ny = (e.clientY - r.top) / r.height;
                  setSleeveTilt({ rx: (0.5 - ny) * 18, ry: (nx - 0.5) * 20 });
                }}
                onMouseLeave={() => setSleeveTilt({ rx: 0, ry: 0 })}
                className="flex flex-col items-center justify-center rounded-2xl border-4 border-[#4d3018] bg-gradient-to-b from-[#23150a] to-[#120b05] p-6 shadow-[inset_0_0_40px_rgba(0,0,0,0.9)]"
                style={{ perspective: '1200px' }}
              >
                {/* 3D Tiltable & Flippable Physical Album Sleeve */}
                <div
                  className="relative h-72 w-72 transition-transform duration-300 ease-out"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${sleeveTilt.rx}deg) rotateY(${
                      sleeveTilt.ry + (flippedBack ? 180 : 0)
                    }deg)`
                  }}
                >
                  {/* Glossy 78RPM Disc sandwiched INSIDE the sleeve (peeks out open edge on both front & back) */}
                  <div
                    className="pointer-events-none absolute -right-10 top-4 h-64 w-64 rounded-full border border-white/15 shadow-2xl"
                    style={{
                      background:
                        'repeating-radial-gradient(circle, #0d0d10 0px, #19191f 2px, #09090c 4px)',
                      transform: 'translateZ(0px)'
                    }}
                  />

                  {/* Front Cover (outer +Z face of jacket) */}
                  <div
                    className="book-leaf-face absolute inset-0 flex flex-col items-center justify-between rounded-md border-2 border-[#d4af5e] p-5 text-center shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
                    style={{
                      backgroundColor: heldTrack.sleeveColor,
                      transform: 'translateZ(4px)'
                    }}
                  >
                    <div className="text-[9px] font-bold uppercase tracking-[0.28em] text-gold/85">
                      Gungnir Phonograph Archive
                    </div>
                    <ComposerEtching composerId={heldTrack.id} className="h-32 w-32" />
                    <div>
                      <div className="font-serif text-lg font-bold text-gold">
                        {heldTrack.title}
                      </div>
                      <div className="font-serif text-xs italic text-vellum">
                        {heldTrack.composer}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-brass">
                        78 R.P.M. • {heldTrack.year}
                      </div>
                    </div>
                  </div>

                  {/* Back Cover (outer -Z face of jacket — Liner Notes & Archival License) */}
                  <div
                    className="book-leaf-face absolute inset-0 flex flex-col justify-between rounded-md border-2 border-[#c9a25e] bg-[#e6d5b2] p-5 text-left text-[#23180c] shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
                    style={{ transform: 'rotateY(180deg) translateZ(4px)' }}
                  >
                    <div>
                      <div className="border-b border-[#8c6d46]/50 pb-1 text-[9px] font-bold uppercase tracking-[0.24em] text-[#5a3e1b]">
                        Archival Liner Notes
                      </div>
                      <h4 className="mt-2 font-serif text-lg font-bold">{heldTrack.title}</h4>
                      <p className="font-serif text-xs italic text-[#5a3e1b]">
                        Composed by {heldTrack.composer} ({heldTrack.year})
                      </p>
                      <p className="mt-3 font-serif text-xs leading-relaxed">
                        Era: <strong>{heldTrack.era}</strong>. Pressed for the Gungnir Arcane
                        Observatory acoustic phonograph. Play on the 78 RPM brass platter for
                        authentic candlelit library ambience.
                      </p>
                    </div>
                    <div className="border-t border-[#8c6d46]/40 pt-2 text-[10px] text-[#5a3e1b]">
                      Provenance: {heldTrack.license}
                    </div>
                  </div>
                </div>

                {/* Held Album Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPageTurn();
                      setFlippedBack((v) => !v);
                    }}
                    className="flex items-center gap-1.5 rounded-lg border border-brass/50 bg-obsidian px-4 py-2 text-xs font-semibold text-parchment hover:border-gold"
                  >
                    <RotateCw className="h-3.5 w-3.5 text-brass" />
                    {flippedBack ? 'Show Front Cover' : 'Flip to Back Liner Notes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handlePlaceRecord(heldTrack);
                      setHeldTrack(null);
                      setFlippedBack(false);
                    }}
                    className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brass to-gold px-5 py-2 text-xs font-bold uppercase tracking-wider text-obsidian shadow-lg hover:brightness-110"
                  >
                    <Play className="h-3.5 w-3.5" /> Place Record on Turntable
                  </button>
                </div>
              </div>
            ) : (
            <div className="max-h-[62vh] overflow-y-auto rounded-2xl border-4 border-[#4d3018] bg-gradient-to-b from-[#23150a] to-[#120b05] p-4 shadow-[inset_0_0_40px_rgba(0,0,0,0.9)]">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {CLASSICAL_PLAYLIST.map((track) => {
                  const selected = activeTrack?.id === track.id;
                  const pulling = placingId === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playPageTurn();
                        setFlippedBack(false);
                        setHeldTrack(track);
                      }}
                      className={`group relative flex flex-col items-center rounded-[5px] border p-3 text-center shadow-[0_8px_18px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-2 hover:border-gold ${
                        selected
                          ? 'border-gold ring-1 ring-gold/70'
                          : 'border-[#5a4229]/70'
                      } ${pulling ? '-translate-y-7 scale-105 opacity-35' : ''}`}
                      style={{
                        backgroundColor: track.sleeveColor,
                        boxShadow:
                          'inset 0 0 24px rgba(0,0,0,0.55), 0 8px 18px rgba(0,0,0,0.8)'
                      }}
                    >
                      {/* Realistic Ring-Wear Impression on Aged Cardboard Sleeve */}
                      <div className="pointer-events-none absolute inset-2 rounded-full border border-white/[0.05]" />

                      {/* Glossy Shellac Disc Edge Peeking Out of Sleeve on Hover */}
                      <div
                        className="pointer-events-none absolute -top-2 left-1/2 h-5 w-24 -translate-x-1/2 rounded-t-full opacity-0 shadow-lg ring-1 ring-white/15 transition-all duration-300 group-hover:-top-4 group-hover:opacity-100"
                        style={{
                          background:
                            'conic-gradient(from 40deg, #0b0b0e, #2a2a32 20%, #09090c 45%, #24242b 70%, #0b0b0e)'
                        }}
                      />

                      {/* Authentic Historical Public-Domain Composer Portrait */}
                      <ComposerEtching
                        composerId={track.id}
                        className="h-20 w-20"
                      />

                      <div className="mt-2 font-serif text-xs font-bold leading-snug text-gold">
                        {track.title}
                      </div>
                      <div className="mt-0.5 text-[10px] text-vellum/85">
                        {track.composer}
                      </div>
                      <div className="mt-1 font-mono text-[9px] uppercase tracking-wider text-brass/80">
                        {track.year}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            )}
          </div>

          {/* Right: Museum-Grade Photorealistic Victorian Turntable & Sculpted Brass Tonearm */}
          <div className="flex flex-col items-center justify-between rounded-2xl border border-[#5c4024] bg-gradient-to-b from-[#1f150c] to-[#120c07] p-6 shadow-[inset_0_0_45px_rgba(0,0,0,0.85)] lg:col-span-5">
            <div className="text-center">
              <div className="text-[10px] uppercase tracking-[0.24em] text-brass">
                78 RPM Shellac Platter
              </div>
              <div className="mt-1 font-serif text-lg font-bold text-gold">
                {activeTrack ? activeTrack.title : 'Turntable Ready'}
              </div>
              <div className="text-xs italic text-vellum/75">
                {activeTrack
                  ? `${activeTrack.composer} • ${activeTrack.era}`
                  : 'Select a vintage sleeve from the wooden crate'}
              </div>
            </div>

            {/* Realistic Cast-Brass Turntable Deck, Glossy Shellac Disc & Sculpted Swan-Neck Tonearm */}
            <div className="relative my-4 flex h-72 w-72 items-center justify-center">
              {/* Heavy Cast-Brass Platter Rim with Knurled Metallic Sheen */}
              <div
                className="absolute inset-2 rounded-full shadow-[0_18px_45px_rgba(0,0,0,0.95)]"
                style={{
                  background:
                    'conic-gradient(from 30deg, #7d5d2b, #e8c97d 18%, #6e5023 38%, #f0d794 62%, #5e421b 82%, #7d5d2b)',
                  padding: '6px'
                }}
              >
                {/* Green Baize Felt Turntable Mat */}
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#1a3327] shadow-[inset_0_0_24px_rgba(0,0,0,0.85)]">
                  {/* Realistic Glossy 78RPM Shellac Disc */}
                  {activeTrack ? (
                    <div
                      className={`relative flex h-[93%] w-[93%] items-center justify-center rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.9)] ${
                        isPlaying ? 'animate-spin' : ''
                      }`}
                      style={{
                        animationDuration: '3.2s',
                        backgroundColor: '#09090b',
                        backgroundImage: `
                          repeating-radial-gradient(
                            circle at center,
                            rgba(255,255,255,0.03) 0px,
                            rgba(0,0,0,0.9) 1px,
                            rgba(255,255,255,0.04) 2px,
                            rgba(0,0,0,0.92) 3px
                          )
                        `
                      }}
                    >
                      {/* Anisotropic Diagonal Light Sheen on Glossy Shellac (stationary feel overlaid inside) */}
                      <div
                        className="pointer-events-none absolute inset-0 rounded-full opacity-55"
                        style={{
                          background:
                            'conic-gradient(from 15deg, transparent 0deg, rgba(255,244,214,0.22) 28deg, transparent 58deg, transparent 180deg, rgba(255,244,214,0.18) 208deg, transparent 240deg)'
                        }}
                      />

                      {/* Glossy Dead-Wax Run-Out Band */}
                      <div className="pointer-events-none absolute h-[48%] w-[48%] rounded-full border border-white/10 bg-[#0b0b0e]/75" />

                      {/* Authentic Vintage Crimson & Gold Center Record Label */}
                      <div className="relative z-10 flex h-[39%] w-[39%] flex-col items-center justify-center rounded-full border-2 border-[#d4af5e] bg-gradient-to-b from-[#6e1e26] via-[#53151b] to-[#3a0d12] p-1 text-center shadow-[inset_0_0_12px_rgba(0,0,0,0.7)]">
                        <span className="text-[6px] font-bold uppercase tracking-[0.2em] text-[#f2d388]">
                          GUNGNIR • 78 RPM
                        </span>
                        <ComposerEtching
                          composerId={activeTrack.id}
                          className="my-0.5 h-11 w-11 border border-[#e8c476]"
                        />
                        <span className="max-w-[74px] truncate font-serif text-[7px] font-bold text-[#f5dfa0]">
                          {activeTrack.composer}
                        </span>

                        {/* Machined Brass Center Spindle Pin */}
                        <div className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/80 bg-gradient-to-br from-[#fff0b8] via-[#c9a25e] to-[#5a3d14] shadow-[0_2px_4px_rgba(0,0,0,0.9)]" />
                      </div>
                    </div>
                  ) : (
                    /* Empty Green Felt Platter with Center Brass Spindle */
                    <div className="relative flex h-full w-full items-center justify-center rounded-full">
                      <div className="h-3.5 w-3.5 rounded-full border border-black/80 bg-gradient-to-br from-[#fff0b8] via-[#c9a25e] to-[#5a3d14] shadow-md" />
                    </div>
                  )}
                </div>
              </div>

              {/* Sculpted Photorealistic SVG Victorian Brass Tonearm, Gimbal & Mica Reproducer Needle */}
              <svg
                viewBox="0 0 280 280"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="brassTube" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6b4d1f" />
                    <stop offset="30%" stopColor="#f6dfa0" />
                    <stop offset="65%" stopColor="#b88d42" />
                    <stop offset="100%" stopColor="#4f3612" />
                  </linearGradient>
                  <radialGradient id="brassBase" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#fff0be" />
                    <stop offset="45%" stopColor="#c9a25e" />
                    <stop offset="100%" stopColor="#4a3312" />
                  </radialGradient>
                  <radialGradient id="micaFace" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#f5ebd1" />
                    <stop offset="55%" stopColor="#c8b38a" />
                    <stop offset="100%" stopColor="#6b5636" />
                  </radialGradient>
                  <filter id="armShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="4" dy="7" stdDeviation="4" floodColor="#000000" floodOpacity="0.72" />
                  </filter>
                </defs>

                {/* Rotating Tonearm Assembly pivoted at (240, 46) — sweeps outer → inner groove */}
                <g
                  filter="url(#armShadow)"
                  style={{
                    transformOrigin: '240px 46px',
                    transition: 'transform 450ms linear',
                    transform: `rotate(${tonearmDeg.toFixed(2)}deg)`
                  }}
                >
                  {/* Tapered Curved Swan-Neck Brass Tonearm Tube */}
                  <path
                    d="M 240 46 C 242 104, 236 146, 212 184"
                    fill="none"
                    stroke="url(#brassTube)"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                  />
                  {/* Brass Elbow Coupling Collar */}
                  <circle cx="212" cy="184" r="6.5" fill="url(#brassBase)" stroke="#3d290c" strokeWidth="1" />

                  {/* Circular Victorian Mica-Diaphragm Soundbox Reproducer Head */}
                  <g transform="translate(202, 198) rotate(28)">
                    {/* Outer Knurled Brass Reproducer Casing */}
                    <circle cx="0" cy="0" r="19" fill="url(#brassBase)" stroke="#3d290c" strokeWidth="1.5" />
                    {/* Translucent Mica Diaphragm Face */}
                    <circle cx="0" cy="0" r="13.5" fill="url(#micaFace)" stroke="#7a5a2d" strokeWidth="1" />
                    <circle cx="0" cy="0" r="7.5" fill="none" stroke="#8a6c3e" strokeWidth="0.7" />
                    {/* Stylus Bar & Brass Thumbscrew Chuck */}
                    <line x1="0" y1="0" x2="-4" y2="19" stroke="#d9b36c" strokeWidth="2.4" />
                    <circle cx="0" cy="0" r="2.6" fill="#4f3612" />
                    <circle cx="-4" cy="19" r="3" fill="url(#brassBase)" stroke="#2b1b06" strokeWidth="0.8" />
                    {/* Gleaming Steel Phonograph Needle Point touching the groove */}
                    <line x1="-5" y1="21" x2="-9" y2="29" stroke="#eef6ff" strokeWidth="1.3" strokeLinecap="round" />
                  </g>
                </g>

                {/* Stationary Turned-Brass Gimbal Pivot Pedestal */}
                <circle cx="240" cy="46" r="21" fill="url(#brassBase)" stroke="#3d290c" strokeWidth="2" />
                <circle cx="240" cy="46" r="12" fill="#2b1e0e" stroke="#e8c476" strokeWidth="1.5" />
                <circle cx="240" cy="46" r="5" fill="url(#brassBase)" />
              </svg>
            </div>

            {/* Playback & Brass Volume Controls */}
            <div className="w-full space-y-3">
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brass to-gold px-5 py-2 text-xs font-bold uppercase tracking-wider text-obsidian hover:brightness-110"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {isPlaying ? 'Lift Reproducer' : 'Drop Needle'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    classicalPlayer.playNextRandom();
                  }}
                  className="flex items-center gap-1 rounded-lg border border-brass/40 bg-void px-3 py-2 text-xs text-gold hover:border-gold"
                  title="Play next random record from the wooden crate"
                >
                  <Shuffle className="h-3.5 w-3.5" /> Next
                </button>
                <button
                  type="button"
                  onClick={handleStop}
                  className="flex items-center gap-1 rounded-lg border border-brass/40 bg-void px-3 py-2 text-xs text-parchment hover:border-gold"
                >
                  <Square className="h-3.5 w-3.5" /> Stop
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-brass/25 bg-void/80 px-3 py-2 text-xs">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-brass" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => {
                      const v = Number.parseFloat(e.target.value);
                      setVolume(v);
                      classicalPlayer.setVolume(v);
                    }}
                    className="w-24 accent-gold"
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-1.5 text-[11px] text-vellum/80">
                  <input
                    type="checkbox"
                    checked={crackle}
                    onChange={(e) => {
                      setCrackle(e.target.checked);
                      classicalPlayer.setVinylCrackle(e.target.checked);
                    }}
                    className="accent-gold"
                  />
                  78rpm Crackle
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
