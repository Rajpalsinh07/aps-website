"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { publishedLocales, stripLocale, type TranslatedLocale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";

/** Shown on /gu/ and /hi/ pages until APS has reviewed the translation. */
export function DraftNotice({ locale }: { locale: TranslatedLocale }) {
  const pathname = usePathname();
  if (publishedLocales[locale]) return null;
  const t = getUi(locale).language;
  return (
    <div role="note" className="border-b border-amber-300 bg-amber-50 text-sm text-charcoal">
      <div className="container-site flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
        <Info className="size-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p className="min-w-0 flex-1">{t.draftNotice}</p>
        <Link
          href={stripLocale(pathname ?? "/")}
          lang="en"
          className="font-semibold text-navy underline underline-offset-4"
        >
          {t.englishVersion}
        </Link>
      </div>
    </div>
  );
}
