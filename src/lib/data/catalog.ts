import "server-only";
import { statSync } from "node:fs";
import path from "node:path";

/**
 * Repository for divisions, categories, applications, industries and
 * catalogues. Async for the same reason as `products.ts`.
 */
import { applications, industries } from "@/data/applications";
import { catalogues } from "@/data/catalogues";
import { categories } from "@/data/categories";
import { divisions } from "@/data/divisions";
import type { Locale } from "@/i18n/config";
import {
  localizeApplication,
  localizeCatalogue,
  localizeCategory,
  localizeDivision,
  localizeIndustry,
} from "@/lib/data/localize";
import type { Application, Catalogue, Category, Division, DivisionId, Industry } from "@/types";

const bySort = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

export async function getDivisions(locale: Locale = "en"): Promise<Division[]> {
  return [...divisions].sort(bySort).map((d) => localizeDivision(d, locale));
}

export async function getDivision(
  id: string,
  locale: Locale = "en",
): Promise<Division | undefined> {
  const d = divisions.find((x) => x.id === id);
  return d && localizeDivision(d, locale);
}

export async function getCategories(
  division?: DivisionId,
  locale: Locale = "en",
): Promise<Category[]> {
  return categories
    .filter((c) => !division || c.divisionId === division)
    .sort(bySort)
    .map((c) => localizeCategory(c, locale));
}

export async function getApplications(locale: Locale = "en"): Promise<Application[]> {
  return [...applications].sort(bySort).map((a) => localizeApplication(a, locale));
}

export async function getApplicationsByIds(
  ids: string[],
  locale: Locale = "en",
): Promise<Application[]> {
  return ids
    .map((id) => applications.find((a) => a.id === id))
    .filter((a): a is Application => Boolean(a))
    .map((a) => localizeApplication(a, locale));
}

export async function getIndustries(locale: Locale = "en"): Promise<Industry[]> {
  return [...industries].sort(bySort).map((i) => localizeIndustry(i, locale));
}

/** Fill `fileSizeLabel` from the actual PDF in `public/` at build time. */
function withFileSize(c: Catalogue): Catalogue {
  if (c.fileSizeLabel) return c;
  try {
    const bytes = statSync(path.join(process.cwd(), "public", c.file)).size;
    const label =
      bytes >= 1024 * 1024
        ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
        : `${Math.round(bytes / 1024)} KB`;
    return { ...c, fileSizeLabel: `PDF, ${label}` };
  } catch {
    return { ...c, fileSizeLabel: "PDF" };
  }
}

export async function getCatalogues(locale: Locale = "en"): Promise<Catalogue[]> {
  return catalogues.map((c) => localizeCatalogue(withFileSize(c), locale));
}

export async function getCatalogue(
  id: string,
  locale: Locale = "en",
): Promise<Catalogue | undefined> {
  const c = catalogues.find((x) => x.id === id);
  return c && localizeCatalogue(withFileSize(c), locale);
}
