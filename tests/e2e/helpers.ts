import { readFileSync } from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";

/** Site paths from the built sitemap (origin and base path stripped). */
export function sitemapPaths(): string[] {
  const xml = readFileSync(path.join(process.cwd(), "out", "sitemap.xml"), "utf8");
  const base = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const p = new URL(m[1]!).pathname;
    return base && p.startsWith(base) ? p.slice(base.length) || "/" : p;
  });
}

/** Record window.open calls instead of opening WhatsApp. Call before page.goto. */
export async function captureWindowOpen(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __opened: string[] };
    w.__opened = [];
    window.open = ((url?: string | URL) => {
      w.__opened.push(String(url));
      return null;
    }) as typeof window.open;
  });
}

export async function openedUrls(page: Page): Promise<string[]> {
  return page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
}

/** Decoded `text=` of a wa.me URL. */
export function whatsappText(url: string): string {
  return new URL(url).searchParams.get("text") ?? "";
}
