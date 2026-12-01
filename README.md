# APS Corporate Website

Static corporate website for **APS** (APS Enterprises – Adhesive Tapes & Packaging, and APS Industries – Electrical Products & Accessories), Ahmedabad.

Built with Next.js 16 (App Router, static export), React 19, TypeScript (strict), Tailwind CSS v4 and shadcn/ui (Radix). The production site is plain HTML/CSS/JS in `out/`; no Node.js server, database or backend is needed. All animation is CSS.

See [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) for the plan and phase notes, [`docs/QUALITY_REPORT.md`](docs/QUALITY_REPORT.md) for accessibility, performance and SEO results, and [`assets-source/ASSET_INVENTORY.md`](assets-source/ASSET_INVENTORY.md) for image and content sources.

## Requirements

- Node.js 20.9+ (tested on 22)
- For re-preparing source images only: ImageMagick 6 and poppler-utils (`convert`, `pdftoppm`)

## Commands

```bash
npm ci                       # install exact dependencies
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL etc.
npm run dev                  # development server at http://localhost:3000 (slow; not for measuring)
npm run build                # validate data, then build the static site into out/
npm run preview              # serve out/ at http://localhost:4173 (use this for Lighthouse)
npm run check                # data validation + typecheck + lint + unit tests
npm run check:links          # every internal link and asset in out/ resolves (after build)
npm run test:e2e             # Playwright end-to-end suites against out/ (after build)
npm run test:perf            # lab Core Web Vitals, one page at a time (after build, idle machine)
npm run images               # regenerate AVIF/WebP images after changing assets/images
bash scripts/make-icons.sh   # rebuild favicon and app icons after a logo change
```

First time running end-to-end tests: `npx playwright install chromium`. If browsers cannot be downloaded, `PW_CHANNEL=chrome npm run test:e2e` uses the installed Google Chrome.

### Environment variables (`.env.local`, or the host's build settings)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live origin, no trailing slash, e.g. `https://www.apsexample.in`. Used in canonicals, sitemap, Open Graph and JSON-LD. |
| `NEXT_PUBLIC_BASE_PATH` | Only for sub-folder hosting, e.g. `/aps-website` on GitHub Pages. Leave empty on a real domain. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console HTML-tag token (the `content` value only). |
| `NEXT_PUBLIC_NO_INDEX` | `true` on preview/staging builds: adds `noindex` and makes robots.txt block everything. |

All values end up in the public HTML; never put secrets here.

## Editing content

All business content is typed data in `src/data/`, read only through async functions in `src/lib/data/`. Pages never import data files directly, so the source can later move to a CMS/API by changing only `src/lib/data/*`.

| What | Where |
|---|---|
| Products | `src/data/products/enterprises.ts`, `src/data/products/industries.ts` |
| Divisions, categories | `src/data/divisions.ts`, `src/data/categories.ts` |
| Applications & industries | `src/data/applications.ts` |
| Catalogues (PDF) | `src/data/catalogues.ts` + files in `public/catalogues/` |
| Company copy (About, values, why choose) | `src/data/company.ts` |
| Phone, WhatsApp, address, email, hours, social | `src/config/contact.ts` |
| Legal page status and date | `src/config/legal.ts` |
| Sitemap "last modified" date | `contentUpdated` in `src/config/site.ts` |

`npm run validate` (runs automatically before every build) fails the build on duplicate slugs, unknown categories/applications, broken related products, missing images or PDFs, and SEO titles/descriptions that are too short or long.

**Content rules** (from the brief): no prices, MRP or packaging quantities; no invented specs, ratings, certifications, statistics, testimonials, email addresses or opening hours. Empty fields (specifications, colours, sizes, email, hours, social links) are hidden automatically.

### Add or change a product

1. Put a square product image at `assets/images/products/<slug>/main.png` (white background, ≥ 1200 px). Extra gallery images go in `assets/images/gallery/`.
2. Run `npm run images`.
3. Add or edit the product object in the division's data file (`status: "published"`, `draft` hides it everywhere).
4. Only add `specifications`, `colours` and `sizes` that are printed in the catalogue or confirmed in writing (`source: "catalogue" | "client-confirmed"`).
5. Run `npm run build`; the product page, listing, search, sitemap and JSON-LD update automatically.

