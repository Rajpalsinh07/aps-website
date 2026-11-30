import { Download, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/shared/app-image";
import { contactConfig, fullAddress } from "@/config/contact";
import { footerQuickLinks, legalLinks } from "@/config/navigation";
import { company } from "@/data/company";
import { asset } from "@/lib/asset";
import { getCatalogues, getDivisions } from "@/lib/data/catalog";
import { getAllProducts } from "@/lib/data/products";
import { productPath } from "@/lib/paths";
import { buildContextMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const heading = "mb-4 font-heading text-sm font-bold tracking-wider text-white uppercase";
const link =
  "text-[15px] text-white/75 transition-colors hover:text-white hover:underline underline-offset-4";

export async function SiteFooter() {
  const [divisions, products, catalogues] = await Promise.all([
    getDivisions(),
    getAllProducts(),
    getCatalogues(),
  ]);
  const year = new Date().getFullYear();

  return (
    <footer
      className="on-dark relative mt-auto bg-navy text-white"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div aria-hidden="true" className="h-1 bg-brand-red" />

      <div className="container-site grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:py-16">
        {/* Brand + contact */}
        <div>
          <div className="inline-flex items-center gap-3 rounded-lg bg-white p-3">
            {divisions.map((d, i) => (
              <span key={d.id} className="flex items-center gap-3">
                {i > 0 && <span className="h-8 w-px bg-line" aria-hidden="true" />}
                <AppImage image={d.logo} sizes="110px" className="h-10 w-24" />
              </span>
            ))}
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">
            {company.shortIntro}
          </p>

          <address className="mt-6 grid gap-3 text-[15px] not-italic">
            <span className="flex gap-3 text-white/75">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-red" aria-hidden="true" />
              {fullAddress}
            </span>
            <a
              href={`tel:${contactConfig.phone.e164}`}
              className="flex items-center gap-3 font-semibold text-white hover:underline"
            >
              <Phone className="size-4 shrink-0 text-brand-red" aria-hidden="true" />
              {contactConfig.phone.display}
            </a>
            {contactConfig.email && (
              <a href={`mailto:${contactConfig.email}`} className={link}>
                {contactConfig.email}
              </a>
            )}
          </address>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              href={buildWhatsAppUrl(buildContextMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp us
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={contactConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
            >
              <Navigation className="size-4" aria-hidden="true" /> Get directions
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
          </div>
          {contactConfig.social.length > 0 && (
            <ul className="mt-5 flex gap-3" aria-label="Social media">
              {contactConfig.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Product columns */}
        {divisions.map((d) => (
          <nav key={d.id} aria-label={`${d.name} products`}>
            <p className={heading}>
              <Link href={`/products/${d.id}/`} className="underline-offset-4 hover:underline">
                {d.name}
              </Link>
            </p>
            <ul className="grid gap-2.5">
              {products
                .filter((p) => p.division === d.id)
                .map((p) => (
                  <li key={p.id}>
                    <Link href={productPath(p)} className={link}>
                      {p.name.replace(/^APS /, "")}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        ))}

        {/* Quick links + catalogues */}
        <div className="grid content-start gap-10">
          <nav aria-label="Quick links">
            <p className={heading}>Quick Links</p>
            <ul className="grid gap-2.5">
              {footerQuickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className={heading}>Catalogues</p>
            <ul className="grid gap-2.5">
              {catalogues.map((c) => (
                <li key={c.id}>
                  <a
                    href={asset(c.file)}
                    download
                    className={`${link} inline-flex items-start gap-2`}
                  >
                    <Download className="mt-1 size-4 shrink-0 text-brand-red" aria-hidden="true" />
                    <span>
                      {c.title.replace(" Product Catalogue", "")}
                      <span className="block text-xs text-white/55">{c.fileSizeLabel}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 pt-6 pb-24 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pr-24 sm:pb-6">
          <p>© {year} APS. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="underline-offset-4 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
