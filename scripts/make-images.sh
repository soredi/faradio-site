#!/bin/bash
# Cuts captures of the app (sample cars only) for the site: scripts/make-images.sh <app repo>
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
  if [ $l = en ]; then cut $a/overview-$k.webp hero-$k-xs 650 212 438 308; cut $a/overview-$k.webp hero-$k-s 204 52 884 468
                  else cut $a/overview-$k.webp hero-$k-xs 622 182 434 308; cut $a/overview-$k.webp hero-$k-s 204 52 852 438; fi
  cut $a/controls-$k.webp        controls-$k-s     374  44 924 626
  cut $a/controls-small-$k.webp  controls-$k-xs    206  50 368 142
  cut $a/logbook-$k.webp         logbook-$k-s      208 508 864 312
  cut $a/logbook-$k.webp         logbook-$k-xs     990 225 450 275
  cut $a/charging-$k.webp        charging-$k-xs    598 250 420 292
  cut $a/maintenance-$k.webp     maintenance-$k-xs 220 180 376 272
  cut $a/battery-$k.webp         battery-$k-xs     212  60 420 390
  if [ $l = en ]; then y=606; w=496; else y=584; w=462; fi
  cut $a/overview-tall-$k.webp   overview-$k-s     204 $y $w 420
  cut $a/maintenance-large-$k.webp maintenance-$k  204  52 1524 1065
  if [ $l = en ]; then h=1052; else h=968; fi
  cut $a/electricity-$k.webp     electricity-$k    400   0 1140 $h
  cut $a/electricity-$k.webp     electricity-$k-xs 420 410 740 170
  cut $a/accessibility-$k.webp   access-$k-xs      420 120 846 388
  cut $a/accessibility-$k.webp   access-$k         400   0 1140 1160
  cut $a/welcome-$k.webp         welcome-$k-s      340 610 760 240
  cut $a/welcome-$k.webp         welcome-$k-xs     722 720 364 116
  # 0.25 to 0.27: the service in testing
  cut ola4/v0260/offer-narrow-150-$k.jpg    notice-$k   268  48 632 412
  cut ola4/v0270/logbook-waiting-100-$k.jpg waiting-$k    470 225 420 270
  cwebp -quiet -q 86 -m 6 "$SRC/ola4/v0250/sheet-recording-$k.png" -o "$OUT/consent-$k.webp"
  cwebp -quiet -q 86 -m 6 "$SRC/ola4/v0250/sheet-recovery-$k.png"  -o "$OUT/recovery-$k.webp"
done; done
# Costs reads best in a narrow window, which was captured in dark only; light uses the top of the same card.
for l in en es; do
  cut ola4/v0242/costs-1120-$l-despues.jpg costs-$l-dark-xs  662 60 450 470
  cut sitio-0241/costs-$l-light.webp       costs-$l-light-xs 832 72 506 112
done
