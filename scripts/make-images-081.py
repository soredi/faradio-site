#!/usr/bin/env python3
"""Cuts the captures of the widgets of 0.79.0: scripts/make-images-081.py <app repo>

All of them are drawn by the app's tests with a sample car. Only cut and resized, never retouched. Needs Pillow."""
import pathlib, sys
from PIL import Image

SRC = pathlib.Path(sys.argv[1]) / "docs/capturas/widgets-078"
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"


def save(source, name, cut=None, width=1400):
    im = Image.open(SRC / source).convert("RGBA")
    if cut: im = im.crop(cut)
    if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", quality=86, method=6)  # The corners of the widgets stay clear.
    print(name, *im.size)


for l in ("en", "es"):
    save(f"hoja-pantalla-de-bloqueo-{l}.png", f"widget-lock-{l}", width=1100)  # Those with a car are in make-images-widgets.py.
