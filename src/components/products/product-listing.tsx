"use client";

import { PackageSearch, Search, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState } from "react";
import { QuoteButton } from "@/components/forms/quote-button";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import { searchProducts, type SearchableProduct } from "@/lib/search";
import { cn } from "@/lib/utils";

/**
 * Filterable product grid.
 *
 * Cards are rendered on the server and passed in as `card` nodes, so the
 * client bundle only carries the small search index, not the image manifest.
 *
 * URL state: `?q=…&division=…&category=…` (shareable). The URL is updated
 * with `history.replaceState`, which Next.js keeps in sync with
 * `useSearchParams` without a navigation.
 *
 * Without JavaScript the Suspense fallback (`ProductListing` with no filters)
 * is what is in the HTML: the full grid, with the filter bar hidden by CSS.
 */

export interface ListingItem extends SearchableProduct {
  card: React.ReactNode;
}

export interface ListingOption {
  id: string;
  name: string;
  divisionId?: string;
}

export interface ListingState {
  q: string;
  division: string | null;
  category: string | null;
}

interface ListingProps {
  items: ListingItem[];
  categories: ListingOption[];
  /** Shown only on /products (all divisions). */
  divisions?: ListingOption[];
  /** Noun for the count, e.g. "APS Enterprises products". */
  label?: string;
}

const EMPTY: ListingState = { q: "", division: null, category: null };

function readState(params: URLSearchParams, props: ListingProps): ListingState {
  const division = params.get("division");
  const category = params.get("category");
  const validDivision = props.divisions?.some((d) => d.id === division) ? division : null;
  const validCategory = props.categories.some(
    (c) => c.id === category && (!validDivision || c.divisionId === validDivision),
  )
    ? category
    : null;
  return {
    q: (params.get("q") ?? "").slice(0, 80),
    division: validDivision,
    category: validCategory,
  };
}

function stateToQuery(state: ListingState): string {
  const params = new URLSearchParams();
  if (state.q.trim()) params.set("q", state.q.trim());
  if (state.division) params.set("division", state.division);
  if (state.category) params.set("category", state.category);
  return params.toString();
}

function writeUrl(state: ListingState) {
  const qs = stateToQuery(state);
  window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
}

