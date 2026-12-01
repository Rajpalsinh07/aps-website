import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import type { Division, Product } from "@/types";

/** Section 3 – featured products from both divisions (phones show the first 4). */
export function FeaturedProducts({
  products,
  divisions,
  locale,
}: {
  products: Product[];
  divisions: Division[];
  locale: Locale;
}) {
  const t = getPages(locale).home;
  const div = (id: string) => divisions.find((d) => d.id === id)!;
  return (
    <section className="section-y bg-surface" aria-labelledby="featured-heading">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="featured-heading"
            eyebrow={t.featuredEyebrow}
            title={t.featuredTitle}
            description={t.featuredDescription}
          />
          <Button asChild variant="outline" className="max-sm:hidden">
            <Link href={localePath(locale, "/products/")}>
              {t.viewAllProducts} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={(i % 4) * 60}
              className={i >= 4 ? "max-sm:hidden" : undefined}
            >
              <ProductCard
                product={p}
                divisionName={div(p.division).name}
                accent={div(p.division).accent}
                locale={locale}
              />
            </Reveal>
          ))}
        </ul>
        <Button asChild variant="secondary" size="lg" className="mt-6 w-full sm:hidden">
          <Link href={localePath(locale, "/products/")}>
            {t.seeAllProducts} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
