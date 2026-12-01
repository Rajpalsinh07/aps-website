/**
 * Product repository.
 *
 * Every function is async even though the data is static today. When the
 * data moves to a CMS or API, only this module changes; pages and components
 * keep calling the same functions.
 */
import { enterprisesProducts } from "@/data/products/enterprises";
import { industriesProducts } from "@/data/products/industries";
import type { Locale } from "@/i18n/config";
import { localizeProduct } from "@/lib/data/localize";
import type { DivisionId, Product } from "@/types";

const allProducts: Product[] = [...enterprisesProducts, ...industriesProducts];

const published = (locale: Locale = "en") =>
  allProducts
    .filter((p) => p.status === "published")
    .sort((a, b) =>
      a.division === b.division ? a.sortOrder - b.sortOrder : a.division.localeCompare(b.division),
    )
    .map((p) => localizeProduct(p, locale));

export async function getAllProducts(locale: Locale = "en"): Promise<Product[]> {
  return published(locale);
}

export async function getProductsByDivision(
  division: DivisionId,
  locale: Locale = "en",
): Promise<Product[]> {
  return published(locale).filter((p) => p.division === division);
}

export async function getProduct(
  division: string,
  slug: string,
  locale: Locale = "en",
): Promise<Product | undefined> {
  return published(locale).find((p) => p.division === division && p.slug === slug);
}

export async function getProductById(
  id: string,
  locale: Locale = "en",
): Promise<Product | undefined> {
  return published(locale).find((p) => p.id === id);
}

export async function getFeaturedProducts(limit = 8, locale: Locale = "en"): Promise<Product[]> {
  // Alternate divisions so the homepage shows both ranges evenly.
  const featured = published(locale).filter((p) => p.featured);
  const a = featured.filter((p) => p.division === "aps-enterprises");
  const b = featured.filter((p) => p.division === "aps-industries");
  const mixed: Product[] = [];
  for (let i = 0; mixed.length < limit && (i < a.length || i < b.length); i++) {
    if (a[i]) mixed.push(a[i]);
    if (b[i] && mixed.length < limit) mixed.push(b[i]);
  }
  return mixed;
}

/** Explicit related ids first, then same-category, then same-division products. */
export async function getRelatedProducts(
  product: Product,
  limit = 4,
  locale: Locale = "en",
): Promise<Product[]> {
  const pool = published(locale).filter((p) => p.id !== product.id);
  const picked: Product[] = [];
  const add = (p?: Product) => {
    if (p && !picked.some((x) => x.id === p.id) && picked.length < limit) picked.push(p);
  };
  product.relatedProductIds.forEach((id) => add(pool.find((p) => p.id === id)));
  pool.filter((p) => p.category === product.category).forEach(add);
  pool.filter((p) => p.division === product.division).forEach(add);
  return picked;
}

export async function getProductsForApplication(applicationId: string): Promise<Product[]> {
  return published().filter((p) => p.applications.includes(applicationId));
}

export async function getProductStaticParams(): Promise<{ division: string; slug: string }[]> {
  return published().map((p) => ({ division: p.division, slug: p.slug }));
}
