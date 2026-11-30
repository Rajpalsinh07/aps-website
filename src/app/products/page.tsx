import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DealerCta } from "@/components/home/dealer-cta";
import { ProductCatalog } from "@/components/products/product-catalog";
import { AppImage } from "@/components/shared/app-image";
import { PageBanner } from "@/components/shared/page-banner";
import { getCategories, getDivisions } from "@/lib/data/catalog";
import { getAllProducts } from "@/lib/data/products";
import { divisionPath } from "@/lib/paths";
import { buildMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Products – Adhesive Tapes, Packaging & Electrical Accessories",
  description:
    "Browse all APS products: masking, packing, double-sided, foam, safety and PVC FR tapes, stretch film, plugs, bulb holders, gang boxes, cable clamps and conduit pipes.",
  path: "/products/",
});

export default async function ProductsPage() {
  const [divisions, categories, products] = await Promise.all([
    getDivisions(),
    getCategories(),
    getAllProducts(),
  ]);

  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        eyebrow="Our products"
        title="Products"
        description="Adhesive tapes and packaging from APS Enterprises, and electrical products and accessories from APS Industries. Search the full range or filter by division and category."
        breadcrumbs={[{ name: "Products", href: "/products/" }]}
      />

      <section aria-label="Browse by division" className="border-b bg-white">
        <ul className="container-site grid gap-4 py-6 sm:grid-cols-2">
          {divisions.map((d) => (
            <li key={d.id}>
              <Link
                href={divisionPath(d.id)}
                className={cn(
                  "group flex items-center gap-4 rounded-xl border border-l-4 bg-white p-4 transition-shadow hover:shadow-raised",
                  d.accent === "red" ? "border-l-brand-red" : "border-l-navy",
                )}
              >
                <AppImage image={d.logo} sizes="96px" showStatusCaption={false} className="h-12 w-24 shrink-0" />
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
            label="products"
          />
        </div>
      </section>

      <DealerCta />
    </main>
  );
}
