import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCatalog } from "@/components/products/product-catalog";
import { AppImage } from "@/components/shared/app-image";
import { PageBanner } from "@/components/shared/page-banner";
import { getCategories, getDivisions } from "@/lib/data/catalog";
import { getAllProducts } from "@/lib/data/products";
import { divisionPath } from "@/lib/paths";
import { buildMetadata } from "@/lib/seo/metadata";
import { type Locale, localePath } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import { cn } from "@/lib/utils";

export function productsMetadata(locale: Locale) {
  const t = getPages(locale).meta;
  return buildMetadata({
    title: t.productsTitle,
    description: t.productsDescription,
    path: "/products/",
    locale,
  });
}

/** All products, shared by /products/ and /gu|hi/products/. */
export async function ProductsPage({ locale }: { locale: Locale }) {
  const t = getPages(locale).products;
  const [divisions, categories, products] = await Promise.all([
    getDivisions(locale),
    getCategories(undefined, locale),
    getAllProducts(locale),
  ]);

  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumbs={[{ name: t.title, href: localePath(locale, "/products/") }]}
        locale={locale}
      />

      <section aria-label={t.browseByDivision} className="border-b bg-white">
        <ul className="container-site grid gap-4 py-6 sm:grid-cols-2">
          {divisions.map((d) => (
            <li key={d.id}>
              <Link
                href={localePath(locale, divisionPath(d.id))}
                className={cn(
                  "group flex items-center gap-4 rounded-xl border border-l-4 bg-white p-4 transition-shadow hover:shadow-raised",
                  d.accent === "red" ? "border-l-brand-red" : "border-l-navy",
                )}
              >
                <AppImage image={d.logo} sizes="96px" className="h-12 w-24 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block font-heading font-bold text-navy">{d.name}</span>
                  <span className="block text-sm text-slate-text">{d.tagline}</span>
                </span>
                <ArrowRight
                  className="size-5 shrink-0 text-navy transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-y bg-surface pt-10! lg:pt-12!">
        <div className="container-site">
          <ProductCatalog
            products={products}
            divisions={divisions}
            categories={categories}
            showDivisionFilter
            label={t.listingLabel}
            locale={locale}
          />
        </div>
      </section>
    </main>
  );
}
