# QA report: APS website (live GitHub Pages)

- **Site:** https://rajpalsinh07.github.io/aps-website/
- **Date:** 2026-11-30
- **Code at:** `4d163f6`
- **Type of check:** read-only. No form was sent, so nothing went to WhatsApp.

## Summary

The live site works well:

- All 35 pages return 200, with 0 broken internal links or files.
- There are no console errors and no failed requests.
- Each page has one H1, a correct canonical URL, and alt text on every image.
- The 404 page returns a real 404.
- Search, the mega menu, the mobile menu, category filters and form validation all work.
- No page scrolls sideways at 375 px width.

There are **no functional bugs that block users**. What is left are deployment and security gaps, a few small UI and SEO issues, and a lot of files the site does not need.

## Bugs

| # | Severity | Issue | Evidence / where |
|---|---|---|---|
| B1 | Medium | **Security headers are not served.** GitHub Pages ignores `public/_headers`, `public/.htaccess` and `vercel.json`, so visitors get no CSP, no X-Frame-Options and no Referrer-Policy. | `curl -I` on the site returns only HSTS |
| B2 | Medium | **`.htaccess` and `_headers` are public files.** Anyone can download them from `/aps-website/.htaccess` and `/aps-website/_headers` (both 200). `.htaccess` also has `ErrorDocument 404 /404.html`, which is wrong under the `/aps-website` base path. | `public/.htaccess`, `public/_headers` |
| B3 | Medium | **The dev-only "kitchen-sink" page is live** at `/aps-website/kitchen-sink/` (189 KB, titled "Design system preview"). The `robots.txt` Disallow line also points crawlers to it. | `src/app/kitchen-sink/page.tsx` (header says "Delete before launch"), `src/app/robots.ts:14`, `README.md:124` |
| B4 | Low | **The deploy does not wait for CI.** `deploy.yml` runs alongside `ci.yml`, so a commit with failing tests still goes live. | `.github/workflows/deploy.yml` |
| B5 | Low | **`robots.txt` has no effect on a project site.** Crawlers only read `rajpalsinh07.github.io/robots.txt`, not `/aps-website/robots.txt`, so the Disallow and Sitemap lines are ignored. | live `/aps-website/robots.txt` |
| B6 | Low | **The JSON-LD `@id` is missing the base path.** It is `https://rajpalsinh07.github.io/#localbusiness`, where it should include `/aps-website/`. | `/contact/` page source, `src/lib/seo/jsonld.ts` |
| B7 | Low | **On mobile, the floating WhatsApp button covers content.** At 375 px it sits over the arrow of the "APS Industries" card on the home page. It needs bottom padding or a smaller offset. | `src/components/shared/whatsapp-fab.tsx` |
| B8 | Low | **The Industries catalogue PDF is 7.1 MB** and was never compressed. It is byte-identical to `assets-source/APS_Industries_Clear_Catalogue.pdf`, while the Enterprises PDF was compressed from 11 MB to 1.2 MB. | `public/catalogues/aps-industries-product-catalogue.pdf` |
| B9 | Low | **The home page HTML is heavy:** 293 KB of HTML plus about 700 KB of JS (uncompressed). | live `/` |
| B10 | Info | **The legal pages say they are not final.** They show "This document is being finalised…" because `reviewed: false`. | `src/config/legal.ts` |
| B11 | Nit | **`?category=bogus` stays in the URL.** The list silently falls back to "All categories". | `product-listing.tsx` |

## Not needed: safe to remove

### Deployed to the live site

- `src/app/kitchen-sink/` (see B3). Deleting it also makes `ui/badge.tsx` unused, and the robots Disallow line can go.
- `public/_headers`, `public/.htaccess` and `public/.nojekyll` do nothing on GitHub Pages (see B1 and B2).
- Unused image files that still ship:
  - `public/images/brand/aps-divisions-lockup-*` (14 files, about 384 KB)
  - `public/images/catalogues/*-spread-*` (about 2.4 MB)
  - `public/images/og/aps-divisions-banner.jpg`
- A duplicate source image: `assets/images/gallery/bopp-packing-tape-transparent-orange.png` is identical to `assets/images/divisions/aps-enterprises-range.png`, so two sets of derivatives are generated.

### Code

- Unused shadcn UI components:
  - `src/components/ui/breadcrumb.tsx`
  - `src/components/ui/command.tsx`
  - `src/components/ui/label.tsx`
  - `src/components/ui/navigation-menu.tsx`
  - `src/components/ui/select.tsx`
  - `src/components/ui/separator.tsx`
  - `src/components/ui/sheet.tsx`
  - `src/components/ui/input-group.tsx`
- `src/data/image-credits.ts` is never imported and holds an empty array.
- Functions that are never called:
  - `getImageEntry()` (`src/lib/images.ts:13`)
  - `isDivisionId()` (`src/lib/data/catalog.ts:25`)
  - `__allProductsForValidation()` (`src/lib/data/products.ts:72`)
- Dependencies:
  - `clsx` and `tailwind-merge` are unused. The `cn` package replaces them.
  - `shadcn` is only used for its CSS import, so it should move to devDependencies.

### Repository

- `localhost_2026-11-30_*.report.html`: two committed Lighthouse reports, about 1 MB each. Add `*.report.html` to `.gitignore`.
- `assets-source/`: 71 MB tracked in git (`.git` is 119 MB). Many files are never used by any script:
  - `chatgpt/img-02, 06, 10, 12, 15, 16, 19, 21, 22`
  - `industries-images/*`
  - `APS_Industries_Individual_Images.zip`
  - several `pdf-extract*` images
- Hosting configs for platforms you don't use: `vercel.json` and `deploy/nginx/aps.conf` (still has `aps.example.com` placeholders). Keep them only if you plan to move off GitHub Pages.

## Checked and working

- **Navigation:** header, mega menu, mobile menu (opens, Escape closes it, focus returns), footer and breadcrumbs.
- **Search:** finds results ("foam" → Foam Tape) and shows an empty state with suggestions.
- **Category filter:** works from the URL (`?category=masking-tapes` → 1 of 8 products).
- **Quote form validation:**
  - an empty submit flags name and phone
  - quantity `-5abc` → "Enter a number"
  - phone `123` → "Enter a valid 10-digit Indian phone number"
  - every label is linked to its field
- **Missing pages:** the 404 page appears for unknown pages and unknown product slugs.
- **Mobile layout:** no sideways scroll on any of the 13 main pages at 375 px. Wide rows such as filter chips and the gallery scroll inside themselves, as intended.

## Not tested

- Sending any form. Each one opens WhatsApp to the real business number.
- Old browsers, and Lighthouse or performance scores.
