import { expect, test } from "@playwright/test";

test.describe("desktop header", () => {
  test.skip(({ isMobile }) => isMobile, "desktop navigation only");

  test("mega menu opens by mouse and lists both divisions", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await nav.getByRole("button", { name: "Products" }).click();
    await expect(page.getByRole("link", { name: /APS Masking Tape/ }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /APS Two-Pin Plug/ }).first()).toBeVisible();
  });

  test("mega menu works with the keyboard and Escape closes it", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Products" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
  });

  test("current section is marked active", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About Us" })).toHaveAttribute("aria-current", "page");
  });

  test("skip link moves focus to the main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: /skip to main content/i });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);
  });
});

for (const width of [320, 375]) {
  test(`mobile menu opens, traps focus and closes at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto("/");
    const open = page.getByRole("button", { name: "Open menu" });
    await open.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    // Focus stays inside the menu while tabbing.
    for (let i = 0; i < 25; i++) await page.keyboard.press("Tab");
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
  });
}

test("mobile menu navigates to a product", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.locator("summary", { hasText: "Products" }).click();
  await dialog.getByRole("link", { name: /Gang Box/ }).click();
  await expect(page).toHaveURL(/\/products\/aps-industries\/gang-box\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("APS Gang Box");
});
