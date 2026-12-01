import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-button";
import { contactConfig } from "@/config/contact";

/** Slim information bar above the main header (scrolls away; header stays sticky). */
export function TopBar() {
  return (
    <div className="on-dark bg-navy text-[13px] text-white/85">
      <div className="container-site flex h-10 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-5">
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <MapPin className="size-3.5 text-brand-red" aria-hidden="true" />
            {contactConfig.locationShort}
          </span>
          <a
            href={`tel:${contactConfig.phone.e164}`}
            className="inline-flex items-center gap-1.5 hover:text-white"
          >
            <Phone className="size-3.5 text-brand-red" aria-hidden="true" />
            <span className="sr-only">Call </span>
            {contactConfig.phone.display}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/become-a-dealer/" className="hidden font-medium hover:text-white md:inline">
            Become a Dealer
          </Link>
          {/* Phones only: from `sm` up the header shows "Request a Quote". */}
          <QuoteButton
            variant="link"
            size="sm"
            icon={false}
            className="h-auto px-0 text-[13px] font-semibold text-white hover:text-white sm:hidden"
          >
            Quick Enquiry
          </QuoteButton>
        </div>
      </div>
    </div>
  );
}
