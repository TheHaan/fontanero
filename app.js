// De app: startscherm en les. De teksten en maten staan in de map "inhoud".
const scherm = document.getElementById('scherm');
const blad = document.getElementById('blad');

// Alleen voor dit moment. Wat bewaard blijft, staat in voortgang.js.
// antwoord: wat er binnen een stap al is gekozen, zodat Terug eerst naar de vraag gaat.
// ronde: de kaartjes die je nu oefent.
// naslag: gekozen onderwerp, zoektekst en wat er is uitgeklapt.
// les: de code van de les die open is.
const stand = { les: '', stap: 0, antwoord: undefined, ronde: null, plek: 'huis', naslag: { groep: 'Afvoer', zoek: '', open: '' } };

/* ---------- hulpjes ---------- */
const vul = t => t.replace(/\{(\w+)\}/g, (_, id) => INHOUD.regels[id].maat);
const datum = d => new Date(d + 'T12:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
const rustig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const bronlabels = id => INHOUD.regels[id].bronnen.map(b =>
  `<button class="brn" data-regel="${id}"><span><b>${b.soort}</b> ${INHOUD.bronnen[b.bron].kort}, ${b.plek}</span></button>`).join('');
const blok = (kop, tekst, regel, extra = '') => `<div class="blok"><h4>${vul(kop)}</h4><p>${vul(tekst)}</p>${extra}${bronlabels(regel)}</div>`;
const knop = (doe, tekst) => `<button class="cta" data-doe="${doe}">${tekst}</button>`;
const start = (code, tekst) => `<button class="cta" data-doe="start" data-les="${code}">${tekst}</button>`;
// 'sifon:maten' wordt TEKENING.sifon('maten')
const beeld = b => { const [naam, vorm] = b.split(':'); return TEKENING[naam](vorm); };
const kop = (tekst, klas = '') => `<h1 class="${klas}" tabindex="-1">${vul(tekst)}</h1>`;

function toon(html, klas = '') {
  scherm.className = klas;
  scherm.innerHTML = html;
  scherm.querySelector('h1')?.focus({ preventScroll: true });
}

const tabs = nu => `<nav class="tab" aria-label="Menu">${[['huis', 'Huis'], ['kaartjes', 'Kaartjes'], ['naslag', 'Naslag']].map(([id, naam]) =>
  `<button data-doe="${id}" ${id === nu ? 'aria-current="page"' : ''}>${icoon(id)}${naam}</button>`).join('')}</nav>`;

/* ---------- startscherm en lege schermen ---------- */
const dagen = n => n === 1 ? '1 dag' : `${n} dagen`;
const kaartjes = n => n === 1 ? '1 kaartje' : `${n} kaartjes`;
const staatKlaar = n => `${kaartjes(n)} ${n === 1 ? 'staat' : 'staan'} klaar`;
const dagteller = () => `<button class="dagen" data-doe="voortgang" aria-label="${dagen(V.reeks())} op rij, bekijk je voortgang">${V.week().map(d =>
  `<i class="${d.gedaan ? 'v' : ''} ${d.vandaag ? 'nu' : ''}"></i>`).join('')}<span>${dagen(V.reeks())}</span></button>`;
const melding = () => V.melding ? `<p class="melding" role="alert">${V.melding}</p>` : '';
const backupVraag = () => V.wilBackup() ? `<div class="melding vraag"><p><b>Tijd voor een back-up.</b> Dan raak je je voortgang niet kwijt.</p><div><button data-doe="instellingen">Maak back-up</button><button data-doe="backuplater">Later</button></div></div>` : '';

// Wat al in je huis ligt, komt uit de lessen die klaar zijn.
const ligt = () => Object.keys(V.data.lessen).filter(c => INHOUD.lessen[c]).map(c => INHOUD.lessen[c].huis);

function toonHuis() {
  stand.plek = 'huis'; stand.ronde = null;
  const beurt = V.aanDeBeurt().length, bezig = V.bezig(), volgende = V.aanbevolen();
  const lijst = '<button class="stil" data-doe="lessen">Alle lessen</button>', oefen = `<button class="stil" data-doe="oefen">Oefen ${kaartjes(beurt)}</button>`;
  let b;
  if (bezig) b = ['Je was al begonnen', V.titel(bezig), start(bezig, 'Ga verder') + lijst];
  else if (volgende) b = [`Les ${V.nummer(volgende)}, ongeveer 10 minuten`, V.titel(volgende), start(volgende, INHOUD.lessen[volgende].startknop) + (beurt ? `<div class="naast">${oefen}${lijst}</div>` : lijst)];
  else b = ['Je bent bij', beurt ? staatKlaar(beurt) : 'Je hele afvoer werkt', beurt ? knop('oefen', 'Oefen kaartjes') + lijst : knop('lessen', 'Alle lessen')];
  const nu = bezig || volgende;
  toon(`<header class="balk"><h1 class="merk" tabindex="-1">Fontanero</h1><span class="rechts">${dagteller()}<button class="rond" data-doe="instellingen" aria-label="Instellingen en back-up">${icoon('tandwiel')}</button></span></header>${melding()}${backupVraag()}
    <div class="huisvak">${TEKENING.huis({ ligt: ligt(), volgende: nu && !(nu in V.data.lessen) ? INHOUD.lessen[nu].huis : '', les: nu })}</div>
    <section class="kaartblad"><p class="klein-groen">${b[0]}</p><h2>${b[1]}</h2>${b[2]}</section>${tabs('huis')}`, 'thuis');
}

function toonLessen() {
  stand.plek = 'lessen'; stand.ronde = null;
  const tip = V.aanbevolen();
  const rij = (l, i) => {
    const klaar = l.code in V.data.lessen, half = l.code in V.data.halverwege;
    const status = !l.code ? 'wordt nog gemaakt' : half ? 'begonnen' : klaar ? 'klaar' : l.code === tip ? 'aanbevolen' : '';
    const binnen = `<span class="nr">${klaar ? icoon('vink') : i + 1}</span><span class="wat"><b>${l.titel}</b><small>${l.kort}</small></span><em>${status}</em>`;
    return `<li>${l.code ? `<button class="lesrij ${klaar ? 'klaar' : ''} ${l.code === tip ? 'tip' : ''}" data-doe="start" data-les="${l.code}">${binnen}</button>` : `<div class="lesrij later">${binnen}</div>`}</li>`;
  };
  toon(`<header class="balk les"><button class="rond" data-doe="huis" aria-label="Terug naar je huis">${icoon('terug')}</button><span class="rond"></span></header>
    <main class="inhoud">${kop('Riolering en afvoer')}<p class="hint">Kies zelf. De volgorde is een advies.</p><ol class="lessen">${INHOUD.leerplan.map(rij).join('')}</ol></main>${tabs('')}`);
}

const wanneer = t => t === V.plus(V.vandaag(), 1) ? 'morgen' : 'op ' + V.lees(t).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });

