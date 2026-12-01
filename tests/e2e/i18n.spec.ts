import { expect, test } from "@playwright/test";

test.describe("Gujarati and Hindi pages (draft)", () => {
  for (const [lang, h1, quote] of [
    ["gu", "ભરોસાપાત્ર", "ભાવ મેળવો"],
    ["hi", "भरोसेमंद", "कोटेशन लें"],
  ] as const) {
    test(`/${lang}/ renders in ${lang}, is noindex and links back to English`, async ({ page }) => {
      await page.goto(`/${lang}/`);
      await expect(page.locator("html")).toHaveAttribute("lang", `${lang}-IN`);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(h1);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.getByRole("note")).toBeVisible();
      // Interface text (client components) is translated too.
      await expect(page.getByRole("button", { name: quote }).first()).toBeAttached();
      // Translated pages keep the language; untranslated ones go to English.
      const footer = page.locator("footer");
      await expect(footer.locator(`a[href$="/${lang}/contact/"]`)).toHaveCount(1);
      await expect(footer.locator('a[href$="/about/"]')).toHaveCount(1);
    });
  }

  test("a Hindi product page validates the quote form in Hindi", async ({ page }) => {
    await page.goto("/hi/products/aps-enterprises/bopp-packing-tape/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("APS BOPP Packing Tape");
    await page.getByRole("main").getByRole("button", { name: "कोटेशन लें" }).first().click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "WhatsApp पर आगे बढ़ें" }).click();
    await expect(dialog.getByText("कृपया अपना नाम लिखें")).toBeVisible();
  });

  test("the switcher offers every language, but drafts get no hreflang links", async ({ page }) => {
    await page.goto("/products/aps-industries/gang-box/");
    const menu = page.locator("a[hreflang]:visible, a[hreflang]");
    await expect(menu.filter({ hasText: "ગુજરાતી" }).first()).toHaveAttribute(
      "href",
      /\/gu\/products\/aps-industries\/gang-box\/$/,
    );
    await expect(menu.filter({ hasText: "हिन्दी" }).first()).toHaveAttribute(
      "href",
      /\/hi\/products\/aps-industries\/gang-box\/$/,
    );
    // Search engines still only see English until a language is published.
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
  });
});
