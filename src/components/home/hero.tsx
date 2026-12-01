import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-button";
import { AppImage } from "@/components/shared/app-image";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import type { Product } from "@/types";

/**
 * Homepage hero. The right-hand "product stage" arranges real APS product
 * cut-outs from both divisions.
 * Entrance motion is CSS-only (transform, no opacity:0), so the LCP image and
 * headline paint immediately even without JavaScript.
 */
export function Hero({ stage, locale }: { stage: Product[]; locale: Locale }) {
  const t = getPages(locale).home;
  const [main, ...rest] = stage;
  return (
    <section className="relative overflow-hidden bg-surface" aria-labelledby="hero-heading">
      {/* Brand device: angled red and navy bands */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="absolute -top-24 right-[-8%] h-[140%] w-[46%] skew-x-[-12deg] bg-navy" />
        <div className="absolute -top-24 right-[36%] h-[140%] w-3 skew-x-[-12deg] bg-brand-red" />
      </div>

      <div className="container-site relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div className="hero-rise">
          <p className="eyebrow mb-4 flex items-center gap-3">
            <span className="tape-strip" aria-hidden="true" />
            {t.eyebrow}
          </p>
          <h1 id="hero-heading" className="type-display font-extrabold">
            {t.titleLine1}
            <br />
            <span className="text-brand-red">{t.titleLine2}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-text">{t.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={localePath(locale, "/products/")}>
                {t.exploreProducts} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <QuoteButton size="lg" variant="secondary" />
          </div>
        </div>

        {/* Product stage */}
        {main && (
          <figure className="hero-rise relative [animation-delay:120ms]">
            <div className="grid grid-cols-6 grid-rows-[auto_auto] gap-3 sm:gap-4">
              <div className="col-span-6 rounded-xl border bg-white p-4 shadow-raised sm:col-span-4 sm:row-span-2 sm:p-6">
                <AppImage
                  image={main.featuredImage}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 90vw"
                  priority
                  className="aspect-square"
                />
                <p className="mt-2 text-center font-heading text-sm font-bold text-navy">
                  {main.name}
                </p>
              </div>
              {rest.slice(0, 2).map((p) => (
                <div
                  key={p.id}
                  className="col-span-3 rounded-xl border bg-white p-3 shadow-card sm:col-span-2"
                >
                  <AppImage
                    image={p.featuredImage}
                    sizes="(min-width: 1024px) 14vw, (min-width: 640px) 28vw, 45vw"
                    className="aspect-square"
                  />
                  <p className="mt-1 truncate text-center text-xs font-semibold text-charcoal">
                    {p.name.replace(/^APS /, "")}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
              {rest.slice(2, 4).map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 rounded-xl border bg-white p-3 shadow-card"
                >
                  <AppImage image={p.featuredImage} sizes="80px" className="size-16 shrink-0" />
                  <p className="text-xs font-semibold text-charcoal sm:text-sm">
                    {p.name.replace(/^APS /, "")}
                  </p>
                </div>
              ))}
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
