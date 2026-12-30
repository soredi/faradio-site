/* Every page: language, answer links and the FAQ filter. Runs in the head so the right language paints first.
   What only the home page does is in app.js. */
(() => {
/* ---------- THE OWNER'S PAYPAL LINK GOES HERE, between the quotes: https://www.paypal.com/... or https://paypal.me/... ----------
   While it is empty, the button of support-faradio.html is disabled and no page links to it. */
const SUPPORT_PAYPAL_URL = 'https://paypal.me/soredimx';

const root = document.documentElement;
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
    'docs/getting-started': ['What you need to begin', 'Lo que necesitas para empezar'], 'docs/connect-your-car': ['Sign-in and the virtual key', 'Inicio de sesión y llave virtual'],
    'docs/screens': ['What each screen shows', 'Qué muestra cada pantalla'], 'docs/web': ['Passkeys, commands and the map in a browser', 'Llaves de acceso, comandos y el mapa en un navegador'],
    'docs/service': ['Recording with the Mac off, and its setup', 'Grabar con la Mac apagada, y cómo configurarlo'], 'docs/charging-history': ['What each charge label means', 'Qué significa cada etiqueta de carga'],
    'docs/costs': ['How costs are worked out, and DAC', 'Cómo se calculan los costos, y la DAC'], 'docs/privacy-security': ['Where your data lives and who can read it', 'Dónde viven tus datos y quién puede leerlos'],
    'docs/export-backup': ['Take your history with you', 'Llévate tu historial'], 'docs/plans': ['What each plan includes', 'Lo que incluye cada plan'],
    'docs/troubleshooting': ['The app’s messages, and what to do', 'Los mensajes de la app y qué hacer'], 'docs/release-notes': ['The first four versions', 'Las primeras cuatro versiones'],
    'docs/roadmap': ['What we plan to build', 'Lo que planeamos construir'],
  };
  const home = new URL(document.querySelector('.mark').href).pathname;
  const tips = [];
  document.querySelectorAll('a[href],button,summary,input,.paypal').forEach(n => {
    if (n.matches('.skip')) return;
    let t = n.title && n.dataset.esTitle ? [n.title, n.dataset.esTitle] : n.title ? [n.title, n.title] : null;
    if (!t && n.dataset.lang) t = n.dataset.lang === 'en' ? ['Show this site in English', 'Ver este sitio en inglés'] : ['Show this site in Spanish', 'Ver este sitio en español'];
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

  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  document.querySelectorAll('.find').forEach(box => {
    const art = box.closest('article'), es = art.lang !== 'en', status = box.querySelector('[role=status]');
    const items = [...art.querySelectorAll('details')].map(n => [n, fold(n.textContent)]);
    box.querySelector('input').addEventListener('input', e => {
      const words = fold(e.target.value).split(/\s+/).filter(Boolean);
      let n = 0;
      items.forEach(([d, text]) => { d.hidden = !words.every(w => text.includes(w)); if (!d.hidden) n++ });
      art.querySelectorAll('section').forEach(s => s.hidden = !s.querySelector('details:not([hidden])'));
      status.textContent = !words.length ? '' : es
        ? (n ? n + (n === 1 ? ' pregunta' : ' preguntas') : 'Ninguna pregunta coincide. Prueba con otra palabra.')
        : (n ? n + (n === 1 ? ' question' : ' questions') : 'No question matches. Try another word.');
    });
  });

  // Paper can't be clicked: print every answer, then put things back.
  let closed = [];
  addEventListener('beforeprint', () => { closed = [...document.querySelectorAll('.group details:not([open])')]; closed.forEach(d => d.open = true) });
  addEventListener('afterprint', () => { closed.forEach(d => d.open = false) });

  const guides = document.querySelector('.guides'), wide = matchMedia('(min-width:60rem)');
  if (guides) { guides.open = wide.matches; wide.addEventListener('change', e => { guides.open = e.matches }) }

  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { setLang(b.dataset.lang, true); reveal() }));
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
      const f = n.querySelector('summary') || n;
      if (f === n) n.tabIndex = -1;
      f.focus({ preventScroll: true });
    });
  });
  reveal();
});
})();
