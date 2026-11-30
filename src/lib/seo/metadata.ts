import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/asset";

interface BuildMetadataInput {
  title: string;
  description: string;
  /** Site path with trailing slash, e.g. "/about/". */
  path: string;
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
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}
