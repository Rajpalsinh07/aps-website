import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import type { Feature } from "@/types";

/** Section 6 – qualitative strengths. No statistics or certifications. */
export function WhyChoose({ features, locale }: { features: Feature[]; locale: Locale }) {
  const t = getPages(locale).home;
  return (
    <section className="section-y" aria-labelledby="why-heading">
      <div className="container-site">
        <SectionHeading
          id="why-heading"
          eyebrow={t.whyEyebrow}
          title={t.whyTitle}
          align="center"
          className="mx-auto"
        />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 3) * 70} className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand-red-50 text-brand-red">
                <Icon name={f.icon} className="size-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-text">
                  {f.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
