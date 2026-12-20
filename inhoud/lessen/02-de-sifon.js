// Les 2. Uitleg over de opbouw van een les staat in les 3.
INHOUD.lessen['de-sifon'] = {
  huis: 'sifon',
  startknop: 'Hang de sifon op',
  kaartjes: ['sifon-waterslot', 'sifon-zuigen', 'sifon-droog', 'sifon-bereikbaar'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'vergelijk', deel: 2, knoppen: ['Met water', 'Droog'],
      zonder: { beeld: 'sifon:vol', titel: 'Dit water houdt de stank tegen.', knop: 'Laat hem opdrogen',
        tekst: '<b>Sifon:</b> de bocht met water onder je wastafel. Een ander woord is stankafsluiter.' },
      met: { beeld: 'sifon:droog', titel: 'Zonder water komt de rioollucht binnen.', knop: 'Verder',
        tekst: 'Een afvoer die je bijna nooit gebruikt, droogt op. Het water verdampt gewoon.' } },

    { soort: 'vergelijk', deel: 2, knoppen: ['Buissifon', 'Bekersifon'],
      zonder: { beeld: 'sifon:vol', titel: 'Er zijn twee soorten. Dit is de buissifon.', knop: 'Bekijk de bekersifon',
        tekst: 'Een gebogen buis. Raakt minder snel verstopt, maar droogt sneller uit.' },
      met: { beeld: 'beker', titel: 'En dit is de bekersifon.', knop: 'Verder',
        tekst: 'Raakt sneller verstopt, maar is meestal makkelijk schoon te maken. Er verdampt minder water. Een vloerput werkt ook zo.' } },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'sifon:maten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['stankafsluiter', 'bekersifon'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [{ regel: 'waterslot', kop: '{waterslot} water in de sifon' }, { regel: 'drukgrens' }, { regel: 'stankafsluiter' }] },

    { soort: 'magdit', deel: 4, beeld: 'dichtewand',
      situatie: 'De klant wil de sifon niet zien. Jij werkt hem weg achter een dichte tegelwand.',
      woord: 'Er komt geen luikje in de wand.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'sifonbereikbaar',
        tekst: 'Je moet bij de sifon kunnen en hij moet uit elkaar kunnen. Hij raakt snel verstopt.',
        blokken: [{ kop: 'Wat dan wel?', regel: 'sifonbereikbaar', tekst: 'Houd hem in het zicht, of werk hem zo weg dat je er goed bij kunt.' }] },
      fout: { titel: 'Nee, dit mag niet',
        tekst: 'Het ziet er netjes uit, maar bij een verstopping moet de wand open.',
        blokken: [{ kop: 'Dus', regel: 'sifonbereikbaar', tekst: 'Een sifon is goed bereikbaar en kan uit elkaar.' }] } },

    { soort: 'zoekfout', deel: 4, beeld: 'zoekdroog',
      titel: 'De logeerdouche wordt bijna nooit gebruikt en het stinkt. Waar zit de fout?',
      keuzes: [
        { letter: 'A', tekst: 'Pijp door het dak', uitleg: 'Die is open en loopt door tot boven het dak. Daar kan lucht door.' },
        { letter: 'B', tekst: 'Sifon van de douche', goed: true, regel: 'droog', uitleg: 'Deze staat droog. Laat de kraan even lopen, dan is hij weer gevuld.' },
        { letter: 'C', tekst: 'Sifon van de wastafel', uitleg: 'Hier staat genoeg water in. Die houdt de rioollucht tegen.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Hierover krijg je vanaf morgen 4 kaartjes.', knop: 'Hang de sifon op',
      punten: [
        'Elk toestel heeft een sifon met minstens {waterslot} water.',
        'Er mag door luchtdruk hoogstens {drukgrens} uit verdwijnen.',
        'Stinkt een afvoer die je weinig gebruikt? Kijk of de sifon droog staat.',
        'Zorg dat je altijd bij de sifon kunt.'
      ] },

    { soort: 'klaar', titel: 'Je sifon hangt eronder' }
  ]
};
