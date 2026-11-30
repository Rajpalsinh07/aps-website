#!/usr/bin/env bash
# -----------------------------------------------------------------------------
# One-time preparation of website source images from the raw APS assets.
#
#   assets-source/  (raw: ChatGPT images, catalogue PDFs, PDF extracts)
#        │  this script: clean up artefacts, square-pad products, render covers
#        ▼
#   assets/images/  (clean originals, committed)
#        │  scripts/optimize-images.ts: AVIF/WebP at responsive widths
#        ▼
#   public/images/  (generated, shipped)
#
# Requires ImageMagick (`convert`) and poppler (`pdftoppm`).
# Re-run safely; it overwrites outputs.
# -----------------------------------------------------------------------------
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/assets-source"
OUT="$ROOT/assets/images"
E="$SRC/pdf-extract"
I="$SRC/pdf-extract-industries"
C="$SRC/chatgpt"

mkdir -p "$OUT"/{brand,products,divisions,catalogues,gallery}

# Square product shot on white: trim near-white borders, pad 8 %, centre.
square() { # <in> <out> [pre-ops...]
  local in="$1" out="$2"; shift 2
  local tmp; tmp="$(mktemp "${TMPDIR:-/tmp}/aps-XXXXXX.png")"
  convert "$in" "$@" -fuzz 6% -trim +repage "$tmp"
  local w h s
  read -r w h < <(identify -format '%w %h\n' "$tmp")
  s=$(( (w > h ? w : h) * 108 / 100 ))
  convert "$tmp" -background white -gravity center -extent "${s}x${s}" \
    -strip "$out"
  rm -f "$tmp"
}

# --- Brand logos -------------------------------------------------------------
# Logos: whiten the light-grey page background, trim, add a small margin.
# The Industries logo extract also carries the catalogue's red corner shape.
convert "$E/im-000.png" -fuzz 7% -fill white -opaque "#f3f4f6" \
  -fuzz 7% -trim +repage -bordercolor white -border 16 -strip "$OUT/brand/aps-enterprises-logo.png"
convert "$I/im-000.png" -fill white -draw "polygon 0,0 270,0 0,140" \
  -fuzz 7% -fill white -opaque "#f3f4f6" \
  -fuzz 7% -trim +repage -bordercolor white -border 16 -strip "$OUT/brand/aps-industries-logo.png"
convert "$C/img-14.png" -fuzz 4% -trim +repage -strip "$OUT/brand/aps-divisions-lockup.png"
convert "$C/img-18.png" -strip "$OUT/divisions/aps-divisions-banner.png"

# --- APS Enterprises products -------------------------------------------------
P="$OUT/products"
mkdir -p "$P"/{masking-tape,bopp-packing-tape,double-sided-adhesive-tape,foam-tape,stretch-film-roll,anti-slip-safety-tape,a2-pvc-fr-tape,g20-premium-gold-fr-pvc-tape}
mkdir -p "$P"/{two-pin-plug,simple-bulb-holder,modular-bulb-holder,gang-box,single-click-clamp,flexible-conduit-pipe,electrical-conduit-pipe}

square "$E/im-001.png" "$P/masking-tape/main.png"
square "$E/im-002.png" "$P/bopp-packing-tape/main.png"
square "$E/im-003.png" "$P/double-sided-adhesive-tape/main.png"
# Foam tape: remove the red/yellow catalogue shapes and the red "e" glyph.
# Foam tape: the PDF extract sits on red/yellow shapes, so use the product
# area of the white + black foam tape card instead (img-05).
square "$C/img-05.png" "$P/foam-tape/main.png" -crop 870x640+20+268 +repage
# Stretch film: the roll is symmetric, so mirror the clean left half over the
# right half to remove the red catalogue arrow.
STRETCH_TMP="$(mktemp "${TMPDIR:-/tmp}/aps-XXXXXX.png")"
convert "$E/im-004.png" -crop 257x991+0+0 +repage \( +clone -flop \) +append "$STRETCH_TMP"
square "$STRETCH_TMP" "$P/stretch-film-roll/main.png"
rm -f "$STRETCH_TMP"
# Anti-slip: remove the heading fragment top-right.
square "$E/im-005.png" "$P/anti-slip-safety-tape/main.png" \
  -fill white -draw "rectangle 690,0 878,80"
# A-2 PVC FR: remove heading fragment top-right. NOTE: black roll reads "ARS".
square "$E/im-038.png" "$P/a2-pvc-fr-tape/main.png" \
  -fill white -draw "rectangle 560,0 802,42"
square "$E/im-006.png" "$P/g20-premium-gold-fr-pvc-tape/main.png"

# --- APS Industries products --------------------------------------------------
square "$I/im-003.png" "$P/two-pin-plug/main.png"
square "$I/im-009.png" "$P/simple-bulb-holder/main.png"
square "$I/im-015.png" "$P/modular-bulb-holder/main.png" -crop 740x627+0+0 +repage
square "$I/im-021.png" "$P/gang-box/main.png"
square "$I/im-027.png" "$P/single-click-clamp/main.png" -crop 528x633+0+0 +repage
square "$I/im-033.png" "$P/flexible-conduit-pipe/main.png"
square "$I/im-039.png" "$P/electrical-conduit-pipe/main.png"

# --- Gallery: branded product cards (no MRP / packaging quantity visible) -----
G="$OUT/gallery"
convert "$C/img-11.png" -strip "$G/masking-tape-card.png"
convert "$C/img-07.png" -strip "$G/bopp-packing-tape-card.png"
convert "$C/img-13.png" -strip "$G/bopp-packing-tape-transparent-orange.png"
convert "$C/img-09.png" -strip "$G/double-sided-adhesive-tape-card.png"
convert "$C/img-23.png" -strip "$G/double-sided-adhesive-tape-banner.png"
convert "$C/img-05.png" -strip "$G/foam-tape-card.png"
convert "$C/img-08.png" -strip "$G/foam-tape-white-card.png"
convert "$C/img-17.png" -strip "$G/stretch-film-roll-card.png"
convert "$C/img-03.png" -strip "$G/stretch-film-roll-detail.png"
convert "$C/img-04.png" -strip "$G/anti-slip-safety-tape-card.png"
# Excluded on purpose: img-06/16/19 (MRP on box), img-22 (packaging qty),
# img-21 (third-party "Satyam" brand), img-02 ("ARS" misprint).

# --- Divisions -----------------------------------------------------------------
convert "$I/im-001.png" -strip "$OUT/divisions/aps-industries-range.png"
convert "$C/img-13.png" -strip "$OUT/divisions/aps-enterprises-range.png"

# --- Catalogue covers (page 1 at 150 dpi) --------------------------------------
pdftoppm -r 150 -f 1 -l 1 -png -singlefile \
  "$SRC/APS_Enterprises_Catalogue_With_Applications.pdf" "$OUT/catalogues/aps-enterprises-cover"
pdftoppm -r 150 -f 1 -l 1 -png -singlefile \
  "$SRC/APS_Industries_Clear_Catalogue.pdf" "$OUT/catalogues/aps-industries-cover"
convert "$C/img-01.png" -strip "$OUT/catalogues/aps-enterprises-spread.png"
convert "$C/img-20.png" -strip "$OUT/catalogues/aps-industries-spread.png"

echo "Prepared source images in $OUT"
