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
import type { Application, Catalogue, Category, Division, DivisionId, Industry } from "@/types";

const bySort = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

export async function getDivisions(): Promise<Division[]> {
  return [...divisions].sort(bySort);
}

export async function getDivision(id: string): Promise<Division | undefined> {
  return divisions.find((d) => d.id === id);
}

export function isDivisionId(id: string): id is DivisionId {
  return divisions.some((d) => d.id === id);
}

export async function getCategories(division?: DivisionId): Promise<Category[]> {
  return categories.filter((c) => !division || c.divisionId === division).sort(bySort);
}

export async function getApplications(): Promise<Application[]> {
  return [...applications].sort(bySort);
}

export async function getApplicationsByIds(ids: string[]): Promise<Application[]> {
  return ids
    .map((id) => applications.find((a) => a.id === id))
    .filter((a): a is Application => Boolean(a));
}

export async function getIndustries(): Promise<Industry[]> {
  return [...industries].sort(bySort);
}

/** Fill `fileSizeLabel` from the actual PDF in `public/` at build time. */
function withFileSize(c: Catalogue): Catalogue {
  if (c.fileSizeLabel) return c;
  try {
    const bytes = statSync(path.join(process.cwd(), "public", c.file)).size;
    const label = bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
    return { ...c, fileSizeLabel: `PDF, ${label}` };
  } catch {
    return { ...c, fileSizeLabel: "PDF" };
  }
}

export async function getCatalogues(): Promise<Catalogue[]> {
  return catalogues.map(withFileSize);
}

export async function getCatalogue(id: string): Promise<Catalogue | undefined> {
  const c = catalogues.find((x) => x.id === id);
  return c && withFileSize(c);
}

