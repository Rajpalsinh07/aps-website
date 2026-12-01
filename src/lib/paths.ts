/** URL builders (client-safe, no data imports). All paths end with "/" (trailingSlash). */
import type { DivisionId } from "@/types";

export const productPath = (p: { division: string; slug: string }) =>
  `/products/${p.division}/${p.slug}/`;

export const divisionPath = (id: DivisionId | string) => `/products/${id}/`;

export const applicationPath = (slug: string) => `/applications/#${slug}`;

/**
 * True when `href` is the current page or one of its ancestors. A homepage
 * ("/", "/gu/", "/hi/") only matches itself.
 */
export function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  const clean = (p: string) => (p.endsWith("/") ? p : `${p}/`);
  if (/^\/((gu|hi)\/)?$/.test(clean(href))) return clean(pathname) === clean(href);
  return clean(pathname).startsWith(clean(href));
}
