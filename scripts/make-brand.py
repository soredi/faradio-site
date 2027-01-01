#!/usr/bin/env python3
"""Writes the logo files from the approved masters of the app: scripts/make-brand.py <app repo>

Nothing is drawn here. It copies the masters of `docs/marca/`, renders the PNG sizes from them with Chrome, takes the background
rectangle and margin off the drawn name, and makes the one-colour pinned-tab icon from the paths of the one-colour master.
The maskable master is in `docs/producto/logo-propuestas/ronda-5/`. Needs Google Chrome and ImageMagick."""
import pathlib, re, shutil, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
APP = pathlib.Path(sys.argv[1]).resolve()
MARCA = APP / "docs/marca"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT = ROOT

SMALL = MARCA / "faradio-icono-pequeno.svg"                       # up to 40 px, with the point
ROUNDED = MARCA / "faradio-icono-1024.svg"                        # the full cut, with its corners
SQUARE = MARCA / "app/ios.svg"                                    # full bleed: the system rounds it
MASKABLE = APP / "docs/producto/logo-propuestas/ronda-5/faradio-icono-maskable.svg"


def png(master, px, out, opaque=False):
    with tempfile.TemporaryDirectory() as d:
        page = pathlib.Path(d) / "p.html"
        page.write_text(f'<body style="margin:0;background:transparent"><img src="{master.as_uri()}" style="display:block;width:{px}px;height:{px}px">')
        shot = pathlib.Path(d) / "s.png"
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--force-color-profile=srgb",
                        "--default-background-color=00000000", "--allow-file-access-from-files", f"--user-data-dir={d}/profile",
                        "--window-size=1100,1100", f"--screenshot={shot}", page.as_uri()], check=True, timeout=90, stderr=subprocess.DEVNULL, stdout=subprocess.DEVNULL)
        subprocess.run(["magick", str(shot), "-crop", f"{px}x{px}+0+0", "+repage", *(["-alpha", "off"] if opaque else []), "-strip", str(out)], check=True)


OUT.mkdir(parents=True, exist_ok=True)
shutil.copy(SMALL, OUT / "mark.svg")
shutil.copy(SMALL, OUT / "favicon.svg")
png(SMALL, 32, OUT / "favicon-32.png")
png(SQUARE, 180, OUT / "apple-touch-icon.png", opaque=True)
png(ROUNDED, 192, OUT / "icon-192.png")
png(ROUNDED, 512, OUT / "icon-512.png")
png(MASKABLE, 192, OUT / "icon-maskable-192.png", opaque=True)
png(MASKABLE, 512, OUT / "icon-maskable-512.png", opaque=True)
with tempfile.TemporaryDirectory() as d:
    sizes = []
    for px in (16, 32, 48):
        sizes.append(f"{d}/{px}.png")
        png(SMALL, px, pathlib.Path(sizes[-1]))
    subprocess.run(["magick", *sizes, str(OUT / "favicon.ico")], check=True)

# The drawn name ("Redonda"), without the sheet it is presented on: 40 units of margin around 788.684 x 200.
for source, name in (("claro", "wordmark-light.svg"), ("oscuro", "wordmark-dark.svg")):
    svg = (MARCA / f"nombre/nombre-opcion-1-{source}.svg").read_text()
    svg = re.sub(r'<rect width="100%" height="100%" fill="#[0-9A-Fa-f]{6}"/>', "", svg)
    svg = svg.replace('viewBox="0 0 868.684 280" width="868.684" height="280"', 'viewBox="40 40 788.684 200" width="788.684" height="200"')
    svg = svg.replace("Faradio — nombre, opción 1", "Faradio")
    assert "<rect" not in svg and "788.684" in svg
    (OUT / name).write_text(svg)

# Pinned tab (Safari): the figure of the one-colour master in black, without its two grounds. The dark centre of the point becomes a hole.
one = (MARCA / "faradio-icono-un-color.svg").read_text()
shapes = re.findall(r'<path fill="#F2F2F2" fill-rule="evenodd" d="([^"]+)"/>', one)
line = re.search(r'<path fill="none" stroke="#F2F2F2" stroke-width="32"[^>]*d="([^"]+)"/>', one)[1]
assert len(shapes) == 3 and line.endswith("L 934.0 636.0")
line = line.replace("L 934.0 636.0", "L 894.0 636.0")                    # stops short of the hole
ring = "M 892 636 a 42 42 0 1 0 84 0 a 42 42 0 1 0 -84 0 Z M 910.48 636 a 23.52 23.52 0 1 0 47.04 0 a 23.52 23.52 0 1 0 -47.04 0 Z"
(OUT / "mask-icon.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 110 960 960">'
    + "".join(f'<path fill-rule="evenodd" d="{d}"/>' for d in shapes)
    + f'<path fill="none" stroke="#000" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" d="{line}"/><path fill-rule="evenodd" d="{ring}"/></svg>\n')
print(f"logo written to {OUT}")
