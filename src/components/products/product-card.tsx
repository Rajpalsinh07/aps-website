import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/shared/app-image";
import { productPath } from "@/lib/paths";
import { cn } from "@/lib/utils";
import { type Locale, localePath } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import type { Product } from "@/types";

/**
 * Product card used on the homepage, listings and related products.
 * The whole card opens the detail page: the title link is stretched over the
 * card and is its accessible name. Enquiry buttons live on the detail page.
 */
export function ProductCard({
  product,
  divisionName,
  accent,
  headingLevel: Heading = "h3",
  sizes = "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw",
  priority = false,
  locale = "en",
}: {
  product: Product;
  divisionName: string;
  accent: "red" | "navy";
  headingLevel?: "h2" | "h3";
  sizes?: string;
  priority?: boolean;
  locale?: Locale;
}) {
  const href = localePath(locale, productPath(product));
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-card transition-[box-shadow,border-color,transform] duration-200 ease-(--ease-brand) focus-within:ring-2 focus-within:ring-navy focus-within:ring-offset-2 hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-raised">
      <div className="border-b bg-white">
        <AppImage
          image={product.featuredImage}
          sizes={sizes}
          priority={priority}
          className="aspect-square"
          imgClassName="p-4 transition-transform duration-300 ease-(--ease-brand) group-hover:scale-[1.03]"
        />
      </div>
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
          <Link
            href={href}
            className="group-hover:text-brand-red-700 after:absolute after:inset-0 after:rounded-xl focus-visible:underline"
          >
            {product.name}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-text">
          {product.shortDescription}
        </p>
        <span
          aria-hidden="true"
          className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-navy group-hover:text-brand-red-700"
        >
          {getUi(locale).productCard.viewDetails}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
