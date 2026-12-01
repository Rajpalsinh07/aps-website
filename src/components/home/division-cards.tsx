import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/shared/app-image";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";
import { fmt, localePath } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import type { Category, Division } from "@/types";

/** Section 2 – the two business divisions, red (Enterprises) and navy (Industries). */
export function DivisionCards({
  divisions,
  categories,
  locale,
}: {
  divisions: Division[];
  categories: Category[];
  locale: Locale;
}) {
  const t = getPages(locale).home;
  return (
    <section className="section-y" aria-labelledby="divisions-heading">
      <div className="container-site">
        <SectionHeading
          id="divisions-heading"
          eyebrow={t.divisionsEyebrow}
          title={t.divisionsTitle}
          description={t.divisionsDescription}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {divisions.map((d, i) => {
            const red = d.accent === "red";
            const cats = categories.filter((c) => c.divisionId === d.id);
            return (
              <Reveal key={d.id} delay={i * 80} as="article">
                <div
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-card",
                    red ? "border-t-4 border-t-brand-red" : "border-t-4 border-t-navy",
                  )}
                >
                  <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-start sm:p-8">
                    <div>
                      <AppImage
                        image={d.logo}
                        sizes="180px"
                        className="h-16 w-44"
                        imgClassName="object-left"
                      />
                      <h3 className="mt-5 text-2xl font-extrabold">{d.name}</h3>
                      <p
                        className={cn(
                          "mt-1 font-heading font-bold",
                          red ? "text-brand-red-700" : "text-navy-700",
                        )}
                      >
                        {d.tagline}
                      </p>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "relative mx-6 overflow-hidden rounded-lg sm:mx-8",
                      red ? "bg-brand-red-50" : "bg-navy-50",
                    )}
                  >
                    <AppImage
                      image={d.heroImage}
                      sizes="(min-width: 1024px) 40vw, 90vw"
                      fit="cover"
                      className="aspect-[16/9]"
                      imgClassName="transition-transform duration-500 ease-(--ease-brand) group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="text-[15px] leading-relaxed text-slate-text">
                      {d.shortDescription}
                    </p>
                    <ul
                      className="mt-5 flex flex-wrap gap-2"
                      aria-label={fmt(t.divisionCategories, { division: d.name })}
                    >
                      {cats.map((c) => (
                        <li
                          key={c.id}
                          className="rounded-full border bg-surface px-3 py-1 text-xs font-medium text-charcoal"
                        >
                          {c.name}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-7">
                      <Button asChild variant={red ? "default" : "secondary"}>
                        <Link href={localePath(locale, `/products/${d.id}/`)}>
                          {t.exploreProducts}{" "}
                          <span className="sr-only">
                            {fmt(t.exploreFrom, { division: d.name })}
                          </span>
                          <ArrowRight aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
