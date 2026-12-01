"use client";

import { usePathname } from "next/navigation";
import { type Locale, localeFromPathname, localePath } from "@/i18n/config";
import { getUi, type UiDict } from "@/i18n/ui";

/** Current language from the URL (/gu/…, /hi/…, otherwise English). */
export function useLocale(): Locale {
  return localeFromPathname(usePathname());
}

/** Interface text, a link helper and the locale for the current page. */
export function useI18n(): { locale: Locale; t: UiDict; href: (path: string) => string } {
  const locale = useLocale();
  return { locale, t: getUi(locale), href: (path) => localePath(locale, path) };
}
