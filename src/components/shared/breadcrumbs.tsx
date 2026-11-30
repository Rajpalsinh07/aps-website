import { ChevronRight, House } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  href: string;
}

/** Visible breadcrumb trail + BreadcrumbList JSON-LD. "Home" is added automatically. */
export function Breadcrumbs({
  items,
  className,
  tone = "light",
}: {
  items: Crumb[];
  className?: string;
  tone?: "light" | "dark";
}) {
  const trail: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5",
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
