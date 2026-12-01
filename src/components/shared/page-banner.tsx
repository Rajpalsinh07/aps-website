import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface PageBannerProps {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs: Crumb[];
  accent?: "red" | "navy";
  children?: React.ReactNode;
  /** Optional media (logo, image) shown on the right on large screens. */
  aside?: React.ReactNode;
  locale?: Locale;
}

/** Inner-page header: navy band, breadcrumb, H1, short intro. */
export function PageBanner({
  title,
  description,
  eyebrow,
  breadcrumbs,
  accent = "red",
  children,
  aside,
  locale = "en",
}: PageBannerProps) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 right-0 hidden w-1/3 translate-x-24 skew-x-[-14deg] lg:block",
          accent === "red" ? "bg-brand-red/90" : "bg-navy-700",
        )}
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-brand-red" />
      <div className="container-site relative grid gap-8 py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:py-16">
        <div className="max-w-3xl">
          <Breadcrumbs items={breadcrumbs} tone="dark" className="mb-6" locale={locale} />
          {eyebrow && <p className="eyebrow mb-3 text-white/80">{eyebrow}</p>}
          <h1 className="type-display font-extrabold text-white">{title}</h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>
        {aside && <div className="relative hidden lg:block">{aside}</div>}
      </div>
    </section>
  );
}
