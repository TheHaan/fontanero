// Les 1. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['de-weg-van-het-water'] = {
  huis: 'buizen',
  startknop: 'Teken de buizen',
  kaartjes: ['weg-standleiding', 'weg-verzamelleiding', 'weg-hoog-ophangen'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'route', deel: 2, beeld: 'route', knop: 'Volgende buis',
      delen: [
        { titel: '1. Toestelleiding', regel: 'toestelleiding', tekst: 'Van één toestel naar de volgende buis. Elk toestel heeft zijn eigen.' },
        { titel: '2. Verzamelleiding', regel: 'verzamelleiding', tekst: 'Ligt bijna plat. Hier komen meer toestellen op uit.' },
        { titel: '3. Standleiding', regel: 'standleiding', tekst: 'Staat rechtop. Het water valt hier hard naar beneden.' },
        { titel: '4. Onder de vloer', regel: 'ondergronds', tekst: '<b>Ondergrondse verzamelleiding:</b> brengt alles naar het riool in de straat.' },
        { titel: '5. Ontspanningsleiding', regel: 'ontspanning', tekst: 'Hier gaat alleen lucht door. Meestal is het de standleiding die doorloopt tot boven het dak.' }
      ] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'eigenkracht' }, { regel: 'verzamelleiding' }, { regel: 'ontspanning' }] },

    { soort: 'magdit', deel: 4, beeld: 'kruipruimte',
      situatie: 'In de kruipruimte hang je de afvoer zo laag mogelijk. Dan kun je er makkelijk overheen kruipen.',
      woord: '<b>Kruipruimte:</b> de lage ruimte onder de vloer van de begane grond.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'hoogophangen',
        tekst: 'De buis hangt juist zo hoog mogelijk. Dan komt er minder snel water vanaf de straat je buis in.',
        blokken: [{ kop: 'En dan naar buiten?', regel: 'hoogophangen', tekst: 'Vlak voor de fundering breng je de buis met twee flauwe bochten naar beneden.' }] },
      fout: { titel: 'Nee, dit mag niet',
        tekst: 'Handig bij het kruipen, maar een lage buis loopt eerder vol.',
        blokken: [{ kop: 'Dus', regel: 'hoogophangen', tekst: 'Hang hem zo hoog mogelijk. Vlak voor de fundering gaat hij met twee flauwe bochten naar beneden.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'welkebuis', goedzin: 'Goed gezien.',
      titel: 'Boven komt een tweede wastafel. Je sluit hem aan op de verzamelleiding. Welke buis is dat?',
      keuzes: [
        { letter: 'A', tekst: 'De rechtopstaande buis', uitleg: 'Dat is de standleiding. Daar komt de verzamelleiding op uit.' },
        { letter: 'B', tekst: 'De liggende buis onder de badkamer', goed: true, regel: 'verzamelleiding', uitleg: 'Hier komen de toestellen van boven samen.' },
        { letter: 'C', tekst: 'De buis onder de begane grond', uitleg: 'Dat is de ondergrondse verzamelleiding. Die ligt te ver weg voor een wastafel boven.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Hierover krijg je vanaf morgen 3 kaartjes.', knop: 'Teken de buizen',
      punten: [
        'Een toestelleiding heeft één toestel. Een verzamelleiding heeft er meer.',
        'De standleiding staat rechtop en loopt door tot boven het dak.',
        'Hang de buis onder de vloer zo hoog mogelijk.'
      ] },

    { soort: 'klaar', titel: 'De route staat op papier', tekst: 'De stippellijnen worden echte buizen in de volgende lessen.' }
  ]
};
