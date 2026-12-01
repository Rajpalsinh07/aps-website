"use client";

import { Command as Cmdk } from "cmdk";
import { ArrowRight, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import type { NavProduct } from "@/lib/data/navigation";
import { searchProducts } from "@/lib/search";

/**
 * Site-wide product search (Ctrl/⌘ K). Filters the static product index on
 * the client with `searchProducts`; cmdk supplies listbox keyboard handling.
 */
export function ProductSearch({
  open,
  onOpenChange,
  products,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  products: NavProduct[];
}) {
  const router = useRouter();
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchProducts(query, products), [query, products]);

  const go = (href: string) => {
    onOpenChange(false);
    setQuery("");
    router.push(href);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setQuery("");
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="top-[12vh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl sm:p-0"
      >
        <DialogTitle className="sr-only">{t.header.searchProducts}</DialogTitle>
        <DialogDescription className="sr-only">{t.search.description}</DialogDescription>
        <Cmdk
          shouldFilter={false}
          label={t.header.searchProducts}
          loop
          className="flex min-w-0 flex-col"
        >
          <div className="flex items-center gap-3 border-b px-4">
            <Search className="size-5 shrink-0 text-slate-text" aria-hidden="true" />
            <Cmdk.Input
              value={query}
              onValueChange={setQuery}
              placeholder={t.search.placeholder}
              className="h-14 w-full bg-transparent text-base text-charcoal outline-none placeholder:text-slate-text"
              autoFocus
            />
            <kbd className="hidden rounded border bg-surface px-1.5 py-0.5 text-[11px] font-medium text-slate-text sm:block">
              Esc
            </kbd>
          </div>
          <Cmdk.List className="max-h-[min(60vh,28rem)] overflow-y-auto p-2">
            <Cmdk.Empty className="px-3 py-10 text-center text-sm text-slate-text">
              {fmt(t.search.empty, { query })}
            </Cmdk.Empty>
            {["aps-enterprises", "aps-industries"].map((division) => {
              const items = results.filter((p) => p.division === division);
              if (!items.length) return null;
              return (
                <Cmdk.Group
                  key={division}
                  heading={items[0]!.divisionName}
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-slate-text [&_[cmdk-group-heading]]:uppercase"
                >
                  {items.map((p) => (
                    <Cmdk.Item
                      key={p.id}
                      value={p.id}
                      onSelect={() => go(p.href)}
                      className="group flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 data-[selected=true]:bg-navy-50"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-white">
                        {p.thumb && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.thumb}
                            alt=""
                            width={44}
                            height={44}
                            className="size-full object-contain"
                          />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-charcoal">{p.name}</span>
                        <span className="block truncate text-xs text-slate-text">
                          {p.shortDescription}
                        </span>
                      </span>
                      <ArrowRight
                        className="size-4 text-navy opacity-0 group-data-[selected=true]:opacity-100"
                        aria-hidden="true"
                      />
                    </Cmdk.Item>
                  ))}
                </Cmdk.Group>
              );
            })}
          </Cmdk.List>
        </Cmdk>
      </DialogContent>
    </Dialog>
  );
}
