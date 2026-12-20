// Les 9. Uitleg over de opbouw van een les staat in les 3.
// De wc staat in elke tekening vooraan: vóór een wc mag alleen een andere wc (regel nawc).
INHOUD.lessen['meer-toestellen'] = {
  huis: 'verzamelleiding',
  startknop: 'Leg de verzamelleiding',
  kaartjes: ['verzamel-optellen', 'verzamel-na-wc', 'verzamel-dunner', 'verzamel-verloop'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'route', deel: 2, beeld: 'optel', knop: 'Nog een toestel',
      delen: [
        { titel: 'Samen 1: {verz50}', regel: 'verz50', tekst: 'Elk toestel heeft een getal. Een wastafel en een inloopdouche zijn elk 0,5. Je telt ze op.' },
        { titel: 'Er komt een bad bij: {verz75}', regel: 'verz75', tekst: 'Alleen het stuk ná het bad wordt dikker. Je kijkt dus per stuk buis.' },
        { titel: 'Met een wc: {verzwc}', regel: 'verzwc', tekst: 'De wc komt vooraan, het verst van de standleiding. De hele buis erna is dan dik genoeg voor de wc.' }
      ] },

    { soort: 'vergelijk', deel: 3, knoppen: ['Midden gelijk', 'Bovenkant gelijk'],
      zonder: { beeld: 'verloop:midden', titel: 'Hier stroomt water terug.', knop: 'Leg de bovenkant gelijk',
        tekst: '<b>Verloopstuk:</b> hiermee ga je van een dunne naar een dikke buis.' },
      met: { beeld: 'verloop:boven', titel: 'Nu kan de lucht erlangs.', knop: 'Verder',
        tekst: 'Dit heet een <b>excentrisch verloopstuk</b>. De bovenkant van beide buizen ligt even hoog.' } },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'basisafvoer' }, { regel: 'nooitdunner' }, { regel: 'verloop' }],
      klein: 'De getallen van alle toestellen en de optelgrenzen staan in de naslag, onder Afvoer bij Verzamelleiding. De grenzen zijn zelf uitgerekend met de formule van Wavin.' },

    { soort: 'magdit', deel: 4, beeld: 'keukenblok',
      situatie: 'In de keuken sluit je de gootsteen en de vaatwasser samen aan op één korte pvc-buis van {verz75}.',
      woord: 'De buis ligt op gewoon afschot.',
      mag: true,
      goed: { titel: 'Klopt, dit mag', regel: 'verz75',
        tekst: 'Samen zijn ze 1,5. Dat past ruim op {verz75}.',
        blokken: [{ kop: 'Hoe lang mag hij zijn?', regel: 'keukenlang', tekst: 'Voor één keukenblok noemt Wavin maximaal {keukenlang}, bij het kleinste afschot.' }] },
      fout: { titel: 'Toch wel, dit mag',
        tekst: 'Twee toestellen betekent niet altijd een dikkere buis.',
        blokken: [{ kop: 'Reken maar na', regel: 'verz75', tekst: 'De gootsteen en de vaatwasser zijn elk 0,75. Samen is dat 1,5. Dat past ruim op {verz75}.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'keurverzamel',
      titel: 'Wc, bad en wastafel op één buis. Welk stuk is fout?',
      keuzes: [
        { letter: 'A', tekst: 'Na de wc: {verzwc}', uitleg: 'Dat stuk is goed. Na een wc is de buis minimaal {verzwc}.' },
        { letter: 'B', tekst: 'Na het bad: {verzwc}', uitleg: 'Dat stuk is goed. Samen is het nog lang niet te veel.' },
        { letter: 'C', tekst: 'Na de wastafel: {verz75}', goed: true, regel: 'nooitdunner', uitleg: 'Hier wordt de buis dunner. Dat mag nooit. Ook dit stuk moet {verzwc} zijn.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Leg de verzamelleiding',
      punten: [
        'Tel de getallen van de toestellen op. Zo weet je hoe dik de buis wordt.',
        'Na een wc is de buis altijd minimaal {verzwc}.',
        'Een afvoer wordt nooit dunner in de richting van het water.',
        'Bij een dikkere buis ligt de bovenkant gelijk.'
      ] },

    { soort: 'klaar', titel: 'Je verzamelleiding ligt erin' }
  ]
};
