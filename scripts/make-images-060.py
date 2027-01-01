#!/usr/bin/env python3
"""Converts the Apple Watch captures of 0.60: scripts/make-images-060.py <app repo>

From simulators, with sample cars. Use only the captures with Faradio's drawing of the car (car-drawing-*): the ones with a photo
(car-parked-*, car-charging-*...) show what the watch will look like when the real picture arrives, and it hasn't. Needs Pillow."""
import pathlib, sys
from PIL import Image

APP = pathlib.Path(sys.argv[1]) / "docs/capturas/watch-visual/despues"
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"

for l in ("en", "es"):
    for a, b in (("car-drawing", "car"), ("controls", "controls"), ("value", "temperature"), ("ask-trunk", "asks")):
        im = Image.open(APP / f"{a}-49-{l}.png").convert("RGB")
        im.save(OUT / f"watch-{b}-{l}.webp", quality=86, method=6)
        print(b, l, *im.size)
