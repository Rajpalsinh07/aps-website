# Quality report – SEO, accessibility, performance

Measured on 30 Nov 2026 against the static export (`npm run build`, served from `out/`).

## Accessibility (axe-core, WCAG 2.2 A/AA)

`PW_CHANNEL=chrome npx playwright test tests/e2e/a11y.spec.ts`

| Scope | Desktop Chrome | Pixel 7 (mobile) |
| --- | --- | --- |
| 15 pages (all public routes + 404) | 0 violations | 0 violations |
| Quote modal open | 0 | 0 |
| Gallery lightbox open | 0 | 0 |
| Product search open | 0 | 0 |
| Mobile menu open | n/a | 0 |

Fixed during the scan:
- WhatsApp green changed from `#128C4B` (4.3:1 with white text) to `#0F7A41` (5.4:1).
- Dealer band: faded white text and chips on red raised to full white / darker red chips.
- Decorative step numbers (About) and "404" made solid brand red (≥ 3:1 for large text).
- Gallery image strip made keyboard-focusable (scrollable region rule).

Still to do by hand: a screen-reader pass (NVDA or VoiceOver) on Home, a listing, a product page and the quote modal.

## Performance (lab Core Web Vitals)

`PW_CHANNEL=chrome npx playwright test tests/e2e/perf.spec.ts --project=mobile-chrome --workers=1`

Pixel 7 emulation, 4× CPU slowdown, 1.6 Mbps / 150 ms network, applied in real time.

| Page | LCP | CLS | TBT (after FCP) |
| --- | --- | --- | --- |
| `/` | 1.50 s | 0.000 | 274 ms |
| `/products/` | 1.44 s | 0.000 | 317 ms |
| `/products/aps-enterprises/bopp-packing-tape/` | 1.42 s | 0.000 | 306 ms |
| `/contact/` | 1.21 s | 0.000 | 287 ms |
| `/applications/` | 1.12 s | 0.000 | 282 ms |

LCP and CLS are well inside "good" (2.5 s / 0.1). Blocking time is almost entirely one React
hydration task after first paint. This harness throttles in real time, which is stricter than
Lighthouse's simulated throttling, so the test uses 400 ms as a regression guard.

**Lighthouse** was not run here (it needs a one-off download from npm). To run it yourself:

```bash
npm run build && npm run preview
npx lighthouse http://localhost:4173/ --preset=perf --view
```

### JavaScript per page (gzip, modern browsers)

| Page | JS |
| --- | --- |
| Home, listings, product pages | 177–180 KB |
| Contact, Become a Dealer (inline form: react-hook-form + zod) | ~223 KB |

About 117 KB of this is React + the Next.js App Router runtime, a fixed floor for this stack,
so the plan's original "≤ 120 KB" target cannot be met without leaving Next.js. Site code is
~60 KB. The quote form and product search (cmdk) load only when first opened; legacy
polyfills (38 KB) are `noModule` and skipped by modern browsers.

## SEO

- `sitemap.xml` (26 URLs, product images included), `robots.txt` (blocks `/kitchen-sink/`;
  blocks everything when `NEXT_PUBLIC_NO_INDEX=true`), `manifest.webmanifest`.
- Favicon, 512 px icon, Apple touch icon and maskable icon, built from the approved logo by
  `scripts/make-icons.sh`.
- Every page: unique title (20–62 characters, `| APS` suffix), unique description
  (87–159 characters), canonical URL, existing 1200×630 OG image, exactly one H1,
  valid JSON-LD (Organization + WebSite site-wide; LocalBusiness on Home and Contact;
  BreadcrumbList on inner pages; Product on product pages).
- Google Search Console: set `NEXT_PUBLIC_GSC_VERIFICATION` to add the verification meta tag.
- After launch: run the live URLs through the Schema.org validator and Google's Rich Results Test
  (both need a public URL), and submit the sitemap in Search Console.
