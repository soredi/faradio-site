#!/usr/bin/env python3
"""Rewrites what every guide shares, and the search index: scripts/frame.py

The text of each guide and of the FAQ is written by hand, inside its two <article>. This script never changes it.
It writes around it: header, list of guides, contents, version note, previous and next, contact and footer. Run it after
adding a guide (put it in GROUPS), renaming a heading, or changing VERSION. Running it twice changes nothing."""
import html, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
VERSION, CHECKED = "0.92.0", ("2 January 2027", "2 de enero de 2027")

# Task, icon, and its guides: file, short name, what it answers, and the questions of the FAQ that go with it.
GROUPS = [
    ("start", "play", "Start", "Empieza", [
        ("getting-started", "Set up and sign in", "Configura e inicia sesión", "What you need, the sign-in at Tesla and the first days.", "Lo que necesitas, el inicio de sesión en Tesla y los primeros días.", ["needs", "import"]),
        ("connect-your-car", "The virtual key", "La llave virtual", "Approve it, read its status and take it back.", "Apruébala, lee su estado y retírala.", ["virtual-key", "who-approves", "remove-key", "signed-out"]),
    ]),
    ("day", "overview", "Every day", "Todos los días", [
        ("overview", "Overview, last drive, month", "Resumen, último viaje y mes", "Read the road, the last drive card and the month.", "Lee el camino, la tarjeta del último viaje y el mes.", ["shows", "last-trip", "where-car"]),
        ("screens", "Every screen", "Todas las pantallas", "What each section shows, and how often it updates.", "Qué muestra cada sección y cada cuánto se actualiza.", ["your-range", "live-data", "approx", "data-age", "invented-trips", "all-cars"]),
        ("controls", "Controls and remote start", "Controles y arranque remoto", "What each one does, its plan, and why one is greyed out.", "Qué hace cada uno, su plan y por qué uno se ve apagado.", ["ask-before", "car-schedules", "plan-lock", "control-greyed", "remote-start", "fun-sounds", "which-controls", "garage"]),
        ("orders", "Orders from this device", "Órdenes desde este dispositivo", "Read-only mode, Touch ID and the command log.", "Solo lectura, Touch ID y la bitácora de comandos.", ["ask-before", "app-lock", "stop-orders", "log-location"]),
        ("garage", "Open your garage", "Abre tu cochera", "With a HomeLink car: what you need and why it asks where you are.", "Con un auto con HomeLink: qué necesitas y por qué pide dónde estás.", ["garage", "garage-location"]),
        ("widgets", "Widgets and the Lock Screen", "Widgets y pantalla de bloqueo", "Your car on the Home and Lock Screen, and the charge live.", "Tu auto en las pantallas de inicio y bloqueo, y la carga en vivo.", ["widgets", "widget-show", "widget-color", "widget-button", "widget-last-seen", "widget-picture", "mac-widgets", "activity-stops"]),
        ("ios-controls", "Control Center and Action button", "Centro de control y botón de acción", "Faradio’s controls, with iOS 18 or later.", "Los controles de Faradio, con iOS 18 o posterior.", ["ios-controls", "widget-button"]),
        ("siri", "Siri and Shortcuts", "Siri y Atajos", "What you can say, and what always asks first.", "Lo que puedes decir, y lo que siempre pregunta antes.", ["siri", "automatic"]),
        ("alerts-maintenance", "Alerts and maintenance", "Avisos y mantenimiento", "What it warns you about, quiet hours, service and tires.", "De qué te avisa, horas de silencio, servicio y llantas.", ["notifications", "parked-more", "notify-closed", "automatic"]),
        ("usage", "Usage counter", "Contador de uso", "How often it woke your car, and why.", "Cuántas veces despertó a tu auto, y por qué.", ["usage", "sleeping-cars"]),
        ("dashcam", "Dashcam: the car’s videos", "Dashcam: los videos del auto", "After an accident: see every camera and save the originals.", "Después de un accidente: ve las cámaras y guarda los originales.", ["accident-videos", "videos-upload", "encrypted-videos"]),
        ("apple-watch", "Apple Watch", "Apple Watch", "What it shows, its controls and what it doesn’t do yet.", "Lo que muestra, sus controles y lo que todavía no hace.", ["complication", "watch-face", "watch-shows", "watch-drawing", "watch-iphone", "watch-unlock"]),
    ]),
    ("charging", "charging", "Charging and costs", "Carga y costos", [
        ("charging-history", "Charging history", "Historial de carga", "What each label says about how much was seen.", "Qué dice cada etiqueta sobre lo que se alcanzó a ver.", ["gaps", "manual-cost"]),
        ("by-hand", "By hand, drivers and tires", "A mano, conductores y llantas", "Add what Faradio didn’t see, say who drove, compare consumption.", "Agrega lo que Faradio no vio, di quién manejó y compara el consumo.", ["add-by-hand", "who-drove", "tire-use"]),
        ("costs", "Costs, CFE and DAC", "Costos, CFE y DAC", "Where prices come from, and how DAC works.", "De dónde salen los precios y cómo funciona la DAC.", ["cost", "cfe-dac"]),
        ("home-charger", "Home charger", "Cargador de casa", "Your Wall Connector: status, charges and cost.", "Tu Wall Connector: estado, cargas y costo.", ["home-charger"]),
    ]),
    ("plans", "costs", "Plans and account", "Planes y cuenta", [
        ("plans", "Plans, trial and gifts", "Planes, prueba y regalos", "Compare them, start the trial, and what you keep if you cancel.", "Compáralos, empieza la prueba y qué conservas si cancelas.", ["which-plan", "trial", "gift"]),
        ("buy", "Buy a plan", "Compra un plan", "With Apple, in the Mac app or in the browser, step by step.", "Con Apple, en la app para Mac o en el navegador, paso a paso.", ["buy", "pay-with", "renew"]),
        ("change-plan", "Change plan", "Cambia de plan", "When it starts, what you pay, and the passkey.", "Cuándo empieza, cuánto pagas y la llave de acceso.", ["change", "change-passkey", "no-passkey"]),
        ("account", "Account code and nickname", "Código de cuenta y apodo", "What they are for, and the rules of the nickname.", "Para qué sirven, y las reglas del apodo.", ["account-code", "nickname"]),
    ]),
    ("web", "web", "In a browser", "En el navegador", [
        ("web", "Your car in a browser", "Tu auto en un navegador", "Sign in, approve commands, allow delicate ones.", "Entra, aprueba comandos y permite los delicados.", ["web", "web-free", "web-delicate"]),
        ("service", "Your Faradio account", "Tu cuenta de Faradio", "What goes through it, what it is for and how to turn it off.", "Qué pasa por ella, para qué sirve y cómo apagarla.", ["soredi-sees", "mac-asleep"]),
        ("recording", "Recording with your Mac off", "Grabar con la Mac apagada", "Turn it on, the recovery key, and your other devices.", "Enciéndela, la llave de recuperación y tus otros dispositivos.", ["mac-asleep", "owner-permission", "recovery-key", "another-mac", "key-missing"]),
    ]),
    ("data", "lock", "Your data", "Tus datos", [
        ("privacy-security", "Privacy and security", "Privacidad y seguridad", "Where your data lives, and what Faradio’s staff can see.", "Dónde viven tus datos y qué puede ver el personal de Faradio.", ["soredi-sees", "storage", "commands"]),
        ("export-backup", "Export and back up", "Exporta y respalda", "Take your history with you, or bring it from another app.", "Llévate tu historial, o tráelo de otra app.", ["export", "backup", "import"]),
        ("delete-data", "Delete your data", "Borra tus datos", "The history, the account, or everything.", "El historial, la cuenta o todo.", ["delete-history", "delete-account", "delete"]),
    ]),
    ("help", "warn", "Help and suggestions", "Ayuda y sugerencias", [
        ("troubleshooting", "Troubleshooting", "Solución de problemas", "The app’s messages, and what to do about each.", "Los mensajes de la app, y qué hacer con cada uno.", ["problem", "report"]),
        ("suggestions", "Suggestions", "Sugerencias", "Tell us what to improve, and read our answer.", "Dinos qué mejorar, y lee nuestra respuesta.", ["suggestions", "report"]),
    ]),
    ("next", "clock", "Versions", "Versiones", [
        ("roadmap", "Roadmap", "Lo que viene", "What we plan to build, without dates.", "Lo que planeamos construir, sin fechas.", ["dates"]),
        ("release-notes", "First versions", "Primeras versiones", "The first four; the rest are in What’s new.", "Las primeras cuatro; las demás están en Novedades.", []),
    ]),
]
FLAT = [(g, x) for g in GROUPS for x in g[4]]
LANGS = ("en", "es-MX")


