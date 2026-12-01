import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/shared/app-image";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import type { Application, Industry } from "@/types";

/**
 * Section 5 – applications and industries. When a licensed photo is not yet
 * available, the card shows a branded icon panel instead of a stock image,
 * so nothing is presented as a real photograph.
 */
export function IndustriesGrid({
  industries,
  applications,
  locale,
}: {
  industries: Industry[];
  applications: Application[];
  locale: Locale;
}) {
  const t = getPages(locale).home;
  return (
    <section
      className="on-dark section-y relative overflow-hidden bg-navy"
      aria-labelledby="industries-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "repeating-linear-gradient(135deg, #fff 0 1px, transparent 1px 22px)",
        }}
      />
      <div className="container-site relative">
        <SectionHeading
          id="industries-heading"
          tone="dark"
          eyebrow={t.industriesEyebrow}
          title={t.industriesTitle}
          description={t.industriesDescription}
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const apps = ind.applicationIds
              .map((id) => applications.find((a) => a.id === id))
              .filter(Boolean) as Application[];
            const hasPhoto = ind.image.status !== "placeholder";
            return (
              <Reveal as="li" key={ind.id} delay={(i % 4) * 60}>
                <Link
                  href={`/applications/#${apps[0]?.slug ?? ""}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl bg-white text-charcoal shadow-raised transition-transform duration-200 ease-(--ease-brand) hover:-translate-y-0.5"
                >
                  {hasPhoto ? (
                    <AppImage
                      image={ind.image}
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
                      fit="cover"
                      className="aspect-[4/3]"
                    />
                  ) : (
                    <div
                      className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-navy-50"
                      aria-hidden="true"
                    >
                      <div className="absolute -right-6 -bottom-6 size-28 rounded-full bg-brand-red/10" />
                      <div className="absolute top-4 left-4 h-1.5 w-10 -skew-x-[20deg] bg-brand-red" />
                      <Icon
                        name={ind.icon}
                        className="relative size-14 text-navy transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.5}
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="flex items-start justify-between gap-2 text-base font-bold">
                      {ind.name}
                      <ArrowUpRight
                        className="size-4 shrink-0 text-brand-red opacity-60 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-text">
                      {ind.shortDescription}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
