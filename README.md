# faradio-site

Website for Faradio, at https://faradio.app: home page, what's new, FAQ and docs. Hand-written HTML, CSS and
JavaScript: no build step, no dependencies, no external requests.

- `index.html`: the home page, laid out like the app: toolbar, sidebar and one section per screen.
- `whats-new.html`: one entry per packaged version, in plain words. Add the newest at the top, in both languages.
- `faq.html` and `docs/*.html`: the FAQ and the guides. Write only inside their two `<article>`. What they share (the list of guides,
  "On this page", the version note, previous and next, the contact at the end) and `search-index.js` are written by
  `python3 scripts/frame.py`: run it after changing a guide or a question. It never changes your text, and running it twice changes nothing.
  To add a guide, copy one, write it, and add it to `GROUPS` in that script and to `TIPS` in `site.js`.
- `support-faradio.html`: voluntary contributions. The PayPal address goes in `SUPPORT_PAYPAL_URL`, at the top of `site.js`.
  While it is empty the button is disabled and the footer link of every page stays hidden. A plain link: no PayPal script.
- `billing/paid.html`, `billing/cancelled.html` and `billing/portal-return.html`: where Stripe sends people back, at `/billing/paid`,
  `/billing/cancelled` and `/billing/portal-return` (Cloudflare Pages drops the `.html`). `noindex`, linked from nowhere. They ignore
  whatever comes in the address: never show a plan or an amount taken from it. Changing a name means changing it in the backend too.
- Every page has both languages, as pairs of `class="L" lang="en"` and `class="L" lang="es-MX"`. Change both.
  Spanish ids are the English ones with `es-` in front, and links always use the English one
  (`costs.html#dac`), so an address works in either language.
- `site.js` (every page): the language (`faradio-lang` in localStorage), answer links, the search of the FAQ and the guides, the dot that follows the scroll, and the
  tooltip of every control (`title` and `data-es-title` in the HTML, or the `TIPS` list for links between pages).
  `app.js` (home only): the selected row of the sidebar and the tariff card.
- `style.css`: the app's colours and measures, copied from its `ColorTokens.swift` and `ThemeMetrics.swift`:
  dark by default, light with the system, and a set for increased contrast. Text on amber is always navy.
  `docs.css` adds what the FAQ, the guides and What's new need.
- The logo: `scripts/make-brand.py <app repo>` writes `mark.svg`, `wordmark-light.svg`, `wordmark-dark.svg`, `favicon.ico`, `favicon.svg`, `favicon-32.png`,
  `apple-touch-icon.png`, `mask-icon.svg` and the icons of `site.webmanifest` from the approved masters (`docs/marca/` of the app). Never edit them by hand.
  Header sizes: `.mark` in `style.css`.
- `og-6.png`: the picture of a shared link, drawn by `scripts/make-og.py <app repo> og-6.png`. It says no version. Chat apps keep it by its address, so a
  change needs a new name, in `og:image` and `twitter:image` of every page. `og.png` to `og-5.png` are the ones before: they stay for links already shared.
- `icons.svg`: the app's icons. `img/`: captures of the app with sample data, `name-language-scheme.webp`;
  `-s` are crops for tablets (up to 60rem) and `-xs` for phones (up to 30rem), small enough to be read there.
  `scripts/make-images.sh <app repo>` cuts most of them again; it says where each comes from.
  `scripts/make-images-047.py <app repo> <web app repo>` cuts those of 0.35 to 0.47, and `scripts/make-images-050.py <app repo>` those of 0.48 to 0.50, and
  `scripts/make-images-054.py <app repo>` those of iPhone and iPad, and `scripts/make-images-057.py <app repo>` Dashcam, the sign-in and the gift, and `scripts/make-images-060.py <app repo>` Apple Watch, and `scripts/make-images-061.py <app repo>` Your devices and the code for another one, and `scripts/make-images-072.py <app repo>` those of 0.62 to 0.72. `road.svg` is the drawn road at the top of the FAQ and the guides.