function toonKaartjes() {
  stand.plek = 'kaartjes'; stand.ronde = null;
  const beurt = V.aanDeBeurt().length, alle = V.opVolgorde();
  const t = !alle.length ? ['Kaartjes', 'Hier oefen je met korte vragen uit je lessen. Doe eerst een les, dan komen hier kaartjes.', knop('huis', 'Naar je huis')]
    : beurt ? [staatKlaar(beurt), 'Wat je weet, komt steeds later terug. Wat je niet weet, zie je snel weer.', knop('oefen', 'Start')]
    : ['Je bent bij', `De volgende kaartjes komen ${wanneer(V.data.kaartjes[alle[0]].op)}. Oefenen mag altijd.`, knop('oefen', 'Toch oefenen')];
  toon(`<div class="inhoud leeg">${icoon('kaartjes')}${kop(t[0])}<p>${t[1]}</p></div><div class="onder los">${t[2]}</div>${tabs('kaartjes')}`);
}

function toonNaslag() {
  stand.plek = 'naslag'; stand.ronde = null;
  toon(`<main class="inhoud naslag">${kop('Naslag')}
      <div class="zoek">${icoon('naslag')}<input id="zoek" type="search" placeholder="Zoek toestel of maat" aria-label="Zoek toestel of maat" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search"><button class="rond" data-doe="zoekleeg" aria-label="Zoektekst wissen" hidden>${icoon('sluit')}</button></div>
      <div class="chips" role="group" aria-label="Onderwerp">${Object.keys(INHOUD.naslag).map(g => `<button data-doe="groep" data-groep="${g}">${g}</button>`).join('')}</div>
      <p class="hint" id="gevonden" role="status"></p><div id="treffers"></div></main>${tabs('naslag')}`);
  document.getElementById('zoek').value = stand.naslag.zoek;
  toonTreffers();
}

