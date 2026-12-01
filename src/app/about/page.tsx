import { ArrowRight, Eye, Target } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/shared/app-image";
import { Icon } from "@/components/shared/icon";
import { PageBanner } from "@/components/shared/page-banner";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo/metadata";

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

export default function AboutPage() {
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

      {/* Customer approach */}
      <section className="section-y bg-surface" aria-labelledby="approach-heading">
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

    </main>
  );
}
