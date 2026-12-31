#!/usr/bin/env python3
"""Cuts the captures of 0.48 to 0.50: scripts/make-images-050.py <app repo>

All of them come from the demo or from tests with sample cars, with codes that open nothing. Never a street map, and never
a sheet that says who can or can't read the history. Needs Pillow."""
import pathlib, sys
from PIL import Image

APP = pathlib.Path(sys.argv[1]) / "docs/capturas"
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"


def save(src, name, cut=None, width=1400):
    im = Image.open(APP / src).convert("RGB")
    if cut: im = im.crop(cut)
    if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", quality=86, method=6)
    print(name, *im.size)


for l in ("en", "es"):
    k = "en-dark" if l == "en" else "es-light"
    save(f"overview-tope/standard-open-{k}.jpg", f"day-panel-{l}")
    save(f"overview-tope/picker-own-{k}.jpg", f"appearance-{l}")
    save(f"protocolo-app/06-code-on-the-new-mac-{l}.jpg", f"mac-code-{l}")
    save(f"protocolo-app/10-devices-{l}.jpg", f"devices-{l}", cut=(0, 2150, 1440, 2760))
    save(f"protocolo-app/10-devices-{l}.jpg", f"web-history-{l}", cut=(0, 925, 1440, 1240))
    save(f"grabacion/09-on-last-saved-{l}.jpg", f"recording-{l}", cut=(0, 1262, 1440, 1895) if l == "en" else (0, 1238, 1440, 1866))
