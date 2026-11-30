import { ArrowRight, Eye, Target } from "lucide-react";
import Link from "next/link";
import { DealerCta } from "@/components/home/dealer-cta";
import { DivisionCards } from "@/components/home/division-cards";
import { WhyChoose } from "@/components/home/why-choose";
import { AppImage } from "@/components/shared/app-image";
import { Icon } from "@/components/shared/icon";
import { PageBanner } from "@/components/shared/page-banner";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { company, whyChoose } from "@/data/company";
import { getCategories, getDivisions } from "@/lib/data/catalog";
import { getAllProducts } from "@/lib/data/products";
import { divisionPath, productPath } from "@/lib/paths";
import { buildMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "About APS – Manufacturer in Ahmedabad",
  description:
    "APS is an Ahmedabad-based manufacturer of adhesive tapes, packaging film and electrical accessories, working through APS Enterprises and APS Industries.",
  path: "/about/",
});

const approach = [
  {
    step: "01",
    title: "Tell us what you need",
    text: "Share the products, quantities and any colour or size requirements by phone, WhatsApp or the enquiry form.",
  },
  {
    step: "02",
    title: "Get details and a quotation",
    text: "Our team replies with product details and a quotation for your requirement.",
  },
  {
    step: "03",
    title: "Confirm and receive supply",
    text: "Once you confirm, we coordinate your order and stay in touch for repeat requirements.",
  },
];

export default async function AboutPage() {
  const [divisions, categories, products] = await Promise.all([
    getDivisions(),
    getCategories(),
    getAllProducts(),
  ]);

  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        eyebrow="About us"
        title="About APS"
        description={company.shortIntro}
        breadcrumbs={[{ name: "About Us", href: "/about/" }]}
      />

      {/* Introduction */}
      <section className="section-y" aria-labelledby="intro-heading">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="intro-heading"
              eyebrow="Who we are"
              title="Everyday products, made in Ahmedabad"
            />
            <div className="mt-6 grid gap-4 text-lg leading-relaxed text-slate-text">
              {company.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <Reveal>
            <div className="rounded-2xl border bg-white p-6 shadow-raised sm:p-10">
              <AppImage
                image={{
                  src: "/images/divisions/aps-divisions-banner",
                  alt: "APS Self Adhesive Tape logo above the APS Enterprises and APS Industries division logos",
                  status: "approved",
                }}
                sizes="(min-width: 1024px) 560px, 90vw"
                className="aspect-[16/9]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <div className="bg-surface">
        <DivisionCards divisions={divisions} categories={categories} />
      </div>

      {/* Vision & mission */}
      <section className="on-dark section-y bg-navy" aria-label="Vision and mission">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {[
            { title: "Our vision", text: company.vision, icon: Eye },
            { title: "Our mission", text: company.mission, icon: Target },
          ].map(({ title, text, icon: I }) => (
            <div key={title} className="rounded-xl border border-white/15 bg-white/5 p-8">
              <span className="inline-flex size-12 items-center justify-center rounded-lg bg-brand-red text-white">
                <I className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold text-white">{title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-y" aria-labelledby="values-heading">
        <div className="container-site">
          <SectionHeading
            id="values-heading"
            eyebrow="Our values"
            title="What we stand for"
            align="center"
            className="mx-auto"
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {company.values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 80}
                className="rounded-xl border bg-white p-6 text-center shadow-card"
              >
                <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-navy-50 text-navy">
                  <Icon name={v.icon} className="size-7" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-slate-text">{v.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Range overview */}
      <section className="section-y bg-surface" aria-labelledby="range-heading">
        <div className="container-site">
          <SectionHeading
            id="range-heading"
            eyebrow="Our range"
            title="Product range at a glance"
            description="Every product in both divisions, grouped by category."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {divisions.map((d) => (
              <div
                key={d.id}
                className={cn(
                  "rounded-xl border border-t-4 bg-white p-6 sm:p-8",
                  d.accent === "red" ? "border-t-brand-red" : "border-t-navy",
                )}
              >
                <h3 className="text-xl font-extrabold">
                  <Link href={divisionPath(d.id)} className="underline-offset-4 hover:underline">
                    {d.name}
                  </Link>
                </h3>
                <p className="text-sm text-slate-text">{d.tagline}</p>
                <dl className="mt-6 grid gap-5">
                  {categories
                    .filter((c) => c.divisionId === d.id)
                    .map((c) => {
                      const items = products.filter((p) => p.category === c.id);
                      if (!items.length) return null;
                      return (
                        <div key={c.id} className="grid gap-2 sm:grid-cols-[13rem_1fr]">
                          <dt className="flex items-center gap-2 font-semibold text-navy">
                            <Icon name={c.icon} className="size-4 text-brand-red" />
                            {c.name}
                          </dt>
                          <dd className="flex flex-wrap gap-x-4 gap-y-1">
                            {items.map((p) => (
                              <Link
                                key={p.id}
                                href={productPath(p)}
                                className="text-[15px] text-charcoal underline-offset-4 hover:text-brand-red-700 hover:underline"
                              >
                                {p.name.replace(/^APS /, "")}
                              </Link>
                            ))}
                          </dd>
                        </div>
                      );
                    })}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer approach */}
      <section className="section-y" aria-labelledby="approach-heading">
        <div className="container-site">
          <SectionHeading
            id="approach-heading"
            eyebrow="Working with APS"
            title="A simple, responsive way to buy"
            description="Whether you need a few cartons of tape or regular bulk supply, the process is the same."
          />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {approach.map((a, i) => (
              <Reveal
                as="li"
                key={a.step}
                delay={i * 80}
                className="relative rounded-xl border bg-white p-6 shadow-card"
              >
                <span
                  className="font-heading text-3xl font-extrabold text-brand-red"
                  aria-hidden="true"
                >
                  {a.step}
                </span>
                <h3 className="mt-2 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 text-slate-text">{a.text}</p>
              </Reveal>
            ))}
          </ol>
          <Link
            href="/contact/"
            className="mt-8 inline-flex items-center gap-1.5 font-heading font-bold text-navy hover:text-brand-red-700"
          >
            Contact our team <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className="bg-surface">
        <WhyChoose features={whyChoose} />
      </div>
      <DealerCta />
    </main>
  );
}
