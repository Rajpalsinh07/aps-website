// Required by `output: "export"`: written once at build time.
export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { localePath, publishedLocales, translatedLocales } from "@/i18n/config";
import { absoluteUrl } from "@/lib/asset";
import { getDivisions } from "@/lib/data/catalog";
import { getAllProducts } from "@/lib/data/products";
import { imageUrl } from "@/lib/images";
import { divisionPath, productPath } from "@/lib/paths";

/**
 * /sitemap.xml – every public page. Product entries list their images for
 * Google Images. Gujarati / Hindi pages are added once that language is
 * published (see `publishedLocales`); drafts stay out.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [divisions, products] = await Promise.all([getDivisions(), getAllProducts()]);
  const lastModified = siteConfig.contentUpdated;
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified,
    priority,
  });

  const english: MetadataRoute.Sitemap = [
    page("/", 1),
    page("/products/", 0.9),
    ...divisions.map((d) => page(divisionPath(d.id), 0.9)),
    ...products.map((p) => ({
      ...page(productPath(p), 0.8),
      images: [p.featuredImage, ...p.gallery]
        .map((img) => imageUrl(img.src))
        .filter((u): u is string => Boolean(u))
        .map((u) => absoluteUrl(u)),
    })),
    page("/applications/", 0.7),
    page("/catalogues/", 0.7),
    page("/about/", 0.6),
    page("/become-a-dealer/", 0.6),
    page("/contact/", 0.6),
    page("/privacy-policy/", 0.2),
    page("/terms-and-conditions/", 0.2),
  ];

  const translated = translatedLocales
    .filter((l) => publishedLocales[l])
    .flatMap((l) => [
      page(localePath(l, "/"), 0.7),
      page(localePath(l, "/products/"), 0.6),
      ...divisions.map((d) => page(localePath(l, divisionPath(d.id)), 0.6)),
      ...products.map((p) => page(localePath(l, productPath(p)), 0.5)),
      page(localePath(l, "/become-a-dealer/"), 0.6),
      page(localePath(l, "/contact/"), 0.5),
    ]);

  return [...english, ...translated];
}
