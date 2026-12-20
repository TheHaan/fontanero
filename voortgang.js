// Voortgang: bewaren, wanneer kaartjes terugkomen en de dagteller.
// Staat alleen op dit apparaat. Lessen en kaartjes hangen aan een vaste code, dus een update wist niets.
const TEST = new URLSearchParams(location.search).has('test');
const SLEUTEL = TEST ? 'fontanero-test' : 'fontanero';
const TUSSENPOOS = [1, 3, 7, 14, 30, 60]; // dagen

const V = {
  melding: '',
  // lessen: {code: datum klaar}, bezig: {les, stap} (laatst geopend), halverwege: {code: stap}, kaartjes: {code: {trap, op}}, dagen: [datum], verder: testdagen vooruit,
  // geluid: aan of uit, backup: {op, lessen} van de laatste back-up, backupLater: tot die dag niet vragen
  leeg: () => ({ versie: 1, lessen: {}, bezig: null, halverwege: {}, kaartjes: {}, dagen: [], verder: 0, geluid: false, backup: null, backupLater: '' }),
  data: null,

  /* ---------- bewaren ---------- */
  laad() {
    V.data = V.leeg();
    let ruw = null;
    try { ruw = localStorage.getItem(SLEUTEL); } catch { V.melding = 'Je browser staat bewaren niet toe. Na sluiten is je voortgang weg.'; }
    if (!ruw) return;
    try {
      const d = JSON.parse(ruw), ding = x => x && typeof x === 'object' && !Array.isArray(x);
      if (!ding(d) || !ding(d.lessen) || !ding(d.kaartjes) || !Array.isArray(d.dagen)) throw 0;
      V.data = { ...V.leeg(), ...d };
      if (!ding(V.data.halverwege)) V.data.halverwege = {};
      // Voortgang van vóór de lessenlijst: toen stond alleen "bezig" erin.
      if (V.data.bezig?.les) V.data.halverwege[V.data.bezig.les] ??= V.data.bezig.stap;
    } catch {
      try { localStorage.setItem(SLEUTEL + '-kapot', ruw); } catch {}
      V.melding = 'Je voortgang was niet te lezen. De app begint opnieuw en bewaart een kopie van het oude bestand.';
    }
  },
  bewaar() {
    const fout = 'Bewaren lukt nu niet. Na sluiten kan je voortgang weg zijn. Maak een back-up via het tandwiel.';
    try { localStorage.setItem(SLEUTEL, JSON.stringify(V.data)); if (V.melding === fout) V.melding = ''; return true; }
    catch { V.melding = fout; return false; }
  },

  /* ---------- back-up ---------- */
  isDatum: t => typeof t === 'string' && /^\d{4}-\d\d-\d\d$/.test(t) && V.schrijf(V.lees(t)) === t,
  maakBackup() {
    const { lessen, bezig, halverwege, kaartjes, dagen } = V.data;
    return JSON.stringify({ app: 'fontanero', versie: 1, test: TEST, gemaakt: V.vandaag(), data: { lessen, bezig, halverwege, kaartjes, dagen } }, null, 1);
  },
  backupKlaar() { V.data.backup = { op: V.vandaag(), lessen: Object.keys(V.data.lessen).length }; V.data.backupLater = ''; V.bewaar(); },
  // Leest een back-up en geeft {gemaakt, data}. Klopt het bestand niet, dan een fout met uitleg in gewone taal.
  // Verandert nog niets aan je voortgang.
  leesBackup(tekst) {
    const ding = x => x && typeof x === 'object' && !Array.isArray(x), stuk = () => { throw Error('Deze back-up is beschadigd.'); };
    let b;
    try { b = JSON.parse(tekst); } catch { throw Error('Dit is geen back-up van Fontanero.'); }
    if (!ding(b) || b.app !== 'fontanero') throw Error('Dit is geen back-up van Fontanero.');
    if (!(b.versie <= 1)) throw Error('Deze back-up komt uit een nieuwere versie van de app. Sluit de app, open hem opnieuw en probeer het nog eens.');
    if (!!b.test !== TEST) throw Error(b.test ? 'Deze back-up komt uit de testversie.' : 'Dit is een echte back-up. Die kan niet in de testversie.');
    const d = b.data, code = c => /^[a-z0-9-]+$/.test(c), stap = n => Number.isInteger(n) && n >= 0;
    if (!V.isDatum(b.gemaakt) || !ding(d) || !ding(d.lessen) || !ding(d.kaartjes) || !ding(d.halverwege) || !Array.isArray(d.dagen)) stuk();
    if (!Object.entries(d.lessen).every(([c, t]) => code(c) && V.isDatum(t))) stuk();
    if (!Object.entries(d.halverwege).every(([c, n]) => code(c) && stap(n))) stuk();
    if (!Object.entries(d.kaartjes).every(([c, k]) => code(c) && ding(k) && stap(k.trap) && k.trap < TUSSENPOOS.length && V.isDatum(k.op))) stuk();
    if (!d.dagen.every(V.isDatum)) stuk();
    if (d.bezig !== null && !(ding(d.bezig) && typeof d.bezig.les === 'string' && code(d.bezig.les) && stap(d.bezig.stap))) stuk();
    return { gemaakt: b.gemaakt, data: { lessen: d.lessen, bezig: d.bezig, halverwege: d.halverwege, kaartjes: d.kaartjes, dagen: [...new Set(d.dagen)] } };
  },
  // Geeft true als het ook echt bewaard is. Lukt bewaren niet, dan blijft alles zoals het was.
  zetTerug({ gemaakt, data }) {
    const oud = V.data;
    V.data = { ...V.leeg(), verder: oud.verder, geluid: oud.geluid, ...data, backup: { op: gemaakt, lessen: Object.keys(data.lessen).length } };
    if (V.bewaar()) { V.vorige = oud; return true; }
    V.data = oud;
    return false;
  },
  ongedaan() { if (!V.vorige) return false; V.data = V.vorige; V.vorige = null; return V.bewaar(); },
  // Vraag na 10 lessen of 30 dagen om een back-up, maar alleen als er sindsdien iets is gedaan.
  wilBackup() {
    const { backup, backupLater, dagen, lessen } = V.data, nu = V.vandaag();
    if (backupLater > nu) return false;
    const sinds = backup?.op || [...dagen].sort()[0];
    if (!sinds || (backup && !dagen.some(d => d > sinds))) return false;
    return Object.keys(lessen).length - (backup?.lessen || 0) >= 10 || V.plus(sinds, 30) <= nu;
  },

  /* ---------- datums, als tekst: 2026-12-20 ---------- */
  schrijf: d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'),
  lees: t => { const [j, m, d] = t.split('-').map(Number); return new Date(j, m - 1, d, 12); },
  plus(t, n) { const d = V.lees(t); d.setDate(d.getDate() + n); return V.schrijf(d); },
  vandaag() { const t = V.schrijf(new Date()); return TEST ? V.plus(t, V.data.verder) : t; },
  maandag: t => V.plus(t, -((V.lees(t).getDay() + 6) % 7)),

  /* ---------- kaartjes ---------- */
  kent: id => id in INHOUD.kaartjes,
  opVolgorde: () => Object.keys(V.data.kaartjes).filter(V.kent).sort((a, b) => V.data.kaartjes[a].op.localeCompare(V.data.kaartjes[b].op)),
  aanDeBeurt: () => V.opVolgorde().filter(id => V.data.kaartjes[id].op <= V.vandaag()),
  nieuw(id) { V.data.kaartjes[id] ??= { trap: 0, op: V.plus(V.vandaag(), 1) }; },
  beoordeel(id, wist) {
    const k = V.data.kaartjes[id], nu = V.vandaag();
    if (!k || !wist) V.data.kaartjes[id] = { trap: 0, op: V.plus(nu, 1) };
    else if (k.op <= nu) {
      const trap = Math.min(k.trap + 1, TUSSENPOOS.length - 1);
      V.data.kaartjes[id] = { trap, op: V.plus(nu, TUSSENPOOS[trap]) };
    } // Extra geoefend en geweten: de planning blijft gelijk.
    V.bewaar();
  },

  /* ---------- lessen en dagteller ---------- */
  nummer: code => INHOUD.leerplan.findIndex(l => l.code === code) + 1,
  titel: code => INHOUD.leerplan.find(l => l.code === code).titel,
  aanbevolen: () => INHOUD.leerplan.find(l => l.code && !(l.code in V.data.lessen))?.code,
  bezig: () => V.data.bezig?.les in INHOUD.lessen ? V.data.bezig.les : undefined,
  onthoud(code, stap) { V.data.bezig = { les: code, stap }; V.data.halverwege[code] = stap; V.bewaar(); },
  telVandaag() { const nu = V.vandaag(); if (!V.data.dagen.includes(nu)) V.data.dagen.push(nu); V.bewaar(); },
  lesKlaar(code) {
    V.data.lessen[code] ??= V.vandaag();
    V.data.bezig = null;
    delete V.data.halverwege[code];
    INHOUD.lessen[code].kaartjes.forEach(V.nieuw);
    V.telVandaag();
  },
  // Dagen op rij. Eén gemiste dag per week (maandag tot en met zondag) breekt de rij niet.
  // Vandaag telt pas als gemist wanneer de dag voorbij is.
  reeks() {
    const gedaan = new Set(V.data.dagen), eerste = [...gedaan].sort()[0], gemist = {};
    if (!eerste) return 0;
    let aantal = 0, dag = V.vandaag();
    if (!gedaan.has(dag)) dag = V.plus(dag, -1);
    for (; dag >= eerste; dag = V.plus(dag, -1)) {
      if (gedaan.has(dag)) { aantal++; continue; }
      const week = V.maandag(dag);
      gemist[week] = (gemist[week] || 0) + 1;
      if (gemist[week] > 1) break;
    }
    return aantal;
  },
  week() {
    const nu = V.vandaag(), ma = V.maandag(nu);
    return [0, 1, 2, 3, 4, 5, 6].map(i => { const d = V.plus(ma, i); return { gedaan: V.data.dagen.includes(d), vandaag: d === nu }; });
  }
};
V.laad();
