// Alle tekeningen. Vaste kleuren: koud blauw, warm rood, afvoer okergeel, ontluchting okergeel gestreept.
const INKT = '#173229', GROEN = '#0B7A55';
const AFVOER = '#E3A21A', AFVOERRAND = '#8A5C00', BINNEN = '#FFF3D6', WATER = '#9CCFE6';

const lijn = (d, kleur, dikte, extra = '') =>
  `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${dikte}" stroke-linejoin="round" ${extra}/>`;
const buis = (d, dikte = 16) => lijn(d, AFVOERRAND, dikte + 4) + lijn(d, AFVOER, dikte);
const tekst = (x, y, t, maat = 14, extra = '') => `<text x="${x}" y="${y}" font-size="${maat}" ${extra}>${t}</text>`;

// Toestellen, elk getekend in een vak van 60 bij 60.
const TOESTEL = {
  wc: '<rect x="43" y="4" width="11" height="52" rx="3"/><path d="M43 30H13q-4 0-3 5 4 15 18 17h15z"/><path d="M10 26h33" stroke-width="5"/>',
  wastafel: '<path d="M6 22h48l-5 13q-2 6-8 6H19q-6 0-8-6z"/><path d="M30 22V9h11v5" fill="none"/><path d="M30 41v6a5 5 0 0 0 10 0v-3h10" fill="none"/>',
  wastafelkaal: '<path d="M6 22h48l-5 13q-2 6-8 6H19q-6 0-8-6z"/><path d="M30 22V9h11v5" fill="none"/>',
  bad: '<path d="M4 26h52v6q0 18-15 18H19Q4 50 4 32z"/><path d="M15 50v5M45 50v5M46 26V13h-9v4" fill="none"/>',
  douche: '<path d="M50 54V8H24v6" fill="none"/><path d="M14 18q1-6 10-6t10 6z"/><path d="M18 25l-2 8M24 25v10M30 25l2 8" fill="none"/><rect x="5" y="50" width="50" height="6" rx="2"/>',
  wasmachine: '<rect x="9" y="5" width="42" height="50" rx="5"/><circle cx="30" cy="34" r="12"/><path d="M15 13h12M41 13h4" fill="none"/>',
  vaatwasser: '<rect x="9" y="5" width="42" height="50" rx="3"/><path d="M9 17h42M22 11h16M17 45h26M20 45V29M27 45V29M34 45V29M41 45V29" fill="none"/>',
  put: '<rect x="8" y="14" width="44" height="32" rx="4"/><path d="M17 22v16M26 22v16M35 22v16M44 22v16" fill="none"/>',
  liggend: '<path d="M4 18L56 26V42L4 34z"/>',
  staand: '<path d="M21 4h18v52H21z"/><path d="M39 22h16v12H39" />',
  dak: '<path d="M25 30V6h12v24z"/><path d="M4 48L30 24 56 48" fill="none" stroke-width="5"/>',
  gootsteen: '<path d="M13 25v12q0 6 6 6h22q6 0 6-6V25"/><path d="M3 25h54" stroke-width="5"/><path d="M27 23V11q0-6 6-6t6 6v3" fill="none"/>'
};
const toestel = (naam, x, y, maat = 60, vul = '#fff', dikte = 2.6) =>
  `<g transform="translate(${x} ${y}) scale(${maat / 60})" fill="${vul}" stroke="${INKT}" stroke-width="${dikte}" stroke-linejoin="round" stroke-linecap="round">${TOESTEL[naam]}</g>`;

const ICOON = {
  huis: '<path d="M3 12l9-8 9 8M6 10v10h12V10"/>',
  kaartjes: '<rect x="4" y="7" width="13" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/>',
  naslag: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',
  sluit: '<path d="M5 5l14 14M19 5L5 19"/>',
  terug: '<path d="M15 5l-7 7 7 7"/>',
  tandwiel: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900l2.100 2.100M17 17l2.100 2.100M4.900 19.100L7 17M17 7l2.100-2.100"/>',
  vink: '<path d="M5 13l4 4L19 7"/>',
  goed: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>'
};
const icoon = naam => `<svg class="icoon" viewBox="0 0 24 24" aria-hidden="true">${ICOON[naam]}</svg>`;

// Wit vlak met een maat. Tikken opent het waarom.
const tikmaat = (regel, x, y, b, inhoud) => `<g class="tikmaat" role="button" tabindex="0" data-regel="${regel}" aria-label="${INHOUD.regels[regel].titel}, tik voor uitleg"><rect x="${x}" y="${y}" width="${b}" height="46" rx="11" fill="#fff" stroke="${GROEN}" stroke-width="2"/>${inhoud}</g>`;
// Letter A, B of C om op te tikken.
const bol = (x, y, l) => `<g class="bol" data-keuze="${l}"><circle cx="${x}" cy="${y}" r="30" fill="transparent"/><circle class="stip" cx="${x}" cy="${y}" r="18" fill="#fff" stroke="${INKT}" stroke-width="2.500"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="${INKT}">${l}</text></g>`;
const naam = (x, y, t, maat = 14, extra = '') => tekst(x, y, t, maat, `font-weight="600" fill="${INKT}" ${extra}`);
const streep = (d, dikte = 2) => lijn(d, INKT, dikte);
const pijl = (d, kleur = GROEN) => lijn(d, kleur, 5, 'stroke-linecap="round"');
// Holle buis: rand en binnenkant, zodat je water kunt zien.
const hol = (d, dikte) => lijn(d, AFVOERRAND, dikte + 5) + lijn(d, BINNEN, dikte);
const tegels = (x, y, b, h, m = 20) => { let d = ''; for (let i = m; i < b; i += m) d += `M${x + i} ${y}v${h}`; for (let i = m; i < h; i += m) d += `M${x} ${y + i}h${b}`; return `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="#D9ECFB" stroke="${INKT}" stroke-width="2"/>${lijn(d, '#9DBCCB', 1.5)}`; };
const BELUCHTER = (x, y) => `<path d="M${x - 17} ${y}h34v-13q0-11-17-11t-17 11z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - 10} ${y - 8}h20" stroke="${INKT}" stroke-width="2.5"/>`;
const KAP = (x, y, b = 24) => `<path d="M${x - b} ${y}q${b}-${b} ${2 * b} 0z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;

// Alle buizen van les 1, in de volgorde van de les.
const ROUTE = [['M128 156V184', 'M166 158V184', 'M104 246V270'], ['M126 184L230 188'], ['M230 180V274'], ['M102 268L290 276L312 294H358'], ['M230 180V22']];
const doorsnede = `<rect width="358" height="256" fill="#DCEFF7"/><rect y="256" width="358" height="74" fill="#E9DFCB"/><path d="M60 96 179 14 298 96z" fill="#F3F6F4" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/><rect x="76" y="96" width="206" height="160" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M76 176H282" stroke="${INKT}" stroke-width="4"/><path d="M0 256H358" stroke="#4FA36F" stroke-width="4"/>`;
const toestellen = toestel('wastafelkaal', 102, 122, 50) + toestel('wc', 150, 124, 48) + toestel('wc', 84, 206, 48);

