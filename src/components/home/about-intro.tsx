import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/shared/app-image";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import { getCompany } from "@/lib/data/localize";
import type { ImageAsset } from "@/types";

/** Section 4 – short company introduction (no invented history or numbers). */
export function AboutIntro({ image, locale }: { image: ImageAsset; locale: Locale }) {
  const t = getPages(locale).home;
  const company = getCompany(locale);
  return (
    <section className="section-y" aria-labelledby="about-heading">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative order-last lg:order-first">
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 hidden h-2/3 w-2/3 rounded-xl bg-navy lg:block"
          />
          <div className="relative overflow-hidden rounded-xl border bg-white shadow-raised">
            <AppImage
              image={image}
              sizes="(min-width: 1024px) 45vw, 90vw"
              fit="cover"
              className="aspect-[2/1]"
            />
          </div>
        </Reveal>
        <div>
          <SectionHeading id="about-heading" eyebrow={t.aboutEyebrow} title={t.aboutTitle} />
          {/* Teaser only: the full introduction lives on /about/. */}
          <p className="mt-5 text-[17px] leading-relaxed text-slate-text">{company.intro[0]}</p>
          <Button asChild variant="secondary" className="mt-8">
            <Link href="/about/">
              {t.readMore} <span className="sr-only">{t.readMoreSr}</span>{" "}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
