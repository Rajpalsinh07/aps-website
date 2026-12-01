"use client";

import { ChevronLeft, ChevronRight, Expand, ImageOff, X, ZoomIn, ZoomOut } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ResolvedImage } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Product gallery.
 *
 * - Main stage is a native scroll-snap track: swipe on touch, arrows and
 *   thumbnails elsewhere. No carousel library.
 * - "View larger" opens a full-screen lightbox (Radix Dialog: focus trap,
 *   Esc, focus return) with ← / → navigation and click-to-zoom.
 *
 * Images are resolved on the server and passed in as plain data, so the image
 * manifest never ships to the browser.
 */

export interface GalleryImage {
  alt: string;
  /** null → "Image coming soon" tile. */
  resolved: ResolvedImage | null;
}

export function ProductGallery({
  images,
  productName,
}: {
  images: GalleryImage[];
  productName: string;
}) {
  const [index, setIndex] = useState(0);
  const t = useI18n().t.gallery;
  const [lightbox, setLightbox] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const multiple = count > 1;

  const goTo = useCallback(
    (i: number, behavior: ScrollBehavior = "smooth") => {
      const next = (i + count) % count;
      setIndex(next);
      const track = trackRef.current;
      if (track) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? "auto" : behavior });
      }
    },
    [count],
  );

  // Keep the index in sync when the user swipes the track.
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== index && i >= 0 && i < count) setIndex(i);
  };

  const current = images[index];

  return (
    <div className="grid gap-3">
      <div className="relative overflow-hidden rounded-xl border bg-white">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
          aria-roledescription={multiple ? "carousel" : undefined}
          // Focusable so keyboard users can scroll the images with the arrow keys.
          tabIndex={multiple ? 0 : undefined}
          aria-label={multiple ? fmt(t.images, { name: productName }) : undefined}
        >
          {images.map((img, i) => (
            <div
              key={i}
              className="relative aspect-square w-full shrink-0 snap-center"
              role={multiple ? "group" : undefined}
              aria-roledescription={multiple ? "slide" : undefined}
              aria-label={multiple ? fmt(t.imageOf, { n: i + 1, count }) : undefined}
              aria-hidden={multiple && i !== index ? true : undefined}
              inert={multiple && i !== index ? true : undefined}
            >
              <Picture
                image={img}
                sizes="(min-width: 1024px) 560px, 100vw"
                priority={i === 0}
                className="p-6 sm:p-10"
              />
            </div>
          ))}
        </div>

        {current?.resolved && (
          <button
            ref={openerRef}
            type="button"
            onClick={() => setLightbox(true)}
            aria-haspopup="dialog"
            className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full border bg-white/95 text-navy shadow-card transition-colors hover:bg-navy hover:text-white"
          >
            <Expand className="size-5" aria-hidden="true" />
            <span className="sr-only">{t.viewLarger}</span>
          </button>
        )}

        {multiple && (
          <>
            <StageArrow side="left" onClick={() => goTo(index - 1)} label={t.previous} />
            <StageArrow side="right" onClick={() => goTo(index + 1)} label={t.next} />
          </>
        )}
      </div>

      {multiple && (
        <ul className="flex gap-3 overflow-x-auto pb-1" aria-label={t.chooseImage}>
          {images.map((img, i) => (
            <li key={i} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "block size-20 overflow-hidden rounded-lg border-2 bg-white p-1.5 transition-colors sm:size-24",
                  i === index ? "border-navy" : "border-line hover:border-navy/40",
                )}
              >
                <span className="sr-only">
                  {fmt(t.showImage, { n: i + 1, count, alt: img.alt })}
                </span>
                <Picture image={img} sizes="96px" decorative />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox
        open={lightbox}
        onOpenChange={setLightbox}
        images={images}
        index={index}
        onIndexChange={(i) => goTo(i, "auto")}
        productName={productName}
        returnFocusRef={openerRef}
      />
    </div>
  );
}

function StageArrow({
  side,
  onClick,
  label,
}: {
  side: "left" | "right";
  onClick: () => void;
  label: string;
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "absolute top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border bg-white/95 text-navy shadow-card transition-colors hover:bg-navy hover:text-white sm:inline-flex",
        side === "left" ? "left-3" : "right-3",
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </button>
  );
}

function Lightbox({
  open,
  onOpenChange,
  images,
  index,
  onIndexChange,
  productName,
  returnFocusRef,
}: {
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  images: GalleryImage[];
  index: number;
  onIndexChange: (i: number) => void;
  productName: string;
}) {
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const t = useI18n().t.gallery;
  const count = images.length;
  const image = images[index];

  // Reset zoom whenever the image or open state changes (adjust during render).
  const key = `${open}-${index}`;
  const [prevKey, setPrevKey] = useState(key);
  if (key !== prevKey) {
    setPrevKey(key);
    setZoom(null);
  }

  const step = useCallback(
    (d: number) => onIndexChange((index + d + count) % count),
    [count, index, onIndexChange],
  );

  useEffect(() => {
    if (!open || count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, count, step]);

  const toggleZoom = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (zoom) return setZoom(null);
    const rect = e.currentTarget.getBoundingClientRect();
    // Keyboard activation has no pointer position: zoom into the centre.
    const x = e.detail === 0 ? 50 : ((e.clientX - rect.left) / rect.width) * 100;
    const y = e.detail === 0 ? 50 : ((e.clientY - rect.top) / rect.height) * 100;
    setZoom({ x, y });
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/95 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <DialogPrimitive.Content
          className="on-dark fixed inset-0 z-50 flex flex-col text-white outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            returnFocusRef.current?.focus();
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <DialogPrimitive.Title className="min-w-0 truncate font-heading text-base font-bold text-white">
              {productName}
              {count > 1 && (
                <span className="ml-3 text-sm font-medium text-white/70">
                  {index + 1} / {count}
                </span>
              )}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">{t.close}</span>
            </DialogPrimitive.Close>
          </div>

          <div className="relative min-h-0 flex-1 px-4 pb-4 sm:px-20 sm:pb-8">
            {image?.resolved ? (
              <button
                type="button"
                onClick={toggleZoom}
                className={cn(
                  "relative block size-full overflow-hidden rounded-lg bg-white",
                  zoom ? "cursor-zoom-out" : "cursor-zoom-in",
                )}
              >
                <span className="sr-only">{zoom ? t.zoomOut : t.zoomIn}</span>
                <Picture
                  image={image}
                  sizes="100vw"
                  className="size-full p-4 sm:p-8"
                  imgClassName="transition-transform duration-200 ease-(--ease-brand)"
                  imgStyle={
                    zoom
                      ? { transform: "scale(2.2)", transformOrigin: `${zoom.x}% ${zoom.y}%` }
                      : undefined
                  }
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-navy/80 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  {zoom ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
                  {zoom ? t.clickToZoomOut : t.clickToZoom}
                </span>
              </button>
            ) : null}

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute top-1/2 left-6 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-navy/80 text-white hover:bg-navy sm:left-4"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                  <span className="sr-only">{t.previous}</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute top-1/2 right-6 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-navy/80 text-white hover:bg-navy sm:right-4"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                  <span className="sr-only">{t.next}</span>
                </button>
              </>
            )}
          </div>
          {image && (
            <p className="sr-only" aria-live="polite">
              {image.alt}
            </p>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function Picture({
  image,
  sizes,
  className,
  imgClassName,
  imgStyle,
  priority = false,
  decorative = false,
}: {
  image: GalleryImage;
  sizes: string;
  className?: string;
  imgClassName?: string;
  imgStyle?: React.CSSProperties;
  priority?: boolean;
  decorative?: boolean;
}) {
  const t = useI18n().t.gallery;
  const r = image.resolved;
  if (!r) {
    return (
      <div
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : fmt(t.comingSoonLabel, { alt: image.alt })}
        className={cn(
          "flex size-full flex-col items-center justify-center gap-2 bg-navy-50 text-navy/60",
          className,
        )}
      >
        <ImageOff className="size-6" aria-hidden="true" />
        {!decorative && (
          <span className="text-xs font-medium tracking-wide uppercase">{t.comingSoon}</span>
        )}
      </div>
    );
  }
  return (
    <picture className={cn("block size-full", className)}>
      <source type="image/avif" srcSet={r.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={r.webpSrcSet} sizes={sizes} />
      <img
        src={r.src}
        alt={decorative ? "" : r.alt}
        width={r.width}
        height={r.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        draggable={false}
        style={imgStyle}
        className={cn("size-full object-contain", imgClassName)}
      />
    </picture>
  );
}
