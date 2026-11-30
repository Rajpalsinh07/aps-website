# APS Corporate Website – Plan Review & Implementation Plan

Phase 1: static corporate website (Next.js static export)
Status: Plan reviewed, ready to build once the Phase 0 inputs are confirmed
Date: 30 Nov 2026

---

## Part A – Review of the original plan

The original brief is strong. Scope, honesty rules (no fake stats, specs or testimonials), sitemap and stack are all sound. The items below are **technical conflicts, gaps, or risks** found during review, each with the fix that is now part of this plan.

### A1. Technical conflicts with `output: 'export'`

| # | Issue in original plan | Why it matters | Resolution |
|---|---|---|---|
| 1 | "Configure hosting security headers" | `headers()` in `next.config` is **ignored** with static export. | Ship per-host files: `public/_headers` (Cloudflare Pages / Netlify), `vercel.json`, `deploy/apache/.htaccess`, `deploy/nginx/aps.conf`. GitHub Pages cannot set headers, so document that limit. |
| 2 | Next.js `<Image>` optimisation | The default image optimiser needs a server and fails at export. | Build-time `sharp` script makes AVIF and WebP at fixed widths into `public/images/_optimized/`. A small `<AppImage>` wrapper writes `<picture>`/`srcset` with fixed width and height, so there is no layout shift. `images.unoptimized: true` in config. |
| 3 | GitHub Pages "appropriate path configuration" | Sub-path hosting breaks `/catalogues/*.pdf`, `/images/*`, and JSON-LD URLs, which are not auto-prefixed. | Use `NEXT_PUBLIC_BASE_PATH` with `basePath` plus an `asset()` helper used for **every** public-file URL. Add a lint rule or test that flags hard-coded `"/images/` strings. |
| 4 | Directory-style hosting (Apache/Nginx/GH Pages) | `/about` vs `/about.html` resolution differs between hosts. | `trailingSlash: true` creates `about/index.html`, which works everywhere. Canonicals and the sitemap use the trailing slash too. |
| 5 | Dynamic routes | Unknown slugs must 404, not try to render. | `generateStaticParams` + `export const dynamicParams = false`. |
| 6 | `sitemap.xml` / `robots.txt` | They need to be static. | `app/sitemap.ts` and `app/robots.ts` with `export const dynamic = 'force-static'`, built from the product data. |
| 7 | Custom 404 | Hosts must serve the exported `404.html`. | `app/not-found.tsx`, plus host config (`ErrorDocument 404` / `error_page 404`). Cloudflare, Netlify and Vercel pick it up automatically. |
| 8 | Filter state in URL (`?q=&category=`) | `useSearchParams` in a static page needs a `<Suspense>` boundary or the build fails. | Wrap the filter island in `<Suspense>` with a non-JS fallback that shows the full grid. |
| 9 | Content Security Policy | Next's hydration uses inline scripts (`self.__next_f`), and JSON-LD is inline. Without a server, nonces are not possible. | CSP with `script-src 'self' 'unsafe-inline'`. Everything else stays strict: `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`. Document why. |
| 10 | `public/fonts` | Not needed. | `next/font/google` (Manrope, Inter) downloads and self-hosts at build time with zero external font requests. Drop the folder unless brand fonts are supplied. |
| 11 | OG images | `opengraph-image.tsx` (ImageResponse) adds build complexity on export. | Static 1200×630 JPGs: one site default, one per division, and product OG made from the product hero image at build by the same sharp script. |

### A2. Animation conflicts with "do not hide content if JS fails"

Motion's `initial={{ opacity: 0 }}` is written into the static HTML as `style="opacity:0"`. If JS fails or is slow, **content stays invisible**, and it also hurts LCP.

**Resolution:**
- Section reveals use **CSS only**. `<html>` gets class `js` from a 1-line inline script. Reveal styles apply only under `.js [data-reveal]`, and an IntersectionObserver adds `is-visible`. With no JS, everything shows.
- Motion is used **only** where state already needs JS: modal, mobile menu, mega-menu, gallery transitions, hero text (hero animates `transform` only, never opacity from 0, to protect LCP).
- `<MotionConfig reducedMotion="user">` at the root, and the `prefers-reduced-motion` CSS query disables reveals.
- Import from `motion/react` and lazy-load it with `LazyMotion` + `domAnimation` to keep the bundle small.

### A3. Navigation and UX gaps

