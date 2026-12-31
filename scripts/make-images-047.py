#!/usr/bin/env python3
"""Cuts the captures of 0.44 to 0.47.1 and of the web page's plans: scripts/make-images-047.py <app repo> <web app repo>

All of them come from the demo or from tests with sample cars. The flat area around a sheet is trimmed by itself.
Never a street map: windows that show one are cut around it. Needs Pillow."""
import pathlib, sys
from PIL import Image, ImageChops

APP, WEB = (pathlib.Path(p) / "docs/capturas" for p in sys.argv[1:3])
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"


def sheet(im):
    """The window that floats over a flat background."""
    box = ImageChops.difference(im, Image.new("RGB", im.size, im.getpixel((4, 4)))).convert("L").point(lambda v: 255 if v > 5 else 0).getbbox()
    return im.crop(box)


def save(src, name, cut=None, width=1400, trim=False):
    im = Image.open(src).convert("RGB")
    if trim: im = sheet(im)
    if cut: im = im.crop(cut)
    if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", quality=86, method=6)
    print(name, *im.size)


for l in ("en", "es"):
    k = "en-dark" if l == "en" else "es-light"
    save(APP / f"planes-a-la-vista/mac-trial-ends-{l}.jpg", f"trial-ends-{l}", trim=True)
    save(APP / f"cambio-de-plan/mac-upgrade-review-{l}.jpg", f"change-{l}", trim=True)
    save(APP / f"cambio-de-plan/mac-lower-review-{l}.jpg", f"change-lower-{l}", trim=True)
    save(APP / f"cambio-de-plan/mac-gift-{l}.jpg", f"gift-{l}", trim=True)
    save(APP / f"passkey-sin-web/mac-needs-passkey-{l}.jpg", f"needs-passkey-{l}", trim=True)
    save(APP / f"passkey-sin-web/mac-turn-on-web-{l}.jpg", f"turn-on-web-{l}")
    save(APP / f"cinco-planned/mac-delete-confirm-{k}.jpg", f"delete-{l}", trim=True)
    save(APP / f"cinco-planned/mac-usage-{k}.jpg", f"usage-{l}", cut=(0, 850 if l == "en" else 830, 1280, 1700))
    save(APP / f"cinco-planned/mac-last-drive-standard-{k}.jpg", f"last-drive-{l}", cut=(208, 352, 1176, 536))
    save(APP / f"cargador-vivo/live-meter-{l}-light.jpg", f"charger-{l}")
    save(APP / f"ola5/overview-mes/tall-wide-{k}.jpg", f"month-{l}", cut=(1176, 595, 1800, 1325))
    save(APP / f"ola5/comandos-delicados/02-sheet-{k}-100.jpg", f"delicate-{l}", trim=True)
    save(APP / f"ola5/borrar-cuenta/03-confirm-{k}-100.jpg", f"delete-account-{l}", trim=True)
    for t in ("dark", "light"):
        save(WEB / f"cobro/01-plans-free-1440-{l}-{t}.png", f"webplans-{l}-{t}", cut=(384, 168, 968, 546))

# The sheet that approves a browser, from 0.34.0, ends in what a browser could never do then. Since 0.35.0 that depends on
# a setting, so the picture stops above it. Running this twice changes nothing.
for name, bottom in (("approve-en-dark", 850), ("approve-es-light", 836), ("approve-es-dark", 1080)):
    path = pathlib.Path(__file__).resolve().parent.parent / "img" / f"{name}.webp"
    image = Image.open(path)
    if image.height > bottom:
        image.crop((0, 0, image.width, bottom)).save(path, quality=86, method=6)
# On a phone, the card of the last drive alone: its figures are what has to be read.
for language in ("en", "es"):
    image = Image.open(path.parent / f"last-drive-{language}.webp")
    image.crop((604, 128, 960, 178)).resize((712, 100), Image.LANCZOS).save(path.parent / f"last-drive-{language}-xs.webp", quality=88, method=6)
