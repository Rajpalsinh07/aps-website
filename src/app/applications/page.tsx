import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-button";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { PageBanner } from "@/components/shared/page-banner";
import { getApplications } from "@/lib/data/catalog";
import { getProductsForApplication } from "@/lib/data/products";
import { productPath } from "@/lib/paths";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Applications – Where APS Products Are Used",
  description:
    "Carton sealing, painting, mounting, safety marking, electrical insulation, wiring and more: see which APS products suit each application.",
  path: "/applications/",
});

export default async function ApplicationsPage() {
  const applications = await getApplications();
  const rows = await Promise.all(
    applications.map(async (a) => ({ app: a, products: await getProductsForApplication(a.id) })),
  );

  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        eyebrow="Applications"
        title="Applications"
        description="From sealing cartons to wiring buildings, find the APS products that suit your work."
        breadcrumbs={[{ name: "Applications", href: "/applications/" }]}
      />

      {/* One compact card per application; product pages deep-link to #slug. */}
      <section className="section-y bg-surface" aria-label="All applications">
        <ul className="container-site grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ app, products }, i) => (
            <Reveal as="li" key={app.id} delay={(i % 3) * 60} className="h-full">
              <article
                id={app.slug}
                aria-labelledby={`${app.slug}-heading`}
                className="flex h-full scroll-mt-28 flex-col rounded-xl border bg-white p-5 shadow-card target:ring-2 target:ring-brand-red"
              >
                <h2
                  id={`${app.slug}-heading`}
                  className="flex items-center gap-3 text-lg font-extrabold"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy">
                    <Icon name={app.icon} className="size-5" />
                  </span>
                  {app.name}
                </h2>
                <p className="mt-3 text-[15px] text-slate-text">{app.shortDescription}</p>
                {products.length > 0 ? (
                  <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Suitable APS products">
                    {products.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={productPath(p)}
                          className="inline-flex min-h-10 items-center gap-1 rounded-full border px-3 text-sm font-semibold text-navy hover:border-navy/40 hover:bg-navy-50"
                        >
                          {p.name.replace(/^APS /, "")}
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-auto pt-4 text-sm text-slate-text">
                    Ask our team which product suits this application.
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </ul>
        <div className="container-site mt-12">
          <div className="flex flex-col items-start gap-4 rounded-xl border bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-extrabold">Not sure which product you need?</h2>
              <p className="mt-1 text-slate-text">
                Describe your application and our team will recommend a product.
              </p>
            </div>
            <QuoteButton>Ask Our Team</QuoteButton>
          </div>
        </div>
      </section>
    </main>
  );
}
