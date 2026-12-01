import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("homepage content is visible without JavaScript", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  // Reveal-on-scroll content must not be hidden when JS is off.
  const hidden = await page.locator("[data-reveal]").evaluateAll((els) =>
    els.filter((e) => getComputedStyle(e).opacity === "0").length,
  );
  expect(hidden).toBe(0);
});

test("full product grid is in the HTML and filters are hidden", async ({ page }) => {
  await page.goto("/products/");
  // Each card is one link to its product page (the stretched title link).
  await expect(page.locator('main article a[href*="/products/aps-"]')).toHaveCount(15);
  await expect(page.getByRole("search", { name: /filter products/i })).toBeHidden();
});

test("plain links navigate without JavaScript", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav links");
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Contact Us" }).click();
  await expect(page).toHaveURL(/\/contact\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contact APS");
});
