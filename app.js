(() => {
'use strict';
const $ = id => document.getElementById(id);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Spanish (Mexico). English lives in the HTML. ---------- */
const ES = {
  skip:'Ir al contenido',
  site:'Sitio', navFaq:'Preguntas', navDocs:'Guías',
  footFaq:'Preguntas frecuentes', footDocs:'Guías', footLegal:'Aviso de privacidad y términos: próximamente',
  h1:'Cada día de tu auto, tuyo para siempre.',
  lede:'Faradio es una app para Mac que guarda la historia completa de tu auto eléctrico: los viajes, las cargas y lo que de verdad te costó la luz.',
  status1:'En desarrollo.', status2:'Muy pronto, primero en México.',
  tiles:'Controles básicos', t1:'Seguros', t2:'Clima', t3:'Carga', play:'Reproducir el día',
  scene:'Un sábado de muestra dibujado como paisaje. La altura del camino es el nivel de la batería: sube al cargar, baja al manejar y se corta donde no hay datos.',
  e1a:'Carga en casa', e2a:'Dormido', e2b:'5 h sin molestarlo', e3a:'Viaje', e4a:'Carga gratis', e5a:'Viaje', e5b:'estimado en parte', e6a:'Sin datos', e7a:'En casa, dormido',
  dayLabel:'Hora del día', hint:'Arrastra el auto por un sábado de muestra. El camino es su batería.',
  keepH:'Deja de pagar y no se borra nada.',
  keepP1:'Todo lo que Faradio registró se puede abrir, buscar y exportar con cualquier plan, o sin ninguno. Aquí no existe “solo los últimos 30 días”. El archivo está en tu Mac y abre aunque no haya internet.',
  keepP2:'Haz la prueba: cancela la suscripción y fíjate en el registro.',
  logT:'Sábado 19 de diciembre', logS:'Datos de muestra',
  l1:'De Querétaro a casa', l1s:'2 h 50 min, 46% de batería', est:'Estimado en parte',
  l2:'Sin lecturas durante 1 h 20 min', l2s:'El odómetro avanzó 100 km, así que la distancia sí cuenta. La ruta y la velocidad quedan en blanco. Puedes anotar algo a mano.',
  l3:'Carga en el restaurante', l3s:'19.5 kWh, marcada como gratis',
  l4:'De casa a Querétaro', l4s:'2 h 45 min, 43% de batería',
  l5:'Carga en casa', l5s:'15.0 kWh de la pared, 13.5 a la batería, 1.5 perdidos',
  logF:'Planeado: exportar todo a CSV, JSON o SQLite',
  sleepH:'Deja dormir a tu auto.',
  sleepP1:'Despertar un auto estacionado para preguntarle cómo está le gasta batería. Faradio te enseña la última lectura que tiene, te dice de cuándo es y espera. Si quieres un dato fresco, tú lo pides. Planeado: cada despertar contado a la vista.',
  wake:'Despertar y actualizar',
  costH:'Lo que cuesta un kilómetro depende del resto de tu casa.',
  costP:'La CFE cobra más por cada escalón de consumo. Si tu promedio de 12 meses rebasa el límite, toda la casa pasa a tarifa DAC, la de alto consumo, y pierde el subsidio. Planeado: DAC Guard llevará ese promedio por ti y te dirá cuántos kWh te quedan.',
  limit:'Límite DAC, 250 kWh', axisY:'Cada escalón es el precio por kWh; el área es el recibo.',
  kwhL:'Carga del auto en casa, al mes', r1:'Cada kilómetro cuesta', r2:'El auto suma al recibo', r3:'Te queda antes de DAC',
  costF:'Es una ilustración, no una cotización. Precios de CFE de Tarifa 1 y DAC (región Central) de diciembre de 2026 más 16% de IVA, con consumo parejo todo el año, una casa que usa 150 kWh al mes y un auto que toma 16.7 kWh de la pared por cada 100 km. Los precios cambian cada mes, y la tarifa, la región y la temporada dependen de dónde vives; Faradio usará los de tu recibo.',
  honH:'Si Faradio no sabe algo, te lo dice.',
  s1b:'La salud de la batería es un rango.', s1:'“Entre 86 y 91%” se ve menos bonito que “89%”, pero es lo que las lecturas permiten afirmar.',
  s2b:'La pared y la batería no dicen lo mismo.', s2:'Pagas 15 kWh y llegan 13.5. Ves los dos números, y también lo que se perdió.',
  s3b:'Un hueco se queda como hueco.', s3:'Si se fue la señal, se dibuja que se fue la señal. Lo estimado lleva la palabra “estimado” a todos lados, también al exportar.',
  cannot:'Y hay cosas que no puede hacer. El auto no comparte el voltaje de su batería de 12 volts, así que Faradio no va a prometer que predice cuándo va a fallar.',
  privH:'Tu historial vive en tu Mac.',
  privP1:'A dónde vas y a qué hora estás en casa no le importa a nadie más. El registro es un archivo en tu computadora y tú decides quién tiene copia.',
  privP2:'Los planes de pago necesitan un servidor de SOREDI para captar lo que pasa mientras tu Mac duerme. Le entrega las lecturas a tu Mac y luego las borra. No es un archivo histórico.',
  planH:'Precios previstos', planP:'En pesos mexicanos, con IVA incluido. Pueden cambiar antes del lanzamiento. Todavía no hay nada a la venta.',
  mo:'al mes', p0y:'por el tiempo que quieras', p1y:'o MX$599 al año', p2y:'o MX$999 al año', p3y:'o MX$1,899 al año',
  p0f:'Tu auto de un vistazo.', p0a:'Estado y controles básicos desde la barra de menús', p0b:'Viajes y cargas, marcados como estimados', p0c:'Un precio fijo por kWh', p0d:'Un auto, con registro mientras la app está abierta',
  p1f:'Cada viaje y cada carga.', p1a:'Todo lo de Free, en vivo', p1b:'Sigue registrando con la Mac dormida', p1c:'Rutas, alertas y salud de la batería', p1d:'Un auto',
  p2f:'Lo que cuesta cada kilómetro.', p2a:'Todo lo de Trace', p2b:'Tu tarifa real, con DAC Guard', p2c:'Pared, batería y pérdida', p2d:'Dos autos',
  p3f:'Todos tus autos y viajes de trabajo.', p3a:'Todo lo de Meter', p3b:'Tus autos lado a lado', p3c:'Reportes de kilometraje de trabajo', p3d:'Tres autos, y MX$59 al mes por cada uno más',
  trH:'14 días de Meter, sin tarjeta', trP:'Al terminar la prueba pasas a Free. No se cobra nada, porque no hay a qué cobrarle.',
  kpH:'Lo que conservas si cancelas', kpP:'Cada viaje, ruta, carga, costo y lectura de batería que ya se registró, con sus gráficas y la exportación completa. Se detienen el registro en vivo, los análisis nuevos y las alertas.',
  soonH:'Todavía no está listo.',
  soonP:'Faradio se está construyendo ahora mismo. Llega primero a la Mac y primero a México; el iPhone, el Apple Watch y otros países vienen después. No hay lista de espera ni una fecha de la que luego tengamos que desdecirnos. Cuando esté listo, estará aquí.',
  compat:'Faradio funciona con vehículos Tesla a través de la Fleet API oficial de Tesla. Faradio es un producto independiente de Soluciones en Redes Digitales S de RL de CV (SOREDI). No está afiliada a Tesla, Inc., ni cuenta con su autorización, respaldo o patrocinio, y ninguna parte de ella es un producto de Tesla. «Tesla», «Model S», «Model 3», «Model X», «Model Y» y «Cybertruck» son marcas de Tesla, Inc., usadas aquí solo para identificar los vehículos con los que Faradio funciona. Todas las marcas pertenecen a sus respectivos dueños.',
  nocookies:'Esta página no usa cookies ni rastreadores. Solo recuerda tu idioma, en tu propio navegador.'
};

/* Live strings, both languages side by side */
const L = {
  en:{
    title:document.title, lang:'Language',
    state:{charge:'Charging',sleep:'Asleep',drive:'Driving',gap:'No signal'},
    now:'seconds ago', ago:d=>d+' ago', read:a=>'Reading from '+a,
    n:{home:'5.6 kW from the wall, 5.1 kW reaching the battery.',free:'At the restaurant’s charger. Cost: nothing.',sleep:'Asleep. Faradio is leaving it alone.',drive:'Driving. Every kilometre is being logged.',gap:'Lost signal. The log will keep this hole, not fill it with a guess.'},
    val:(t,s,p,a)=>`${t}, ${s}, ${p}%, reading from ${a}`, pause:'Pause', play:'Play the day',
    on:'Subscription active', off:'Subscription cancelled',
    onN:'Recording live.', offN:'Look at the list: same five entries, still open, still exportable. Live recording, new cost analysis and alerts have stopped. Logging carries on at the Free level.',
    count:n=>`Faradio has woken your car ${n} ${n===1?'time':'times'} this month${n?', because you asked':''}.`,
    wake:'Wake it and refresh', waking:'Awake. Letting it go back to sleep…',
    v:{ok:'Tariff 1, with room to spare.',near:'Tariff 1. It still fits, but DAC is close.',at:'Exactly at the limit. One more kWh on average and the house moves to DAC.',dac:'DAC. Every kWh in the house now costs MX$7.93, plus a fixed MX$172 a month.'},
    over:n=>`${n} kWh over`
  },
  es:{
    title:'Faradio: el historial de tu auto eléctrico, tuyo para siempre', lang:'Idioma',
    state:{charge:'Cargando',sleep:'Dormido',drive:'En camino',gap:'Sin señal'},
    now:'hace segundos', ago:d=>'hace '+d, read:a=>'Lectura de '+a,
    n:{home:'5.6 kW de la pared, 5.1 kW llegan a la batería.',free:'En el cargador del restaurante. Costo: nada.',sleep:'Dormido. Faradio no lo molesta.',drive:'En camino. Cada kilómetro queda registrado.',gap:'Se fue la señal. El registro conserva este hueco, no lo rellena a ojo.'},
    val:(t,s,p,a)=>`${t}, ${s}, ${p}%, lectura de ${a}`, pause:'Pausar', play:'Reproducir el día',
    on:'Suscripción activa', off:'Suscripción cancelada',
    onN:'Registrando en vivo.', offN:'Mira la lista: las mismas cinco entradas, abiertas y listas para exportar. Se detuvieron el registro en vivo, los costos nuevos y las alertas. El registro sigue al nivel de Free.',
    count:n=>`Faradio ha despertado a tu auto ${n} ${n===1?'vez':'veces'} este mes${n?', porque tú lo pediste':''}.`,
    wake:'Despertar y actualizar', waking:'Despierto. Ya lo dejamos dormir…',
    v:{ok:'Tarifa 1, con espacio de sobra.',near:'Tarifa 1. Todavía cabe, pero DAC está cerca.',at:'Justo en el límite. Un kWh más de promedio y la casa pasa a DAC.',dac:'DAC. Cada kWh de la casa cuesta ahora MX$7.93, más MX$172 fijos al mes.'},
    over:n=>`${n} kWh de más`
  }
};

let lang = 'en', T = L.en;
const EN = {};
const nodes = [...document.querySelectorAll('[data-t]')], arias = [...document.querySelectorAll('[data-t-aria]')];
nodes.forEach(n => EN[n.dataset.t] = n.textContent);
arias.forEach(n => EN[n.dataset.tAria] = n.getAttribute('aria-label'));

function setLang(l, save){
  lang = l; T = L[l];
  const D = l === 'es' ? ES : EN;
  root.lang = l === 'es' ? 'es-MX' : 'en';
  document.title = T.title;
  nodes.forEach(n => n.textContent = D[n.dataset.t]);
  arias.forEach(n => n.setAttribute('aria-label', D[n.dataset.tAria]));
  document.querySelector('.lang').setAttribute('aria-label', T.lang);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  if (save) try { localStorage.setItem('faradio-lang', l) } catch {}
  drawDay(); drawSub(); drawWake(); drawCost(); drawPlay();
}

/* ---------- The day. One unit of x is one minute; y is battery level. ---------- */
const P = [[0,62],[160,80],[460,79],[500,71],[540,58],[580,49],[625,37],[690,37],[810,63],[965,62],[1005,52],[1085,31],[1135,17],[1380,16],[1440,23]];
const S = [[0,'charge','home'],[160,'sleep'],[460,'drive'],[625,'sleep'],[690,'charge','free'],[810,'sleep'],[965,'drive'],[1005,'gap'],[1085,'drive'],[1135,'sleep'],[1380,'charge','home']];
const level = m => {
  m = Math.max(0, Math.min(1440, m));
  let i = 1; while (P[i][0] < m) i++;
  const [a,p] = P[i-1], [b,q] = P[i];
  return p + (q-p) * (m-a) / (b-a);
};
const y = m => 320 - 2.2 * level(m);
const two = n => String(n).padStart(2,'0');
const span = m => m < 60 ? `${m} min` : `${Math.floor(m/60)} h` + (m%60 ? ` ${m%60} min` : '');

const world = $('world'), scene = $('scene'), rider = $('rider'), hero = $('hero'), day = $('day');
const wheels = [...rider.querySelectorAll('.spin')];
let t = 545, W = 1440, V = 1440;

function measure(){ V = world.clientWidth; W = scene.getBoundingClientRect().width; pan(); }
function pan(){
  const k = W / 1440;
  scene.style.transform = W > V + 1 ? `translateX(${Math.max(V-W, Math.min(0, V/2 - t*k))}px)` : '';
}
function drawDay(){
  const m = Math.floor(t);
  let i = S.length - 1; while (S[i][0] > m) i--;
  const [from, s, kind] = S[i];
  const held = s === 'sleep' || s === 'gap';
  const pct = Math.round(level(held ? from : m));
  const old = held ? m - from : 0;
  const age = old ? T.ago(span(old)) : T.now;
  const clock = two(Math.floor(m/60)) + ':' + two(m%60);
  const night = m < 390 || m > 1110;

  // Both wheels rest on the road
  const x = Math.max(66, Math.min(1374, t)), a = y(x-37), b = y(x+37);
  rider.setAttribute('transform', `translate(${x.toFixed(1)} ${((a+b)/2).toFixed(1)}) rotate(${(Math.atan2(b-a,74)*57.2958).toFixed(1)})`);
  rider.dataset.s = s; rider.dataset.night = night ? 1 : 0;
  wheels.forEach(w => w.setAttribute('transform', `rotate(${s === 'drive' || s === 'gap' ? (t*22%360).toFixed(0) : 0})`));

  // Sun by day, moon by night
  const arc = (el, p, on) => { el.style.display = on ? '' : 'none'; el.setAttribute('cx', (140+1160*p).toFixed(1)); el.setAttribute('cy', (250-185*Math.sin(Math.PI*p)).toFixed(1)); };
  arc($('sun'), (t-390)/720, !night);
  arc($('moon'), ((t+330)%1440)/720, night);
  const n = t < 750 ? 1 - (t-330)/120 : (t-1050)/120;
  hero.style.setProperty('--night', Math.max(0, Math.min(1, n)).toFixed(2));

  $('clock').textContent = clock;
  $('mb-pct').textContent = pct + '%'; $('mb-age').textContent = age;
  $('pop-pct').textContent = pct; $('pop-km').textContent = Math.round(pct*4.93) + ' km';
  $('pop-fill').style.width = pct + '%';
  $('pop-state').dataset.s = s; document.querySelector('.pop').dataset.s = s;
  $('pop-state-t').textContent = T.state[s];
  $('pop-age').textContent = T.read(age); $('pop-note').textContent = T.n[kind || s];
  day.value = m;
  day.setAttribute('aria-valuetext', T.val(clock, T.state[s], pct, age));
  pan();
}

/* Playing: once by itself on arrival, then only when asked */
let raf = 0;
const playBtn = $('play');
function drawPlay(){ playBtn.classList.toggle('playing', !!raf); playBtn.setAttribute('aria-label', raf ? T.pause : T.play); }
function stop(){ cancelAnimationFrame(raf); raf = 0; drawPlay(); }
function run(from, to, ms, ease){
  stop();
  const t0 = performance.now();
  const step = now => {
    const p = Math.min(1, (now-t0)/ms);
    t = from + (to-from) * (ease ? 1-Math.pow(1-p,3) : p);
    drawDay();
    if (p < 1) raf = requestAnimationFrame(step); else stop();
  };
  raf = requestAnimationFrame(step); drawPlay();
}
playBtn.addEventListener('click', () => {
  if (raf) return stop();
  const from = t >= 1435 ? 0 : t;
  run(from, 1439, (1439-from) * 14, false);
});
day.addEventListener('input', () => { stop(); t = +day.value; drawDay(); });
day.addEventListener('keydown', e => {           // arrows move ten minutes, not one
  const d = {ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10}[e.key];
  if (d){ e.preventDefault(); stop(); t = Math.max(0, Math.min(1439, Math.round(t)+d)); drawDay(); }
});
let grab = null;
world.addEventListener('pointerdown', e => {
  if (e.button) return;
  stop(); grab = {x:e.clientX, t, moved:false}; world.setPointerCapture(e.pointerId); world.classList.add('drag');
});
world.addEventListener('pointermove', e => {
  if (!grab) return;
  const dx = e.clientX - grab.x;
  if (Math.abs(dx) > 4) grab.moved = true;
  if (grab.moved){ t = Math.max(0, Math.min(1439, grab.t + dx * 1440 / W)); drawDay(); }
});
world.addEventListener('pointerup', e => {
  if (grab && !grab.moved){
    const to = Math.max(0, Math.min(1439, (e.clientX - scene.getBoundingClientRect().left) * 1440 / W));
    if (calm){ t = to; drawDay(); } else run(t, to, 500, true);
  }
  grab = null; world.classList.remove('drag');
});
world.addEventListener('pointercancel', () => { grab = null; world.classList.remove('drag'); });
addEventListener('resize', measure);

/* ---------- Cancel and see what happens (nothing) ---------- */
const sub = $('sub'); let active = true;
function drawSub(){
  sub.setAttribute('aria-checked', active);
  $('sub-t').textContent = active ? T.on : T.off;
  $('sub-note').textContent = active ? T.onN : T.offN;
}
sub.addEventListener('click', () => { active = !active; drawSub(); });

/* ---------- Waking the car ---------- */
let wakes = 0, awake = false, fresh = false;
function drawWake(){
  $('sleep').dataset.awake = awake;
  $('w-pct').textContent = fresh ? '79%' : '80%';
  document.querySelector('.ring .v').setAttribute('stroke-dasharray', (fresh ? 79 : 80) + ' 100');
  $('w-age').textContent = T.read(fresh ? T.now : T.ago('5 h'));
  $('w-count').textContent = T.count(wakes);
  $('wake').textContent = awake ? T.waking : T.wake;
  $('wake').setAttribute('aria-disabled', awake);
}
$('wake').addEventListener('click', () => {
  if (awake) return;
  wakes++; awake = fresh = true; drawWake();
  setTimeout(() => { awake = false; drawWake(); }, 4500);
});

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
  const add = bill(total) - bill(HOUSE);
  $('stairs').dataset.dac = dac;
  let x = 0;
  steps.forEach((el,i) => {
    const w = i < 2 ? TIERS[i][0] : total - 140, p = (dac ? DAC : TIERS[i][1]) * IVA;
    el.style.left = x/4 + '%'; el.style.width = w/4 + '%'; el.style.height = p/8*100 + '%';
    el.firstElementChild.textContent = p.toFixed(2); x += w;
  });
  $('climber').style.left = total/4 + '%';
  $('climber').style.bottom = (dac ? DAC : TIERS[2][1]) * IVA / 8 * 100 + '%';
  $('kwh-o').textContent = c + ' kWh';
  kwh.setAttribute('aria-valuetext', c + ' kWh');
  $('r-km').textContent = 'MX$' + (add / (c/KM)).toFixed(2);
  $('r-add').textContent = 'MX$' + Math.round(add).toLocaleString('en-US');
  $('r-left').textContent = dac ? T.over(-left) : left + ' kWh';
  $('verdict').textContent = T.v[dac ? 'dac' : left === 0 ? 'at' : left <= 30 ? 'near' : 'ok'];
}
kwh.addEventListener('input', drawCost);

/* ---------- Start ---------- */
let pick; try { pick = localStorage.getItem('faradio-lang') } catch {}
if (pick !== 'en' && pick !== 'es') pick = /^es\b/i.test(navigator.language || '') ? 'es' : 'en';
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));
setLang(pick, false);
measure();
if (!calm && !document.hidden) run(200, 545, 2600, true);
})();
