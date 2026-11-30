import { expect, test } from "@playwright/test";

test("gallery thumbnails and lightbox with arrows, Escape and focus return", async ({ page }) => {
  await page.goto("/products/aps-enterprises/bopp-packing-tape/");
  const thumbs = page.getByRole("list", { name: "Choose image" }).getByRole("button");
  await expect(thumbs).toHaveCount(3);
  await thumbs.nth(1).click();
  await expect(thumbs.nth(1)).toHaveAttribute("aria-current", "true");

  const open = page.getByRole("button", { name: "View larger image" });
  await open.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("2 / 3");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("3 / 3");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("1 / 3");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test("single-image products have no thumbnails or arrows", async ({ page }) => {
  await page.goto("/products/aps-industries/two-pin-plug/");
  await expect(page.getByRole("list", { name: "Choose image" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Next image" })).toHaveCount(0);
});

test("empty sections are hidden; confirmed specs are shown", async ({ page }) => {
  await page.goto("/products/aps-enterprises/masking-tape/");
  await expect(page.getByRole("heading", { name: "Specifications" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Colours" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Sizes" })).toHaveCount(0);

  await page.goto("/products/aps-enterprises/g20-premium-gold-fr-pvc-tape/");
  const table = page.getByRole("table");
  await expect(table).toContainText("8 m");
  await expect(table).toContainText("16 mm");
  await expect(table).toContainText("0.14 mm");
});

test("related products link to real product pages", async ({ page }) => {
  await page.goto("/products/aps-enterprises/masking-tape/");
  const related = page.getByRole("region", { name: "Related products" });
  const links = related.getByRole("heading", { level: 3 }).getByRole("link");
  await expect(links).toHaveCount(4);
  const href = await links.first().getAttribute("href");
  const res = await page.goto(href!);
  expect(res?.status()).toBe(200);
});

test("no 'Illustrative image' labels are shown", async ({ page }) => {
  for (const p of ["/", "/products/", "/products/aps-enterprises/bopp-packing-tape/"]) {
    await page.goto(p);
    await expect(page.getByText(/illustrative image/i)).toHaveCount(0);
  }
});
