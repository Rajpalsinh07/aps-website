import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** Every public page, plus the open quote modal and gallery lightbox. */
const PAGES = [
  "/",
  "/about/",
  "/products/",
  "/products/aps-enterprises/",
  "/products/aps-industries/",
  "/products/aps-enterprises/bopp-packing-tape/",
  "/products/aps-enterprises/g20-premium-gold-fr-pvc-tape/",
  "/products/aps-industries/two-pin-plug/",
  "/applications/",
  "/catalogues/",
  "/become-a-dealer/",
  "/contact/",
  "/privacy-policy/",
  "/terms-and-conditions/",
  "/this-page-does-not-exist/",
];

const scan = (page: import("@playwright/test").Page) =>
  new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]);

/** Show reveal-on-scroll content so colour contrast is measured on final colours. */
async function settle(page: import("@playwright/test").Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
}

function report(violations: Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"]) {
  return violations.map((v) => `${v.impact} ${v.id}: ${v.help}\n  ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join("\n  ")}`).join("\n");
}

for (const path of PAGES) {
  test(`axe: ${path}`, async ({ page }) => {
    await settle(page);
    await page.goto(path);
    const { violations } = await scan(page).analyze();
    expect(violations, report(violations)).toEqual([]);
  });
}

test("axe: quote modal open", async ({ page }) => {
  await settle(page);
  await page.goto("/products/aps-enterprises/masking-tape/");
  await page.getByRole("button", { name: "Request a Quote" }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const { violations } = await scan(page).include('[role="dialog"]').analyze();
  expect(violations, report(violations)).toEqual([]);
});

test("axe: gallery lightbox open", async ({ page }) => {
  await settle(page);
  await page.goto("/products/aps-enterprises/bopp-packing-tape/");
  await page.getByRole("button", { name: "View larger image" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const { violations } = await scan(page).include('[role="dialog"]').analyze();
  expect(violations, report(violations)).toEqual([]);
});

test("axe: product search open", async ({ page }) => {
  await settle(page);
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.type("tape");
  const { violations } = await scan(page).include('[role="dialog"]').analyze();
  expect(violations, report(violations)).toEqual([]);
});

test("axe: mobile menu open", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile menu only exists below lg");
  await settle(page);
  await page.goto("/");
  await page.getByRole("button", { name: /menu/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const { violations } = await scan(page).include('[role="dialog"]').analyze();
  expect(violations, report(violations)).toEqual([]);
});
