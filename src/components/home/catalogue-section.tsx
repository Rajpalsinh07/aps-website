import { CatalogueCard } from "@/components/shared/catalogue-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Catalogue, Division } from "@/types";

/** Section 7 – the two approved PDF catalogues. */
export function CatalogueSection({
  catalogues,
  divisions,
}: {
  catalogues: Catalogue[];
  divisions: Division[];
}) {
  return (
    <section className="section-y bg-surface" aria-labelledby="catalogues-heading">
      <div className="container-site">
        <SectionHeading
          id="catalogues-heading"
          eyebrow="Product catalogues"
          title="Download our catalogues"
          description="Each catalogue shows the full division range with product highlights and applications."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {catalogues.map((c, i) => {
            const division = divisions.find((d) => d.id === c.divisionId);
            return division ? (
              <Reveal key={c.id} delay={i * 80}>
                <CatalogueCard catalogue={c} division={division} />
              </Reveal>
            ) : null;
          })}
        </div>
      </div>
    </section>
  );
}
