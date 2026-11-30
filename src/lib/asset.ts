import { siteConfig } from "@/config/site";

/**
 * Prefix a public-folder path with the configured base path.
 *
 * Next.js prefixes `<Link>` and `_next/` assets automatically, but NOT plain
 * strings such as image `srcset`s, PDF links or JSON-LD URLs. Every reference
 * to a file in `public/` must go through this helper so the site also works
 * when hosted under a sub-path (GitHub Pages).
 */
export function asset(path: string): string {
  if (!path || /^(https?:|mailto:|tel:|data:|#)/.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.basePath}${clean}`;
}

/** Absolute URL (origin + base path) for canonicals, OG and JSON-LD. */
export function absoluteUrl(path = "/"): string {
  if (/^https?:/.test(path)) return path;
  return `${siteConfig.url}${asset(path)}`;
}
