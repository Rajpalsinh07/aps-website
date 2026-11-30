# APS Corporate Website

Static corporate website for **APS** (APS Enterprises – Adhesive Tapes & Packaging, and APS Industries – Electrical Products & Accessories), Ahmedabad.

Built with Next.js 16 (App Router, static export), React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui and Motion. The production site is plain HTML/CSS/JS in `out/`; no Node.js server, database or backend is needed.

> Status: **Phase 1 complete** (foundation, data, image pipeline, enquiry core). See [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) for phases and [`assets-source/ASSET_INVENTORY.md`](assets-source/ASSET_INVENTORY.md) for images and content sources.

## Requirements

- Node.js 20.9+ (tested on 22)
- For re-preparing source images only: ImageMagick and poppler-utils (`convert`, `pdftoppm`)

## Commands

```bash
npm install            # install dependencies
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL etc.
npm run dev            # development server at http://localhost:3000
npm run build          # validate data, then build the static site into out/
npm run preview        # serve out/ at http://localhost:4173
npm run check          # data validation + typecheck + lint + unit tests
npm run images         # regenerate AVIF/WebP images after changing assets/images
```

## How content works

All business content is typed data in `src/data/`, read only through async functions in `src/lib/data/`. Pages never import data files directly, so the source can later move to a CMS/API by changing only `src/lib/data/*`.

| What | Where |
|---|---|
| Products | `src/data/products/enterprises.ts`, `src/data/products/industries.ts` |
| Divisions, categories | `src/data/divisions.ts`, `src/data/categories.ts` |
| Applications & industries | `src/data/applications.ts` |
| Catalogues (PDF) | `src/data/catalogues.ts` + files in `public/catalogues/` |
| Company copy | `src/data/company.ts` |
| Phone, WhatsApp, address, email, social | `src/config/contact.ts` |
| Domain, base path, Search Console | `.env.local` (see `.env.example`) |

`npm run validate` (runs automatically before every build) fails the build on duplicate slugs, unknown categories/applications, broken related products, missing images or PDFs, and SEO titles/descriptions that are too short or long.

**Content rules** (from the brief): no prices, MRP or packaging quantities; no invented specs, ratings, certifications, statistics, testimonials, email addresses or opening hours. Empty fields are hidden automatically.

### Add or change a product

1. Put a square product image at `assets/images/products/<slug>/main.png` (white background, ≥1200px).
2. Run `npm run images`.
3. Add or edit the product object in the division's data file (`status: "published"`).
4. Run `npm run build`.

Image `status`: `approved` (real photo), `illustrative` (AI visual approved by APS, shown with an "Illustrative image" caption), `placeholder` ("Image coming soon").

## Image pipeline

```
assets-source/   raw inputs (ChatGPT images, catalogue PDFs)
  └─ npm run images:prepare  → assets/images/   cleaned originals
       └─ npm run images     → public/images/   AVIF + WebP at responsive widths
                               src/data/generated/image-manifest.json
```

`<AppImage>` renders `<picture>` with AVIF/WebP `srcset`s and fixed dimensions (no layout shift). Next.js image optimisation is off because it needs a server.

## Enquiries

There is no backend. Request a Quote, dealer and contact forms validate on the client, then open WhatsApp (`wa.me`) with a pre-filled, URL-encoded message. Visitors are told clearly that they must press **Send** in WhatsApp. Nothing is stored. Copy-message and Call fallbacks cover devices without WhatsApp.

## Deployment

Covered in Phase 8 (host configs for Cloudflare Pages, Netlify, Vercel, GitHub Pages, Apache and Nginx). In short: run `npm run build` and upload the `out/` folder. For a GitHub Pages project site set `NEXT_PUBLIC_BASE_PATH=/<repo-name>`.

## Before launch

- Delete `src/app/kitchen-sink/` (internal design-system preview, noindex).
- Set the real `NEXT_PUBLIC_SITE_URL`.
- Replace placeholder application images (the build warns with a count).
- Replace the default `src/app/favicon.ico` with an APS icon.
- Have APS (ideally a lawyer) review the Privacy Policy and Terms, including the legal entity names, then set `reviewed: true` and the date in `src/config/legal.ts` to remove the "being finalised" notice.
- Add the official email and business hours in `src/config/contact.ts` if APS wants them shown (they stay hidden while empty).
