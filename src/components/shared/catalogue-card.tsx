import { Download, ExternalLink } from "lucide-react";
import { AppImage } from "@/components/shared/app-image";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";
import { fmt, type Locale } from "@/i18n/config";
import { getPages } from "@/i18n/pages";
import type { Catalogue, Division } from "@/types";

/**
 * Catalogue card. The PDF is never loaded with the page: "View" opens it in a
 * new tab (the browser's own PDF viewer), "Download" saves it.
 */
export function CatalogueCard({
  catalogue,
  division,
  headingLevel: Heading = "h3",
  locale = "en",
}: {
  catalogue: Catalogue;
  division: Division;
  headingLevel?: "h2" | "h3";
  locale?: Locale;
}) {
  const t = getPages(locale).catalogue;
  const red = division.accent === "red";
  const href = asset(catalogue.file);
  return (
    <article className="flex h-full flex-col gap-6 rounded-xl border bg-white p-5 shadow-card sm:flex-row sm:p-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="block w-36 shrink-0 self-center overflow-hidden rounded-md border shadow-raised transition-transform hover:-rotate-1 sm:w-40 sm:self-start"
      >
        <AppImage image={catalogue.cover} sizes="160px" fit="cover" className="aspect-[595/842]" />
      </a>
      <div className="flex flex-1 flex-col">
        <AppImage
          image={division.logo}
          sizes="120px"
          className="h-10 w-28"
          imgClassName="object-left"
        />
        <Heading className="mt-4 text-xl font-extrabold">{catalogue.title}</Heading>
        <p
          className={cn("mt-1 text-sm font-semibold", red ? "text-brand-red-700" : "text-navy-700")}
        >
          {division.tagline}
        </p>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-text">
          {catalogue.description}
        </p>
        <p className="mt-3 text-xs text-slate-text">
          {fmt(t.pages, { pages: catalogue.pages, size: catalogue.fileSizeLabel })}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild variant={red ? "default" : "secondary"} size="sm">
            <a href={href} target="_blank" rel="noopener noreferrer">
              <ExternalLink aria-hidden="true" /> {t.view}
              <span className="sr-only">{t.viewSr}</span>
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={href} download>
              <Download aria-hidden="true" /> {t.download}
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
