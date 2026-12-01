"use client";

import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-button";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { contactConfig } from "@/config/contact";
import { useI18n } from "@/i18n/client";

/** Slim information bar above the main header (scrolls away; header stays sticky). */
export function TopBar() {
  const { t, href } = useI18n();
  return (
    <div className="on-dark bg-navy text-[13px] text-white/85">
      <div className="container-site flex h-10 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-5">
          <span className="hidden items-center gap-1.5 lg:inline-flex">
            <MapPin className="size-3.5 text-brand-red" aria-hidden="true" />
            {t.topBar.location}
          </span>
          <a
            href={`tel:${contactConfig.phone.e164}`}
            className="inline-flex items-center gap-1.5 hover:text-white"
          >
            <Phone className="size-3.5 text-brand-red" aria-hidden="true" />
            <span className="sr-only">{t.topBar.callLabel}</span>
            {contactConfig.phone.display}
          </a>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <LanguageSwitcher compactOnPhones />
          <Link
            href={href("/become-a-dealer/")}
            className="hidden font-medium hover:text-white md:inline"
          >
            {t.nav.becomeDealer}
          </Link>
          {/* Phones only: from `sm` up the header shows "Get a Quote". */}
          <QuoteButton
            variant="link"
            size="sm"
            icon={false}
            className="h-auto px-0 text-[13px] font-semibold text-white hover:text-white sm:hidden"
          />
        </div>
      </div>
    </div>
  );
}