- **"Become a Dealer" is missing from the main navigation.** Add it to the top bar and footer, and as a secondary button in the mobile menu.
- **"Request a Quote" in the header has no product context.** The modal product field becomes a searchable select with "General enquiry / multiple products" as the default option.
- **Product search in the header**: use a command-palette (shadcn `Command`, `Ctrl/⌘ K`) that searches the static product index. With 15 products, plain normalised matching (name + keywords + division) is enough; do **not** add Fuse.js.
- **The `/products` page is not specified** in the original brief. Define it as all products with a division filter + category filter, and two division intro cards above the grid.
- **Category filters with 7–8 products per division**: keep them, but group them meaningfully (see §C3) and hide a filter group if it would have only one option.
- **WhatsApp may not be installed** (desktop users, office PCs). After validation, the modal shows the message preview with **"Open WhatsApp"**, **"Copy message"**, and **"Call instead"**. This keeps the "you must send it in WhatsApp" honesty requirement.
- **Google Maps**: an iframe embed loads about 1 MB of third-party JS and sets cookies. Use a **"Get Directions" link** plus a static location card. An optional click-to-load map facade can come later.

### A4. Accessibility and brand-colour notes

- `#E30613` on white ≈ **4.9 : 1**, which passes AA for normal text. On `#F4F6F8` it is ≈ **4.5 : 1**, a borderline pass, so avoid small red text on grey. Add `red-700 #B8050F` for hover/pressed and small text.
- Navy `#08254A` on white ≈ 15 : 1 (good). White on navy is fine.
- Add a skip-to-content link, a visible `:focus-visible` ring (2px navy + 2px white offset), dialog focus trap and return-focus (Radix handles both), 44×44 px minimum touch targets, and `aria-live` for the filter result count.

### A5. Content and asset risks (biggest schedule risk)

The plan correctly forbids invented data, but **the build depends on inputs nobody has listed yet**. See the Phase 0 checklist in §B. In particular:
- **Hero banner** needs a real product arrangement photo. Generated imagery is not allowed as product photography, so either schedule a product photoshoot or use a clean grid of real product photos as the interim hero.
- **Application photos** (8 home cards + 13 application sections) must be licensed stock (Unsplash/Pexels licence is fine) or own photos. Record the source of each image in `src/data/image-credits.ts`.
- **Product copy** for 15 products (short + detailed description, features, benefits) must be **drafted and then approved by APS**. A product page is not published until its content is approved (see `status` in the data model).

### A6. Other updates

- **Phase order**: the quote modal and WhatsApp utilities move into **Phase 1**. Product cards in Phase 2 already need a working "Enquire Now", and the brief forbids non-functional buttons.
- **Data access is async** (`getProducts(): Promise<Product[]>`) even though it is static now. Swapping to an API or CMS later then changes only `src/lib/data/*`, not the pages.
- **Validate static data at build time** with Zod schemas, which catch broken slugs, missing images and dangling `relatedProductIds`. The same Zod library validates the forms.
- **Product JSON-LD without offers/reviews** is valid, but Google will **not** show product rich results without price or reviews. That is acceptable and expected; the business goal is brand and local SEO, not rich snippets.
- **Analytics**: none in Phase 1, or cookieless Cloudflare Web Analytics. Both avoid a cookie banner. Decide in Phase 0.
- **Privacy Policy** must say clearly that the site stores no form data, that enquiries go through WhatsApp/Meta, and reference India's DPDP Act 2023. Have it legally reviewed and do not treat the generated text as legal advice.
- **Linting**: recent Next.js versions removed `next lint`, so use the ESLint 9 flat config and run `eslint .` directly.
- **Tailwind v4** uses CSS-first config (`@theme` in CSS) and no `tailwind.config.js`. Design tokens live in `src/styles/globals.css`.

---

## Part B – Phase 0: inputs to collect before / during build

The build can start with placeholders, but **launch is blocked** until every 🔴 item is confirmed.

### B1. Business facts (🔴 = launch blocker)

| Item | Status | Used in |
|---|---|---|
| ✅ Manufacturer or trader? | **Manufacturer, startup** (owner, ChatGPT chat). Copy says "manufacturer", with no history or years | All copy, Organization schema |
| ✅ Trademark | "APS ® Self Adhesive Tape" mark is trademarked (APS Enterprises); APS Industries logo is new | Logos, footer |
| 🔴 Legal entity names: are APS Enterprises and APS Industries separate firms? Also "Enterprise" vs "Enterprises": final PDF uses **Enterprises** | Unknown | Footer, Terms, Privacy, schema `subOrganization` |
| 🔴 Final domain | Unknown | Canonicals, sitemap, OG (configurable via `NEXT_PUBLIC_SITE_URL` until then) |
| ✅ Address | 3-H, Part-1, Amarnath Estate, Dehgam Road, Nava Naroda, Ahmedabad – 382330 | Contact, footer, LocalBusiness |
| ✅ Phone / WhatsApp | +91 9724560691 (confirm the same number is on WhatsApp) | Everywhere |
| Google Maps place URL / exact coordinates | Needed | Directions link, LocalBusiness `geo` |
| Official email | Optional, so hide if absent | Contact, footer |
| Business hours | Optional, so hide if absent | Contact, LocalBusiness |
| GSTIN | Optional | Footer / Terms |
| Social profile URLs | Optional, so hide icons if absent | Footer |
| Google Search Console verification token | Optional | `metadata.verification` |
| Analytics decision | None / Cloudflare Web Analytics | Layout |