const TEKENING = {
  los: (naam, maat, vul) => `<svg width="${maat}" height="${maat}" viewBox="-3 0 66 60" aria-hidden="true">${toestel(naam, 0, 0, 60, vul)}</svg>`,

  // Beeld op een herhaalkaartje.
  kaartje(naam, vul) {
    if (naam === 'klep') return TEKENING.klep(true);
    if (naam === 'sifon') return `<svg width="130" height="118" viewBox="0 0 130 118" aria-hidden="true">${hol('M92 0V72a22 22 0 0 1-44 0V62a16 16 0 0 0-16-16H0', 22)}<clipPath id="ks"><rect y="58" width="130" height="60"/></clipPath>${lijn('M92 40V72a22 22 0 0 1-44 0V50', WATER, 22, 'clip-path="url(#ks)"')}</svg>`;
    if (naam === 'buizen') return `<svg width="150" height="118" viewBox="0 0 150 118" aria-hidden="true">${buis('M28 22V44M62 22V44M20 44L112 48', 10)}${buis('M112 4V100', 14)}${buis('M30 98L150 106', 12)}</svg>`;
    if (naam === 'dak') return `<svg width="150" height="118" viewBox="0 0 150 118" aria-hidden="true">${buis('M75 118V24', 20)}<path d="M6 92L63 54M87 54L144 92" fill="none" stroke="${INKT}" stroke-width="7" stroke-linecap="round"/><path d="M57 18q18-18 36 0z" fill="#fff" stroke="${INKT}" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
    return TEKENING.los(naam, 130, vul);
  },

  // Het huis. ligt: wat de klare lessen hebben toegevoegd. volgende: waar het bolletje klopt. feest: wat er net bij kwam.
  huis({ ligt = [], volgende = '', les = '', feest = '' } = {}) {
    const heeft = d => ligt.includes(d);
    const PLEK = { buizen: [204, 300], sifon: [168, 222], ontluchting: [204, 92], beluchter: [133, 192], dakdoorvoer: [204, 14], afschot: [150, 242], aansluitpunten: [266, 338], badafvoer: [124, 226], verzamelleiding: [176, 243], wcafvoer: [176, 326], hulpstukken: [236, 340], standleiding: [204, 300], verbindingen: [204, 288], oudebuis: [300, 404], ontstopping: [262, 392], regen: [352, 240], tuinleiding: [358, 408], badkamer2: [274, 196], water: [204, 290] };
    const nieuw = (d, inhoud) => heeft(d) ? `<g class="${feest === d ? 'feest' : ''}"><g class="erbij">${inhoud}</g></g>` : '';
    const mofje = (x, y, dik, h = 0) => mof(x, y, dik, h, undefined, 6);
    const stippel = (d, b) => d && lijn(d, AFVOER, b, 'stroke-dasharray="9 6"');
    const pijp = klas => `<g class="${klas}"><path class="groei" pathLength="1" d="M204.500 190V14" fill="none" stroke="${AFVOERRAND}" stroke-width="15"/><path class="groei" pathLength="1" d="M204.500 190V14" fill="none" stroke="${AFVOER}" stroke-width="11"/></g>`;
    const badge = (d, binnen, extra = '') => `<g transform="translate(${PLEK[d].join(' ')})" ${extra}><circle r="38" fill="transparent"/><g class="${feest ? 'plop' : 'klop'}"><circle r="25" fill="${GROEN}" stroke="#fff" stroke-width="4"/><path d="${binnen}" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
    const erin = [['buizen', 'de route van de buizen'], ['sifon', 'een sifon onder de wastafel'], ['ontluchting', 'de pijp door het dak'], ['beluchter', 'een extra beluchter'], ['dakdoorvoer', 'een dakdoorvoer met kap'], ['afschot', 'een liggende afvoer met afschot'], ['aansluitpunten', 'de aansluitpunten'], ['badafvoer', 'de afvoer van het bad'], ['verzamelleiding', 'de verzamelleiding'], ['wcafvoer', 'de afvoer van de wc'], ['hulpstukken', 'de hulpstukken en de afvoer van de keuken'], ['standleiding', 'de standleiding'], ['verbindingen', 'moffen en beugels'], ['oudebuis', 'de overgang naar de oude buis'], ['ontstopping', 'twee ontstoppingsstukken'], ['regen', 'een goot en regenpijp'], ['tuinleiding', 'de leiding door de tuin'], ['badkamer2', 'een tweede badkamer'], ['water', 'stromend water']].filter(([d]) => heeft(d)).map(([, t]) => t);
    return `<svg class="huis" viewBox="0 -34 390 490" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Huis in doorsnede. ${erin.length ? 'Erin ligt: ' + erin.join(', ') + '.' : 'Er liggen nog geen buizen in.'}">
      <circle cx="345" cy="62" r="22" fill="#FFD76A"/>
      <path d="M-800 372H1200V900H-800z" fill="#E9DFCB"/><path d="M-800 372H1200" stroke="#4FA36F" stroke-width="7"/>
      <path d="M28 142 195 34 362 142z" fill="#F3F6F4" stroke="${INKT}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="52" y="142" width="286" height="230" fill="#fff" stroke="${INKT}" stroke-width="5"/>
      <rect x="55" y="145" width="140" height="106" fill="#CDEEDD"/><rect x="214" y="145" width="121" height="106" fill="#F3F6F4"/>
      <rect x="55" y="258" width="140" height="111" fill="#D9ECFB"/><rect x="214" y="258" width="121" height="111" fill="#FFEFC4"/>
      <path d="M52 254H338" stroke="${INKT}" stroke-width="5"/><path d="M196 142V372M213 142V372" stroke="${INKT}" stroke-width="3"/>
      <rect x="246" y="168" width="58" height="46" rx="3" fill="#fff" stroke="#B9CDC4" stroke-width="3"/><path d="M275 168v46M246 191h58" stroke="#B9CDC4" stroke-width="3"/>
      ${nieuw('buizen', stippel(heeft('tuinleiding') ? (heeft('standleiding') ? '' : 'M204.500 190V404L338 409') : heeft('standleiding') ? 'M338 406.500L1200 447' : 'M204.500 190V404L1200 447', 9) + stippel('M172 226H204M110 240L204 244M262 338L204 342', 5) + stippel('M180 344L204 347', 7) + (heeft('ontluchting') ? '' : stippel('M204.500 186V20', 6)))}
      ${heeft('ontluchting') ? pijp(feest === 'ontluchting' ? 'feest' : '') : ''}
      ${nieuw('dakdoorvoer', `<path d="M184 54L228 54L222 40H190z" fill="#B9CDC4" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>${heeft('ontluchting') ? lijn('M204.500 44V14', AFVOER, 11) : stippel('M204.500 40V14', 6)}${KAP(204.5, 14, 16)}`)}
      ${nieuw('beluchter', `${lijn('M133 241V210', AFVOERRAND, 9)}${lijn('M133 241V210', AFVOER, 6)}<g transform="translate(133 210) scale(.62)">${BELUCHTER(0, 0)}</g>`)}
      ${nieuw('afschot', buis('M110 240L204 244', 5))}${nieuw('verzamelleiding', `${buis('M150 241.500L204 244', 8)}${lijn('M186 224V242', AFVOERRAND, 8)}${lijn('M186 224V242', AFVOER, 5)}`)}
      ${nieuw('wcafvoer', buis('M178 344L204 346.500', 9))}
      ${nieuw('standleiding', buis('M204.500 186V384L222 401L338 406.500', 11))}
      ${nieuw('hulpstukken', buis('M262 338L206 341', 5) + mofje(194, 344, 15) + mofje(216, 341, 11) + mofje(194, 243.500, 13) + mofje(204.500, 330, 17, 90) + mofje(204.500, 357, 17, 90))}
      ${nieuw('badkamer2', `<rect x="214" y="145" width="121" height="106" fill="#CDEEDD"/>${buis('M312 238L206 243.500', 7)}${lijn('M270 232V240M236 230V242', AFVOER, 5)}${mofje(217, 243, 13)}${mofje(204.500, 232, 17, 90)}${mofje(204.500, 255, 17, 90)}${toestel('wc', 288, 194, 44)}${toestel('douche', 248, 194, 42)}${toestel('wastafelkaal', 216, 200, 38)}`)}
      ${nieuw('verbindingen', [170, 288, 372].map(y => `<path d="M206 ${y}h10" stroke="${INKT}" stroke-width="3"/><rect x="195" y="${y - 3}" width="19" height="6" rx="1.500" fill="#fff" stroke="${INKT}" stroke-width="2"/>`).join('') + mofje(204.500, 384, 18, 90) + mofje(224, 401, 18, 3))}
      ${nieuw('tuinleiding', `${buis('M338 406.500L1200 447', 11)}${mofje(356, 407.500, 19, 3)}${mofje(382, 408.500, 19, 3)}`)}
      ${nieuw('oudebuis', `${kbuis('M296 404.500L348 407', 12, GRES)}<rect x="284" y="394.500" width="20" height="19" rx="3" fill="#3B4144" stroke="${INKT}" stroke-width="2"/><path d="M289 393v22M299 393v22" stroke="#DCE3E6" stroke-width="3"/>`)}
      ${nieuw('ontstopping', [[262, 398], [368, 403]].map(([x, y]) => `${buis(`M${x} ${y}V${y - 14}`, 7)}<rect x="${x - 8}" y="${y - 19}" width="16" height="6" rx="1.500" fill="#fff" stroke="${INKT}" stroke-width="2"/>`).join(''))}
      ${nieuw('regen', `${zink('M352 160V372', 7)}${kbuis('M352 372V432L1200 474', 7, ZINK)}<path d="M340 142h26v6q0 8-8 8h-10q-8 0-8-8z" fill="${ZINK[0]}" stroke="${ZINK[1]}" stroke-width="3"/><path d="M339 200h10M339 300h10" stroke="${INKT}" stroke-width="3"/>`)}
      ${toestel('bad', 62, 187, 62)}${toestel('wastafelkaal', 142, 174, 52)}${toestel('wc', 136, 304, 62)}${toestel('gootsteen', 236, 298, 62)}
      ${nieuw('water', `${lijn('M204.500 262V384L222 401L280 404', WATER, 4)}<path d="M72 206h38q-2 12-10 12H82q-8 0-10-12z" fill="${WATER}"/><path d="M155 192v8M266 316v10" stroke="#4E94B3" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 7"/><g fill="#4E94B3"><path d="M44 66q8 11 0 15q-8-4 0-15zM86 92q8 11 0 15q-8-4 0-15zM322 104q8 11 0 15q-8-4 0-15z" opacity="0"/></g>`)}
      ${nieuw('sifon', lijn('M168 209V216a5 5 0 0 0 10 0V213H186V224', AFVOERRAND, 8) + lijn('M168 209V216a5 5 0 0 0 10 0V213H186V224', AFVOER, 4.5) + lijn('M168 214V216a5 5 0 0 0 10 0V214', WATER, 4.5))}
      ${nieuw('badafvoer', lijn('M124 218V236q0 5 6 5', AFVOERRAND, 8) + lijn('M124 218V236q0 5 6 5', AFVOER, 5))}${nieuw('aansluitpunten', [[186, 228], [124, 240], [266, 338], heeft('wcafvoer') ? [180, 344.500] : [194, 346]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="#fff" stroke="${GROEN}" stroke-width="3.500"/>`).join(''))}
      <g font-weight="600" fill="${INKT}">${tekst(66, 164, 'Badkamer')}${heeft('badkamer2') ? tekst(222, 164, 'Badkamer 2') : tekst(224, 236, 'Slaapkamer', 14, 'fill="#587067"')}${tekst(66, 278, 'Toilet')}${tekst(224, 278, 'Keuken')}${heeft('buizen') ? tekst(20, 424, 'Naar het riool in de straat', 13) : ''}${heeft('buizen') || heeft('ontluchting') ? tekst(236, 133, 'Ontluchting', 14, `fill="${GROEN}"`) : ''}</g>
      ${volgende && !feest ? badge(volgende, 'M0 11V-10M-8-2 0-10 8-2', `data-doe="start" data-les="${les}" class="tikhuis"`) : ''}
      ${feest ? `<g class="feest">${badge(feest, 'M-11 1l8 8 14-16')}<g class="plop"><circle cx="70" cy="52" r="6" fill="#FFD76A"/><circle cx="118" cy="18" r="5" fill="${GROEN}"/><path d="M34 88l12 6M96 66l10-8M276 18l12 5" stroke="${AFVOER}" stroke-width="6" stroke-linecap="round"/><circle cx="290" cy="52" r="5" fill="#9FD3BA"/></g></g>` : ''}</svg>`;
  },

  // Standleiding met wc en wastafel. vorm: 'dicht', 'open' of 'maten'.
  systeem(vorm) {
    const open = vorm !== 'dicht', maten = vorm === 'maten', spoelt = vorm !== 'maten', top = open ? 2 : 74;
    const sifon = 'M300 112V160a18 18 0 0 1-36 0V150a14 14 0 0 0-14-14H';
    const hoogte = maten ? 392 : 372;
    return `<svg viewBox="0 -30 358 ${hoogte}" ${maten ? 'role="group"' : 'role="img"'} aria-label="${open ? 'Standleiding die open door het dak loopt' : 'Standleiding die onder het dak is afgesloten'}">
      <rect y="-30" width="358" height="392" fill="#EEF7F2"/><path d="M0-30H358V60H0z" fill="#DCEFF7"/>
      <path d="M0 60H${open ? '166M214 60H358' : '358'}" stroke="${INKT}" stroke-width="7"/>${tekst(14, 50, 'Dak', 14, `font-weight="600" fill="${INKT}"`)}<path d="M0 322H358" stroke="#BCD3C8" stroke-width="3"/>
      ${lijn(`M190 ${top}V372`, AFVOERRAND, 36)}${lijn(`M190 ${top + 2}V372`, BINNEN, 31)}${lijn('M110 260L190 264', AFVOERRAND, 31)}${lijn('M106 260L192 264', BINNEN, 26)}
      ${lijn(sifon + '190', AFVOERRAND, 24)}${lijn(sifon + '186', BINNEN, 19)}<clipPath id="sifonpeil"><rect id="peil" x="240" y="146" width="80" height="50"/></clipPath>${lijn('M300 140V160a18 18 0 0 1-36 0V140', WATER, 19, 'clip-path="url(#sifonpeil)"')}
      ${open ? `<path d="M166-4q24-26 48 0z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` : `<path d="M171 74H209" stroke="${AFVOERRAND}" stroke-width="8"/>`}
      ${spoelt ? `<clipPath id="inbuis"><rect x="174" y="258" width="32" height="120"/></clipPath><g clip-path="url(#inbuis)"><g id="prop" ${open ? '' : 'opacity="0"'}><path d="M175 276q8-9 15 0t15 0v54q-8 8-15 0t-15 0z" fill="${WATER}" stroke="#4E94B3" stroke-width="2"/><path d="M190 290v26M182 308l8 9 8-9" fill="none" stroke="${INKT}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></g></g>` : ''}
      ${open && spoelt ? `<path class="stroomt" d="M190 14V220" fill="none" stroke="${GROEN}" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 9"/><path d="M181 216l9 11 9-11" fill="none" stroke="${GROEN}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
      ${toestel('wc', 28, 208, 92, '#fff', 2)}<g fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"><path d="M252 84H348L338 104q-4 9-14 9H276q-10 0-14-9z"/><path d="M300 84V66H316V72" fill="none"/></g>
      <g font-weight="600" fill="${INKT}">
      ${open ? '' : tekst(14, 102, 'Buis is dicht') + tekst(14, 120, 'onder het dak') + `<path d="M112 97H166" stroke="${INKT}" stroke-width="2"/>`}
      ${open && spoelt ? tekst(222, 10, 'Lucht komt van', 14, `fill="${GROEN}"`) + tekst(222, 28, 'boven het dak', 14, `fill="${GROEN}"`) + tekst(232, 210, 'Waterslot blijft') + tekst(22, 200, 'Wc spoelt door') : ''}
      ${maten ? `<path d="M172 2H54M58 2V56" stroke="${INKT}" stroke-width="1.500"/><path d="M54 9l4-7 4 7zM54 50l4 7 4-7z"/>
        ${tikmaat('bovendak', 68, 6, 92, tekst(78, 24, 'minimaal', 13) + tekst(78, 44, INHOUD.regels.bovendak.maat, 19))}
        <path d="M282 146H334M284 168.500H334M328 146V168.500" stroke="${INKT}" stroke-width="1.500"/><path d="M324 153l4-7 4 7zM324 161.500l4 7 4-7z"/>
        ${tikmaat('waterslot', 222, 188, 130, tekst(232, 207, 'minimaal ' + INHOUD.regels.waterslot.maat, 14) + tekst(232, 225, 'water (waterslot)', 13, 'font-weight="500"'))}
        <path d="M210 29H222M210 290H226" stroke="${INKT}" stroke-width="1.500"/>
        ${tikmaat('evendik', 222, 6, 124, tekst(232, 25, 'Boven even dik') + tekst(232, 43, 'als beneden'))}${tekst(232, 295, 'Zelfde dikte')}` : ''}</g></svg>`;
  },

  // Sifon van dichtbij, met te weinig water.
  blub() {
    const d = 'M250 60V250a66 66 0 0 1-132 0V214a40 40 0 0 0-40-40H-10';
    const bellen = [[236, 262, 13], [244, 228, 17], [258, 178, 11], [242, 132, 15], [256, 88, 8]];
    return `<svg viewBox="0 0 390 430" role="img" aria-label="Sifon die bijna leeg is en lucht doorlaat"><rect width="390" height="430" fill="#E4F5EC"/>
      <path d="M140 0H362L350 34q-6 20-28 20H180q-22 0-28-20z" fill="#fff" stroke="${INKT}" stroke-width="4"/>
      ${lijn(d, AFVOERRAND, 84)}${lijn(d, BINNEN, 74)}<clipPath id="laag"><rect y="300" width="390" height="130"/></clipPath>${lijn('M250 240V250a66 66 0 0 1-132 0V240', WATER, 74, 'clip-path="url(#laag)"')}
      <g fill="#fff" stroke="${INKT}" stroke-width="3">${bellen.map((b, i) => `<circle class="bel" style="animation-delay:${-i * 0.45}s" cx="${b[0]}" cy="${b[1]}" r="${b[2]}"/>`).join('')}</g>
      <path class="stroomt" d="M24 174H70q44 0 48 40v28" fill="none" stroke="#7A8F2A" stroke-width="6" stroke-dasharray="2 13" stroke-linecap="round"/><path d="M106 234l12 14 12-14" fill="none" stroke="#7A8F2A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <g fill="${INKT}" font-weight="700">${tekst(20, 122, 'Rioollucht', 17)}${tekst(300, 150, 'Blub!', 30, 'transform="rotate(-8 300 150)"')}${tekst(22, 374, 'Water te laag,', 16)}${tekst(22, 394, 'lucht kan langs', 16)}</g><path d="M120 358 158 326" stroke="${INKT}" stroke-width="2.500"/></svg>`;
  },

  // Zolder met alleen een beluchter.
  zolder() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Zolder met een beluchter op de standleiding, zonder pijp door het dak"><rect width="350" height="300" fill="#CDEEDD"/><path d="M0 168 175 34 350 168V300H0z" fill="#fff"/><path d="M-10 176 175 34 360 176" fill="none" stroke="${INKT}" stroke-width="9"/><path d="M0 270H350V300H0z" fill="#9FD3BA"/><path d="M0 270H350" stroke="${INKT}" stroke-width="5"/>
      ${buis('M175 300V172', 34)}<rect x="150" y="196" width="50" height="16" rx="4" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="3"/><path d="M144 172h62v-22q0-18-31-18t-31 18z" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M154 160h42M156 150h38" stroke="${INKT}" stroke-width="3"/>
      <path d="M92 146q22-6 40 8M258 146q-22-6-40 8M122 142l11 13-16 3M228 142l-11 13 16 3" fill="none" stroke="${GROEN}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g fill="${INKT}" font-size="15" font-weight="700">${tekst(226, 194, 'Beluchter', 15)}${tekst(226, 252, 'Standleiding', 15)}</g></svg>`;
  },

  // Doorsnede met drie plekken om op te tikken.
  zoekfout() {
    const strook = y => {
      let s = '';
      for (let i = -16; i < 390; i += 9) { const a = Math.max(i, 0), b = Math.min(i + 16, 390); s += `M${a} ${y + 16 - (a - i)}L${b} ${y + 16 - (b - i)}`; }
      return `<rect y="${y}" width="390" height="16" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="${s}" stroke="${INKT}" stroke-width=".8"/>`;
    };
    const s = 'M290 146V190a20 20 0 0 1-40 0V184a14 14 0 0 0-14-14L';
    return `<svg viewBox="0 44 390 302" role="img" aria-label="Doorsnede: A is de bovenkant van de standleiding, B de aansluiting van de wc, C de sifon van de wastafel"><rect y="44" width="390" height="302" fill="#EEF7F2"/>
      ${strook(52)}${strook(322)}${tekst(12, 88, 'Dak', 14, `font-weight="600" fill="${INKT}"`)}
      ${lijn('M150 92V388', AFVOERRAND, 36)}${lijn('M150 94V388', BINNEN, 31)}<path d="M131 92h38" stroke="${AFVOERRAND}" stroke-width="7"/>
      ${lijn('M96 268L150 271', AFVOERRAND, 30)}${lijn('M92 268L152 271', BINNEN, 25)}${lijn(s + '150 175', AFVOERRAND, 23)}${lijn(s + '148 175', BINNEN, 18)}<clipPath id="peilfout"><rect x="225" y="196" width="90" height="40"/></clipPath>${lijn('M290 180V190a20 20 0 0 1-40 0V180', WATER, 18, 'clip-path="url(#peilfout)"')}
      ${toestel('wc', 22, 222, 80, '#fff', 2)}<g fill="#fff" stroke="${INKT}" stroke-width="2.500" stroke-linejoin="round"><path d="M238 118H342L332 138q-4 8-13 8H261q-9 0-13-8z"/><path d="M290 118V98H308V105" fill="none"/></g>
      ${lijn('M170 94h12M168 272h12M302 196h6', INKT, 2)}${bol(198, 96, 'A')}${bol(198, 272, 'B')}${bol(324, 196, 'C')}</svg>`;
  },

  // Beluchter: klep open (lucht erin) of dicht (lucht eruit).
  klep(open) {
    return `<svg width="150" height="118" viewBox="0 0 150 118" aria-hidden="true">${buis('M75 118V76', 26)}<path d="M48 76h54v-18q0-18-27-18t-27 18z" fill="#fff" stroke="${INKT}" stroke-width="3.500"/><path d="${open ? 'M16 46h24M32 38l9 8-9 8M134 46h-24M118 38l-9 8 9 8' : 'M75 108V88M67 96l8-9 8 9'}" fill="none" stroke="${open ? GROEN : INKT}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${open ? '' : `<path d="M54 66H96" stroke="${INKT}" stroke-width="7"/>`}</svg>`;
  },

  /* ---------- les 1 ---------- */
  // Huis met alle buizen. n is de buis die oplicht.
  route(n) {
    const paden = ROUTE.map((p, i) => i === n ? '' : p.map(d => lijn(d, '#C9B27C', 5, 'stroke-dasharray="7 5"')).join('')).join('');
    return `<svg viewBox="0 0 358 330" role="img" aria-label="Huis in doorsnede. Deze buis licht op: ${INHOUD.lessen['de-weg-van-het-water'].stappen[1].delen[n].titel}">${doorsnede}${paden}${ROUTE[n].map(d => buis(d, 10)).join('')}${toestellen}${naam(254, 320, 'Naar de straat', 13)}${n === 4 ? pijl('M216 62V30M210 37l6-8 6 8') + pijl('M246 30V62M240 55l6 8 6-8') : ''}</svg>`;
  },
  // Dezelfde doorsnede met drie plekken om op te tikken.
  welkebuis() {
    return `<svg viewBox="0 0 358 330" role="img" aria-label="Huis in doorsnede. A is de rechtopstaande buis, B de liggende buis onder de badkamer, C de buis onder de begane grond">${doorsnede}${[4, 0, 1, 3, 2].map(i => ROUTE[i].map(d => buis(d, i ? 9 : 6)).join('')).join('')}${toestellen}${streep('M238 222h8M172 194v6M190 280v7')}${bol(262, 222, 'A')}${bol(172, 217, 'B')}${bol(190, 305, 'C')}</svg>`;
  },
  kruipruimte() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Kruipruimte waarin de afvoerbuis laag bij de grond hangt"><rect width="350" height="300" fill="#CDEEDD"/><rect y="96" width="350" height="204" fill="#F3F6F4"/><path d="M0 252H350V300H0z" fill="#E9DFCB"/><path d="M0 252H350" stroke="#B59B62" stroke-width="4"/>
      ${buis('M92 78V226L350 236', 18)}<rect y="78" width="350" height="22" fill="#fff" stroke="${INKT}" stroke-width="4"/>${buis('M92 66V104', 18)}${streep('M160 100V220M280 100V224', 3)}${toestel('wc', 48, 10, 68)}
      <path d="M316 100h34V290h-34z" fill="#C9D6D0" stroke="${INKT}" stroke-width="3"/>${buis('M316 235L350 236', 18)}${naam(176, 66, 'Begane grond', 15)}${naam(174, 150, 'Kruipruimte', 15)}${naam(170, 282, 'Zand', 15)}${naam(322, 92, '')}</svg>`;
  },

  /* ---------- les 2 ---------- */
  // Sifon van dichtbij. vorm: 'vol', 'droog' of 'maten'.
  sifon(vorm) {
    const d = 'M250 60V250a66 66 0 0 1-132 0V214a40 40 0 0 0-40-40H-10', maten = vorm === 'maten', droog = vorm === 'droog';
    return `<svg viewBox="0 0 390 ${maten ? 440 : 400}" ${maten ? 'role="group"' : 'role="img"'} aria-label="${droog ? 'Droge sifon, rioollucht komt erdoor' : 'Sifon met water'}"><rect width="390" height="440" fill="#E4F5EC"/>
      <path d="M140 0H362L350 34q-6 20-28 20H180q-22 0-28-20z" fill="#fff" stroke="${INKT}" stroke-width="4"/>${lijn(d, AFVOERRAND, 84)}${lijn(d, BINNEN, 74)}
      ${droog ? `<path class="stroomt" d="M24 174H78q40 0 40 40v36a66 66 0 0 0 132 0V84" fill="none" stroke="#7A8F2A" stroke-width="6" stroke-dasharray="2 13" stroke-linecap="round"/>${pijl('M238 92l12-14 12 14', '#7A8F2A')}` : `<clipPath id="slot"><rect y="211" width="390" height="200"/></clipPath>${lijn('M250 190V250a66 66 0 0 1-132 0V190', WATER, 74, 'clip-path="url(#slot)"')}${maten ? '' : `${lijn('M20 174H70', '#7A8F2A', 6, 'stroke-dasharray="2 13" stroke-linecap="round"')}${pijl('M62 162l12 12-12 12', '#7A8F2A')}`}`}
      ${naam(16, 122, 'Rioollucht', 17)}${maten ? '' : droog ? naam(22, 386, 'Geen water: lucht kan erdoor', 16) : naam(22, 386, 'Water houdt de lucht tegen', 16)}
      ${maten ? `${streep('M150 211H218M150 279H218M184 211V279', 2)}<path d="M180 219l4-8 4 8zM180 271l4 8 4-8z" fill="${INKT}"/>${streep('M184 279V360H110V384', 2)}<path d="M213 252H287" stroke="${INKT}" stroke-width="2.5" stroke-dasharray="6 5"/>${streep('M287 252H340V384', 2)}
        ${tikmaat('waterslot', 14, 384, 168, naam(26, 403, 'minimaal ' + INHOUD.regels.waterslot.maat) + tekst(26, 421, 'water (waterslot)', 13, `fill="${INKT}"`))}${tikmaat('drukgrens', 194, 384, 182, naam(206, 403, 'maximaal ' + INHOUD.regels.drukgrens.maat) + tekst(206, 421, 'weggezogen', 13, `fill="${INKT}"`))}` : ''}</svg>`;
  },
  beker() {
    return `<svg viewBox="0 0 390 400" role="img" aria-label="Bekersifon: een beker met water waar de buis in hangt"><rect width="390" height="400" fill="#E4F5EC"/><path d="M110 0H332L320 34q-6 20-28 20H150q-22 0-28-20z" fill="#fff" stroke="${INKT}" stroke-width="4"/>
      ${lijn('M170 186H-10', AFVOERRAND, 66)}<rect x="140" y="130" width="162" height="206" rx="14" fill="${BINNEN}" stroke="${AFVOERRAND}" stroke-width="5"/>${lijn('M170 186H-10', BINNEN, 56)}
      <path d="M143 214H299V322q0 11-11 11H154q-11 0-11-11z" fill="${WATER}"/><path d="M196 54V276M246 54V276" stroke="${AFVOERRAND}" stroke-width="5"/><path d="M199 56H243V214H199z" fill="${BINNEN}"/><path d="M134 300H308" stroke="${AFVOERRAND}" stroke-width="5"/>
      ${naam(16, 140, 'Naar de afvoer', 16)}${naam(22, 386, 'Water houdt de lucht tegen', 16)}${pijl('M70 186H30M42 174l-12 12 12 12')}</svg>`;
  },
  dichtewand() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Wastafel aan een dichte tegelwand, de sifon zit achter de tegels"><rect width="350" height="300" fill="#CDEEDD"/>${tegels(0, 0, 350, 256, 32)}<path d="M0 256H350V300H0z" fill="#9FD3BA"/><path d="M0 256H350" stroke="${INKT}" stroke-width="5"/>
      ${lijn('M175 130V176a20 20 0 0 0 40 0V168a14 14 0 0 1 14-14H350', AFVOERRAND, 14, 'stroke-dasharray="9 7" opacity=".75"')}<path d="M90 84H260L246 116q-5 14-20 14H124q-15 0-20-14z" fill="#fff" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/><path d="M175 84V56H200V68" fill="none" stroke="${INKT}" stroke-width="5"/>
      <rect x="26" y="206" width="212" height="34" rx="9" fill="#fff" stroke="${INKT}" stroke-width="2"/>${naam(38, 228, 'Sifon achter de tegels', 16)}</svg>`;
  },
  zoekdroog() {
    const douche = 'M70 244V270a16 16 0 0 0 32 0V266H330', was = 'M214 150V182a16 16 0 0 0 32 0V176H330';
    return `<svg viewBox="0 0 390 310" role="img" aria-label="Badkamer in doorsnede: A is de pijp door het dak, B de sifon van de douche zonder water, C de sifon van de wastafel met water"><rect width="390" height="310" fill="#EEF7F2"/><rect width="390" height="62" fill="#DCEFF7"/><path d="M0 62H390" stroke="${INKT}" stroke-width="7"/>${naam(14, 52, 'Dak')}
      ${hol('M338 18V310', 24)}${KAP(338, 16, 20)}<path d="M0 240H60M80 240H324" stroke="${INKT}" stroke-width="6"/>${hol(douche, 13)}${hol(was, 13)}<clipPath id="wz"><rect x="190" y="180" width="80" height="40"/></clipPath>${lijn('M214 160V182a16 16 0 0 0 32 0V170', WATER, 13, 'clip-path="url(#wz)"')}
      <path d="M26 240V96H74V106" fill="none" stroke="${INKT}" stroke-width="4"/><path d="M62 106H86L92 116H56z" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M178 122H262L252 142q-4 8-12 8H200q-8 0-12-8z" fill="#fff" stroke="${INKT}" stroke-width="3"/>${streep('M220 122V104H234V110', 3)}${naam(96, 132, 'Douche')}
      ${streep('M312 94h12M52 276h10M196 196h10')}${bol(294, 94, 'A')}${bol(34, 278, 'B')}${bol(178, 196, 'C')}</svg>`;
  },

  /* ---------- les 4 ---------- */
  // vorm: 'beluchter' (alleen erin) of 'pijp' (erin en eruit).
  lucht(vorm) {
    const b = vorm === 'beluchter', rand = b ? 150 : 24;
    return `<svg viewBox="0 0 358 300" role="img" aria-label="${b ? 'Beluchter in huis: lucht gaat naar binnen, niet naar buiten' : 'Pijp door het dak: lucht gaat naar binnen en naar buiten'}"><rect width="358" height="300" fill="#EEF7F2"/><rect width="358" height="92" fill="#DCEFF7"/><path d="M0 92H358" stroke="${INKT}" stroke-width="7"/>${naam(14, 82, 'Dak')}
      ${hol(`M179 ${rand}V300`, 34)}${b ? `<path d="M146 150h66v-24q0-20-33-20t-33 20z" fill="#fff" stroke="${INKT}" stroke-width="4"/>${streep('M158 136h42', 4)}${pijl('M92 176q24 2 44-26M122 154l16-6 3 17')}${pijl('M266 176q-24 2-44-26M236 154l-16-6-3 17')}${pijl('M179 172V214M170 206l9 10 9-10')}` : `${KAP(179, 22, 28)}${pijl('M171 60V230M163 221l8 10 8-10')}${pijl('M188 230V60M180 69l8-10 8 10', '#7A8F2A')}`}
      ${b ? naam(20, 200, 'Lucht erin: ja', 16, `style="fill:${GROEN}"`) + naam(214, 262, 'Rioollucht', 16) + naam(214, 282, 'eruit: nee', 16) : naam(18, 180, 'Lucht erin: ja', 16, `style="fill:${GROEN}"`) + naam(218, 180, 'Rioollucht', 16) + naam(218, 200, 'eruit: ja', 16)}</svg>`;
  },
  bestaand() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Wc boven op de verzamelleiding, met een beluchter achter een luikje en een pijp door het dak"><rect width="350" height="300" fill="#CDEEDD"/><path d="M0 0H350V46H0z" fill="#DCEFF7"/><path d="M0 46H350" stroke="${INKT}" stroke-width="7"/>${naam(12, 34, 'Dak', 15)}
      ${buis('M300 14V300', 20)}${KAP(300, 14, 20)}${buis('M52 240L300 246', 16)}${buis('M52 248V158', 12)}<rect x="22" y="104" width="60" height="76" fill="#fff" fill-opacity=".55" stroke="${INKT}" stroke-width="3"/>${BELUCHTER(52, 158)}<circle cx="74" cy="142" r="3.5" fill="${INKT}"/>${buis('M172 196V240', 16)}
      <path d="M0 204H350" stroke="${INKT}" stroke-width="5"/>${toestel('wc', 124, 130, 76)}${naam(18, 94, 'Luikje', 15)}${naam(96, 282, 'Verzamelleiding', 15)}</svg>`;
  },
  kiesbeluchter() {
    return `<svg viewBox="0 0 390 310" role="img" aria-label="Badkamer: A is een plek achter de dichte tegelwand, B een plek achter een luikje, C de bovenkant van de standleiding"><rect width="390" height="310" fill="#EEF7F2"/><rect width="390" height="50" fill="#DCEFF7"/><path d="M0 50H390" stroke="${INKT}" stroke-width="7"/>${naam(14, 40, 'Dak')}
      ${buis('M44 274L330 282', 12)}${lijn('M330 120V16', AFVOER, 10, 'stroke-dasharray="10 7"')}${buis('M330 120V310', 20)}${buis('M66 274V170', 10)}${tegels(26, 112, 80, 132)}<g opacity=".45">${BELUCHTER(66, 170)}</g>
      ${buis('M166 276V176', 10)}<rect x="134" y="126" width="64" height="84" fill="#fff" fill-opacity=".5" stroke="${INKT}" stroke-width="3"/>${BELUCHTER(166, 174)}<circle cx="190" cy="170" r="3.5" fill="${INKT}"/>${buis('M256 206V278', 8)}<path d="M0 248H390" stroke="${INKT}" stroke-width="5"/>${toestel('wastafel', 226, 160, 60)}
      ${naam(76, 264, 'Dicht', 13)}${naam(176, 264, 'Luikje', 13)}${streep('M66 112v-8M166 126v-22M348 120h4')}${bol(66, 88, 'A')}${bol(166, 88, 'B')}${bol(362, 120, 'C')}</svg>`;
  },

  /* ---------- les 5 ---------- */
  // Schuin dak met een pijp eronder. vorm: 'pan' of 'kap'.
  kap(vorm) {
    const pan = vorm === 'pan';
    return `<svg viewBox="0 0 358 290" role="img" aria-label="${pan ? 'Ontluchting onder een dakpan met kleine openingen' : 'Ontluchting met een dakdoorvoer en kap'}"><rect width="358" height="290" fill="#DCEFF7"/><path d="M0 220L358 92V290H0z" fill="#F3F6F4"/><path d="M0 220L358 92" stroke="${INKT}" stroke-width="13"/><path d="M0 211L358 83" stroke="#C8684A" stroke-width="9" stroke-dasharray="44 4"/>
      ${pan ? `${hol('M179 166V290', 44)}<path d="M138 166L222 136L214 120L132 149z" fill="#C8684A" stroke="${INKT}" stroke-width="3"/>${streep('M150 152l7 9M166 146l7 9M182 141l7 9M198 135l7 9', 4)}${pijl('M179 270V196M169 207l10-12 10 12', '#7A8F2A')}${pijl('M166 124l-4-14M190 116l-4-14', '#7A8F2A')}${naam(20, 70, 'Kleine openingen', 16)}${streep('M112 78L150 134')}` : `${hol('M179 62V290', 44)}<path d="M140 176L220 147L210 130H150z" fill="#B9CDC4" stroke="${INKT}" stroke-width="3"/><path d="M134 46q45-40 90 0z" fill="#fff" stroke="${INKT}" stroke-width="4"/>${streep('M158 46V62M200 46V62', 3)}${pijl('M188 260V84M178 95l10-12 10 12', '#7A8F2A')}${pijl('M168 84V260M158 249l10 12 10-12')}${naam(16, 70, 'Ruime opening', 16)}${streep('M134 62L154 55')}`}</svg>`;
  },
  dakmaten() {
    return `<svg viewBox="0 0 358 340" role="group" aria-label="Plat dak tegen een hogere gevel met een raam, met de maten van de ontluchting"><rect width="358" height="340" fill="#DCEFF7"/><rect y="226" width="358" height="114" fill="#F3F6F4"/><path d="M0 226H296" stroke="${INKT}" stroke-width="9"/><path d="M292 0H358V340H292z" fill="#fff" stroke="${INKT}" stroke-width="4"/><rect x="284" y="112" width="18" height="70" fill="#9CCFE6" stroke="${INKT}" stroke-width="3"/>
      ${hol('M70 132V340', 26)}${KAP(70, 128, 26)}${naam(310, 152, 'Raam')}${naam(120, 254, 'Plat dak')}
      ${streep('M86 132H132M122 134V220')}<path d="M118 142l4-8 4 8zM118 212l4 8 4-8z" fill="${INKT}"/>${tikmaat('bovendak', 134, 160, 96, naam(144, 179, 'minimaal', 13) + naam(144, 198, INHOUD.regels.bovendak.maat, 18))}
      ${streep('M70 96V84M284 108V84M72 90H282')}<path d="M80 86l-8 4 8 4zM274 86l8 4-8 4z" fill="${INKT}"/>${tikmaat('zesmeter', 128, 30, 104, naam(138, 49, 'minimaal', 13) + naam(138, 68, INHOUD.regels.zesmeter.maat, 18))}
      ${streep('M70 290H120')}${tikmaat('doorlaat', 120, 268, 158, naam(130, 287, 'Opening kap even') + naam(130, 305, 'groot als de pijp'))}</svg>`;
  },
  tweepijpen() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Zolder waar twee ontspanningsleidingen samenkomen in één pijp door het dak"><rect width="350" height="300" fill="#DCEFF7"/><path d="M0 178 175 54 350 178V300H0z" fill="#fff"/><path d="M-10 186 175 54 360 186" fill="none" stroke="${INKT}" stroke-width="9"/>${buis('M276 300V222L210 184', 22)}${buis('M84 300V232L210 170V16', 22)}${KAP(210, 16, 24)}<path d="M0 270H350V300H0z" fill="#9FD3BA"/><path d="M0 270H350" stroke="${INKT}" stroke-width="5"/>${buis('M84 262V300', 22)}${buis('M276 262V300', 22)}${naam(22, 292, 'Links', 15)}${naam(298, 292, 'Rechts', 15)}${naam(142, 256, 'Zolder', 15)}</svg>`;
  },
  kiesdak() {
    return `<svg viewBox="0 0 390 310" role="img" aria-label="Huis met een lage aanbouw. A is op het dakterras bij het raam, B door de zijgevel, C door het hoge dak"><rect width="390" height="310" fill="#DCEFF7"/><path d="M0 296H390V310H0z" fill="#4FA36F"/><path d="M168 130L262 46L356 130z" fill="#F3F6F4" stroke="${INKT}" stroke-width="5" stroke-linejoin="round"/><rect x="180" y="130" width="164" height="166" fill="#fff" stroke="${INKT}" stroke-width="5"/><rect x="14" y="216" width="166" height="80" fill="#fff" stroke="${INKT}" stroke-width="5"/>
      <rect x="173" y="146" width="14" height="46" fill="#9CCFE6" stroke="${INKT}" stroke-width="3"/>${streep('M16 214V184H60M30 184V214M46 184V214M60 184V214', 3)}${naam(22, 244, 'Dakterras')}${naam(194, 174, 'Raam')}
      ${buis('M262 296V168L304 140V36', 12)}${KAP(304, 36, 16)}${lijn('M262 226H366', AFVOER, 10, 'stroke-dasharray="9 6"')}${lijn('M262 270H130V176', AFVOER, 10, 'stroke-dasharray="9 6"')}${KAP(130, 176, 16)}
      ${bol(130, 140, 'A')}${bol(366, 200, 'B')}${bol(344, 46, 'C')}</svg>`;
  },

  /* ---------- les 6 ---------- */
  // Buis van dichtbij, van 0 (vlak) tot 4 (te steil). Schuiner getekend dan in het echt.
  afschot(v) {
    const n = +v, zak = [0, 16, 32, 58, 112][n], y = 92, d = h => `M-20 ${y + h}L378 ${y + h + zak}`, op = x => y + zak * (x + 20) / 398;
    return `<svg viewBox="0 0 358 250" role="img" aria-label="${['Vlakke buis: vuil blijft liggen', 'Buis met het minimale afschot: water en vuil stromen', 'Buis met gewoon afschot: water en vuil stromen', 'Buis met het maximale afschot: water en vuil stromen', 'Te steile buis: het water vult de hele buis'][n]}"><rect width="358" height="250" fill="#EEF7F2"/>
      ${lijn(d(0), AFVOERRAND, 76)}${lijn(d(0), BINNEN, 68)}${n === 4 ? lijn(d(0), WATER, 68) : lijn(d(17), WATER, 34)}
      ${(n ? [90, 190, 290] : [120, 146, 170, 198]).map(x => `<circle cx="${x}" cy="${op(x) + 25}" r="9" fill="#8A6A3B" stroke="${INKT}" stroke-width="2"/>`).join('')}
      ${n ? `<g transform="translate(0 ${n === 4 ? 0 : 6})">${[130, 230].map(x => pijl(`M${x} ${op(x)}L${x + 30} ${op(x + 30)}M${x + 20} ${op(x + 20) - 9}L${x + 30} ${op(x + 30)}L${x + 18} ${op(x + 18) + 9}`)).join('')}</g>` : ''}
      ${naam(16, 34, ['Vuil blijft liggen', 'Lucht boven het water', 'Lucht boven het water', 'Lucht boven het water', 'Geen plaats voor lucht'][n], 16)}</svg>`;
  },
  steil() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Wc met een heel steile afvoer onder de vloer"><rect width="350" height="300" fill="#CDEEDD"/><rect y="112" width="350" height="188" fill="#F3F6F4"/><path d="M0 284H350V300H0z" fill="#E9DFCB"/>${buis('M82 96V142L322 262', 20)}<path d="M0 108H350" stroke="${INKT}" stroke-width="10"/>${buis('M322 0V300', 24)}${toestel('wc', 38, 30, 74)}${naam(24, 224, 'Extra schuin', 16)}${streep('M130 212L170 192')}</svg>`;
  },
  kiesafschot() {
    return `<svg viewBox="0 0 390 290" role="img" aria-label="Een buis van vier meter met drie mogelijke uiteinden: A bijna vlak, B een beetje lager, C veel lager"><rect width="390" height="290" fill="#EEF7F2"/><path d="M0 34H390" stroke="${INKT}" stroke-width="8"/>${naam(14, 22, 'Vloer')}
      ${streep('M40 62H310M40 56v12M310 56v12')}${naam(136, 54, 'vier meter', 15)}<path d="M40 100H310" stroke="${INKT}" stroke-width="2" stroke-dasharray="5 6"/>
      ${lijn('M40 100L310 236', AFVOER, 12, 'opacity=".6"')}${lijn('M40 100L310 148', AFVOER, 12, 'opacity=".6"')}${lijn('M40 100L310 104', AFVOER, 12, 'opacity=".6"')}<circle cx="40" cy="100" r="11" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="3"/>
      ${bol(344, 100, 'A')}${bol(344, 154, 'B')}${bol(344, 240, 'C')}${naam(16, 272, 'Niet op schaal getekend', 13)}</svg>`;
  },

  /* ---------- les 7 ---------- */
  // Toestellen met de buis van voren gezien, op verhouding.
  maatbuis(n) {
    const rond = (x, id) => { const r = parseInt(INHOUD.regels[id].maat) * .62; return `<circle cx="${x}" cy="198" r="${r}" fill="${BINNEN}" stroke="${AFVOERRAND}" stroke-width="9"/><circle cx="${x}" cy="198" r="${r}" fill="none" stroke="${AFVOER}" stroke-width="5"/>${naam(x, 204, INHOUD.regels[id].maat, r < 40 ? 14 : 17, 'text-anchor="middle"')}`; };
    const rij = [['wastafel', 'douche'], ['gootsteen', 'bad', 'wasmachine'], ['wc']][n], b = 358 / rij.length;
    return `<svg viewBox="0 0 358 290" role="img" aria-label="${['Wastafel en inloopdouche met een dunne buis', 'Gootsteen, bad en wasmachine met een dikkere buis', 'Wc met de twee dikste buizen'][n]}"><rect width="358" height="290" fill="#EEF7F2"/>${rij.map((t, i) => toestel(t, b * (i + .5) - 38, 18, 76)).join('')}${[rond(179, 'buis50'), rond(179, 'buis75'), rond(96, 'wc90') + rond(252, 'wc110')][n]}</svg>`;
  },
  buismaten() {
    const vak = (regel, x, y) => tikmaat(regel, x, y, 100, naam(x + 50, y + 30, INHOUD.regels[regel].maat, 18, 'text-anchor="middle"'));
    return `<svg viewBox="0 0 358 336" role="group" aria-label="Toestellen met de dikte van hun afvoer"><rect width="358" height="336" fill="#EEF7F2"/><path d="M0 190H358M119 0V190M239 0V190" stroke="#BCD3C8" stroke-width="2"/>
      ${toestel('wastafel', 24, 14, 70)}${toestel('gootsteen', 144, 14, 70)}${toestel('bad', 264, 14, 70)}${naam(60, 110, 'Wastafel', 14, 'text-anchor="middle"')}${naam(179, 110, 'Keuken', 14, 'text-anchor="middle"')}${naam(299, 110, 'Bad', 14, 'text-anchor="middle"')}
      ${vak('buis50', 10, 128)}${vak('buis75', 129, 128)}${vak('buis75', 249, 128)}${toestel('wc', 16, 220, 86)}${naam(132, 222, '6 tot 7 liter')}${naam(246, 222, '7 liter of meer')}${vak('wc90', 128, 236)}${vak('wc110', 244, 236)}${naam(128, 312, 'Water per spoeling', 13)}</svg>`;
  },
  wcoud() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Nieuwe wc met een afvoer onder de vloer naar de standleiding"><rect width="350" height="300" fill="#CDEEDD"/><rect y="178" width="350" height="122" fill="#F3F6F4"/>${buis('M110 160V222L300 230', 26)}<path d="M0 174H350" stroke="${INKT}" stroke-width="10"/>${buis('M300 0V300', 30)}${toestel('wc', 50, 72, 100)}${naam(150, 270, 'Afvoer ' + INHOUD.regels.wc90.maat, 17)}${naam(172, 116, 'Spoelt met', 15)}${naam(172, 136, 'zes liter', 15)}</svg>`;
  },
  keurbuis() {
    const rij = (y, t, dik, regel, l) => `${buis(`M66 ${y + 30}V${y + 62}L330 ${y + 68}`, dik)}<path d="M0 ${y + 88}H312" stroke="${INKT}" stroke-width="4"/>${toestel(t, 34, y - 12, 62)}${naam(120, y + 42, INHOUD.regels[regel].maat, 17)}${bol(246, y + 30, l)}`;
    return `<svg viewBox="0 0 390 310" role="img" aria-label="A: wastafel op een dunne buis. B: douchebak op een dunne buis. C: wc op een dikke buis"><rect width="390" height="310" fill="#EEF7F2"/>${rij(16, 'wastafelkaal', 9, 'buis50', 'A')}${rij(116, 'douche', 9, 'buis50', 'B')}${rij(214, 'wc', 20, 'wc110', 'C')}${buis('M338 0V310', 22)}</svg>`;
  },

  /* ---------- les 8 ---------- */
  // Wastafel met een staand stuk. vorm: 'lang' of 'kort'.
  zelfzuig(vorm) {
    const lang = vorm === 'lang', onder = lang ? 286 : 186, sifon = 'M72 52V116a18 18 0 0 0 36 0V108a14 14 0 0 1 14-14H168';
    return `<svg viewBox="0 0 358 326" role="img" aria-label="${lang ? 'Lang staand stuk vol water, de sifon is bijna leeg' : 'Kort staand stuk, de sifon blijft vol'}"><rect width="358" height="326" fill="#EEF7F2"/>
      ${hol('M322 0V326', 34)}${hol(`${sifon}V${onder}L324 ${onder + 8}`, 20)}${lijn('M308 ' + (onder + 7.5) + 'H330', BINNEN, 20)}<clipPath id="zz"><rect y="${lang ? 124 : 104}" width="140" height="60"/></clipPath>${lijn('M72 90V116a18 18 0 0 0 36 0V96', WATER, 20, 'clip-path="url(#zz)"')}
      ${lang ? lijn(`M168 108V${onder}L262 ${onder + 5}`, WATER, 20) + pijl('M168 150V236M158 224l10 13 10-13') : lijn(`M168 ${onder + 4}L306 ${onder + 11}`, WATER, 9)}
      <path d="M20 22H124L114 44q-4 9-14 9H44q-10 0-14-9z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M72 22V5H90V12" fill="none" stroke="${INKT}" stroke-width="3"/>
      ${lang ? naam(16, 172, 'Sifon bijna', 15) + naam(16, 191, 'leeg', 15) + naam(190, 190, 'Water zuigt', 15) + naam(190, 209, 'de sifon leeg', 15) : naam(16, 172, 'Sifon blijft', 15) + naam(16, 191, 'vol', 15) + naam(188, 140, 'Kort staand', 15) + naam(188, 159, 'stuk', 15)}</svg>`;
  },
  toestelmaten() {
    const M = id => INHOUD.regels[id].maat;
    return `<svg viewBox="0 0 358 350" role="group" aria-label="Wastafel met toestelleiding en de maximale maten"><rect width="358" height="350" fill="#EEF7F2"/>${hol('M332 0V350', 30)}${hol('M62 62V128a16 16 0 0 0 32 0V120a14 14 0 0 1 14-14H168V246L334 252', 18)}${lijn('M320 251.500H340', BINNEN, 18)}<clipPath id="tm"><rect y="115" width="130" height="60"/></clipPath>${lijn('M62 100V128a16 16 0 0 0 32 0V108', WATER, 18, 'clip-path="url(#tm)"')}
      <path d="M14 32H110L100 54q-4 8-13 8H37q-9 0-13-8z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M62 32V14H80V22" fill="none" stroke="${INKT}" stroke-width="3"/>
      ${streep('M100 84H168M100 78v12M168 78v12')}${tikmaat('muurstuk', 120, 28, 122, naam(130, 46, 'Muurbuis max.', 13) + naam(130, 66, M('muurstuk'), 18))}
      ${streep('M190 106V246M184 106h12M184 238h12')}${tikmaat('staandstuk', 202, 146, 108, naam(212, 164, 'Staand max.', 13) + naam(212, 184, M('staandstuk'), 18))}
      ${streep('M62 168V290H314V268')}${tikmaat('toestellengte', 92, 290, 190, naam(102, 308, 'Alles samen maximaal', 13) + naam(102, 328, M('toestellengte'), 18))}</svg>`;
  },
  verwastafel() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Wastafel met een lange leiding naar de standleiding. Een stippellijn toont waar de toestelleiding ophoudt"><rect width="350" height="300" fill="#CDEEDD"/><rect y="154" width="350" height="146" fill="#F3F6F4"/>${buis('M62 110V192L316 202', 14)}<path d="M0 150H350" stroke="${INKT}" stroke-width="9"/>${buis('M316 0V300', 24)}${toestel('wastafelkaal', 22, 60, 80)}
      <path d="M208 166V262" stroke="${INKT}" stroke-width="3" stroke-dasharray="7 6"/>${naam(66, 232, 'Toestelleiding', 15)}${naam(66, 252, 'tot ' + INHOUD.regels.toestellengte.maat, 15)}${naam(218, 232, 'De rest', 15)}</svg>`;
  },
  kiestoestel() {
    const een = (x, d, l, t) => `${hol(`M${x + 112} 0V262`, 18)}${hol(`M${x + 34} 62V80a9 9 0 0 0 18 0V78a8 8 0 0 1 8-8${d}`, 8)}<path d="M${x + 8} 44H${x + 60}L${x + 54} 56q-2 6-8 6H${x + 22}q-6 0-8-6z" fill="#fff" stroke="${INKT}" stroke-width="2.500" stroke-linejoin="round"/>${naam(x + 60, 24, t, 13, 'text-anchor="middle"')}${bol(x + 52, 282, l)}`;
    return `<svg viewBox="0 0 390 310" role="img" aria-label="Drie wastafels op een standleiding. A: plat aangesloten. B: met een kort staand stuk. C: met een heel lang staand stuk"><rect width="390" height="310" fill="#EEF7F2"/>${een(0, 'H112', 'A', 'Plat')}${een(130, 'H204V118L242 120', 'B', 'Kort')}${een(260, 'H334V234L372 236', 'C', 'Lang')}<path d="M130 0V262M260 0V262" stroke="#BCD3C8" stroke-width="2"/></svg>`;
  },

  /* ---------- les 9 ---------- */
  // Steeds een toestel erbij op dezelfde buis. n is 0, 1 of 2.
  optel(n) {
    const rij = [[['wastafel', 40], ['douche', 150]], [['wastafel', 14], ['douche', 104], ['bad', 194]], [['wc', 14], ['bad', 104], ['wastafel', 194]]][n];
    const val = rij.map(([t, x]) => `M${x + 34} 140V206`), maat = (x, id) => naam(x, 258, INHOUD.regels[id].maat, 18);
    return `<svg viewBox="0 0 358 290" role="img" aria-label="${['Wastafel en douche samen op een dunne buis', 'Na het bad wordt de buis dikker', 'De wc staat vooraan en de hele buis is dik'][n]}"><rect width="358" height="290" fill="#EEF7F2"/><rect y="156" width="358" height="134" fill="#F3F6F4"/>
      ${n === 0 ? buis(val[1], 10) + buis('M74 140V206L322 214', 10) + maat(200, 'verz50') : n === 1 ? buis(val[1], 10) + buis(val[2], 17) + buis('M48 140V203L236 209', 10) + buis('M224 211L322 215', 17) + maat(112, 'verz50') + maat(244, 'verz75') : buis(val[1], 17) + buis(val[2], 10) + buis('M48 140V204L322 214', 21) + maat(150, 'verzwc')}
      <path d="M0 152H358" stroke="${INKT}" stroke-width="8"/>${rij.map(([t, x]) => toestel(t, x, 78, 70)).join('')}${buis('M328 0V290', 24)}${pijl('M80 276H110M101 268l10 8-10 8')}${naam(16, 281, 'Water', 14)}</svg>`;
  },
  // Van een dunne naar een dikke buis. vorm: 'midden' of 'boven'.
  verloop(vorm) {
    const boven = vorm === 'boven', y = boven ? 70 : 100;
    return `<svg viewBox="0 0 358 260" role="img" aria-label="${boven ? 'De bovenkanten liggen gelijk, het water blijft in de dikke buis' : 'De middens liggen gelijk, het water stroomt terug in de dunne buis'}"><rect width="358" height="260" fill="#EEF7F2"/>
      <path d="M-10 ${y}H150L184 70H370V190H184L150 ${y + 60}H-10z" fill="${BINNEN}"/><clipPath id="vl"><path d="M-10 ${y}H150L184 70H370V190H184L150 ${y + 60}H-10z"/></clipPath><path d="${boven ? 'M-10 112H150Q170 114 182 142H370V200H-10z' : 'M-10 138H370V200H-10z'}" fill="${WATER}" clip-path="url(#vl)"/>
      <path d="M-10 ${y}H150L184 70H370M-10 ${y + 60}H150L184 190H370" fill="none" stroke="${AFVOERRAND}" stroke-width="7" stroke-linejoin="round"/>
      ${boven ? `<path d="M0 54H358" stroke="${GROEN}" stroke-width="3" stroke-dasharray="8 6"/>${naam(16, 40, 'Bovenkant op één lijn', 16)}${pijl('M70 92H210M198 82l13 10-13 10')}${naam(228, 98, 'Lucht', 16)}` : `${naam(16, 40, 'Midden op één lijn', 16)}${pijl('M120 149H50M62 139l-13 10 13 10', INKT)}${naam(16, 214, 'Stroomt terug', 16)}`}</svg>`;
  },
  keukenblok() {
    return `<svg viewBox="0 0 350 300" role="img" aria-label="Gootsteen en vaatwasser samen op één buis naar de standleiding"><rect width="350" height="300" fill="#FFEFC4"/><rect y="184" width="350" height="116" fill="#F3F6F4"/>${buis('M186 160V226', 18)}${buis('M70 130V220L316 230', 18)}<path d="M0 180H350" stroke="${INKT}" stroke-width="9"/><rect x="22" y="92" width="98" height="84" fill="#fff" stroke="${INKT}" stroke-width="3"/>${toestel('gootsteen', 26, 52, 88)}${toestel('vaatwasser', 130, 72, 108)}${buis('M316 0V300', 24)}${naam(130, 272, INHOUD.regels.verz75.maat, 18)}</svg>`;
  },
  keurverzamel() {
    const M = id => INHOUD.regels[id].maat;
    return `<svg viewBox="0 0 390 290" role="img" aria-label="Wc, bad en wastafel op één buis. A is het stuk na de wc, B het stuk na het bad, C het stuk na de wastafel"><rect width="390" height="290" fill="#EEF7F2"/><rect y="126" width="390" height="164" fill="#F3F6F4"/>${buis('M146 110V180', 17)}${buis('M246 110V184', 10)}${buis('M256 187L356 191', 13)}${buis('M44 110V176L258 186', 21)}<path d="M0 122H390" stroke="${INKT}" stroke-width="8"/>${toestel('wc', 12, 50, 68)}${toestel('bad', 112, 50, 68)}${toestel('wastafel', 212, 50, 68)}${buis('M358 0V290', 24)}
      ${naam(94, 222, M('verzwc'), 15, 'text-anchor="middle"')}${naam(200, 222, M('verzwc'), 15, 'text-anchor="middle"')}${naam(298, 222, M('verz75'), 15, 'text-anchor="middle"')}${bol(94, 254, 'A')}${bol(200, 254, 'B')}${bol(298, 254, 'C')}</svg>`;
  }
};
