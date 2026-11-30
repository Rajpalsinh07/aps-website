import { expect, test } from "@playwright/test";

test("header search finds a product and Enter opens it", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard shortcut is a desktop feature");
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("combobox").fill("double sided");
  await expect(dialog.getByRole("option").first()).toContainText("Double-Sided");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/double-sided-adhesive-tape\/$/);
});

test("division and category filters, empty state and Clear filters", async ({ page }) => {
  await page.goto("/products/");
  const status = page.getByRole("status");
  await expect(status).toContainText("15 products");

  const filters = page.getByRole("search", { name: /filter products/i });
  await filters.getByRole("button", { name: "APS Industries" }).click();
  await expect(status).toContainText("Showing 7 of 15");
  await expect(page).toHaveURL(/division=aps-industries/);

  await filters.getByRole("button", { name: "Conduits & Cable Fixing" }).click();
  await expect(status).toContainText("Showing 3 of 15");

  await filters.getByRole("searchbox").fill("zzzz");
  await expect(page.getByRole("heading", { name: "No products match your search" })).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(status).toContainText("15 products");
  await expect(page).toHaveURL(/\/products\/$/);
});

test("filter state survives a reload and is shareable", async ({ page }) => {
  await page.goto("/products/aps-enterprises/?category=masking-tapes");
  await expect(page.getByRole("status")).toContainText("Showing 1 of 8");
  await page.reload();
  await expect(page.getByRole("status")).toContainText("Showing 1 of 8");
  await expect(page.getByRole("button", { name: "Masking & Surface Protection" })).toHaveAttribute("aria-pressed", "true");
});

test("invalid URL filters are ignored", async ({ page }) => {
  await page.goto("/products/aps-industries/?category=masking-tapes&division=bogus");
  await expect(page.getByRole("status")).toContainText("7 APS Industries products");
});
