export interface GutenbergSearchResult {
  id: number;
  title: string;
  authors: string[];
  textUrl: string | null;
}

/**
 * Queries the public Gutendex API (Project Gutenberg metadata) for non-commercial
 * public-domain books and locates a plain-text download URL when available.
 */
export async function searchGutenbergBooks(query: string): Promise<GutenbergSearchResult[]> {
  const url = `https://gutendex.com/books/?search=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Archive lookup returned status ${res.status}`);
  }
  const data = (await res.json()) as {
    results?: Array<{
      id: number;
      title: string;
      authors?: Array<{ name: string }>;
      formats?: Record<string, string>;
    }>;
  };

  return (data.results || []).slice(0, 8).map((item) => {
    const formats = item.formats || {};
    const textUrl =
      formats['text/plain; charset=utf-8'] ||
      formats['text/plain; charset=us-ascii'] ||
      formats['text/plain'] ||
      null;
    return {
      id: item.id,
      title: item.title,
      authors: (item.authors || []).map((a) => a.name),
      textUrl
    };
  });
}

export async function fetchGutenbergFullText(gutenbergId: number): Promise<string> {
  const metaRes = await fetch(`https://gutendex.com/books/${gutenbergId}`);
  if (!metaRes.ok) {
    throw new Error(`Unable to fetch Gutenberg #${gutenbergId}`);
  }
  const meta = (await metaRes.json()) as { formats?: Record<string, string> };
  const formats = meta.formats || {};
  const textUrl =
    formats['text/plain; charset=utf-8'] ||
    formats['text/plain; charset=us-ascii'] ||
    formats['text/plain'];

  if (!textUrl) {
    throw new Error('No plain-text edition available for this volume.');
  }

  const txtRes = await fetch(textUrl);
  if (!txtRes.ok) {
    throw new Error(`Failed to download full text (${txtRes.status})`);
  }
  return txtRes.text();
}
