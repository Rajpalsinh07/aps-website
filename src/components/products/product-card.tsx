import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-button";
import { AppImage } from "@/components/shared/app-image";
import { productPath } from "@/lib/paths";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

/**
 * Product card used on the homepage, listings and related products.
 * The whole card is not a link (it contains two actions); the title links to
 * the detail page and is the card's accessible name.
 */
export function ProductCard({
  product,
  divisionName,
  accent,
  headingLevel: Heading = "h3",
  sizes = "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw",
  priority = false,
}: {
  product: Product;
  divisionName: string;
  accent: "red" | "navy";
  headingLevel?: "h2" | "h3";
  sizes?: string;
  priority?: boolean;
}) {
  const href = productPath(product);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-card transition-[box-shadow,border-color,transform] duration-200 ease-(--ease-brand) hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-raised">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block border-b bg-white">
        <AppImage
          image={product.featuredImage}
          sizes={sizes}
          priority={priority}
          className="aspect-square"
          imgClassName="p-4 transition-transform duration-300 ease-(--ease-brand) group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p
          className={cn(
            "text-xs font-bold tracking-wider uppercase",
            accent === "red" ? "text-brand-red-700" : "text-navy-700",
          )}
        >
          {divisionName}
        </p>
        <Heading className="mt-1.5 text-lg leading-snug font-bold">
          <Link href={href} className="hover:text-brand-red-700 focus-visible:underline">
            {product.name}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-text">
          {product.shortDescription}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center gap-1.5 font-heading text-sm font-bold text-navy hover:text-brand-red-700"
          >
            View Details
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">: {product.name}</span>
          </Link>
          <QuoteButton
            productId={product.id}
            variant="outline"
            size="sm"
            icon={false}
            className="ml-auto"
          >
            Enquire Now<span className="sr-only"> about {product.name}</span>
          </QuoteButton>
        </div>
      </div>
    </article>
  );
}