/** Reads the initial filters from the URL. Must be inside `<Suspense>`. */
export function ProductListingFromUrl(props: ListingProps) {
  const params = useSearchParams();
  const initialState = readState(params, props);
  // Drop unknown or mismatched filters (e.g. ?category=bogus) from the address bar.
  useEffect(() => {
    if (params.toString() !== stateToQuery(initialState)) writeUrl(initialState);
    // Only on first load: later changes are written by `update`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <ProductListing {...props} initialState={initialState} syncUrl />;
}

export function ProductListing({
  items,
  categories,
  divisions,
  label: labelProp,
  initialState = EMPTY,
  syncUrl = false,
}: ListingProps & { initialState?: ListingState; syncUrl?: boolean }) {
  const { t: ui } = useI18n();
  const t = ui.listing;
  const label = labelProp ?? t.defaultLabel;
  const [state, setState] = useState(initialState);
  const searchId = useId();
  const headingId = useId();

  const update = (patch: Partial<ListingState>) => {
    const next = { ...state, ...patch };
    // A category from the other division no longer applies.
    if (next.division && next.category) {
      const cat = categories.find((c) => c.id === next.category);
      if (cat?.divisionId && cat.divisionId !== next.division) next.category = null;
    }
    setState(next);
    if (syncUrl) writeUrl(next);
  };

  const visibleCategories = categories.filter(
    (c) => !state.division || c.divisionId === state.division,
  );

  const results = useMemo(() => {
    const filtered = items.filter(
      (p) =>
        (!state.division || p.division === state.division) &&
        (!state.category || p.category === state.category),
    );
    return searchProducts(state.q, filtered);
  }, [items, state]);

  const filtered = state.q.trim() !== "" || state.division !== null || state.category !== null;
  const clear = () => update(EMPTY);

  return (
    <div>
      <div
        data-js-only
        role="search"
        aria-label={fmt(t.filterLabel, { label })}
        className="grid gap-4 rounded-xl border bg-white p-4 shadow-card sm:p-5"
      >
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            {fmt(t.searchLabel, { label })}
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-slate-text"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            value={state.q}
            maxLength={80}
            onChange={(e) => update({ q: e.target.value })}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            className="h-12 w-full rounded-lg border border-input bg-white pr-11 pl-11 text-base text-charcoal outline-none placeholder:text-slate-text focus-visible:border-navy [&::-webkit-search-cancel-button]:hidden"
          />
          {state.q && (
            <button
              type="button"
              onClick={() => update({ q: "" })}
              className="absolute top-1/2 right-1 flex size-10 -translate-y-1/2 items-center justify-center rounded-md text-slate-text hover:bg-surface hover:text-navy"
            >
              <X className="size-4" aria-hidden="true" />
              <span className="sr-only">{t.clearSearch}</span>
            </button>
          )}
        </div>

        {divisions && (
          <ChipGroup
            label={t.division}
            options={divisions}
            value={state.division}
            allLabel={t.allDivisions}
            onChange={(division) => update({ division })}
          />
        )}
        {visibleCategories.length > 1 && (
          <ChipGroup
            label={t.category}
            options={visibleCategories}
            value={state.category}
            allLabel={t.allCategories}
            onChange={(category) => update({ category })}
          />
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h2 id={headingId} className="sr-only">
          {t.heading}
        </h2>
        <p role="status" aria-live="polite" className="text-sm text-slate-text">
          {filtered
            ? rich(t.showing, {
                count: <strong className="text-charcoal">{results.length}</strong>,
                total: items.length,
                label,
              })
            : rich(t.total, {
                total: <strong className="text-charcoal">{items.length}</strong>,
                label,
              })}
        </p>
        {filtered && results.length > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={clear} data-js-only>
            <X aria-hidden="true" /> {t.clearFilters}
          </Button>
        )}
      </div>

      {results.length > 0 ? (
        <ul
          aria-labelledby={headingId}
          className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {results.map((p) => (
            <li key={p.id}>{p.card}</li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 flex flex-col items-center rounded-xl border border-dashed bg-white px-6 py-14 text-center">
          <PackageSearch className="size-10 text-navy/40" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-bold">{t.emptyTitle}</h3>
          <p className="mt-2 max-w-md text-slate-text">
            {state.q.trim()
              ? rich(t.emptyQuery, {
                  query: <span className="font-semibold text-charcoal">{state.q.trim()}</span>,
                  filters: state.category || state.division ? t.emptyWithFilters : "",
                })
              : t.emptyNoQuery}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button type="button" variant="secondary" onClick={clear}>
              {t.clearFilters}
            </Button>
            <QuoteButton variant="outline">{t.askAboutProduct}</QuoteButton>
          </div>
        </div>
      )}
    </div>
  );
}

function ChipGroup({
  label,
  options,
  value,
  allLabel,
  onChange,
}: {
  label: string;
  options: ListingOption[];
  value: string | null;
  allLabel: string;
  onChange: (value: string | null) => void;
}) {
  const chip = (active: boolean) =>
    cn(
      "inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors",
      active
        ? "border-navy bg-navy text-white"
        : "border-line bg-white text-charcoal hover:border-navy/40 hover:bg-navy-50",
    );
  return (
    <div role="group" aria-label={label} className="flex min-w-0 items-center gap-3">
      <span
        className="hidden w-20 shrink-0 text-xs font-bold tracking-wider text-slate-text uppercase md:block"
        aria-hidden="true"
      >
        {label}
      </span>
      <div className="-mx-1 flex min-w-0 [scrollbar-width:thin] gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible md:pb-0">
        <button
          type="button"
          aria-pressed={value === null}
          onClick={() => onChange(null)}
          className={chip(value === null)}
        >
          {allLabel}
        </button>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(value === o.id ? null : o.id)}
            className={chip(value === o.id)}
          >
            {o.name}
          </button>
        ))}
      </div>
    </div>
  );
}
