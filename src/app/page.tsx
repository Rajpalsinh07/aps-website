import { AboutIntro } from "@/components/home/about-intro";
import { CatalogueSection } from "@/components/home/catalogue-section";
import { ContactCta } from "@/components/home/contact-cta";
import { DealerCta } from "@/components/home/dealer-cta";
import { DivisionCards } from "@/components/home/division-cards";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { IndustriesGrid } from "@/components/home/industries-grid";
import { WhyChoose } from "@/components/home/why-choose";
import { JsonLd } from "@/components/shared/json-ld";
import { whyChoose } from "@/data/company";
import {
  getApplications,
  getCatalogues,
  getCategories,
  getDivisions,
  getIndustries,
} from "@/lib/data/catalog";
import { getFeaturedProducts, getProductById } from "@/lib/data/products";
import { localBusinessJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Product } from "@/types";

export const metadata = buildMetadata({
  title: "APS – Adhesive Tapes, Packaging & Electrical Accessories, Ahmedabad",
  description:
    "APS manufactures adhesive tapes, packaging film and electrical accessories in Ahmedabad, Gujarat. Explore APS Enterprises and APS Industries and request a quote.",
  path: "/",
  absoluteTitle: true,
});

/** Products shown in the hero arrangement, first = largest tile. */
const HERO_STAGE = [
  "bopp-packing-tape",
  "g20-premium-gold-fr-pvc-tape",
  "two-pin-plug",
  "flexible-conduit-pipe",
  "masking-tape",
];

export default async function HomePage() {
  const [divisions, categories, featured, industries, applications, catalogues, stage] =
    await Promise.all([
      getDivisions(),
      getCategories(),
      getFeaturedProducts(8),
      getIndustries(),
      getApplications(),
      getCatalogues(),
      Promise.all(HERO_STAGE.map(getProductById)),
    ]);

  return (
    <main id="main-content" className="flex-1">
      <Hero divisions={divisions} stage={stage.filter((p): p is Product => Boolean(p))} />
      <DivisionCards divisions={divisions} categories={categories} />
      <FeaturedProducts products={featured} divisions={divisions} />
      <AboutIntro
        image={{
          src: "/images/divisions/aps-divisions-banner",
          alt: "APS Self Adhesive Tape logo above the APS Enterprises and APS Industries division logos",
          status: "approved",
        }}
      />
      <IndustriesGrid industries={industries} applications={applications} />
      <WhyChoose features={whyChoose} />
      <CatalogueSection catalogues={catalogues} divisions={divisions} />
      <DealerCta />
      <ContactCta />
      <JsonLd data={localBusinessJsonLd()} />
    </main>
  );
}
