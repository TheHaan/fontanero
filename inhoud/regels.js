// Eén lijst met maten en regels. Lessen en tekeningen halen hun maten hieruit.
// Verplicht per regel: titel, uitleg, waarom, anders, bronnen (met soort en plek) en gecontroleerd.
// "maat" alleen invullen als er een getal bij hoort.
INHOUD.regels = {
  waterslot: {
    maat: '50 mm',
    titel: 'Minstens 50 mm',
    uitleg: 'Zo hoog moet het water in de sifon minstens staan. Dat heet het <b>waterslot</b>.',
    waarom: 'Er kan tot 30 mm worden weggezogen en er verdampt wat. Zo houd je reserve.',
    anders: 'er komt rioollucht binnen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 7 en 9' }],
    gecontroleerd: '2026-12-20'
  },
  evendik: {
    titel: 'Overal even dik',
    uitleg: 'De ontspanningsleiding is overal even dik als de standleiding.',
    waarom: 'Er moet veel lucht door de pijp.',
    anders: 'je sifons gaan borrelen.',
    bronnen: [
      { soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22 en 43' },
      { soort: 'Praktijkadvies', bron: 'GM', plek: 'blz. 2' }
    ],
    gecontroleerd: '2026-12-20'
  },
  bovendak: {
    maat: '0,3 m',
    titel: 'Minstens 0,3 m',
    uitleg: 'Zo ver steekt de opening boven het dak uit.',
    waarom: 'Onder meer vanwege sneeuw.',
    anders: 'raakt de opening dicht, dan komt er geen lucht meer bij en kan je sifon weer leegtrekken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-20'
  },
  nietgevel: {
    titel: 'Niet in een gevel',
    uitleg: 'De ontspanningsleiding komt uit op het dak, niet in een gevel.',
    waarom: 'Uit de pijp komt rioollucht. Die mag geen stankhinder geven.',
    anders: 'stank bij een raam of deur.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-20'
  },
  beluchter: {
    titel: 'Een beluchter is alleen een extra',
    uitleg: 'Een beluchter vervangt de pijp door het dak niet.',
    waarom: 'Een beluchter laat alleen lucht naar binnen. Rioollucht kan er niet uit.',
    anders: 'de rioollucht kan nergens heen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 8' }],
    gecontroleerd: '2026-12-20'
  },
  bereikbaar: {
    titel: 'Zorg dat je erbij kunt',
    uitleg: 'Zet een beluchter niet achter een dichte wand.',
    waarom: 'De klep kan vuil worden en gaan lekken.',
    anders: 'je moet de wand openmaken om bij de klep te komen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 8' }],
    gecontroleerd: '2026-12-20'
  },
  borrelen: {
    titel: 'Borrelen? Denk aan lucht',
    uitleg: 'Borrelen wijst vaak op een probleem met de beluchting.',
    waarom: 'Kan er geen lucht van boven komen, dan komt ze door je sifon.',
    anders: 'zoek je alleen bij de wastafel, dan blijft de oorzaak zitten.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 43' }],
    gecontroleerd: '2026-12-20'
  },
  wetnieuw: {
    titel: 'Helemaal nieuwe riolering',
    uitleg: 'De capaciteit en de uitmonding van de ontspanningsleiding voldoen aan de norm NEN 3215.',
    waarom: 'Afvalwater moet weg zonder schade voor de gezondheid (Bbl art. 3.111 en 4.204).',
    anders: 'je werk voldoet niet aan de bouwregels.',
    bronnen: [{ soort: 'Wettelijke eis', bron: 'BBL', plek: 'art. 4.205 en 5.4' }],
    gecontroleerd: '2026-12-20'
  },
  wetverbouw: {
    titel: 'Verbouwing',
    uitleg: 'Wat je verandert, mag niet slechter worden dan het volgens de regels al was. Haal een goede ontluchting dus niet zomaar weg.',
    waarom: 'Afvalwater moet weg zonder schade voor de gezondheid (Bbl art. 3.111 en 4.204).',
    anders: 'je werk voldoet niet aan de bouwregels. Bij twijfel beslist de gemeente.',
    bronnen: [{ soort: 'Wettelijke eis', bron: 'BBL', plek: 'art. 5.4 en 5.5' }],
    gecontroleerd: '2026-12-20'
  },
  wetbestaand: {
    maat: '5 minuten',
    titel: 'Bestaand, je verandert niets',
    uitleg: 'De afvoer is dicht voor lucht en water, en elk toestel kan binnen 5 minuten leeg zijn.',
    waarom: 'Afvalwater moet weg zonder schade voor de gezondheid (Bbl art. 3.111 en 4.204).',
    anders: 'de afvoer voldoet niet aan de bouwregels.',
    bronnen: [{ soort: 'Wettelijke eis', bron: 'BBL', plek: 'art. 3.112' }],
    gecontroleerd: '2026-12-20'
  }
};
