import { QuoteButton } from "@/components/forms/quote-button";
import { AppImage } from "@/components/shared/app-image";
import { Icon } from "@/components/shared/icon";
import { PageBanner } from "@/components/shared/page-banner";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getApplications, getCatalogues, getDivisions } from "@/lib/data/catalog";
import { getAllProducts } from "@/lib/data/products";
import { buildMetadata } from "@/lib/seo/metadata";

/**
 * DEVELOPMENT ONLY – design-system preview for Phase 1 review.
 * Not linked anywhere, excluded from the sitemap, noindex.
 * Delete before launch (see launch checklist).
 */
export const metadata = buildMetadata({
  title: "Design system preview",
  description:
    "Internal preview of APS website components, colours and typography. Not part of the public website.",
  path: "/kitchen-sink/",
  noIndex: true,
});

const swatches = [
  ["brand-red", "#E30613"],
  ["brand-red-700", "#B8050F"],
  ["navy", "#08254A"],
  ["navy-800", "#0C3060"],
  ["charcoal", "#18212F"],
  ["slate-text", "#5B6472"],
  ["surface", "#F4F6F8"],
  ["line", "#E2E6EB"],
  ["whatsapp", "#0F7A41"],
] as const;

export default async function KitchenSinkPage() {
  const [products, divisions, applications, catalogues] = await Promise.all([
    getAllProducts(),
    getDivisions(),
    getApplications(),
    getCatalogues(),
  ]);

  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        title="Design system preview"
        description="Phase 1 components, tokens and data. Internal page – not linked or indexed."
        breadcrumbs={[{ name: "Design system", href: "/kitchen-sink/" }]}
      />

      <section className="container-site section-y grid gap-16">
        <div>
          <SectionHeading eyebrow="Tokens" title="Colours" />
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {swatches.map(([name, hex]) => (
              <li key={name} className="overflow-hidden rounded-lg border">
                <div className="h-16" style={{ background: hex }} />
                <p className="px-3 py-2 text-sm">
                  <strong>{name}</strong>
                  <br />
                  <span className="text-slate-text">{hex}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHeading eyebrow="Typography" title="Manrope headings, Inter body" />
          <div className="mt-6 grid gap-3">
            <p className="type-display font-heading font-extrabold text-navy">
              Display – Stronger Connections
            </p>
            <h2 className="type-h2 font-extrabold">H2 – Adhesive Tapes & Packaging</h2>
            <h3 className="text-2xl font-bold">H3 – Electrical Accessories</h3>
            <p className="max-w-prose text-lg text-slate-text">
              Body large – Discover adhesive tapes, packaging solutions and electrical accessories
              for everyday, commercial and industrial applications.
            </p>
            <p className="max-w-prose">
              Body – APS manufactures everyday products that businesses and homes rely on.
            </p>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Actions" title="Buttons" />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="whatsapp">WhatsApp</Button>
            <Button variant="link">Link</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <QuoteButton />
            <QuoteButton productId="masking-tape" variant="secondary">
              Quote: Masking Tape
            </QuoteButton>
          </div>
          <div className="on-dark mt-4 flex flex-wrap gap-3 rounded-xl bg-navy p-6">
            <Button variant="onDark">On dark</Button>
            <Button variant="outlineOnDark">Outline on dark</Button>
            <Button>Primary on navy</Button>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Forms" title="Inputs" />
          <div className="mt-6 grid max-w-md gap-3">
            <Input placeholder="Text input" aria-label="Example input" />
            <div className="flex gap-2">
              <Badge>Badge</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Data" title={`${products.length} products from static data`} />
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {products.map((p, i) => (
              <Reveal
                as="li"
                key={p.id}
                delay={(i % 5) * 60}
                className="overflow-hidden rounded-lg border bg-white shadow-card"
              >
                <AppImage
                  image={p.featuredImage}
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  className="aspect-square bg-white"
                />
                <div className="p-3">
                  <p className="text-xs font-semibold text-brand-red-700">
                    {divisions.find((d) => d.id === p.division)?.name}
                  </p>
                  <p className="font-heading text-sm font-bold text-navy">{p.name}</p>
                  {p.specifications.length > 0 && (
                    <p className="mt-1 text-xs text-slate-text">
                      {p.specifications.map((s) => `${s.label}: ${s.value}`).join(" · ")}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div>
          <SectionHeading eyebrow="Placeholders" title="Applications (images pending)" />
          <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {applications.slice(0, 4).map((a) => (
              <li key={a.id} className="overflow-hidden rounded-lg border">
                <AppImage image={a.image} sizes="25vw" className="aspect-[4/3]" />
                <p className="flex items-center gap-2 p-3 font-semibold text-navy">
                  <Icon name={a.icon} className="size-4 text-brand-red" />
                  {a.name}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHeading eyebrow="Catalogues" title="PDF catalogues" />
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {catalogues.map((c) => (
              <li key={c.id} className="flex gap-4 rounded-lg border p-4">
                <AppImage
                  image={c.cover}
                  sizes="120px"
                  className="aspect-[595/842] w-28 shrink-0 border"
                  fit="cover"
                />
                <div>
                  <p className="font-heading font-bold text-navy">{c.title}</p>
                  <p className="text-sm text-slate-text">
                    {c.pages} pages · {c.fileSizeLabel}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
