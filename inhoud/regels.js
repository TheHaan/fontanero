// Eén lijst met maten en regels. Lessen en tekeningen halen hun maten hieruit.
// Verplicht per regel: titel, uitleg, waarom, anders, bronnen (met soort en plek) en gecontroleerd.
// "maat" alleen invullen als er een getal bij hoort. "letop" is een waarschuwing bij de maat, niet verplicht.
INHOUD.regels = {
  waterslot: {
    maat: '50 mm',
    titel: 'Minimaal 50 mm',
    uitleg: 'Zo hoog moet het water in de sifon minimaal staan. Dat heet het <b>waterslot</b>.',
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
    titel: 'Minimaal 0,3 m',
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
    titel: 'Maximaal 30 mm weg',
    uitleg: 'Zo veel water mag er door luchtdruk maximaal uit de sifon worden gezogen of geblazen.',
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
    titel: 'Minimaal 6 m ertussen',
    uitleg: 'Zo ver blijft de opening van een dakterras of andere buitenruimte. Sluit het dak aan op een hogere gevel, dan geldt dit ook voor ramen, deuren en roosters in die gevel.',
    waarom: 'Uit de pijp komt rioollucht. Die mag geen stankhinder geven.',
    anders: 'stank op het terras of in huis.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-20'
  },
  doorlaat: {
    titel: 'De kap laat genoeg lucht door',
    uitleg: 'De opening is minimaal even groot als de binnenkant van de pijp. Een beluchtingsdakpan is te klein.',
    waarom: 'Wavin noemt dit bij de eisen tegen stank. Een nauwe opening laat ook minder lucht door.',
    anders: 'er komt te weinig lucht bij en sifons kunnen gaan borrelen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-20'
  },
  samenvoegen: {
    titel: 'Samen door één gat mag',
    uitleg: 'Je mag ontspanningsleidingen samenvoegen. Let op: bronnen verschillen over de dikte. Wavin: minimaal zo dik als de dikste standleiding, en alleen bij grote gebouwen rekenen. Het informatieblad over NTR 3216: de dikte altijd berekenen.',
    waarom: 'Alle lucht van beide standleidingen moet door die ene pijp.',
    anders: 'er komt te weinig lucht bij en sifons worden leeggezogen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 22' },
      { soort: 'Norm', bron: 'TN', plek: 'blz. 6 en 7' }],
    gecontroleerd: '2026-12-20'
  },

  // Naslag: diameters
  buis50: {
    maat: '50 mm',
    titel: 'Toestelleiding 50 mm',
    uitleg: 'Voor een wastafel, fontein, bidet of inloopdouche zonder opstaande rand.',
    waarom: 'Een te dunne buis loopt trager leeg en kan de sifon leegzuigen.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  buis75: {
    maat: '75 mm',
    titel: 'Toestelleiding 75 mm',
    uitleg: 'Voor een gootsteen, vaatwasser, wasmachine, bad of douchebak. Dit geldt voor pvc. Bij PE is het 63 mm.',
    waarom: 'Een te dunne buis loopt trager leeg en kan de sifon leegzuigen.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  muur40: {
    maat: '40 mm',
    titel: 'Muurbuis mag 40 mm zijn',
    uitleg: 'Alleen het eerste stuk vanaf de sifon, en alleen bij een korte leiding. Zie "Wanneer mag de muurbuis dunner?".',
    waarom: 'Alleen bij een korte leiding mag het eerste stuk dunner zijn. Een te dunne buis loopt trager leeg en kan de sifon leegzuigen.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  muur50: {
    maat: '50 mm',
    titel: 'Muurbuis mag 50 mm zijn',
    uitleg: 'Alleen het eerste stuk vanaf de sifon, en alleen bij een korte leiding. Zie "Wanneer mag de muurbuis dunner?".',
    waarom: 'Alleen bij een korte leiding mag het eerste stuk dunner zijn. Een te dunne buis loopt trager leeg en kan de sifon leegzuigen.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  sifon32: {
    maat: '32 mm',
    titel: 'Sifon 32 mm',
    uitleg: 'De maat van een buissifon bij een wastafel, fontein, bidet of inloopdouche.',
    waarom: 'De sifon moet het water van dit toestel kunnen verwerken.',
    anders: 'het toestel loopt te langzaam leeg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  sifon40: {
    maat: '40 mm',
    titel: 'Sifon 40 mm',
    uitleg: 'De maat van een buissifon bij een gootsteen, vaatwasser, wasmachine, bad of douchebak.',
    waarom: 'De sifon moet het water van dit toestel kunnen verwerken.',
    anders: 'het toestel loopt te langzaam leeg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  dunner: {
    maat: '3,5 m',
    titel: 'Wanneer mag de muurbuis dunner?',
    uitleg: 'Alleen als dit allemaal klopt: de hele toestelleiding is maximaal 3,5 m, het liggende stuk uit de muur maximaal 0,5 m, en er is maar één staand stuk van maximaal 1,5 m.',
    waarom: 'Een te dunne buis loopt trager leeg en kan de sifon leegzuigen.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  wc110: {
    maat: '110 mm',
    titel: 'Wc, 7 liter of meer',
    uitleg: 'De afvoer is overal 110 mm, ook het stuk in de muur.',
    waarom: 'Een wc loost in korte tijd veel water met vuil. Dat moet in één keer door de liggende buis.',
    anders: 'vuil blijft liggen en de buis raakt verstopt.',
    letop: 'Wavin noemt op blz. 13 bij 110 mm "minder dan 7 liter". Op blz. 15 staat 110 mm juist bij 7 liter of meer, en 90 mm bij 6 tot 7 liter. De app volgt blz. 15. Spoelt de wc met minder dan 6 liter? Dat staat niet in deze tabel.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12, 13 en 15' }],
    gecontroleerd: '2026-12-20'
  },
  wc90: {
    maat: '90 mm',
    titel: 'Wc, 6 tot 7 liter',
    uitleg: 'De afvoer is overal 90 mm, ook het stuk in de muur. De waterhoeveelheid staat in de handleiding van het reservoir.',
    waarom: 'Een wc loost in korte tijd veel water met vuil. Dat moet in één keer door de liggende buis.',
    anders: 'vuil blijft liggen en de buis raakt verstopt.',
    letop: 'Wavin noemt op blz. 13 bij 110 mm "minder dan 7 liter". Op blz. 15 staat 110 mm juist bij 7 liter of meer, en 90 mm bij 6 tot 7 liter. De app volgt blz. 15. Spoelt de wc met minder dan 6 liter? Dat staat niet in deze tabel.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12, 13 en 15' }],
    gecontroleerd: '2026-12-20'
  },
  vloerput: {
    maat: '50 tot 110 mm',
    titel: 'Vloerput',
    uitleg: 'Kijk naar de maat van de put.<br>Put 32 mm: buis 50 mm.<br>Put 40 of 50 mm: buis 75 mm, bij PE 63 mm.<br>Put 70 mm: buis 75 mm.<br>Put 100 mm: buis 110 mm.',
    waarom: 'Een te dunne buis loopt trager leeg en kan de sifon leegzuigen.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    letop: 'Wavin schrijft bij een put van 40 en 50 mm "63/75". De app leest dat als PE en pvc, zoals bij de andere toestellen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  verzameldik: {
    maat: '50 tot 110 mm',
    titel: 'Verzamelleiding: tel op',
    uitleg: 'Elk toestel heeft een getal (liter per seconde).<br>Wastafel, fontein, inloopdouche: 0,5.<br>Gootsteen, vaatwasser, wasmachine: 0,75.<br>Bad, douchebak: 1.<br>Wc van 6 tot 7 liter: 1,75. Grotere wc: 2.<br><br>Tel op wat op de buis uitkomt.<br>Tot 1: 50 mm.<br>Tot 2,5: 63 mm.<br>Tot 7,8: 75 mm.<br>Tot 21: 90 mm.<br>Tot 54: 110 mm.<br><br>Na een wc altijd minimaal 90 mm. De buis wordt nooit dunner in de richting van het water.',
    waarom: 'Boven het water moet lucht vrij kunnen stromen.',
    anders: 'de buis loopt vol en zuigt sifons leeg.',
    letop: 'De optelgrenzen zijn zelf uitgerekend met de formule en tabel van Wavin, voor een woning en 1 cm afschot per meter. Bij minder afschot of veel bochten is een dikkere buis nodig.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6, 12, 13, 14 en 46' }],
    gecontroleerd: '2026-12-20'
  },
  standdik: {
    maat: '75 tot 110 mm',
    titel: 'Standleiding',
    uitleg: 'Tel de getallen van alle toestellen op, net als bij de verzamelleiding.<br>Tot 27: 75 mm.<br>Tot 60: 90 mm.<br>Tot 125: 110 mm.<br><br>Nooit dunner dan de dikste buis die erop uitkomt. Met een wc dus minimaal 90 mm. Over de hele hoogte even dik.',
    waarom: 'Vallend water neemt veel lucht mee. Die moet er vrij door kunnen.',
    anders: 'sifons worden leeggezogen.',
    letop: 'De optelgrenzen zijn zelf uitgerekend met de formule en tabel van Wavin, voor een woning en een standleiding korter dan 10 m.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11, 17, 18 en 46' }],
    gecontroleerd: '2026-12-20'
  },

  // Naslag: afschot en lengte
  afschot: {
    maat: '1 cm per meter',
    titel: 'Gewoon afschot: 1 cm per meter',
    uitleg: 'Dit heet ook 1:100. Deze maat wordt meestal gekozen.',
    waarom: 'Het water moet snel genoeg stromen om vuil mee te nemen.',
    anders: 'vuil blijft liggen en de buis raakt verstopt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11' }],
    gecontroleerd: '2026-12-20'
  },
  afschotmin: {
    maat: '0,5 cm per meter',
    titel: 'Minimaal 0,5 cm per meter',
    uitleg: 'Dit heet ook 1:200.',
    waarom: 'Het water moet snel genoeg stromen om vuil mee te nemen.',
    anders: 'vuil blijft liggen en de buis raakt verstopt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11' }],
    gecontroleerd: '2026-12-20'
  },
  afschotmax: {
    maat: '2 cm per meter',
    titel: 'Maximaal 2 cm per meter',
    uitleg: 'Dit heet ook 1:50. Maak het afschot bij veel bochten liever niet groot.',
    waarom: 'Bij te veel afschot kan het water de buis afsluiten. Dan kan er geen lucht meer door.',
    anders: 'sifons kunnen worden leeggezogen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11 en 14' }],
    gecontroleerd: '2026-12-20'
  },
  toestellengte: {
    maat: '3,5 m',
    titel: 'Toestelleiding: maximaal 3,5 m',
    uitleg: 'Gemeten vanaf de sifon, met het stuk in de muur en vloer erbij. Is hij langer? Dan gelden voor de rest de regels van een verzamelleiding.',
    waarom: 'Een lange volle buis kan zijn eigen sifon leegzuigen.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12' }],
    gecontroleerd: '2026-12-20'
  },
  staandstuk: {
    maat: '1,5 m',
    titel: 'Staand stuk: maximaal 1,5 m',
    uitleg: 'Het rechtopstaande stuk in de leiding van één toestel.',
    waarom: 'Een staand stuk voert snel af. Is het te lang, dan trekt het water de sifon leeg.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11 en 13' }],
    gecontroleerd: '2026-12-20'
  },
  wclang: {
    maat: '5 tot 12 m',
    titel: 'Lange leiding met een wc',
    uitleg: 'Voor een liggende buis met één wc en één klein toestel, zoals een fontein.<br><br>110 mm, wc van 7 liter of meer:<br>5 m bij 0,5 cm per meter.<br>8 m bij 1 cm per meter.<br>12 m bij 2 cm per meter.<br><br>90 mm, wc van 6 tot 7 liter:<br>5 m bij 0,5 cm per meter.<br>8 m bij 0,75 cm per meter.<br>12 m bij 1 cm per meter.<br><br>De bochten zijn samen maximaal 135 graden. Bij 90 mm mag 180 graden vanaf 0,75 cm per meter.',
    waarom: 'Een lange buis met weinig water raakt snel verstopt.',
    anders: 'vuil blijft halverwege liggen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 14 en 15' }],
    gecontroleerd: '2026-12-20'
  },
  keukenlang: {
    maat: '5 m',
    titel: 'Lange leiding van een keuken',
    uitleg: 'Voor één keukenblok: 75 mm, maximaal 5 m, met 0,5 cm afschot per meter. De bochten zijn samen maximaal 135 graden.',
    waarom: 'Een lange buis met weinig water raakt snel verstopt.',
    anders: 'vuil blijft in de buis liggen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 14 en 15' }],
    gecontroleerd: '2026-12-20'
  },

  // Naslag: afstanden
  vijfd: {
    maat: '5 keer de buis',
    titel: 'Tussen twee aansluitingen',
    uitleg: 'Minimaal 5 keer de dikte van de verzamelleiding. Bij 110 mm is dat 55 cm. Is die buis minimaal 110 mm en is het toestel dat het verst van de standleiding zit klein, zoals een wastafel of gootsteen? Dan is 2 keer genoeg.',
    waarom: 'Het water moet eerst weer rustig stromen, met lucht erboven.',
    anders: 'aansluitingen hinderen elkaar.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 16' }],
    gecontroleerd: '2026-12-20'
  },
  nawc: {
    maat: '1 m',
    titel: 'Na een wc: 1 m niets',
    uitleg: 'Sluit in de eerste meter na een wc niets anders aan. Vóór de wc komen alleen andere wc\'s. Het mag wel als dat toestel een eigen ontspanningsleiding heeft.',
    waarom: 'Het water van de wc moet eerst weer rustig stromen.',
    anders: 'water van de wc kan in de andere leiding komen of de sifon verstoren.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 16 en 17' }],
    gecontroleerd: '2026-12-20'
  },
  wcbocht: {
    maat: '1 m',
    titel: 'Na een wc: 1 m geen bocht',
    uitleg: 'In de eerste meter van de liggende buis na een wc komt geen bocht. Zit er binnen 3 m een bocht? Sluit een volgend toestel dan pas 5 keer de buisdikte na die bocht aan.',
    waarom: 'Het water moet eerst weer rustig stromen, met lucht erboven.',
    anders: 'het water stuwt op in de bocht.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 16 en 17' }],
    gecontroleerd: '2026-12-20'
  },
  voordouche: {
    maat: '1 m',
    titel: 'Vóór een douche: 1 m',
    uitleg: 'Sluit in de laatste meter vóór een douche geen wc, wasmachine of vaatwasser aan.',
    waarom: 'Wavin geeft hier geen reden bij.',
    anders: 'vuil water kan in de douche omhoogkomen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 17' }],
    gecontroleerd: '2026-12-20'
  },
  bocht45: {
    maat: '45 graden',
    titel: 'Bochten en T-stukken',
    uitleg: 'In een liggende verzamelleiding zijn bochten maximaal 45 graden. Een aansluiting van opzij maak je met een T-stuk van 45 graden.',
    waarom: 'Boven het water moet lucht vrij kunnen stromen en er mag geen vuil blijven liggen.',
    anders: 'de buis vervuilt of raakt verstopt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12 en 15' }],
    gecontroleerd: '2026-12-20'
  },
  bovenop: {
    maat: '110 mm',
    titel: 'Van bovenaf aansluiten',
    uitleg: 'Liever niet. Het mag alleen als het niet anders kan, op een liggende buis van minimaal 110 mm, en niet voor een wc.',
    waarom: 'Water van boven verstoort de stroming en kan de buis afsluiten.',
    anders: 'sifons kunnen worden leeggezogen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 16' }],
    gecontroleerd: '2026-12-20'
  },
  voet: {
    maat: '25 cm',
    titel: 'Voet van de standleiding',
    uitleg: 'Ga onderaan naar de liggende buis met twee bochten van 45 graden en minimaal 25 cm buis ertussen. Geen haakse bocht.',
    waarom: 'Het vallende water stuwt hier op en geeft overdruk.',
    anders: 'sifons onderin kunnen leeg worden geblazen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 18 en 20' }],
    gecontroleerd: '2026-12-20'
  },
  vrijezone: {
    maat: '1 m',
    titel: 'Onderaan 1 m niets aansluiten',
    uitleg: 'Dit geldt in de standleiding en in de liggende buis erna. Is de standleiding hoger dan 10 m, dan wordt het 2 m.',
    waarom: 'Het vallende water stuwt hier op en geeft overdruk.',
    anders: 'sifons kunnen leeg worden geblazen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 18 en 20' }],
    gecontroleerd: '2026-12-20'
  },
  wcstand: {
    maat: '10 cm',
    titel: 'Wc direct op de standleiding',
    uitleg: 'De bovenkant van het water in de wc ligt minimaal 10 cm hoger dan de onderkant van de aansluiting op de standleiding.',
    waarom: 'Zo stroomt vuil van een hogere verdieping niet je wc in.',
    anders: 'je ziet vuil van boven in je wc.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 19' }],
    gecontroleerd: '2026-12-20'
  },

  // Naslag: aansluithoogtes. Voorbeelden van fabrikanten en vuistregels, altijd met een waarschuwing (letop).
  hwtafvoer: {
    maat: '61 cm',
    titel: 'Voorbeeld INK: afvoer op 61 cm',
    uitleg: 'Wastafel met kast, Aspekt van 100 cm breed, bovenkant op 90 cm. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'sifon of kranen passen niet en je moet de wand weer openmaken.',
    letop: 'Dit geldt alleen voor dit product. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'INK', plek: 'blz. 5' }],
    gecontroleerd: '2026-12-20'
  },
  hwtwater: {
    maat: '68 cm',
    titel: 'Voorbeeld INK: kranen op 68 cm',
    uitleg: 'Koud en warm zitten elk 10 cm naast het midden. Dezelfde wastafel als bij de afvoer. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'sifon of kranen passen niet en je moet de wand weer openmaken.',
    letop: 'Dit geldt alleen voor dit product. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'INK', plek: 'blz. 5' }],
    gecontroleerd: '2026-12-20'
  },
  hwtrand: {
    maat: '90 cm',
    titel: 'Voorbeeld INK: bovenkant op 90 cm',
    uitleg: 'De bovenkant van de wastafel. Bij een losse waskom is het 95 cm. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'INK noemt dit de gemiddelde hoogte.',
    anders: 'de wastafel hangt te hoog of te laag voor de gebruiker.',
    letop: 'Dit geldt alleen voor dit product. Kijk altijd in de tekening van jouw product. Dobbit noemt 85 cm.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'INK', plek: 'blz. 5 en 6' }],
    gecontroleerd: '2026-12-20'
  },
  hwtafvoerv: {
    maat: '50 tot 60 cm',
    titel: 'Vuistregel: afvoer wastafel',
    uitleg: 'Sanitino noemt 50 tot 60 cm, het liefst 55. Dobbit noemt 52 cm. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'Zit de afvoer te hoog, dan loopt de sifon niet goed leeg.',
    anders: 'water blijft staan en de afvoer raakt sneller verstopt.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'SAN', plek: 'onder wastafel' }, { soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder lavabo' }],
    gecontroleerd: '2026-12-20'
  },
  hwtwaterv: {
    maat: '55 tot 65 cm',
    titel: 'Vuistregel: kranen wastafel',
    uitleg: 'De hoekstopkranen onder de wastafel. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'sifon of kranen passen niet en je moet de wand weer openmaken.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'SAN', plek: 'onder wastafel' }, { soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder lavabo' }],
    gecontroleerd: '2026-12-20'
  },
  hfonafvoer: {
    maat: '45 tot 65 cm',
    titel: 'Vuistregel: afvoer fontein',
    uitleg: 'Toilet Direct noemt 45 tot 60 cm, gemeten op het midden van de buis. Dobbit noemt 65 cm. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De hoogte hangt af van de sifon.',
    anders: 'sifon of kranen passen niet en je moet de wand weer openmaken.',
    letop: 'De bronnen verschillen. Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'TD', plek: 'tabel met maten' }, { soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder handwasbakje' }],
    gecontroleerd: '2026-12-20'
  },
  hfonwater: {
    maat: '55 tot 65 cm',
    titel: 'Vuistregel: kraan fontein',
    uitleg: 'Toilet Direct noemt 55 tot 65 cm. Dobbit noemt 65 cm. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De hoogte hangt af van de sifon.',
    anders: 'sifon of kranen passen niet en je moet de wand weer openmaken.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'TD', plek: 'tabel met maten' }, { soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder handwasbakje' }],
    gecontroleerd: '2026-12-20'
  },
  hfonrand: {
    maat: '85 tot 90 cm',
    titel: 'Vuistregel: bovenkant fontein',
    uitleg: 'Met kleine kinderen in huis wordt 80 cm genoemd. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'Op deze hoogte was je je handen zonder te bukken.',
    anders: 'de fontein hangt te hoog of te laag.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'TD', plek: 'tabel met maten' }, { soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder handwasbakje' }],
    gecontroleerd: '2026-12-20'
  },
  hwcafvoer: {
    maat: '23 cm',
    titel: 'Voorbeeld Geberit: afvoer op 23 cm',
    uitleg: 'Hangende wc op een Duofix-frame van 112 cm hoog, gemeten op het midden van de afvoer. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'de pot past niet op het frame.',
    letop: 'Dit staat in twee oudere handleidingen (2012 en 2013). Kijk altijd in de handleiding van jouw frame.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'GEB', plek: 'blz. 2' }, { soort: 'Voorschrift fabrikant', bron: 'GEB13', plek: 'blz. 3' }],
    gecontroleerd: '2026-12-20'
  },
  hwcrand: {
    maat: '41 cm',
    titel: 'Voorbeeld Geberit: bovenkant pot op 41 cm',
    uitleg: 'Zonder bril. Geberit geeft ruimte van 40 tot 43 cm. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'de wc zit te hoog of te laag.',
    letop: 'Dit staat in twee oudere handleidingen (2012 en 2013). Kijk altijd in de handleiding van jouw frame. Dobbit noemt ook 40 tot 43 cm.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'GEB', plek: 'blz. 2' }, { soort: 'Voorschrift fabrikant', bron: 'GEB13', plek: 'blz. 3' }],
    gecontroleerd: '2026-12-20'
  },
  hwcwater: {
    maat: '80 tot 100 cm',
    titel: 'Vuistregel: water voor het frame',
    uitleg: 'De wateraansluiting in het frame van een hangende wc. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De hoogte hangt af van het frame.',
    anders: 'de waterleiding komt niet goed uit bij het reservoir.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder hangtoilet' }],
    gecontroleerd: '2026-12-20'
  },
  hstaand: {
    maat: '18 cm',
    titel: 'Vuistregel: afvoer staande wc',
    uitleg: 'Voor een wc met een afvoer naar achteren (PK). Gemeten van de vloer tot het midden van de buis.',
    waarom: 'De uitgang van de pot moet precies op de buis passen.',
    anders: 'de wc sluit niet goed aan en kan lekken.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'BE', plek: 'onder PK' }],
    gecontroleerd: '2026-12-20'
  },
  hstaandwater: {
    maat: '20 tot 30 cm',
    titel: 'Vuistregel: kraan staande wc',
    uitleg: 'Koud water voor een staande wc. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'de slang naar het reservoir past niet.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder staand toilet' }],
    gecontroleerd: '2026-12-20'
  },
  hdouche: {
    maat: '115 cm',
    titel: 'Vuistregel: douchekraan',
    uitleg: 'De aansluitpunten in de muur, 15,3 cm uit elkaar. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'Zo kun je de kraan makkelijk bedienen.',
    anders: 'de kraan zit te hoog of te laag.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder douche' }],
    gecontroleerd: '2026-12-20'
  },
  hdouchekop: {
    maat: '200 tot 220 cm',
    titel: 'Vuistregel: vaste douchekop',
    uitleg: 'Sanitino noemt 200 cm. Dobbit noemt ongeveer 220 cm. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'Je moet er makkelijk onder kunnen staan.',
    anders: 'je stoot je hoofd.',
    letop: 'De bronnen verschillen. Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'SAN', plek: 'onder douche' }, { soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder douche' }],
    gecontroleerd: '2026-12-20'
  },
  hbad: {
    maat: '15 cm',
    titel: 'Vuistregel: badkraan aan de wand',
    uitleg: 'De aansluitpunten zitten ongeveer 15 cm boven de rand van het bad en 15,3 cm uit elkaar. Meet vanaf de badrand, niet vanaf de vloer. Sanitino meet wel vanaf de vloer: 65 tot 95 cm.',
    waarom: 'Baden verschillen in hoogte.',
    anders: 'de kraan hangt te dicht op de rand of te hoog.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder bad' }, { soort: 'Praktijkadvies', bron: 'SAN', plek: 'onder bad' }],
    gecontroleerd: '2026-12-20'
  },
  hkeukafvoer: {
    maat: '55 cm',
    titel: 'Voorbeeld Nuva: afvoer gootsteen',
    uitleg: 'Uit een tekening voor een keuken met eiland. Gemeten vanaf de vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'de sifon of de kast past niet.',
    letop: 'Deze tekening hoort bij één nieuwbouwproject en is volgens Nuva niet bindend. Kijk altijd op de tekening van jouw keuken.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'NUV', plek: 'blz. 28' }],
    gecontroleerd: '2026-12-20'
  },
  hkeukwater: {
    maat: '65 cm',
    titel: 'Voorbeeld Nuva: water keukenkraan',
    uitleg: 'Koud en warm water. Gemeten vanaf de vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'je kunt niet goed bij de kranen.',
    letop: 'Deze tekening hoort bij één nieuwbouwproject en is volgens Nuva niet bindend. Kijk altijd op de tekening van jouw keuken.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'NUV', plek: 'blz. 28' }],
    gecontroleerd: '2026-12-20'
  },
  hkeukv: {
    maat: '45 tot 60 cm',
    titel: 'Vuistregel: gootsteen',
    uitleg: 'Dobbit noemt 45 tot 60 cm, voor afvoer en water. Sanitino noemt voor de afvoer 45 tot 50 cm, en lager bij een diepe spoelbak. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'Er moet ruimte zijn voor de sifon en voor afschot.',
    anders: 'de sifon past niet of de buis krijgt te weinig afschot.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder spoelbak' }, { soort: 'Praktijkadvies', bron: 'SANK', plek: 'eerste deel' }],
    gecontroleerd: '2026-12-20'
  },
  hvaatafvoer: {
    maat: '45 cm',
    titel: 'Voorbeeld Nuva: afvoer vaatwasser',
    uitleg: 'Uit een tekening voor een keuken met eiland. Gemeten vanaf de vloer.',
    waarom: 'De bron geeft geen reden bij deze maat.',
    anders: 'de slang past niet goed.',
    letop: 'Deze tekening hoort bij één nieuwbouwproject en is volgens Nuva niet bindend. Kijk altijd op de tekening van jouw keuken.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'NUV', plek: 'blz. 28' }],
    gecontroleerd: '2026-12-20'
  },
  hvaatwater: {
    maat: '55 cm',
    titel: 'Voorbeeld Nuva: water vaatwasser',
    uitleg: 'Koud water. Gemeten vanaf de vloer. Zet de kraan niet achter de vaatwasser.',
    waarom: 'Je moet erbij kunnen zonder het apparaat eruit te halen.',
    anders: 'bij een lek kun je de kraan niet snel dichtdraaien.',
    letop: 'Deze tekening hoort bij één nieuwbouwproject en is volgens Nuva niet bindend. Kijk altijd op de tekening van jouw keuken.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'NUV', plek: 'blz. 25 en 28' }],
    gecontroleerd: '2026-12-20'
  },
  hvaatv: {
    maat: '40 tot 60 cm',
    titel: 'Vuistregel: afvoer vaatwasser',
    uitleg: 'Niet hoger dan de vaatwasser zelf. Gemeten vanaf de afgewerkte vloer.',
    waarom: 'Dan pompt de machine het water makkelijk weg.',
    anders: 'de pomp krijgt het water niet goed weg.',
    letop: 'Dit is een vuistregel, geen voorschrift. De bron zegt niet waar het getal vandaan komt. Kijk altijd in de tekening van jouw product.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'PMG', plek: 'onder vaatwasser' }],
    gecontroleerd: '2026-12-20'
  },
  hwas: {
    maat: '60 tot 100 cm',
    titel: 'Voorbeeld Electrolux: afvoer wasmachine',
    uitleg: 'De hoogte van de afvoerslang bij model EFI61X84G. De buis is vanbinnen minimaal 38 mm en er moet lucht bij de slang kunnen.',
    waarom: 'Electrolux geeft geen reden voor de hoogte. Volgens Sanitino loopt de machine te laag vanzelf leeg en krijgt de pomp het te hoog zwaar.',
    anders: 'de machine stopt met een storing.',
    letop: 'Dit geldt alleen voor dit product. Kijk altijd in de handleiding van jouw wasmachine. Dobbit noemt minimaal 65 cm.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'ELX', plek: 'blz. 10' }, { soort: 'Praktijkadvies', bron: 'SAN', plek: 'onder wasmachine' }],
    gecontroleerd: '2026-12-20'
  },
  hwasmax: {
    maat: '100 cm',
    titel: 'Voorbeeld Miele: maximaal 100 cm',
    uitleg: 'Zo hoog kan de pomp het water wegpompen. Voor hoger heeft Miele een andere pomp.',
    waarom: 'De pomp kan het water niet hoger krijgen.',
    anders: 'het water wordt niet goed weggepompt.',
    letop: 'Dit geldt alleen voor dit product. Kijk altijd in de handleiding van jouw wasmachine.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'MIE', plek: 'blz. 26 en 27' }],
    gecontroleerd: '2026-12-20'
  },
  basisafvoer: {
    titel: 'Elk toestel heeft een getal',
    uitleg: 'Dat getal heet de basisafvoer: hoeveel liter per seconde een toestel maximaal moet kunnen lozen. Een wastafel is 0,5, een gootsteen 0,75 en een bad 1.',
    waarom: 'Uit dit getal volgt hoe dik de buis moet zijn.',
    anders: 'je kiest een te dunne buis.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11, 13 en 14' }],
    gecontroleerd: '2026-12-20'
  },
  verz50: {
    maat: '50 mm',
    titel: 'Samen tot 1: 50 mm',
    uitleg: 'Bijvoorbeeld een wastafel (0,5) en een inloopdouche (0,5) op één verzamelleiding.',
    waarom: 'Boven het water moet lucht vrij kunnen stromen.',
    anders: 'de buis loopt vol en zuigt sifons leeg.',
    letop: 'De optelgrens is zelf uitgerekend met de formule en tabel van Wavin, voor een woning en 1 cm afschot per meter. Bij minder afschot of veel bochten is een dikkere buis nodig.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 13, 14 en 46' }],
    gecontroleerd: '2026-12-20'
  },
  verz75: {
    maat: '75 mm',
    titel: 'Met een bad of keuken: 75 mm',
    uitleg: 'Samen tot 2,5 geeft de tabel 63 mm. Maar de toestelleiding van een bad, douchebak, gootsteen of machine is in pvc al 75 mm, en een afvoer wordt nooit dunner. Dus 75 mm. Dat is genoeg tot samen 7,8, zolang er geen wc op zit.',
    waarom: 'Boven het water moet lucht vrij kunnen stromen.',
    anders: 'de buis loopt vol en zuigt sifons leeg.',
    letop: 'De optelgrens is zelf uitgerekend met de formule en tabel van Wavin, voor een woning en 1 cm afschot per meter. Bij minder afschot of veel bochten is een dikkere buis nodig.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6, 13, 14 en 46' }],
    gecontroleerd: '2026-12-20'
  },
  verzwc: {
    maat: '90 mm',
    titel: 'Na een wc: minimaal 90 mm',
    uitleg: 'Ook als je met optellen op een dunnere buis uitkomt. Is de afvoer van de wc zelf 110 mm? Dan blijft de buis erna ook 110 mm.',
    waarom: 'Een wc loost in korte tijd veel water met vuil. Dat moet in één keer door de liggende buis.',
    anders: 'vuil blijft liggen en de buis raakt verstopt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6, 12 en 46' }],
    gecontroleerd: '2026-12-20'
  },
  nooitdunner: {
    titel: 'Nooit dunner',
    uitleg: 'Een afvoer wordt in de richting van het water nooit dunner.',
    waarom: 'Vernauwingen zijn volgens Wavin niet toegestaan. Een reden staat er niet bij.',
    anders: 'vuil kan blijven hangen en de buis raakt verstopt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6' }],
    gecontroleerd: '2026-12-20'
  },
  verloop: {
    titel: 'Bovenkant gelijk',
    uitleg: 'Wordt een liggende buis dikker, gebruik dan een excentrisch verloopstuk. De bovenkant van beide buizen ligt op één hoogte.',
    waarom: 'Zo kan lucht blijven stromen en stroomt vuil niet terug.',
    anders: 'de lucht kan er niet goed langs en vuil stroomt terug in de dunne buis.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6, 12 en 15' }],
    gecontroleerd: '2026-12-20'
  },
  geenstaand: {
    titel: 'Niet plat op de standleiding',
    uitleg: 'Sluit een toestel niet zonder staand stuk op de standleiding aan. Wavin raadt dat af.',
    waarom: 'Vuil uit de standleiding kan de liggende leiding en de sifon in komen.',
    anders: 'je leiding en sifon vervuilen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11 en 12' }],
    gecontroleerd: '2026-12-20'
  },
  muurstuk: {
    maat: '0,5 m',
    titel: 'Muurbuis: maximaal 0,5 m',
    uitleg: 'Het liggende stuk vanaf de sifon, tot aan het staande stuk.',
    waarom: 'Een dunne of lange volle buis kan zijn eigen sifon leegzuigen.',
    anders: 'je sifon raakt leeg en het kan gaan stinken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 11, 12 en 13' }],
    gecontroleerd: '2026-12-20'
  }
};