- `_headers`: a strict Content-Security-Policy (only this site's own scripts, styles and images) and the other
  security headers. No inline scripts or styles, or the browser blocks them. Anything a third party injects
  (Cloudflare Web Analytics, for one) is blocked too. `Strict-Transport-Security` covers only faradio.app, not its
  subdomains, because other services live there.

URLs are relative, except `og:image`, `og:url`, `canonical` and the links in `404.html`.

## What the FAQ and docs may say

State as fact only what exists in the app today. Label the rest:

- `<strong class="planned">Planned</strong>` / `Planeado`: it doesn't exist or customers can't use it.
- `<strong class="planned">Coming soon</strong>` / `Próximamente`: for something built but not switched on. Today nothing uses it.
- `<strong class="testing">In testing</strong>` / `En pruebas`: it works today for the people we invite, not for customers.
- `<strong class="untested">Not confirmed on a real car</strong>` / `Sin confirmar en un auto real`.

UI labels and error messages are copied from the app's `Localizable.strings`. With each app release,
update `whats-new.html`, the version in `index.html`, `docs/index.html` and `faq.html`, `VERSION` and `CHECKED` in `scripts/frame.py`
(only after checking the guides again), and the labels that no longer apply.

**A car in a capture is always its real picture, never a drawing or a silhouette** (decided by the owner on 1 January 2027, cleared with the lawyer). The logo and the icons are our own drawings. `scripts/make-images-widgets.py` cuts the widgets, the watch and the appearance sheet.

Captures: only from the app's demo or its tests with sample cars. Never one with a real car, place or account.
The app's captures since 0.26 have maps with streets: cut around them, as `make-images.sh` does.

### The Faradio account (web access, plans, trial, home charger)

Call it "your Faradio account", and "Faradio's servers" when they have to be told apart from the app; never "SOREDI's service". SOREDI is named only as the
company: who makes Faradio, who charges, the footer and the legal texts. `scripts/check-text.py` fails otherwise.

It works only for the people testing Faradio by invitation: always `In testing`, never a date. That includes recording with the Mac off, since 0.49. History in the
browser isn't built: `Planned`. Unlocking and opening from a browser is also `Not confirmed on a real car`.

About privacy, say only: "Our servers read live data in memory for a moment to encrypt it. The recorded
history is stored encrypted.", and its Spanish pair. Until the protocol is published and an outside audit passes, never say who
holds the keys or that we can't read the history: not in text, alt text or inside a capture. The app's consent and recovery
key sheets say it, so they are not shown. `scripts/check-text.py` has the list of phrases that must never appear.

The home charger has a "current status", never "live". The trial is once per account.

## Check before publishing

    scripts/export.sh /tmp/faradio-site-out            # only what is committed
    python3 scripts/check-text.py /tmp/faradio-site-out
    PLAYWRIGHT=<folder of playwright-core> node scripts/check-browser.mjs /tmp/faradio-site-out
    scripts/test-legal.sh                              # the legal drafts can't get out

- `check-text.py`: forbidden phrases, links, anchors, icons, both languages with the same blocks, ids and labels, nothing inline.
- `check-browser.mjs`: opens every page in Chrome with the headers of `_headers`, in both languages, at 375, 768 and 1440 px, dark and
  light. Fails on a CSP violation, console error, outside request, missing image, sideways scroll, text under 12 px, a control
  without a tooltip or under 44 px, if a billing page doesn't answer at its address, can be indexed or is linked, and if the app's public key is not served as it should. `--shots <folder>` saves captures.
- Prices (confirmed by the owner on 2026-12-30): MXN only, IVA included, in `index.html`, `docs/plans.html` and `faq.html`, both languages.
  Until sales open to everyone, plans say `In testing` / `En pruebas` and that only invited people can buy, with no checkout link.
- The key must not change: `git diff --stat main -- .well-known` prints nothing.

## Terms and privacy notice: built, not published

The texts live in the app's repo (`docs/legal/`), and are never copied or committed here while they are drafts. `scripts/legal.py <legal folder> <output folder>`
builds `terms.html` and `privacy.html`, in both languages, to look at them. Nothing on the site links to them.
To publish them, once approved: `scripts/export.sh <output folder> <legal folder>`. It refuses, and leaves no output, while any text has a
`[REVISAR: …]` or `[COMPLETAR: …]` note or says that it is a draft. Without the second folder, the pages are never in the output. Add the links in the footer then.

`revision/` and `docs/capturas/` have review screenshots, and `notas/` has notes for the lawyer. They aren't part of the site: `scripts/export.sh` leaves them out,
so never deploy the repo folder itself.

## Changes

- **0.87.0** (January 2027). Brings the site to 0.85.0 to 0.87.0: Free is up to 5 readings a day, buying with Apple and its 14 days, the app lock, and widgets with every picture downloaded once. `scripts/make-images-087.py <app repo>` cuts the captures of the confirmation, the welcome and the lock setting.

- **0.77.0** (January 2027). Brings the site to the app: widgets, the Live Activity and the watch complication are no longer Planned; new guides `orders`, `garage`, `widgets` and `by-hand`; the plans add them without changing prices. `scripts/make-images-077.py <app repo> <web app repo>` retook the web plans, trial, gift and plan-lock captures without Trace. The captures that still showed Trace (`change-*`, `dashcam-later-*`) were removed.

- **0.73.0 (January 2027).** Plans are Free, Meter and Station. Trace is no longer offered: what it had is now "from Meter", and it is named only for whoever already has it (`docs/plans.html`, `docs/change-plan.html`, question `trace`), in past entries of What's new
  and in captures from before, which say so below. To take again: `webplans-*`, `change-lower-*`, `trial-ends-*`, `plan-lock-*` and `gift-*`.
- **0.72.0 (January 2027).** Up to date with 0.62.0 to 0.72.0. New guide `docs/siri.html`; new sections `screens.html#live`, `screens.html#inferred`, `recording.html#owner`, `recording.html#download`, `controls.html#plan-lock`, `#fun` and `#quick-actions`.
  From `Planned` to `In testing`: live data, the owner's permission, the lock of a plan, and the basic controls from a browser on Free. `Planned`: widgets, the Live Activity, the complication, notices with Faradio closed, the two sounds of Fun and the
  fallback readings. New questions: `approx`, `siri`, `plan-lock`, `fun-sounds`, `notify-closed`, `widgets`; rewritten: `live-data`, `gaps`, `owner-permission`, `web-free`. The new icon is only mentioned: its picture isn't approved for the site.
- **0.61.2 (January 2027).** Up to date with 0.61.0 to 0.61.2: why a session ends (`docs/connect-your-car.html#session`), the chosen color, and the history on another device. New questions: `signed-out`, `gray-car`, `key-missing`.
  The notice when a session ends left the roadmap. `scripts/make-images-061.py` cuts the two captures of Your devices and the code.
- **0.60.0 (December 2026).** The Apple Watch's new look, with captures that have the drawing of the car and not its photo, which the watch doesn't receive yet. Planned, and marked so: live data sent by the car, the owner's
  permission for a driver, the watch without the iPhone, the garage door, and every control from the browser. Plans says what the servers answer on Free. New questions: `watch-shows`, `watch-drawing`, `garage`, `owner-permission`.
  What the legal texts lack is in `notas/para-abogado-2026-12-31.md`.
- **0.59.0 (December 2026).** Up to date with 0.58 and 0.59. New guide `docs/controls.html` (every control, its plan, remote start, why one is greyed out) and questions on controls, live data and trips that never were.
  The comparison in `docs/plans.html` follows the service's catalogue (`PlanCatalog.cs`, `CommandCatalog.cs`), which is what is enforced. CarPlay is not mentioned anywhere until Apple grants its permission.
- **0.57.0 (December 2026).** Up to date with 0.55 to 0.57: sign-in with the Tesla account only, Dashcam and Apple Watch, each with a section in the home page, a guide (`docs/dashcam.html`, `docs/apple-watch.html`) and questions.
  Apple Watch goes from `Planned` to `In testing`. The Faradio account is no longer described as optional, except with one's own developer credentials. New picture for shared links, `og-4.png`. What was stale: `docs/capturas/al-dia-057/INVENTARIO.md`.
- **0.54.0 (December 2026).** Up to date with 0.51 to 0.54: iPhone and iPad go from `Planned` to `In testing`, with a section in the home page; Apple Watch stays `Planned`.
  New guide `docs/suggestions.html`. The email that says a suggestion was answered is `Planned` until the service sends it. New picture for shared links, `og-2.png`.
- **0.50.0 (December 2026).** Up to date with 0.48 to 0.50. New guide `docs/recording.html`; recording with the Mac off goes from `Planned` to `In testing`.
  Four new questions, the day panel, car size and appearance, and recorded history off in browsers. Captures in `docs/capturas/al-dia-050/`.
- **0.47.1 (December 2026).** Every page checked against 0.47.1. The FAQ and the guides were redesigned with shared parts: topics, search
  without any service, links to each answer, contents and version note. Eight new guides. New in the home page: Security, last drive, month,
  usage counter and home charger. Recording with the Mac off is `Planned` again. Inventory and captures in `docs/capturas/al-dia/`.
- **0.34.0 (December 2026).** Texts and captures up to date with 0.27.1 to 0.34.0. New: the section "Your car in a browser", the guides
  `docs/web.html` and `docs/service.html`, the label "In testing", `support-faradio.html`, and a tooltip and hover state on every control.
  Plans are sold directly first, and in the App Store in parallel later. Before and after in `docs/capturas/puesta-al-dia/`.
- **0.27.0 (December 2026).** Texts up to date with 0.25 to 0.27. New section "Recording while your Mac is off", planned, in the home page
  and in Privacy and security. The web version is described as view-only, at app.faradio.app. Captures readable on phones and tablets, tap
  targets of 44 px, security headers and the two check scripts. Before and after in `docs/capturas/al-dia-027/`.

## Do not remove

`.well-known/` (it serves the app's public key), `_headers`, `.nojekyll` and `CNAME`.

## Preview

    python3 -m http.server 8000 --bind 127.0.0.1

Then open http://127.0.0.1:8000.

## Deploy

Cloudflare Pages, by hand:

    scripts/export.sh /tmp/faradio-site-out
    npx wrangler@3 pages deploy /tmp/faradio-site-out --project-name sgd023-webapp-site-pro --branch main

`scripts/export.sh` copies what is public and leaves out `README.md`, `scripts/`, `notas/`, `revision/` and `docs/capturas/`.
