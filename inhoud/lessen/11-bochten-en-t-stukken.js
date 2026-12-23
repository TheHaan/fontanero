// Les 11. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['bochten-en-t-stukken'] = {
  huis: 'hulpstukken',
  startknop: 'Plaats de hulpstukken',
  kaartjes: ['bocht-hoek', 't-liggend', 't-afstand', 't-bovenop'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Haakse bocht', 'Twee halve'],
      zonder: { beeld: 'bocht:90', titel: 'In een haakse bocht botst het water.', knop: 'Maak er twee halve van',
        tekst: '<b>Stuwen:</b> het water loopt op omdat het niet snel genoeg weg kan. De lucht kan er dan niet meer langs.' },
      met: { beeld: 'bocht:45', titel: 'Nu stroomt het de hoek om.', knop: 'Verder',
        tekst: 'Een halve bocht is {bocht45}. Twee halve bochten maken samen een hele hoek.' } },

    { soort: 'route', deel: 2, beeld: 'tstuk', knop: 'Volgende aansluiting',
      delen: [
        { titel: 'Liggend op liggend: schuin', regel: 'tstroom', tekst: 'Je gebruikt een T-stuk van {bocht45}. Het wijst met de stroom mee.' },
        { titel: 'Liggend op staand: haaks', regel: 'tstand', tekst: 'Op de standleiding gebruik je juist een haaks T-stuk. Dan blijft er ruimte voor lucht.' },
        { titel: 'Van bovenaf: liever niet', regel: 'bovenop', tekst: 'Het water valt dan op het water dat al stroomt.' }
      ] },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'tmaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['bocht90'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'bocht45', kop: 'Bochten maximaal {bocht45}' }, { regel: 'vijfd', kop: '{vijfd} ertussen' }, { regel: 'tstand' }] },

    { soort: 'magdit', deel: 4, beeld: 'tverkeerd',
      situatie: 'Het past net niet. Je draait het T-stuk om, zodat het tegen de stroom in wijst.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'tstroom',
        tekst: 'Een T-stuk op een liggende buis wijst altijd met de stroom mee.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'bocht45', tekst: 'Verplaats het T-stuk naar voren of maak een extra bocht van {bocht45} in de zijbuis.' }] },
      fout: { titel: 'Nee, dit mag niet',
        tekst: 'Het water uit de zijbuis stroomt dan tegen de rest in.',
        blokken: [{ kop: 'Dus', regel: 'tstroom', tekst: 'Kijk eerst waar het water heen gaat. Het T-stuk wijst dezelfde kant op.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kiesbocht', goedzin: 'Goed ontworpen.',
      titel: 'Jij ontwerpt. De buis moet de hoek om en er is ruimte. Welke route kies je?',
      keuzes: [
        { letter: 'A', tekst: 'Eén haakse bocht', uitleg: 'Een haakse bocht stuwt het water op. Er is ruimte, dus het is niet nodig.' },
        { letter: 'B', tekst: 'Twee halve bochten', goed: true, regel: 'bocht45', uitleg: 'Elke bocht is maximaal {bocht45} en de route is kort.' },
        { letter: 'C', tekst: 'Drie haakse bochten', uitleg: 'Elke haakse bocht stuwt op. Drie is nog slechter dan één.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Plaats de hulpstukken',
      punten: [
        'Een bocht in een liggende verzamelleiding is maximaal {bocht45}.',
        'Een T-stuk op een liggende buis wijst met de stroom mee.',
        'Houd tussen twee aansluitingen {vijfd} afstand.',
        'Sluit liever niet van bovenaf aan.'
      ] },

    { soort: 'klaar', titel: 'Je hulpstukken zitten erin', tekst: 'De afvoer van de keuken ligt er nu ook.' }
  ]
};
