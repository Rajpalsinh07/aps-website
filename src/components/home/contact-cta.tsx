import { ArrowRight, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-button";
import { Button } from "@/components/ui/button";
import { contactConfig, fullAddress } from "@/config/contact";
import { type Locale, localePath } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import { getUi } from "@/i18n/ui";
import { buildContextMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/** Section 9 – final call to action before the footer (also points dealers to their page). */
export function ContactCta({ locale }: { locale: Locale }) {
  const t = getPages(locale).home;
  const ui = getUi(locale);
  return (
    <section className="border-t bg-surface" aria-labelledby="contact-cta-heading">
      <div className="container-site grid gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-20">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="tape-strip" aria-hidden="true" /> {t.ctaEyebrow}
          </p>
          <h2 id="contact-cta-heading" className="type-h2 mt-3 font-extrabold">
            {t.ctaTitle}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-text">{t.ctaText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <QuoteButton size="lg" />
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={buildWhatsAppUrl(buildContextMessage())}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon aria-hidden="true" /> {t.whatsappUs}
                <span className="sr-only">{ui.whatsapp.newTab}</span>
              </a>
            </Button>
          </div>
          <p className="mt-6 text-slate-text">
            {t.dealerLine}{" "}
            <Link
              href={localePath(locale, "/become-a-dealer/")}
              className="inline-flex items-center gap-1 font-semibold text-navy underline underline-offset-4 hover:text-brand-red-700"
            >
              {t.dealerLink} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
        <div className="grid gap-4 rounded-xl border bg-white p-6 shadow-card sm:p-8">
          <a href={`tel:${contactConfig.phone.e164}`} className="group flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
              <Phone className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-bold tracking-wider text-slate-text uppercase">
                {t.callUs}
              </span>
              <span className="block font-heading text-xl font-extrabold text-navy group-hover:text-brand-red-700">
                {contactConfig.phone.display}
              </span>
            </span>
          </a>
          <div className="h-px bg-line" />
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand-red-50 text-brand-red">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-bold tracking-wider text-slate-text uppercase">
                {t.visitUs}
              </span>
              <span className="mt-1 block text-[15px] leading-relaxed text-charcoal">
                {fullAddress}
              </span>
              <a
                href={contactConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-navy underline underline-offset-4 hover:text-brand-red-700"
              >
                {t.getDirections}
                <span className="sr-only"> {ui.whatsapp.mapsNewTab}</span>
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
