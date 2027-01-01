#!/usr/bin/env python3
"""Cuts the captures of 0.75.0 to 0.77.0 and takes again those that showed Trace: scripts/make-images-077.py <app repo> <web app repo>

All of them come from the demo or from tests with sample cars. Only cut and resized, never retouched. Needs Pillow."""
import pathlib, sys
from PIL import Image

APP, WEB = (pathlib.Path(p) / "docs/capturas" for p in sys.argv[1:3])
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"


def save(src, name, cut=None, width=1400):
    im = Image.open(src).convert("RGB")
    if cut: im = im.crop(cut)
    if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", quality=86, method=6)
    print(name, *im.size)


# Settings is cut above its footnote.
save(APP / "ordenes/settings-en-dark.png", "orders-en", cut=(0, 20, 1280, 480), width=1000)
save(APP / "ordenes/log-es-light.png", "orders-es", width=1000)
save(APP / "manual/bitacora-escrito-por-ti-en.jpg", "by-hand-en", cut=(1492, 880, 2186, 1540))
save(APP / "manual/captura-a-mano-es.jpg", "by-hand-es", width=640)
# The web page's plans: prices and buttons only, so that no list of features in the picture goes out of date.
for l in ("en", "es"):
    for t in ("dark", "light"):
        save(WEB / f"cobro/01-plans-free-1440-{l}-{t}.png", f"webplans-{l}-{t}", cut=(385, 677, 1260, 816))
    save(WEB / f"cobro/12-trial-ends-today-1440-{l}-light.png", f"trial-ends-{l}", cut=(533, 66, 1112, 300))
    save(WEB / f"cobro/14-gift-plans-1440-{l}-light.png", f"gift-{l}", cut=(385, 68, 1260, 265))
save(WEB / "free-comandos/free-controls-1440-en-dark.png", "plan-lock-en", cut=(385, 68, 1255, 200))
save(WEB / "free-comandos/free-controls-1440-es-light.png", "plan-lock-es", cut=(385, 68, 1255, 230))
