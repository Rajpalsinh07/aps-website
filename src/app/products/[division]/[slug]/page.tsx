import { ArrowRight, Check, Download, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuoteButton } from "@/components/forms/quote-button";
import { ProductCard } from "@/components/products/product-card";
import { type GalleryImage, ProductGallery } from "@/components/products/product-gallery";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Icon } from "@/components/shared/icon";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { contactConfig } from "@/config/contact";
import { asset } from "@/lib/asset";
import { getApplicationsByIds, getCatalogue, getCategories, getDivision } from "@/lib/data/catalog";
import { getProduct, getProductStaticParams, getRelatedProducts } from "@/lib/data/products";
import { resolveImage } from "@/lib/images";
import { applicationPath, divisionPath, productPath } from "@/lib/paths";
import { productJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";
import { buildContextMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getProductStaticParams();
}

export async function generateMetadata({ params }: PageProps<"/products/[division]/[slug]">) {
  const { division, slug } = await params;
  const product = await getProduct(division, slug);
  if (!product) return {};
  return buildMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: productPath(product),
    image: `/images/og/products/${product.slug}.jpg`,
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[division]/[slug]">) {
  const { division: divisionId, slug } = await params;
  const product = await getProduct(divisionId, slug);
  const division = await getDivision(divisionId);
  if (!product || !division) notFound();

  const [categories, applications, related, catalogue] = await Promise.all([
    getCategories(division.id),
    getApplicationsByIds(product.applications),
    getRelatedProducts(product, 4),
    getCatalogue(division.catalogueId),
  ]);
  const category = categories.find((c) => c.id === product.category);
  const red = division.accent === "red";

  const gallery: GalleryImage[] = [product.featuredImage, ...product.gallery].map((img) => ({
    alt: img.alt,
    resolved: resolveImage(img),
  }));
  const whatsappHref = buildWhatsAppUrl(buildContextMessage(product.name));
  const relatedDivision = async (id: string) =>
    id === division.id ? division : await getDivision(id);
  const relatedWithDivision = await Promise.all(
    related.map(async (p) => ({ p, d: (await relatedDivision(p.division))! })),
  );

  return (
    <main id="main-content" className="flex-1 pb-20 lg:pb-0">
      {/* Summary */}
      <section className="border-b bg-white">
        <div className="container-site py-6 lg:py-8">
          <Breadcrumbs
            items={[
              { name: "Products", href: "/products/" },
              { name: division.name, href: divisionPath(division.id) },
              { name: product.name, href: productPath(product) },
            ]}
          />
          <div className="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
            <ProductGallery images={gallery} productName={product.name} />

            <div className="lg:py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wider uppercase">
                <Link
                  href={divisionPath(division.id)}
                  className={cn(
                    "rounded-full px-3 py-1.5 hover:underline",
                    red ? "bg-brand-red-50 text-brand-red-700" : "bg-navy-50 text-navy-700",
                  )}
                >
                  {division.name}
                </Link>
                {category && (
                  <Link
                    href={`${divisionPath(division.id)}?category=${category.id}`}
                    className="rounded-full border px-3 py-1.5 text-slate-text hover:text-navy hover:underline"
                  >
                    {category.name}
                  </Link>
                )}
              </div>
              <h1 className="type-display mt-4 font-extrabold">{product.name}</h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-text">
                {product.shortDescription}
              </p>

              {product.features.length > 0 && (
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2" aria-label="Key features">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 font-medium text-charcoal">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              {product.specifications.length > 0 && (
                <dl className="mt-6 grid grid-cols-3 divide-x rounded-xl border bg-surface">
                  {product.specifications.slice(0, 3).map((s) => (
                    <div key={s.label} className="px-4 py-3">
                      <dt className="text-xs font-semibold tracking-wide text-slate-text uppercase">
                        {s.label}
                      </dt>
                      <dd className="mt-1 font-heading text-lg font-bold text-navy">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <QuoteButton productId={product.id} size="lg">
                  Request a Quote
                </QuoteButton>
                <Button asChild variant="whatsapp" size="lg">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden="true" /> WhatsApp
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={`tel:${contactConfig.phone.e164}`}>
                    <Phone aria-hidden="true" /> {contactConfig.phone.display}
                  </a>
                </Button>
              </div>
              <p className="mt-4 text-sm text-slate-text">
                Wholesale, dealer and bulk enquiries welcome. Prices are shared on request.
              </p>
              {catalogue && (
                <a
                  href={asset(catalogue.file)}
                  download
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download the {division.name} catalogue ({catalogue.fileSizeLabel})
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="section-y bg-surface" aria-labelledby="overview-heading">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 id="overview-heading" className="type-h2 font-extrabold">
              Product overview
            </h2>
            <div className="mt-5 grid gap-4 text-[17px] leading-relaxed text-charcoal">
              {product.description.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {product.benefits.length > 0 && (
              <>
                <h3 className="mt-10 text-xl font-bold">Why choose it</h3>
                <ul className="mt-4 grid gap-3">
                  {product.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 rounded-lg border bg-white p-4 text-charcoal"
                    >
                      <Check className="mt-0.5 size-5 shrink-0 text-brand-red" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="grid content-start gap-6">
            {product.specifications.length > 0 && (
              <div className="rounded-xl border bg-white p-5 sm:p-6">
                <h2 className="text-xl font-bold">Specifications</h2>
                <table className="mt-4 w-full text-left text-[15px]">
                  <caption className="sr-only">{product.name} specifications</caption>
                  <tbody>
                    {product.specifications.map((s) => (
                      <tr key={s.label} className="border-t first:border-t-0">
                        <th scope="row" className="py-2.5 pr-4 font-semibold text-slate-text">
                          {s.label}
                        </th>
                        <td className="py-2.5 font-semibold text-charcoal">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-xs text-slate-text">
                  As listed in the APS product catalogue.
                </p>
              </div>
            )}

            {product.colours.length > 0 && (
              <div className="rounded-xl border bg-white p-5 sm:p-6">
                <h2 className="text-xl font-bold">Colours</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {product.colours.map((c) => (
                    <li
                      key={c.name}
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium"
                    >
                      {c.swatch && (
                        <span
                          aria-hidden="true"
                          className="size-4 rounded-full border"
                          style={{ background: c.swatch }}
                        />
                      )}
                      {c.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.sizes.length > 0 && (
              <div className="rounded-xl border bg-white p-5 sm:p-6">
                <h2 className="text-xl font-bold">Sizes</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border bg-surface px-3 py-1.5 text-sm font-medium"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {applications.length > 0 && (
              <div className="rounded-xl border bg-white p-5 sm:p-6">
                <h2 className="text-xl font-bold">Applications</h2>
                <ul className="mt-4 grid gap-2">
                  {applications.map((a) => (
                    <li key={a.id}>
                      <Link
                        href={applicationPath(a.slug)}
                        className="group -mx-2 flex items-start gap-3 rounded-lg p-2 hover:bg-navy-50"
                      >
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy group-hover:bg-white">
                          <Icon name={a.icon} className="size-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold text-navy group-hover:underline">
                            {a.name}
                          </span>
                          <span className="block text-sm text-slate-text">
                            {a.shortDescription}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="on-dark rounded-xl bg-navy p-5 text-white sm:p-6">
              <h2 className="text-xl font-bold text-white">Need a specific size or quantity?</h2>
              <p className="mt-2 text-white/80">
                Tell us what you need and our team will confirm availability, packing and pricing.
              </p>
              <QuoteButton productId={product.id} className="mt-5 w-full sm:w-auto">
                Enquire about this product
              </QuoteButton>
            </div>
          </div>
        </div>
      </section>

      {relatedWithDivision.length > 0 && (
        <section className="section-y bg-white" aria-labelledby="related-heading">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                id="related-heading"
                eyebrow="You may also need"
                title="Related products"
              />
              <Button asChild variant="outline">
                <Link href={divisionPath(division.id)}>
                  All {division.shortName} products <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedWithDivision.map(({ p, d }) => (
                <li key={p.id}>
                  <ProductCard product={p} divisionName={d.name} accent={d.accent} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Mobile enquiry bar */}
      <div
        data-enquiry-bar
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-3 py-2.5 shadow-overlay backdrop-blur lg:hidden print:hidden"
        style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-xl gap-2">
          <QuoteButton productId={product.id} className="flex-1" icon={false}>
            Request Quote
          </QuoteButton>
          <Button asChild variant="whatsapp" size="icon" className="size-11">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp APS about this product (opens in a new tab)"
            >
              <MessageCircle aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" size="icon" className="size-11">
            <a
              href={`tel:${contactConfig.phone.e164}`}
              aria-label={`Call APS on ${contactConfig.phone.display}`}
            >
              <Phone aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      <JsonLd data={productJsonLd(product, division, category?.name ?? "")} />
    </main>
  );
}
