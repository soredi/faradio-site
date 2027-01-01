#!/usr/bin/env python3
"""Cuts the captures of 0.62 to 0.72, with sample cars: scripts/make-images-072.py <app repo>

What was worked out in a day, the editor of quick actions, the Fun group, the lock of a plan, the owner's permission and the
download of the history. Needs Pillow."""
import pathlib, sys
from PIL import Image

APP = pathlib.Path(sys.argv[1]) / "docs/capturas"
OUT = pathlib.Path(__file__).resolve().parent.parent / "img"

for l in ("en", "es"):
    light = "light" if l == "es" else "dark"
    for path, name, cut, width in (
        (f"huecos/after-{l}-dark.png", "worked-out", (20, 20, 1940, 1148), 1400),
        (f"editor-dos-columnas/iphone-{l}-dark.png", "edit-actions", (0, 130, 1170, 1490 if l == "es" else 1440), 780),
        (f"diversion/mac-controles-{l}.png", "fun", (16, 1262, 1504, 1466) if l == "es" else (16, 1236, 1504, 1440), 1400),
        (f"candado-plan/mac-free-controls-{l}-{light}.jpg", "plan-lock", (212, 62, 1080, 200), None),
        (f"permiso-dueno/mac-owner-2-review-{l}.jpg", "owner-review", None, None),
        (f"historial-aviso/01-downloading-sheet-{l}.jpg", "history-download", None, None),
    ):
        im = Image.open(APP / path).convert("RGB")
        if cut: im = im.crop(cut)
        if width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(OUT / f"{name}-{l}.webp", quality=86, method=6)
        print(name, l, *im.size)
