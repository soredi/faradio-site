#!/usr/bin/env python3
"""The widgets, the watch and the appearance sheet with the real pictures of the cars: scripts/make-images-widgets.py <folder of captures>

The captures are drawn by the app's tests from the pictures of the web app (docs/guias/widgets.md of the app says how) and are not kept in its repository.
Only cut and resized, never retouched. Needs Pillow."""
import pathlib, sys
from PIL import Image

SRC, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).resolve().parent.parent / "img"


def save(im, name, width):
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", quality=88, method=6)
    print(name, *im.size)


for l in ("en", "es"):
    colors = Image.open(SRC / f"widget-colors-{l}.png")
    save(colors, f"widget-colors-{l}", 1400)
    save(colors.crop((colors.width // 2, 0, colors.width, colors.height)), f"widget-colors-{l}-xs", 760)
    save(Image.open(SRC / f"widget-buttons-{l}.png"), f"widget-buttons-{l}", 800)
    save(Image.open(SRC / f"widget-models-{l}.png"), f"widget-models-{l}", 1400)
    for name, width in ((f"watch-car-{l}", 422), (f"appearance-{l}", None)):
        if (SRC / f"{name}.png").exists():
            im = Image.open(SRC / f"{name}.png")
            im = im.crop(im.convert("RGBA").getchannel("A").getbbox()).convert("RGB")
            save(im, name, width or min(im.width, 1100))
