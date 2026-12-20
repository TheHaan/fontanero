// Les 8. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['een-toestel-een-leiding'] = {
  huis: 'badafvoer',
  startknop: 'Sluit het bad aan',
  kaartjes: ['toestel-lengte', 'toestel-staand', 'toestel-plat'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Lang staand stuk', 'Kort staand stuk'],
      zonder: { beeld: 'zelfzuig:lang', titel: 'Deze leiding zuigt zijn eigen sifon leeg.', knop: 'Maak het korter',
        tekst: '<b>Staand stuk:</b> het rechtopstaande deel van de toestelleiding. Valt er veel water in, dan trekt dat de sifon leeg.' },
      met: { beeld: 'zelfzuig:kort', titel: 'Nu blijft het water staan.', knop: 'Verder',
        tekst: 'Een kort staand stuk is juist goed. Het voert snel af en houdt vuil uit de sifon.' } },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'toestelmaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['geenstaand'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'toestellengte' }, { regel: 'staandstuk' }, { regel: 'dunner' }],
      klein: 'Bij een wastafel mag de muurbuis dan {muur40} zijn in plaats van {buis50}. Bij een bad of gootsteen {muur50} in plaats van {buis75}.' },

    { soort: 'magdit', deel: 4, beeld: 'verwastafel',
      situatie: 'Een wastafel komt op vijf meter van de standleiding. Het stuk dat te lang is voor een toestelleiding, leg jij volgens de regels van een verzamelleiding.',
      mag: true,
      goed: { titel: 'Klopt, dit mag', regel: 'toestellengte',
        tekst: 'De eerste {toestellengte} is toestelleiding. Daarna gelden andere regels.',
        blokken: [{ kop: 'Let op de bochten', regel: 'bocht45', tekst: 'In het stuk daarna zijn bochten maximaal {bocht45}. Let ook op het afschot.' }] },
      fout: { titel: 'Toch wel, dit mag',
        tekst: 'De leiding mag langer zijn, als je voor de rest andere regels volgt.',
        blokken: [{ kop: 'Zo werkt het', regel: 'toestellengte', tekst: 'Tot {toestellengte} is het een toestelleiding. Wat langer is, behandel je als verzamelleiding.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kiestoestel', goedzin: 'Goed ontworpen.',
      titel: 'Jij ontwerpt. Hoe sluit je de wastafel aan op de standleiding?',
      keuzes: [
        { letter: 'A', tekst: 'Plat, zonder staand stuk', uitleg: 'Dan kan vuil uit de standleiding in je leiding en sifon komen.' },
        { letter: 'B', tekst: 'Met een kort staand stuk', goed: true, regel: 'staandstuk', uitleg: 'Het voert goed af en blijft onder de {staandstuk}.' },
        { letter: 'C', tekst: 'Met een staand stuk van twee meter', uitleg: 'Dat is te lang. Het vallende water trekt de sifon leeg.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 3 punten komen morgen terug als kaartjes.', knop: 'Sluit het bad aan',
      punten: [
        'Een toestelleiding is maximaal {toestellengte}, gemeten vanaf de sifon.',
        'Het staande stuk is maximaal {staandstuk}.',
        'Sluit een toestel niet plat op de standleiding aan.'
      ] },

    { soort: 'klaar', titel: 'Je bad is aangesloten' }
  ]
};
