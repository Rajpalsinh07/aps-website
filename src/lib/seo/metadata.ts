import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  type Locale,
  isLocalizedPath,
  localeInfo,
  localePath,
  publishedLocales,
  translatedLocales,
} from "@/i18n/config";
import { absoluteUrl } from "@/lib/asset";

interface BuildMetadataInput {
  title: string;
  description: string;
  /** Site path with trailing slash and no language prefix, e.g. "/about/". */
  path: string;
  /** Language of this page; the canonical URL gets the /gu or /hi prefix. */
  locale?: Locale;
  /** Public path of a 1200×630 image, e.g. "/images/og/products/foam-tape.jpg". */
  image?: string;
  /** Use the title as-is (no " | APS …" suffix), e.g. for the homepage. */
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

/** Unique title, description, canonical, Open Graph and Twitter tags per page. */
export function buildMetadata({
  title,
  description,
  path,
  image = siteConfig.defaultOgImage,
  absoluteTitle = false,
  noIndex = false,
  locale = "en",
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  // Draft translations are reviewable at their URL but kept out of search.
  const draft = locale !== "en" && !publishedLocales[locale];
  // hreflang links between published language versions of the same page.
  const live = translatedLocales.filter((l) => publishedLocales[l]);
  const languages =
    isLocalizedPath(path) && live.length > 0 && !draft
      ? Object.fromEntries([
          [localeInfo.en.htmlLang, absoluteUrl(path)],
          ...live.map((l) => [localeInfo[l].htmlLang, absoluteUrl(localePath(l, path))]),
          ["x-default", absoluteUrl(path)],
        ])
      : undefined;
  const ogImage = absoluteUrl(image);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, ...(languages && { languages }) },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: locale === "en" ? siteConfig.locale : localeInfo[locale].htmlLang.replace("-", "_"),
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    ...((noIndex || draft) && { robots: { index: false, follow: true } }),
  };
}
