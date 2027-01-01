#!/usr/bin/env python3
"""Cuts two captures of 0.61.2, with sample cars: scripts/make-images-061.py <app repo>

Your devices, and the code on a new Mac. Needs Pillow."""
import pathlib, sys
from PIL import Image

APP = pathlib.Path(sys.argv[1]) / "docs/capturas/llave-dispositivo"
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"

for l in ("en", "es"):
    for a, b, cut in (("10-devices", "devices", (20, 2295, 1420, 2890)), ("06-code-on-the-new-mac", "mac-code", (0, 4, 960, 1056))):
        im = Image.open(APP / f"{a}-{l}.jpg").convert("RGB")
        im = im.crop(cut)
        im.save(OUT / f"{b}-{l}.webp", quality=86, method=6)
        print(b, l, *im.size)