def two(en, es): return f'<span class="L" lang="en">{en}</span><span class="L" lang="es-MX">{es}</span>'
def icon(n, up="../"): return f'<svg class="ic" aria-hidden="true"><use href="{up}icons.svg#{n}"/></svg>'
def plain(t): return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", t))).strip()


def bodies(text):
    found = dict(re.findall(r'<article class="L" lang="(en|es-MX)">\n?(.*?)</article>(?=\s*(?:<article|</main>))', text, re.S))
    assert len(found) == 2
    # What an earlier run added.
    for l in found:
        found[l] = re.sub(r'<!--frame-->.*?<!--/frame-->\n?', "", found[l], flags=re.S).strip() + "\n"
    return found


def frame(s): return f"<!--frame-->{s}<!--/frame-->\n"


def contact(l, up, faq=()):
    en = l == "en"
    more = ""
    if faq:
        src = (ROOT / "faq.html").read_text()
        rows = "".join(f'<li><a href="{up}faq.html#{q}">{re.search(rf"""<details id="{'' if en else 'es-'}{q}">.*?<h3>(.*?)</h3>""", src, re.S)[1]}</a></li>' for q in faq)
        more = f'<div><h2>{"Quick answers" if en else "Respuestas rápidas"}</h2><ul>{rows}</ul></div>'
    ask = ('<h2>Still have a question?</h2><p>Write to <a href="mailto:support@faradio.app">support@faradio.app</a>. If you have an account, add its code.</p>'
           '<p>About security: <a href="mailto:security@faradio.app">security@faradio.app</a>. About privacy: <a href="mailto:legal@faradio.app">legal@faradio.app</a>.</p>') if en else (
           '<h2>¿Todavía tienes una pregunta?</h2><p>Escribe a <a href="mailto:support@faradio.app">support@faradio.app</a>. Si tienes una cuenta, agrega su código.</p>'
           '<p>Sobre seguridad: <a href="mailto:security@faradio.app">security@faradio.app</a>. Sobre privacidad: <a href="mailto:legal@faradio.app">legal@faradio.app</a>.</p>')
    return f'<aside class="ask" aria-label="{"Help" if en else "Ayuda"}">{more}<div>{ask}</div></aside>'


