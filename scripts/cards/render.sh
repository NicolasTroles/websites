#!/bin/sh
# Redraws public/cards/*.webp from cards.html. Needs Google Chrome and cwebp (brew install webp).
set -e
cd "$(dirname "$0")"
OUT=../../public/cards
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP=$(mktemp -d)
shot() { # name query width height
  "$CHROME" --headless=new --user-data-dir="$TMP/p-$1" --allow-file-access-from-files --hide-scrollbars \
    --default-background-color=00000000 --virtual-time-budget=4000 --window-size="$3,$4" \
    --screenshot="$TMP/$1.png" "file://$PWD/cards.html?$2" >/dev/null 2>&1
}
for card in back star justice hermit moon world; do
  shot "$card" "card=$card" 600 1040
  shot "$card-foil" "card=$card&mask=1" 600 1040
  cwebp -quiet -q 84 "$TMP/$card.png" -o "$OUT/$card.webp"
  cwebp -quiet -q 60 -resize 450 780 "$TMP/$card-foil.png" -o "$OUT/$card-foil.webp"
done
shot compass "card=compass" 1400 1400
cwebp -quiet -q 70 -resize 1024 1024 "$TMP/compass.png" -o "$OUT/compass.webp"
rm -rf "$TMP"
