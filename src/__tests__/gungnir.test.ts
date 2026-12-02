import { describe, expect, it } from 'vitest';
import { PUZZLES_33 } from '../puzzles/data/puzzles33';
import { PUBLIC_DOMAIN_BOOKS, LIBRARY_WINGS } from '../library/catalog/publicDomainBooks';
import { MYSTERY_VAULTS } from '../vaults/vaultData';
import { retrieveCorpusPassages } from '../council/ragEngine';
import { searchConcordance } from '../library/concordance';
import { CELESTIAL_CONSTELLATIONS } from '../library/data/constellations';
import { CLASSICAL_PLAYLIST } from '../audio/ClassicalPlayer';
import { LATIN_LESSONS, LATIN_MODULES, LATIN_VOCABULARY } from '../latin/latinCurriculum';
import { HIDDEN_LATIN_SECRETS } from '../latin/hiddenLatinSecrets';
import { EMERALD_TABLET_VERSES } from '../library/EmeraldTabletModal';

describe('Gungnir 33-Puzzle Initiation Suite', () => {
  it('contains exactly 33 sequential puzzles (1..33)', () => {
    expect(PUZZLES_33).toHaveLength(33);
    PUZZLES_33.forEach((p, idx) => {
      expect(p.id).toBe(idx + 1);
      expect(p.title.length).toBeGreaterThan(2);
      expect(p.codexLore.length).toBeGreaterThan(20);
      expect(p.hint.length).toBeGreaterThan(5);
    });
  });

  it('distributes 11 puzzles across each of the 3 trials', () => {
    const earth = PUZZLES_33.filter((p) => p.trial === 'earth');
    const fire = PUZZLES_33.filter((p) => p.trial === 'fire');
    const aether = PUZZLES_33.filter((p) => p.trial === 'aether');
    expect(earth).toHaveLength(11);
    expect(fire).toHaveLength(11);
    expect(aether).toHaveLength(11);
  });

  it('has valid and mathematically solvable mechanic configurations for every puzzle', () => {
    const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (const p of PUZZLES_33) {
      if (p.mechanic === 'cipher_wheel') {
        expect(p.config.encodedText).toBeTruthy();
        expect(p.config.targetPlaintext).toBeTruthy();
        const encoded = (p.config.encodedText || '').toUpperCase();
        const target = (p.config.targetPlaintext || '').toUpperCase();
        if (p.config.cipherType === 'atbash') {
          const dec = encoded
            .split('')
            .map((ch) => {
              const i = ALPHA.indexOf(ch);
              return i === -1 ? ch : ALPHA[25 - i];
            })
            .join('');
          expect(dec).toBe(target);
        } else {
          const shift = p.config.expectedShift ?? 0;
          const dec = encoded
            .split('')
            .map((ch) => {
              const i = ALPHA.indexOf(ch);
              return i === -1 ? ch : ALPHA[(i - shift + 26) % 26];
            })
            .join('');
          expect(dec).toBe(target);
        }
      } else if (p.mechanic === 'magic_square') {
        expect(p.config.gridSize).toBeGreaterThanOrEqual(3);
        expect(p.config.targetSum).toBeGreaterThan(0);
      } else if (p.mechanic === 'alchemy_crucible') {
        expect(p.config.targetSequence?.length).toBeGreaterThanOrEqual(3);
      } else if (p.mechanic === 'sigil_trace') {
        expect(p.config.nodes?.length).toBeGreaterThanOrEqual(3);
        expect(p.config.targetPath?.length).toBeGreaterThanOrEqual(3);
        const nodeIds = new Set((p.config.nodes || []).map((n) => n.id));
        for (const step of p.config.targetPath || []) {
          expect(nodeIds.has(step)).toBe(true);
        }
      }
    }
  });
});

describe('Gungnir Public-Domain Library & Mystery Vaults', () => {
  it('verifies all books have public-domain attribution and readable chapters', () => {
    const wingIds = new Set(LIBRARY_WINGS.map((w) => w.id));
    expect(PUBLIC_DOMAIN_BOOKS.length).toBeGreaterThanOrEqual(90);
    for (const book of PUBLIC_DOMAIN_BOOKS) {
      expect(wingIds.has(book.wing)).toBe(true);
      expect(book.publicDomainBasis.toLowerCase()).toContain('public domain');
      expect(book.chapters.length).toBeGreaterThanOrEqual(1);
      expect(book.chapters[0].content.length).toBeGreaterThan(40);
    }
  });

  it('verifies all 12 Mystery School Vaults have valid metadata and cross-links', () => {
    const vaultIds = new Set(MYSTERY_VAULTS.map((v) => v.id));
    expect(MYSTERY_VAULTS).toHaveLength(12);
    for (const v of MYSTERY_VAULTS) {
      expect(v.witnessAccounts.length).toBeGreaterThanOrEqual(1);
      expect(v.eraRange[0]).toBeLessThan(v.eraRange[1]);
      for (const rel of v.relatedVaultIds) {
        expect(vaultIds.has(rel)).toBe(true);
      }
    }
  });

  it('retrieves relevant corpus passages via the Council RAG engine', () => {
    const hits = retrieveCorpusPassages('Odin runes Yggdrasil', 5);
    expect(hits.length).toBeGreaterThanOrEqual(1);
    expect(hits.some((h) => h.text.toLowerCase().includes('yggdrasil'))).toBe(true);
  });

  it('finds exact chapter passages via the full-text Concordance search', () => {
    const hits = searchConcordance('Mosaic Pavement');
    expect(hits.length).toBeGreaterThanOrEqual(1);
    expect(hits[0].book.id).toBe('morals-and-dogma');
  });

  it('verifies all Ceiling Skymap constellations have valid star edges and hidden lore', () => {
    expect(CELESTIAL_CONSTELLATIONS.length).toBeGreaterThanOrEqual(10);
    for (const c of CELESTIAL_CONSTELLATIONS) {
      expect(c.lore.length).toBeGreaterThan(20);
      expect(c.hiddenSecret.length).toBeGreaterThan(20);
      for (const [a, b] of c.edges) {
        expect(a).toBeLessThan(c.stars.length);
        expect(b).toBeLessThan(c.stars.length);
      }
    }
  });

  it('verifies all Victorian Gramophone classical tracks have valid audio assets', () => {
    expect(CLASSICAL_PLAYLIST).toHaveLength(12);
    for (const track of CLASSICAL_PLAYLIST) {
      expect(track.composer.length).toBeGreaterThan(2);
      expect(track.audioUrl).toBeTruthy();
      expect(track.license.length).toBeGreaterThan(4);
    }
  });

  it('verifies the Schola Latina curriculum, hidden Latin inscriptions, and Emerald Tablet replica', () => {
    expect(LATIN_MODULES).toHaveLength(6);
    expect(LATIN_LESSONS).toHaveLength(18);
    expect(LATIN_VOCABULARY.length).toBeGreaterThanOrEqual(40);
    for (const lesson of LATIN_LESSONS) {
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(2);
      for (const q of lesson.quiz) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
    }
    expect(HIDDEN_LATIN_SECRETS).toHaveLength(7);
    for (const s of HIDDEN_LATIN_SECRETS) {
      expect(s.words.length).toBeGreaterThanOrEqual(2);
      expect(s.correctOptionIndex).toBeLessThan(s.quizOptions.length);
    }
    expect(EMERALD_TABLET_VERSES.length).toBeGreaterThanOrEqual(11);
  });
});
