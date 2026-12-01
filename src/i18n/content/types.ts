import type { DivisionId } from "@/types";

/**
 * Translated product and catalogue content for one language. Keys are the
 * ids used in `src/data/…`; anything missing falls back to English (a unit
 * test lists missing keys). Product names, division names and technical
 * terms (BOPP, PVC, FR, G-20…) stay in English on purpose.
 */
export interface ContentOverrides {
  company: { shortIntro: string; intro: string[] };
  /** Same order as `whyChoose` in src/data/company.ts. */
  whyChoose: { title: string; description: string }[];
  divisions: Record<
    DivisionId,
    {
      tagline: string;
      shortDescription: string;
      description: string[];
      seo: { title: string; description: string };
    }
  >;
  /** Category id → name. */
  categories: Record<string, string>;
  applications: Record<string, { name: string; shortDescription: string }>;
  industries: Record<string, { name: string; shortDescription: string }>;
  catalogues: Record<string, { title: string; description: string }>;
  products: Record<
    string,
    {
      shortDescription: string;
      description: string[];
      features: string[];
      benefits: string[];
      seo: { title: string; description: string };
    }
  >;
}
