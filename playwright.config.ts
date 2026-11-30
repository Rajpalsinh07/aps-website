import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests run against the static export in `out/`, served exactly
 * as a host would serve it. Run `npm run build` first.
 */
const PORT = 4174;

export default defineConfig({
  testDir: "tests/e2e",
  // Timing tests need an idle machine: they run only via `npm run test:perf`.
  testIgnore: process.env.PERF ? undefined : /perf\.spec\.ts/,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  webServer: {
    // Security headers for local tests. Production (GitHub Pages) cannot send headers;
    // its CSP ships as a <meta> tag in src/app/layout.tsx.
    command: `npx serve out -l ${PORT} --no-port-switching --config ../tests/serve.json`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
  // `PW_CHANNEL=chrome` uses the locally installed Google Chrome instead of
  // Playwright's bundled Chromium (handy when browsers are not downloaded).
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], channel: process.env.PW_CHANNEL } },
    { name: "mobile-chrome", use: { ...devices["Pixel 7"], channel: process.env.PW_CHANNEL } },
  ],
});
