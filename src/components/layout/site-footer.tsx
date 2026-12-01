import { ChevronDown, MapPin, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/shared/app-image";
import { contactConfig, fullAddress } from "@/config/contact";
import { footerQuickLinks, legalLinks } from "@/config/navigation";
import { fmt, type Locale, localePath } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { getDivisions } from "@/lib/data/catalog";
import { getCompany } from "@/lib/data/localize";
import { getAllProducts } from "@/lib/data/products";
import { productPath } from "@/lib/paths";
import { buildContextMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

const heading = "mb-4 font-heading text-sm font-bold tracking-wider text-white uppercase";
const link =
  "text-[15px] text-white/75 transition-colors hover:text-white hover:underline underline-offset-4";

/** Site footer in one language; links stay inside that language where a translation exists. */
export async function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const t = getUi(locale);
  const company = getCompany(locale);
  const href = (path: string) => localePath(locale, path);
  const [divisions, products] = await Promise.all([getDivisions(locale), getAllProducts(locale)]);
  const year = new Date().getFullYear();

  return (
    <footer
      className="on-dark relative mt-auto bg-navy text-white"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        {t.footer.heading}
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
              <WhatsAppIcon className="size-4" aria-hidden="true" /> {t.footer.whatsappUs}
              <span className="sr-only">{t.whatsapp.newTab}</span>
            </a>
            <a
              href={contactConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
            >
              <Navigation className="size-4" aria-hidden="true" /> {t.footer.directions}
              <span className="sr-only">{t.whatsapp.mapsNewTab}</span>
            </a>
          </div>
          {contactConfig.social.length > 0 && (
            <ul className="mt-5 flex gap-3" aria-label={t.footer.social}>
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

        {/* Product columns. Phones: two tap-to-open lists (they were ~1 screen
            tall); from md up the wrapper dissolves into the footer grid. */}
        <div className="-my-4 divide-y divide-white/15 border-y border-white/15 md:contents">
          {divisions.map((d) => {
            const list = (
              <ul className="grid gap-2.5">
                {products
                  .filter((p) => p.division === d.id)
                  .map((p) => (
                    <li key={p.id}>
                      <Link href={href(productPath(p))} className={link}>
                        {p.name.replace(/^APS /, "")}
                      </Link>
                    </li>
                  ))}
              </ul>
            );
            return (
              <nav key={d.id} aria-label={fmt(t.footer.divisionProducts, { division: d.name })}>
                <details className="group md:hidden">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-heading text-sm font-bold tracking-wider text-white uppercase [&::-webkit-details-marker]:hidden">
                    {d.name}
                    <ChevronDown
                      className="size-5 text-white/70 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-5">
                    <Link
                      href={href(`/products/${d.id}/`)}
                      className={`${link} mb-3 inline-block font-semibold text-white`}
                    >
                      {fmt(t.footer.allDivisionProducts, { division: d.name })}
                    </Link>
                    {list}
                  </div>
                </details>
                <div className="hidden md:block">
                  <p className={heading}>
                    <Link
                      href={href(`/products/${d.id}/`)}
                      className="underline-offset-4 hover:underline"
                    >
                      {d.name}
                    </Link>
                  </p>
                  {list}
                </div>
              </nav>
            );
          })}
        </div>

        {/* Quick links (catalogues are one of them) */}
        <div className="grid content-start gap-10">
          <nav aria-label={t.footer.quickLinks}>
            <p className={heading}>{t.footer.quickLinks}</p>
            <ul className="grid gap-2.5">
              {footerQuickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={href(l.href)} className={link}>
                    {t.nav[l.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 pt-6 pb-24 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pr-24 sm:pb-6">
          <p>{fmt(t.footer.rights, { year })}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="underline-offset-4 hover:text-white hover:underline">
                  {t.nav[l.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
