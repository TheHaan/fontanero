// Test de rekenregels van voortgang.js. Draai met: node test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const lees = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const code = ['inhoud/bronnen.js', 'inhoud/regels.js', 'inhoud/kaartjes.js', 'inhoud/lessen/03-waarom-borrelt-de-wastafel.js', 'voortgang.js'].map(lees).join('\n') + '\n;V';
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
console.log('Goed: alle tests geslaagd.');
