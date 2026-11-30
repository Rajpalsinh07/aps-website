import { Info } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { legalConfig } from "@/config/legal";

/** Shared layout for Privacy Policy and Terms: banner + readable prose column. */
export function LegalPage({
  title,
  description,
  href,
  children,
}: {
  title: string;
  description: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <main id="main-content" className="flex-1">
      <PageBanner title={title} description={description} breadcrumbs={[{ name: title, href }]} />
      <section className="section-y">
        <div className="container-site">
          <article className="mx-auto max-w-3xl text-[17px] leading-relaxed text-charcoal [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-extrabold [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
            <p className="mt-0! text-sm text-slate-text">Last updated: {legalConfig.lastUpdated}</p>
            {!legalConfig.reviewed && (
              <p className="flex gap-3 rounded-lg border border-navy/15 bg-navy-50 p-4 text-sm text-navy">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                This document is being finalised and may be updated. For any question, please
                contact us.
              </p>
            )}
            {children}
          </article>
        </div>
      </section>
    </main>
  );
}
