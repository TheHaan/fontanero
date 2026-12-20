// Controle op de inhoud. Draai met: node controle.js
// Ziet of er iets ontbreekt, niet of een getal klopt.
const fs = require('fs'), path = require('path'), vm = require('vm');
const lees = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const lessen = fs.readdirSync(path.join(__dirname, 'inhoud/lessen')).filter(f => f.endsWith('.js')).map(f => 'inhoud/lessen/' + f);
const INHOUD = vm.runInNewContext([...['inhoud/bronnen.js', 'inhoud/regels.js', 'inhoud/kaartjes.js', 'inhoud/leerplan.js', 'inhoud/naslag.js'], ...lessen].map(lees).join('\n') + '\nINHOUD');
const SOORTEN = ['Wettelijke eis', 'Norm', 'Voorschrift fabrikant', 'Praktijkadvies'];
const fouten = [];

for (const [id, b] of Object.entries(INHOUD.bronnen))
  if (!b.kort || !b.naam || !/^https:\/\//.test(b.link || '')) fouten.push(`bron ${id}: naam of link ontbreekt`);
for (const [id, r] of Object.entries(INHOUD.regels)) {
  for (const v of ['titel', 'uitleg', 'waarom', 'anders']) if (!r[v]) fouten.push(`regel ${id}: "${v}" ontbreekt`);
  if (!/^\d{4}-\d\d-\d\d$/.test(r.gecontroleerd || '')) fouten.push(`regel ${id}: controledatum ontbreekt`);
  if (!r.bronnen?.length) fouten.push(`regel ${id}: bron ontbreekt`);
  for (const b of r.bronnen || []) {
    if (!INHOUD.bronnen[b.bron]) fouten.push(`regel ${id}: onbekende bron ${b.bron}`);
    if (!SOORTEN.includes(b.soort)) fouten.push(`regel ${id}: onbekende soort "${b.soort}"`);
    if (!b.plek) fouten.push(`regel ${id}: bladzijde of artikel ontbreekt`);
  }
}
// Elke verwijzing in een les moet bestaan, en losse maten horen in regels.js.
const loop = (x, les, sleutel) => {
  if (Array.isArray(x)) return x.forEach(y => loop(y, les, sleutel));
  if (x && typeof x === 'object') return Object.entries(x).forEach(([k, v]) => loop(v, les, k));
  if (typeof x !== 'string') return;
  if (['regel', 'regels', 'feiten'].includes(sleutel) && !INHOUD.regels[x]) fouten.push(`les ${les}: regel "${x}" bestaat niet`);
  for (const [, id] of x.matchAll(/\{(\w+)\}/g)) if (!INHOUD.regels[id]?.maat) fouten.push(`les ${les}: {${id}} heeft geen maat`);
  if (/\d\s*(mm|cm|m|meter|liter|minuten|graden|%)(?![a-z])/i.test(x)) fouten.push(`les ${les}: losse maat in "${x}"`);
};
const codes = INHOUD.leerplan.map(l => l.code).filter(Boolean), pagina = lees('index.html');
for (const c of codes) if (!INHOUD.lessen[c]) fouten.push(`leerplan: les "${c}" bestaat niet`);
for (const f of lessen) if (!pagina.includes(f)) fouten.push(`index.html: ${f} ontbreekt`);
for (const [id, l] of Object.entries(INHOUD.lessen)) {
  if (!codes.includes(id)) fouten.push(`les ${id}: staat niet in het leerplan`);
  if (!l.huis || !l.startknop) fouten.push(`les ${id}: huis of startknop ontbreekt`);
  loop(l, id, '');
  for (const k of l.kaartjes) if (!INHOUD.kaartjes[k]) fouten.push(`les ${id}: kaartje "${k}" bestaat niet`);
}
for (const [id, k] of Object.entries(INHOUD.kaartjes)) {
  for (const v of ['beeld', 'vraag', 'antwoord', 'uitleg']) if (!k[v]) fouten.push(`kaartje ${id}: "${v}" ontbreekt`);
  if (!k.regels?.length) fouten.push(`kaartje ${id}: regel ontbreekt`);
  loop(k, 'kaartje ' + id, '');
}

// Naslag: elke maat staat in regels.js en elke vuistregel heeft een waarschuwing.
const inNaslag = new Set();
for (const [groep, g] of Object.entries(INHOUD.naslag)) for (const i of g.items) {
  if (!i.titel || !i.beeld || !i.regels?.length) fouten.push(`naslag ${groep}: "${i.titel}" is niet compleet`);
  for (const [naam, id] of i.regels) { inNaslag.add(id); if (!naam || !INHOUD.regels[id]) fouten.push(`naslag ${i.titel}: regel "${id}" bestaat niet`); }
}
for (const [id, r] of Object.entries(INHOUD.regels)) {
  if (r.maat && !inNaslag.has(id) && !['drukgrens', 'wetbestaand'].includes(id)) fouten.push(`regel ${id}: maat staat niet in de naslag`);
  if (/^(Vuistregel|Voorbeeld)/.test(r.titel) && !r.letop) fouten.push(`regel ${id}: waarschuwing ontbreekt`);
}

if (fouten.length) { console.error('Niet goed:\n- ' + fouten.join('\n- ')); process.exit(1); }
console.log(`Goed: ${Object.keys(INHOUD.regels).length} regels en ${Object.keys(INHOUD.lessen).length} lessen en ${Object.keys(INHOUD.kaartjes).length} kaartjes nagekeken.`);
