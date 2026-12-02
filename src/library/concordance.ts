import { PUBLIC_DOMAIN_BOOKS } from './catalog/publicDomainBooks';
import { PublicDomainBook } from '../types/gungnir';

export interface ConcordanceHit {
  book: PublicDomainBook;
  chapterIndex: number;
  chapterTitle: string;
  snippet: string;
  matchCount: number;
}

/**
 * Full-text concordance search across all bundled public-domain books and chapters.
 */
export function searchConcordance(query: string, limit = 24): ConcordanceHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const hits: ConcordanceHit[] = [];

  for (const book of PUBLIC_DOMAIN_BOOKS) {
    book.chapters.forEach((chapter, chapterIndex) => {
      const hay = `${chapter.title}\n${chapter.content}`;
      const lower = hay.toLowerCase();
      const firstIdx = lower.indexOf(q);
      if (firstIdx === -1) return;

      let count = 0;
      let pos = firstIdx;
      while (pos !== -1) {
        count += 1;
        pos = lower.indexOf(q, pos + q.length);
      }

      const start = Math.max(0, firstIdx - 70);
      const end = Math.min(hay.length, firstIdx + q.length + 110);
      const prefix = start > 0 ? '…' : '';
      const suffix = end < hay.length ? '…' : '';
      const snippet = `${prefix}${hay.slice(start, end).replace(/\n+/g, ' ')}${suffix}`;

      hits.push({
        book,
        chapterIndex,
        chapterTitle: chapter.title,
        snippet,
        matchCount: count
      });
    });
  }

  return hits.sort((a, b) => b.matchCount - a.matchCount).slice(0, limit);
}
