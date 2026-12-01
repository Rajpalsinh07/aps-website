import { describe, expect, it, vi } from "vitest";

// `server-only` throws outside a React Server Component; these are plain data modules.
vi.mock("server-only", () => ({}));

import { applications, industries } from "@/data/applications";
import { catalogues } from "@/data/catalogues";
import { categories } from "@/data/categories";
import { company, whyChoose } from "@/data/company";
import { divisions } from "@/data/divisions";
import { enterprisesProducts } from "@/data/products/enterprises";
import { industriesProducts } from "@/data/products/industries";
import {
  isLocalizedPath,
  localeFromPathname,
  localePath,
  stripLocale,
  switchLocalePath,
} from "@/i18n/config";
import { contentGu } from "@/i18n/content/gu";
import { contentHi } from "@/i18n/content/hi";
import type { ContentOverrides } from "@/i18n/content/types";
import { pagesEn } from "@/i18n/pages/en";
import { pagesGu } from "@/i18n/pages/gu";
import { pagesHi } from "@/i18n/pages/hi";
import { uiEn } from "@/i18n/ui/en";
import { uiGu } from "@/i18n/ui/gu";
import { uiHi } from "@/i18n/ui/hi";

/** Every string leaf as "path → value". */
function leaves(obj: unknown, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof obj === "string") out.set(prefix, obj);
  else if (Array.isArray(obj)) obj.forEach((v, i) => leaves(v, `${prefix}[${i}]`).forEach((s, k) => out.set(k, s)));
  else if (obj && typeof obj === "object")
    for (const [k, v] of Object.entries(obj)) leaves(v, prefix ? `${prefix}.${k}` : k).forEach((s, p) => out.set(p, s));
  return out;
}
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe.each([
  ["gu", uiGu, pagesGu, contentGu],
  ["hi", uiHi, pagesHi, contentHi],
] as const)("%s translation", (_lang, ui, pages, content) => {
  it.each([
    ["ui", uiEn, ui],
    ["pages", pagesEn, pages],
  ] as const)("%s dictionary has every key, non-empty, with the same {placeholders}", (_n, en, tr) => {
    const a = leaves(en);
    const b = leaves(tr);
    expect([...b.keys()].sort()).toEqual([...a.keys()].sort());
    for (const [k, v] of a) {
      expect(b.get(k)?.trim(), k).toBeTruthy();
      expect(placeholders(b.get(k)!), k).toEqual(placeholders(v));
    }
  });

  it("content covers every product, division, category, application, industry and catalogue", () => {
    const c = content as ContentOverrides;
    const products = [...enterprisesProducts, ...industriesProducts];
    for (const p of products) {
      const o = c.products[p.id];
      expect(o, p.id).toBeDefined();
      expect(o!.description.length, `${p.id} description`).toBe(p.description.length);
      expect(o!.features.length, `${p.id} features`).toBe(p.features.length);
      expect(o!.benefits.length, `${p.id} benefits`).toBe(p.benefits.length);
    }
    for (const d of divisions) expect(c.divisions[d.id], d.id).toBeDefined();
    for (const x of categories) expect(c.categories[x.id], x.id).toBeTruthy();
    for (const x of applications) expect(c.applications[x.id], x.id).toBeDefined();
    for (const x of industries) expect(c.industries[x.id], x.id).toBeDefined();
    for (const x of catalogues) expect(c.catalogues[x.id], x.id).toBeDefined();
    expect(c.whyChoose).toHaveLength(whyChoose.length);
    expect(c.company.intro).toHaveLength(company.intro.length);
  });
});

describe("language URLs", () => {
  it("prefixes only pages that have a translation", () => {
    expect(localePath("gu", "/")).toBe("/gu/");
    expect(localePath("hi", "/products/aps-industries/gang-box/")).toBe("/hi/products/aps-industries/gang-box/");
    expect(localePath("gu", "/about/")).toBe("/about/");
    expect(localePath("gu", "/applications/#carton-sealing")).toBe("/applications/#carton-sealing");
    expect(localePath("en", "/contact/")).toBe("/contact/");
    expect(isLocalizedPath("/become-a-dealer/")).toBe(true);
  });

  it("reads and switches the language of a path", () => {
    expect(localeFromPathname("/gu/contact/")).toBe("gu");
    expect(localeFromPathname("/hi")).toBe("hi");
    expect(localeFromPathname("/guide/")).toBe("en");
    expect(stripLocale("/hi/products/")).toBe("/products/");
    expect(switchLocalePath("/gu/products/", "hi")).toBe("/hi/products/");
    expect(switchLocalePath("/gu/products/", "en")).toBe("/products/");
    expect(switchLocalePath("/about/", "gu")).toBe("/gu/");
  });
});
