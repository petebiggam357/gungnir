import { PUBLIC_DOMAIN_BOOKS } from '../library/catalog/publicDomainBooks';
import { MYSTERY_VAULTS } from '../vaults/vaultData';

export interface CorpusPassage {
  id: string;
  sourceTitle: string;
  tradition: string;
  kind: 'book' | 'vault';
  text: string;
  score: number;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

/**
 * Retrieves top-k relevant passages across all bundled Public-Domain Books
 * and Mystery School Vaults for local LLM RAG analysis.
 */
export function retrieveCorpusPassages(query: string, topK = 4): CorpusPassage[] {
  const qTokens = new Set(tokenize(query));
  if (qTokens.size === 0) return [];

  const candidates: Omit<CorpusPassage, 'score'>[] = [];

  for (const book of PUBLIC_DOMAIN_BOOKS) {
    for (const ch of book.chapters) {
      candidates.push({
        id: `${book.id}:${ch.title}`,
        sourceTitle: `${book.title} — ${ch.title}`,
        tradition: book.tradition,
        kind: 'book',
        text: ch.content
      });
    }
  }

  for (const vault of MYSTERY_VAULTS) {
    const witnessText = vault.witnessAccounts
      .map((w) => `${w.source}: "${w.excerpt}"`)
      .join(' ');
    candidates.push({
      id: `vault:${vault.id}`,
      sourceTitle: `Vault: ${vault.name} (${vault.era})`,
      tradition: vault.tradition,
      kind: 'vault',
      text: `${vault.summary} ${vault.lineage} ${witnessText}`
    });
  }

  const scored: CorpusPassage[] = candidates.map((c) => {
    const tokens = tokenize(`${c.sourceTitle} ${c.tradition} ${c.text}`);
    let hits = 0;
    for (const t of tokens) {
      if (qTokens.has(t)) hits += 1;
    }
    const norm = Math.sqrt(tokens.length + 1);
    return { ...c, score: hits / norm };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
