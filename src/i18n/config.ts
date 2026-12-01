/**
 * Languages. English lives at the existing URLs; Gujarati and Hindi live
 * under /gu/… and /hi/… for the pages dealers use most (see LOCALIZED_PATHS).
 * Everything here is client-safe (no data imports).
 */

export const locales = ["en", "gu", "hi"] as const;
export type Locale = (typeof locales)[number];
export type TranslatedLocale = Exclude<Locale, "en">;
export const translatedLocales = ["gu", "hi"] as const satisfies readonly TranslatedLocale[];

export const localeInfo: Record<
  Locale,
  { label: string; short: string; english: string; htmlLang: string }
> = {
  en: { label: "English", short: "EN", english: "English", htmlLang: "en-IN" },
  gu: { label: "ગુજરાતી", short: "ગુ", english: "Gujarati", htmlLang: "gu-IN" },
  hi: { label: "हिन्दी", short: "हि", english: "Hindi", htmlLang: "hi-IN" },
};

/**
 * Draft switch. While a language is `false` its pages are still built (so APS
 * can review them at /gu/… and /hi/…), but they are `noindex`, left out of the
 * sitemap, show a "draft" notice, and get no hreflang links.
 * Set to `true` once a native speaker at APS has checked the wording.
 */
export const publishedLocales: Record<TranslatedLocale, boolean> = {
  gu: false,
  hi: false,
};

/**
 * Show the English / ગુજરાતી / हिन्दी switcher on every page, drafts included.
 * Draft pages keep their notice and `noindex`; this only makes them reachable.
 * Set to `false` to show draft languages only to someone already on a draft page.
 */
export const showDraftLanguagesInSwitcher = true;

export const isTranslatedLocale = (v: string): v is TranslatedLocale =>
  (translatedLocales as readonly string[]).includes(v);

/** Path prefixes that have Gujarati and Hindi versions. "/" matches only the homepage. */
const LOCALIZED_PATHS = ["/products/", "/become-a-dealer/", "/contact/"];

/** True when `path` (no locale prefix, no base path) has a translated version. */
export function isLocalizedPath(path: string): boolean {
  const clean = path.split(/[?#]/)[0] || "/";
  return clean === "/" || LOCALIZED_PATHS.some((p) => clean.startsWith(p));
}

/** Locale of a router pathname such as "/gu/products/" ("en" when there is no prefix). */
export function localeFromPathname(pathname: string | null | undefined): Locale {
  const m = pathname?.match(/^\/(gu|hi)(?:\/|$)/);
  return m ? (m[1] as Locale) : "en";
}

/** "/gu/products/" → "/products/"; English paths are returned unchanged. */
export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/(gu|hi)(?=\/|$)/, "") || "/";
}

/**
 * Link target for `path` in `locale`: translated pages get the /gu or /hi
 * prefix; pages without a translation (About, Applications, legal…) stay English.
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en" || !isLocalizedPath(path)) return path;
  return `/${locale}${path}`;
}

/** Where the language switcher sends a visitor who is on `pathname`. */
export function switchLocalePath(pathname: string | null, target: Locale): string {
  const base = stripLocale(pathname ?? "/");
  if (target === "en") return base;
  return isLocalizedPath(base) ? `/${target}${base}` : `/${target}/`;
}

/** Replace `{name}` placeholders: fmt("Showing {n} of {total}", { n: 3, total: 15 }). */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}

/** Widens a dictionary literal so translations must have the same shape, with any strings. */
export type DictShape<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? DictShape<U>[]
    : { [K in keyof T]: DictShape<T[K]> };
