// Les 6. Uitleg over de opbouw van een les staat in les 3.
// Stap "schuif": een schuifje met standen. Bij "goed: true" mag je verder.
INHOUD.lessen['afschot'] = {
  huis: 'afschot',
  startknop: 'Leg de buis schuin',
  kaartjes: ['afschot-gewoon', 'afschot-minimaal', 'afschot-te-veel'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'schuif', deel: 2, uitleg: 'Schuif tot het water goed stroomt.', links: 'Vlak', rechts: 'Steil',
      klein: 'De buis is schuiner getekend dan in het echt.',
      standen: [
        { beeld: 'afschot:0', naam: 'vlak', titel: 'Te weinig', regel: 'afschotmin', tekst: 'Het water stroomt te langzaam. Vuil blijft liggen. <b>Afschot:</b> hoe schuin een afvoer ligt.' },
        { beeld: 'afschot:1', naam: 'minimaal', titel: '{afschotmin}', goed: true, regel: 'afschotmin', tekst: 'Dit is het minimum. Vuil stroomt nog net goed mee.' },
        { beeld: 'afschot:2', naam: 'gewoon', titel: '{afschot}', goed: true, regel: 'afschot', tekst: 'Goed. Zo wordt het meestal gedaan.' },
        { beeld: 'afschot:3', naam: 'maximaal', titel: '{afschotmax}', goed: true, regel: 'afschotmax', tekst: 'Dit is het maximum. Schuiner mag niet.' },
        { beeld: 'afschot:4', naam: 'te steil', titel: 'Te veel', regel: 'afschotmax', tekst: 'Het water kan de buis afsluiten. Dan kan er geen lucht meer door.' }
      ] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'afschotmin' }, { regel: 'afschot' }, { regel: 'afschotmax' }],
      klein: 'Je ziet dit ook als 1:200, 1:100 en 1:50. Dat tweede getal is de lengte waarover de buis één omlaag gaat.' },

    { soort: 'magdit', deel: 4, beeld: 'steil',
      situatie: 'De afvoer van de wc raakt steeds verstopt. Jij legt hem veel schuiner dan het maximum, dan spoelt alles zeker weg.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'afschotmax',
        tekst: 'Te schuin is ook fout. Het water kan de buis dan afsluiten en sifons leegzuigen.',
        blokken: [{ kop: 'Wat doe je wel?', regel: 'afschot', tekst: 'Leg de buis op {afschot}. Zoek daarna naar de echte oorzaak van de verstopping.' }] },
      fout: { titel: 'Nee, dit mag niet',
        tekst: 'Logisch gedacht, want sneller water neemt meer vuil mee. Maar te schuin geeft een nieuw probleem.',
        blokken: [{ kop: 'Dus', regel: 'afschotmax', tekst: 'Ga nooit boven {afschotmax}. Het water kan de buis afsluiten en sifons leegzuigen.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'kiesafschot', goedzin: 'Goed uitgerekend.',
      titel: 'Je legt vier meter buis met gewoon afschot. Hoeveel lager ligt het eind?',
      keuzes: [
        { letter: 'A', tekst: 'Een halve centimeter', uitleg: 'Dat is te vlak. Vuil blijft dan liggen.' },
        { letter: 'B', tekst: 'Vier centimeter', goed: true, regel: 'afschot', uitleg: 'Gewoon afschot is {afschot}. Vier meter is dus vier centimeter.' },
        { letter: 'C', tekst: 'Twintig centimeter', uitleg: 'Dat is vijf centimeter per meter, veel meer dan het maximum.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 3 punten komen morgen terug als kaartjes.', knop: 'Leg de buis schuin',
      punten: [
        'Gewoon afschot is {afschot}.',
        'Minimaal {afschotmin}, anders blijft vuil liggen.',
        'Maximaal {afschotmax}, anders kan er geen lucht meer door.'
      ] },

    { soort: 'klaar', titel: 'Je afvoer ligt goed schuin' }
  ]
};
