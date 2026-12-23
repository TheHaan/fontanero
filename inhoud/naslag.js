// De naslag: welke maten onder welk onderwerp staan. De maten zelf staan in regels.js.
// Per item: titel, beeld, woorden (om op te zoeken) en regels met [naam, regel]. De eerste regel is de grote maat.
// onbekend: hiervoor is geen goede bron gevonden. Zet daar nooit een getal bij.
INHOUD.naslag = {
  Afvoer: { uitleg: 'Hoe dik is de afvoer? Maten zijn de buitenkant van de buis.', items: [
    { titel: 'Wastafel of fontein', beeld: 'wastafel', woorden: 'lavabo handwasbak bidet', regels: [['Toestelleiding', 'buis50'], ['Muurbuis, korte leiding', 'muur40'], ['Dunner mag bij maximaal', 'dunner'], ['Sifon', 'sifon32'], ['Water in de sifon', 'waterslot']] },
    { titel: 'Inloopdouche', beeld: 'douche', woorden: 'douche zonder opstand doucheplaats', regels: [['Toestelleiding', 'buis50'], ['Muur- of vloerbuis, korte leiding', 'muur40'], ['Dunner mag bij maximaal', 'dunner'], ['Sifon', 'sifon32'], ['Met een losse vloerput', 'vloerput']] },
    { titel: 'Douchebak', beeld: 'douche', woorden: 'douche met opstand', regels: [['Toestelleiding', 'buis75'], ['Muur- of vloerbuis, korte leiding', 'muur50'], ['Dunner mag bij maximaal', 'dunner'], ['Sifon', 'sifon40']] },
    { titel: 'Bad', beeld: 'bad', woorden: 'badkuip ligbad', regels: [['Toestelleiding', 'buis75'], ['Muur- of vloerbuis, korte leiding', 'muur50'], ['Dunner mag bij maximaal', 'dunner'], ['Sifon', 'sifon40']] },
    { titel: 'Wc, 7 liter of meer', beeld: 'wc', woorden: 'toilet closet', regels: [['Hele leiding', 'wc110']] },
    { titel: 'Wc, 6 tot 7 liter', beeld: 'wc', woorden: 'toilet closet', regels: [['Hele leiding', 'wc90']], onbekend: ['Wc onder 6 liter'] },
    { titel: 'Gootsteen', beeld: 'gootsteen', woorden: 'keuken spoelbak aanrecht', regels: [['Toestelleiding', 'buis75'], ['Muurbuis, korte leiding', 'muur50'], ['Dunner mag bij maximaal', 'dunner'], ['Sifon', 'sifon40']] },
    { titel: 'Vaatwasser', beeld: 'vaatwasser', woorden: 'keuken afwasmachine vaatwasmachine', regels: [['Toestelleiding', 'buis75'], ['Muurbuis, korte leiding', 'muur50'], ['Dunner mag bij maximaal', 'dunner'], ['Sifon', 'sifon40']] },
    { titel: 'Wasmachine', beeld: 'wasmachine', woorden: 'wasautomaat', regels: [['Toestelleiding', 'buis75'], ['Muurbuis, korte leiding', 'muur50'], ['Dunner mag bij maximaal', 'dunner'], ['Sifon', 'sifon40']] },
    { titel: 'Vloerput', beeld: 'put', woorden: 'doucheput schrobput putje', regels: [['Hangt af van de put', 'vloerput']] },
    { titel: 'Verzamelleiding', beeld: 'liggend', woorden: 'meer toestellen basisafvoer berekenen', regels: [['Tel de toestellen op', 'verzameldik'], ['Samen tot 1', 'verz50'], ['Met bad of keuken, pvc', 'verz75'], ['Na een wc minimaal', 'verzwc'], ['Verderop dunner?', 'nooitdunner'], ['Verloopstuk', 'verloop']] },
    { titel: 'Standleiding', beeld: 'staand', woorden: 'ontspanningsleiding basisafvoer berekenen', regels: [['Tel de toestellen op', 'standdik'], ['Ontspanningsleiding', 'evendik']] },
    { titel: 'Regenpijp en goot', beeld: 'dak', woorden: 'regenwater dakgoot hemelwater hwa zink mastgoot bakgoot tapeind', regels: [['Pijp van 80 mm', 'regen80'], ['Twee pijpen vanaf', 'regentwee'], ['Goot per pijp maximaal', 'gootlang'], ['Koper en zink', 'koperzink'], ['Samen met vuil water?', 'regenbuiten']] },
    { titel: 'Buitenleiding', beeld: 'liggend', woorden: 'tuin erfgrens riool straat gemengd gescheiden huisaansluiting', regels: [['Vraag het de gemeente', 'buitendik'], ['Welke kleur?', 'stelsel'], ['Regenpijp in de grond?', 'geenregenpijp']] }
  ] },
  Afschot: { uitleg: 'Hoe schuin en hoe lang mag een buis zijn?', items: [
    { titel: 'Afschot', beeld: 'liggend', woorden: 'verval helling schuin 1:100 1:50 1:200', regels: [['Gewoon', 'afschot'], ['Minimaal', 'afschotmin'], ['Maximaal', 'afschotmax']] },
    { titel: 'Toestelleiding', beeld: 'wastafel', woorden: 'lengte lang muurbuis', regels: [['Maximale lengte', 'toestellengte'], ['Staand stuk', 'staandstuk'], ['Muurbuis', 'muurstuk'], ['Plat op de standleiding?', 'geenstaand']] },
    { titel: 'Lange leiding met een wc', beeld: 'wc', woorden: 'toilet lengte verzamelleiding', regels: [['Hangt af van het afschot', 'wclang']] },
    { titel: 'Lange leiding van een keuken', beeld: 'gootsteen', woorden: 'lengte keukenblok', regels: [['Maximale lengte', 'keukenlang']] },
    { titel: 'Zinken goot', beeld: 'dak', woorden: 'dakgoot regenwater verval', regels: [['Naar de regenpijp', 'gootafschot']] },
    { titel: 'Buitenleiding die terugloopt', beeld: 'liggend', woorden: 'tegenschot zakken verzakking tuin', regels: [['Opnieuw leggen na', 'tegenschot']] }
  ] },
  Afstanden: { uitleg: 'Hoeveel ruimte moet ertussen?', items: [
    { titel: 'Tussen twee aansluitingen', beeld: 'liggend', woorden: 'verzamelleiding t-stuk 5d', regels: [['Minimaal', 'vijfd']] },
    { titel: 'Na een wc', beeld: 'wc', woorden: 'toilet volgorde bocht', regels: [['Niets anders aansluiten', 'nawc'], ['Geen bocht', 'wcbocht']] },
    { titel: 'Vóór een douche', beeld: 'douche', woorden: 'volgorde wasmachine vaatwasser wc', regels: [['Geen wc of machine', 'voordouche']] },
    { titel: 'Bochten en T-stukken', beeld: 'liggend', woorden: 'hoek bocht verzamelleiding', regels: [['Maximaal', 'bocht45'], ['Van bovenaf, buis minimaal', 'bovenop'], ['Haakse bocht', 'bocht90'], ['Op de standleiding', 'tstand']] },
    { titel: 'Beugels en uitzetten', beeld: 'liggend', woorden: 'pvc ophangen beugelafstand expansie krimp lijmen manchet', regels: [['Liggende buis', 'beugel'], ['Staande buis', 'beugelstaand'], ['Uitzetten bij 10 m', 'expansie'], ['Expansiemof', 'expansiemof'], ['Lijmen onder', 'lijmkou'], ['In de grond', 'manchetgrond']] },
    { titel: 'Onderaan de standleiding', beeld: 'staand', woorden: 'voet bocht aansluitvrije zone', regels: [['Stuk tussen twee bochten', 'voet'], ['Niets aansluiten', 'vrijezone']] },
    { titel: 'Langs de standleiding', beeld: 'staand', woorden: 'versleping sprong tegenover elkaar verspringen', regels: [['Tussen links en rechts', 'tegenover'], ['Schuin stuk maximaal', 'versleping']] },
    { titel: 'Wc op de standleiding', beeld: 'wc', woorden: 'toilet waterslot', regels: [['Water hoger dan de aansluiting', 'wcstand']] },
    { titel: 'Door het dak', beeld: 'dak', woorden: 'ontluchting ontspanningsleiding beluchter kap raam terras', regels: [['Boven het dak', 'bovendak'], ['Tot terras of raam', 'zesmeter'], ['Beluchter', 'beluchter']], onbekend: ['Afstand tot een dakraam in hetzelfde dak'] },
    { titel: 'Ontstoppingsstuk', beeld: 'put', woorden: 'verstopping deksel putje erfgrens veer', regels: [['Lange buis: elke', 'ontstoptien'], ['Ook bij de gevel vanaf', 'ontstopgevel'], ['Deksel tot de buis', 'dekselver'], ['Altijd', 'ontstopgrens'], ['In de grond', 'klemdeksel'], ['Droog of vol?', 'ontstopvol']] },
    { titel: 'Regenpijp aan de muur', beeld: 'dak', woorden: 'dakgoot zink pvc beugel tapeind overloop ontlastconstructie stankafsluiter', regels: [['Beugels', 'pijpbeugel'], ['Uitloop in de pijp', 'tapeind'], ['Ruimte onder de goot', 'pijpruimte'], ['Overloop, lager dan toestellen', 'ontlast'], ['Water in de sifon', 'regenslot']] },
    { titel: 'Buis in de tuin', beeld: 'liggend', woorden: 'graven diepte vorst gevel fundering pendelstuk zakken klic', regels: [['Grond erop', 'dekking'], ['Uit de fundering', 'gevelsteek'], ['Pendelstuk vangt op', 'pendel'], ['Melden vóór machinaal graven', 'klic'], ['Gat bij een reparatie', 'reparatie']], onbekend: ['Dikte van het zandbed onder pvc'] },
    { titel: 'Gietijzer of gres', beeld: 'staand', woorden: 'oud werk oude buis overgang koppeling fernco keramisch asbest', regels: [['Gewicht gietijzer 110 mm', 'ijzersteun'], ['Koppeling kiezen', 'koppeling'], ['Gres afkorten', 'gresstof'], ['Twijfel?', 'asbest']], onbekend: ['Herkennen aan kleur of bouwjaar'] }
  ] },
  Hoogtes: { uitleg: 'Er is geen vaste norm gevonden. Kijk altijd in de tekening van jouw product.', items: [
    { titel: 'Wastafel', beeld: 'wastafel', woorden: 'lavabo hoogte kraan water afvoer', regels: [['Afvoer, vuistregel', 'hwtafvoerv'], ['Kranen, vuistregel', 'hwtwaterv'], ['Afvoer, voorbeeld INK', 'hwtafvoer'], ['Kranen, voorbeeld INK', 'hwtwater'], ['Bovenkant, voorbeeld INK', 'hwtrand']] },
    { titel: 'Fontein', beeld: 'wastafelkaal', woorden: 'handwasbak toilet wc hoogte kraan water afvoer', regels: [['Afvoer, vuistregel', 'hfonafvoer'], ['Kraan, vuistregel', 'hfonwater'], ['Bovenkant, vuistregel', 'hfonrand']] },
    { titel: 'Hangende wc', beeld: 'wc', woorden: 'toilet duofix inbouwreservoir hoogte water afvoer zithoogte', regels: [['Afvoer, voorbeeld Geberit', 'hwcafvoer'], ['Bovenkant pot, voorbeeld Geberit', 'hwcrand'], ['Water, vuistregel', 'hwcwater']] },
    { titel: 'Staande wc', beeld: 'wc', woorden: 'toilet duoblok pk hoogte water afvoer', regels: [['Afvoer, vuistregel', 'hstaand'], ['Kraan, vuistregel', 'hstaandwater']] },
    { titel: 'Douche', beeld: 'douche', woorden: 'hoogte kraan water mengkraan douchekop', regels: [['Kraan, vuistregel', 'hdouche'], ['Vaste douchekop, vuistregel', 'hdouchekop']] },
    { titel: 'Bad', beeld: 'bad', woorden: 'hoogte kraan water afvoer mengkraan', regels: [['Kraan boven de rand, vuistregel', 'hbad']], onbekend: ['Hoogte van de afvoer'] },
    { titel: 'Gootsteen', beeld: 'gootsteen', woorden: 'keuken spoelbak hoogte kraan water afvoer', regels: [['Afvoer en water, vuistregel', 'hkeukv'], ['Afvoer, voorbeeld Nuva', 'hkeukafvoer'], ['Water, voorbeeld Nuva', 'hkeukwater']] },
    { titel: 'Vaatwasser', beeld: 'vaatwasser', woorden: 'keuken afwasmachine hoogte kraan water afvoer', regels: [['Afvoer, vuistregel', 'hvaatv'], ['Afvoer, voorbeeld Nuva', 'hvaatafvoer'], ['Water, voorbeeld Nuva', 'hvaatwater']] },
    { titel: 'Wasmachine', beeld: 'wasmachine', woorden: 'wasautomaat hoogte kraan water afvoer', regels: [['Afvoer, voorbeeld Electrolux', 'hwas'], ['Afvoer, voorbeeld Miele: maximaal', 'hwasmax']], onbekend: ['Hoogte van de kraan'] }
  ] }
};

// Zonder zoektekst: het gekozen onderwerp. Met zoektekst: alles waarin elk woord voorkomt.
const kaal = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['"(),]/g, ' ');
const NASLAG = Object.entries(INHOUD.naslag).flatMap(([groep, g]) => g.items.map((i, n) => ({ ...i, groep, id: groep + n,
  doorzoek: ' ' + kaal([groep, i.titel, i.woorden, ...(i.onbekend || []), ...i.regels.flatMap(([naam, r]) => [naam, INHOUD.regels[r].maat || ''])].join(' ')) })));
// Korte woorden en getallen moeten vooraan een woord staan, zodat "bad" geen onzin vindt.
const zoekNaslag = (zoek, groep) => {
  const woorden = kaal(zoek).split(/\s+/).filter(Boolean);
  if (!woorden.length) return NASLAG.filter(i => i.groep === groep);
  return NASLAG.filter(i => woorden.every(w => i.doorzoek.includes((w.length < 4 || /^\d/.test(w) ? ' ' : '') + w)));
};
