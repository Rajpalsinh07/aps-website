import { CatalogueCard } from "@/components/shared/catalogue-card";
import { PageBanner } from "@/components/shared/page-banner";
import { Button } from "@/components/ui/button";
import { getCatalogues, getDivisions } from "@/lib/data/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

export const metadata = buildMetadata({
  title: "Product Catalogues (PDF)",
  description:
    "View or download the APS Enterprises adhesive tape and packaging catalogue and the APS Industries electrical products catalogue as PDF.",
  path: "/catalogues/",
});

export default async function CataloguesPage() {
  const [catalogues, divisions] = await Promise.all([getCatalogues(), getDivisions()]);

  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        eyebrow="Downloads"
        title="Product Catalogues"
        description="Our full ranges in PDF. Open a catalogue in your browser, or download it to share with your purchase team."
        breadcrumbs={[{ name: "Catalogues", href: "/catalogues/" }]}
      />
      <section className="section-y bg-surface" aria-label="Catalogues">
        <ul className="container-site grid gap-6 lg:grid-cols-2">
          {catalogues.map((c) => {
            const division = divisions.find((d) => d.id === c.divisionId);
            return division ? (
              <li key={c.id}>
                <CatalogueCard catalogue={c} division={division} headingLevel="h2" />
              </li>
            ) : null;
          })}
        </ul>
        <div className="container-site mt-10">
          <div className="flex flex-col items-start gap-4 rounded-xl border bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-extrabold">Prefer a catalogue on WhatsApp?</h2>
              <p className="mt-1 text-slate-text">
                Message us and our team will send the catalogue you need.
              </p>
            </div>
            <Button asChild variant="whatsapp">
              <a
                href={buildWhatsAppUrl("Hello APS, please share your product catalogue.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon aria-hidden="true" /> Request on WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
