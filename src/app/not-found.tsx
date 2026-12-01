import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { SiteChrome } from "@/components/layout/site-chrome";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import { getDivisions } from "@/lib/data/catalog";
import { divisionPath } from "@/lib/paths";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default async function NotFound() {
  const divisions = await getDivisions();
  const links = [
    ...divisions.map((d) => ({ label: `${d.name} products`, href: divisionPath(d.id) })),
    { label: "Applications", href: "/applications/" },
    { label: "Catalogues", href: "/catalogues/" },
    { label: "Contact us", href: "/contact/" },
  ];

  return (
    <>
      <SiteChrome locale="en" />
      <main id="main-content" className="flex-1">
        <section className="section-y">
          <div className="container-site max-w-2xl! text-center">
            <p
              className="font-heading text-7xl font-extrabold text-brand-red sm:text-8xl"
              aria-hidden="true"
            >
              404
            </p>
            <h1 className="type-h2 mt-2 font-extrabold">We couldn&rsquo;t find that page</h1>
            <p className="mt-4 text-lg text-slate-text">
              The page may have moved, or the link may be incorrect. Search our products or try one
              of the links below.
            </p>

            <form
              action={asset("/products/")}
              method="get"
              role="search"
              className="mx-auto mt-8 flex max-w-lg gap-2"
            >
              <label htmlFor="nf-search" className="sr-only">
                Search products
              </label>
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-slate-text"
                  aria-hidden="true"
                />
                <input
                  id="nf-search"
                  name="q"
                  type="search"
                  maxLength={80}
                  placeholder="e.g. masking tape, conduit"
                  className="h-12 w-full rounded-lg border border-input bg-white pr-3 pl-11 text-base outline-none placeholder:text-slate-text focus-visible:border-navy"
                />
              </div>
              <Button type="submit" variant="secondary" className="h-12">
                Search
              </Button>
            </form>

            <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between rounded-lg border bg-white px-4 py-3 font-semibold text-navy hover:border-navy/30 hover:bg-navy-50"
                  >
                    {l.label}
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" className="mt-8">
              <Link href="/">Back to home</Link>
            </Button>
          </div>
        </section>
      </main>
      {/* The root layout has no header or footer (each language layout adds its own). */}
      <SiteFooter />
    </>
  );
}
