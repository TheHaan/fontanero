// Les 16. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['regenwater-en-dakgoten'] = {
  huis: 'regen',
  startknop: 'Hang de goot op',
  kaartjes: ['regen-pijp', 'regen-goot', 'regen-koper', 'regen-samen'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'route', deel: 2, beeld: 'regenweg', knop: 'Volg het water',
      delen: [
        { titel: 'De goot vangt het op', regel: 'gootafschot', tekst: 'Een zinken goot hangt in beugels. Hij loopt een klein beetje af naar de regenpijp.' },
        { titel: 'De uitloop', regel: 'tapeind', tekst: 'Het korte pijpje onder de goot heet het <b>tapeind</b>. Het hangt los in de regenpijp.' },
        { titel: 'De regenpijp', regel: 'pijpsteek', tekst: 'De delen steek je in elkaar. Je hoeft hier niets te lijmen of te solderen.' },
        { titel: 'De grond in', regel: 'geenregenpijp', tekst: 'Onder de grond gaat het verder in een stevige rioolbuis, niet in regenpijp.' }
      ] },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'regenmaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['regentwee', 'gootlang'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'pijpruimte', kop: 'Minimaal {pijpruimte} ruimte onder de goot' }, { regel: 'regenbuiten' }, { regel: 'ontlast' }] },

    { soort: 'magdit', deel: 4, beeld: 'koperzink',
      situatie: 'Een dakje is van koper. Het regenwater loopt van het koper in een zinken goot.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'koperzink',
        tekst: 'Water dat over koper is gelopen, tast zink aan.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'koperzink', tekst: 'Neem een goot van een ander materiaal dat hier wel tegen kan. Vraag dat na bij de leverancier.' }] },
      fout: { titel: 'Nee, dit mag niet',
        tekst: 'Koper en zink gaan niet samen.',
        blokken: [{ kop: 'Waarom niet?', regel: 'koperzink', tekst: 'Het zink wordt aangetast en de goot gaat lekken. Laat ze elkaar ook niet raken.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kiesregen', goedzin: 'Goed ontworpen.',
      titel: 'Jij ontwerpt. Waar gaat het regenwater heen?',
      keuzes: [
        { letter: 'A', tekst: 'Binnen op de standleiding', uitleg: 'Bij een zware bui loopt de standleiding vol. Je sifons worden leeggetrokken.' },
        { letter: 'B', tekst: 'Buiten, met een overloop', goed: true, regel: 'regenbuiten', uitleg: 'Is het riool vol, dan loopt het water buiten weg en niet in huis. Vraag wel eerst de gemeente.' },
        { letter: 'C', tekst: 'Op de gootsteen', uitleg: 'Dan komt bij een zware bui het water in de keuken omhoog.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Hang de goot op',
      punten: [
        'Een zinken regenpijp van tachtig kan {regen80} schuin dak aan.',
        'Een zinken goot loopt {gootafschot} af.',
        'Laat nooit water van koper over zink lopen.',
        'Regenwater en vuil water komen pas buiten bij elkaar.'
      ] },

    { soort: 'klaar', titel: 'Je goot en regenpijp hangen' }
  ]
};
