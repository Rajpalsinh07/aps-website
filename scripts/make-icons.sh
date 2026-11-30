#!/usr/bin/env bash
# Builds favicon / app icons from the approved APS Self Adhesive Tape logo:
# the red "APS" lettering is cropped out and centred on a white square.
# Re-run after a logo change: bash scripts/make-icons.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=assets/images/brand/aps-enterprises-logo.png
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

# "APS" letters only (left part of the logo, above the black banner).
# The tape roll touches the "S" diagonally, so paint it out before cropping.
convert "$SRC" -fill white -draw "polygon 585,40 640,40 640,215 538,215 552,140 572,80" -crop 590x175+15+40 +repage -fuzz 8% -trim +repage "$TMP/aps.png"

square() { # size padding-percent out
  local inner=$(( $1 * (100 - $2) / 100 ))
  convert "$TMP/aps.png" -resize "${inner}x${inner}" -background white -gravity center -extent "$1x$1" -strip "$3"
}

mkdir -p public/icons
square 512 14 src/app/icon.png
square 180 16 src/app/apple-icon.png
square 192 14 public/icons/icon-192.png
square 512 14 public/icons/icon-512.png
# Maskable icon needs a larger safe zone (inner 60%).
square 512 40 public/icons/icon-maskable-512.png
# Classic favicon.ico (16, 32, 48) for old browsers and crawlers.
for s in 16 32 48; do square "$s" 4 "$TMP/f$s.png"; done
convert "$TMP/f16.png" "$TMP/f32.png" "$TMP/f48.png" src/app/favicon.ico
echo "Icons written."
