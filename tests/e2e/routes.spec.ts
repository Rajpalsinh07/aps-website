import { expect, test } from "@playwright/test";
import { sitemapPaths } from "./helpers";

const paths = sitemapPaths();

test("sitemap lists every public page", () => {
  expect(paths.length).toBeGreaterThanOrEqual(26);
  expect(paths).not.toContain("/kitchen-sink/");
});

test("every sitemap URL returns 200 with one H1, a canonical and a unique title", async ({ page }) => {
  const titles = new Map<string, string>();
  for (const p of paths) {
    const res = await page.goto(p);
    expect(res?.status(), p).toBe(200);
    await expect(page.locator("h1"), p).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]'), p).toHaveAttribute("href", new RegExp(`${p.replace(/\//g, "\\/")}$`));
    const title = await page.title();
    expect(titles.get(title), `duplicate title on ${p}`).toBeUndefined();
    titles.set(title, p);
  }
});

test("unknown URLs show the custom 404 page", async ({ page }) => {
  const res = await page.goto("/no-such-page/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/couldn.t find that page/i);
  const unknownProduct = await page.goto("/products/aps-enterprises/not-a-product/");
  expect(unknownProduct?.status()).toBe(404);
});

test("404 search sends the query to the product listing", async ({ page }) => {
  await page.goto("/no-such-page/");
  await page.getByRole("searchbox", { name: "Search products" }).fill("conduit");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/\/products\/\?q=conduit/);
  await expect(page.getByRole("status")).toContainText("Showing 3 of 15");
});

test("no Content-Security-Policy violations on any page", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (msg) => {
    if (/Content Security Policy|Refused to/i.test(msg.text())) violations.push(`${page.url()}: ${msg.text()}`);
  });
  const res = await page.goto("/");
  expect(res?.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  for (const p of sitemapPaths()) await page.goto(p, { waitUntil: "networkidle" });
  // Interactive paths that lazy-load code.
  await page.goto("/products/aps-enterprises/bopp-packing-tape/");
  await page.getByRole("main").getByRole("button", { name: "Request a Quote" }).first().click();
  await expect(page.getByRole("dialog").getByLabel("Your name")).toBeVisible();
  expect(violations).toEqual([]);
});
