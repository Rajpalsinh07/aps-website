"use client";

import { Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type Locale,
  localeFromPathname,
  localeInfo,
  locales,
  publishedLocales,
  showDraftLanguagesInSwitcher,
  switchLocalePath,
} from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { cn } from "@/lib/utils";

/**
 * English / ગુજરાતી / हिन्दी links. A draft language is listed when
 * `showDraftLanguagesInSwitcher` is on, or when you are already on it.
 */
export function LanguageSwitcher({
  className,
  tone = "dark",
  compactOnPhones = false,
}: {
  className?: string;
  tone?: "dark" | "light";
  /** Show "EN | ગુ | हि" below `sm` (the full names need more room). */
  compactOnPhones?: boolean;
}) {
  const pathname = usePathname();
  const current = localeFromPathname(pathname);
  const visible = locales.filter(
    (l) =>
      l === "en" ||
      l === current ||
      showDraftLanguagesInSwitcher ||
      publishedLocales[l as Exclude<Locale, "en">],
  );
  if (visible.length < 2) return null;
  return (
    <nav
      aria-label={getUi(current).language.switcherLabel}
      className={cn("flex items-center", className)}
    >
      <Languages
        className={cn(
          "mr-1.5 size-3.5",
          tone === "dark" ? "text-brand-red" : "text-slate-text",
          compactOnPhones && "max-sm:hidden",
        )}
        aria-hidden="true"
      />
      <ul className="flex items-center gap-1">
        {visible.map((l, i) => (
          <li key={l} className="flex items-center gap-1">
            {i > 0 && (
              <span aria-hidden="true" className={tone === "dark" ? "text-white/30" : "text-line"}>
                |
              </span>
            )}
            <Link
              href={switchLocalePath(pathname, l)}
              // Don't download other languages in the background on every page view.
              prefetch={false}
              lang={localeInfo[l].htmlLang}
              hrefLang={localeInfo[l].htmlLang}
              aria-current={l === current ? "true" : undefined}
              className={cn(
                "inline-flex min-h-8 items-center px-1 underline-offset-4 hover:underline",
                tone === "dark" ? "hover:text-white" : "hover:text-navy",
                l === current &&
                  (tone === "dark" ? "font-semibold text-white" : "font-semibold text-navy"),
              )}
            >
              {compactOnPhones ? (
                <>
                  {/* Visible "ગુ", read as "ગુ ગુજરાતી" (the accessible name must contain the visible text). */}
                  <span className="sm:hidden">
                    {localeInfo[l].short}
                    <span className="sr-only"> {localeInfo[l].label}</span>
                  </span>
                  <span className="max-sm:hidden">{localeInfo[l].label}</span>
                </>
              ) : (
                localeInfo[l].label
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
