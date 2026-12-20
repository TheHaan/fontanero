// Les 7. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['welke-buis'] = {
  huis: 'aansluitpunten',
  startknop: 'Zet de aansluitpunten',
  kaartjes: ['buis-wastafel', 'buis-bad', 'buis-wc'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'route', deel: 2, beeld: 'maatbuis', knop: 'Dikkere buis',
      delen: [
        { titel: 'Weinig water: {buis50}', regel: 'buis50', tekst: 'Voor een wastafel, fontein of inloopdouche. De maat is altijd de buitenkant van de buis.' },
        { titel: 'Meer water: {buis75}', regel: 'buis75', tekst: 'Voor een gootsteen, vaatwasser, wasmachine, bad of douchebak. Dit is de maat voor pvc.' },
        { titel: 'Wc: {wc90} of {wc110}', regel: 'wc110', tekst: 'Dat hangt af van hoeveel water de wc per keer spoelt. Kijk in de handleiding van het reservoir.' }
      ] },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'buismaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['nooitdunner'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'buis75', kop: 'Niet te dun' }, { regel: 'wc90', kop: 'Een wc krijgt een dikke buis' }],
      klein: '<b>Let op:</b> Wavin spreekt zichzelf tegen over de wc. De tabel op blz. 13 klopt niet met die op blz. 15. De app volgt blz. 15. <b>NIET BEVESTIGD:</b> de maat voor een wc die met minder dan zes liter spoelt.' },

    { soort: 'magdit', deel: 4, beeld: 'wcoud',
      situatie: 'Nieuwe wc. Volgens de handleiding spoelt hij met zes liter. Jij legt een afvoer van {wc90}.',
      woord: 'De hele leiding is even dik, ook het stuk in de muur.',
      mag: true,
      goed: { titel: 'Klopt, dit mag', regel: 'wc90',
        tekst: 'Bij een wc van zes tot zeven liter is {wc90} genoeg.',
        blokken: [{ kop: 'En bij meer water?', regel: 'wc110', tekst: 'Spoelt de wc met zeven liter of meer? Dan wordt het {wc110}.' }] },
      fout: { titel: 'Toch wel, dit mag',
        tekst: 'Veel mensen leggen altijd {wc110}. Dat is hier niet nodig.',
        blokken: [{ kop: 'Kijk naar het water', regel: 'wc90', tekst: 'Zes tot zeven liter: {wc90}. Zeven liter of meer: {wc110}.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'keurbuis',
      titel: 'Drie toestellen, elk met een eigen pvc-leiding. Waar zit de fout?',
      keuzes: [
        { letter: 'A', tekst: 'Wastafel op {buis50}', uitleg: 'Die leiding is goed. Een wastafel loost weinig water.' },
        { letter: 'B', tekst: 'Douchebak op {buis50}', goed: true, regel: 'buis75', uitleg: 'Een douchebak hoort op {buis75}. Alleen een inloopdouche zonder rand mag op {buis50}.' },
        { letter: 'C', tekst: 'Wc op {wc110}', uitleg: 'Die leiding is goed. Dikker dan nodig is hier niet de fout.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 3 punten komen morgen terug als kaartjes.', knop: 'Zet de aansluitpunten',
      punten: [
        'Wastafel, fontein en inloopdouche: {buis50}.',
        'Keuken, wasmachine, bad en douchebak: {buis75} in pvc.',
        'Wc: {wc90} of {wc110}. Kijk hoeveel water hij spoelt.'
      ] },

    { soort: 'klaar', titel: 'Je aansluitpunten zitten erin' }
  ]
};
