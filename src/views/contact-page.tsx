import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { JsonLd } from "@/components/shared/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { contactConfig } from "@/config/contact";
import { localBusinessJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { type Locale, localePath } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import { getUi } from "@/i18n/ui";
import { buildContextMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

export function contactMetadata(locale: Locale) {
  const t = getPages(locale).meta;
  return buildMetadata({
    title: t.contactTitle,
    description: t.contactDescription,
    path: "/contact/",
    locale,
  });
}

/** Contact page, shared by English and the /gu, /hi versions. */
export function ContactPage({ locale }: { locale: Locale }) {
  const t = getPages(locale).contact;
  const ui = getUi(locale);
  const { address } = contactConfig;
  return (
    <main id="main-content" className="flex-1">
      <PageBanner
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumbs={[{ name: t.title, href: localePath(locale, "/contact/") }]}
        locale={locale}
      />

      <section className="section-y bg-surface" aria-label={t.detailsLabel}>
        <div className="container-site grid gap-8 *:min-w-0 lg:grid-cols-[1fr_1.5fr]">
          <div className="grid content-start gap-4">
            <a
              href={`tel:${contactConfig.phone.e164}`}
              className="group flex gap-4 rounded-xl border bg-white p-5 shadow-card hover:border-navy/30"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-text">{t.callUs}</span>
                <span className="block font-heading text-xl font-bold text-navy group-hover:underline">
                  {contactConfig.phone.display}
                </span>
              </span>
            </a>
            <a
              href={buildWhatsAppUrl(buildContextMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex gap-4 rounded-xl border bg-white p-5 shadow-card hover:border-whatsapp/40"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-whatsapp text-white">
                <WhatsAppIcon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-text">{t.whatsapp}</span>
                <span className="block font-heading text-xl font-bold text-navy group-hover:underline">
                  {t.chat}
                </span>
                <span className="sr-only">{ui.whatsapp.newTab}</span>
              </span>
            </a>
            {contactConfig.email && (
              <a
                href={`mailto:${contactConfig.email}`}
                className="group flex gap-4 rounded-xl border bg-white p-5 shadow-card"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-text">{t.email}</span>
                  <span className="block font-semibold break-all text-navy group-hover:underline">
                    {contactConfig.email}
                  </span>
                </span>
              </a>
            )}
            <div className="rounded-xl border bg-white p-5 shadow-card">
              <div className="flex gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-slate-text">{t.address}</h2>
                  <address className="mt-1 leading-relaxed text-charcoal not-italic">
                    APS
                    <br />
                    {address.line1}
                    <br />
                    {address.line2}
                    <br />
                    {address.city} – {address.postalCode}
                    <br />
                    {address.region}, {address.country}
                  </address>
                </div>
              </div>
              <Button asChild variant="secondary" className="mt-5 w-full">
                <a href={contactConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation aria-hidden="true" /> {t.getDirections}
                  <span className="sr-only">{ui.whatsapp.mapsNewTab}</span>
                </a>
              </Button>
            </div>
            {contactConfig.openingHours && (
              <div className="flex gap-4 rounded-xl border bg-white p-5 shadow-card">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                  <Clock className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-text">{t.hours}</span>
                  <span className="block font-semibold text-navy">
                    {contactConfig.openingHours}
                  </span>
                </span>
              </div>
            )}
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-card sm:p-8">
            <SectionHeading
              eyebrow={t.formEyebrow}
              title={t.formTitle}
              description={ui.form.requiredNote}
              className="mb-8"
            />
            <ContactForm />
          </div>
        </div>
      </section>
      <JsonLd data={localBusinessJsonLd()} />
    </main>
  );
}
