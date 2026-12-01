"use client";

import { ChevronDown, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationMenu as NM } from "radix-ui";
import { useEffect, useState } from "react";
import { QuoteButton } from "@/components/forms/quote-button";
import { MegaMenuPanel } from "@/components/layout/mega-menu";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { mainNav } from "@/config/navigation";
import { useI18n } from "@/i18n/client";
import type { NavigationData } from "@/lib/data/navigation";
import { isActivePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

// cmdk + the search index load on first use (Ctrl/⌘ K or the search button).
const ProductSearch = dynamic(
  () => import("@/components/layout/product-search").then((m) => m.ProductSearch),
  {
    ssr: false,
  },
);

const linkBase =
  "relative inline-flex h-11 items-center px-2.5 font-heading text-[14px] font-semibold whitespace-nowrap text-charcoal transition-colors hover:text-navy xl:px-3 xl:text-[15px] after:absolute after:inset-x-2.5 xl:after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-red after:transition-transform after:duration-200 hover:after:scale-x-100 data-[active=true]:text-navy data-[active=true]:after:scale-x-100";

/**
 * Sticky main header: logos, primary navigation with a Products mega menu,
 * product search, Get a Quote, and the mobile menu below `lg`.
 */
export function SiteHeader({ nav, brand }: { nav: NavigationData; brand: React.ReactNode }) {
  const pathname = usePathname();
  const { t, href } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // Mount the search (and download cmdk) only after it is first opened.
  const [searchUsed, setSearchUsed] = useState(false);
  if (searchOpen && !searchUsed) setSearchUsed(true);
  const [menuValue, setMenuValue] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mega menu after navigating (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuValue("");
  }

  // Ctrl/⌘ + K opens product search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-white transition-shadow duration-200",
        scrolled ? "border-line shadow-raised" : "border-transparent",
      )}
    >
      <div className="container-site flex h-18 items-center gap-4 lg:h-20">
        <Link
          href={href("/")}
          className="flex shrink-0 items-center gap-3"
          aria-label={t.nav.homeLogoLabel}
        >
          {brand}
        </Link>

        <NM.Root
          value={menuValue}
          onValueChange={setMenuValue}
          aria-label={t.nav.mainLabel}
          className="ml-auto hidden lg:block [&>div]:static!"
          delayDuration={80}
        >
          <NM.List className="flex items-center">
            {mainNav.map((item) =>
              item.href === "/products/" ? (
                <NM.Item key={item.href} value="products">
                  <NM.Trigger
                    data-active={isActivePath(pathname, href(item.href))}
                    className={cn(
                      linkBase,
                      "group gap-1 data-[state=open]:text-navy data-[state=open]:after:scale-x-100",
                    )}
                  >
                    {t.nav[item.key]}
                    <ChevronDown
                      className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                      aria-hidden="true"
                    />
                  </NM.Trigger>
                  {/* No Viewport: the panel is positioned against the sticky <header>, so it spans the full width. */}
                  <NM.Content className="absolute inset-x-0 top-full border-t border-b bg-white shadow-raised data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out">
                    <MegaMenuPanel divisions={nav.divisions} products={nav.products} />
                  </NM.Content>
                </NM.Item>
              ) : (
                <NM.Item key={item.href}>
                  <NM.Link asChild active={isActivePath(pathname, href(item.href))}>
                    <Link
                      href={href(item.href)}
                      data-active={isActivePath(pathname, href(item.href))}
                      aria-current={isActivePath(pathname, href(item.href)) ? "page" : undefined}
                      className={linkBase}
                    >
                      {t.nav[item.key]}
                    </Link>
                  </NM.Link>
                </NM.Item>
              ),
            )}
          </NM.List>
        </NM.Root>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setSearchOpen(true)}
            aria-label={t.header.searchProducts}
            aria-keyshortcuts="Control+K Meta+K"
          >
            <Search className="size-5" aria-hidden="true" />
          </Button>
          <QuoteButton className="hidden sm:inline-flex" />
          <MobileNav nav={nav} pathname={pathname} onOpenSearch={() => setSearchOpen(true)} />
        </div>
      </div>

      {searchUsed && (
        <ProductSearch open={searchOpen} onOpenChange={setSearchOpen} products={nav.products} />
      )}
    </header>
  );
}
