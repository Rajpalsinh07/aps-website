# APS – Source Asset Inventory

Sources:
> **Cleanup (30 Nov 2026):** files not used by `scripts/prepare-source-images.sh` were deleted to keep the repo small: chatgpt img-01, 02, 06, 10, 12, 14, 15, 16, 19, 20, 21, 22; `industries-images/` and its zip; unused `pdf-extract*` crops. They are still in git history (`git show 4d163f6:assets-source/<path>`).

- `chatgpt/img-01 … img-23.png`: generated in the shared ChatGPT chat (saved 30 Nov 2026, PNG, ~40 MB total)
- `APS_Enterprises_Catalogue_With_Applications.pdf`: final APS Enterprises catalogue (10 pages, A4, 11 MB), copied from ~/Downloads
- `pdf-extract/im-*.png`: clean product cut-outs extracted from that PDF
- `catalogue-enterprises.txt`: text extracted from that PDF (the approved product copy)

> The originals stay untouched in this folder. The website uses optimised copies made by `scripts/optimize-images.ts` into `public/images/`.

## 1. Logos

| File | What it is | Size | Website use |
|---|---|---|---|
| `pdf-extract/im-000.png` | **APS ® Self Adhesive Tape** mark (trademarked logo, from final PDF) | 790×293 | Interim header/logo for APS Enterprises. **Need a vector (SVG/AI/CDR) or ≥2000px transparent PNG** |
| `chatgpt/img-14.png` | Dual lockup: APS Self Adhesive Tape + APS Enterprises / APS Industries, white bg | 1774×887 | Source for crops of both division logos |
| `chatgpt/img-18.png` | Same dual lockup on a red/navy banner background | 1774×887 | Home "Our divisions" banner or OG image |
| `chatgpt/img-15.png` | "APS ENTERPRISE – Strong Bonds. Trusted Quality. – Ahmedabad" horizontal | 2172×724 | Earlier variant; see naming issue below |
| `chatgpt/img-12.png` | Same, stacked version | 1536×1024 | Earlier variant |

⚠ **Naming conflict:** the earlier logos say **"APS ENTERPRISE"** and the final catalogue/lockups say **"APS ENTERPRISES"**. The website will use **APS Enterprises** (as in the final PDF) unless APS says otherwise.
| `pdf-extract-industries/im-000.png` | **APS ® Industries** logo (navy/red, from final Industries PDF) | 732×339 | Interim APS Industries logo. A vector/transparent source is still wanted |

## 2. Product images – APS Enterprises

Clean cut-outs (best for website product cards/galleries, no baked-in text):

| Product | Clean image | Marketing card (text baked in) | Notes |
|---|---|---|---|
| Masking Tape | `pdf-extract/im-001.png` (903×652) | `chatgpt/img-11`, `img-06`, `img-16`, `img-19` (banner) | img-06/16/19 show the yellow box with **QTY / MRP / "220/- per pack"** printed. **Do not use** (no-MRP rule), or crop to the rolls only |
| BOPP Packing Tape | `pdf-extract/im-002.png` (840×552) | `chatgpt/img-07`, `img-13` (transparent + orange banner), `img-22` (brown banner) | img-22 box shows "3" TAPE 4 ROLLS" (packaging qty), so crop it or skip |
| Double-Sided Tape | `pdf-extract/im-003.png` (890×627) | `chatgpt/img-09`, `img-23` (banner) | — |
| Foam Tape | `pdf-extract/im-023.png` (514×991, needs crop of the red edge/text) | `chatgpt/img-05` (black + white), `img-08` (white) | PDF marks it **"Illustrative product visual"** |
| Stretch Film Roll | `pdf-extract/im-004.png` (514×991, arrow artefact on right edge) | `chatgpt/img-03`, `img-17` | — |
| Anti-Slip Safety Tape | `pdf-extract/im-005.png` (878×639, crop text fragment top-right) | `chatgpt/img-04` | — |
| A-2 PVC FR Tape | `pdf-extract/im-038.png` (needs crop of text, top-right) | `chatgpt/img-02` | ⚠ **AI text error: the black roll reads "ARS" instead of "APS"** in both images. Fix or regenerate. PDF marks it "Illustrative" |
| G-20 Premium Gold FR PVC Tape | `pdf-extract/im-006.png` (1399×955) | — | Looks like a real product photo (box + 4 colours). The only product with confirmed specs (see §5) |

