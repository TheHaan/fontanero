// Les 15. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['ontstoppen'] = {
  huis: 'ontstopping',
  startknop: 'Plaats de ontstoppingsstukken',
  kaartjes: ['ontstop-grens', 'ontstop-lang', 'ontstop-deksel', 'ontstop-grond'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Deksel onder', 'Deksel boven'],
      zonder: { beeld: 'deksel:onder', titel: 'De buis staat vol en jij opent het deksel.', knop: 'Zet het deksel boven',
        tekst: '<b>Ontstoppingsstuk:</b> een stuk buis met een deksel, waardoor je bij de verstopping kunt.' },
      met: { beeld: 'deksel:boven', titel: 'Nu blijft het water in de buis.', knop: 'Verder',
        tekst: 'Het deksel zit hoger dan de liggende buis. Je kunt er rustig met een slang of veer in.' } },

    { soort: 'maten', deel: 3, titel: 'Hier komen ze', beeld: 'ontstopmaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['dekselver'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'ontstopgrens' }, { regel: 'dekselboven' }, { regel: 'ontstopmiddel' }] },

    { soort: 'magdit', deel: 4, beeld: 'schroefgrond',
      situatie: 'Je zet in de tuin een ontstoppingsstuk met schroefdeksel. Daarna gaat er grond overheen.',
      mag: false,
      goed: { titel: 'Klopt, niet doen', regel: 'klemdeksel',
        tekst: 'Dat deksel krijg je later niet meer los.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'klemdeksel', tekst: 'Neem een klemdeksel of een putje. Meet op waar het zit en maak een foto, dan vind je het terug.' }] },
      fout: { titel: 'Nee, niet doen',
        tekst: 'Binnen is een schroefdeksel goed. In de grond niet.',
        blokken: [{ kop: 'Waarom niet?', regel: 'klemdeksel', tekst: 'Het deksel gaat vastzitten. Op de dag dat je het nodig hebt, krijg je het niet open.' }] } },

    { soort: 'magdit', deel: 4, beeld: 'fles',
      situatie: 'Een gootsteen raakt elke maand verstopt. Je giet er steeds een fles ontstopper in.',
      woord: 'Daarna loopt hij weer even door.',
      mag: false,
      goed: { titel: 'Klopt, niet doen', regel: 'terugkeer',
        tekst: 'De oorzaak zit er dan nog steeds.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'terugkeer', tekst: 'Zoek de fout in de leiding. Kijk naar het afschot, naar bramen en naar bouwvuil.' }] },
      fout: { titel: 'Nee, niet doen',
        tekst: 'Wavin raadt chemische ontstoppers af.',
        blokken: [{ kop: 'Waarom niet?', regel: 'ontstopmiddel', tekst: 'Er kunnen gevaarlijke gassen ontstaan. En de oorzaak is niet weg.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kiesontstop', goedzin: 'Goed ontworpen.',
      titel: 'Jij ontwerpt. Waar zet je het ontstoppingsstuk?',
      keuzes: [
        { letter: 'A', tekst: 'Achter de tegels', uitleg: 'Dan moet je bij een verstopping de tegels eraf halen.' },
        { letter: 'B', tekst: 'Onder het beton van de schuur', uitleg: 'Daar kun je helemaal niet meer bij.' },
        { letter: 'C', tekst: 'In de kruipruimte, vlak voor de gevel', goed: true, regel: 'ontstoptien', uitleg: 'Je komt er via het luik. Vlak voordat de buis naar buiten gaat is een goede plek.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Plaats de ontstoppingsstukken',
      punten: [
        'Bij de erfgrens komt altijd een ontstoppingsstuk.',
        'In een lange liggende buis komt er elke {ontstoptien} een.',
        'Het deksel zit hoger dan de buis.',
        'In de grond gebruik je een klemdeksel.'
      ] },

    { soort: 'klaar', titel: 'Je kunt overal bij' }
  ]
};