### B2. Assets

> Status as of 30 Nov 2026. The full file-by-file inventory is in [`assets-source/ASSET_INVENTORY.md`](../assets-source/ASSET_INVENTORY.md).
> Have: 23 ChatGPT images, the final **APS Enterprises catalogue PDF**, clean cut-outs for all 8 Enterprises products, and approved Enterprises product copy.
> Update: **APS Industries catalogue PDF** received, with clean (illustrative) cut-outs for all 7 Industries products at 540–930px, the Industries logo, and copy.
> Missing: logo source files (vector), higher-resolution product images (all current ones are under 1400px), and application photos at ≥1200px.
> Issues: the A-2 PVC FR image reads "ARS" (AI error); masking/BOPP box images show MRP or packaging qty; img-21 shows the third-party "Satyam" brand; several images are AI "illustrative" visuals.

| Asset | Spec | Status |
|---|---|---|
| 🔴 APS Enterprises logo | SVG preferred; else PNG ≥ 1000px wide, transparent | Raster only (790px from PDF + lockups). Need source file |
| 🔴 APS Industries logo | Same | Only inside lockup images. Need standalone file |
| APS master/group logo (if any) | Same, for header/favicon | Confirm whether it exists; else header uses both division logos or a text wordmark |
| Favicon / app icon | Derived from the approved logo mark | Pending |
| 🔴 Product photos (15 products) | ≥ 2000px, plain white or light-grey background, 1 hero + 2–4 angles each | Enterprises: 8/8 cut-outs at 500–1400px. Industries: 7/7 cut-outs at 540–930px. Usable for cards; soft for zoom, so zoom is capped at native size |
| BOPP tape colour variants | One photo per confirmed colour | Group shot only |
| 🔴 Two catalogue PDFs | Compressed to < 10 MB each | Enterprises ✅ (11 MB, compress to < 10 MB). Industries ✅ (7.1 MB) |
| ✅ Decision on AI "illustrative" images | Owner approval | **Approved 30 Nov 2026.** Every AI image uses `ImageAsset.status: 'illustrative'`. Originally captioned "Illustrative image"; the owner asked to remove the caption later the same day, so nothing is shown on the site (the Terms still say some images are illustrative). Real photos replace them later by editing the data file |
| Catalogue cover images | Export page 1 of each PDF at 1200px | Can generate from PDF |
| Hero image | Real product arrangement, ≥ 2400px wide | Photoshoot or interim grid |
| Application photos | ~15 licensed images, ≥ 1600px | Source from Unsplash/Pexels and record credits |

### B3. Per-product confirmation sheet

For each of the 15 products, APS confirms the following. Anything not confirmed is **hidden**, not guessed.
- Available colours
- Available sizes (width × length, thickness, diameter, etc.)
- Technical specs (only those printed in the approved catalogue or supplied in writing)
- Applications (choose from the applications list)
- Approval of the drafted copy

---

## Part C – Architecture

### C1. Stack (resolve exact versions at install, latest stable)

- Next.js (App Router, `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`)
- React, TypeScript (`strict`, `noUncheckedIndexedAccess`)
- Tailwind CSS v4 + shadcn/ui (only the components used: Button, Dialog, Sheet, NavigationMenu, Command, Select, Input, Textarea, Label, Badge, Separator, Breadcrumb)
- ~~`motion`~~ removed in Phase 6: every animation is CSS (tw-animate for Radix states, custom keyframes and transitions), so no animation library ships
- `lucide-react`
- `zod` + `react-hook-form` + `@hookform/resolvers` (forms and data validation)
- `sharp` (dev only, image pipeline)
- ESLint 9 flat config + `eslint-config-next`, Prettier + `prettier-plugin-tailwindcss`
- Playwright + `@axe-core/playwright`

No other runtime dependencies without a written reason.

### C2. Folder structure

