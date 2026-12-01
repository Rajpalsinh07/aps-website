import "server-only";
import type { DictShape, Locale } from "@/i18n/config";
import { pagesEn } from "@/i18n/pages/en";
import { pagesGu } from "@/i18n/pages/gu";
import { pagesHi } from "@/i18n/pages/hi";

export type PagesDict = DictShape<typeof pagesEn>;

const dictionaries: Record<Locale, PagesDict> = { en: pagesEn, gu: pagesGu, hi: pagesHi };

export const getPages = (locale: Locale): PagesDict => dictionaries[locale];
