// Les 4. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['ontluchten-of-beluchten'] = {
  huis: 'beluchter',
  startknop: 'Plaats de beluchter',
  kaartjes: ['beluchten-ontluchten', 'beluchter-bereikbaar', 'beluchter-bestaand'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Beluchter', 'Pijp door het dak'],
      zonder: { beeld: 'lucht:beluchter', titel: 'Een beluchter werkt één kant op.', knop: 'Bekijk de pijp door het dak',
        tekst: '<b>Beluchten:</b> lucht naar binnen laten. De klep gaat open als het in de buis zuigt en sluit daarna weer.' },
      met: { beeld: 'lucht:pijp', titel: 'Een open pijp werkt twee kanten op.', knop: 'Verder',
        tekst: '<b>Ontluchten:</b> rioollucht naar buiten laten. De pijp door het dak doet allebei.' } },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'inenuit' }, { regel: 'beluchterklep' }, { regel: 'beluchter' }] },

    { soort: 'wet', deel: 3, titel: 'Wanneer mag een beluchter?', regels: ['beluchter', 'beluchterbestaand'],
      slot: '<b>Let op:</b> Wavin noemt de uitzondering voor een bestaand huis niet. Het informatieblad over de norm wel.',
      klein: '<b>NTR 3216:</b> een betaalde praktijkrichtlijn bij de norm NEN 3215.' },

    { soort: 'magdit', deel: 4, beeld: 'bestaand',
      situatie: 'Bestaand huis. De wc komt boven op de verzamelleiding. Een extra ontspanningsleiding past niet. Jij plaatst daar een gecertificeerde beluchter, achter een luikje.',
      woord: 'De pijp door het dak blijft gewoon zitten.',
      mag: true,
      goed: { titel: 'Klopt, dit mag', regel: 'beluchterbestaand',
        tekst: 'De beluchter vervangt hier alleen de extra leiding. De pijp door het dak blijft het echte werk doen.',
        blokken: [{ kop: 'Waarom dat luikje?', regel: 'bereikbaar', tekst: 'De klep kan vuil worden en gaan lekken. Je moet erbij kunnen.' }] },
      fout: { titel: 'Toch wel, dit mag',
        tekst: 'Goed dat je voorzichtig bent. Een beluchter vervangt nooit de pijp door het dak, maar die blijft hier zitten.',
        blokken: [{ kop: 'De uitzondering', regel: 'beluchterbestaand', tekst: 'Lukt een extra ontspanningsleiding niet in een bestaand huis, dan mag op die plek een gecertificeerde beluchter. Je moet er wel bij kunnen.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kiesbeluchter', goedzin: 'Goed ontworpen.',
      titel: 'Jij ontwerpt. De sifon van de wastafel wordt steeds leeggezogen. Waar zet je de extra beluchter?',
      keuzes: [
        { letter: 'A', tekst: 'Achter de dichte tegelwand', uitleg: 'Daar kun je er niet meer bij als de klep vuil wordt.' },
        { letter: 'B', tekst: 'Achter een luikje', goed: true, regel: 'bereikbaar', uitleg: 'Je kunt erbij en de pijp door het dak blijft zitten.' },
        { letter: 'C', tekst: 'Op de standleiding, in plaats van de pijp door het dak', uitleg: 'Dan kan de rioollucht nergens meer heen.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Hierover krijg je vanaf morgen 3 kaartjes.', knop: 'Plaats de beluchter',
      punten: [
        'Beluchten is lucht erin. Ontluchten is rioollucht eruit.',
        'De pijp door het dak doet allebei en blijft dus altijd nodig.',
        'Een beluchter is een extra. Zet hem waar je erbij kunt.'
      ] },

    { soort: 'klaar', titel: 'Je extra beluchter zit erin' }
  ]
};
