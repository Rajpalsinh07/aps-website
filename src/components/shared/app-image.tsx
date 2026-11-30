import { ImageOff } from "lucide-react";
import { resolveImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

interface AppImageProps {
  image: ImageAsset;
  /** `sizes` attribute, e.g. "(min-width: 1024px) 25vw, 50vw". */
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** Above-the-fold images: eager load + high fetch priority (LCP). */
  priority?: boolean;
  /** `contain` for product cut-outs, `cover` for photos/banners. */
  fit?: "contain" | "cover";
  /** Show the "Illustrative image" caption for AI visuals (default true). */
  showStatusCaption?: boolean;
}

/**
 * Static-export image component.
 *
 * Emits a `<picture>` with AVIF + WebP `srcset`s from the build manifest and
 * explicit width/height (no layout shift). The wrapper controls the box; the
 * image fills it. Placeholders render a labelled, clearly temporary tile.
 */
export function AppImage({
  image,
  sizes,
  className,
  imgClassName,
  priority = false,
  fit = "contain",
  showStatusCaption = true,
}: AppImageProps) {
  const resolved = resolveImage(image);

  if (!resolved) {
    return (
      <PlaceholderImage label={image.alt} className={className} />
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <picture>
        <source type="image/avif" srcSet={resolved.avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={resolved.webpSrcSet} sizes={sizes} />
        <img
          src={resolved.src}
          alt={resolved.alt}
          width={resolved.width}
          height={resolved.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className={cn(
            "size-full",
            fit === "contain" ? "object-contain" : "object-cover",
            imgClassName,
          )}
        />
      </picture>
      {showStatusCaption && resolved.status === "illustrative" && (
        <span className="pointer-events-none absolute right-2 bottom-2 rounded-sm bg-white/90 px-1.5 py-0.5 text-[10px] leading-none font-medium text-slate-text shadow-card">
          Illustrative image
        </span>
      )}
    </div>
  );
}

/** Clearly identified temporary image. Never presented as a real photo. */
export function PlaceholderImage({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} (image coming soon)`}
      className={cn(
        "relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-navy-50 text-navy/60",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, var(--color-navy) 0 2px, transparent 2px 14px)",
        }}
      />
      <ImageOff className="relative size-6" aria-hidden="true" />
      <span className="relative text-xs font-medium tracking-wide uppercase">Image coming soon</span>
    </div>
  );
}
