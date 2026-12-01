"use client";

import { ChevronDown, Menu, Phone, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { QuoteButton } from "@/components/forms/quote-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { contactConfig } from "@/config/contact";
import { useI18n } from "@/i18n/client";
import { mainNav, secondaryNav } from "@/config/navigation";
import type { NavigationData } from "@/lib/data/navigation";
import { isActivePath } from "@/lib/paths";
import { cn } from "@/lib/utils";
import { buildContextMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/** Off-canvas menu for screens below `lg`. Products expand per division. */
export function MobileNav({
  nav,
  pathname,
  onOpenSearch,
}: {
  nav: NavigationData;
  pathname: string | null;
  onOpenSearch: () => void;
}) {
  const [open, setOpen] = useState(false);
  const { t, href } = useI18n();

  // Close after navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const linkClass = (href: string) =>
    cn(
      "flex min-h-12 items-center rounded-lg px-3 font-heading text-base font-semibold text-charcoal hover:bg-surface",
      isActivePath(pathname, href) && "bg-navy-50 text-navy",
    );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t.header.openMenu}>
          <Menu className="size-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[min(88vw,24rem)] gap-0 overflow-y-auto p-0 sm:max-w-sm"
      >
        <div className="border-b px-5 pt-5 pb-4">
          <SheetTitle className="font-heading text-lg font-extrabold text-navy">
            {t.header.menuTitle}
          </SheetTitle>
          <SheetDescription className="sr-only">{t.header.menuDescription}</SheetDescription>
        </div>

        <div className="px-3 py-3">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenSearch();
            }}
            className="flex h-12 w-full items-center gap-3 rounded-lg border bg-surface px-3 text-left text-slate-text"
          >
            <Search className="size-5" aria-hidden="true" />
            {t.header.searchProducts}
          </button>
        </div>

        <nav aria-label={t.nav.mobileLabel} className="px-3 pb-3">
          <ul className="grid gap-0.5">
            {mainNav.map((item) =>
              item.href === "/products/" ? (
                <li key={item.href}>
                  <details className="group" open={isActivePath(pathname, href("/products/"))}>
                    <summary
                      className={cn(
                        linkClass(href(item.href)),
                        "cursor-pointer list-none justify-between [&::-webkit-details-marker]:hidden",
                      )}
                    >
                      {t.nav[item.key]}
                      <ChevronDown
                        className="size-4 transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="mt-1 mb-2 grid gap-3 pl-3">
                      <Link
                        href={href("/products/")}
                        className="px-3 py-1 text-sm font-semibold text-navy underline underline-offset-4"
                      >
                        {t.header.allProducts}
                      </Link>
                      {nav.divisions.map((d) => (
                        <div key={d.id}>
                          <Link
                            href={d.href}
                            className={cn(
                              "block px-3 py-1.5 text-xs font-bold tracking-wider uppercase",
                              d.accent === "red" ? "text-brand-red-700" : "text-navy-700",
                            )}
                          >
                            {d.name}
                          </Link>
                          <ul>
                            {nav.products
                              .filter((p) => p.division === d.id)
                              .map((p) => (
                                <li key={p.id}>
                                  <Link
                                    href={p.href}
                                    aria-current={
                                      isActivePath(pathname, p.href) ? "page" : undefined
                                    }
                                    className="flex min-h-11 items-center rounded-md px-3 text-[15px] text-charcoal hover:bg-surface aria-[current=page]:font-semibold aria-[current=page]:text-navy"
                                  >
                                    {p.name.replace(/^APS /, "")}
                                  </Link>
                                </li>
                              ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={href(item.href)}
                    aria-current={isActivePath(pathname, href(item.href)) ? "page" : undefined}
                    className={linkClass(href(item.href))}
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ),
            )}
            {secondaryNav.map((item) => (
              <li key={item.href}>
                <Link href={href(item.href)} className={linkClass(href(item.href))}>
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto grid gap-2 border-t bg-surface p-4">
          <LanguageSwitcher tone="light" className="mb-1 justify-center text-sm text-charcoal" />
          <QuoteButton className="w-full" onClickCapture={() => setOpen(false)} />
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="whatsapp">
              <a
                href={buildWhatsAppUrl(buildContextMessage())}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon aria-hidden="true" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={`tel:${contactConfig.phone.e164}`}>
                <Phone aria-hidden="true" /> {t.header.call}
              </a>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