def heads(body): return [(i, t) for i, t in re.findall(r'<h2 id="([^"]+)"[^>]*>(.*?)</h2>', body, re.S)]


def finder(l):
    en, pre = l == "en", "" if l == "en" else "es-"
    label = "Search the guides and the questions" if en else "Busca en las guías y las preguntas"
    return f'<div class="find js-only"><label for="{pre}q">{label}</label><div class="field">{icon("search")}<input type="search" id="{pre}q" autocomplete="off" spellcheck="false"><kbd aria-hidden="true">/</kbd></div><p role="status"></p><div class="hits" hidden></div></div>'


def sidebar(slug):
    out = ['<div class="aside docs">', f'<div class="find js-only small"><label class="vh" for="s">{two("Search the guides and the questions", "Busca en las guías y las preguntas")}</label><div class="field">{icon("search")}<input type="search" id="s" autocomplete="off" spellcheck="false"><kbd aria-hidden="true">/</kbd></div><p role="status"></p><div class="hits" hidden></div></div>' if slug != "index" else "",
           '<details class="guides" open>', f'<summary>{two("All the guides", "Todas las guías")}</summary>', '<nav aria-label="Guides" data-es-label="Guías">',
           f'<a class="home" href="index.html"{" aria-current=\"page\"" if slug == "index" else ""}>{two("Docs", "Guías")}</a>']
    for _, _, en, es, pages in GROUPS:
        out.append(f'<p>{two(en, es)}</p>\n<ul>')
        out += [f'<li><a href="{s}.html"{" aria-current=\"page\"" if s == slug else ""}>{two(a, b)}</a></li>' for s, a, b, *_ in pages]
        out.append("</ul>")
    return "\n".join(x for x in out + ["</nav>", "</details>", "</div>"] if x)


def landing(l):
    en, k = l == "en", 0 if l == "en" else 1
    out = '<div class="tasks">'
    for gid, ic, *names, pages in GROUPS:
        rows = "".join(f'<li><a href="{p[0]}.html">{p[1 + k]}</a><p>{p[3 + k]}</p></li>' for p in pages)
        out += f'\n<section><h2 id="{"" if en else "es-"}{gid}">{icon(ic)}{names[k]}</h2><ul>{rows}</ul></section>'
    return out + "\n</div>"


donor = (ROOT / "docs/web.html").read_text()
header = re.search(r'<a class="skip".*?</header>', donor, re.S)[0]
footer = re.search(r'<footer class="foot">.*?</footer>', donor, re.S)[0]
index = {"en": [], "es": []}

