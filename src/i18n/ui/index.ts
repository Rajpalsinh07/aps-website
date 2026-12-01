import type { DictShape, Locale } from "@/i18n/config";
import { uiEn } from "@/i18n/ui/en";
import { uiGu } from "@/i18n/ui/gu";
import { uiHi } from "@/i18n/ui/hi";

export type UiDict = DictShape<typeof uiEn>;

/** All three are small; client components pick one by the URL. */
const dictionaries: Record<Locale, UiDict> = { en: uiEn, gu: uiGu, hi: uiHi };

export const getUi = (locale: Locale): UiDict => dictionaries[locale];
