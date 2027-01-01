#!/usr/bin/env python3
"""Checks the pages without a browser: scripts/check-text.py [folder]   (default: this repo)

Fails if there is a forbidden phrase, a broken link, anchor or image, a text or id in only one language,
or anything inline that the Content-Security-Policy would block."""
import pathlib, re, sys
from html.parser import HTMLParser

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).parent.parent).resolve()
SKIP = {"scripts", "revision", ".git", "README.md", "capturas", "notas"}
FORBIDDEN = [
    r"soredi\s+games",
    r"end[\s-]+to[\s-]+end", r"extremo\s+a\s+extremo", r"\be2ee\b",
    r"zero[\s-]+knowledge", r"conocimiento\s+cero",
    r"nobody\s+can\s+(see|read)\s+your\s+data", r"no\s+one\s+can\s+(see|read)\s+your\s+data",
    r"nadie\s+puede\s+(ver|leer)\s+tus\s+datos", r"only\s+you\s+(hold|have)\s+the\s+key", r"solo\s+t[uú]\s+tienes\s+la\s+llave",
    # Not until the protocol is published and an outside audit passes.
    r"you\s+hold\s+the\s+key", r"t[uú]\s+tienes\s+la\s+llave", r"la\s+llave\s+la\s+tienes",
    r"(we|soredi|faradio[’']s\s+\w+)\s+(can[’']t|cannot|can\s+not)\s+(read|open|see)", r"no\s+podemos\s+(leer|abrir|ver)", r"by\s+you\s+or\s+by\s+soredi", r"ni\s+t[uú]\s+ni\s+soredi",
    r"soredi\s+(doesn[’']t|does\s+not)\s+have", r"soredi\s+no\s+(la|lo|tiene)\b", r"for\s+your\s+key", r"para\s+tu\s+llave",
    r"per\s+person\s+and\s+per\s+car", r"por\s+persona\s+y\s+por\s+auto",
    r"\bdeductible\b", r"\bdeducibles?\b",
    r"\bdonat\w*", r"\bdonaci[oó]n\w*", r"\bcharit\w*",
]
# The two approved sentences of support-faradio.html, which deny what the words above would suggest.
ALLOWED = ["is not tax-deductible, and does not buy or unlock anything", "no es un donativo deducible de impuestos y no compra ni desbloquea nada"]
# Customers have a Faradio account and Faradio's servers. SOREDI is named only as the company: who makes it, who charges, the footer.
OLD_NAME = [
    r"soredi[’']s\s+(\w+\s+)?(services?|servers?|accounts?|staff|support)\b", r"\bsoredi\s+(services?|servers?|accounts?)\b", r"\b(service|account|gift)s?\s+(from|at|by|with)\s+soredi\b",
    r"\b(servicios?|servidor(es)?|cuentas?|regalos?|personal|soporte)\s+(\w+\s+)?(de|en|con)\s+soredi\b",
]
# The legal texts name the company on purpose.
LEGAL = {"terms.html", "privacy.html"}
VOID = {"meta", "link", "img", "source", "br", "hr", "input", "use", "path", "circle", "rect"}
problems = []


class Page(HTMLParser):
    def __init__(self, name):
        super().__init__()
        self.name, self.ids, self.links, self.stack = name, [], [], []
        self.count = {"en": 0, "es-MX": 0}
        self.planned = {"en": 0, "es-MX": 0}

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        for k in a:
            if k == "style" or k.startswith("on"): problems.append(f"{self.name}: inline {k} in <{tag}>")
        if tag == "style" or (tag == "script" and "src" not in a): problems.append(f"{self.name}: inline <{tag}>")
        if tag == "img" and "alt" not in a: problems.append(f"{self.name}: image without alt: {a.get('src')}")
        for k in ("href", "src", "srcset"):
            if k in a and a.get("rel") != "canonical": self.links.append(a[k].split()[0] if k == "srcset" else a[k])
        lang = a.get("lang") if "L" in (a.get("class") or "").split() else None
        if lang: self.count[lang] = self.count.get(lang, 0) + 1
        inside = lang or next((l for _, l in reversed(self.stack) if l), None)
        if (a.get("class") or "") in ("planned", "untested", "testing") and inside: self.planned[inside] += 1
        if tag not in VOID: self.stack.append((tag, lang))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID: self.stack.pop()

    def handle_endtag(self, tag):
        while self.stack and self.stack.pop()[0] != tag: pass


