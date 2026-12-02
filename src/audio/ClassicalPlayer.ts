import satieAudio from '../assets/audio/satie-gymnopedie.ogg';
import beethovenAudio from '../assets/audio/beethoven-moonlight.ogg';
import bachAudio from '../assets/audio/bach-cello-suite.ogg';
import chopinAudio from '../assets/audio/chopin-nocturne.ogg';
import debussyAudio from '../assets/audio/debussy-clair-de-lune.ogg';
import mozartAudio from '../assets/audio/mozart-lacrimosa.ogg';
import vivaldiAudio from '../assets/audio/vivaldi-winter.ogg';
import tchaikovskyAudio from '../assets/audio/tchaikovsky-swan-lake.ogg';
import schubertAudio from '../assets/audio/schubert-serenade.ogg';
import lisztAudio from '../assets/audio/liszt-liebestraum.ogg';
import rachmaninoffAudio from '../assets/audio/rachmaninoff-prelude.ogg';
import saintsaensAudio from '../assets/audio/saintsaens-danse-macabre.ogg';

export interface ClassicalTrack {
  id: string;
  composer: string;
  title: string;
  year: string;
  era: string;
  license: string;
  sleeveColor: string;
  audioUrl: string;
}

export const CLASSICAL_PLAYLIST: ClassicalTrack[] = [
  {
    id: 'satie-gymnopedie',
    composer: 'Erik Satie',
    title: 'Gymnopédie No. 1',
    year: '1888',
    era: 'Fin-de-Siècle Paris',
    license: 'Public Domain (Wikimedia Commons)',
    sleeveColor: '#2d332c',
    audioUrl: satieAudio
  },
  {
    id: 'beethoven-moonlight',
    composer: 'Ludwig van Beethoven',
    title: 'Moonlight Sonata',
    year: '1801',
    era: 'Classical / Early Romantic',
    license: 'CC BY-SA 4.0 (Wikimedia Commons)',
    sleeveColor: '#1f2534',
    audioUrl: beethovenAudio
  },
  {
    id: 'bach-cello-suite',
    composer: 'Johann Sebastian Bach',
    title: 'Cello Suite No. 1 in G (Prelude)',
    year: 'c. 1720',
    era: 'High Baroque',
    license: 'CC BY-SA 3.0 — John Michel (Wikimedia Commons)',
    sleeveColor: '#3a2518',
    audioUrl: bachAudio
  },
  {
    id: 'chopin-nocturne',
    composer: 'Frédéric Chopin',
    title: 'Nocturne in E♭ Major, Op. 9 No. 2',
    year: '1832',
    era: 'Romantic Salon',
    license: 'CC0 Public Domain (Wikimedia Commons)',
    sleeveColor: '#3d1e29',
    audioUrl: chopinAudio
  },
  {
    id: 'debussy-clair-de-lune',
    composer: 'Claude Debussy',
    title: 'Clair de Lune',
    year: '1905',
    era: 'Impressionist Era',
    license: 'CC BY-SA 4.0 (Wikimedia Commons)',
    sleeveColor: '#1d2f3a',
    audioUrl: debussyAudio
  },
  {
    id: 'mozart-lacrimosa',
    composer: 'Wolfgang Amadeus Mozart',
    title: 'Requiem: Lacrimosa',
    year: '1791',
    era: 'Viennese Classical (1956 Vienna Phil.)',
    license: 'Public Domain (Wikimedia Commons)',
    sleeveColor: '#2d2336',
    audioUrl: mozartAudio
  },
  {
    id: 'vivaldi-winter',
    composer: 'Antonio Vivaldi',
    title: 'The Four Seasons (Adagio)',
    year: '1725',
    era: 'Italian Baroque',
    license: 'CC BY-SA 4.0 — John Harrison (Wikimedia Commons)',
    sleeveColor: '#1f3338',
    audioUrl: vivaldiAudio
  },
  {
    id: 'tchaikovsky-swan-lake',
    composer: 'Pyotr Ilyich Tchaikovsky',
    title: 'Swan Lake (Act III)',
    year: '1877',
    era: 'Russian Romantic',
    license: 'Public Domain (Wikimedia Commons)',
    sleeveColor: '#24233b',
    audioUrl: tchaikovskyAudio
  },
  {
    id: 'schubert-serenade',
    composer: 'Franz Schubert',
    title: 'Ständchen (Serenade, D. 957)',
    year: '1828',
    era: 'Viennese Romantic',
    license: 'CC BY-SA 4.0 (Wikimedia Commons)',
    sleeveColor: '#382a1d',
    audioUrl: schubertAudio
  },
  {
    id: 'liszt-liebestraum',
    composer: 'Franz Liszt',
    title: 'Liebestraum No. 3 in A♭ Major',
    year: '1850',
    era: 'High Romantic',
    license: 'CC BY-SA 2.0 (Wikimedia Commons)',
    sleeveColor: '#3d2226',
    audioUrl: lisztAudio
  },
  {
    id: 'rachmaninoff-prelude',
    composer: 'Sergei Rachmaninoff',
    title: 'Prelude in C♯ Minor, Op. 3 No. 2',
    year: '1892',
    era: 'Late Romantic (Composer Recording)',
    license: 'Public Domain (Wikimedia Commons)',
    sleeveColor: '#1e242c',
    audioUrl: rachmaninoffAudio
  },
  {
    id: 'saintsaens-danse-macabre',
    composer: 'Camille Saint-Saëns',
    title: 'Danse Macabre, Op. 40',
    year: '1874',
    era: 'French Romantic Symphonic',
    license: 'CC BY 3.0 US (Wikimedia Commons)',
    sleeveColor: '#331c24',
    audioUrl: saintsaensAudio
  }
];

