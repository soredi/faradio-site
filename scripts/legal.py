#!/usr/bin/env python3
"""Builds the terms and the privacy notice from their Markdown: scripts/legal.py <legal folder> <output folder>

Only to look at them: the pages say noindex while they are drafts and nothing links to them. scripts/legal.py --check <legal folder>
fails while a text has a pending note or says that it is a draft; scripts/export.sh asks that before including them. It never changes a word."""
import html, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = {"terms": ("terms.en.md", "terminos.es.md", "Terms", "Términos"),
         "privacy": ("privacy-notice.en.md", "aviso-de-privacidad.es.md", "Privacy notice", "Aviso de privacidad")}
PENDING = re.compile(r"\[\s*(?:REVISAR|COMPLETAR)\b|DRAFT\. Do not publish|BORRADOR\. No publicar", re.I)
LINKS = {name: page + ".html" for page, names in PAGES.items() for name in names[:2]}


def pending(folder): return [f"{n}: {len(PENDING.findall((folder / n).read_text()))}" for p in PAGES.values() for n in p[:2] if PENDING.search((folder / n).read_text())]


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: f'<a href="{html.escape(LINKS.get(m[2], m[2]))}">{m[1]}</a>', t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<!\*)\*([^*\s][^*]*)\*", r"<em>\1</em>", t)
    return re.sub(r"(?<![\w.@/>])([\w.]+@[\w-]+\.[\w.]*\w)", r'<a href="mailto:\1">\1</a>', t)


def render(md, pre):
    out, lines, i, n = [], md.splitlines(), 0, 0
    kind = lambda l: "h" if re.match(r"#{1,4} ", l) else "q" if l.startswith(">") else "t" if l.startswith("|") else "ul" if re.match(r"\s*[-*] ", l) else "ol" if re.match(r"\s*\d+\. ", l) else "hr" if re.match(r"-{3,}$", l) else "" if not l.strip() else "p"
    while i < len(lines):
        k, block = kind(lines[i]), [lines[i]]
        i += 1
        if k in ("", "hr"): continue
        if k == "h":
            hashes, text = block[0].split(" ", 1)
            n += 1
            out.append(f'<h{len(hashes)} id="{pre}s{n}">{inline(text)}</h{len(hashes)}>')
            continue
        while i < len(lines) and (kind(lines[i]) == k or (k in ("ul", "ol") and kind(lines[i]) == "p")):
            block.append(lines[i]); i += 1
        if k == "p": out.append(f"<p>{inline(' '.join(block))}</p>")
        elif k == "q": out.append('<div class="call warn"><div>' + "".join(f"<p>{inline(b[1:].strip())}</p>" for b in block if b[1:].strip()) + "</div></div>")
        elif k == "t":
            rows = [[c.strip() for c in b.strip().strip("|").split("|")] for b in block]
            head = "".join(f'<th scope="col">{inline(c)}</th>' for c in rows[0])
            body = "".join(f'<tr><th scope="row">{inline(r[0])}</th>' + "".join(f"<td>{inline(c)}</td>" for c in r[1:]) + "</tr>" for r in rows[2:])
            out.append(f'<div class="scroll" role="region" tabindex="0" aria-label="{html.escape(re.sub("[*`]", "", rows[0][0]))}"><table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>')
        else:
            items = []
            for b in block:
                if kind(b) == k: items.append(re.sub(r"^\s*(?:[-*]|\d+\.) ", "", b))
                else: items[-1] += " " + b.strip()
            out.append(f"<{k}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{k}>")
    return "\n".join(out)


def build(folder, out):
    donor = (ROOT / "faq.html").read_text()
    header = re.search(r'<a class="skip".*?</header>', donor, re.S)[0].replace(' aria-current="page"', "")
    footer = re.search(r'<footer class="foot">.*?</footer>', donor, re.S)[0]
    out.mkdir(parents=True, exist_ok=True)
    robots = '<meta name="robots" content="noindex">\n' if pending(folder) else ""
    for page, (en, es, title, titulo) in PAGES.items():
        (out / f"{page}.html").write_text(f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{robots}<title data-es="{titulo} · Faradio">{title} · Faradio</title>
<meta name="description" content="{title} of Faradio, by Soluciones en Redes Digitales S de RL de CV (SOREDI).">
<meta name="color-scheme" content="dark light">
<link rel="canonical" href="https://faradio.app/{page}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="docs.css">
<script src="site.js"></script>
</head>
<body class="doc">
{header}
<div class="solo">
<main id="main" tabindex="-1">
<article class="L" lang="en">
{render((folder / en).read_text(), "")}
</article>

<article class="L" lang="es-MX">
{render((folder / es).read_text(), "es-")}
</article>
</main>
{footer}
</div>
</body>
</html>
""")


if __name__ == "__main__":
    if sys.argv[1:2] == ["--check"]:
        found = pending(pathlib.Path(sys.argv[2]))
        if found: sys.exit("The legal pages are not ready. Pending notes: " + ", ".join(found))
    else: build(pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]))
