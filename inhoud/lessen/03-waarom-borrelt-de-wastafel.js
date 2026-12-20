// Les 3. De volgorde van "stappen" is de volgorde van de schermen.
// "huis" is wat deze les in je huis toevoegt. Titel en nummer staan in inhoud/leerplan.js.
// Stap "kaartjes": hoogstens 4 kaartjes die aan de beurt zijn. Zijn die er niet, dan slaat de app die stap over.
// "beeld" is een tekening uit tekeningen.js, met na de dubbele punt de vorm.
// "deel" is het balkje bovenin (1 tot en met 5). "regel" verwijst naar inhoud/regels.js.
// {waterslot} of {bovendak} in een tekst wordt vervangen door de maat van die regel.
INHOUD.lessen['waarom-borrelt-de-wastafel'] = {
  huis: 'ontluchting',
  startknop: 'Leg de ontluchting aan',
  kaartjes: ['borrelen-oorzaak', 'ontspanning-boven-dak', 'beluchter-extra', 'verbouw-niet-slechter'],
  stappen: [
    { soort: 'kaartjes', deel: 1 },

    { soort: 'proef', deel: 2,
      titel: 'Deze standleiding is dicht. Trek de wc eens door.',
      tekst: '<b>Standleiding:</b> de rechtopstaande buis waar alle afvoeren van het huis op uitkomen.',
      knop: 'Trek door' },

    { soort: 'vergelijk', deel: 2, knoppen: ['Zonder ontluchting', 'Met ontluchting'],
      zonder: { beeld: 'blub', titel: 'De wc zuigt je sifon leeg.', knop: 'Open het dak',
        tekst: '<b>Sifon:</b> de bocht met water onder je wastafel. Vallend water trekt lucht mee. Kan die niet van boven komen, dan komt ze door je sifon.' },
      met: { beeld: 'systeem:open', titel: 'Nu blijft het water staan.', knop: 'Verder',
        tekst: '<b>Ontspanningsleiding:</b> de standleiding die doorloopt tot boven het dak. Vaak zegt men "ontluchting".' } },

    { soort: 'maten', deel: 3, titel: 'Zo hoort het', beeld: 'systeem:maten', tekst: 'Tik op een wit vlak voor het waarom.',
      feiten: ['evendik', 'nietgevel'] },

    { soort: 'waarom', deel: 3, titel: 'Waarom zo?',
      blokken: [
        { regel: 'waterslot', kop: '{waterslot} water in de sifon' },
        { regel: 'evendik' },
        { regel: 'nietgevel' }
      ] },

    { soort: 'wet', deel: 3, titel: 'Wat zegt de wet?', regels: ['wetnieuw', 'wetverbouw', 'wetbestaand'],
      slot: '<b>Waarom deze regels?</b> Afvalwater moet weg zonder schade voor de gezondheid (Bbl art. 3.111 en 4.204).',
      klein: '<b>Bbl:</b> Besluit bouwwerken leefomgeving, de landelijke bouwregels. NEN 3215 is een betaalde norm en is voor deze les niet gelezen.' },

    { soort: 'magdit', deel: 4, beeld: 'zolder',
      situatie: 'De klant wil geen pijp door het dak. Jij zet alleen een beluchter op de standleiding.',
      woord: '<b>Beluchter:</b> een klep die lucht binnenlaat, maar niet naar buiten.',
      mag: false,
      goed: { titel: 'Klopt, mag niet', regel: 'beluchter',
        tekst: 'Een beluchter laat alleen lucht naar binnen. Rioollucht kan er niet uit. De pijp door het dak blijft dus nodig.',
        blokken: [
          { kop: 'Wanneer wel?', regel: 'beluchter', tekst: 'Als extra hulp, wanneer een sifon steeds leeg wordt gezogen terwijl er al een pijp door het dak loopt.' },
          { kop: 'Let op bij het plaatsen', regel: 'bereikbaar', tekst: 'Zet hem niet achter een dichte wand. De klep kan vuil worden en gaan lekken, dus je moet erbij kunnen.' }
        ] },
      fout: { titel: 'Nee, dit mag niet', kleppen: true,
        tekst: 'Logisch gedacht, want een beluchter voorkomt het leegzuigen. Maar hij werkt één kant op.',
        blokken: [
          { kop: 'Dus', regel: 'beluchter', tekst: 'De rioollucht kan nergens heen. De pijp door het dak blijft nodig. Een beluchter mag alleen als extra.' },
          { kop: 'Let op bij het plaatsen', regel: 'bereikbaar', tekst: 'Zet hem niet achter een dichte wand. De klep kan vuil worden en gaan lekken, dus je moet erbij kunnen.' }
        ] } },

    { soort: 'zoekfout', deel: 4, beeld: 'zoekfout',
      titel: 'De wastafel borrelt en het stinkt. Waar zit de fout?',
      keuzes: [
        { letter: 'A', tekst: 'Standleiding stopt onder het dak', goed: true, regel: 'borrelen',
          uitleg: 'Er kan geen lucht bij. Borrelen wijst vaak op een probleem met de beluchting.' },
        { letter: 'B', tekst: 'Aansluiting van de wc',
          uitleg: 'In deze tekening loopt de wc gewoon af op de standleiding.' },
        { letter: 'C', tekst: 'Sifon van de wastafel',
          uitleg: 'De sifon is het slachtoffer, niet de oorzaak.' }
      ] },

    { soort: 'onthouden', deel: 5, titel: 'Dit moet je onthouden', klein: 'Deze 4 punten komen morgen terug als kaartjes.', knop: 'Leg de ontluchting aan',
      punten: [
        'Borrelt een wastafel als je de wc doortrekt? Denk aan de ontluchting.',
        'De standleiding loopt even dik door tot boven het dak, minstens {bovendak} erboven.',
        'Een beluchter laat lucht binnen, niet naar buiten. Hij is alleen een extra.',
        'Bij een verbouwing mag de afvoer niet slechter worden.'
      ] },

    { soort: 'klaar', titel: 'Je ontluchting ligt erin' }
  ]
};