type PlayerListener = (track: ClassicalTrack | null, playing: boolean) => void;

class ClassicalPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private crackleNode: AudioBufferSourceNode | null = null;
  private crackleGain: GainNode | null = null;
  private currentTrack: ClassicalTrack | null = null;
  private playedIds = new Set<string>();
  private listeners = new Set<PlayerListener>();
  private playing = false;
  private volume = 0.55;
  private vinylCrackle = true;

  public subscribe(listener: PlayerListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn(this.currentTrack, this.playing));
  }

  public getProgress(): number {
    if (!this.audioEl || !this.audioEl.duration || Number.isNaN(this.audioEl.duration)) {
      return 0;
    }
    return Math.max(0, Math.min(1, this.audioEl.currentTime / this.audioEl.duration));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public getCurrentTrack(): ClassicalTrack | null {
    return this.currentTrack;
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
    if (this.crackleGain && this.ctx) {
      this.crackleGain.gain.setTargetAtTime(
        this.playing && this.vinylCrackle ? this.volume * 0.032 : 0,
        this.ctx.currentTime,
        0.1
      );
    }
  }

  public setVinylCrackle(enabled: boolean): void {
    this.vinylCrackle = enabled;
    if (this.crackleGain && this.ctx) {
      this.crackleGain.gain.setTargetAtTime(
        this.playing && enabled ? this.volume * 0.032 : 0,
        this.ctx.currentTime,
        0.1
      );
    }
  }

  private startCrackle(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.crackleNode) return;

    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const pop = Math.random() > 0.9993 ? (Math.random() - 0.5) * 0.55 : 0;
      data[i] = (Math.random() * 2 - 1) * 0.035 + pop;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2600;

    const gain = ctx.createGain();
    gain.gain.value = this.vinylCrackle ? this.volume * 0.032 : 0;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    this.crackleNode = src;
    this.crackleGain = gain;
  }

  private stopCrackle(): void {
    if (this.crackleNode) {
      try {
        this.crackleNode.stop();
      } catch {
        // Ignore
      }
      this.crackleNode.disconnect();
      this.crackleNode = null;
      this.crackleGain = null;
    }
  }

  public playTrack(track: ClassicalTrack): void {
    this.stop(false);
    this.currentTrack = track;
    this.playedIds.add(track.id);
    if (typeof Audio === 'undefined') return;

    const el = new Audio(track.audioUrl);
    el.loop = false;
    el.volume = this.volume;
    el.onended = () => {
      this.playNextRandom();
    };
    this.audioEl = el;
    this.playing = true;
    this.startCrackle();
    this.emit();
    void el.play().catch(() => {
      // Autoplay fallback handled by user interaction
    });
  }

  public playNextRandom(): void {
    let pool = CLASSICAL_PLAYLIST.filter((t) => !this.playedIds.has(t.id));
    if (pool.length === 0) {
      this.playedIds.clear();
      pool = CLASSICAL_PLAYLIST.filter((t) => t.id !== this.currentTrack?.id);
    }
    const next = pool[Math.floor(Math.random() * pool.length)] || CLASSICAL_PLAYLIST[0];
    this.playTrack(next);
  }

  public togglePause(): boolean {
    if (!this.currentTrack || !this.audioEl) return false;
    if (this.playing) {
      this.audioEl.pause();
      this.playing = false;
      this.stopCrackle();
    } else {
      void this.audioEl.play().catch(() => {});
      this.playing = true;
      this.startCrackle();
    }
    this.emit();
    return this.playing;
  }

  public stop(notify = true): void {
    this.playing = false;
    if (this.audioEl) {
      this.audioEl.onended = null;
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    this.stopCrackle();
    if (notify) this.emit();
  }
}

export const classicalPlayer = new ClassicalPlayer();
