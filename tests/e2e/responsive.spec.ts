import { expect, test } from "@playwright/test";
import { sitemapPaths } from "./helpers";

const WIDTHS = [320, 375, 425, 768, 1024, 1440, 1920];
const paths = [...sitemapPaths(), "/no-such-page/"];

test.skip(({ isMobile }) => isMobile, "widths are set explicitly; one project is enough");

for (const width of WIDTHS) {
  test(`no horizontal scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const offenders: string[] = [];
    for (const p of paths) {
      await page.goto(p);
      const [scroll, inner] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      if (scroll > inner) offenders.push(`${p} (${scroll}px)`);
    }
    expect(offenders).toEqual([]);
  });
}