```
aps-website/
├─ deploy/                      # host configs
│  ├─ apache/.htaccess
│  ├─ nginx/aps.conf
│  └─ README.md
├─ docs/IMPLEMENTATION_PLAN.md
├─ public/
│  ├─ _headers                  # Cloudflare Pages / Netlify
│  ├─ catalogues/               # aps-enterprises-catalogue.pdf, aps-industries-catalogue.pdf
│  └─ images/
│     ├─ brand/  products/<slug>/  applications/  banners/  catalogues/  og/
│     └─ _optimized/            # generated by scripts/optimize-images.ts (git-ignored)
├─ scripts/
│  ├─ optimize-images.ts        # sharp → avif/webp @ 480/768/1200/1600/2000 + manifest.json
│  └─ check-links.ts            # crawls out/ for broken internal links and assets
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx  page.tsx  not-found.tsx  sitemap.ts  robots.ts
│  │  ├─ about/  applications/  catalogues/  become-a-dealer/  contact/
│  │  ├─ privacy-policy/  terms-and-conditions/
│  │  └─ products/
│  │     ├─ page.tsx
│  │     └─ [division]/
│  │        ├─ page.tsx
│  │        └─ [slug]/page.tsx
│  ├─ components/
│  │  ├─ layout/    TopBar, Header, MegaMenu, MobileNav, SearchCommand, Footer, SkipLink
│  │  ├─ home/      Hero, DivisionCards, FeaturedProducts, AboutIntro, ApplicationsGrid,
│  │  │             WhyChoose, CatalogueCards, DealerCta, ContactCta
│  │  ├─ products/  ProductCard, ProductGrid, ProductFilters, ProductGallery, Lightbox,
│  │  │             SpecTable, VariantList, RelatedProducts, ProductEnquiryBar
│  │  ├─ forms/     QuoteModal, QuoteForm, DealerForm, ContactForm, WhatsAppHandoff
│  │  ├─ shared/    PageBanner, Breadcrumbs, SectionHeading, Reveal, AppImage, JsonLd,
│  │  │             WhatsAppFab, CtaBand, Container, PlaceholderImage
│  │  └─ ui/        shadcn primitives
│  ├─ config/       site.ts (name, url, basePath), contact.ts, navigation.ts, seo.ts
│  ├─ data/         divisions.ts, categories.ts, products/enterprises.ts,
│  │                products/industries.ts, applications.ts, catalogues.ts,
│  │                company.ts, why-choose.ts, image-credits.ts
│  ├─ lib/
│  │  ├─ data/      products.ts, divisions.ts, applications.ts, catalogues.ts (async repo API)
│  │  ├─ schemas/   zod schemas for data + forms
│  │  ├─ seo/       metadata.ts (buildMetadata), jsonld.ts
│  │  ├─ whatsapp.ts  phone.ts  asset.ts  search.ts  cn.ts
│  ├─ styles/globals.css         # Tailwind v4 @theme tokens
│  └─ types/        index.ts
├─ tests/e2e/
├─ .env.example
└─ README.md
```

### C3. Data model

```ts
// src/types/index.ts
export type DivisionId = 'aps-enterprises' | 'aps-industries';
export type PublishStatus = 'draft' | 'published';   // drafts excluded from build output

export interface Division {
  id: DivisionId; slug: DivisionId; name: string; tagline: string;
  shortDescription: string; description: string;
  logo: ImageAsset; heroImage: ImageAsset;
  accent: 'red' | 'navy'; catalogueId: string;
  seo: SeoMeta;
}

export interface Category {
  id: string; divisionId: DivisionId; name: string; icon: LucideIconName; sortOrder: number;
}

export interface ImageAsset {
  src: string;              // path under /images, run through asset()
  alt: string; width: number; height: number;
  status: 'approved' | 'illustrative' | 'placeholder';
  // illustrative = AI-made visual approved by APS (no visible caption)
  // placeholder  = visible "Image coming soon" label
}

export interface Specification { label: string; value: string; source: 'catalogue' | 'client-confirmed'; }
export interface Variant { name: string; swatch?: string; image?: ImageAsset; }

export interface Product {
  id: string; slug: string; name: string; division: DivisionId; category: string;
  status: PublishStatus; sortOrder: number;
  shortDescription: string; description: string[];   // paragraphs, no raw HTML
  featuredImage: ImageAsset; gallery: ImageAsset[];
  features: string[]; benefits: string[];
  specifications: Specification[];   // empty, so the section is hidden
  colours: Variant[]; sizes: string[];
  applications: string[];            // Application ids (no duplicated copy)
  relatedProductIds: string[];
  keywords: string[];                // search + SEO, never rendered as keyword spam
  featured: boolean;
  seo: SeoMeta;                      // { title, description, ogImage? }
}

export interface Application {
  id: string; slug: string; name: string; shortDescription: string;
  image: ImageAsset; industryGroup: string;
}

export interface Catalogue {
  id: string; divisionId: DivisionId; title: string; description: string;
  cover: ImageAsset; file: string; fileSizeLabel: string; pages?: number; updated?: string;
}
```

**Proposed categories** (to confirm with APS):
- *APS Enterprises*: Packaging Tapes (BOPP), Masking & Surface Protection (Masking), Mounting & Bonding (Double-Sided, Foam), Safety Tapes (Anti-Slip), Electrical Insulation Tapes (A-2 PVC FR, G-20 Gold FR PVC), Stretch Film.
- *APS Industries*: Wiring Accessories (Two-Pin Plug, Simple and Modular Bulb Holders), Boxes & Enclosures (Gang Box), Conduits & Fittings (Flexible Conduit, Electrical Conduit, Single Click Clamp).

