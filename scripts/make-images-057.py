#!/usr/bin/env python3
"""Cuts the captures of 0.55 to 0.57, and the two that named the company: scripts/make-images-057.py <app repo>

Dashcam, Apple Watch, the sign-in and a gift. All from the demo or from simulators with sample cars. The iPad ones are not used: their
sidebar still has the old name of the service. The sign-in and the gift are cut where the old name is not in them. Needs Pillow."""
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
    save(f"dashcam/mac-3-cameras-{l}-light.png", f"dashcam-{l}")
    save(f"dashcam/iphone-3-found-{l}.png", f"dashcam-phone-{l}")
    save(f"dashcam/mac-5-saved-{l}-light.png", f"dashcam-saved-{l}", cut=(0, 250, 920, 880))
    save(f"dashcam/mac-6-later-{l}-light.png", f"dashcam-later-{l}", cut=(0, 130, 1520, 1100))
    for a, b in (("paired-car", "car"), ("paired-actions", "controls"), ("demo-temperature", "temperature"), ("demo-ask-trunk", "asks")):
        save(f"watch-enlace/{a}-{l}.png", f"watch-{b}-{l}")
    save(f"ios-tesla-servicio/iphone-bienvenida-{l}.png", f"sign-in-{l}", cut=(0, 225, 644, 1050))
    # From "Your gift ends soon" down. The line above still said the old name.
    save(f"cambio-de-plan/mac-gift-{l}.jpg", f"gift-{l}", cut=(565, 462, 1795, 1092))
