/* Home page only: the sidebar follows the page, and the tariff card. Language is in site.js. */
(() => {
'use strict';
const $ = id => document.getElementById(id);

/* ---------- Sidebar: the row of the section on screen is selected ---------- */
const nav = document.querySelector('.side.screens'), rows = [...nav.querySelectorAll('a')];
const places = rows.map(a => $(a.hash.slice(1)));
let current = null, queued = false;
function follow(){
  queued = false;
  const line = innerHeight * .35;
  let i = -1;
  places.forEach((s, n) => { if (s.getBoundingClientRect().top <= line) i = n });
  const row = rows[i] || null;
  if (row === current) return;
  if (current) current.removeAttribute('aria-current');
  current = row;
  if (!row) return;
  row.setAttribute('aria-current', 'true');
  if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = row.offsetLeft - 48;
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(follow) } }, { passive: true });
follow();

/* ---------- Tariff 1 and DAC, MXN with IVA ---------- */
const IVA = 1.16, HOUSE = 150, CAP = 250, TIERS = [[75,1.148],[65,1.393],[Infinity,4.080]], DAC = 6.837, FIX = 148.43, KM = .167;
const bill = k => {
  if (k > CAP) return (k*DAC + FIX) * IVA;
  let sum = 0;
  for (const [w,p] of TIERS){ const u = Math.min(k,w); sum += u*p; k -= u; }
  return sum * IVA;
};
const kwh = $('kwh'), steps = [...document.querySelectorAll('.st')];
function drawCost(){
  const c = +kwh.value, total = HOUSE + c, dac = total > CAP, left = CAP - total;
  const add = bill(total) - bill(HOUSE), es = document.documentElement.lang.startsWith('es');
  $('stairs').dataset.dac = dac;
  let x = 0;
  steps.forEach((el,i) => {
    const w = i < 2 ? TIERS[i][0] : total - 140, p = (dac ? DAC : TIERS[i][1]) * IVA;
    el.style.left = x/4 + '%'; el.style.width = w/4 + '%'; el.style.height = p/8*100 + '%';
    el.firstElementChild.textContent = p.toFixed(2); x += w;
  });
  $('kwh-o').textContent = c + ' kWh';
  kwh.setAttribute('aria-valuetext', c + ' kWh');
  $('r-km').textContent = 'MX$' + (add / (c/KM)).toFixed(2);
  $('r-add').textContent = 'MX$' + Math.round(add).toLocaleString('en-US');
  $('r-left').textContent = !dac ? left + ' kWh' : es ? -left + ' kWh de más' : -left + ' kWh over';
  const v = dac ? 'dac' : left === 0 ? 'at' : left <= 30 ? 'near' : 'ok';
  document.querySelectorAll('[data-v]').forEach(n => { n.hidden = n.dataset.v !== v });
}
kwh.addEventListener('input', drawCost);
new MutationObserver(drawCost).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
drawCost();
})();
