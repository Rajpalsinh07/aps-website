/**
 * Lightweight, serialisable navigation data for client components (mega menu,
 * mobile menu, search). Built at build time from the repositories.
 */
import { getCategories, getDivisions } from "@/lib/data/catalog";
import { getAllProducts } from "@/lib/data/products";
import { asset } from "@/lib/asset";
import { imageUrl } from "@/lib/images";
import { divisionPath, productPath } from "@/lib/paths";
import { type Locale, localePath } from "@/i18n/config";
import type { DivisionId } from "@/types";

export interface NavProduct {
  id: string;
  slug: string;
  name: string;
  href: string;
  division: DivisionId;
  divisionName: string;
  category: string;
  categoryName: string;
  shortDescription: string;
  keywords: string[];
  /** Small WebP thumbnail URL (base path applied) or null. */
  thumb: string | null;
}

export interface NavDivision {
  id: DivisionId;
  name: string;
  tagline: string;
  href: string;
  accent: "red" | "navy";
  logo: string | null;
  logoAlt: string;
}

export interface NavigationData {
  divisions: NavDivision[];
  products: NavProduct[];
}

/** Navigation data in one language; hrefs point at that language's pages. */
export async function getNavigationData(locale: Locale = "en"): Promise<NavigationData> {
  const [divisions, products, categories] = await Promise.all([
    getDivisions(locale),
    getAllProducts(locale),
    getCategories(undefined, locale),
  ]);
  const thumb = (src: string) => {
    const url = imageUrl(src, 160);
    return url ? asset(url) : null;
  };
  return {
    divisions: divisions.map((d) => ({
      id: d.id,
      name: d.name,
      tagline: d.tagline,
      href: localePath(locale, divisionPath(d.id)),
      accent: d.accent,
      logo: (() => {
        const url = imageUrl(d.logo.src, 320);
        return url ? asset(url) : null;
      })(),
      logoAlt: d.logo.alt,
    })),
    products: products.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      href: localePath(locale, productPath(p)),
      division: p.division,
      divisionName: divisions.find((d) => d.id === p.division)?.name ?? "",
      category: p.category,
      categoryName: categories.find((c) => c.id === p.category)?.name ?? "",
      shortDescription: p.shortDescription,
      keywords: p.keywords,
      thumb: thumb(p.featuredImage.src),
    })),
  };
}