## 3. Product images – APS Industries

Sources (added 30 Nov 2026): `APS_Industries_Clear_Catalogue.pdf` (9 pages, 7.1 MB) → `pdf-extract-industries/`, and `APS_Industries_Individual_Images.zip` → `industries-images/`.

The whole Industries catalogue says **"Product illustrations are indicative. Specifications subject to confirmation."** All images are AI illustrative visuals.

| Product | Clean image (`pdf-extract-industries/`) | Notes |
|---|---|---|
| Two-Pin Plug | `im-003.png` (582×636) | — |
| Simple Bulb Holder | `im-009.png` (588×636) | — |
| Modular Bulb Holder | `im-015.png` (927×627) | Crop off the 4 feature icons on the right |
| Gang Box | `im-021.png` (543×633) | No APS branding on product |
| Single Click Clamp | `im-027.png` (549×633) | Crop red edge fragments on the right |
| Flexible Conduit Pipe | `im-033.png` (537×633) | No APS branding |
| Electrical Conduit Pipe | `im-039.png` (564×633) | — |
| Group shot (plug, holder, boxes, conduit) | `im-001.png` (975×546, navy/red bg) | Industries division card / banner |

Application thumbnails `im-004…013, 016…019, 040…043` (≈200–330px): home sockets, office, iron, bulb, ceiling lights, track lights, bedroom, false ceiling, surface conduit. **Too small** for website application cards (need ≥1200px); OK only as tiny icons.

`industries-images/01…09_*.png` are whole catalogue pages at only ~300×505px. Use only as catalogue preview thumbnails; `01_Cover.png` works as a small cover, but render page 1 of the PDF at 150 dpi for a sharper cover.

## 4. Catalogue covers and overviews

| File | Use |
|---|---|
| `chatgpt/img-01.png`, `img-10.png` | Enterprises catalogue, all 10 pages as a grid. Useful as a "catalogue preview" image |
| `chatgpt/img-20.png` | Industries catalogue, 8 pages as a grid |
| PDF page 1 | Render with `pdftoppm -r 150 -f 1 -l 1` for the Enterprises cover image |

## 5. Do not use

| File | Reason |
|---|---|
| `chatgpt/img-21.png` | Rolls are printed with **"Satyam"**, another company's brand |
| Web-search images shown in the ChatGPT chat (VEVOR, 3M, Leroy Merlin, Dribbble…) | Third-party copyright, not saved |

## 6. Confirmed product facts from the final Enterprises catalogue

Copy for each product (short description, 3 highlights, applications) is in `catalogue-enterprises.txt` and will be the base for `src/data/products/enterprises.ts`.

The only **technical specs** printed: **G-20 Premium Gold FR PVC Tape: 8 m length, 16 mm width, 0.14 mm thickness.** Everything else stays hidden until confirmed.

BOPP colours shown in img-07: Transparent, Brown, Black, Orange, Green, Yellow, Milky White (PDF says only "transparent and coloured options"). **APS must confirm the list.**
A-2 PVC FR colours shown in img-02: Black, Red, Blue, Green, Yellow. **Needs confirmation.**

APS Industries copy (tagline, 4 key features, 4 applications per product) is in `catalogue-industries.txt`. **No specs, sizes or electrical ratings** are given for any Industries product, so none will be shown.

## 7. Still needed from APS

1. ~~APS Industries catalogue PDF~~ ✅ received 30 Nov 2026
2. Logo source files: APS Self Adhesive Tape ®, APS Enterprises, APS Industries (SVG/AI/CDR or ≥2000px transparent PNG)
3. ~~Decision on illustrative (AI) imagery~~ ✅ Approved 30 Nov 2026: use it, with an "Illustrative image" caption
4. Fixed A-2 PVC FR image ("ARS" → "APS")
5. Original real product photos (the ones uploaded to ChatGPT), if available, since they are better for trust than AI renders
