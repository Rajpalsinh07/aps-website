import { Suspense } from "react";
import { ProductCard } from "@/components/products/product-card";
import {
  type ListingItem,
  type ListingOption,
  ProductListing,
  ProductListingFromUrl,
} from "@/components/products/product-listing";
import type { Locale } from "@/i18n/config";
import type { Category, Division, Product } from "@/types";

/**
 * Server wrapper for the product listing: renders every card on the server and
 * hands them to the client filter. The Suspense fallback is the unfiltered
 * listing, so the static HTML always contains the full grid.
 */
export function ProductCatalog({
  products,
  divisions,
  categories,
  showDivisionFilter = false,
  label,
  locale = "en",
}: {
  products: Product[];
  divisions: Division[];
  categories: Category[];
  showDivisionFilter?: boolean;
  label?: string;
  locale?: Locale;
}) {
  const division = (id: string) => divisions.find((d) => d.id === id)!;
  const items: ListingItem[] = products.map((p, i) => ({
    id: p.id,
    name: p.name,
    division: p.division,
    divisionName: division(p.division).name,
    category: p.category,
    categoryName: categories.find((c) => c.id === p.category)?.name ?? "",
    shortDescription: p.shortDescription,
    keywords: p.keywords,
    card: (
      <ProductCard
        product={p}
        divisionName={division(p.division).name}
        accent={division(p.division).accent}
        headingLevel="h3"
        priority={i < 2}
        locale={locale}
      />
    ),
  }));

  const divisionOrder = (id: string) => divisions.findIndex((d) => d.id === id);
  const categoryOptions: ListingOption[] = categories
    .filter((c) => products.some((p) => p.category === c.id))
    .sort(
      (a, b) =>
        divisionOrder(a.divisionId) - divisionOrder(b.divisionId) || a.sortOrder - b.sortOrder,
    )
    .map((c) => ({ id: c.id, name: c.name, divisionId: c.divisionId }));
  const divisionOptions: ListingOption[] | undefined = showDivisionFilter
    ? divisions.map((d) => ({ id: d.id, name: d.name }))
    : undefined;

  const props = { items, categories: categoryOptions, divisions: divisionOptions, label };
  return (
    <Suspense fallback={<ProductListing {...props} />}>
      <ProductListingFromUrl {...props} />
    </Suspense>
  );
}
