// Les 14. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['aansluiten-op-oud-werk'] = {
  huis: 'oudebuis',
  startknop: 'Sluit aan op oud',
  kaartjes: ['oud-twijfel', 'oud-koppeling', 'oud-steun', 'oud-gres'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'route', deel: 2, beeld: 'oud', knop: 'Volgende buis',
      delen: [
        { titel: 'Gietijzer', regel: 'oudijzer', tekst: 'Zwaar en hard. In oude huizen is de standleiding vaak van gietijzer.' },
        { titel: 'Gres', regel: 'oudgres', tekst: 'Buis van gebakken klei. Ga niet alleen op de kleur af. Je vindt het vooral in de tuin.' },
        { titel: 'Weet je het niet zeker? Stop', regel: 'asbest', tekst: 'Een oude grijze buis kan van asbestcement zijn. Zaag, boor en breek er niet in.' }
      ] },

    { soort: 'vergelijk', deel: 2, knoppen: ['Los', 'Koppeling'],
      zonder: { beeld: 'overgang:los', titel: 'Oud en nieuw passen niet op elkaar.', knop: 'Zet er een koppeling op',
        tekst: 'Oude buizen hebben een andere dikte dan pvc. Meet daarom van beide de buitenkant.' },
      met: { beeld: 'overgang:koppeling', titel: 'Een koppeling vangt het verschil op.', knop: 'Verder',
        tekst: '<b>Koppeling:</b> een rubber mof met stalen klembanden. Je kiest hem op de twee gemeten maten.' } },

    { soort: 'maten', deel: 3, titel: 'Van gietijzer naar pvc', beeld: 'oudmaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['ijzerzaag'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'ijzersteun' }, { regel: 'gresstof' }, { regel: 'koppelgrond' }] },

    { soort: 'magdit', deel: 4, beeld: 'ijzerzagen',
      situatie: 'In de berging zaag je een stuk uit de gietijzeren standleiding, om er pvc tussen te zetten. Het deel erboven heeft nergens een beugel.',
      mag: false,
      goed: { titel: 'Klopt, eerst steunen', regel: 'ijzersteun',
        tekst: 'Zonder steun komt het bovenste deel naar beneden.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'ijzersteun', tekst: 'Zet het deel boven de snede vast met een stevige steun. Zaag pas daarna. Weet je niet of de muur het houdt? Vraag dan hulp.' }] },
      fout: { titel: 'Nee, dit is gevaarlijk',
        tekst: 'Zo\'n buis is heel zwaar.',
        blokken: [{ kop: 'Reken maar mee', regel: 'ijzersteun', tekst: 'Een buis van deze dikte weegt ongeveer {ijzersteun}. Na de snede hangt al dat gewicht los.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kiesgres', goedzin: 'Goed gekozen.',
      titel: 'Je moet een gresbuis korter maken. Wat pak je?',
      keuzes: [
        { letter: 'A', tekst: 'Slijptol, droog', uitleg: 'Dan adem je kwartsstof in. Daar kun je ernstig ziek van worden.' },
        { letter: 'B', tekst: 'Hamer', uitleg: 'Gres breekt als steen. De rand wordt grillig en de koppeling sluit niet.' },
        { letter: 'C', tekst: 'Buizenkniptang', goed: true, regel: 'gresstof', uitleg: 'Die geeft weinig stof. Een diamantzaag met water of afzuiging mag ook, met een masker.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Sluit aan op oud',
      punten: [
        'Weet je niet wat het is? Dan zaag je niet. Het kan asbest zijn.',
        'Meet van beide buizen de buitenkant en kies daar de koppeling bij.',
        'Zet gietijzer eerst vast en zaag dan pas.',
        'Zaag gres nooit droog.'
      ] },

    { soort: 'klaar', titel: 'Oud en nieuw zitten aan elkaar' }
  ]
};
