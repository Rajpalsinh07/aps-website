import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const partners = ["Wholesalers", "Retailers", "Distributors", "Dealers"];

/** Section 8 – dealer and distributor opportunities. */
export function DealerCta() {
  return (
    <section className="section-y" aria-labelledby="dealer-heading">
      <div className="container-site">
        <div className="on-dark relative overflow-hidden rounded-2xl bg-brand-red px-6 py-12 text-white sm:px-12 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 hidden w-1/2 translate-x-24 skew-x-[-14deg] bg-brand-red-700 lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 hidden w-24 translate-x-8 skew-x-[-14deg] bg-navy lg:block"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow text-white">Dealer & distributor opportunities</p>
              <h2 id="dealer-heading" className="type-h2 mt-3 font-extrabold text-white">
                Grow Your Business with APS
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white">
                We welcome wholesalers, retailers, distributors and dealers who want to offer APS
                adhesive tapes, packaging and electrical products to their customers.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Who we work with">
                {partners.map((p) => (
                  <li
                    key={p}
                    className="rounded-full bg-brand-red-700 px-3 py-1 text-sm font-medium text-white"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <Button asChild variant="onDark" size="lg">
                <Link href="/become-a-dealer/">
                  Become a Dealer <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineOnDark" size="lg">
                <Link href="/contact/">
                  <Phone aria-hidden="true" /> Contact Our Team
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
