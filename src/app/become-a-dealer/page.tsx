import { Building2, Handshake, Store, Truck } from "lucide-react";
import Link from "next/link";
import { DealerForm } from "@/components/forms/dealer-form";
import { AppImage } from "@/components/shared/app-image";
import { Reveal } from "@/components/shared/reveal";
import { PageBanner } from "@/components/shared/page-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { contactConfig } from "@/config/contact";
import { getCategories, getDivisions } from "@/lib/data/catalog";
import { divisionPath } from "@/lib/paths";
import { buildMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Become an APS Dealer or Distributor",
  description:
    "Partner with APS as a dealer, distributor, wholesaler or retailer for adhesive tapes, packaging film and electrical accessories. Send your enquiry on WhatsApp.",
  path: "/become-a-dealer/",
});

const partners = [
  {
    title: "Wholesalers",
    text: "Stock fast-moving tapes, film and electrical accessories for your trade customers.",
    icon: Truck,
  },
  {
    title: "Distributors",
    text: "Represent APS products in your city or region.",
    icon: Building2,
  },
  {
    title: "Retailers",
    text: "Offer APS packaging, tape and electrical products in your shop.",
    icon: Store,
  },
  {
    title: "Dealers",
    text: "Supply APS products to contractors, workshops and businesses.",
    icon: Handshake,
  },
];

const steps = [
  {
    title: "Send your enquiry",
    text: "Fill in the form below. It opens WhatsApp with your details ready to send.",
  },
  {
    title: "Talk to our team",
    text: "We call or message you to understand your business and area.",
  },
  {
    title: "Product and terms details",
    text: "We share the product range, pricing and partnership terms.",
  },
  { title: "Start the partnership", text: "Place your first order and grow with APS." },
];

export default async function BecomeADealerPage() {
  const [divisions, categories] = await Promise.all([getDivisions(), getCategories()]);

  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        eyebrow="Partner with us"
        title="Become an APS Dealer"
        description="We welcome wholesalers, retailers, distributors and dealers who want to offer APS adhesive tapes, packaging and electrical products to their customers."
        breadcrumbs={[{ name: "Become a Dealer", href: "/become-a-dealer/" }]}
      >
        <Button asChild>
          <a href="#dealer-form">Send a dealer enquiry</a>
        </Button>
      </PageBanner>

      {/* Portfolio */}
      <section className="section-y" aria-labelledby="portfolio-heading">
        <div className="container-site">
          <SectionHeading
            id="portfolio-heading"
            eyebrow="Product portfolio"
            title="Two ranges for your customers"
            description="Partner for one division or both."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {divisions.map((d) => (
              <div
                key={d.id}
                className={cn(
                  "flex flex-col gap-5 rounded-xl border border-t-4 bg-white p-6 sm:flex-row sm:p-8",
                  d.accent === "red" ? "border-t-brand-red" : "border-t-navy",
                )}
              >
                <AppImage image={d.logo} sizes="128px" className="h-16 w-32 shrink-0" />
                <div>
                  <h3 className="text-xl font-extrabold">{d.name}</h3>
                  <p className="text-sm font-semibold text-slate-text">{d.tagline}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {categories
                      .filter((c) => c.divisionId === d.id)
                      .map((c) => (
                        <li key={c.id} className="rounded-full bg-surface px-3 py-1 text-sm">
                          {c.name}
                        </li>
                      ))}
                  </ul>
                  <Link
                    href={divisionPath(d.id)}
                    className="mt-4 inline-block font-heading text-sm font-bold text-navy underline-offset-4 hover:underline"
                  >
                    View {d.shortName} products
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="section-y bg-surface" aria-labelledby="opportunities-heading">
        <div className="container-site">
          <SectionHeading
            id="opportunities-heading"
            eyebrow="Opportunities"
            title="Who we work with"
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map(({ title, text, icon: I }, i) => (
              <Reveal
                as="li"
                key={title}
                delay={i * 60}
                className="rounded-xl border bg-white p-6 shadow-card"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-lg bg-navy text-white">
                  <I className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-slate-text">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="section-y" aria-labelledby="process-heading">
        <div className="container-site">
          <SectionHeading id="process-heading" eyebrow="How it works" title="Four simple steps" />
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 60}
                className="relative rounded-xl border bg-white p-6"
              >
                <span
                  className="inline-flex size-10 items-center justify-center rounded-full bg-brand-red font-heading font-extrabold text-white"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-slate-text">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Form */}
      <section
        id="dealer-form"
        className="section-y scroll-mt-24 bg-surface"
        aria-labelledby="dealer-form-heading"
      >
        <div className="container-site grid gap-10 *:min-w-0 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading
              id="dealer-form-heading"
              eyebrow="Dealer enquiry"
              title="Tell us about your business"
              description="Fields marked * are required. Your details go straight to our WhatsApp; nothing is stored on this website."
            />
            <p className="mt-6 text-slate-text">
              Prefer to talk?{" "}
              <a
                href={`tel:${contactConfig.phone.e164}`}
                className="font-semibold text-navy underline underline-offset-4"
              >
                Call {contactConfig.phone.display}
              </a>
            </p>
          </div>
          <div className="rounded-xl border bg-white p-5 shadow-card sm:p-8">
            <DealerForm />
          </div>
        </div>
      </section>
    </main>
  );
}
