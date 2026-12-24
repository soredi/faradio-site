# faradio-site

Website for Faradio, at https://faradio.app: home page, what's new, FAQ and docs. Hand-written HTML, CSS and
JavaScript: no build step, no dependencies, no external requests.

- `index.html`: the home page, laid out like the app: toolbar, sidebar and one section per screen.
- `whats-new.html`: one entry per packaged version, in plain words. Add the newest at the top, in both languages.
- `faq.html` and `docs/*.html`: the FAQ and the guides.
- Every page has both languages, as pairs of `class="L" lang="en"` and `class="L" lang="es-MX"`. Change both.
  Spanish ids are the English ones with `es-` in front, and links always use the English one
  (`costs.html#dac`), so an address works in either language.
- `site.js` (every page): the language (`faradio-lang` in localStorage), answer links and the FAQ filter.
  `app.js` (home only): the selected row of the sidebar and the tariff card.
- `style.css`: the app's colours and measures, copied from its `ColorTokens.swift` and `ThemeMetrics.swift`:
  dark by default, light with the system, and a set for increased contrast. Text on amber is always navy.
  `docs.css` adds what the FAQ, the guides and What's new need.
- `mark.svg`: the logo in the header of every page. Replace this file to change it everywhere; its size is
  in `.mark i` in `style.css`. The favicons, `apple-touch-icon.png` and `og.png` are separate files.
- `icons.svg`: the app's icons. `img/`: captures of the app with sample data, `name-language-scheme.webp`;
  the ones ending in `-s` are crops for phones.
- No inline scripts or styles, so that the pages work under a strict Content-Security-Policy.

URLs are relative, except `og:image`, `og:url`, `canonical` and the links in `404.html`.

## What the FAQ and docs may say

State as fact only what exists in the app today. Label the rest:

- `<strong class="planned">Planned</strong>` / `Planeado`: it doesn't exist or customers can't use it.
- `<strong class="untested">Not confirmed on a real car</strong>` / `Sin confirmar en un auto real`.

UI labels and error messages are copied from the app's `Localizable.strings`. With each app release,
update `whats-new.html`, the version in `index.html`, `docs/index.html` and `faq.html`, and the labels that
no longer apply. Adding a guide means adding it to the sidebar of every page in `docs/`.

Captures: only from the app's demo or its tests with sample cars. Never one with a real car, place or account.

`revision/` has the review screenshots of the redesign. It isn't part of the site: leave it out of the
folder you deploy.

## Do not remove

`.well-known/` (it serves the app's public key), `_headers`, `.nojekyll` and `CNAME`.

## Preview

    python3 -m http.server 8000 --bind 127.0.0.1

Then open http://127.0.0.1:8000.

## Deploy

Cloudflare Pages, by hand:

    scripts/export.sh /tmp/faradio-site-out
    npx wrangler@3 pages deploy /tmp/faradio-site-out --project-name sgd023-webapp-site-pro --branch main

`scripts/export.sh` copies what is public and leaves out `README.md`, `scripts/` and `revision/` (review screenshots).
