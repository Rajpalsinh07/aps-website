import { ChevronLeft, ChevronRight, House } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/shared/json-ld";
import { type Locale, localePath } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  href: string;
}

/**
 * Visible breadcrumb trail + BreadcrumbList JSON-LD. "Home" is added automatically.
 * On phones the full trail wraps onto two lines, so it collapses to a single
 * "‹ Parent" back link; the full trail shows from `sm` up.
 */
export function Breadcrumbs({
  items,
  className,
  tone = "light",
  locale = "en",
}: {
  items: Crumb[];
  className?: string;
  tone?: "light" | "dark";
  locale?: Locale;
}) {
  const t = getUi(locale).breadcrumb;
  const trail: Crumb[] = [{ name: t.home, href: localePath(locale, "/") }, ...items];
  const parent = trail[trail.length - 2];
  return (
    <nav aria-label={t.label} className={cn("text-sm", className)}>
      {parent && (
        <Link
          href={parent.href}
          className={cn(
            "-my-2 inline-flex min-h-11 items-center gap-1 font-medium underline-offset-4 hover:underline sm:hidden",
            tone === "dark" ? "text-white/85 hover:text-white" : "text-slate-text hover:text-navy",
          )}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          <span className="sr-only">{t.backTo}</span>
          {parent.name}
        </Link>
      )}
      <ol
        className={cn(
          "hidden flex-wrap items-center gap-1.5 sm:flex",
          tone === "dark" ? "text-white/75" : "text-slate-text",
        )}
      >
        {trail.map((crumb, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={crumb.href} className="inline-flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />}
              {last ? (
                <span
                  aria-current="page"
                  className={cn("font-medium", tone === "dark" ? "text-white" : "text-charcoal")}
                >
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className={cn(
                    "inline-flex items-center gap-1 underline-offset-4 hover:underline",
                    tone === "dark" ? "hover:text-white" : "hover:text-navy",
                  )}
                >
                  {i === 0 && <House className="size-3.5" aria-hidden="true" />}
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </nav>
  );
}
