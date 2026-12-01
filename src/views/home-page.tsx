import { AboutIntro } from "@/components/home/about-intro";
import { CatalogueSection } from "@/components/home/catalogue-section";
import { ContactCta } from "@/components/home/contact-cta";
import { DivisionCards } from "@/components/home/division-cards";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { IndustriesGrid } from "@/components/home/industries-grid";
import { WhyChoose } from "@/components/home/why-choose";
import { JsonLd } from "@/components/shared/json-ld";
import {
  getApplications,
  getCatalogues,
  getCategories,
  getDivisions,
  getIndustries,
} from "@/lib/data/catalog";
import { getFeaturedProducts, getProductById } from "@/lib/data/products";
import type { Locale } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import { getWhyChoose } from "@/lib/data/localize";
import { localBusinessJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Product } from "@/types";

export function homeMetadata(locale: Locale) {
  const t = getPages(locale).meta;
  return buildMetadata({
    title: t.homeTitle,
    description: t.homeDescription,
    path: "/",
    locale,
    absoluteTitle: true,
  });
}

/** Products shown in the hero arrangement, first = largest tile. */
const HERO_STAGE = [
  "bopp-packing-tape",
  "g20-premium-gold-fr-pvc-tape",
  "two-pin-plug",
  "flexible-conduit-pipe",
  "masking-tape",
];

/** Homepage, shared by / (English) and /gu/, /hi/. */
export async function HomePage({ locale }: { locale: Locale }) {
  const t = getPages(locale).home;
  const [divisions, categories, featured, industries, applications, catalogues, stage] =
    await Promise.all([
      getDivisions(locale),
      getCategories(undefined, locale),
      getFeaturedProducts(8, locale),
      getIndustries(locale),
      getApplications(locale),
      getCatalogues(locale),
      Promise.all(HERO_STAGE.map((id) => getProductById(id, locale))),
    ]);

  return (
    <main id="main-content" className="flex-1">
      <Hero stage={stage.filter((p): p is Product => Boolean(p))} locale={locale} />
      <DivisionCards divisions={divisions} categories={categories} locale={locale} />
      <FeaturedProducts products={featured} divisions={divisions} locale={locale} />
      <AboutIntro
        image={{
          src: "/images/divisions/aps-divisions-banner",
          alt: t.aboutImageAlt,
          status: "approved",
        }}
        locale={locale}
      />
      <IndustriesGrid industries={industries} applications={applications} locale={locale} />
      <WhyChoose features={getWhyChoose(locale)} locale={locale} />
      <CatalogueSection catalogues={catalogues} divisions={divisions} locale={locale} />
      <ContactCta locale={locale} />
      <JsonLd data={localBusinessJsonLd()} />
    </main>
  );
}
