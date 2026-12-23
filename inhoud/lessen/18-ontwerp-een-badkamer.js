// Les 18. Uitleg over de opbouw van een les staat in les 3.
// Het ontwerp is een rij keuzes. De tekening 'ontwerp' groeit mee.
INHOUD.lessen['ontwerp-een-badkamer'] = {
  huis: 'badkamer2',
  startknop: 'Ontwerp je badkamer',
  kaartjes: ['ontwerp-tegenover'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'zoekfout', deel: 2, beeld: 'ontwerp:1', goedzin: 'Goed ontworpen.',
      titel: 'Keuze 1. Waar zet je de wc?',
      keuzes: [
        { letter: 'A', tekst: 'Vlak bij de standleiding', uitleg: 'Dan zitten de douche en de wastafel vóór de wc. Het water van de wc kan hun buis in stromen.' },
        { letter: 'B', tekst: 'In het midden', uitleg: 'Dan zit er nog steeds een ander toestel vóór de wc.' },
        { letter: 'C', tekst: 'Het verst weg', goed: true, regel: 'nawc', uitleg: 'De wc zit vooraan. De douche komt minimaal {nawc} erna.' }
      ] },

    { soort: 'zoekfout', deel: 2, beeld: 'ontwerp:2', goedzin: 'Goed ontworpen.',
      titel: 'Keuze 2. De afvoer van de wc is {wc90}. Hoe dik wordt de buis?',
      keuzes: [
        { letter: 'A', tekst: '{verz75}, dat past beter in de vloer', uitleg: 'Te dun. Achter een wc is de buis minimaal {verzwc}.' },
        { letter: 'B', tekst: 'Overal {verzwc}', goed: true, regel: 'verzwc', uitleg: 'Dat is genoeg voor deze drie toestellen samen.' },
        { letter: 'C', tekst: 'Eerst {verzwc}, na de douche {verz75}', uitleg: 'Een afvoer wordt met het water mee nooit dunner.' }
      ] },

    { soort: 'zoekfout', deel: 3, beeld: 'ontwerp:3', goedzin: 'Goed ontworpen.',
      titel: 'Keuze 3. Hoe leg je de buis?',
      keuzes: [
        { letter: 'A', tekst: 'Vlak', uitleg: 'Dan blijft het vuil liggen. De buis moet minimaal {afschotmin} aflopen.' },
        { letter: 'B', tekst: 'Drie centimeter lager aan het eind', goed: true, regel: 'afschot', uitleg: 'Drie meter buis met {afschot} afschot.' },
        { letter: 'C', tekst: 'Dertig centimeter lager aan het eind', uitleg: 'Veel te steil. Maximaal is {afschotmax}.' }
      ] },

    { soort: 'zoekfout', deel: 3, beeld: 'ontwerp:4', goedzin: 'Goed ontworpen.',
      titel: 'Keuze 4. De oude badkamer zit op dezelfde hoogte. Hoe sluit je aan?',
      keuzes: [
        { letter: 'A', tekst: 'Schuin van boven', uitleg: 'Op de standleiding sluit je haaks aan. Schuin kan het water de standleiding eerder afsluiten.' },
        { letter: 'B', tekst: 'Met een dubbel haaks T-stuk', goed: true, regel: 'tegenover', uitleg: 'Zo mogen twee buizen wel tegenover elkaar uitkomen.' },
        { letter: 'C', tekst: 'Met twee losse aansluitingen', uitleg: 'Recht tegenover elkaar spoelt het water van de ene buis in de andere. Dan is {tegenover} hoogteverschil nodig.' }
      ] },

    { soort: 'zoekfout', deel: 4, beeld: 'ontwerp:5', goedzin: 'Goed ontworpen.',
      titel: 'Keuze 5. Hoe krijgt de standleiding lucht?',
      keuzes: [
        { letter: 'A', tekst: 'Door de zijgevel', uitleg: 'Dat mag niet. De pijp gaat door het dak.' },
        { letter: 'B', tekst: 'Alleen een beluchter op zolder', uitleg: 'Een beluchter is alleen een extra. Er kan geen rioollucht uit.' },
        { letter: 'C', tekst: 'Open door het dak', goed: true, regel: 'evendik', uitleg: 'Overal even dik als de standleiding, en minimaal {bovendak} boven het dak uit.' }
      ] },

    { soort: 'maten', deel: 5, titel: 'Dit is jouw ontwerp', beeld: 'ontwerp:klaar', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['sifonbereikbaar'] },

    { soort: 'onthouden', deel: 5, titel: 'Zo begin je elk ontwerp', klein: 'Er komt morgen één kaartje bij.', knop: 'Bouw je badkamer',
      punten: [
        'Eerst de plaats: de wc vooraan.',
        'Dan de dikte: met het water mee nooit dunner.',
        'Dan het afschot: {afschot}.',
        'Dan de standleiding: haaks, en niet recht tegenover een andere buis.',
        'Als laatste de lucht: open door het dak.'
      ] },

    { soort: 'klaar', titel: 'Jouw badkamer is gebouwd', tekst: 'De slaapkamer is nu een tweede badkamer.' }
  ]
};
