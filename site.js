/* Every page: language, answer links and the FAQ filter. Runs in the head so the right language paints first.
   What only the home page does is in app.js. */
(() => {
/* ---------- THE OWNER'S PAYPAL LINK GOES HERE, between the quotes: https://www.paypal.com/... or https://paypal.me/... ----------
   While it is empty, the button of support-faradio.html is disabled and no page links to it. */
const SUPPORT_PAYPAL_URL = 'https://paypal.me/soredimx';

const root = document.documentElement, self = document.currentScript.src;
root.classList.add('js');
let lang; try { lang = localStorage.getItem('faradio-lang') } catch {}
if (lang !== 'en' && lang !== 'es') lang = /^es\b/i.test(navigator.language || '') ? 'es' : 'en';

function paint(){
  root.classList.toggle('es', lang === 'es');
  root.lang = lang === 'es' ? 'es-MX' : 'en';
}
paint();

addEventListener('DOMContentLoaded', () => {
  const title = document.querySelector('title'), en = title.textContent;
  const labelled = [...document.querySelectorAll('[data-es-label]')];
  labelled.forEach(n => n.dataset.enLabel = n.getAttribute('aria-label'));

  if (/^https:\/\/(www\.)?paypal\.(com|me)\/\S+$/.test(SUPPORT_PAYPAL_URL)) {
    document.querySelectorAll('.support').forEach(n => n.hidden = false);
    document.querySelectorAll('.paypal').forEach(n => { n.href = SUPPORT_PAYPAL_URL; n.removeAttribute('role'); n.removeAttribute('aria-disabled'); n.title = n.closest('[lang]').lang === 'en' ? 'Opens PayPal' : 'Abre PayPal' });
    document.querySelectorAll('.paypal-note').forEach(n => n.remove());
  }

  // Tooltips: the page's own (title and data-es-title), or what the address of a link says it opens.
  const TIPS = {
    '': ['Goes to the home page', 'Va al inicio'], 'whats-new': ['What changed in each version', 'Qué cambió en cada versión'],
    'faq': ['Short answers to common questions', 'Respuestas cortas a preguntas frecuentes'], 'docs/': ['Every guide, by topic', 'Todas las guías, por tema'],
    'support-faradio': ['A voluntary contribution', 'Una aportación voluntaria'],
    'docs/getting-started': ['What you need, and the sign-in at Tesla', 'Lo que necesitas, y el inicio de sesión en Tesla'], 'docs/connect-your-car': ['The virtual key and who can approve it', 'La llave virtual y quién puede aprobarla'],
    'docs/overview': ['The road, the last drive and the month', 'El camino, el último viaje y el mes'], 'docs/controls': ['What each control does, and remote start', 'Qué hace cada control, y el arranque remoto'], 'docs/screens': ['What each screen shows', 'Qué muestra cada pantalla'],
    'docs/alerts-maintenance': ['Alerts, quiet hours, service and tires', 'Avisos, horas de silencio, servicio y llantas'], 'docs/usage': ['How often it woke your car, and why', 'Cuántas veces despertó a tu auto, y por qué'],
    'docs/charging-history': ['What each charge label means', 'Qué significa cada etiqueta de carga'], 'docs/costs': ['How costs are worked out, and DAC', 'Cómo se calculan los costos, y la DAC'],
    'docs/home-charger': ['Your Wall Connector in Faradio', 'Tu Wall Connector en Faradio'], 'docs/plans': ['What each plan includes, the trial and gifts', 'Lo que incluye cada plan, la prueba y los regalos'],
    'docs/buy': ['How to buy and how to pay', 'Cómo comprar y cómo pagar'], 'docs/change-plan': ['When a change starts and what you pay', 'Cuándo empieza un cambio y cuánto pagas'],
    'docs/account': ['Your account code and your nickname', 'Tu código de cuenta y tu apodo'], 'docs/web': ['Passkeys, commands and the map in a browser', 'Llaves de acceso, comandos y el mapa en un navegador'],
    'docs/recording': ['Recording, the recovery key and your other devices', 'La grabación, la llave de recuperación y tus otros dispositivos'],
    'docs/service': ['What goes through your Faradio account', 'Qué pasa por tu cuenta de Faradio'], 'docs/privacy-security': ['Where your data lives and what Faradio’s staff can see', 'Dónde viven tus datos y qué puede ver el personal de Faradio'],
    'docs/export-backup': ['Take your history with you', 'Llévate tu historial'], 'docs/delete-data': ['Delete the history, the account or everything', 'Borra el historial, la cuenta o todo'],
    'docs/troubleshooting': ['The app’s messages, and what to do', 'Los mensajes de la app y qué hacer'], 'docs/release-notes': ['The first four versions', 'Las primeras cuatro versiones'],
    'docs/suggestions': ['How to write to us, and where we answer', 'Cómo escribirnos, y dónde respondemos'],
    'docs/dashcam': ['See the car’s videos and save the originals', 'Ve los videos del auto y guarda los originales'], 'docs/siri': ['What you can ask Siri, and what asks first', 'Lo que le puedes pedir a Siri, y lo que pregunta antes'], 'docs/apple-watch': ['What the watch shows and can do', 'Lo que el reloj muestra y puede hacer'],
    'docs/widgets': ['Widgets and the charge on your Lock Screen', 'Widgets y la carga en la pantalla de bloqueo'], 'docs/ios-controls': ['Faradio in Control Center and on the Action button', 'Faradio en el Centro de control y el botón de acción'], 'docs/orders': ['Read-only mode and the command log', 'Solo lectura y bitácora de comandos'],
    'docs/garage': ['Open a HomeLink garage', 'Abre una cochera con HomeLink'], 'docs/by-hand': ['Entries by hand, drivers and tires', 'Registros a mano, conductores y llantas'],
    'docs/roadmap': ['What we plan to build', 'Lo que planeamos construir'],
  };
  const home = new URL(document.querySelector('.mark').href).pathname;
  const tips = [];
  document.querySelectorAll('a[href],button,summary,input,.paypal').forEach(n => {
    if (n.matches('.skip')) return;
    let t = n.title && n.dataset.esTitle ? [n.title, n.dataset.esTitle] : n.title ? [n.title, n.title] : null;
    if (!t && n.dataset.lang) t = n.dataset.lang === 'en' ? ['Show this site in English', 'Ver este sitio en inglés'] : ['Show this site in Spanish', 'Ver este sitio en español'];
    if (!t && n.matches('.toc summary')) t = ['Shows or hides the contents of this page', 'Muestra u oculta el contenido de esta página'];
    if (!t && n.matches('summary')) t = n.closest('.guides') ? ['Shows or hides the list of guides', 'Muestra u oculta la lista de guías'] : ['Shows or hides the answer', 'Muestra u oculta la respuesta'];
    if (!t && n.matches('[type=search]')) t = ['Type one or more words', 'Escribe una o más palabras'];
    if (!t && n.matches('[type=range]')) t = ['Drag to change how much the car charges at home', 'Arrastra para cambiar cuánto carga el auto en casa'];
    if (!t && n.matches('.perma a')) t = ['The address of this answer, to share it', 'La dirección de esta respuesta, para compartirla'];
    if (!t && n.protocol === 'mailto:') t = ['Writes an email to ' + n.pathname, 'Escribe un correo a ' + n.pathname];
    if (!t && n.host && n.host !== location.host) t = ['Opens ' + n.host, 'Abre ' + n.host];
    if (!t && n.hash && n.pathname === location.pathname) t = ['Goes to this part of the page', 'Va a esta parte de la página'];
    if (!t && n.pathname) t = TIPS[n.pathname.replace(home, '').replace(/^\//, '').replace(/(index)?(\.html)?$/, '')];
    if (t) tips.push([n, t]);
  });

  function setLang(l, save){
    lang = l; paint();
    document.title = l === 'es' ? title.dataset.es : en;
    document.querySelectorAll('meta[data-es]').forEach(n => { n.dataset.en ??= n.content; n.content = n.dataset[l] });
    labelled.forEach(n => n.setAttribute('aria-label', n.dataset[l + 'Label']));
    tips.forEach(([n, t]) => n.title = t[l === 'es' ? 1 : 0]);
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    if (save) try { localStorage.setItem('faradio-lang', l) } catch {}
  }

  // One address per section: Spanish ids are the English ones with 'es-' in front.
  function reveal(){
    const id = decodeURIComponent(location.hash.slice(1)).replace(/^es-/, '');
    if (!id || id === 'main') return;
    const n = document.getElementById(lang === 'es' ? 'es-' + id : id);
    if (!n) return;
    if (n.matches('details')) { n.hidden = false; n.closest('section').hidden = false; n.open = true }
    n.scrollIntoView();
  }

  /* ---------- Search: the FAQ filters its questions, and every box finds parts of the guides ---------- */
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let loading;
  // The index is a script of this site, asked for the first time somebody goes to a search box.
  const load = () => loading ||= new Promise(done => {
    const s = document.createElement('script');
    s.src = self.replace('site.js', 'search-index.js');
    s.onload = () => { for (const l in faradioIndex) faradioIndex[l].forEach(e => e.push(fold(e[1] + ' ' + e[2]), fold(e[3]))); done(faradioIndex) };
    s.onerror = () => done({ en: [], es: [] });
    document.head.append(s);
  });
  const marked = (text, words) => {
    // Letters keep their place when accents go, so positions match.
    const plain = [...text].map(c => fold(c)[0] || ' ').join(''), at = Math.max(0, Math.min(...words.map(w => plain.indexOf(w)).filter(n => n >= 0)) || 0);
    const from = at < 60 ? 0 : text.indexOf(' ', at - 50) + 1, piece = text.slice(from, from + 130), out = document.createElement('small');
    let k = 0;
    if (from) out.append('… ');
    while (k < piece.length) {
      const w = words.find(w => plain.startsWith(w, from + k));
      if (w) { const m = document.createElement('mark'); m.textContent = piece.slice(k, k + w.length); out.append(m); k += w.length }
      else out.append(piece[k++]);
    }
    if (from + 130 < text.length) out.append('…');
    return out;
  };
  document.querySelectorAll('.find').forEach(box => {
    const input = box.querySelector('input'), status = box.querySelector('[role=status]'), hits = box.querySelector('.hits'), art = box.closest('article');
    const items = art ? [...art.querySelectorAll('.group details')].map(n => [n, fold(n.textContent)]) : [];
    let turn = 0;
    async function run(){
      const es = lang === 'es', words = fold(input.value).split(/\s+/).filter(Boolean), mine = ++turn;
      let n = 0;
      items.forEach(([d, text]) => { d.hidden = !words.every(w => text.includes(w)); if (!d.hidden) n++ });
      if (items.length) art.querySelectorAll('.group').forEach(s => s.hidden = !s.querySelector('details:not([hidden])'));
      if (items.length) art.querySelector('.short').hidden = words.length > 0;
      if (!words.length) { hits.hidden = true; status.textContent = ''; return }
      const all = (await load())[es ? 'es' : 'en'];
      if (mine !== turn) return;
      const found = all.filter(e => (!items.length || !e[0].startsWith('faq')) && words.every(w => e[4].includes(w) || e[5].includes(w)))
        .map(e => [words.reduce((s, w) => s + (fold(e[2]).includes(w) ? 4 : e[4].includes(w) ? 2 : 0), 0), e]).sort((a, b) => b[0] - a[0]).slice(0, items.length ? 3 : 8);
      const list = document.createElement('ul');
      found.forEach(([, e]) => {
        const li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('b');
        a.href = home + e[0]; b.textContent = e[2] || e[1];
        a.title = es ? 'Abre esta parte' : 'Opens this part';
        const where = document.createElement('small'); where.textContent = e[1];
        a.append(b); if (e[2]) a.append(where); if (!items.length) a.append(marked(e[3], words)); li.append(a); list.append(li);
      });
      hits.replaceChildren();
      if (items.length && found.length) { const p = document.createElement('p'); p.textContent = es ? 'En las guías' : 'In the guides'; hits.append(p) }
      hits.append(list); hits.hidden = !found.length;
      const g = found.length;
      status.textContent = items.length
        ? (n ? n + (es ? (n === 1 ? ' pregunta' : ' preguntas') : (n === 1 ? ' question' : ' questions')) : (es ? 'Ninguna pregunta coincide.' : 'No question matches.')) + (n || g ? '' : es ? ' Prueba con otra palabra.' : ' Try another word.')
        : g ? g + (es ? (g === 1 ? ' resultado' : ' resultados') : (g === 1 ? ' result' : ' results')) : (es ? 'Nada coincide. Prueba con otra palabra.' : 'Nothing matches. Try another word.');
      if (!g && box.matches('.small')) { const p = document.createElement('p'); p.className = 'none'; p.textContent = status.textContent; hits.replaceChildren(p); hits.hidden = false }
    }
    input.addEventListener('focus', load, { once: true });
    input.addEventListener('input', run);
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape') { input.value = ''; run(); input.focus(); return }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const stops = [input, ...hits.querySelectorAll('a')], to = stops[stops.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)];
      if (to) { e.preventDefault(); to.focus() }
    });
    hits.addEventListener('click', e => { if (e.target.closest('a') && box.matches('.small')) hits.hidden = true });
    if (box.matches('.small')) {
      document.addEventListener('click', e => { if (!box.contains(e.target)) hits.hidden = true });
      input.addEventListener('focus', () => { if (input.value) run() });
    }
    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { if (input.value) run() }));
  });
  addEventListener('keydown', e => {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input,textarea,select')) return;
    const input = [...document.querySelectorAll('.find input')].find(n => n.checkVisibility());
    if (input) { e.preventDefault(); input.focus() }
  });

  /* ---------- The road: the part of the page on screen has the dot ---------- */
  const roads = [...document.querySelectorAll('.road')].map(r => ({ dot: r.querySelector('.now'), links: [...r.querySelectorAll('a')] }));
  let queued = false;
  function follow(){
    queued = false;
    const end = innerHeight + scrollY >= root.scrollHeight - 4;
    roads.forEach(({ dot, links }) => {
      if (!links[0].checkVisibility()) return;
      let on = null;
      links.forEach(a => {
        const id = a.hash.slice(1), n = document.getElementById(lang === 'es' ? 'es-' + id : id);
        if (n && n.checkVisibility() && (end || n.getBoundingClientRect().top <= innerHeight * .3)) on = a;
      });
      links.forEach(a => a === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      dot.classList.toggle('on', !!on);
      if (!on) return;
      const li = on.parentElement, nav = on.closest('.side');
      dot.style.transform = `translateY(${li.offsetTop + li.offsetHeight / 2}px)`;
      if (nav && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = li.offsetLeft - 48;
    });
  }
  if (roads.length) {
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(follow) } }, { passive: true });
    addEventListener('resize', follow);
  }

  // Paper can't be clicked: print every answer, then put things back.
  let closed = [];
  addEventListener('beforeprint', () => { closed = [...document.querySelectorAll('.group details:not([open])')]; closed.forEach(d => d.open = true) });
  addEventListener('afterprint', () => { closed.forEach(d => d.open = false) });

  const guides = document.querySelector('.guides'), wide = matchMedia('(min-width:60rem)');
  if (guides) { guides.open = wide.matches; wide.addEventListener('change', e => { guides.open = e.matches }) }
  const beside = matchMedia('(min-width:80.01rem)'), fit = () => document.querySelectorAll('.toc details').forEach(d => { d.open = beside.matches });
  fit(); beside.addEventListener('change', fit);

  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { setLang(b.dataset.lang, true); reveal(); follow() }));
  setLang(lang, false);
  addEventListener('hashchange', reveal);
  // Following the same link twice fires no hashchange, and a Spanish target needs the focus moved by hand.
  document.addEventListener('click', e => {
    const a = e.target.closest('article a[href^="#"]');
    if (!a) return;
    setTimeout(() => {
      reveal();
      const id = a.hash.slice(1), n = document.getElementById(lang === 'es' ? 'es-' + id : id);
      if (!n) return;
      const f = n.matches('details') ? n.querySelector('summary') : n;
      if (f === n) n.tabIndex = -1;
      f.focus({ preventScroll: true });
    });
  });
  reveal();
  follow();
});
})();