for n, slug in [(-1, "index")] + [(i, x[0]) for i, (_, x) in enumerate(FLAT)]:
    path = ROOT / "docs" / f"{slug}.html"
    text = path.read_text()
    head = text[:text.index("<body")]
    arts, body = [], bodies(text)
    for l in LANGS:
        k, en, b = LANGS.index(l), l == "en", body[l]
        if slug == "index":
            i = b.index("</p>", b.index('class="lede"')) + 5
            b = b[:i] + "\n" + frame(finder(l)) + b[i:].lstrip("\n").replace("</div><!--/band-->\n", "</div><!--/band-->\n" + frame(landing(l))) + frame(contact(l, "../"))
        else:
            i = b.index("</p>", b.index('class="lede"')) + 5
            toc = "".join(f'<li{" class=\"dashed\"" if "planned" in t else ""}><a href="#{h.removeprefix("es-")}">{re.sub(r"<strong.*?</strong>", "", t).strip()}</a></li>' for h, t in heads(b))
            note = f'<p class="applies">{"Applies to version" if en else "Vale para la versión"} {VERSION}. {"Checked on" if en else "Revisado el"} {CHECKED[k]}.</p>' if slug != "release-notes" else ""
            nav = f'<nav class="toc" aria-label="{"On this page" if en else "En esta página"}"><details open><summary>{"On this page" if en else "En esta página"}</summary><div class="road"><i class="now" aria-hidden="true"></i><ul>{toc}</ul></div></details></nav>'
            prev, nxt = FLAT[n - 1][1] if n else None, FLAT[n + 1][1] if n + 1 < len(FLAT) else None
            pn = '<nav class="pn" aria-label="%s">' % ("Previous and next guide" if en else "Guía anterior y siguiente")
            pn += f'<a href="{prev[0]}.html"><small>{"Previous" if en else "Anterior"}</small>{prev[1 + k]}</a>' if prev else "<span></span>"
            pn += f'<a href="{nxt[0]}.html"><small>{"Next" if en else "Siguiente"}</small>{nxt[1 + k]}</a>' if nxt else ""
            pn += "</nav>"
            b = b[:i] + frame(note + nav) + b[i:] + frame(contact(l, "../", FLAT[n][1][5])) + frame(pn)
            # One entry per section, with the introduction under the page's own name.
            title = plain(re.search(r"<h1>(.*?)</h1>", b, re.S)[1])
            parts = re.split(r'(?=<h2 id=)', body[l])
            for part in parts:
                h = heads(part)
                index["en" if en else "es"].append([f"docs/{slug}.html" + (f"#{h[0][0].removeprefix('es-')}" if h else ""), title, plain(h[0][1]) if h else "", plain(re.sub(r"<h[12].*?</h[12]>", "", part, count=1, flags=re.S))[:900]])
        arts.append(f'<article class="L" lang="{l}">\n{b}</article>')
    out = head + '<body class="doc guide">\n' + header + '\n<div class="shell">\n' + sidebar(slug) + '\n<main id="main" tabindex="-1">\n' + "\n\n".join(arts) + "\n</main>\n</div>\n" + footer + "\n</body>\n</html>\n"
    path.write_text(out)

# The FAQ: only its ending and its entries in the index.
path = ROOT / "faq.html"
text = path.read_text()
body = bodies(text)
i, j = text.index('<article class="L" lang="en">'), text.rindex("</article>") + 10
path.write_text(text[:i] + "\n\n".join(f'<article class="L" lang="{l}">\n{body[l]}{frame(contact(l, ""))}</article>' for l in LANGS) + text[j:])
for l in LANGS:
    for q, h, a in re.findall(r'<details id="([^"]+)">\s*<summary><h3>(.*?)</h3>.*?</summary>(.*?)</details>', body[l], re.S):
        index["en" if l == "en" else "es"].append([f"faq.html#{q.removeprefix('es-')}", "FAQ" if l == "en" else "Preguntas", plain(h), plain(re.sub(r'<p class="perma">.*?</p>', "", a, flags=re.S))[:900]])

(ROOT / "search-index.js").write_text("/* Written by scripts/frame.py. Loaded only when somebody searches: address, page, heading and text of each section. */\nwindow.faradioIndex = "
                                      + json.dumps(index, ensure_ascii=False, separators=(",", ":")).replace("],[", "],\n[") + ";\n")
print(f"{len(FLAT) + 1} guides, {len(index['en'])} entries in the index")
