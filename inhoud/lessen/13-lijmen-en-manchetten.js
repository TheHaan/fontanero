// Les 13. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['lijmen-en-manchetten'] = {
  huis: 'verbindingen',
  startknop: 'Zet alles vast',
  kaartjes: ['pvc-lijm', 'pvc-braam', 'pvc-grond', 'pvc-beugel'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'route', deel: 2, beeld: 'lijmen', knop: 'Volgende stap',
      delen: [
        { titel: 'Zaag recht en haal bramen weg', regel: 'ontbramen', tekst: '<b>Braam:</b> het ruwe randje dat na het zagen overblijft. Haal het binnen en buiten weg.' },
        { titel: 'Zet een streep', regel: 'insteek', tekst: 'Zo diep moet de buis in de mof. <b>Mof:</b> het wijde eind waar de buis in past.' },
        { titel: 'Maak schoon', regel: 'lijmdik', tekst: 'Gebruik pvc-reiniger op de buis én in de mof. Alles moet droog zijn.' },
        { titel: 'Buis dik, mof dun', regel: 'lijmdik', tekst: 'Smeer de lijm zo op en verdun hem nooit.' },
        { titel: 'Schuif tot de streep', regel: 'insteek', tekst: 'Doe het snel en in één keer. Veeg de lijmrand weg en laat hem drogen. Hoe lang staat op de pot.' }
      ] },

    { soort: 'vergelijk', deel: 2, knoppen: ['Lijm', 'Manchet'],
      zonder: { beeld: 'zakken:lijm', titel: 'Lijm zit muurvast. In de grond is dat een nadeel.', knop: 'Neem een manchet',
        tekst: 'In huis is lijm juist goed: de buis kan niet losschieten.' },
      met: { beeld: 'zakken:manchet', titel: 'Een manchet kan meebewegen.', knop: 'Verder',
        tekst: '<b>Manchet:</b> een rubber ring in de mof. Je maakt de buisrand schuin, smeert glijmiddel op en schuift hem erin.' } },

    { soort: 'maten', deel: 3, titel: 'Zo hang je hem op', beeld: 'beugels', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['expansiemof'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'lijmdik' }, { regel: 'trekvast' }, { regel: 'lijmkou', kop: 'Pas op onder {lijmkou}' }] },

    { soort: 'magdit', deel: 4, beeld: 'lijmgrond',
      situatie: 'Je legt een nieuwe buis in de tuin. Je lijmt alle verbindingen, dan lekt er zeker niets.',
      mag: false,
      goed: { titel: 'Klopt, niet doen', regel: 'manchetgrond',
        tekst: 'Wavin raadt lijmen onder de grond af.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'manchetgrond', tekst: 'Gebruik hulpstukken met een manchet. Die zijn ook dicht en kunnen meebewegen.' }] },
      fout: { titel: 'Nee, niet doen',
        tekst: 'In huis klopt het, in de grond niet.',
        blokken: [{ kop: 'Waarom niet?', regel: 'manchetgrond', tekst: 'De grond zakt. Een gelijmde buis geeft niet mee en breekt.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'keurlijm', goedzin: 'Goed gekozen.',
      titel: 'Groen is de lijm. Welke verbinding wordt goed?',
      keuzes: [
        { letter: 'A', tekst: 'Buis dun, mof dik', uitleg: 'De buis duwt de dikke laag naar binnen. Daar blijft vuil aan hangen.' },
        { letter: 'B', tekst: 'Buis dik, mof dun', goed: true, regel: 'lijmdik', uitleg: 'Wat te veel is, komt aan de buitenkant. Die rand veeg je weg.' },
        { letter: 'C', tekst: 'Allebei dik', uitleg: 'Te veel lijm verzwakt het hulpstuk en maakt binnenin een rand.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Zet alles vast',
      punten: [
        'Haal bramen weg, binnen en buiten.',
        'Smeer lijm dik op de buis en dun in de mof.',
        'In de grond gebruik je een manchet, geen lijm.',
        'Een liggende buis krijgt een beugel om de {beugel}.'
      ] },

    { soort: 'klaar', titel: 'Alles zit goed vast' }
  ]
};
