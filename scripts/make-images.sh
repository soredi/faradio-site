#!/bin/bash
# Cuts captures of the app (sample cars only) for the site: scripts/make-images.sh <app repo> [captures of the web demo]
# Sizes in the pages are those of the files; scripts/check-browser.mjs says if one is missing.
#   -s   tablets, up to 60rem      -xs  phones, up to 30rem: a piece small enough to be read at 343 px
# Never include a map with streets: the captures from 0.26 on have them, so those are cut around the map.
set -euo pipefail
SRC="${1:?usage: scripts/make-images.sh <app repo>}/docs/capturas"
OUT="$(cd "$(dirname "$0")/.." && pwd)/img"
cut() { # source, output, x y w h
  cwebp -quiet -q 86 -m 6 -sharp_yuv -crop "$3" "$4" "$5" "$6" "$SRC/$1" -o "$OUT/$2.webp"
}
for l in en es; do for t in dark light; do
  a="sitio-0241"; k="$l-$t"
  cut $a/controls-$k.webp        controls-$k-s     374  44 924 626
  cut $a/controls-small-$k.webp  controls-$k-xs    206  50 368 142
  cut $a/logbook-$k.webp         logbook-$k-s      208 508 864 312
  cut $a/logbook-$k.webp         logbook-$k-xs     990 225 450 275
  cut $a/charging-$k.webp        charging-$k-xs    598 250 420 292
  cut $a/maintenance-$k.webp     maintenance-$k-xs 220 180 376 272
  cut $a/battery-$k.webp         battery-$k-xs     212  60 420 390
  cut $a/maintenance-large-$k.webp maintenance-$k  204  52 1524 1065
  if [ $l = en ]; then h=1052; else h=968; fi
  cut $a/electricity-$k.webp     electricity-$k    400   0 1140 $h
  cut $a/electricity-$k.webp     electricity-$k-xs 420 410 740 170
  cut $a/accessibility-$k.webp   access-$k-xs      420 120 846 388
  cut $a/accessibility-$k.webp   access-$k         400   0 1140 1160
  cut $a/welcome-$k.webp         welcome-$k-s      340 610 760 240
  cut $a/welcome-$k.webp         welcome-$k-xs     722 720 364 116
  # 0.25 to 0.27: recording while the Mac is off
  cut ola4/v0270/logbook-waiting-100-$k.jpg waiting-$k    470 225 420 270
  cwebp -quiet -q 86 -m 6 "$SRC/ola4/v0250/sheet-recording-$k.png" -o "$OUT/consent-$k.webp"
  cwebp -quiet -q 86 -m 6 "$SRC/ola4/v0250/sheet-recovery-$k.png"  -o "$OUT/recovery-$k.webp"
done; done
# Costs reads best in a narrow window, which was captured in dark only; light uses the top of the same card.
for l in en es; do
  cut ola4/v0242/costs-1120-$l-despues.jpg costs-$l-dark-xs  662 60 450 470
  cut sitio-0241/costs-$l-light.webp       costs-$l-light-xs 832 72 506 112
done

# 0.30 to 0.34. The new captures don't exist in every language and scheme: where one is missing, the page uses the
# scheme that does exist for that language (overview, rows and open: English dark, Spanish light).
v=ola5/v0290
hero() { cwebp -quiet -q 86 -m 6 -sharp_yuv "$SRC/$v/$1" -o "$OUT/hero-$2.webp"; cut "$v/$1" "hero-$2-xs" "$3" "$4" "$5" "$6"; }
hero charging-dusk-large-en-dark-100.jpg    en-dark  930 260 900 620
hero charging-dusk-large-en-light-100.jpg   en-light 930 260 900 620
hero charging-night-default-es-dark-100.jpg es-dark  780 160 720 500
hero charging-day-minimum-es-light-100.jpg  es-light 360   0 560 400
for k in en-dark es-light; do l=${k%-*}
  cut ola5/v0330/window-1500-column0-$k.jpg overview-$l    0 0 1146 860
  cut ola5/v0330/rows-known-620-100-$k.jpg  overview-$l-s  0 0 1304 604
  cut ola5/v0330/rows-known-380-100-$k.jpg  overview-$l-xs 0 0 824 604
  cut ola5/v0330/open-two-$k.jpg            open-$l        0 0 1392 604
  cut ola5/v0330/open-two-$k.jpg            open-$l-xs   752 28 616 392
done
for l in en es; do for t in dark light; do cwebp -quiet -q 88 -m 6 "$SRC/ola5/v0300/menu-low-$l-$t.png" -o "$OUT/menubar-$l-$t.webp"; done; done
for t in dark light; do cwebp -quiet -q 88 -m 6 -crop 170 0 2926 890 -resize 1400 0 "$SRC/ola5/v0300/menubar-4x-$t.png" -o "$OUT/cars-$t.webp"; done
cut ola4/v0280/13-summary-en-dark-100.jpg      guide-en-dark   442 262 1492 998
cut ola4/v0280/13-summary-es-light-100.jpg     guide-es-light  442 262 1466 998
cut ola4/v0280/13-summary-en-light-150-min.jpg guide-en-light   24  24 1752 1312
cut ola4/v0280/13-summary-es-dark-100-min.jpg  guide-es-dark    20  20 1480 1000
cut ola5/v0340/02-sheet-asking-en-dark-100.jpg     approve-en-dark  704 142 954 1244
cut ola5/v0340/02-sheet-asking-es-light-100.jpg    approve-es-light 704 154 954 1212
cut ola5/v0340/02-sheet-asking-es-dark-150-min.jpg approve-es-dark  184  40 1432 1280
# The web app: its demo, taken from a copy of its repo with no service behind (1440x900 at 1.25x and 390x844 at 2x).
if [ -n "${2:-}" ]; then SRC="$(cd "$2" && pwd)"; for l in en es; do for t in dark light; do k="$l-$t"
  cwebp -quiet -q 84 -m 6 -sharp_yuv "$SRC/overview-1440-$k.png" -o "$OUT/web-$k.webp"
  cut overview-1440-$k.png web-$k-s  264 76 1106 750
  cut controls-1440-$k.png web-$k-xs 492 300 560 380
  cwebp -quiet -q 84 -m 6 -sharp_yuv "$SRC/overview-390-$k.png" -o "$OUT/webphone-$k.webp"
done; done; fi
