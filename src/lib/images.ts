import manifest from "@/data/generated/image-manifest.json";
import type { ImageAsset } from "@/types";
import { asset } from "@/lib/asset";

export interface ManifestEntry {
  width: number;
  height: number;
  widths: number[];
}

const entries = manifest as Record<string, ManifestEntry>;

export function getImageEntry(src: string): ManifestEntry | undefined {
  return entries[src];
}

export interface ResolvedImage {
  alt: string;
  status: ImageAsset["status"];
  width: number;
  height: number;
  /** Largest WebP, used as `<img src>` fallback. */
  src: string;
  avifSrcSet: string;
  webpSrcSet: string;
}

/**
 * Resolve an ImageAsset into ready-to-render URLs using the build manifest.
 * Returns `null` for placeholders or images missing from the manifest (the
 * data validator fails the build in the latter case for published content).
 */
export function resolveImage(image: ImageAsset): ResolvedImage | null {
  if (!image.src || image.status === "placeholder") return null;
  const entry = entries[image.src];
  if (!entry) return null;
  const set = (ext: "avif" | "webp") =>
    entry.widths.map((w) => `${asset(`${image.src}-${w}.${ext}`)} ${w}w`).join(", ");
  return {
    alt: image.alt,
    status: image.status,
    width: entry.width,
    height: entry.height,
    src: asset(`${image.src}-${entry.widths.at(-1)}.webp`),
    avifSrcSet: set("avif"),
    webpSrcSet: set("webp"),
  };
}

/** A single mid-size WebP URL (for JSON-LD, previews). */
export function imageUrl(src: string, preferredWidth = 1200): string | null {
  const entry = entries[src];
  if (!entry) return null;
  const w = entry.widths.find((x) => x >= preferredWidth) ?? entry.widths.at(-1);
  return `${src}-${w}.webp`;
}
