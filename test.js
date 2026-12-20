// Test de rekenregels van voortgang.js. Draai met: node test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const lees = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const code = ['inhoud/bronnen.js', 'inhoud/regels.js', 'inhoud/kaartjes.js', 'inhoud/leerplan.js', ...fs.readdirSync(path.join(__dirname, 'inhoud/lessen')).map(f => 'inhoud/lessen/' + f), 'voortgang.js', 'tekeningen.js'].map(lees).join('\n') + '\n;V.alles = { INHOUD, TEKENING }; V';
function start(doos = {}, nu = '2026-12-21') { // een maandag
  const V = vm.runInNewContext(code, { URLSearchParams, location: { search: '' }, localStorage: { getItem: k => doos[k] ?? null, setItem: (k, v) => { doos[k] = v; } } });
  V.zet = d => { nu = d; }; V.vandaag = () => nu; V.doos = doos;
  return V;
}
const ID = 'beluchter-extra', LES = 'waarom-borrelt-de-wastafel';

let V = start();
V.lesKlaar(LES);
assert.equal(V.aanDeBeurt().length, 0);
const gezien = [];
for (let i = 0; i < 7; i++) { const op = V.data.kaartjes[ID].op; gezien.push(Math.round((V.lees(op) - V.lees(V.vandaag())) / 864e5)); V.zet(op); V.beoordeel(ID, true); }
assert.deepEqual(gezien, [1, 3, 7, 14, 30, 60, 60]);                        // steeds later terug
V.beoordeel(ID, false);
assert.equal(V.data.kaartjes[ID].op, V.plus(V.vandaag(), 1));               // niet geweten: morgen weer
const voor = JSON.stringify(V.data.kaartjes[ID]); V.beoordeel(ID, true);
assert.equal(JSON.stringify(V.data.kaartjes[ID]), voor);                    // extra oefenen verandert niets

const reeks = (dagen, nu) => { const v = start({}, nu); v.data.dagen = dagen; return v.reeks(); };
assert.equal(reeks([], '2026-12-21'), 0);
assert.equal(reeks(['2026-12-21', '2026-12-22'], '2026-12-23'), 2);         // vandaag nog niet gedaan
assert.equal(reeks(['2026-12-21', '2026-12-23'], '2026-12-23'), 2);         // één dag gemist
assert.equal(reeks(['2026-12-21', '2026-12-24'], '2026-12-24'), 1);         // twee dagen gemist in één week
assert.equal(reeks(['2026-12-21', '2026-12-22'], '2026-12-25'), 0);
assert.equal(reeks(['2026-12-26', '2026-12-29'], '2026-12-29'), 2);         // zondag en maandag: twee weken
assert.equal(start({}, '2026-12-27').maandag('2026-12-27'), '2026-12-21');  // zondag hoort bij de week ervoor
assert.equal(V.plus('2027-03-27', 2), '2027-03-29');                        // zomertijd

V = start(); V.lesKlaar(LES);
let W = start(V.doos);
assert.ok(LES in W.data.lessen); assert.equal(W.reeks(), 1);                // blijft staan na sluiten
W = start({ fontanero: 'kapot{' });
assert.ok(W.melding); assert.equal(W.doos['fontanero-kapot'], 'kapot{');    // onleesbaar: melding en kopie
W = start({ fontanero: JSON.stringify({ versie: 1, lessen: {}, dagen: [], kaartjes: { 'oud-kaartje': { trap: 1, op: '2026-01-01' } } }) });
assert.equal(W.aanDeBeurt().length, 0); assert.ok('oud-kaartje' in W.data.kaartjes);

// Lessen kiezen, hervatten en doorgaan
V = start();
assert.equal(V.aanbevolen(), 'de-weg-van-het-water'); assert.equal(V.nummer(LES), 3);
V.onthoud('de-sifon', 4); V.onthoud(LES, 2);
assert.equal(V.bezig(), LES); assert.equal(V.data.halverwege['de-sifon'], 4);  // beide lessen onthouden hun plek
V.lesKlaar(LES);
assert.equal(V.bezig(), undefined); assert.ok(!(LES in V.data.halverwege)); assert.equal(V.data.halverwege['de-sifon'], 4);
V.lesKlaar('de-weg-van-het-water'); V.lesKlaar('de-sifon');
assert.equal(V.aanbevolen(), 'ontluchten-of-beluchten');                    // slaat les 3 over, die is klaar
W = start({ fontanero: JSON.stringify({ versie: 1, lessen: {}, dagen: [], kaartjes: {}, bezig: { les: LES, stap: 5 } }) });
assert.equal(W.data.halverwege[LES], 5);                                    // oude voortgang gaat mee
W = start({ fontanero: JSON.stringify({ versie: 1, lessen: {}, dagen: [], kaartjes: {}, bezig: { les: 'bestaat-niet', stap: 5 } }) });
assert.equal(W.bezig(), undefined);

// Elke tekening moet te maken zijn, zonder ontbrekende waarden
const { INHOUD, TEKENING } = V.alles, svgs = [];
const teken = b => { const [n, v] = b.split(':'); assert.ok(TEKENING[n], 'tekening ontbreekt: ' + b); svgs.push([b, TEKENING[n](v)]); };
for (const l of Object.values(INHOUD.lessen)) for (const s of l.stappen) {
  if (s.soort === 'route') s.delen.forEach((_, i) => svgs.push(['route ' + i, TEKENING[s.beeld](i)]));
  else for (const b of [s.beeld, s.zonder?.beeld, s.met?.beeld]) if (b) teken(b);
  if (s.soort === 'zoekfout') for (const k of s.keuzes) assert.ok(svgs.at(-1)[1].includes(`data-keuze="${k.letter}"`));
}
for (const k of Object.values(INHOUD.kaartjes)) svgs.push(['kaartje', TEKENING.kaartje(k.beeld, '#fff')]);
const delen = Object.values(INHOUD.lessen).map(l => l.huis);
svgs.push(['huis', TEKENING.huis()], ['huis vol', TEKENING.huis({ ligt: delen })]);
for (const d of delen) svgs.push([d, TEKENING.huis({ ligt: [d], feest: d })], [d, TEKENING.huis({ volgende: d, les: 'x' })]);
for (const [n, s] of svgs) assert.ok(s.includes('<svg') && !/undefined|NaN|\[object/.test(s), 'fout in tekening ' + n);
console.log('Goed: alle tests geslaagd.');
