import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import type { Catalogue, Division } from "@/types";

/**
 * Section 7 – compact catalogue band. The full cards (cover, pages, view and
 * download) live on /catalogues/; here a download button per division is enough.
 */
export function CatalogueSection({
  catalogues,
  divisions,
}: {
  catalogues: Catalogue[];
  divisions: Division[];
}) {
  return (
    <section className="bg-surface py-12 sm:py-14" aria-labelledby="catalogues-heading">
      <div className="container-site flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="eyebrow">Product catalogues</p>
          <h2 id="catalogues-heading" className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Download the full range as PDF
          </h2>
          <Link
            href="/catalogues/"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline-offset-4 hover:text-brand-red-700 hover:underline"
          >
            View all catalogues <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="flex flex-col gap-3 sm:flex-row">
          {catalogues.map((c) => {
            const division = divisions.find((d) => d.id === c.divisionId);
            if (!division) return null;
            return (
              <li key={c.id}>
                <Button asChild variant="outline" size="lg" className="w-full bg-white sm:w-auto">
                  <a href={asset(c.file)} download>
                    <Download aria-hidden="true" /> {division.name}
                    <span className="text-xs font-normal text-slate-text">
                      {c.fileSizeLabel}
                    </span>
                  </a>
                </Button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
