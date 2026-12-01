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
import { fmt, type Locale, localePath } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import { buildMetadata } from "@/lib/seo/metadata";

export async function divisionStaticParams() {
  const divisions = await getDivisions();
  return divisions.map((d) => ({ division: d.id }));
}

export async function divisionMetadata(id: string, locale: Locale) {
  const division = await getDivision(id, locale);
  if (!division) return {};
  return buildMetadata({
    title: division.seo.title,
    description: division.seo.description,
    path: divisionPath(division.id),
    locale,
    image: `/images/og/${division.id}-range.jpg`,
  });
}

/** Division page, shared by /products/[division]/ and its /gu, /hi versions. */
export async function DivisionPage({ id, locale }: { id: string; locale: Locale }) {
  const t = getPages(locale).division;
  const nav = getPages(locale).products;
  const division = await getDivision(id, locale);
  if (!division) notFound();

  const [divisions, categories, products, catalogue] = await Promise.all([
    getDivisions(locale),
    getCategories(division.id, locale),
    getProductsByDivision(division.id, locale),
    getCatalogue(division.catalogueId, locale),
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
          { name: nav.title, href: localePath(locale, "/products/") },
          { name: division.name, href: localePath(locale, divisionPath(division.id)) },
        ]}
        locale={locale}
        aside={
          <div className="rounded-xl bg-white p-5 shadow-overlay">
            <AppImage image={division.logo} sizes="240px" className="h-24 w-56" />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <QuoteButton />
          {catalogue && (
            <Button asChild variant="outlineOnDark">
              <a href="#catalogue">{t.catalogueButton}</a>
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
            label={fmt(t.listingLabel, { division: division.name })}
            locale={locale}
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
                {t.catalogueEyebrow}
              </p>
              <h2 id="catalogue-heading" className="type-h2 font-extrabold">
                {fmt(t.catalogueTitle, { division: division.shortName })}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-text">{t.catalogueText}</p>
            </div>
            <CatalogueCard catalogue={catalogue} division={division} locale={locale} />
          </div>
        </section>
      )}

      {other && (
        <section aria-label={t.otherDivision} className="border-t bg-surface">
          <div className="container-site flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-text">{t.alsoFrom}</p>
              <p className="font-heading text-xl font-bold text-navy">
                {other.name} – {other.tagline}
              </p>
            </div>
            <Button asChild variant="secondary">
              <Link href={localePath(locale, divisionPath(other.id))}>
                {fmt(t.explore, { division: other.shortName })} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      )}
    </main>
  );
}