// Alleen de lijst verversen, zodat het toetsenbord tijdens het typen open blijft.
function toonTreffers() {
  const n = stand.naslag, zoekt = !!n.zoek.trim(), rij = zoekNaslag(n.zoek, n.groep);
  scherm.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', !zoekt && b.dataset.groep === n.groep));
  scherm.querySelector('.zoek button').hidden = !n.zoek;
  document.getElementById('gevonden').textContent = !zoekt ? INHOUD.naslag[n.groep].uitleg
    : rij.length ? `${rij.length} gevonden in alle onderwerpen` : 'Niets gevonden. Probeer een ander woord, zoals wc, douche of afschot.';
  document.getElementById('treffers').innerHTML = rij.map(i => {
    const open = n.open === i.id, r = INHOUD.regels[i.regels[0][1]];
    return `<div class="vak"><button class="toestel" data-doe="klap" data-id="${i.id}" aria-expanded="${open}">${TEKENING.los(i.beeld, 52, '#E4F5EC')}<span><b>${i.titel}</b><small>${zoekt ? i.groep + ': ' : ''}${i.regels[0][0]}</small></span><span class="maat">${(r.maat || '').replace(/ (\S+)$/, '&nbsp;$1')}</span></button>${open ? uitklap(i, r) : ''}</div>`;
  }).join('');
}

const uitklap = (i, r) => `<div class="uit"><p>${r.uitleg}</p>${r.letop ? `<p class="letop"><b>Let op:</b> ${r.letop}</p>` : ''}
  <p><b>Waarom?</b> ${r.waarom}<br><b>Anders:</b> ${r.anders}</p>${bronlabels(i.regels[0][1])}
  ${i.regels.slice(1).map(([naam, id]) => `<button class="meer" data-regel="${id}"><span>${naam}</span><b>${INHOUD.regels[id].maat || 'uitleg'}</b></button>`).join('')}
  ${(i.onbekend || []).map(t => `<p class="onbekend"><span>${t}</span><b>NIET BEVESTIGD</b></p>`).join('')}</div>`;

/* ---------- herhaalkaartjes ---------- */
// Een kaartje dat je niet wist, komt één keer terug aan het eind van de ronde.
const nieuweRonde = rij => ({ rij: [...rij], nu: 0, om: false, terug: new Set() });

function kaart() {
  const r = stand.ronde, k = INHOUD.kaartjes[r.rij[r.nu]];
  return {
    inhoud: `<p class="klein-groen">Even opfrissen, kaartje ${r.nu + 1} van ${r.rij.length}</p>
      <div class="krt ${r.om ? 'om' : ''}">${TEKENING.kaartje(k.beeld, r.om ? '#fff' : '#E4F5EC')}${r.om
        ? `${kop(k.antwoord, 'groot')}<p>${vul(k.uitleg)}</p><p><b>Waarom?</b> ${INHOUD.regels[k.regels[0]].waarom}</p><div>${k.regels.map(bronlabels).join('')}</div>`
        : kop(k.vraag)}</div>`,
    onder: r.om ? `<div class="duo"><button class="nee" data-doe="nietgeweten">Nog niet</button><button class="wel" data-doe="geweten">Wist ik</button></div>` : knop('draai', 'Draai om')
  };
}

function toonOefenen() {
  stand.plek = 'oefenen';
  const r = stand.ronde, k = kaart();
  toon(`<header class="balk les"><button class="rond" data-doe="kaartjes" aria-label="Stoppen met oefenen">${icoon('sluit')}</button>
    <span class="voort" aria-hidden="true"><i class="vol"><b style="width:${100 * r.nu / r.rij.length}%"></b></i></span><span class="rond"></span></header>
    <main class="inhoud">${k.inhoud}</main><footer class="onder">${k.onder}</footer>`);
}

const toonRonde = () => stand.plek === 'oefenen' ? toonOefenen() : toonStap();

function beoordeel(wist) {
  const r = stand.ronde, id = r.rij[r.nu];
  V.beoordeel(id, wist);
  if (!wist && !r.terug.has(id)) { r.terug.add(id); r.rij.push(id); }
  r.nu++; r.om = false;
  if (r.nu < r.rij.length) return toonRonde();
  stand.ronde = null;
  if (stand.plek !== 'oefenen') return DOE.verder();
  V.telVandaag();
  GELUID.speel('klaar');
  toon(`<header class="balk"><span></span>${dagteller()}</header>${melding()}<div class="inhoud leeg">${icoon('goed')}${kop('Kaartjes klaar!')}<p>De volgende kaartjes komen ${wanneer(V.data.kaartjes[V.opVolgorde()[0]].op)}.</p></div>
    <div class="onder los">${knop('huis', 'Terug naar je huis')}</div>${tabs('kaartjes')}`);
}

