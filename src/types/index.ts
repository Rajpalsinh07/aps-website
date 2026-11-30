/**
 * Domain types for the APS website.
 *
 * All business content lives in `src/data/*` and is read through the async
 * repository functions in `src/lib/data/*`. Pages never import data files
 * directly, so the data source can later move to a CMS or API without
 * touching page components.
 */

export type DivisionId = "aps-enterprises" | "aps-industries";

/** Drafts are excluded from routes, sitemap, search and listings. */
export type PublishStatus = "draft" | "published";

/**
 * - `approved`     real photograph approved by APS
 * - `illustrative` AI-generated visual approved by APS (30 Nov 2026). Shown
 *                  without a caption (owner decision, 30 Nov 2026); the status
 *                  marks which images to replace with real photos later
 * - `placeholder`  temporary image, rendered with an "Image coming soon" label
 */
export type ImageStatus = "approved" | "illustrative" | "placeholder";

export interface ImageAsset {
  /**
   * Logical image key without extension, e.g. `/images/products/masking-tape/main`.
   * The source file lives in `assets/images/products/masking-tape/main.png`;
   * `npm run images` writes AVIF/WebP variants to `public/images/...` and
   * records intrinsic dimensions in `src/data/generated/image-manifest.json`.
   * Empty string is allowed only for `placeholder` images.
   */
  src: string;
  alt: string;
  status: ImageStatus;
  /** Optional explicit dimensions (e.g. for remote images from a future API). */
  width?: number;
  height?: number;
}

export interface SeoMeta {
  title: string;
  description: string;
  ogImage?: string;
}

export interface Division {
  id: DivisionId;
  slug: DivisionId;
  name: string;
  shortName: string;
  tagline: string;
  shortDescription: string;
  description: string[];
  logo: ImageAsset;
  heroImage: ImageAsset;
  accent: "red" | "navy";
  catalogueId: string;
  sortOrder: number;
  seo: SeoMeta;
}

/** Lucide icon names used by categories/features; resolved in `components/shared/icon.tsx`. */
export type IconName =
  | "package"
  | "paintbrush"
  | "layers"
  | "shield-alert"
  | "zap"
  | "box"
  | "plug"
  | "lightbulb"
  | "cable"
  | "square-stack"
  | "wrench"
  | "warehouse"
  | "truck"
  | "building-2"
  | "car"
  | "factory"
  | "home"
  | "handshake"
  | "badge-check"
  | "headset"
  | "boxes"
  | "sparkles";

export interface Category {
  id: string;
  divisionId: DivisionId;
  name: string;
  icon: IconName;
  sortOrder: number;
}

export interface Specification {
  label: string;
  value: string;
  /** Where the value was confirmed. Unconfirmed specs must not be added at all. */
  source: "catalogue" | "client-confirmed";
}

export interface Variant {
  name: string;
  /** CSS colour for a swatch, when the variant is a colour. */
  swatch?: string;
  image?: ImageAsset;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  division: DivisionId;
  category: string;
  status: PublishStatus;
  sortOrder: number;
  /** One line, shown on cards and as the product tagline. */
  shortDescription: string;
  /** Plain-text paragraphs. Never raw HTML. */
  description: string[];
  featuredImage: ImageAsset;
  gallery: ImageAsset[];
  features: string[];
  benefits: string[];
  /** Only confirmed values. Empty → the specifications section is hidden. */
  specifications: Specification[];
  /** Only confirmed colours. Empty → hidden. */
  colours: Variant[];
  /** Only confirmed sizes. Empty → hidden. */
  sizes: string[];
  /** Application ids (see `src/data/applications.ts`). */
  applications: string[];
  relatedProductIds: string[];
  /** Search terms; never rendered as visible keyword lists. */
  keywords: string[];
  featured: boolean;
  seo: SeoMeta;
}

/** A use case (e.g. carton sealing) that products link to. */
export interface Application {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  image: ImageAsset;
  icon: IconName;
  sortOrder: number;
}

/** A broad industry/sector card for the homepage, grouping applications. */
export interface Industry {
  id: string;
  name: string;
  shortDescription: string;
  image: ImageAsset;
  icon: IconName;
  applicationIds: string[];
  sortOrder: number;
}

export interface Catalogue {
  id: string;
  divisionId: DivisionId;
  title: string;
  description: string;
  cover: ImageAsset;
  /** Path under `public/`, e.g. `/catalogues/aps-enterprises-catalogue.pdf`. */
  file: string;
  fileSizeLabel: string;
  pages: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: IconName;
}
