import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/layout/site-chrome";
import { SiteFooter } from "@/components/layout/site-footer";
import { DraftNotice } from "@/components/shared/draft-notice";
import { isTranslatedLocale, localeInfo, translatedLocales } from "@/i18n/config";

/**
 * Gujarati (/gu/…) and Hindi (/hi/…) versions of the pages dealers use most.
 * `lang` on the wrapper marks the language for screen readers and fonts; the
 * root layout's inline script also sets <html lang> before paint.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return translatedLocales.map((lang) => ({ lang }));
}

export default async function LanguageLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isTranslatedLocale(lang)) notFound();
  return (
    <div lang={localeInfo[lang].htmlLang} className="contents">
      <SiteChrome locale={lang} />
      <DraftNotice locale={lang} />
      {children}
      <SiteFooter locale={lang} />
    </div>
  );
}
