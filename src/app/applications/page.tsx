import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-button";
import { AppImage } from "@/components/shared/app-image";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { PageBanner } from "@/components/shared/page-banner";
import { getApplications, getDivisions } from "@/lib/data/catalog";
import { getProductsForApplication } from "@/lib/data/products";
import { divisionPath, productPath } from "@/lib/paths";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Applications – Where APS Products Are Used",
  description:
    "Carton sealing, painting, mounting, safety marking, electrical insulation, wiring and more: see which APS products suit each application.",
  path: "/applications/",
});

export default async function ApplicationsPage() {
  const [applications, divisions] = await Promise.all([getApplications(), getDivisions()]);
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

      <nav aria-label="Jump to an application" className="border-b bg-white">
        <ul className="container-site flex gap-2 overflow-x-auto py-4 md:flex-wrap">
          {applications.map((a) => (
            <li key={a.id} className="shrink-0">
              <a
                href={`#${a.slug}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold whitespace-nowrap text-charcoal hover:border-navy/40 hover:bg-navy-50"
              >
                <Icon name={a.icon} className="size-4 text-brand-red" />
                {a.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section-y bg-surface" aria-label="All applications">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          {rows.map(({ app, products }, i) => {
            const hasPhoto = app.image.status !== "placeholder";
            const divisionIds = [...new Set(products.map((p) => p.division))];
            return (
              <Reveal key={app.id} delay={(i % 2) * 80} className="h-full">
                <article
                  id={app.slug}
                  aria-labelledby={`${app.slug}-heading`}
                  className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-xl border bg-white shadow-card target:ring-2 target:ring-brand-red"
                >
                  <div className="grid sm:grid-cols-[11rem_1fr]">
                    {hasPhoto ? (
                      <AppImage
                        image={app.image}
                        sizes="176px"
                        fit="cover"
                        className="aspect-[4/3] sm:aspect-auto sm:h-full"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="relative hidden items-center justify-center overflow-hidden bg-navy-50 sm:flex"
                      >
                        <div className="absolute -right-6 -bottom-6 size-24 rounded-full bg-brand-red/10" />
                        <div className="absolute top-4 left-4 h-1.5 w-8 -skew-x-[20deg] bg-brand-red" />
                        <Icon
                          name={app.icon}
                          className="relative size-12 text-navy"
                          strokeWidth={1.5}
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <h2
                        id={`${app.slug}-heading`}
                        className="flex items-center gap-2.5 text-xl font-extrabold"
                      >
                        <Icon name={app.icon} className="size-5 text-brand-red sm:hidden" />
                        {app.name}
                      </h2>
                      <p className="mt-2 text-slate-text">{app.shortDescription}</p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col border-t p-6">
                    <h3 className="text-xs font-bold tracking-wider text-slate-text uppercase">
                      Suitable APS products
                    </h3>
                    {products.length > 0 ? (
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {products.map((p) => (
                          <li key={p.id}>
                            <Link
                              href={productPath(p)}
                              className="group flex items-center gap-3 rounded-lg border p-2 hover:border-navy/30 hover:bg-navy-50"
                            >
                              <AppImage
                                image={p.featuredImage}
                                sizes="48px"
                                showStatusCaption={false}
                                className="size-12 shrink-0 rounded-md bg-white"
                              />
                              <span className="min-w-0 text-sm font-semibold text-navy group-hover:underline">
                                {p.name}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm text-slate-text">
                        Ask our team which product suits this application.
                      </p>
                    )}
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
                      {divisionIds.map((id) => {
                        const d = divisions.find((x) => x.id === id);
                        return d ? (
                          <Link
                            key={id}
                            href={divisionPath(id)}
                            className="inline-flex min-h-11 items-center gap-1.5 font-heading text-sm font-bold text-navy hover:text-brand-red-700"
                          >
                            Explore {d.name} <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        ) : null;
                      })}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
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
