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
    gecontroleerd: '2026-12-23'
  },
  nawc: {
    maat: '1 m',
    titel: 'Na een wc: 1 m niets',
    uitleg: 'Sluit in de eerste meter na een wc niets anders aan. Vóór de wc komen alleen andere wc\'s. Het mag wel als dat toestel een eigen ontspanningsleiding heeft.',
    waarom: 'Het water van de wc moet eerst weer rustig stromen.',
    anders: 'water van de wc kan in de andere leiding komen of de sifon verstoren.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 16 en 17' }],
    gecontroleerd: '2026-12-23'
  },
  wcbocht: {
    maat: '1 m',
    titel: 'Na een wc: 1 m geen bocht',
    uitleg: 'In de eerste meter van de liggende buis na een wc komt geen bocht. Zit er binnen 3 m een bocht? Sluit een volgend toestel dan pas 5 keer de buisdikte na die bocht aan.',
    waarom: 'Het water moet eerst weer rustig stromen, met lucht erboven.',
    anders: 'het water stuwt op in de bocht.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 16 en 17' }],
    gecontroleerd: '2026-12-23'
  },
  voordouche: {
    maat: '1 m',
    titel: 'Vóór een douche: 1 m',
    uitleg: 'Sluit in de laatste meter vóór een douche geen wc, wasmachine of vaatwasser aan.',
    waarom: 'Wavin geeft hier geen reden bij.',
    anders: 'vuil water kan in de douche omhoogkomen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 17' }],
    gecontroleerd: '2026-12-23'
  },
  bocht45: {
    maat: '45 graden',
    titel: 'Bochten en T-stukken',
    uitleg: 'In een liggende verzamelleiding zijn bochten maximaal 45 graden. Een aansluiting van opzij maak je met een T-stuk van 45 graden.',
    waarom: 'Boven het water moet lucht vrij kunnen stromen en er mag geen vuil blijven liggen.',
    anders: 'de buis vervuilt of raakt verstopt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 12 en 15' }],
    gecontroleerd: '2026-12-23'
  },
  bovenop: {
    maat: '110 mm',
    titel: 'Van bovenaf aansluiten',
    uitleg: 'Liever niet. Het mag alleen als het niet anders kan, op een liggende buis van minimaal 110 mm, en niet voor een wc.',
    waarom: 'Water van boven verstoort de stroming en kan de buis afsluiten.',
    anders: 'sifons kunnen worden leeggezogen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 16' }],
    gecontroleerd: '2026-12-23'
  },
  voet: {
    maat: '25 cm',
    titel: 'Voet van de standleiding',
    uitleg: 'Ga onderaan naar de liggende buis met twee bochten van 45 graden en minimaal 25 cm buis ertussen. Geen haakse bocht.',
    waarom: 'Het vallende water stuwt hier op en geeft overdruk.',
    anders: 'sifons onderin kunnen leeg worden geblazen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 18 en 20' }],
    gecontroleerd: '2026-12-23'
  },
  vrijezone: {
    maat: '1 m',
    titel: 'Onderaan 1 m niets aansluiten',
    uitleg: 'Dit geldt in de standleiding en in de liggende buis erna. Is de standleiding hoger dan 10 m, dan wordt het 2 m.',
    waarom: 'Het vallende water stuwt hier op en geeft overdruk.',
    anders: 'sifons kunnen leeg worden geblazen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 18 en 20' }],
    gecontroleerd: '2026-12-23'
  },
  wcstand: {
    maat: '10 cm',
    titel: 'Wc direct op de standleiding',
    uitleg: 'De bovenkant van het water in de wc ligt minimaal 10 cm hoger dan de onderkant van de aansluiting op de standleiding.',
    waarom: 'Zo stroomt vuil van een hogere verdieping niet je wc in.',
    anders: 'je ziet vuil van boven in je wc.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 19' }],
    gecontroleerd: '2026-12-23'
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
  },
  bocht90: {
    titel: 'Haakse bocht: liever niet',
    uitleg: 'In een afvoer gebruik je bochten van 45 graden. Een bocht van 90 graden mag alleen als er echt geen ruimte is en er niet te veel water doorheen gaat.',
    waarom: 'Een haakse bocht stuwt het water sterk op.',
    anders: 'de lucht kan er niet meer langs.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6' }],
    gecontroleerd: '2026-12-23'
  },
  tstroom: {
    titel: 'Met de stroom mee',
    uitleg: 'Een T-stuk van 45 graden wijst altijd met de stroom mee.',
    waarom: 'Het water uit de zijbuis stroomt dan dezelfde kant op.',
    anders: 'Wavin noemt geen gevolg. Logisch is dat het water botst en opstuwt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6' }],
    gecontroleerd: '2026-12-23'
  },
  tstand: {
    titel: 'Op de standleiding: haaks',
    uitleg: 'Een liggende buis sluit je haaks aan op de standleiding, met een T-stuk van 88 graden. Dat is net geen 90, zodat je buis op afschot kan liggen.',
    waarom: 'Bij een schuine aansluiting kan het water de standleiding eerder afsluiten.',
    anders: 'er komt geen lucht meer langs en sifons worden leeggezogen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6, 18 en 19' }],
    gecontroleerd: '2026-12-23'
  },
  tegenover: {
    maat: '50 cm',
    titel: 'Niet recht tegenover elkaar',
    uitleg: 'Komen er op één verdieping links en rechts buizen op de standleiding? Zet ze minimaal 50 cm in hoogte uit elkaar. Of gebruik een dubbel haaks T-stuk. Dat mag wel.',
    waarom: 'Zo spoelt water van de ene buis niet in de andere.',
    anders: 'er komt vuil water in de buis aan de overkant.',
    letop: 'Wavin tekent dit voor een hoek van 90 tot 180 graden tussen de buizen. Is de hoek kleiner dan 90 graden, dan mogen ze op dezelfde hoogte.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 19 en 20' }],
    gecontroleerd: '2026-12-23'
  },
  versleping: {
    maat: '1,5 m',
    titel: 'Versleping: maximaal 1,5 m',
    uitleg: 'Verspringt de standleiding opzij? Voorkom dat als het kan. Moet het toch, dan is het schuine stuk maximaal 1,5 m en zijn de bochten maximaal 45 graden.',
    waarom: 'Bij een sprong kan de lucht minder goed langs het water.',
    anders: 'sifons worden leeggezogen of leeggeblazen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 17 en 20' }],
    gecontroleerd: '2026-12-23'
  },
  ontbramen: {
    titel: 'Haaks zagen en ontbramen',
    uitleg: 'Zaag de buis recht af. Haal daarna de bramen weg, binnen en buiten.',
    waarom: 'Aan een braam blijft vuil hangen.',
    anders: 'op die plek ontstaat een verstopping.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 27, 28 en 43' }],
    gecontroleerd: '2026-12-23'
  },
  insteek: {
    titel: 'Teken af hoe diep hij gaat',
    uitleg: 'Zet een streep op de buis. Schuif hem tot die streep in de mof.',
    waarom: 'Zo zie je of de buis ver genoeg in de mof zit.',
    anders: 'de verbinding is te kort en kan lekken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 28 en 29' }],
    gecontroleerd: '2026-12-23'
  },
  lijmdik: {
    titel: 'Lijm: buis dik, mof dun',
    uitleg: 'Maak eerst beide delen schoon met reiniger. Smeer dan de buis dik in en de mof dun. Schuif ze snel in elkaar en veeg de lijmrand weg.',
    waarom: 'Bij te veel lijm in de mof duwt de buis de lijm naar binnen.',
    anders: 'de lijm verzwakt het hulpstuk of maakt een rand waar vuil aan blijft hangen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 28 en 29' }],
    gecontroleerd: '2026-12-23'
  },
  lijmkou: {
    maat: '5 graden',
    titel: 'Lijmen onder 5 graden',
    uitleg: 'Onder 5 graden zijn extra maatregelen nodig. Ga dan ook heel voorzichtig met pvc om. Boven 25 graden moet je juist heel snel werken.',
    waarom: 'Bij kou slaat er vocht neer op de buis. Pvc kan bij kou ook sneller breken.',
    anders: 'de lijm hecht slecht of de buis barst.',
    letop: 'Het gevolg staat niet zo in de bron. Dat is een eigen uitleg. De lijm droogt bij kou ook veel langzamer.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 27 tot en met 30' }],
    gecontroleerd: '2026-12-23'
  },
  manchetgrond: {
    titel: 'In de grond: manchet',
    uitleg: 'Onder de grond gebruik je verbindingen met een rubber manchet. Lijmen raadt Wavin daar af.',
    waarom: 'Grond zakt. Een manchet kan een beetje meebewegen, lijm niet.',
    anders: 'de buis of de verbinding breekt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 27 en 30' }],
    gecontroleerd: '2026-12-23'
  },
  trekvast: {
    titel: 'Een manchet houdt niet vast',
    uitleg: 'Een lijmverbinding kan niet uit elkaar schuiven. Een manchet wel. Zet bij een manchet de buis daarom vast met klembeugels, vooral bij de bocht onderaan de standleiding.',
    waarom: 'Stromend water, warmte en kou en een verstopping duwen de buis uit de mof.',
    anders: 'de verbinding schiet los.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 27 en 32' }],
    gecontroleerd: '2026-12-23'
  },
  beugel: {
    maat: '15 keer de buis',
    titel: 'Beugels, liggende buis',
    uitleg: 'Om de 15 keer de dikte van de buis komt een beugel. Bij 50 mm is dat 75 cm en bij 110 mm ongeveer 1,65 m. Altijd minimaal 0,5 m en maximaal 2 m.',
    waarom: 'Zo hangt de buis niet door en blijft hij op afschot.',
    anders: 'er ontstaat een kuil waar vuil in blijft liggen.',
    letop: 'Wavin geeft de afstand, maar geen reden. De reden en het gevolg zijn een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 32' }],
    gecontroleerd: '2026-12-23'
  },
  beugelstaand: {
    maat: '25 tot 30 keer de buis',
    titel: 'Beugels, staande buis',
    uitleg: 'Om de 25 tot 30 keer de dikte van de buis komt een beugel. Bij 75 mm is dat ongeveer 2 m. Altijd minimaal 0,5 m en maximaal 2,5 m.',
    waarom: 'Een staande buis buigt minder snel door dan een liggende.',
    anders: 'de buis komt los te staan.',
    letop: 'Wavin geeft de afstand, maar geen reden. De reden en het gevolg zijn een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 32' }],
    gecontroleerd: '2026-12-23'
  },
  expansie: {
    maat: '10 mm',
    titel: 'Pvc zet uit',
    uitleg: 'Een buis van 10 m wordt ongeveer 10 mm langer als hij 20 graden warmer wordt. Laat daarom een paar mm ruimte bij bochten en T-stukken.',
    waarom: 'Pvc is hard. Kan het geen kant op, dan ontstaan grote krachten.',
    anders: 'buizen, beugels of verbindingen gaan stuk.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 24 en 31' }],
    gecontroleerd: '2026-12-23'
  },
  expansiemof: {
    titel: 'Expansiemof in de standleiding',
    uitleg: 'Een lange mof waarin de buis kan schuiven. Alleen in een staande buis, met de open kant naar boven. Eronder zit een vaste beugel, erboven een beugel waarin de buis kan glijden.',
    waarom: 'De buis kan dan langer en korter worden.',
    anders: 'er komen grote krachten op de vloeren en de aansluitingen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 31 en 32' }],
    gecontroleerd: '2026-12-23'
  },
  oudijzer: {
    titel: 'Gietijzer',
    uitleg: 'IJzeren buis, zwaar en hard. Je vindt hem binnen als standleiding en onder de vloer.',
    waarom: 'Je moet weten wat het is voordat je zaagt.',
    anders: 'je kiest het verkeerde gereedschap of de verkeerde koppeling.',
    letop: 'Waar je hem in huis vindt, is algemene vakkennis en geen maat uit een bron.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'DUK', plek: 'blz. 37 en 83' },
      { soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 12' }],
    gecontroleerd: '2026-12-23'
  },
  oudgres: {
    titel: 'Gres',
    uitleg: 'Buis van gebakken klei, ook wel keramische buis. Je vindt hem vooral buiten in de grond.',
    waarom: 'Gres is hard en breekt als steen.',
    anders: 'er springt een stuk uit en de koppeling sluit niet.',
    letop: 'Dat gres breekt als steen, is algemene vakkennis en geen maat uit een bron.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'SWE', plek: 'blz. 3 en 4' },
      { soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 12' }],
    gecontroleerd: '2026-12-23'
  },
  asbest: {
    titel: 'Twijfel je? Stop',
    uitleg: 'Oude standleidingen en rioolbuizen kunnen van asbestcement zijn. Lijkt een buis op cement en weet je niet zeker wat het is? Zaag, boor en breek dan niet. Laat hem eerst onderzoeken.',
    waarom: 'Asbestcement bevat asbestvezels.',
    anders: 'je ademt asbest in.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'IPLO', plek: 'leidingen en buizen' }],
    gecontroleerd: '2026-12-23'
  },
  koppeling: {
    titel: 'Koppeling met klembanden',
    uitleg: 'Een rubber mof met stalen klembanden verbindt twee buizen van verschillend materiaal of verschillende dikte. Meet van beide buizen de buitenkant en kies daar de koppeling bij.',
    waarom: 'Oude buizen hebben andere buitenmaten dan pvc.',
    anders: 'de koppeling past niet en gaat lekken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'FLX', plek: 'blz. 4, 5 en 26' },
      { soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 12' }],
    gecontroleerd: '2026-12-23'
  },
  koppelgrond: {
    titel: 'In de grond: vul goed aan',
    uitleg: 'Zet het midden van de koppeling op de naad. Draai de klembanden aan met de kracht die de fabrikant opgeeft. Vul de grond onder de buis zorgvuldig aan en stamp hem vast.',
    waarom: 'De buizen moeten allebei goed steun hebben.',
    anders: 'een buis zakt weg en de naad gaat open.',
    letop: 'Het gevolg staat niet in de bron. Dat is een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'FLX', plek: 'blz. 23 en 26' }],
    gecontroleerd: '2026-12-23'
  },
  onderkant: {
    titel: 'Onderkant gelijk',
    uitleg: 'Houd de binnenkant van beide buizen onderin zo veel mogelijk op één hoogte.',
    waarom: 'Dan is er zo min mogelijk een drempel.',
    anders: 'vuil blijft achter de rand hangen.',
    letop: 'Dit is iets anders dan bij een pvc-verloopstuk in huis. Daar ligt de bovenkant gelijk.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 12' }],
    gecontroleerd: '2026-12-23'
  },
  ijzersteun: {
    maat: '8,5 kg per meter',
    titel: 'Eerst steunen, dan zagen',
    uitleg: 'Een gietijzeren buis van 110 mm weegt leeg ongeveer 8,5 kg per meter. Zorg dat het deel boven de zaagsnede vastzit voordat je zaagt.',
    waarom: 'De steun onderaan draagt het gewicht van de hele standleiding.',
    anders: 'het bovenste deel komt naar beneden.',
    letop: 'Dit gewicht is van een nieuwe buis van Düker. Een oude buis kan een dikkere wand hebben en zwaarder zijn.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'DUK', plek: 'blz. 37 en 87' }],
    gecontroleerd: '2026-12-23'
  },
  ijzerzaag: {
    titel: 'Haaks afkorten',
    uitleg: 'Kort gietijzer af met een buissnijder, een bandzaag of een buizenzaag. Een slijptol alleen met een geleider. Haal daarna de scherpe rand weg.',
    waarom: 'De snede moet precies haaks op de buis staan.',
    anders: 'de koppeling sluit niet goed aan.',
    letop: 'Het gevolg staat niet in de bron. Dat is een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'DUK', plek: 'blz. 83 en 84' }],
    gecontroleerd: '2026-12-23'
  },
  gresstof: {
    titel: 'Nooit droog zagen',
    uitleg: 'Kort gres af met een buizenkniptang of met een diamantzaag met water of afzuiging. Draag bij het zagen ook een masker met P2-filter.',
    waarom: 'Bij het zagen van keramiek komt kwartsstof vrij. Dat komt diep in je longen.',
    anders: 'je kunt er stoflongen of longkanker van krijgen.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'VOL', plek: 'blz. 2 en 3' },
      { soort: 'Voorschrift fabrikant', bron: 'SWE', plek: 'blz. 13' }],
    gecontroleerd: '2026-12-23'
  },
  ontstopgrens: {
    titel: 'Altijd bij de erfgrens',
    uitleg: 'Bij de erfgrens komt altijd een ontstoppingsstuk: een stuk buis met een deksel.',
    waarom: 'Hier houdt jouw leiding op en begint die van de gemeente.',
    anders: 'je kunt niet zien aan welke kant de verstopping zit.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 23' },
      { soort: 'Praktijkadvies', bron: 'ZB', plek: 'blz. 1 en 2' }],
    gecontroleerd: '2026-12-23'
  },
  ontstopgevel: {
    maat: '5 m',
    titel: 'Langer dan 5 m: ook bij de gevel',
    uitleg: 'Is de leiding van de gevel tot de erfgrens langer dan 5 m? Dan komt er ook een ontstoppingsstuk direct buiten de gevel.',
    waarom: 'Een veer of slang komt maar een beperkt aantal bochten door.',
    anders: 'je kunt niet bij de verstopping.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 23' }],
    gecontroleerd: '2026-12-23'
  },
  ontstoptien: {
    maat: '10 m',
    titel: 'Lange buis: elke 10 m',
    uitleg: 'Zet in een lange liggende leiding elke 10 m een ontstoppingsstuk. Doe dat ook na veel bochten en vlak voordat de buis naar buiten gaat.',
    waarom: 'Op die plekken blijft eerder iets hangen en komt een veer moeilijk door.',
    anders: 'je moet de buis openzagen.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 43' }],
    gecontroleerd: '2026-12-23'
  },
  dekselboven: {
    titel: 'Deksel boven de buis',
    uitleg: 'Zet het deksel hoger dan de liggende buis, het liefst ook hoger dan de afvoeren in huis.',
    waarom: 'Bij een verstopping staat de hele buis vol.',
    anders: 'als je het deksel losdraait, loopt alles eruit.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 23 en 43' }],
    gecontroleerd: '2026-12-23'
  },
  dekselver: {
    maat: '10 tot 15 cm',
    titel: 'Deksel verder dan 10 tot 15 cm van de buis',
    uitleg: 'Houd het stuk naar het deksel zo kort mogelijk. Is het langer dan 10 tot 15 cm, gebruik dan een hulpstuk van 45 graden.',
    waarom: 'Een veer of slang moet de bocht de buis in kunnen maken.',
    anders: 'je krijgt het gereedschap er niet in.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 6 en 43' }],
    gecontroleerd: '2026-12-23'
  },
  klemdeksel: {
    titel: 'In de grond: klemdeksel',
    uitleg: 'Onder de grond gebruik je een ontstoppingsstuk met klemdeksel of een putje. Geen schroefdeksel van binnen.',
    waarom: 'Een schroefdeksel zit in de grond al na korte tijd vast.',
    anders: 'je krijgt hem niet meer open als het nodig is.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 11' }],
    gecontroleerd: '2026-12-23'
  },
  ontstopmiddel: {
    titel: 'Hoe ontstop je?',
    uitleg: 'Hogedruk met een spuitkop of een gewone waterslang werkt het best. Een veer mag ook, maar pas op in bochten. Wavin raadt chemische middelen en explosiepatronen af.',
    waarom: 'Een veer kan een bocht beschadigen. Bij chemische middelen kunnen gevaarlijke gassen ontstaan.',
    anders: 'je maakt de leiding stuk of brengt jezelf in gevaar.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 43' }],
    gecontroleerd: '2026-12-23'
  },
  terugkeer: {
    titel: 'Steeds weer verstopt?',
    uitleg: 'Dat wijst vaak op een fout in de aanleg: geen goed afschot, bouwvuil, bramen of een lange buis die weinig wordt gebruikt.',
    waarom: 'Op zulke plekken blijft steeds opnieuw vuil hangen.',
    anders: 'je blijft ontstoppen zonder dat het helpt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 43' }],
    gecontroleerd: '2026-12-23'
  },
  regen80: {
    maat: '65 m²',
    titel: 'Regenpijp 80 mm: tot 65 m² dak',
    uitleg: 'Voor een schuin dak tot 45 graden met een gewone zinken goot van type 37. Meet het dak langs de schuine kant. Een pijp van 100 mm kan ongeveer 115 m² aan, met een goot van type 44.',
    waarom: 'Bij een zware bui moet al het water weg kunnen.',
    anders: 'de goot loopt over.',
    letop: 'NedZink geeft liters per minuut. De m² zijn daaruit uitgerekend. De tabel van Wavin komt voor deze goot op ongeveer hetzelfde uit: 70 en 120 m².',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 31 tot en met 33' },
      { soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 30 en 31' }],
    gecontroleerd: '2026-12-23'
  },
  regentwee: {
    maat: '100 m²',
    titel: 'Groter dan 100 m²: twee pijpen',
    uitleg: 'Is het dakvlak groter dan 100 m², dan komen er minimaal twee regenpijpen.',
    waarom: 'Raakt er één verstopt, dan is er nog één.',
    anders: 'al het water blijft op het dak of in de goot staan.',
    letop: 'De bronnen geven de regel zonder reden. De reden is een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 32' },
      { soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 8' }],
    gecontroleerd: '2026-12-23'
  },
  gootlang: {
    maat: '10 of 20 m',
    titel: 'Goot per regenpijp',
    uitleg: 'Hoeveel meter goot mag er op één pijp van 80 mm uitkomen? Wavin zegt maximaal 10 m, NedZink maximaal 20 m. Bij 100 mm zeggen ze allebei 20 m.',
    waarom: 'Het water moet uit de hele goot op tijd bij de pijp zijn.',
    anders: 'de goot loopt aan het eind over.',
    letop: 'De bronnen spreken elkaar tegen. Met maximaal 10 m zit je bij allebei goed.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 30' },
      { soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 32' }],
    gecontroleerd: '2026-12-23'
  },
  gootafschot: {
    maat: '2 mm per meter',
    titel: 'Afschot van een zinken goot',
    uitleg: 'Een zinken goot in beugels loopt 2 mm per meter af naar de regenpijp.',
    waarom: 'Zo loopt de goot leeg.',
    anders: 'er blijft water en vuil in de goot staan.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 21' }],
    gecontroleerd: '2026-12-23'
  },
  tapeind: {
    maat: '5 cm',
    titel: 'Uitloop minimaal 5 cm in de pijp',
    uitleg: 'De uitloop van de goot heet het tapeind. Die steekt minimaal 5 cm in de regenpijp.',
    waarom: 'Zo valt het water in de pijp, ook als de goot beweegt.',
    anders: 'water loopt langs de muur.',
    letop: 'De reden en het gevolg staan niet in de bron. Dat is een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 27' }],
    gecontroleerd: '2026-12-23'
  },
  pijpruimte: {
    maat: '2 cm',
    titel: 'Ruimte onder de goot: minimaal 2 cm',
    uitleg: 'Tussen de onderkant van de goot en de bovenkant van de regenpijp blijft minimaal 2 cm vrij.',
    waarom: 'Zink en pvc worden langer als het warm wordt.',
    anders: 'de pijp drukt tegen de goot.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 27' },
      { soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 22' }],
    gecontroleerd: '2026-12-23'
  },
  pijpbeugel: {
    maat: '1,5 of 2 m',
    titel: 'Beugels van een regenpijp',
    uitleg: 'Een pvc-pijp krijgt maximaal om de 1,5 m een beugel, een zinken pijp maximaal om de 2 m. Bij zink zit de bovenste beugel minimaal 1 m onder de goot.',
    waarom: 'De pijp zit dan vast en de goot kan nog bewegen.',
    anders: 'de pijp gaat rammelen of komt los.',
    letop: 'Dit zijn geen tegenstrijdige bronnen: Wavin gaat over pvc, NedZink over zink. Het gevolg is een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 22' },
      { soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 27' }],
    gecontroleerd: '2026-12-23'
  },
  pijpsteek: {
    titel: 'In elkaar steken',
    uitleg: 'Steek de delen van een staande regenpijp buiten in elkaar. Niet lijmen en niet solderen. De bovenste pijp valt in de onderste, met de stroom mee.',
    waarom: 'De pijp moet langer en korter kunnen worden.',
    anders: 'de pijp trekt krom of scheurt los.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 21 en 22' },
      { soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 27' }],
    gecontroleerd: '2026-12-23'
  },
  koperzink: {
    titel: 'Nooit koper boven zink',
    uitleg: 'Er mag geen water van koper over zink stromen. Koper en zink mogen elkaar ook niet raken.',
    waarom: 'Koper tast zink aan.',
    anders: 'het zink gaat snel kapot en de goot gaat lekken.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'NZ', plek: 'blz. 136' }],
    gecontroleerd: '2026-12-23'
  },
  gootschoon: {
    titel: 'Goot schoonhouden',
    uitleg: 'Maak een goot regelmatig schoon. Staan er bomen boven, dan meer keren per jaar.',
    waarom: 'Bladeren, naalden en zaden verstoppen de pijp snel.',
    anders: 'de goot loopt over.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 21' }],
    gecontroleerd: '2026-12-23'
  },
  regenbuiten: {
    titel: 'Samen? Alleen buiten',
    uitleg: 'Is er één riool voor alles, dan komen regenwater en vuil water pas buiten het huis bij elkaar. De gemeente moet dat goedvinden.',
    waarom: 'Bij een zware bui loopt die buis helemaal vol.',
    anders: 'sifons in huis worden leeggetrokken of water komt omhoog.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 14 en 15' },
      { soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 10' }],
    gecontroleerd: '2026-12-23'
  },
  ontlast: {
    maat: '5 cm',
    titel: 'Overloop minimaal 5 cm lager',
    uitleg: 'Komt regenwater bij het vuile water, dan hoort er een ontlastconstructie in: een overloop onderaan de regenpijp. Die ligt minimaal 5 cm lager dan het laagste toestel in huis.',
    waarom: 'Is het riool vol, dan loopt het regenwater daar buiten weg.',
    anders: 'het water komt binnen omhoog.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 15' },
      { soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 10' }],
    gecontroleerd: '2026-12-23'
  },
  regenslot: {
    maat: '10 cm',
    titel: 'Waterslot bij regenwater: 10 cm',
    uitleg: 'Kan er rioolstank uit de regenpijp of goot komen? Dan komt er een sifon in met minimaal 10 cm water. Bij een apart regenriool is dat niet nodig.',
    waarom: 'Het water houdt rioollucht tegen.',
    anders: 'stank bij een balkon of dakraam.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'RW', plek: 'blz. 12 en 15' },
      { soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 10' }],
    gecontroleerd: '2026-12-23'
  },
  stelsel: {
    titel: 'Gemengd of gescheiden',
    uitleg: 'Gemengd: vuil water en regenwater gaan samen naar één riool. Gescheiden: elk heeft een eigen buis. Buizen voor vuil water zijn meestal roodbruin en voor regenwater grijs. Vraag de gemeente welk riool er ligt.',
    waarom: 'Een regenriool gaat niet naar de zuivering. Daar mag dus geen vuil water in.',
    anders: 'vuil water komt in een sloot of in de grond.',
    letop: 'Vertrouw niet alleen op de kleur, zeker niet bij oud werk.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 8 en 10' },
      { soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 23' }],
    gecontroleerd: '2026-12-23'
  },
  buitendik: {
    maat: '110 of 125 mm',
    titel: 'Dikte van de buitenleiding',
    uitleg: 'Bij een gemengd riool schrijven veel gemeenten 125 mm voor. Bij een gescheiden riool is regenwater standaard 125 mm en vuil water 110 of 125 mm.',
    waarom: 'Er moet genoeg ruimte zijn, maar het water moet ook vuil meenemen.',
    anders: 'de buis raakt verstopt.',
    letop: 'De gemeente beslist. Vraag het altijd na.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 8' }],
    gecontroleerd: '2026-12-23'
  },
  dekking: {
    maat: '40 tot 60 cm',
    titel: 'Minimaal 40 tot 60 cm grond erop',
    uitleg: 'Zo veel grond ligt er minimaal boven een buis in de tuin.',
    waarom: 'De buis bevriest dan niet en je raakt hem niet met een schep.',
    anders: 'de buis bevriest of gaat stuk bij het tuinieren.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 8' }],
    gecontroleerd: '2026-12-23'
  },
  gevelsteek: {
    maat: '10 cm',
    titel: 'Maximaal 10 cm uit de fundering',
    uitleg: 'De buis van binnen steekt maximaal ongeveer 10 cm uit de fundering. Daarna komt een deel dat kan bewegen. De doorvoer zelf is dicht voor gas en water.',
    waarom: 'Het huis blijft staan, maar de grond ernaast zakt.',
    anders: 'de buis breekt bij de gevel.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 23' }],
    gecontroleerd: '2026-12-23'
  },
  pendel: {
    maat: '10 tot 15 cm',
    titel: 'Pendelstuk: tot 10 of 15 cm zakken',
    uitleg: 'Een pendelstuk is een kort stuk buis met aan beide kanten een manchet. Het kan 10 tot 15 cm zakken opvangen. Zakt de grond meer, dan is iets flexibelers nodig, zoals een slang van ongeveer 1,5 m.',
    waarom: 'De twee manchetten draaien een beetje mee.',
    anders: 'de buis breekt of schiet los.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 9 en 10' }],
    gecontroleerd: '2026-12-23'
  },
  tegenschot: {
    maat: '10 tot 30 cm',
    titel: 'Loopt de leiding terug?',
    uitleg: 'Zakt de grond, dan kan de buis de verkeerde kant op gaan lopen. Dat heet tegenschot. Wavin verwacht dat je de leiding opnieuw moet leggen als de grond 10 tot 30 cm is gezakt.',
    waarom: 'Er blijft altijd water in de buis staan.',
    anders: 'het loopt langzaam weg en raakt steeds verstopt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 43' }],
    gecontroleerd: '2026-12-23'
  },
  geenregenpijp: {
    titel: 'Regenpijp hoort niet in de grond',
    uitleg: 'De dunne grijze regenpijp van de gevel gebruik je nooit als liggende buis in de grond.',
    waarom: 'Die buis is niet stijf genoeg.',
    anders: 'hij wordt platgedrukt.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'HK', plek: 'blz. 10' }],
    gecontroleerd: '2026-12-23'
  },
  vorstgrond: {
    titel: 'Goed bed, geen bevroren grond',
    uitleg: 'Leg pvc-buis niet op bevroren grond en vul ook niet aan met bevroren grond. Stamp de grond naast en boven de buis goed vast.',
    waarom: 'De buis moet overal steun hebben.',
    anders: 'de buis zakt plaatselijk weg.',
    letop: 'Het gevolg staat niet in de bron. Dat is een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'W26', plek: 'blz. 30' }],
    gecontroleerd: '2026-12-23'
  },
  klic: {
    maat: '3 werkdagen',
    titel: 'Graafmachine? Eerst een KLIC-melding',
    uitleg: 'Graaf je met een machine, dan doe je minimaal 3 werkdagen van tevoren een graafmelding bij het Kadaster. Je krijgt dan kaarten van kabels en leidingen. De aansluitingen naar huizen staan daar niet op. Vraag die na bij de netbeheerder.',
    waarom: 'Er liggen kabels en gasleidingen in de grond.',
    anders: 'je raakt een kabel of gasleiding.',
    bronnen: [{ soort: 'Wettelijke eis', bron: 'RO', plek: 'graafmelding' }],
    gecontroleerd: '2026-12-23'
  },
  ontstopvol: {
    titel: 'Droog of vol?',
    uitleg: 'Open bij een verstopping het ontstoppingsstuk bij de erfgrens. Is het droog, dan zit de verstopping op eigen terrein. Staat het vol, dan zit hij in het deel van de gemeente. Laat het open en bel de gemeente.',
    waarom: 'Het water komt niet verder dan de verstopping.',
    anders: 'je ontstopt aan de verkeerde kant en betaalt misschien zelf.',
    letop: 'Dit is het beleid van één gemeente. Kijk na hoe het in jouw gemeente werkt en waar de grens ligt.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'ZB', plek: 'blz. 2' }],
    gecontroleerd: '2026-12-23'
  },
  gemeentedeel: {
    titel: 'Jouw werk stopt bij de grens',
    uitleg: 'De eigenaar zorgt voor de leiding tot de erfgrens. Het deel daarna is van de gemeente. Werk daar niet zelf aan.',
    waarom: 'De gemeente beheert het hoofdriool en het stuk tot de grens.',
    anders: 'je betaalt de kosten zelf.',
    letop: 'De precieze grens verschilt per gemeente.',
    bronnen: [{ soort: 'Praktijkadvies', bron: 'ZB', plek: 'blz. 1 en 3' }],
    gecontroleerd: '2026-12-23'
  },
  reparatie: {
    maat: '2 cm',
    titel: 'Een stuk vervangen',
    uitleg: 'Haal het kapotte stuk eruit. Maak het gat ongeveer 2 cm langer dan het nieuwe stuk. Schuif op beide einden een koppeling, leg het nieuwe stuk ertussen en schuif de koppelingen over de naden.',
    waarom: 'Zonder die ruimte krijg je het nieuwe stuk er niet tussen.',
    anders: 'je moet de buis buigen en de naad blijft open.',
    letop: 'De reden en het gevolg staan niet in de bron. Dat is een eigen uitleg.',
    bronnen: [{ soort: 'Voorschrift fabrikant', bron: 'FLX', plek: 'blz. 23' }],
    gecontroleerd: '2026-12-23'
  }
};