**Repository API** (`src/lib/data/products.ts`, all async):
`getAllProducts()`, `getProductsByDivision(id)`, `getProduct(division, slug)`, `getFeaturedProducts(limit)`, `getRelatedProducts(product, limit)` (explicit ids first, then fill from the same category), `getProductsForApplication(appId)`, `getProductStaticParams()`, `searchProducts(query, products)` (pure, client-safe).

**Build-time validation**: a `validateData()` step runs at the top of `next build` (via a `prebuild` script). It fails the build on duplicate ids/slugs, unknown division/category/application ids, dangling `relatedProductIds`, missing image files, empty alt text, or `seo.description` outside 70–160 chars.

### C4. Rendering model

- Every page is a **Server Component**. Client islands only for: Header interactivity (mega menu, mobile nav, search), ProductFilters, ProductGallery/Lightbox, QuoteModal + forms, WhatsAppFab, Reveal observer.
- **Quote modal** is a single instance mounted in the root layout and opened through a tiny context (`useQuote().open({ productId? })`). Its form code is loaded with `next/dynamic` on first open.
- Filter grid: the server renders the full grid. The client island filters the same DOM data, so no JS still shows every product.

### C5. Enquiry and WhatsApp module (`src/lib/whatsapp.ts`)

```ts
buildWhatsAppUrl(message: string): string     // https://wa.me/919724560691?text=<encodeURIComponent>
buildQuoteMessage(input: QuoteInput): string   // template from the brief
buildDealerMessage(input: DealerInput): string
buildContactMessage(input: ContactInput): string
buildContextMessage(pathname: string): string  // FAB: product-specific or general
```

Rules:
- Zod validation: names 2–80 chars; Indian phone accepted as `+91`/`0`-prefixed or 10 digits matching `^[6-9]\d{9}$`; message ≤ 1000 chars; email optional and RFC-lite.
- Sanitise: trim, collapse whitespace, strip control characters, then `encodeURIComponent`. Never insert user input as HTML.
- Open with `window.open(url, '_blank', 'noopener,noreferrer')`.
- After opening, the modal shows: *"Your WhatsApp message is ready. Please press Send in WhatsApp to complete your enquiry. We have not received it yet."* It also offers **Copy message** and **Call +91 97245 60691**. There is no fake "Submitted successfully" message.
- Quantity field = number + unit select (Rolls / Boxes / Cartons / Pieces / Metres / Other). This is the customer's input, not site-published packaging info.

### C6. SEO module

- `buildMetadata({ title, description, path, image })` sets the title template `"%s | APS – Adhesive Tapes & Electrical Accessories, Ahmedabad"`, the canonical `${SITE_URL}${path}/`, OG/Twitter tags, and `robots`.
- JSON-LD per page:
  - Root: `Organization` (+ `subOrganization` for both divisions, if confirmed as separate) and `WebSite`. Add `SearchAction` only if search has its own URL; skip it otherwise.
  - Contact/Home: `LocalBusiness` with address, telephone, `geo` (once confirmed), and `openingHours` only if confirmed.
  - Product pages: `Product` (name, description, image, brand, category). **No** offers, price, rating or review.
  - All inner pages: `BreadcrumbList`.
- `sitemap.ts` lists all published routes. `robots.ts` allows all and points to the sitemap. If `NEXT_PUBLIC_SITE_URL` is a preview host, it disallows all.

### C7. Design system (tokens in `globals.css`)

| Token | Value |
|---|---|
| `--color-brand-red` | #E30613 (+ `red-700` #B8050F, `red-50` #FDECED) |
| `--color-navy` | #08254A (+ `navy-800` #0C3060, `navy-50` #E8EEF6) |
| `--color-charcoal` | #18212F (body text) |
| `--color-muted` | #5B6472 (secondary text, ≥ 4.5 : 1 on white) |
| `--color-surface` | #F4F6F8, border #E2E6EB |
| Fonts | `--font-heading` Manrope 600/700/800, `--font-body` Inter 400/500/600 |
| Type scale | 12 / 14 / 16 / 18 / 20 / 24 / 30 / 36 / 48 / 60, fluid with `clamp()` for H1–H2 |
| Radius | 4px (inputs, badges), 8px (cards, buttons), 12px (large panels only) |
| Shadow | `sm` 0 1px 2px rgb(8 37 74 / .06); `md` 0 8px 24px rgb(8 37 74 / .08) |
| Spacing | 4px base; section padding 64px mobile / 96px desktop |
| Container | max 1280px, padding 16 / 24 / 32px |
| Motion | 150 ms (UI), 250 ms (panels), 400 ms (reveal), ease `cubic-bezier(.2,.7,.2,1)` |

Visual language: white and light-grey surfaces, navy for structure (header bar, footer, CTA bands), red as a sparing accent (CTAs, active states, Enterprises division), and thin 1px borders over heavy shadows. Product photos sit on a consistent `#F4F6F8` tile at 4:3 ratio with object-fit: contain. Use a subtle diagonal "tape-strip" motif in red/navy as the recurring brand device, not gradients.

