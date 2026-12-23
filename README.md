# faradio-site

Website for Faradio, at https://faradio.app: home page, FAQ and docs. Hand-written HTML, CSS and
JavaScript: no build step, no dependencies, no external requests.

- `index.html`: the page, in English. It reads fine without JavaScript.
- `app.js`: Spanish (Mexico) text, the EN/ES switch and the three interactive pieces
  (the day, the wake-up button, the tariff stairs). When you change English copy in
  `index.html`, change the same `data-t` key here.
- `style.css`: colours come from Faradio's approved tokens. Text on amber is always navy.
- `faq.html` and `docs/*.html`: both languages are in each page, as paired `<article lang="en">` and
  `<article lang="es-MX">` blocks. Change both. Spanish ids are the English ones with `es-` in front,
  and links always use the English one (`costs.html#dac`), so an address works in either language.
- `docs.css` and `docs.js`: only for the FAQ and the docs. The home page doesn't load them. Both
  scripts share the language choice (`faradio-lang` in localStorage).
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og.png`: original art.

URLs are relative, except `og:image`, `og:url`, `canonical` and the links in `404.html`.

## What the FAQ and docs may say

State as fact only what exists in the app today. Label the rest:

- `<strong class="planned">Planned</strong>` / `Planeado`: it doesn't exist or customers can't use it.
- `<strong class="untested">Not confirmed on a real car</strong>` / `Sin confirmar en un auto real`.

UI labels and error messages are copied from the app's `Localizable.strings`. With each app release,
update `docs/release-notes.html`, the version in `docs/index.html` and `faq.html`, and the labels that
no longer apply. Adding a guide means adding it to the sidebar of every page in `docs/`.

## Do not remove

`.well-known/` (it serves the app's public key), `_headers`, `.nojekyll` and `CNAME`.

## Preview

    python3 -m http.server 8000 --bind 127.0.0.1

Then open http://127.0.0.1:8000.

## Deploy

Cloudflare Pages, by hand:

    npx wrangler@3 pages deploy <dir> --project-name sgd023-webapp-site-pro --branch main