files = [f for f in ROOT.rglob("*") if f.is_file() and not SKIP & set(f.relative_to(ROOT).parts)]
for f in files:
    if f.suffix in {".html", ".css", ".js", ".svg", ".txt", ".xml", ".json", ".webmanifest"}:
        text = re.sub(r"\s+", " ", re.sub(r"</?(b|strong|em|i|span|a)\b[^>]*>", "", f.read_text()))
        if f.name == "support-faradio.html":
            for a in ALLOWED: text = text.replace(a, "")
        for p in FORBIDDEN + ([] if str(f.relative_to(ROOT)) in LEGAL else OLD_NAME):
            for m in re.finditer(p, text, re.I):
                problems.append(f"{f.relative_to(ROOT)}: forbidden: …{text[max(0, m.start() - 30):m.end() + 20]}…")

pages = {}
for f in files:
    if f.suffix == ".html":
        pages[f] = p = Page(str(f.relative_to(ROOT)))
        p.feed(f.read_text())

links = 0
for f, p in pages.items():
    for i in {i for i in p.ids if p.ids.count(i) > 1}: problems.append(f"{p.name}: id twice: {i}")
    if p.count["en"] != p.count["es-MX"]: problems.append(f"{p.name}: {p.count['en']} texts in English, {p.count['es-MX']} in Spanish")
    if p.planned["en"] != p.planned["es-MX"]: problems.append(f"{p.name}: Planned/In testing/Not confirmed labels differ: {p.planned}")
    es = {i[3:] for i in p.ids if i.startswith("es-")}
    if es:
        for i in es - set(p.ids): problems.append(f"{p.name}: es-{i} has no English pair")
    articles = re.findall(r'<article class="L" lang="(en|es-MX)">(.*?)</article>\s*(?=<article class="L"|</main>)', f.read_text(), re.S)
    shape = {l: re.findall(r"<(h[1-6]|p|li|tr|td|th|summary|section|figure)\b", t) for l, t in articles}
    ids = {l: [i.removeprefix("es-") for i in re.findall(r'\bid="([^"]+)"', t)] for l, t in articles}
    if len(shape) == 2:
        if shape["en"] != shape["es-MX"]: problems.append(f"{p.name}: the two languages have different blocks ({len(shape['en'])} and {len(shape['es-MX'])})")
        if ids["en"] != ids["es-MX"]: problems.append(f"{p.name}: the two languages have different ids: {set(ids['en']) ^ set(ids['es-MX'])}")
    for link in p.links:
        if re.match(r"(mailto|https?):", link) and not link.startswith("https://faradio.app/"): continue
        links += 1
        path, _, anchor = link.removeprefix("https://faradio.app").partition("#")
        target = (ROOT / path.lstrip("/") if path.startswith("/") else f.parent / path).resolve() if path else f
        if target.is_dir(): target /= "index.html"
        if not target.exists() and target.with_suffix(".html").exists(): target = target.with_suffix(".html")
        if not target.exists(): problems.append(f"{p.name}: broken link: {link}"); continue
        if anchor and target.suffix == ".html" and anchor not in pages[target].ids: problems.append(f"{p.name}: no such anchor: {link}")
        if anchor and target.suffix == ".svg" and f'id="{anchor}"' not in target.read_text(): problems.append(f"{p.name}: no such icon: {link}")

print("\n".join(problems))
print(f"{len(pages)} pages, {links} links, {len(problems)} problems")
sys.exit(bool(problems))
