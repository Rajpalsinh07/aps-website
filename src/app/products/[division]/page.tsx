import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuoteButton } from "@/components/forms/quote-button";
import { ProductCatalog } from "@/components/products/product-catalog";
import { AppImage } from "@/components/shared/app-image";
import { CatalogueCard } from "@/components/shared/catalogue-card";
import { PageBanner } from "@/components/shared/page-banner";
import { Button } from "@/components/ui/button";
import { getCatalogue, getCategories, getDivision, getDivisions } from "@/lib/data/catalog";
import { getProductsByDivision } from "@/lib/data/products";
import { divisionPath } from "@/lib/paths";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const divisions = await getDivisions();
  return divisions.map((d) => ({ division: d.id }));
}

export async function generateMetadata({ params }: PageProps<"/products/[division]">) {
  const { division: id } = await params;
  const division = await getDivision(id);
  if (!division) return {};
  return buildMetadata({
    title: division.seo.title,
    description: division.seo.description,
    path: divisionPath(division.id),
    image: `/images/og/${division.id}-range.jpg`,
  });
}

export default async function DivisionPage({ params }: PageProps<"/products/[division]">) {
  const { division: id } = await params;
  const division = await getDivision(id);
  if (!division) notFound();

  const [divisions, categories, products, catalogue] = await Promise.all([
    getDivisions(),
    getCategories(division.id),
    getProductsByDivision(division.id),
    getCatalogue(division.catalogueId),
  ]);
  const other = divisions.find((d) => d.id !== division.id);

  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        eyebrow={division.tagline}
        title={division.name}
        description={division.shortDescription}
        accent={division.accent}
        breadcrumbs={[
          { name: "Products", href: "/products/" },
          { name: division.name, href: divisionPath(division.id) },
        ]}
        aside={
          <div className="rounded-xl bg-white p-5 shadow-overlay">
            <AppImage image={division.logo} sizes="240px" className="h-24 w-56" />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <QuoteButton>Request a Quote</QuoteButton>
          {catalogue && (
            <Button asChild variant="outlineOnDark">
              <a href="#catalogue">Product catalogue</a>
            </Button>
          )}
        </div>
      </PageBanner>

      <section className="section-y bg-surface pt-10! lg:pt-12!">
        <div className="container-site">
          <div className="mb-8 max-w-3xl space-y-3 text-[17px] leading-relaxed text-slate-text">
            {division.description.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <ProductCatalog
            products={products}
            divisions={divisions}
            categories={categories}
            label={`${division.name} products`}
          />
        </div>
      </section>

      {catalogue && (
        <section
          id="catalogue"
          className="section-y scroll-mt-28 bg-white"
          aria-labelledby="catalogue-heading"
        >
          <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <p className="eyebrow mb-3 flex items-center gap-3">
                <span className="tape-strip" aria-hidden="true" />
                Catalogue
              </p>
              <h2 id="catalogue-heading" className="type-h2 font-extrabold">
                The full {division.shortName} range in one PDF
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-text">
                Open the catalogue in your browser, or download it to share with your purchase team.
              </p>
            </div>
            <CatalogueCard catalogue={catalogue} division={division} />
          </div>
        </section>
      )}

      {other && (
        <section aria-label="Other division" className="border-t bg-surface">
          <div className="container-site flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-text">Also from APS</p>
              <p className="font-heading text-xl font-bold text-navy">
                {other.name} – {other.tagline}
              </p>
            </div>
            <Button asChild variant="secondary">
              <Link href={divisionPath(other.id)}>
                Explore {other.shortName} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      )}
    </main>
  );
}