Image `status`: `approved` (real photo), `illustrative` (AI visual approved by APS; shown without a caption, kept so these can be swapped for real photos later), `placeholder` ("Image coming soon").

### Replace placeholder or AI images

- **Application/industry photos** (currently icon panels): add a licensed photo (≥ 1600 px) under `assets/images/applications/`, run `npm run images`, then in `src/data/applications.ts` set the image `src` and `status: "approved"`. Record the source and licence in `src/data/image-credits.ts`. The build prints how many placeholders remain.
- **AI product images**: replace `assets/images/products/<slug>/main.png` with the real photo, run `npm run images`, and change the product's image `status` to `"approved"`.

### Replace a catalogue

Overwrite the PDF in `public/catalogues/` (keep the file name, or update `src/data/catalogues.ts`), update `pages` in the data file, and rebuild. The file size label is read from the PDF at build time. Keep PDFs small (compress with Ghostscript `-dPDFSETTINGS=/ebook`).

### Gujarati and Hindi pages

The pages dealers use most also exist in Gujarati (`/gu/…`) and Hindi (`/hi/…`): Home, Products, both division pages, every product page, Become a Dealer and Contact. About, Applications, Catalogues and the legal pages stay in English, and links to them from a translated page go to the English version.

| What | Where |
| --- | --- |
| Interface text (menus, buttons, forms, errors) | `src/i18n/ui/{en,gu,hi}.ts` |
| Page text (headings, intros, metadata) | `src/i18n/pages/{en,gu,hi}.ts` |
| Product, division, category and application text | `src/i18n/content/{gu,hi}.ts`, keyed by the ids in `src/data/` |
| Languages, URL rules and the draft switch | `src/i18n/config.ts` |

- **Same keys everywhere.** `npm test` fails if a translation misses a key, leaves a value empty, changes a `{placeholder}`, or misses a product. When you add English text, add the Gujarati and Hindi versions as well.
- **Untranslated words.** Product names, APS division names and trade terms (BOPP, PVC, FR, G-20) stay in English on purpose.
- **Draft until reviewed.** While `publishedLocales.gu` or `.hi` is `false`, that language's pages are still built and can be reviewed at their URL, but:
  - they carry `noindex`, are left out of the sitemap, and show a "draft translation" notice;
  - search engines get no hreflang links to them.

  The header's language switcher lists them anyway while `showDraftLanguagesInSwitcher` is `true`; set it to `false` to hide draft languages from the English site. After a native speaker at APS has checked the wording, set the `publishedLocales` flag to `true` and rebuild. That removes the notice and adds hreflang links and sitemap entries.

## Image pipeline

```
assets-source/   raw inputs (ChatGPT images, catalogue PDFs)
  └─ npm run images:prepare  → assets/images/   cleaned originals
       └─ npm run images     → public/images/   AVIF + WebP at responsive widths
                               src/data/generated/image-manifest.json
```

`<AppImage>` renders `<picture>` with AVIF/WebP `srcset`s and fixed dimensions (no layout shift). Next.js image optimisation is off because it needs a server.

## Enquiries

There is no backend. Get a Quote, dealer and contact forms validate on the client, then open WhatsApp (`wa.me`) with a pre-filled, URL-encoded message. Visitors are told clearly that they must press **Send** in WhatsApp; nothing is stored. Copy-message and Call fallbacks cover devices without WhatsApp. The WhatsApp number is `contactConfig.whatsapp.number`.

## Deployment

Every host serves the same `out/` folder produced by `npm run build`. Security headers (HSTS, CSP, nosniff, frame and referrer policy) and caching are pre-configured per host. The CSP allows inline scripts because Next.js puts its page data in inline `<script>` tags and a static site cannot use per-request nonces; everything else is locked to the site's own origin.

