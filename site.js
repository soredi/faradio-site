/* Every page: language, answer links and the FAQ filter. Runs in the head so the right language paints first.
   What only the home page does is in app.js. */
(() => {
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

  function setLang(l, save){
    lang = l; paint();
    document.title = l === 'es' ? title.dataset.es : en;
    labelled.forEach(n => n.setAttribute('aria-label', n.dataset[l + 'Label']));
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
