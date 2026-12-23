// Les 12. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['de-standleiding'] = {
  huis: 'standleiding',
  startknop: 'Zet de standleiding neer',
  kaartjes: ['stand-haaks', 'stand-voet', 'stand-vrij', 'stand-versleping'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Haakse voet', 'Twee halve bochten'],
      zonder: { beeld: 'voet:haaks', titel: 'Onderaan klapt het water op de bocht.', knop: 'Maak twee halve bochten',
        tekst: '<b>De voet:</b> de plek waar de standleiding overgaat in de liggende buis. Het water stuwt op en perst lucht omhoog, je sifons in.' },
      met: { beeld: 'voet:twee', titel: 'Zo glijdt het water de hoek om.', knop: 'Verder',
        tekst: 'Tussen de twee bochten zit nog een recht stuk buis.' } },

    { soort: 'route', deel: 2, beeld: 'standaan', knop: 'Volgende regel',
      delen: [
        { titel: 'Sluit haaks aan', regel: 'tstand', tekst: 'Het water loopt langs de wand naar beneden. In het midden blijft lucht.' },
        { titel: 'Niet recht tegenover elkaar', regel: 'tegenover', tekst: 'Zet de buizen {tegenover} in hoogte uit elkaar, of neem een dubbel haaks T-stuk.' },
        { titel: 'Wc direct erop: let op de hoogte', regel: 'wcstand', tekst: 'Het water in de wc staat minimaal {wcstand} hoger dan de onderkant van de aansluiting.' },
        { titel: 'Liever geen sprong', regel: 'versleping', tekst: 'Gaat de standleiding opzij? Dat heet een <b>versleping</b>. Houd hem kort en schuin.' }
      ] },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'standmaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['standdik'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'voet', kop: 'Voet met minimaal {voet} ertussen' }, { regel: 'vrijezone', kop: 'Onderaan {vrijezone} niets' }, { regel: 'versleping' }] },

    { soort: 'magdit', deel: 4, beeld: 'wastafelvoet',
      situatie: 'Op de begane grond komt een wastafel. Je sluit hem aan op de standleiding, een halve meter boven de bocht onderaan.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'vrijezone',
        tekst: 'Onderaan blijft minimaal {vrijezone} vrij.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'vrijezone', tekst: 'Sluit de wastafel aan op de liggende buis, minimaal {vrijezone} na de bocht. Of hoger op de standleiding, als dat past.' }] },
      fout: { titel: 'Nee, dit mag niet',
        tekst: 'Je zit te dicht op de bocht.',
        blokken: [{ kop: 'Waarom niet?', regel: 'vrijezone', tekst: 'Vallend water stuwt daar op en geeft druk. Die kan de sifon van de wastafel leegblazen.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'keurstand',
      titel: 'Je keurt een standleiding. Welke plek is fout?',
      keuzes: [
        { letter: 'A', tekst: 'Badkamer haaks erop', uitleg: 'Dat is goed. Op de standleiding sluit je haaks aan.' },
        { letter: 'B', tekst: 'Kort schuin stuk opzij', uitleg: 'Liever niet, maar het mag. Het stuk is kort en de bochten zijn halve bochten.' },
        { letter: 'C', tekst: 'Haakse bocht onderaan', goed: true, regel: 'voet', uitleg: 'Hier horen twee halve bochten, met minimaal {voet} buis ertussen.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Zet de standleiding neer',
      punten: [
        'Op de standleiding sluit je haaks aan.',
        'Onderaan komen twee halve bochten, met minimaal {voet} ertussen.',
        'Onderaan blijft minimaal {vrijezone} vrij, staand en liggend.',
        'Een schuine sprong is maximaal {versleping}.'
      ] },

    { soort: 'klaar', titel: 'Je standleiding staat' }
  ]
};
