// Les 19. Uitleg over de opbouw van een les staat in les 3.
// 'keuring' is een tekening met genummerde plekken. Een plek met fout: true is een echte fout.
INHOUD.lessen['de-grote-keuring'] = {
  huis: 'water',
  startknop: 'Begin de keuring',
  kaartjes: [],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'keuring', deel: 2, beeld: 'keuring:binnen', titel: 'In dit huis zitten drie fouten. Vind ze.',
      plekken: [
        { nr: 1, tekst: 'Pijp boven het dak', regel: 'bovendak', uitleg: 'De pijp is open, overal even dik en steekt boven het dak uit.' },
        { nr: 2, tekst: 'Wastafel vóór de wc', fout: true, regel: 'nawc', uitleg: 'Vóór een wc mag alleen een andere wc. Het water van de wc kan de buis van de wastafel in.' },
        { nr: 3, tekst: 'Badkamer op de standleiding', regel: 'tstand', uitleg: 'De buis komt er haaks op uit. Zo hoort het.' },
        { nr: 4, tekst: 'Bad na de wc', regel: 'nawc', uitleg: 'Tussen de wc en het bad zit meer dan {nawc}.' },
        { nr: 5, tekst: 'Bocht onder de standleiding', fout: true, regel: 'voet', uitleg: 'Dit is een haakse bocht. Hier horen twee halve bochten, met minimaal {voet} ertussen.' },
        { nr: 6, tekst: 'Ontstoppingsstuk voor de gevel', regel: 'ontstoptien', uitleg: 'Een goede plek: vlak voordat de buis naar buiten gaat, met het deksel boven.' },
        { nr: 7, tekst: 'Buis van de keuken', fout: true, regel: 'afschotmin', uitleg: 'Deze buis loopt omhoog naar de standleiding. Hij moet juist minimaal {afschotmin} aflopen.' }
      ] },

    { soort: 'keuring', deel: 4, beeld: 'keuring:buiten', titel: 'Nu buiten. Ook hier zitten drie fouten.',
      plekken: [
        { nr: 1, tekst: 'Koperen dak op zinken goot', fout: true, regel: 'koperzink', uitleg: 'Water van koper tast het zink aan. De goot gaat lekken.' },
        { nr: 2, tekst: 'Regenpijp aan de muur', regel: 'pijpruimte', uitleg: 'De uitloop hangt los in de pijp en er is ruimte onder de goot.' },
        { nr: 3, tekst: 'Overloop onder aan de regenpijp', regel: 'ontlast', uitleg: 'Hier ligt één riool voor alles. Dan hoort er buiten een overloop in.' },
        { nr: 4, tekst: 'Pendelstuk bij de gevel', regel: 'pendel', uitleg: 'Zo kan de buis meebewegen als de grond zakt.' },
        { nr: 5, tekst: 'Diepte van de buis', fout: true, regel: 'dekking', uitleg: 'Te ondiep. Er hoort minimaal {dekking} grond op.' },
        { nr: 6, tekst: 'Schroefdeksel in de grond', fout: true, regel: 'klemdeksel', uitleg: 'Dat deksel gaat vastzitten. In de grond hoort een klemdeksel of een putje.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Zo keur je elk huis', klein: 'Er komen geen nieuwe kaartjes bij. De oude blijven terugkomen.', knop: 'Zet het water aan',
      punten: [
        'Begin bij de lucht: is de pijp open door het dak?',
        'Volg elk toestel met het water mee.',
        'Kijk bij elke buis naar dikte, afschot en volgorde.',
        'Kijk bij de standleiding naar de aansluitingen en de voet.',
        'Eindig buiten: diepte, ontstoppen en regenwater.'
      ] },

    { soort: 'klaar', titel: 'Er komt water uit de kraan', tekst: 'Je hele afvoer werkt. Module 1 is af.' }
  ]
};
