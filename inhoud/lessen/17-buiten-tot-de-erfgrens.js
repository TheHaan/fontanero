// Les 17. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['buiten-tot-de-erfgrens'] = {
  huis: 'tuinleiding',
  startknop: 'Leg de leiding door de tuin',
  kaartjes: ['buiten-diepte', 'buiten-gevel', 'buiten-klic', 'buiten-vol'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Gemengd', 'Gescheiden'],
      zonder: { beeld: 'riool:gemengd', titel: 'Gemengd: alles gaat naar één riool.', knop: 'Bekijk gescheiden',
        tekst: 'In de straat ligt dan één buis voor vuil water en regenwater samen.' },
      met: { beeld: 'riool:gescheiden', titel: 'Gescheiden: elk een eigen riool.', knop: 'Verder',
        tekst: 'Sluit hier nooit vuil water aan op de regenbuis. Weet je niet wat er ligt? Vraag het de gemeente.' } },

    { soort: 'maten', deel: 3, titel: 'Een nieuwe leiding leggen', beeld: 'sleuf', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['buitendik', 'vorstgrond'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'gevelsteek' }, { regel: 'tegenschot' }, { regel: 'gemeentedeel' }] },

    { soort: 'route', deel: 3, beeld: 'tuinwerk', knop: 'Volgende',
      delen: [
        { titel: 'Droog? Dan zit het op eigen terrein', regel: 'ontstopvol', tekst: 'Open het ontstoppingsstuk bij de erfgrens. Komt er geen water, dan zit de verstopping tussen het huis en die plek.' },
        { titel: 'Vol? Dan is het voor de gemeente', regel: 'ontstopvol', tekst: 'Het water kan de straat niet in. Laat het open en bel eerst de gemeente.' },
        { titel: 'Buis kapot? Haal het stuk eruit', regel: 'reparatie', tekst: 'Het gat wordt iets langer dan het nieuwe stuk. Is de oude buis van gres? Zaag dan nooit droog.' },
        { titel: 'Zet het nieuwe stuk erin', regel: 'koppelgrond', tekst: 'Schuif over elke naad een koppeling. Kijk of het dicht is voordat je de grond terugdoet.' }
      ] },

    { soort: 'magdit', deel: 4, beeld: 'graven',
      situatie: 'Je huurt een kleine graafmachine en begint meteen. Het is toch je eigen tuin.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'klic',
        tekst: 'Graaf je met een machine, dan moet je eerst een graafmelding doen. Ook in een eigen tuin.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'klic', tekst: 'Meld het minimaal {klic} van tevoren bij het Kadaster. Vraag de netbeheerder waar de aansluiting van het huis ligt.' }] },
      fout: { titel: 'Nee, dit mag niet',
        tekst: 'Ook in een eigen tuin liggen kabels en gasleidingen.',
        blokken: [{ kop: 'Zo hoort het', regel: 'klic', tekst: 'Doe minimaal {klic} van tevoren een graafmelding bij het Kadaster.' }] } },

    { soort: 'magdit', deel: 4, beeld: 'hwagrond',
      situatie: 'Er is nog een stuk grijze regenpijp over. Je gebruikt het als liggende buis in de tuin.',
      mag: false,
      goed: { titel: 'Klopt, niet doen', regel: 'geenregenpijp',
        tekst: 'Regenpijp is te slap voor in de grond.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'buitendik', tekst: 'Neem een rioolbuis die voor in de grond is gemaakt.' }] },
      fout: { titel: 'Nee, niet doen',
        tekst: 'Hij lijkt op rioolbuis, maar is minder stijf.',
        blokken: [{ kop: 'Waarom niet?', regel: 'geenregenpijp', tekst: 'De grond drukt hem plat.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'keurtuin',
      titel: 'Deze leiding raakt steeds verstopt. Waar zit de fout?',
      keuzes: [
        { letter: 'A', tekst: 'Pendelstuk bij de gevel', uitleg: 'Dat is goed. Het vangt op dat de grond zakt.' },
        { letter: 'B', tekst: 'De kuil in het midden', goed: true, regel: 'tegenschot', uitleg: 'De grond is gezakt. Na de kuil loopt de buis omhoog. Er blijft altijd vuil water staan.' },
        { letter: 'C', tekst: 'Ontstoppingsstuk bij de erfgrens', uitleg: 'Dat is goed. Daar hoort er altijd een.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Leg de leiding door de tuin',
      punten: [
        'Op een buis in de tuin ligt minimaal {dekking} grond.',
        'Bij de gevel komt een stuk dat kan meebewegen.',
        'Graven met een machine? Minimaal {klic} van tevoren melden.',
        'Is het ontstoppingsstuk bij de erfgrens vol, bel dan de gemeente.'
      ] },

    { soort: 'klaar', titel: 'Je leiding ligt tot de erfgrens', tekst: 'Van toestel tot straat is alles aangesloten.' }
  ]
};
