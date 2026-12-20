// Les 5. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['door-het-dak'] = {
  huis: 'dakdoorvoer',
  startknop: 'Maak het dak af',
  kaartjes: ['dak-afstand', 'dak-kap', 'dak-samenvoegen'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Beluchtingsdakpan', 'Dakdoorvoer met kap'],
      zonder: { beeld: 'kap:pan', titel: 'Hier kan te weinig lucht door.', knop: 'Plaats een dakdoorvoer',
        tekst: '<b>Beluchtingsdakpan:</b> een dakpan met kleine openingen. Die zijn samen kleiner dan de pijp.' },
      met: { beeld: 'kap:kap', titel: 'Nu is de opening groot genoeg.', knop: 'Verder',
        tekst: '<b>Dakdoorvoer:</b> het stuk waarmee de pijp door het dak gaat. Meestal komt er een kap op.' } },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'dakmaten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['nietgevel', 'evendik'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'bovendak', kop: 'Minstens {bovendak} boven het dak' }, { regel: 'zesmeter', kop: 'Minstens {zesmeter} van terras of raam' }, { regel: 'doorlaat' }],
      klein: '<b>NIET BEVESTIGD:</b> de afstand tot een dakraam in hetzelfde schuine dak. Wavin noemt daar niets over en de betaalde norm is niet gelezen. Vraag het na bij de gemeente.' },

    { soort: 'magdit', deel: 4, beeld: 'tweepijpen',
      situatie: 'Het huis heeft twee standleidingen. De klant wil maar één gat in het dak. Jij voegt de twee ontspanningsleidingen op zolder samen.',
      woord: 'De pijp door het dak is zo dik als de dikste standleiding.',
      mag: true,
      goed: { titel: 'Klopt, dit mag', regel: 'samenvoegen',
        tekst: 'Samenvoegen mag, en de leiding mag op zolder ook een stuk opzij lopen.',
        blokken: [{ kop: 'Let op de dikte', regel: 'samenvoegen', tekst: 'Wavin: minstens zo dik als de dikste standleiding. Het informatieblad over NTR 3216 wil dat je de dikte berekent. Vraag dus een berekening als je twijfelt.' }] },
      fout: { titel: 'Toch wel, dit mag',
        tekst: 'Eén gat is genoeg, als de pijp maar dik genoeg is.',
        blokken: [{ kop: 'Let op de dikte', regel: 'samenvoegen', tekst: 'Wavin: minstens zo dik als de dikste standleiding. Het informatieblad over NTR 3216 wil dat je de dikte berekent. Vraag dus een berekening als je twijfelt.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kiesdak', goedzin: 'Goed ontworpen.',
      titel: 'Jij ontwerpt. Waar laat je de ontspanningsleiding naar buiten komen?',
      keuzes: [
        { letter: 'A', tekst: 'Op het dakterras, vlak bij het raam', uitleg: 'Te dicht bij het terras en het raam. Daar ga je het ruiken.' },
        { letter: 'B', tekst: 'Door de zijgevel', uitleg: 'Een gevel mag nooit. De pijp komt uit op het dak.' },
        { letter: 'C', tekst: 'Door het hoge dak', goed: true, regel: 'zesmeter', uitleg: 'Boven het dak, niet in een gevel en ver van het terras. Meet de afstand wel na.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Over de laatste 3 punten krijg je vanaf morgen kaartjes.', knop: 'Maak het dak af',
      punten: [
        'De pijp komt uit op het dak, minstens {bovendak} erboven. Nooit in een gevel.',
        'Blijf minstens {zesmeter} van een dakterras en van ramen in een hogere gevel.',
        'Een beluchtingsdakpan is te klein. Gebruik een dakdoorvoer.',
        'Twee pijpen samen door één gat mag, als de pijp dik genoeg is.'
      ] },

    { soort: 'klaar', titel: 'Je dakdoorvoer zit erop' }
  ]
};
