// De app: startscherm en les. De teksten en maten staan in de map "inhoud".
const scherm = document.getElementById('scherm');
const blad = document.getElementById('blad');
const les = INHOUD.lessen['waarom-borrelt-de-wastafel'];

// Nog niet bewaard na sluiten: dat komt in bouwstap 2.
// antwoord: wat er binnen een stap al is gekozen, zodat Terug eerst naar de vraag gaat.
const stand = { stap: 0, antwoord: undefined, bezig: false, klaar: false };

/* ---------- hulpjes ---------- */
const vul = t => t.replace(/\{(\w+)\}/g, (_, id) => INHOUD.regels[id].maat);
const datum = d => new Date(d + 'T12:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
const rustig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const bronlabels = id => INHOUD.regels[id].bronnen.map(b =>
  `<button class="brn" data-regel="${id}"><span><b>${b.soort}</b> ${INHOUD.bronnen[b.bron].kort}, ${b.plek}</span></button>`).join('');
const blok = (kop, tekst, regel, extra = '') => `<div class="blok"><h4>${vul(kop)}</h4><p>${vul(tekst)}</p>${extra}${bronlabels(regel)}</div>`;
const knop = (doe, tekst) => `<button class="cta" data-doe="${doe}">${tekst}</button>`;
const kop = (tekst, klas = '') => `<h1 class="${klas}" tabindex="-1">${vul(tekst)}</h1>`;

function toon(html, klas = '') {
  scherm.className = klas;
  scherm.innerHTML = html;
  scherm.querySelector('h1')?.focus({ preventScroll: true });
}

const tabs = nu => `<nav class="tab" aria-label="Menu">${[['huis', 'Huis'], ['kaartjes', 'Kaartjes'], ['naslag', 'Naslag']].map(([id, naam]) =>
  `<button data-doe="${id}" ${id === nu ? 'aria-current="page"' : ''}>${icoon(id)}${naam}</button>`).join('')}</nav>`;

/* ---------- startscherm en lege schermen ---------- */
function toonHuis() {
  const b = stand.klaar
    ? ['Les 3 van 18 is klaar', 'Je ontluchting ligt erin', stand.bezig ? 'Ga verder' : 'Doe de les nog eens']
    : [stand.bezig ? 'Je was al begonnen' : 'Vandaag, ongeveer 10 minuten', les.titel, stand.bezig ? 'Ga verder' : les.startknop];
  toon(`<header class="balk"><h1 class="merk" tabindex="-1">Fontanero</h1></header>
    <div class="huisvak">${TEKENING.huis({ klaar: stand.klaar })}</div>
    <section class="kaartblad"><p class="klein-groen">${b[0]}</p><h2>${b[1]}</h2>${knop('start', b[2])}</section>${tabs('huis')}`, 'thuis');
}

function toonLeeg(id) {
  const t = id === 'kaartjes'
    ? ['Kaartjes', 'Hier oefen je straks met korte vragen uit je lessen. Dit komt in bouwstap 2.']
    : ['Naslag', 'Hier zoek je straks snel een maat op, met de bron erbij. Dit komt in bouwstap 4.'];
  toon(`<div class="inhoud leeg">${icoon(id)}${kop(t[0])}<p>${t[1]}</p></div>${tabs(id)}`);
}

/* ---------- de les ---------- */
const lesscherm = (stap, inhoud, onder) => toon(`<header class="balk les">
    <button class="rond" data-doe="huis" aria-label="Les sluiten">${icoon('sluit')}</button>
    <span class="voort" role="img" aria-label="Deel ${stap.deel} van 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= stap.deel ? 'v' : ''}"></i>`).join('')}</span>
    <button class="rond" data-doe="terug" aria-label="Vorig scherm" ${stand.stap || stand.antwoord !== undefined ? '' : 'disabled'}>${icoon('terug')}</button></header>
  <main class="inhoud">${inhoud}</main><footer class="onder">${onder}</footer>`);

const STAP = {
  kaart(s, om) {
    const r = INHOUD.regels[s.regel];
    lesscherm(s, `<p class="klein-groen">Even opfrissen</p><div class="krt ${om ? 'om' : ''}">${TEKENING.los(s.beeld, 130, om ? '#fff' : '#E4F5EC')}${om
      ? `${kop(s.antwoord, 'groot')}<p>${s.uitleg}</p><p><b>Waarom?</b> ${r.waarom}</p>${bronlabels(s.regel)}`
      : kop(s.vraag)}</div>`,
      om ? `<div class="duo"><button class="nee" data-doe="verder">Nog niet</button><button class="wel" data-doe="verder">Wist ik</button></div>` : knop('draai', 'Draai om'));
  },

  proef(s) {
    lesscherm(s, `${kop(s.titel)}<div class="beeld">${TEKENING.systeem('dicht')}</div><p>${s.tekst}</p>`, knop('spoel', s.knop));
  },

  vergelijk(s, met) {
    const t = met ? s.met : s.zonder;
    lesscherm(s, `${kop(t.titel)}<div class="beeld">${met ? TEKENING.systeem('open') : TEKENING.blub()}</div>
      <div class="seg" role="group" aria-label="Vergelijk"><button data-doe="zonder" aria-pressed="${!met}">Zonder ontluchting</button><button data-doe="met" aria-pressed="${!!met}">Met ontluchting</button></div><p>${t.tekst}</p>`,
      knop(met ? 'verder' : 'met', t.knop));
    if (met) laatVallen();
  },

  maten(s) {
    lesscherm(s, `${kop(s.titel)}<p class="hint">${s.tekst}</p><div class="beeld">${TEKENING.systeem('maten')}</div>
      ${s.feiten.map(id => `<div class="feit"><p>${INHOUD.regels[id].uitleg}</p>${bronlabels(id)}</div>`).join('')}`, knop('verder', 'Verder'));
  },

  waarom(s) {
    lesscherm(s, kop(s.titel) + s.blokken.map(b => { const r = INHOUD.regels[b.regel];
      return blok(b.kop || r.titel, r.waarom, b.regel, `<p class="mis"><b>Anders:</b> ${r.anders}</p>`); }).join(''), knop('verder', 'Verder'));
  },

  wet(s) {
    lesscherm(s, kop(s.titel) + s.regels.map(id => blok(INHOUD.regels[id].titel, INHOUD.regels[id].uitleg, id)).join('')
      + `<p>${s.slot}</p><p class="kleintjes">${s.klein}</p>`, knop('verder', 'Verder'));
  },

  magdit(s, keuze) {
    if (keuze === undefined) {
      lesscherm(s, `${kop('Mag dit?', 'reus')}<div class="situatie">${TEKENING.zolder()}<div><p class="vet">${s.situatie}</p><p>${s.woord}</p></div></div>`,
        `<div class="duo"><button class="nee" data-doe="magniet">× &nbsp;Mag niet</button><button class="wel" data-doe="magwel">✓ &nbsp;Mag wel</button></div>`);
      return;
    }
    const goed = keuze === s.mag, a = goed ? s.goed : s.fout;
    lesscherm(s, `<div class="uitslag ${goed ? 'goed' : 'fout'}">${kop(a.titel)}<p>${a.tekst}</p>${a.regel ? bronlabels(a.regel) : ''}</div>
      ${a.kleppen ? `<div class="kant"><div>${TEKENING.klep(true)}<b>Lucht erin: ja</b></div><div>${TEKENING.klep(false)}<b>Lucht eruit: nee</b></div></div>` : ''}
      ${a.blokken.map(b => blok(b.kop, b.tekst, b.regel)).join('')}`, knop('verder', 'Volgende situatie'));
  },

  zoekfout(s) {
    lesscherm(s, `${kop(s.titel, 'kleiner')}<div class="beeld smal">${TEKENING.zoekfout()}</div><p class="hint" aria-live="polite" id="oordeel">Tik op A, B of C.</p>
      ${s.keuzes.map(k => `<div class="keuze" data-vak="${k.letter}"><button class="keus" data-keuze="${k.letter}" aria-expanded="false"><span class="ltr">${k.letter}</span><span>${k.tekst}</span><em></em></button>
        <div class="uitleg" hidden><p>${k.uitleg}</p>${k.regel ? bronlabels(k.regel) : ''}</div></div>`).join('')}`,
      `<button class="cta" data-doe="verder" disabled>Verder</button>`);
  },

  onthouden(s) {
    lesscherm(s, `${kop(s.titel)}<ol class="ont">${s.punten.map(p => `<li><span>${vul(p)}</span></li>`).join('')}</ol>`, knop('verder', s.knop));
  },

  klaar(s) {
    stand.klaar = true; stand.bezig = false;
    toon(`<header class="balk"><h1 class="merk" tabindex="-1">Les klaar!</h1></header><div class="huisvak">${TEKENING.huis({ klaar: true, feest: true })}</div>
      <section class="kaartblad"><h2>${s.titel}</h2><p>${s.tekst}</p>${knop('huis', 'Terug naar je huis')}</section>`, 'thuis');
  }
};

const huidige = () => les.stappen[stand.stap];
const toonStap = antwoord => { stand.antwoord = antwoord; STAP[huidige().soort](huidige(), antwoord); };

/* ---------- kleine animaties ---------- */
// Roept doe(0..1) aan tijdens de animatie. Stopt vanzelf als het scherm wisselt.
function animeer(ms, element, doe, klaar = () => {}) {
  if (rustig()) { doe(1); return klaar(); }
  let begin;
  const tik = nu => {
    if (!element.isConnected) return;
    begin ??= nu;
    const t = Math.min((nu - begin) / ms, 1);
    doe(t);
    t < 1 ? requestAnimationFrame(tik) : klaar();
  };
  requestAnimationFrame(tik);
}

function laatVallen(klaar) {
  const prop = document.getElementById('prop');
  prop.setAttribute('opacity', 1);
  animeer(1100, prop, t => prop.setAttribute('transform', `translate(0 ${rustig() ? 0 : -75 + 190 * t * t})`),
    klaar || (() => prop.removeAttribute('transform')));
}

function spoel(knopje) {
  knopje.disabled = true;
  const peil = document.getElementById('peil');
  animeer(1100, peil, t => peil.setAttribute('y', 146 + 25 * t));
  laatVallen(() => setTimeout(() => peil.isConnected && DOE.verder(), rustig() ? 0 : 500));
}

/* ---------- bronblad ---------- */
function toonRegel(id) {
  const r = INHOUD.regels[id];
  blad.innerHTML = `<h2 id="bladkop">${r.titel}</h2><p>${r.uitleg}</p><p><b>Waarom?</b> ${r.waarom}<br><b>Anders:</b> ${r.anders}</p>
    ${r.bronnen.map(b => `<dl><dt>Soort</dt><dd>${b.soort}</dd><dt>Bron</dt><dd><a href="${INHOUD.bronnen[b.bron].link}" target="_blank" rel="noopener noreferrer">${INHOUD.bronnen[b.bron].naam}</a>, ${b.plek}</dd></dl>`).join('')}
    <dl><dt>Gecontroleerd</dt><dd>${datum(r.gecontroleerd)}</dd></dl><button class="cta" data-doe="dicht">Sluiten</button>`;
  blad.showModal();
  blad.scrollTop = 0;
}

/* ---------- foutzoeken ---------- */
function kies(letter) {
  const s = huidige(), keuze = s.keuzes.find(k => k.letter === letter);
  const eerste = !scherm.querySelector('[data-gekozen]');
  const openen = l => {
    const vak = scherm.querySelector(`[data-vak="${l}"]`);
    vak.querySelector('.uitleg').hidden = false;
    vak.querySelector('.keus').setAttribute('aria-expanded', 'true');
  };
  if (!eerste) return openen(letter);
  scherm.querySelector(`[data-vak="${letter}"]`).dataset.gekozen = '';
  const juist = s.keuzes.find(k => k.goed);
  openen(juist.letter);
  scherm.querySelector(`[data-vak="${juist.letter}"]`).classList.add('ok');
  scherm.querySelector(`.bol[data-keuze="${juist.letter}"]`).classList.add('ok');
  s.keuzes.forEach(k => scherm.querySelector(`[data-vak="${k.letter}"] em`).textContent = k.goed ? 'goed' : 'waarom niet?');
  document.getElementById('oordeel').innerHTML = keuze.goed ? '<b>Goed gezien.</b>' : `<b>Niet ${letter}, maar ${juist.letter}.</b> ${keuze.uitleg}`;
  scherm.querySelector('.onder .cta').disabled = false;
}

/* ---------- knoppen ---------- */
const DOE = {
  start() { if (!stand.bezig) stand.stap = 0; stand.bezig = true; toonStap(); },
  verder() { stand.stap++; toonStap(); },
  terug() { if (stand.antwoord === undefined && stand.stap) stand.stap--; toonStap(); },
  huis: toonHuis,
  kaartjes: () => toonLeeg('kaartjes'),
  naslag: () => toonLeeg('naslag'),
  draai: () => toonStap(true),
  zonder: () => toonStap(),
  met: () => toonStap(true),
  magniet: () => toonStap(false),
  magwel: () => toonStap(true),
  spoel,
  dicht: () => blad.close()
};

document.addEventListener('click', e => {
  if (e.target === blad) return blad.close();
  const el = e.target.closest('[data-doe],[data-regel],[data-keuze]');
  if (!el || el.disabled) return;
  if (el.dataset.doe) DOE[el.dataset.doe](el);
  else if (el.dataset.regel) toonRegel(el.dataset.regel);
  else kies(el.dataset.keuze);
});
document.addEventListener('keydown', e => {
  const el = e.target.closest?.('.tikmaat');
  if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toonRegel(el.dataset.regel); }
});

toonHuis();
