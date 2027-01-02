#!/usr/bin/env python3
"""Cuts the captures of 0.85.0 to 0.87.0, buying with Apple and the app lock: scripts/make-images-087.py <app repo>

All of them are drawn by the app's tests with sample data. Only cut and resized, never retouched. Needs Pillow."""
import pathlib, sys
from PIL import Image

SRC = pathlib.Path(sys.argv[1]) / "docs/capturas"
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"


def load(source):
    return Image.open(SRC / source).convert("RGB")


def save(im, name, width=1400):
    if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", quality=86, method=6)
    print(name, *im.size)


def sheet(source):
    """The sheet alone, without the dim around it nor the label under it."""
    im = load(source)
    corner = im.getpixel((5, 5))
    top = im.crop((0, 0, im.width, int(im.height * .92)))  # The label is below this.
    mask = Image.new("L", top.size)
    mask.putdata([255 if max(abs(a - b) for a, b in zip(p, corner)) > 6 else 0 for p in top.getdata()])
    return top.crop(mask.getbbox())


for l, scheme in (("en", "en-light"), ("es", "es-dark")):
    save(sheet(f"compra-apple/02-confirm-trial-{scheme}.jpg"), f"apple-confirm-{l}", width=960)
    save(sheet(f"compra-apple/03-welcome-trial-{scheme}.jpg"), f"apple-welcome-{l}", width=960)
    lock = load(f"inicio-y-bloqueo/10-ajuste-seguridad-{l}.png")
    save(lock.crop((0, 0, lock.width, round(lock.height * .515))), f"lock-setting-{l}", width=960)  # Without its note, which names what isn't public.
