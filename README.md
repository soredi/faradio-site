# faradio-site

Landing page for Faradio, at https://faradio.soredi.mx. Hand-written HTML, CSS and
JavaScript: no build step, no dependencies, no external requests.

- `index.html`: the page, in English. It reads fine without JavaScript.
- `app.js`: Spanish (Mexico) text, the EN/ES switch and the three interactive pieces
  (the day, the wake-up button, the tariff stairs). When you change English copy in
  `index.html`, change the same `data-t` key here.
- `style.css`: colours come from Faradio's approved tokens. Text on amber is always navy.
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og.png`: original art.

All URLs are relative, so the site can move to another domain. Some social networks only
accept an absolute `og:image` URL; set it once the final domain is decided.

## Do not remove

`.well-known/` (it serves the app's public key), `_headers`, `.nojekyll` and `CNAME`.

## Preview

    python3 -m http.server 8000 --bind 127.0.0.1

Then open http://127.0.0.1:8000.

## Deploy

Cloudflare Pages, by hand:

    npx wrangler@3 pages deploy <dir> --project-name sgd023-webapp-site-pro --branch main
