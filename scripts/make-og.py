#!/usr/bin/env python3
"""Draws the picture that chats and social networks show for a link: scripts/make-og.py <app repo> <output.png>

1200 x 630, with the site's own colours and type, and two captures of the demo from the App Store page. No version, no date
and no status in it, so that it doesn't go stale:
the phone stops above the row with the car's software. Chat apps keep a picture by its address: when it changes, give it a new
name (og-6.png), change it in every page, and leave the old one in place. Needs Google Chrome."""
import base64, pathlib, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHOTS = pathlib.Path(sys.argv[1]) / "docs/appstore/ficha/capturas"
OUT = pathlib.Path(sys.argv[2]).resolve()
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def data(path, kind): return f"data:image/{kind};base64," + base64.b64encode(path.read_bytes()).decode()


page = f"""<!doctype html><meta charset="utf-8"><style>
*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:630px;overflow:hidden;position:relative;background:#0B0E14;color:#E7EBEF;font:400 27px/1.35 system-ui,sans-serif}}
.mark{{position:absolute;left:56px;top:36px;display:flex;align-items:center;gap:14px;font-size:32px;font-weight:600}} .mark .i{{width:60px}} .mark .n{{height:27.6px}}
h1{{position:absolute;left:56px;top:122px;font:700 72px/1 "DIN Alternate",sans-serif;letter-spacing:-.01em}}
p{{position:absolute;left:58px;top:292px;color:#A9AFB9}} p b{{color:#E99F20;font-weight:600}}
small{{position:absolute;right:56px;top:56px;color:#A9AFB9;font-size:20px}}
.win{{position:absolute;overflow:hidden;border:1px solid rgb(255 255 255/.16);background:#11151C;box-shadow:0 24px 60px -10px #000}}
.mac{{left:56px;top:392px;width:790px;height:300px;border-radius:14px}} .mac img{{width:1287px;position:absolute;left:-183px;top:-47px}}
.phone{{left:876px;top:172px;width:284px;height:640px;border-radius:44px;border:7px solid #2A2F3A}} .phone img{{width:100%;display:block}}
</style><div class="mark"><img class="i" src="{data(ROOT / 'icon-192.png', 'png')}"><img class="n" src="{data(ROOT / 'wordmark-dark.svg', 'svg+xml')}" alt="Faradio"></div><small>Sample data</small>
<h1>Every day of your car,<br>yours forever.</h1>
<p><b>For Mac, iPhone, iPad and Apple Watch.</b><br>Trips, charges and what the electricity cost.</p>
<div class="win mac"><img src="{data(SHOTS / 'mac/en-US/01-overview.png', 'png')}"></div>
<div class="win phone"><img src="{data(SHOTS / 'iphone-6.9/en-US/01-overview.png', 'png')}"></div>"""
with tempfile.TemporaryDirectory() as d:
    f = pathlib.Path(d) / "og.html"
    f.write_text(page)
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", f"--user-data-dir={d}/profile",
                    "--window-size=1200,630", f"--screenshot={OUT}", f.as_uri()], check=True, timeout=60, stderr=subprocess.DEVNULL)
print(OUT)
