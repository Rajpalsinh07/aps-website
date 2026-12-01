import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import type { Division, Product } from "@/types";

/** Section 3 – featured products from both divisions (phones show the first 4). */
export function FeaturedProducts({
  products,
  divisions,
}: {
  products: Product[];
  divisions: Division[];
}) {
  const div = (id: string) => divisions.find((d) => d.id === id)!;
  return (
    <section className="section-y bg-surface" aria-labelledby="featured-heading">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="featured-heading"
            eyebrow="Featured products"
            title="Products businesses rely on every day"
            description="A selection from our adhesive tape, packaging and electrical ranges."
          />
          <Button asChild variant="outline" className="max-sm:hidden">
            <Link href="/products/">
              View all products <ArrowRight aria-hidden="true" />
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
              />
            </Reveal>
          ))}
        </ul>
        <Button asChild variant="secondary" size="lg" className="mt-6 w-full sm:hidden">
          <Link href="/products/">
            See all products <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
