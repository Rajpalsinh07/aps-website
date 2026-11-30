/**
 * Client-safe product search. With ~15 products a normalised token match is
 * fast and predictable; no fuzzy-search dependency is needed.
 */

export interface SearchableProduct {
  id: string;
  name: string;
  division: string;
  divisionName: string;
  category: string;
  categoryName: string;
  shortDescription: string;
  keywords: string[];
}

export function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function haystack(p: SearchableProduct): string {
  return normalise(
    [p.name, p.divisionName, p.categoryName, p.shortDescription, ...p.keywords].join(" "),
  );
}

/** Every query token must appear (as a word prefix) somewhere in the product text. */
export function searchProducts<T extends SearchableProduct>(query: string, products: T[]): T[] {
  const tokens = normalise(query).split(" ").filter(Boolean);
  if (tokens.length === 0) return products;
  const scored = products
    .map((p) => {
      const text = haystack(p);
      const words = text.split(" ");
      const name = normalise(p.name);
      let score = 0;
      for (const t of tokens) {
        if (!words.some((w) => w.startsWith(t)) && !text.includes(t)) return null;
        if (name.includes(t)) score += 2;
        else score += 1;
      }
      return { p, score };
    })
    .filter((x): x is { p: T; score: number } => x !== null);
  return scored.sort((a, b) => b.score - a.score).map((x) => x.p);
}