---

## Part D – Phased implementation plan

Each phase ends with a demoable build (`npm run build` passes and `out/` serves locally).

### Phase 0 – Inputs & content (runs in parallel with Phases 1–4)
- [ ] Send the §B checklist to APS and collect logos, photos, PDFs and the confirmation sheet
- [ ] Draft copy for 15 products, 2 divisions, About, 13 applications, Why-choose, and legal pages, then send for approval
- [ ] Source and license application photos and log credits
- **Done when:** all 🔴 items are received and copy is approved (needed before Phase 8 launch, not before coding)

### Phase 1 – Foundation & enquiry core ✅ (completed 30 Nov 2026)

> Built on Next.js 16.4.6, React 19.3, Tailwind 4.3, Zod 4, Motion 14. Notes from implementation:
> - `cacheComponents` is **off**: not needed for a static site, and it disallows `dynamicParams = false`.
> - Tokens live in `src/app/globals.css` (shadcn's configured path) rather than `src/styles/`.
> - Image keys are extension-less (`/images/products/<slug>/main`); dimensions come from the generated manifest.
> - Forms use native `<select>` for accessibility and mobile pickers.
> - Internal preview page at `/kitchen-sink/` (noindex), to delete before launch.

- [ ] Scaffold Next.js + TS strict + Tailwind v4 + ESLint flat + Prettier; `next.config.ts` (export, trailingSlash, images.unoptimized, basePath from env)
- [ ] `.env.example`: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BASE_PATH`, `NEXT_PUBLIC_GSC_VERIFICATION`
- [ ] Design tokens, fonts via `next/font`, base typography, focus styles, `.js` reveal CSS
- [ ] shadcn init + required primitives; `Container`, `SectionHeading`, `PageBanner`, `Breadcrumbs`, `AppImage`, `PlaceholderImage`, `Reveal`, `JsonLd`, `CtaBand`
- [ ] Types, Zod schemas, `config/*`, `data/*` with placeholder content and `status`, repository API, `validateData` prebuild
- [ ] `scripts/optimize-images.ts` + image manifest
- [ ] `lib/whatsapp.ts`, `lib/phone.ts`, `QuoteModal` + `WhatsAppHandoff` + quote context; unit-test the message builders
- **Done when:** a kitchen-sink dev page renders all primitives, the quote modal opens and makes a correct `wa.me` URL, and the build passes

### Phase 2 – Layout & homepage ✅ (completed 30 Nov 2026)

> Notes: the header shows both approved division logos side by side from `xl`, and only the trademarked APS mark below that. The mega menu uses Radix NavigationMenu directly so the panel spans the full header width. Industry cards show branded icon panels until licensed photos arrive. Hero entrance is CSS-only. Nav links to About, Products, Applications, Catalogues, Contact and Dealer pages resolve once Phases 3 and 5 land (until then they 404, and Next.js logs prefetch 404s in the console).
- [ ] TopBar, sticky Header (shrinks on scroll), MegaMenu (two columns with category icons/thumbnails), MobileNav (Sheet), SearchCommand (⌘K), active states via `usePathname`
- [ ] Footer (data-driven links; social icons only if configured)
- [ ] WhatsAppFab (context-aware)
- [ ] Homepage sections 1–9 from data, in this order: Hero → Divisions → Featured → About → Applications → Why Choose → Catalogues → Dealer CTA → Contact CTA
- **Done when:** the homepage is complete at 320–1920px with no horizontal overflow, keyboard-navigable, and every button goes somewhere real

### Phase 3 – Product listings ✅ (completed 30 Nov 2026)
- [x] `/products` (all products, division + category filters)
- [x] `/products/[division]` with `generateStaticParams`: banner with logo, description, breadcrumbs, search, category chips, count (`aria-live`), empty state, Clear filters, URL-synced state inside `<Suspense>`
- [x] `ProductCard` (square image, division label, short description, View Details, Enquire Now)
- **Done when:** filters work, URLs are shareable, and with JS disabled the full grid still shows
- Notes: cards are server-rendered and passed to the client filter as nodes (`ProductCatalog` → `ProductListing`), so the image manifest stays out of the client bundle. URL params `q`, `division`, `category` are validated; unknown values are ignored. The filter bar carries `data-js-only` and is hidden without JS. Division pages also show the catalogue card and a link to the other division.

### Phase 4 – Product detail pages ✅ (completed 30 Nov 2026)
- [x] `/products/[division]/[slug]` (+ `dynamicParams = false`) for all 15
- [x] Gallery: main image + thumbnails, swipe on mobile (native scroll-snap), full-screen lightbox (Radix Dialog, ← / → keys, Esc, focus return) with click-to-zoom. Hover zoom on the page itself was dropped in favour of the lightbox zoom.
- [x] Sections: overview, features, benefits, colours, sizes, spec table (each hidden when empty), applications (from application ids), related products
- [x] Sticky enquiry bar below 1024px: Request Quote (pre-selected product) · WhatsApp · Call; the floating WhatsApp button is hidden there
- [x] Per-product metadata + OG image + Product + Breadcrumb JSON-LD
- **Done when:** all 15 pages are built, an unconfirmed spec never renders, and the lightbox passes axe checks (axe run is in Phase 7)
- Notes: gallery images are resolved on the server, so the image manifest stays out of the client bundle. The quote form now defaults the unit to Pieces for APS Industries products and Rolls for tapes and film.

### Phase 5 – Content pages ✅ (completed 30 Nov 2026)
- [x] About (intro, both divisions, vision, mission, values, range overview, customer approach, partnership CTA). No invented history or numbers.
- [x] Applications (13 sections with jump links, description, linked products from `getProductsForApplication`, and Explore links per division). Icon panels stand in until licensed photos arrive.
- [x] Catalogues (cards with cover, View PDF in a new tab, Download with file size; PDFs never auto-loaded) plus "Request on WhatsApp"
- [x] Become a Dealer (intro, portfolio, opportunities, 4-step process, DealerForm → WhatsApp)
- [x] Contact (call, WhatsApp, address with Get Directions, email/hours hidden until confirmed, ContactForm with division select, LocalBusiness JSON-LD). No map iframe.
- [x] Privacy Policy, Terms & Conditions (drafts; `src/config/legal.ts` shows a neutral "being finalised" notice until `reviewed: true`), custom 404 with a product search (GET to `/products/?q=`) and key links
- **Done when:** every sitemap route exists and has unique metadata
- Notes: dealer and contact forms share `useWhatsAppHandoff` and `FormNote`. Verified: validation messages, exact WhatsApp text (including Gujarati), focus moves to the hand-off panel, no sideways scroll at 320px on any new page.

### Phase 6 – Interaction polish ✅ (completed 30 Nov 2026)
- [x] Motion for menus, modal, gallery, and hero (CSS only); reveals added to About, Applications and Become a Dealer; one global `prefers-reduced-motion: reduce` rule neutralises all animations and transitions
- [x] Form edge cases: long input (`maxLength` on every field, matching the schemas), emoji, Gujarati/Hindi text encoded correctly, double-submit guard (`useWhatsAppHandoff`, shared by all three forms)
- [x] Copy-message fallback: Clipboard API → `execCommand` → select the preview and tell the visitor to copy it themselves
- [ ] Desktop WhatsApp Web behaviour and the real-device checklist (Safari iOS, Firefox, Android Chrome) — only Chromium was available here; to run on real devices before launch
- **Done when:** the interaction checklist passes on Chrome, Safari iOS, Firefox and Android Chrome
- Fixes found in this phase:
  - Messages over 1,500 characters ending in an emoji were cut mid-character, which made `encodeURIComponent` throw, so the form did nothing. Truncation now respects characters, and lone surrogates from pasted text are dropped (without a lookbehind regex, which iOS < 16.4 cannot parse).
  - Opening a URL with `#anchor` animated slowly down the page. Smooth scrolling is now enabled only after load, and `data-scroll-behavior="smooth"` lets Next.js disable it during route changes.
  - Reveal safety net: elements already on screen are shown immediately, and everything is shown before printing, so content cannot stay hidden if the observer never fires.
  - The floating WhatsApp button slides away while scrolling down on phones (it covered card buttons) and returns on scroll up, near the top, or on keyboard focus.

### Phase 7 – SEO, accessibility, performance ✅ (completed 30 Nov 2026, see `docs/QUALITY_REPORT.md`)
- [x] sitemap.xml (26 URLs with product images), robots.txt, canonicals, OG images, GSC verification meta (env), favicon / icons / manifest (from the approved logo)
- [ ] Validate JSON-LD with the Schema.org validator and the Rich Results Test — needs the public URL; all blocks parse and are checked locally
- [x] axe: 0 violations of any impact on all 15 pages plus quote modal, lightbox, search and mobile menu, desktop and mobile. [ ] Manual screen-reader pass still to do.
- [~] Performance: JS is 177–180 KB gzip (≈117 KB is the React + Next.js runtime floor, so the original 120 KB target is not achievable on this stack); LCP image is eager with `fetchpriority="high"`; quote form and search load on first use
- [~] Lab vitals with Playwright (4× CPU, throttled network): LCP 1.1–1.5 s, CLS 0, TBT 274–317 ms. Lighthouse itself not run here (needs a one-off npm download); command in the report.
- **Done when:** the Lighthouse report is committed to `docs/` and there are no axe violations
- Notes: title template shortened to `%s | APS`; WhatsApp green darkened to `#0F7A41` for AA contrast.

### Phase 8 – Testing, build, deploy docs ✅ (completed 30 Nov 2026)
- [x] Playwright suites (Part E) against `out/` served with the production security headers: routes, navigation, search-filter, product, enquiry, responsive (7 widths × every page), no-JS, axe, CSP. 98 pass, 14 skipped by design (desktop-only or mobile-only cases), on desktop Chrome + Pixel 7. `npm run test:perf` runs the timing tests separately on an idle machine.
- [x] `scripts/check-links.ts` (`npm run check:links`): 5,811 internal links and assets across 30 pages, 0 broken; also verified with the GitHub Pages base path. A deliberate breakage test confirmed it reports missing pages and images.
- [x] Host configs: `public/_headers` (Cloudflare Pages / Netlify), `vercel.json`, `public/.htaccess`, `deploy/nginx/aps.conf`, `public/.nojekyll`; GitHub Pages workflow (`deploy.yml`, set up by the owner) plus a new `ci.yml` that runs checks, build, link check and e2e on every PR/push.
- [x] README: install, dev, build, preview, env vars, deploy per host, domain + DNS + HTTPS, editing products/images/catalogues, replacing placeholders.
- [x] Launch checklist in the README (real domain, placeholders, legal review, real-device and screen-reader checks, Lighthouse on the built site, Search Console).
- **Done when:** a clean clone runs `npm ci && npm run build` and the generated `out/` deploys to Cloudflare Pages with headers active
- Verified: a clean copy of the tracked files runs `npm ci && npm run build` successfully. Not verified here: an actual Cloudflare Pages deployment (needs the owner's account).
- Fixes found by the suites: a double-tap on "Continue on WhatsApp" could land on the hand-off panel's "Open WhatsApp" link and open a second chat; the panel's buttons now ignore taps for 0.6 s after it appears.

---

## Part E – Testing plan

| Suite | Checks |
|---|---|
| `routes.spec` | Every sitemap URL returns 200 with a unique `<title>`, one `<h1>`, and a canonical; an unknown URL returns the 404 page |
| `navigation.spec` | Mega menu by mouse and keyboard; mobile menu open/close/focus trap at 320 and 375px; active states |
| `search-filter.spec` | Header search finds products; division filter, category filter, empty state, Clear filters; URL state survives reload |
| `product.spec` | Gallery thumbnails, lightbox open/close/arrows/Esc; hidden empty sections; related products link correctly |
| `enquiry.spec` | Quote modal validation errors; product preselect from a detail page; intercept `window.open` and assert the exact decoded WhatsApp message; dealer and contact forms likewise; no success toast appears |
| `responsive.spec` | At 320/375/425/768/1024/1440/1920: `document.documentElement.scrollWidth <= innerWidth` on all pages |
| `a11y.spec` | axe on every page template + open modal + open mobile menu |
| `no-js.spec` | JS disabled: all content visible, product grid visible, nav links work |
| Unit (Vitest optional, or Playwright component-free tests) | `whatsapp.ts` builders, `phone.ts`, `searchProducts`, `validateData` |

---

## Part F – Deployment summary

| Host | How | Headers | Notes |
|---|---|---|---|
| **Cloudflare Pages** (recommended) | Build `npm run build`, output `out` | `public/_headers` | Free, fast in India, automatic HTTPS |
| Netlify | Same | `public/_headers` | — |
| Vercel | Framework preset Next.js; `output: 'export'` is respected | `vercel.json` | — |
| GitHub Pages | Actions workflow, `NEXT_PUBLIC_BASE_PATH=/<repo>` | Not supported | Add `.nojekyll` (needed for `_next/`) |
| Apache | Upload `out/*` | `.htaccess` (headers, 404, gzip/brotli, cache) | `_next/static` → `Cache-Control: immutable, 1y` |
| Nginx | `root /var/www/aps/out;` | `aps.conf` | `try_files $uri $uri/ =404; error_page 404 /404.html;` |

Security headers on every host that supports them: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, mic and geolocation off), `X-Frame-Options: DENY`, and the CSP from A1 #9.

---

## Part G – Definition of done (launch)

- [ ] All 25 routes + 404 are built statically; `out/` works on the chosen host over HTTPS on the real domain
- [ ] 0 placeholder images on published products (or APS has explicitly approved launching with labelled placeholders)
- [ ] 0 unconfirmed specs, stats, certifications, emails, hours or social links on the site
- [ ] All buttons and links work; link checker is clean
- [ ] Every enquiry path ends in an honest WhatsApp or phone hand-off
- [ ] Lighthouse mobile 95+ targets met or deviations documented; axe clean
- [ ] Privacy and Terms reviewed by APS / legal
- [ ] README lets a non-author add a product by editing one data file and dropping images into one folder

## Out of scope (future phases)

CMS/API-backed data, server-side enquiry storage or email delivery, Gujarati/Hindi localisation, blog or news, dealer locator, and the WhatsApp Business API.