/* ---------- de les ---------- */
const lesscherm = (stap, inhoud, onder) => toon(`<header class="balk les">
    <button class="rond" data-doe="huis" aria-label="Les sluiten">${icoon('sluit')}</button>
    <span class="voort" role="img" aria-label="Deel ${stap.deel} van 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= stap.deel ? 'v' : ''}"></i>`).join('')}</span>
    <button class="rond" data-doe="terug" aria-label="Vorig scherm" ${stand.stap > 1 || stand.antwoord !== undefined || stand.ronde?.om ? '' : 'disabled'}>${icoon('terug')}</button></header>
  <main class="inhoud">${inhoud}</main><footer class="onder">${onder}</footer>`);

const STAP = {
  kaartjes(s) {
    if (!stand.ronde) {
      const beurt = V.aanDeBeurt().slice(0, 4);
      if (!beurt.length) return DOE.verder();
      stand.ronde = nieuweRonde(beurt);
    }
    const k = kaart();
    lesscherm(s, k.inhoud, k.onder);
  },

  proef(s) {
    lesscherm(s, `${kop(s.titel)}<div class="beeld">${TEKENING.systeem('dicht')}</div><p>${s.tekst}</p>`, knop('spoel', s.knop));
  },

  // Eén voor één door de delen van een tekening.
  route(s, n = 0) {
    const d = s.delen[n], laatste = n === s.delen.length - 1;
    lesscherm(s, `${kop(d.titel)}<div class="beeld">${TEKENING[s.beeld](n)}</div><p>${vul(d.tekst)}</p>${bronlabels(d.regel)}`, knop(laatste ? 'verder' : 'volgdeel', laatste ? 'Verder' : s.knop));
  },

  // Een schuifje. Tijdens het schuiven verandert alleen het deel eromheen, zodat je vinger het schuifje vasthoudt.
  schuif(s) {
    lesscherm(s, `${kop(s.standen[0].titel)}<div class="beeld" id="schuifbeeld"></div>
      <input type="range" id="schuif" min="0" max="${s.standen.length - 1}" step="1" value="0" aria-label="${s.uitleg}">
      <div class="schuifnaam" aria-hidden="true"><span>${s.links}</span><span>${s.rechts}</span></div><p class="hint">${s.uitleg}</p><div id="schuiftekst" aria-live="polite"></div><p class="kleintjes">${s.klein}</p>`,
      '<button class="cta" data-doe="verder" disabled>Verder</button>');
    zetSchuif(0);
  },

  vergelijk(s, met) {
    const t = met ? s.met : s.zonder;
    lesscherm(s, `${kop(t.titel)}<div class="beeld">${beeld(t.beeld)}</div>
      <div class="seg" role="group" aria-label="Vergelijk"><button data-doe="zonder" aria-pressed="${!met}">${s.knoppen[0]}</button><button data-doe="met" aria-pressed="${!!met}">${s.knoppen[1]}</button></div><p>${vul(t.tekst)}</p>`,
      knop(met ? 'verder' : 'met', t.knop));
    if (document.getElementById('prop')) laatVallen();
  },

  maten(s) {
    lesscherm(s, `${kop(s.titel)}<p class="hint">${s.tekst}</p><div class="beeld">${beeld(s.beeld)}</div>
      ${s.feiten.map(id => `<div class="feit"><p>${INHOUD.regels[id].uitleg}</p>${bronlabels(id)}</div>`).join('')}`, knop('verder', 'Verder'));
  },

  waarom(s) {
    lesscherm(s, kop(s.titel) + s.blokken.map(b => { const r = INHOUD.regels[b.regel];
      return blok(b.kop || r.titel, r.waarom, b.regel, `<p class="mis"><b>Anders:</b> ${r.anders}</p>`); }).join('') + (s.klein ? `<p class="kleintjes">${vul(s.klein)}</p>` : ''), knop('verder', 'Verder'));
  },

  wet(s) {
    lesscherm(s, kop(s.titel) + s.regels.map(id => blok(INHOUD.regels[id].titel, INHOUD.regels[id].uitleg, id)).join('')
      + `<p>${s.slot}</p><p class="kleintjes">${s.klein}</p>`, knop('verder', 'Verder'));
  },

  magdit(s, keuze) {
    if (keuze === undefined) {
      lesscherm(s, `${kop('Mag dit?', 'reus')}<div class="situatie">${beeld(s.beeld)}<div><p class="vet">${vul(s.situatie)}</p><p>${s.woord || ''}</p></div></div>`,
        `<div class="duo"><button class="nee" data-doe="magniet">× &nbsp;Mag niet</button><button class="wel" data-doe="magwel">✓ &nbsp;Mag wel</button></div>`);
      return;
    }
    const goed = keuze === s.mag, a = goed ? s.goed : s.fout;
    lesscherm(s, `<div class="uitslag ${goed ? 'goed' : 'fout'}">${kop(a.titel)}<p>${vul(a.tekst)}</p>${a.regel ? bronlabels(a.regel) : ''}</div>
      ${a.kleppen ? `<div class="kant"><div>${TEKENING.klep(true)}<b>Lucht erin: ja</b></div><div>${TEKENING.klep(false)}<b>Lucht eruit: nee</b></div></div>` : ''}
      ${a.blokken.map(b => blok(b.kop, b.tekst, b.regel)).join('')}`, knop('verder', 'Volgende situatie'));
  },

  zoekfout(s) {
    lesscherm(s, `${kop(s.titel, 'kleiner')}<div class="beeld smal">${beeld(s.beeld)}</div><p class="hint" aria-live="polite" id="oordeel">Tik op A, B of C.</p>
      ${s.keuzes.map(k => `<div class="keuze" data-vak="${k.letter}"><button class="keus" data-keuze="${k.letter}" aria-expanded="false"><span class="ltr">${k.letter}</span><span>${vul(k.tekst)}</span><em></em></button>
        <div class="uitleg" hidden><p>${vul(k.uitleg)}</p>${k.regel ? bronlabels(k.regel) : ''}</div></div>`).join('')}`,
      `<button class="cta" data-doe="verder" disabled>Verder</button>`);
  },

  // Een heel huis nakijken. Tik je op een fout, dan telt hij mee. Tik je op iets goeds, dan lees je waarom het klopt.
  keuring(s) {
    const n = s.plekken.filter(p => p.fout).length;
    lesscherm(s, `${kop(s.titel, 'kleiner')}<div class="beeld smal">${beeld(s.beeld)}</div><div class="hint" aria-live="polite" id="oordeel">Tik op een nummer als je denkt dat het fout is.</div>
      ${s.plekken.map(p => `<div class="keuze"><button class="keus" data-plek="${p.nr}"><span class="ltr">${p.nr}</span><span>${vul(p.tekst)}</span><em></em></button></div>`).join('')}`,
      `<button class="cta" data-doe="verder" disabled>Nog ${n} te vinden</button>`);
  },

  onthouden(s) {
    lesscherm(s, `${kop(s.titel)}<ol class="ont">${s.punten.map(p => `<li><span>${vul(p)}</span></li>`).join('')}</ol><p class="kleintjes">${s.klein}</p>`, knop('verder', s.knop));
  },

  klaar(s) {
    const code = stand.les;
    V.lesKlaar(code);
    GELUID.speel('klaar');
    const n = V.aanbevolen();
    toon(`<header class="balk"><h1 class="merk" tabindex="-1">Les klaar!</h1>${dagteller()}</header>${melding()}<div class="huisvak">${TEKENING.huis({ ligt: ligt(), feest: INHOUD.lessen[code].huis })}</div>
      <section class="kaartblad"><h2>${s.titel}</h2><p>Les ${V.nummer(code)} van ${INHOUD.leerplan.length} is klaar. ${s.tekst || ''}${n ? ` Hierna: ${V.titel(n)}` : ''}</p>${n
        ? start(n, 'Volgende les') + '<button class="stil" data-doe="huis">Terug naar je huis</button>' : knop('huis', 'Terug naar je huis')}</section>`, 'thuis');
  }
};

function zetSchuif(n) {
  const t = huidige().standen[n];
  scherm.querySelector('h1').innerHTML = vul(t.titel);
  document.getElementById('schuifbeeld').innerHTML = beeld(t.beeld);
  document.getElementById('schuiftekst').innerHTML = `<p>${vul(t.tekst)}</p>${bronlabels(t.regel)}`;
  document.getElementById('schuif').setAttribute('aria-valuetext', t.naam);
  if (t.goed) scherm.querySelector('.onder .cta').disabled = false;
}

const huidige = () => INHOUD.lessen[stand.les].stappen[stand.stap];
const toonStap = antwoord => { stand.antwoord = antwoord; STAP[huidige().soort](huidige(), antwoord); };

function naarStap(n) {
  stand.stap = n;
  V.onthoud(stand.les, n);
  toonStap();
}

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

/* ---------- bladen van onderen ---------- */
const sluiten = '<button class="cta" data-doe="dicht">Sluiten</button>';
function toonBlad(html) {
  blad.innerHTML = html;
  if (!blad.open) blad.showModal();
  blad.scrollTop = 0;
}
const bericht = (titel, tekst, knoppen = sluiten) => toonBlad(`<h2 id="bladkop">${titel}</h2><p role="status">${tekst}</p>${knoppen}`);

function toonRegel(id) {
  const r = INHOUD.regels[id];
  toonBlad(`<h2 id="bladkop">${r.titel}</h2><p>${r.uitleg}</p>${r.letop ? `<p class="letop"><b>Let op:</b> ${r.letop}</p>` : ''}<p><b>Waarom?</b> ${r.waarom}<br><b>Anders:</b> ${r.anders}</p>
    ${r.bronnen.map(b => `<dl><dt>Soort</dt><dd>${b.soort}</dd><dt>Bron</dt><dd><a href="${INHOUD.bronnen[b.bron].link}" target="_blank" rel="noopener noreferrer">${INHOUD.bronnen[b.bron].naam}</a>, ${b.plek}</dd></dl>`).join('')}
    <dl><dt>Gecontroleerd</dt><dd>${datum(r.gecontroleerd)}</dd></dl>${navigator.onLine === false ? '<p class="kleintjes">Je hebt nu geen internet. De link naar de bron werkt pas weer als je internet hebt.</p>' : ''}${sluiten}`);
}

function toonVoortgang() {
  const n = ligt().length, van = INHOUD.leerplan.length;
  toonBlad(`<h2 id="bladkop">${dagen(V.reeks())} op rij</h2><p>Een les of een rondje kaartjes telt als een dag.</p><p>De bolletjes zijn maandag tot en met zondag. Eén gemiste dag per week kost niets.</p>
    <dl><dt>Module 1</dt><dd>${n} van ${van} lessen<span class="meter"><i style="width:${100 * n / van}%"></i></span></dd><dt>Kaartjes</dt><dd>${V.opVolgorde().length} in je stapel</dd></dl>
    ${sluiten}`);
}

/* ---------- instellingen en back-up ---------- */
const lessenTekst = n => n === 1 ? '1 les' : `${n} lessen`;

function toonInstellingen() {
  const b = V.data.backup;
  toonBlad(`<h2 id="bladkop">Back-up</h2><p>Je voortgang staat alleen op dit apparaat. Met een back-up bewaar je een kopie.</p>
    <p class="kleintjes">${b ? `Laatste back-up: ${datum(b.op)}.` : 'Je hebt nog geen back-up.'}</p>
    <button class="cta" data-doe="backup">Maak een back-up</button><button class="rand" data-doe="kiesbackup">Zet een back-up terug</button>
    <h2>Geluid</h2><button class="schakel" role="switch" aria-checked="${V.data.geluid}" data-doe="geluid"><span>Korte geluidjes</span><em>${V.data.geluid ? 'aan' : 'uit'}</em><i></i></button>
    <button class="stil" data-doe="dicht">Sluiten</button>`);
}

async function maakBackup() {
  const naam = `fontanero-${TEST ? 'test-' : ''}back-up-${V.vandaag()}.json`;
  const bestand = new File([V.maakBackup()], naam, { type: 'application/json' });
  // iPhone: het deelvenster, met "Bewaar in Bestanden". Mac: gewoon een download.
  if (navigator.maxTouchPoints > 0 && navigator.canShare?.({ files: [bestand] })) {
    try { await navigator.share({ files: [bestand] }); }
    catch (fout) {
      if (fout.name === 'AbortError') return bericht('Geen back-up gemaakt', 'Je hebt het venster gesloten. Je voortgang is niet veranderd.');
      return download(bestand);
    }
    V.backupKlaar(); ververs();
    return bericht('Back-up gemaakt', 'Heb je "Bewaar in Bestanden" gekozen? Dan vind je hem terug in de app Bestanden.');
  }
  download(bestand);
}

function download(bestand) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(bestand); a.download = bestand.name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  V.backupKlaar(); ververs();
  bericht('Back-up gedownload', `Kijk of <b>${bestand.name}</b> bij je downloads staat. Bewaar hem op een plek waar je hem terugvindt.`);
}

let gekozen = null; // de gelezen back-up, tot je kiest of je hem terugzet
async function leesBestand(bestand) {
  gekozen = null;
  const opnieuw = '<button class="cta" data-doe="kiesbackup">Kies een ander bestand</button><button class="stil" data-doe="dicht">Sluiten</button>';
  try {
    if (bestand.size > 2e6) throw Error('Dit is geen back-up van Fontanero.');
    let tekst;
    try { tekst = await bestand.text(); } catch { throw Error('Het bestand is niet te openen. Staat het in iCloud, open het dan eerst in de app Bestanden.'); }
    gekozen = V.leesBackup(tekst);
  } catch (fout) { return bericht('Dit lukt niet', `${fout.message} Je voortgang is niet veranderd.`, opnieuw); }
  const tel = d => `${lessenTekst(Object.keys(d.lessen).length)} klaar, ${kaartjes(Object.keys(d.kaartjes).length)}`;
  toonBlad(`<h2 id="bladkop">Deze back-up terugzetten?</h2><p>Dit vervangt je voortgang van nu.</p>
    <dl><dt>Back-up</dt><dd>${datum(gekozen.gemaakt)}<br>${tel(gekozen.data)}</dd><dt>Nu</dt><dd>${tel(V.data)}</dd></dl>
    <button class="cta" data-doe="zetterug">Zet terug</button><button class="stil" data-doe="dicht">Niet doen</button>`);
}

/* ---------- foutzoeken ---------- */
function kies(letter) {
  const s = huidige(), keuze = s.keuzes.find(k => k.letter === letter);
  const eerste = !scherm.querySelector('[data-gekozen]');
  if (eerste) GELUID.speel(keuze.goed ? 'goed' : 'fout');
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
  document.getElementById('oordeel').innerHTML = keuze.goed ? `<b>${s.goedzin || 'Goed gezien.'}</b>` : `<b>Niet ${letter}, maar ${juist.letter}.</b> ${vul(keuze.uitleg)}`;
  scherm.querySelector('.onder .cta').disabled = false;
}

/* ---------- keuring ---------- */
function keur(nr) {
  const s = huidige(), p = s.plekken.find(x => x.nr === nr), knopje = scherm.querySelector(`.keus[data-plek="${nr}"]`);
  if (!knopje.dataset.bekeken) GELUID.speel(p.fout ? 'goed' : 'fout');
  knopje.dataset.bekeken = 'ja';
  knopje.querySelector('em').textContent = p.fout ? 'fout gevonden' : 'dit klopt';
  if (p.fout) { knopje.parentElement.classList.add('ok'); scherm.querySelector(`.bol[data-plek="${nr}"]`).classList.add('ok'); }
  const over = s.plekken.filter(x => x.fout && !scherm.querySelector(`.keus[data-plek="${x.nr}"]`).dataset.bekeken).length;
  document.getElementById('oordeel').innerHTML = `<p><b>${nr}. ${p.fout ? 'Goed gezien, dit is fout.' : 'Nee, dit klopt juist.'}</b> ${vul(p.uitleg)}</p>${bronlabels(p.regel)}`;
  document.getElementById('oordeel').scrollIntoView({ block: 'nearest' });
  const door = scherm.querySelector('.onder .cta');
  door.disabled = over > 0; door.textContent = over ? `Nog ${over} te vinden` : 'Verder';
}

/* ---------- knoppen ---------- */
const antwoord = mag => { GELUID.speel(mag === huidige().mag ? 'goed' : 'fout'); toonStap(mag); };

const DOE = {
  start(el) {
    stand.les = el.dataset.les; stand.plek = 'les'; stand.ronde = null;
    // De laatste stap is het feestje. Daar hervat je nooit.
    naarStap(Math.min(V.data.halverwege[stand.les] || 0, INHOUD.lessen[stand.les].stappen.length - 2));
  },
  lessen: toonLessen,
  volgdeel: () => toonStap((stand.antwoord || 0) + 1),
  verder() { naarStap(stand.stap + 1); },
  terug() {
    if (stand.ronde) { stand.ronde.om = false; return toonStap(); }
    if (stand.antwoord > 1 && huidige().soort === 'route') return toonStap(stand.antwoord - 1);
    if (stand.antwoord !== undefined) return toonStap();
    if (stand.stap > 1) naarStap(stand.stap - 1);
  },
  huis: toonHuis,
  kaartjes: toonKaartjes,
  naslag: toonNaslag,
  groep(el) { Object.assign(stand.naslag, { groep: el.dataset.groep, zoek: '', open: '' }); document.getElementById('zoek').value = ''; toonTreffers(); },
  zoekleeg() { Object.assign(stand.naslag, { zoek: '', open: '' }); const z = document.getElementById('zoek'); z.value = ''; toonTreffers(); z.focus(); },
  klap(el) {
    const id = el.dataset.id;
    stand.naslag.open = stand.naslag.open === id ? '' : id;
    toonTreffers();
    const rij = scherm.querySelector(`[data-id="${id}"]`);
    rij.focus({ preventScroll: true });
    // Past de uitleg niet helemaal op het scherm, begin dan bovenaan bij het toestel.
    const vak = rij.parentElement;
    vak.scrollIntoView({ block: vak.offsetHeight > scherm.querySelector('.naslag').clientHeight ? 'start' : 'nearest' });
  },
  voortgang: toonVoortgang,
  instellingen: toonInstellingen,
  geluid() { V.data.geluid = !V.data.geluid; V.bewaar(); GELUID.speel('goed'); toonInstellingen(); blad.querySelector('.schakel').focus(); },
  backup: maakBackup,
  backuplater() { V.data.backupLater = V.plus(V.vandaag(), 7); V.bewaar(); toonHuis(); },
  kiesbackup() { const b = document.getElementById('bestand'); b.value = ''; b.click(); },
  zetterug() {
    if (!gekozen) return;
    const gelukt = V.zetTerug(gekozen); gekozen = null; toonHuis();
    if (gelukt) bericht('Je voortgang staat terug', `${lessenTekst(ligt().length)} klaar. Was dit niet de bedoeling? Dan kun je het nu nog terugdraaien.`, sluiten + '<button class="stil" data-doe="ongedaan">Maak ongedaan</button>');
    else bericht('Terugzetten lukt niet', 'Je browser kan nu niets bewaren. Je voortgang is niet veranderd.');
  },
  ongedaan() {
    const gelukt = V.ongedaan(); toonHuis();
    if (gelukt) bericht('Teruggedraaid', 'Je hebt weer de voortgang van daarnet.');
    else bericht('Terugdraaien lukt niet', 'Bewaren lukt nu niet. Zet je back-up opnieuw terug.');
  },
  oefen() {
    const beurt = V.aanDeBeurt(), rij = beurt.length ? beurt : V.opVolgorde().slice(0, 10);
    if (!rij.length) return toonKaartjes();
    stand.ronde = nieuweRonde(rij);
    toonOefenen();
  },
  draai() { stand.ronde.om = true; toonRonde(); },
  geweten() { GELUID.speel('goed'); beoordeel(true); },
  nietgeweten: () => beoordeel(false),
  zonder: () => toonStap(),
  met: () => toonStap(true),
  magniet: () => antwoord(false),
  magwel: () => antwoord(true),
  spoel,
  dicht: () => blad.close()
};

document.addEventListener('click', e => {
  if (e.target === blad) return blad.close();
  const el = e.target.closest('[data-doe],[data-regel],[data-keuze],[data-plek]');
  if (!el || el.disabled) return;
  if (el.dataset.doe) DOE[el.dataset.doe](el);
  else if (el.dataset.regel) toonRegel(el.dataset.regel);
  else if (el.dataset.keuze) kies(el.dataset.keuze);
  else keur(+el.dataset.plek);
});
document.addEventListener('keydown', e => {
  const el = e.target.closest?.('.tikmaat');
  if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toonRegel(el.dataset.regel); }
});

document.addEventListener('input', e => {
  if (e.target.id === 'schuif') return zetSchuif(+e.target.value);
  if (e.target.id !== 'zoek') return;
  Object.assign(stand.naslag, { zoek: e.target.value, open: '' });
  toonTreffers();
});

document.getElementById('bestand').addEventListener('change', e => { if (e.target.files[0]) leesBestand(e.target.files[0]); });

// Gaat er toch iets mis, dan een gewone uitleg in plaats van een scherm dat niets doet.
const misgegaan = () => { try { bericht('Er ging iets mis', 'Sluit de app en open hem opnieuw. Wat je al had gedaan, is bewaard.'); } catch {} };
addEventListener('error', misgegaan);
addEventListener('unhandledrejection', misgegaan);
// Vraag de browser om de voortgang niet zelf op te ruimen.
navigator.storage?.persist?.().catch(() => {});

// Nieuwe dag of een tweede venster: ververs de rustige schermen.
const ververs = () => { if (stand.plek === 'huis') toonHuis(); else if (stand.plek === 'kaartjes') toonKaartjes(); else if (stand.plek === 'lessen') toonLessen(); };
let laatsteDag = V.vandaag();
document.addEventListener('visibilitychange', () => {
  if (document.hidden || laatsteDag === V.vandaag()) return;
  laatsteDag = V.vandaag(); ververs();
});
addEventListener('storage', e => { if (e.key === SLEUTEL) { V.laad(); ververs(); } });

// Testen: index.html?test. Eigen voortgang, los van de echte.
if (TEST) {
  const strook = document.body.appendChild(document.createElement('aside'));
  strook.className = 'test';
  const teken = () => strook.innerHTML = `<b>Testen</b><span>${V.lees(V.vandaag()).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })}</span><button data-doe="dagverder">Een dag verder</button><button data-doe="maandverder">30 dagen verder</button><button data-doe="wis">Test opnieuw beginnen</button>`;
  DOE.dagverder = () => { V.data.verder++; V.bewaar(); teken(); toonHuis(); };
  DOE.maandverder = () => { V.data.verder += 30; V.bewaar(); teken(); toonHuis(); };
  DOE.wis = () => { V.data = V.leeg(); V.bewaar(); teken(); toonHuis(); };
  teken();
}

toonHuis();