| Host | Steps | Headers from |
| --- | --- | --- |
| **Cloudflare Pages** (recommended: free, fast in India, automatic HTTPS) | Connect the GitHub repo → Framework preset *None* → Build command `npm run build` → Output directory `out` → set `NEXT_PUBLIC_SITE_URL` (and Node `22` via `NODE_VERSION`) under Environment variables. | `public/_headers` |
| **Netlify** | Same build command and `out` publish directory. | `public/_headers` |
| **Vercel** | Import the repo; the Next.js preset respects `output: "export"`. Set the env vars. | `vercel.json` |
| **GitHub Pages** (current) | `.github/workflows/deploy.yml` builds with `NEXT_PUBLIC_BASE_PATH=/aps-website` after CI passes on `main`. In repo *Settings → Pages*, Source = *GitHub Actions*. | Custom headers are not supported. The CSP and referrer policy ship as `<meta>` tags (`src/app/layout.tsx`); `_headers` and `.htaccess` are left out of the upload. |
| **Apache / cPanel** | Build locally with the real `NEXT_PUBLIC_SITE_URL`, upload the *contents* of `out/` (including `.htaccess`) to `public_html/`. | `public/.htaccess` |
| **Nginx (VPS)** | Copy `out/` to `/var/www/aps/out`, install `deploy/nginx/aps.conf`, set the domain and certificate paths, `nginx -t && systemctl reload nginx`. | `deploy/nginx/aps.conf` |

`.github/workflows/ci.yml` runs checks, the build, the link checker and all end-to-end tests on every pull request and push to `main`. The GitHub Pages deploy starts only when that run passes.

### Domain, DNS and HTTPS

1. Buy or confirm the domain (e.g. `apsexample.in`).
2. Add it in the host's dashboard (*Custom domains*). The host shows the DNS records to create: usually a `CNAME` for `www` pointing to the host, and an `A`/`ALIAS`/flattened `CNAME` for the bare domain.
3. Create those records at the domain registrar (or move DNS to Cloudflare). Propagation takes minutes to a few hours.
4. HTTPS certificates are issued automatically on Cloudflare Pages, Netlify, Vercel and GitHub Pages. On Apache/Nginx use Let's Encrypt (`certbot`), then enable the HTTPS redirect in `.htaccess` or the Nginx file.
5. Set `NEXT_PUBLIC_SITE_URL` to the final `https://` origin and rebuild, so canonicals, the sitemap and social previews use the real domain. On a real domain, leave `NEXT_PUBLIC_BASE_PATH` empty.
6. In Google Search Console, verify the domain (DNS record, or `NEXT_PUBLIC_GSC_VERIFICATION`) and submit `https://<domain>/sitemap.xml`.

Note for GitHub Pages project sites: crawlers only read `robots.txt` at the domain root, so `/aps-website/robots.txt` is ignored. Submit the sitemap in Search Console directly.

## Before launch

- [ ] Set the real `NEXT_PUBLIC_SITE_URL` (currently a placeholder) and rebuild.
- [ ] Have a native speaker at APS review the Gujarati (`/gu/`) and Hindi (`/hi/`) pages, then set `publishedLocales` in `src/i18n/config.ts`.
- [ ] Replace placeholder application images (the build warns with a count).
- [ ] Have APS (ideally a lawyer) review the Privacy Policy and Terms, including the legal entity names, then set `reviewed: true` and the date in `src/config/legal.ts` to remove the "being finalised" notice.
- [ ] Add the official email and business hours in `src/config/contact.ts` if APS wants them shown (they stay hidden while empty).
- [ ] Check on real devices: iPhone Safari, Android Chrome, Firefox, desktop WhatsApp Web (forms, menus, gallery, WhatsApp hand-off).
- [ ] Screen-reader pass (NVDA or VoiceOver) on Home, a listing, a product page and the quote modal.
- [ ] Run Lighthouse on the live site (or `npm run preview`, never `npm run dev`) and add the scores to `docs/QUALITY_REPORT.md`.
- [ ] Validate JSON-LD on the live URLs (Schema.org validator, Rich Results Test); submit the sitemap in Search Console.
- [ ] Confirm security headers on the live site (e.g. securityheaders.com).
