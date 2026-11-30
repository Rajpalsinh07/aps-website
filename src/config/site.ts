/**
 * Site-wide configuration. Values that change per deployment come from
 * `NEXT_PUBLIC_*` environment variables (see `.env.example`).
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

export const siteConfig = {
  /** Brand name used in titles and schema. */
  name: "APS",
  legalName: "APS",
  /** Default <title> suffix and OG site name. */
  titleSuffix: "APS – Adhesive Tapes & Electrical Accessories, Ahmedabad",
  description:
    "APS manufactures adhesive tapes, packaging solutions and electrical accessories in Ahmedabad, Gujarat. Explore APS Enterprises and APS Industries products and send a wholesale enquiry.",
  /** Absolute origin without trailing slash, e.g. https://www.aps.example */
  url: rawUrl.replace(/\/$/, ""),
  /** Sub-path when hosted under a folder (GitHub Pages). Empty otherwise. */
  basePath: (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, ""),
  locale: "en_IN",
  /** Google Search Console HTML-tag verification token (optional). */
  googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  /** When true, robots.txt disallows everything (preview/staging builds). */
  noIndex: process.env.NEXT_PUBLIC_NO_INDEX === "true",
  defaultOgImage: "/images/og/aps-default.jpg",
  /** Date the content last changed (sitemap <lastmod>). Update when copy or products change. */
  contentUpdated: "2026-11-30",
} as const;

export type SiteConfig = typeof siteConfig;
