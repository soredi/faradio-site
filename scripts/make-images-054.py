#!/usr/bin/env python3
"""Cuts the captures of the iPhone and the iPad: scripts/make-images-054.py <app repo>

They are the ones of the App Store page, all from the demo. Never a street map. Needs Pillow."""
import pathlib, sys
from PIL import Image

APP = pathlib.Path(sys.argv[1]) / "docs/appstore/ficha/capturas"
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"

for l, folder, name in (("en", "en-US", "01-overview"), ("es", "es-MX", "01-resumen")):
    for device, cut, width in (("ipad-13", (0, 0, 2064, 1272), 1400), ("iphone-6.9", None, 780)):
        im = Image.open(APP / device / folder / f"{name}.png").convert("RGB")
        if cut: im = im.crop(cut)
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(OUT / f"{device.split('-')[0]}-{l}.webp", quality=86, method=6)
        print(device, l, *im.size)
