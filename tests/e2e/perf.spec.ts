import { expect, test } from "@playwright/test";

/**
 * Lab Core Web Vitals under mobile-like conditions (Chromium only): 4× CPU
 * slowdown and a throttled "fast 3G / slow 4G" network, similar to
 * Lighthouse's mobile profile, but applied in real time (Lighthouse simulates
 * it, which reports lower blocking time).
 *
 * Budgets: LCP < 2.5 s and CLS < 0.1 (Core Web Vitals "good"). TBT < 400 ms is
 * a regression guard for this harsher setup: the baseline on 30 Nov 2026 was
 * 230–300 ms, almost all of it React hydration in one task after first paint.
 */
const PAGES = [
  "/",
  "/products/",
  "/products/aps-enterprises/bopp-packing-tape/",
  "/contact/",
  "/applications/",
];

// One at a time so throttled runs do not compete for CPU.
test.describe.configure({ mode: "default" });

for (const path of PAGES) {
  test(`web vitals: ${path}`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "CDP throttling is Chromium-only");
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 150,
      downloadThroughput: (1.6 * 1024 * 1024) / 8,
      uploadThroughput: (750 * 1024) / 8,
    });

    await page.addInitScript(() => {
      const w = window as unknown as { __v: { lcp: number; cls: number; tbt: number; lcpEl: string } };
      w.__v = { lcp: 0, cls: 0, tbt: 0, lcpEl: "" };
      const tasks: { start: number; dur: number }[] = [];
      (window as unknown as { __tasks: typeof tasks }).__tasks = tasks;
      new PerformanceObserver((l) => {
        for (const e of l.getEntries() as (PerformanceEntry & { element?: Element })[]) {
          w.__v.lcp = e.startTime;
          w.__v.lcpEl = e.element ? `${e.element.tagName.toLowerCase()}.${String(e.element.className).slice(0, 40)}` : "";
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
          if (!e.hadRecentInput) w.__v.cls += e.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) tasks.push({ start: e.startTime, dur: e.duration });
      }).observe({ type: "longtask", buffered: true });
    });

    await page.goto(path, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    // Like Lighthouse: Total Blocking Time counts long tasks after First Contentful Paint.
    const v = await page.evaluate(() => {
      const w = window as unknown as {
        __v: { lcp: number; cls: number; tbt: number; lcpEl: string };
        __tasks: { start: number; dur: number }[];
      };
      const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
      w.__v.tbt = w.__tasks.reduce((sum, t) => {
        const end = t.start + t.dur;
        if (end <= fcp) return sum;
        return sum + Math.max(0, end - Math.max(t.start, fcp) - 50);
      }, 0);
      return { ...w.__v, fcp, tasks: w.__tasks.map((t) => Math.round(t.dur)) };
    });
    test.info().annotations.push({
      type: "vitals",
      description: `LCP ${Math.round(v.lcp)} ms (${v.lcpEl}) · CLS ${v.cls.toFixed(3)} · TBT ${Math.round(v.tbt)} ms`,
    });
    console.log(`${path}  FCP ${Math.round(v.fcp)}  LCP ${Math.round(v.lcp)} ms (${v.lcpEl})  CLS ${v.cls.toFixed(3)}  TBT ${Math.round(v.tbt)} ms  long tasks ${v.tasks.join(",")}`);
    expect(v.lcp).toBeLessThan(2500);
    expect(v.cls).toBeLessThan(0.1);
    expect(v.tbt).toBeLessThan(400);
  });
}
