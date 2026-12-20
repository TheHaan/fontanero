// Eén lijst met maten en regels. Lessen en tekeningen halen hun maten hieruit.
// Verplicht per regel: titel, uitleg, waarom, anders, bronnen (met soort en plek) en gecontroleerd.
// "maat" alleen invullen als er een getal bij hoort.
INHOUD.regels = {
  waterslot: {
    maat: '50 mm',
    titel: 'Minstens 50 mm',
    uitleg: 'Zo hoog moet het water in de sifon minstens staan. Dat heet het <b>waterslot</b>.',
    waarom: 'Er kan tot 30 mm worden weggezogen en er verdampt wat. Zo houd je reserve.',
    anders: 'er komt rioollucht binnen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 7 en 9' }],
    gecontroleerd: '2026-12-20'
  },
  evendik: {
    titel: 'Overal even dik',
    uitleg: 'De ontspanningsleiding is overal even dik als de standleiding.',
    waarom: 'Er moet veel lucht door de pijp.',
    anders: 'je sifons gaan borrelen.',
    bronnen: [
      { soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22 en 43' },
      { soort: 'Praktijkadvies', bron: 'GM', plek: 'blz. 2' }
    ],
    gecontroleerd: '2026-12-20'
  },
  bovendak: {
    maat: '0,3 m',
    titel: 'Minstens 0,3 m',
    uitleg: 'Zo ver steekt de opening boven het dak uit.',
    waarom: 'Onder meer vanwege sneeuw.',
    anders: 'raakt de opening dicht, dan komt er geen lucht meer bij en kan je sifon weer leegtrekken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-20'
  },
  nietgevel: {
    titel: 'Niet in een gevel',
    uitleg: 'De ontspanningsleiding komt uit op het dak, niet in een gevel.',
    waarom: 'Uit de pijp komt rioollucht. Die mag geen stankhinder geven.',
    anders: 'stank bij een raam of deur.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-20'
  },
  beluchter: {
    titel: 'Een beluchter is alleen een extra',
    uitleg: 'Een beluchter vervangt de pijp door het dak niet.',
    waarom: 'Een beluchter laat alleen lucht naar binnen. Rioollucht kan er niet uit.',
    anders: 'de rioollucht kan nergens heen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 8' }],
    gecontroleerd: '2026-12-20'
  },
  bereikbaar: {
    titel: 'Zorg dat je erbij kunt',
    uitleg: 'Zet een beluchter niet achter een dichte wand.',
    waarom: 'De klep kan vuil worden en gaan lekken.',
    anders: 'je moet de wand openmaken om bij de klep te komen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 8' }],
    gecontroleerd: '2026-12-20'
  },
  borrelen: {
    titel: 'Borrelen? Denk aan lucht',
    uitleg: 'Borrelen wijst vaak op een probleem met de beluchting.',
    waarom: 'Kan er geen lucht van boven komen, dan komt ze door je sifon.',
    anders: 'zoek je alleen bij de wastafel, dan blijft de oorzaak zitten.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 43' }],
    gecontroleerd: '2026-12-20'
  },
  wetnieuw: {
    titel: 'Helemaal nieuwe riolering',
    uitleg: 'De capaciteit en de uitmonding van de ontspanningsleiding voldoen aan de norm NEN 3215.',
    waarom: 'Afvalwater moet weg zonder schade voor de gezondheid (Bbl art. 3.111 en 4.204).',
    anders: 'je werk voldoet niet aan de bouwregels.',
    bronnen: [{ soort: 'Wettelijke eis', bron: 'BBL', plek: 'art. 4.205 en 5.4' }],
    gecontroleerd: '2026-12-20'
  },
  wetverbouw: {
    titel: 'Verbouwing',
    uitleg: 'Wat je verandert, mag niet slechter worden dan het volgens de regels al was. Haal een goede ontluchting dus niet zomaar weg.',
    waarom: 'Afvalwater moet weg zonder schade voor de gezondheid (Bbl art. 3.111 en 4.204).',
    anders: 'je werk voldoet niet aan de bouwregels. Bij twijfel beslist de gemeente.',
    bronnen: [{ soort: 'Wettelijke eis', bron: 'BBL', plek: 'art. 5.4 en 5.5' }],
    gecontroleerd: '2026-12-20'
  },
  wetbestaand: {
    maat: '5 minuten',
    titel: 'Bestaand, je verandert niets',
    uitleg: 'De afvoer is dicht voor lucht en water, en elk toestel kan binnen 5 minuten leeg zijn.',
    waarom: 'Afvalwater moet weg zonder schade voor de gezondheid (Bbl art. 3.111 en 4.204).',
    anders: 'de afvoer voldoet niet aan de bouwregels.',
    bronnen: [{ soort: 'Wettelijke eis', bron: 'BBL', plek: 'art. 3.112' }],
    gecontroleerd: '2026-12-20'
  },

  // Les 1, 2, 4 en 5
  eigenkracht: {
    titel: 'Afvoer werkt zonder pomp',
    uitleg: 'Afvalwater stroomt door zijn eigen gewicht naar beneden. Liggende buizen liggen daarom iets schuin.',
    waarom: 'Op een waterleiding staat druk. Op een afvoer niet.',
    anders: 'het water stroomt niet goed weg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 4' }],
    gecontroleerd: '2026-12-20'
  },
  toestelleiding: {
    titel: 'De toestelleiding',
    uitleg: 'De buis van één toestel naar de volgende buis. Er zit nooit een tweede toestel op.',
    waarom: 'Wavin geeft hier geen reden bij. Wel gelden voor een buis met meer toestellen andere regels.',
    anders: 'je gebruikt de verkeerde regels voor je buis.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 5 en 12' }],
    gecontroleerd: '2026-12-20'
  },
  verzamelleiding: {
    titel: 'De verzamelleiding',
    uitleg: 'Een liggende buis waar meer toestelleidingen op uitkomen. Hij loopt zo recht en zo kort mogelijk.',
    waarom: 'Boven het water moet lucht vrij kunnen stromen en er mag geen vuil blijven liggen.',
    anders: 'de buis vervuilt of raakt verstopt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 5 en 12' }],
    gecontroleerd: '2026-12-20'
  },
  standleiding: {
    titel: 'De standleiding',
    uitleg: 'De rechtopstaande buis. Verzamelleidingen en toestelleidingen komen erop uit.',
    waarom: 'Het water valt hier met hoge snelheid naar beneden en neemt lucht mee.',
    anders: 'kan de lucht niet goed mee, dan worden sifons leeggezogen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 4, 5 en 17' }],
    gecontroleerd: '2026-12-20'
  },
  ondergronds: {
    titel: 'De ondergrondse verzamelleiding',
    uitleg: 'De liggende buis onder de begane grond. Al het afvalwater komt hierin uit en gaat naar het riool in de straat.',
    waarom: 'Alle andere buizen komen hier samen.',
    anders: 'zit deze buis verstopt, dan kan het hele huis last krijgen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 5' }],
    gecontroleerd: '2026-12-20'
  },
  ontspanning: {
    titel: 'De ontspanningsleiding',
    uitleg: 'De standleiding die doorloopt tot boven het dak. Er stroomt lucht naar binnen en naar buiten.',
    waarom: 'Vallend water neemt lucht mee. Die moet erbij kunnen, en rioollucht moet weg kunnen.',
    anders: 'sifons worden leeggezogen of leeggeblazen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 5 en 9' }],
    gecontroleerd: '2026-12-20'
  },
  hoogophangen: {
    titel: 'Zo hoog mogelijk',
    uitleg: 'Hang de buis onder de vloer zo hoog mogelijk. Pas vlak voor de fundering gaat hij naar beneden.',
    waarom: 'Zo stroomt er minder snel water vanaf de straat naar binnen.',
    anders: 'bij een vol riool kan het water eerder je buis in komen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 21' }],
    gecontroleerd: '2026-12-20'
  },
  stankafsluiter: {
    titel: 'Elk toestel een sifon',
    uitleg: 'Elk toestel heeft een sifon, ook wel stankafsluiter.',
    waarom: 'Het water in de sifon houdt rioollucht tegen.',
    anders: 'er komt rioollucht het huis in.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 4 en 11' }],
    gecontroleerd: '2026-12-20'
  },
  drukgrens: {
    maat: '30 mm',
    titel: 'Hoogstens 30 mm weg',
    uitleg: 'Zo veel water mag er door luchtdruk hoogstens uit de sifon worden gezogen of geblazen.',
    waarom: 'Dan blijft er genoeg water staan, ook als er al wat is verdampt.',
    anders: 'de sifon raakt leeg en het gaat stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 7 en 9' }],
    gecontroleerd: '2026-12-20'
  },
  droog: {
    titel: 'Een droge sifon stinkt',
    uitleg: 'Gebruik je een afvoer weinig, dan verdampt het water in de sifon.',
    waarom: 'Zonder water is er niets meer dat de rioollucht tegenhoudt.',
    anders: 'je zoekt een lek, terwijl de sifon gewoon leeg staat.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 7 en 8' }],
    gecontroleerd: '2026-12-20'
  },
  sifonbereikbaar: {
    titel: 'Je moet erbij kunnen',
    uitleg: 'Een sifon moet goed bereikbaar zijn en uit elkaar kunnen.',
    waarom: 'Een sifon raakt snel verstopt.',
    anders: 'je moet de wand openmaken om hem schoon te maken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 7' }],
    gecontroleerd: '2026-12-20'
  },
  bekersifon: {
    titel: 'De bekersifon',
    uitleg: 'Deze raakt sneller verstopt, maar is meestal makkelijk schoon te maken. Er verdampt minder water en hij wordt minder snel leeggezogen.',
    waarom: 'Er moet meer water in beweging komen voordat hij leeg is.',
    anders: 'kies je zonder na te denken, dan maak je hem vaker schoon of staat hij eerder droog.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 7' }],
    gecontroleerd: '2026-12-20'
  },
  inenuit: {
    titel: 'Lucht erin én eruit',
    uitleg: 'Beluchten is lucht naar binnen laten. Ontluchten is rioollucht naar buiten laten. Je hebt allebei nodig.',
    waarom: 'Vallend water zuigt lucht mee en drukt lucht voor zich uit.',
    anders: 'sifons worden leeggezogen of leeggeblazen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 8 en 9' }],
    gecontroleerd: '2026-12-20'
  },
  beluchterklep: {
    titel: 'Zo werkt de klep',
    uitleg: 'De klep van een beluchter gaat open als het in de buis zuigt. Daarna sluit hij weer luchtdicht af.',
    waarom: 'Zo komt er lucht bij, maar geen rioollucht in huis.',
    anders: 'lekt de klep, dan gaat het in huis stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 8' }],
    gecontroleerd: '2026-12-20'
  },
  beluchterbestaand: {
    titel: 'Uitzondering in een bestaand huis',
    uitleg: 'Sluit je een wc boven op een verzamelleiding aan, dan hoort daar een extra ontspanningsleiding bij. Lukt die niet, dan mag op die plek een gecertificeerde beluchter. De pijp door het dak blijft. Dit staat in een informatieblad over NTR 3216. De betaalde norm zelf is niet gelezen.',
    waarom: 'In een bestaand huis is een extra leiding soms niet mogelijk.',
    anders: 'zonder extra lucht kunnen sifons in de buurt leeg worden gezogen.',
    bronnen: [{ soort: 'Norm', bron: 'TN', plek: 'blz. 3' }],
    gecontroleerd: '2026-12-20'
  },
  zesmeter: {
    maat: '6 m',
    titel: 'Minstens 6 m ertussen',
    uitleg: 'Zo ver blijft de opening van een dakterras of andere buitenruimte. Sluit het dak aan op een hogere gevel, dan geldt dit ook voor ramen, deuren en roosters in die gevel.',
    waarom: 'Uit de pijp komt rioollucht. Die mag geen stankhinder geven.',
    anders: 'stank op het terras of in huis.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-20'
  },
  doorlaat: {
    titel: 'De kap laat genoeg lucht door',
    uitleg: 'De opening is minstens even groot als de binnenkant van de pijp. Een beluchtingsdakpan is te klein.',
    waarom: 'Wavin noemt dit bij de eisen tegen stank. Een nauwe opening laat ook minder lucht door.',
    anders: 'er komt te weinig lucht bij en sifons kunnen gaan borrelen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-20'
  },
  samenvoegen: {
    titel: 'Samen door één gat mag',
    uitleg: 'Je mag ontspanningsleidingen samenvoegen. Let op: bronnen verschillen over de dikte. Wavin: minstens zo dik als de dikste standleiding, en alleen bij grote gebouwen rekenen. Het informatieblad over NTR 3216: de dikte altijd berekenen.',
    waarom: 'Alle lucht van beide standleidingen moet door die ene pijp.',
    anders: 'er komt te weinig lucht bij en sifons worden leeggezogen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' },
      { soort: 'Norm', bron: 'TN', plek: 'blz. 6 en 7' }],
    gecontroleerd: '2026-12-20'
  }
};
