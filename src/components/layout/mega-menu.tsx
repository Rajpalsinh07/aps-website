"use client";

import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { NavigationMenu as NM } from "radix-ui";
import type { NavDivision, NavProduct } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";

/**
 * Products mega menu content: one column per division with thumbnails.
 * Rendered inside a Radix NavigationMenu.Content, which supplies keyboard
 * support (arrow keys, Escape) and the correct ARIA wiring.
 */
export function MegaMenuPanel({
  divisions,
  products,
}: {
  divisions: NavDivision[];
  products: NavProduct[];
}) {
  return (
    <div className="container-site py-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr_17rem]">
        {divisions.map((d) => {
          const items = products.filter((p) => p.division === d.id);
          return (
            <section key={d.id} aria-labelledby={`mega-${d.id}`}>
              <div className="mb-4 flex items-end justify-between gap-4 border-b pb-3">
                <div>
                  <p
                    className={cn(
                      "eyebrow",
                      d.accent === "navy" && "text-navy-700",
                    )}
                  >
                    {d.tagline}
                  </p>
                  <h2 id={`mega-${d.id}`} className="mt-1 text-lg font-extrabold">
                    {d.name}
                  </h2>
                </div>
                <NM.Link asChild>
                  <Link
                    href={d.href}
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-navy hover:text-brand-red-700"
                  >
                    View all <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </NM.Link>
              </div>
              <ul className="grid gap-1 sm:grid-cols-2">
                {items.map((p) => (
                  <li key={p.id}>
                    <NM.Link asChild>
                      <Link
                        href={p.href}
                        className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-surface focus-visible:bg-surface"
                      >
                        <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-white">
                          {p.thumb && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={p.thumb}
                              alt=""
                              width={44}
                              height={44}
                              loading="lazy"
                              className="size-full object-contain"
                            />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm leading-tight font-semibold text-charcoal group-hover:text-navy">
                            {p.name.replace(/^APS /, "")}
                          </span>
                          <span className="block truncate text-xs text-slate-text">
                            {p.categoryName}
                          </span>
                        </span>
                      </Link>
                    </NM.Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <aside className="on-dark flex flex-col justify-between rounded-xl bg-navy p-6 text-white">
          <div>
            <p className="eyebrow text-white/70">Product catalogues</p>
            <p className="mt-2 font-heading text-lg leading-snug font-bold text-white">
              Browse the full APS range in our PDF catalogues.
            </p>
          </div>
          <div className="mt-6 grid gap-2">
            <NM.Link asChild>
              <Link
                href="/catalogues/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline"
              >
                <Download className="size-4" aria-hidden="true" /> View catalogues
              </Link>
            </NM.Link>
            <NM.Link asChild>
              <Link
                href="/products/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline"
              >
                <ArrowRight className="size-4" aria-hidden="true" /> All products
              </Link>
            </NM.Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
