// Opens every page in headless Chrome, served with the headers of _headers, in both languages and three widths.
// Fails on: Content-Security-Policy violations, console errors, requests to other hosts, broken images, sideways
// overflow, controls without a tooltip, tap targets under 44 px and text under 12 px on narrow screens, or a key file that isn't served as is.
//
//   PLAYWRIGHT=/path/to/node_modules/playwright-core node scripts/check-browser.mjs [folder] [--shots out-folder]
//
// playwright-core is not a dependency of the site: any copy works, and it drives the Google Chrome that is installed.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const here = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const at = args.indexOf('--shots');
const shots = at >= 0 ? path.resolve(args.splice(at, 2)[1]) : null;
const root = path.resolve(args[0] || here);
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright-core');

/* ---------- A small server that reads _headers as Cloudflare Pages does ---------- */
const rules = [];
for (const line of fs.readFileSync(path.join(root, '_headers'), 'utf8').split('\n')) {
  if (!line.trim() || line.trim().startsWith('#')) continue;
  if (!/^\s/.test(line)) rules.push({ match: new RegExp('^' + line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'), set: [] });
  else { const i = line.indexOf(':'); rules.at(-1).set.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]) }
}
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let file = path.join(root, url), status = 200;
  if (url.endsWith('/')) file += 'index.html';
  else if (!path.extname(url) && fs.existsSync(file + '.html')) file += '.html'; // Pages serves /billing/paid from billing/paid.html
  if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { file = path.join(root, '404.html'); status = 404 }
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  for (const r of rules) if (r.match.test(url)) for (const [k, v] of r.set) res.setHeader(k, v);
  res.writeHead(status); res.end(fs.readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const problems = [], bad = (where, what) => problems.push(`${where}: ${what}`);

/* ---------- The app's public key ---------- */
const keyPath = '/.well-known/appspecific/com.tesla.3p.public-key.pem';
const key = await fetch(base + keyPath, { redirect: 'manual' });
if (key.status !== 200 || key.headers.get('content-type') !== 'application/x-pem-file') bad(keyPath, `${key.status} ${key.headers.get('content-type')}`);
if (!Buffer.from(await key.arrayBuffer()).equals(fs.readFileSync(path.join(root, keyPath)))) bad(keyPath, 'different bytes');
const home = await fetch(base + '/');
for (const h of ['content-security-policy', 'x-content-type-options', 'referrer-policy', 'permissions-policy', 'strict-transport-security'])
  if (!home.headers.get(h)) bad('_headers', `no ${h}`);

/* ---------- Where Stripe sends people back: exact addresses, out of search engines, linked from nowhere ---------- */
const billing = ['billing/paid', 'billing/cancelled', 'billing/portal-return'];
for (const p of billing) {
  const r = await fetch(`${base}/${p}?session_id=query-marker`, { redirect: 'manual' }), html = await r.text();
  if (r.status !== 200) bad('/' + p, r.status);
  if (!html.includes('<meta name="robots" content="noindex">')) bad('/' + p, 'no noindex');
}
for (const f of fs.readdirSync(root, { recursive: true })) if (/\.(html|js|xml|txt)$/.test(f) && !/^(scripts|revision|node_modules)\//.test(f) && /billing\/(paid|cancelled|portal-return)/.test(fs.readFileSync(path.join(root, f), 'utf8'))) bad('/' + f, 'mentions a billing page');

/* ---------- Every page ---------- */
const pages = ['', 'whats-new.html', 'faq.html', 'support-faradio.html', 'no-such-page', ...billing, ...fs.readdirSync(path.join(root, 'docs')).filter(f => f.endsWith('.html')).map(f => f === 'index.html' ? 'docs/' : 'docs/' + f)];
const browser = await chromium.launch({ channel: 'chrome' });
let loads = 0, violations = 0;
if (shots) fs.mkdirSync(shots, { recursive: true });
for (const lang of ['en', 'es']) for (const width of [375, 768, 1440]) for (const colorScheme of ['dark', 'light']) {
  const context = await browser.newContext({ viewport: { width, height: width < 700 ? 812 : 1024 }, colorScheme, hasTouch: width < 1000, reducedMotion: 'reduce' });
  await context.addInitScript(l => {
    localStorage.setItem('faradio-lang', l);
    window.__csp = []; document.addEventListener('securitypolicyviolation', e => window.__csp.push(`${e.effectiveDirective} ${e.blockedURI}`));
  }, lang);
  for (const p of pages) {
    const page = await context.newPage(), where = `/${p} ${lang} ${width} ${colorScheme}`;
    page.on('console', m => { if (m.type() === 'error' && !(p === 'no-such-page' && /404/.test(m.text()))) bad(where, m.text()) });
    page.on('pageerror', e => bad(where, String(e)));
    page.on('request', r => { if (!r.url().startsWith(base) && !r.url().startsWith('data:')) bad(where, 'outside request ' + r.url()) });
    await page.goto(`${base}/${p}`, { waitUntil: 'load' });
    // Open every answer and load every image, so that nothing hides a problem.
    const shown = !shots || width === 1440 || lang === 'es' || colorScheme === 'light';
    if (shown) await page.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
    await page.evaluate(async () => {
      const images = [...document.images].filter(i => i.checkVisibility());
      images.forEach(i => i.loading = 'eager');
      await Promise.all(images.map(i => i.decode().catch(() => {})));
    });
    const found = await page.evaluate(narrow => {
      const out = [], doc = document.documentElement, name = n => `${n.tagName.toLowerCase()} "${(n.getAttribute('aria-label') || n.textContent).trim().slice(0, 40)}"`;
      if (doc.scrollWidth > doc.clientWidth) {
        const wide = [...document.body.querySelectorAll('*')].filter(n => n.checkVisibility() && !n.closest('.scroll,.side') && n.getBoundingClientRect().right > doc.clientWidth + 1).slice(0, 3);
        out.push(`overflow ${doc.scrollWidth} > ${doc.clientWidth}: ${wide.map(name)}`);
      }
      for (const i of document.images) if (i.checkVisibility() && !i.naturalWidth) out.push('broken image ' + i.currentSrc);
      for (const n of document.querySelectorAll('a,button,summary,input')) if (!n.matches('.skip') && n.checkVisibility() && !n.title) out.push('no tooltip ' + name(n));
      if (narrow) {
        for (const n of document.querySelectorAll('a,button,summary,input')) {
          if (!n.checkVisibility() || n.matches('.skip')) continue;
          // WCAG leaves out links inside a sentence.
          const box = n.parentElement;
          if (n.matches('a') && box.matches('p,li,span,figcaption,small,td') && box.textContent.trim().length > n.textContent.trim().length + 2 && getComputedStyle(n).display === 'inline') continue;
          const r = n.getBoundingClientRect(), after = getComputedStyle(n, '::after');
          const grow = after.position === 'absolute' && after.content !== 'none' ? -2 * parseFloat(after.top) : 0;
          if (r.height + Math.max(0, grow) < 43.5 || r.width < 43.5 && !n.matches('a')) out.push(`tap target ${Math.round(r.width)}x${Math.round(r.height + Math.max(0, grow))} ${name(n)}`);
        }
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), seen = new Set();
        while (walk.nextNode()) {
          const n = walk.currentNode.parentElement;
          if (!walk.currentNode.data.trim() || seen.has(n) || !n.checkVisibility() || n.closest('.vh,script')) continue;
          seen.add(n); const s = parseFloat(getComputedStyle(n).fontSize);
          if (s < 12) out.push(`text ${s}px ${name(n)}`);
        }
      }
      return out;
    }, width < 1000);
    found.forEach(f => bad(where, f));
    const csp = await page.evaluate(() => window.__csp);
    violations += csp.length; csp.forEach(v => bad(where, 'CSP ' + v));
    loads++;
    if (shots && lang === 'en' && colorScheme === 'dark' && width < 1000 && p !== 'no-such-page')
      await page.screenshot({ path: path.join(shots, `${(p || 'home').replace(/\.html$/, '').replace(/\/$/, '-index').replace('/', '-')}-${width}.png`), fullPage: true });
    await page.close();
  }
  await context.close();
}
await browser.close(); server.close();
const unique = [...new Set(problems)];
console.log(`${loads} page loads (${pages.length} pages, 2 languages, 3 widths, 2 colour schemes), ${violations} CSP violations, ${unique.length} problems`);
unique.slice(0, 80).forEach(p => console.log('  ' + p));
process.exit(unique.length ? 1 : 0);
