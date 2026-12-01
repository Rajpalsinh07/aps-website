import "server-only";
/**
 * Applies Gujarati / Hindi content overrides to the English data. Anything a
 * translation does not cover falls back to English, so a missing key never
 * breaks a page (tests/unit/i18n.test.ts reports gaps).
 */
import { company, whyChoose } from "@/data/company";
import type { Locale } from "@/i18n/config";
import { contentGu } from "@/i18n/content/gu";
import { contentHi } from "@/i18n/content/hi";
import type { ContentOverrides } from "@/i18n/content/types";
import type {
  Application,
  Catalogue,
  Category,
  Division,
  Feature,
  Industry,
  Product,
} from "@/types";

const content: Record<Locale, Partial<ContentOverrides>> = { en: {}, gu: contentGu, hi: contentHi };

export const localizeDivision = (d: Division, locale: Locale): Division => {
  const o = content[locale].divisions?.[d.id];
  return o ? { ...d, ...o, seo: { ...d.seo, ...o.seo } } : d;
};

export const localizeCategory = (c: Category, locale: Locale): Category => {
  const name = content[locale].categories?.[c.id];
  return name ? { ...c, name } : c;
};

export const localizeApplication = (a: Application, locale: Locale): Application => {
  const o = content[locale].applications?.[a.id];
  return o ? { ...a, ...o } : a;
};

export const localizeIndustry = (i: Industry, locale: Locale): Industry => {
  const o = content[locale].industries?.[i.id];
  return o ? { ...i, ...o } : i;
};

export const localizeCatalogue = (c: Catalogue, locale: Locale): Catalogue => {
  const o = content[locale].catalogues?.[c.id];
  return o ? { ...c, ...o } : c;
};

export const localizeProduct = (p: Product, locale: Locale): Product => {
  const o = content[locale].products?.[p.id];
  return o ? { ...p, ...o, seo: { ...p.seo, ...o.seo } } : p;
};

export function getCompany(locale: Locale = "en") {
  const o = content[locale].company;
  return o ? { ...company, ...o } : company;
}

export function getWhyChoose(locale: Locale = "en"): Feature[] {
  const o = content[locale].whyChoose;
  return whyChoose.map((f, i) => (o?.[i] ? { ...f, ...o[i] } : f));
}
