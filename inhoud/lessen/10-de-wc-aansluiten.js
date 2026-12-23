// Les 10. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['de-wc-aansluiten'] = {
  huis: 'wcafvoer',
  startknop: 'Sluit de wc aan',
  kaartjes: ['wc-volgorde', 'wc-afstand', 'wc-bocht', 'wc-douche'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Wastafel vooraan', 'Wc vooraan'],
      zonder: { beeld: 'wcvolgorde:voor', titel: 'De wc duwt water de verkeerde kant op.', knop: 'Zet de wc vooraan',
        tekst: 'Een wc loost veel water in één keer. Een deel stroomt terug, de buis van de wastafel in.' },
      met: { beeld: 'wcvolgorde:na', titel: 'Nu kan het water maar één kant op.', knop: 'Verder',
        tekst: '<b>Vooraan</b> is het verst van de standleiding. Daar begint het water.' } },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'wcmaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['voordouche'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'nawc', kop: 'Na een wc minimaal {nawc} niets' }, { regel: 'wcbocht', kop: 'Na een wc minimaal {wcbocht} recht' }] },

    { soort: 'magdit', deel: 4, beeld: 'wcbalk',
      situatie: 'Vlak na de wc staat een paal in de weg. Je zet meteen een bocht in de liggende buis.',
      woord: 'Het is een wc die naar beneden loost.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'wcbocht',
        tekst: 'De eerste {wcbocht} na de wc blijft recht.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'wcbocht', tekst: 'Kies een andere route, zodat de buis eerst {wcbocht} recht loopt. Daarna mag er een bocht van {bocht45} in.' }] },
      fout: { titel: 'Nee, dit mag niet',
        tekst: 'De bocht zit te dicht op de wc.',
        blokken: [{ kop: 'Waarom niet?', regel: 'wcbocht', tekst: 'Het water moet eerst rustig stromen. In een bocht vlak na de wc stuwt het op.' }] } },

    { soort: 'magdit', deel: 4, beeld: 'tweewc',
      situatie: 'Aan beide kanten van een muur komt een wc. Je sluit ze allebei aan op dezelfde buis.',
      woord: 'De buis is dik genoeg en ligt op afschot.',
      mag: true,
      goed: { titel: 'Klopt, dit mag', regel: 'nawc',
        tekst: 'Vóór een wc mag alleen een andere wc.',
        blokken: [{ kop: 'En de rest?', regel: 'nawc', tekst: 'Een wastafel of douche komt pas na de laatste wc, minimaal {nawc} verder.' }] },
      fout: { titel: 'Toch wel, dit mag',
        tekst: 'Wc\'s mogen wel achter elkaar op één buis.',
        blokken: [{ kop: 'Alleen wc\'s', regel: 'nawc', tekst: 'Een ander toestel mag niet vóór een wc. Dat komt minimaal {nawc} erna.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kieswc', goedzin: 'Goed ontworpen.',
      titel: 'Jij ontwerpt. Waar sluit je de douche aan?',
      keuzes: [
        { letter: 'A', tekst: 'Vóór de wc', uitleg: 'Daar kan het water van de wc de douche in stromen.' },
        { letter: 'B', tekst: 'Vlak na de wc', uitleg: 'Te dichtbij. Tussen een wc en een douche komt minimaal {voordouche}.' },
        { letter: 'C', tekst: 'Twee meter na de wc', goed: true, regel: 'voordouche', uitleg: 'Dat is ruim meer dan {voordouche}. Het water stroomt daar weer rustig.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze punten komen morgen terug als kaartjes.', knop: 'Sluit de wc aan',
      punten: [
        'De wc zit vooraan, het verst van de standleiding.',
        'Na een wc komt minimaal {nawc} niets anders.',
        'De eerste {wcbocht} na een wc is recht.',
        'Houd een wc, wasmachine en vaatwasser minimaal {voordouche} vóór een douche weg.'
      ] },

    { soort: 'klaar', titel: 'Je wc is aangesloten' }
  ]
};
