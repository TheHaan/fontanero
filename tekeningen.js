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
  bad: '<path d="M4 26h52v6q0 18-15 18H19Q4 50 4 32z"/><path d="M15 50v5M45 50v5M46 26V13h-9v4" fill="none"/>',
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
  goed: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>'
};
const icoon = naam => `<svg class="icoon" viewBox="0 0 24 24" aria-hidden="true">${ICOON[naam]}</svg>`;

const TEKENING = {
  los: (naam, maat, vul) => `<svg width="${maat}" height="${maat}" viewBox="-3 0 66 60" aria-hidden="true">${toestel(naam, 0, 0, 60, vul)}</svg>`,

  // Beeld op een herhaalkaartje.
  kaartje(naam, vul) {
    if (naam === 'klep') return TEKENING.klep(true);
    if (naam === 'dak') return `<svg width="150" height="118" viewBox="0 0 150 118" aria-hidden="true">${buis('M75 118V24', 20)}<path d="M6 92L63 54M87 54L144 92" fill="none" stroke="${INKT}" stroke-width="7" stroke-linecap="round"/><path d="M57 18q18-18 36 0z" fill="#fff" stroke="${INKT}" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
    return TEKENING.los(naam, 130, vul);
  },

  // Het huis. klaar: ontluchting ligt erin. feest: laat de buis omhoog schuiven.
  huis({ klaar = false, feest = false } = {}) {
    const ontluchting = klaar
      ? `<g class="${feest ? 'feest' : ''}">
          <path class="groei" pathLength="1" d="M204.500 190V14" fill="none" stroke="${AFVOERRAND}" stroke-width="15"/>
          <path class="groei" pathLength="1" d="M204.500 190V14" fill="none" stroke="${AFVOER}" stroke-width="11"/>
          <path class="plop" d="M193 14h23" stroke="${AFVOERRAND}" stroke-width="6" stroke-linecap="round"/>
          <g transform="translate(204 92)"><g class="plop"><circle r="27" fill="${GROEN}" stroke="#fff" stroke-width="4"/><path d="M-11 1l8 8 14-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g>
          ${feest ? `<g class="plop"><g fill="none" stroke="${GROEN}" stroke-width="4" stroke-linecap="round"><path d="M180-4l-12-9M204-12v-14M229-4l12-9"/></g><circle cx="70" cy="52" r="6" fill="#FFD76A"/><circle cx="118" cy="18" r="5" fill="${GROEN}"/><path d="M34 88l12 6M96 66l10-8M276 18l12 5" stroke="${AFVOER}" stroke-width="6" stroke-linecap="round"/><circle cx="290" cy="52" r="5" fill="#9FD3BA"/></g>` : ''}</g>`
      : `${lijn('M204.500 186V22', GROEN, 21, 'opacity=".18" stroke-linecap="round"')}${lijn('M204.500 182V20', AFVOER, 9, 'stroke-dasharray="10 7"')}
         <g data-doe="start" class="tikhuis"><circle cx="204" cy="92" r="40" fill="transparent"/><g transform="translate(204 92)"><g class="klop"><circle r="25" fill="${GROEN}" stroke="#fff" stroke-width="4"/><path d="M0 11V-10M-8-2 0-10 8-2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>`;
    return `<svg class="huis" viewBox="0 -34 390 490" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Huis in doorsnede. ${klaar ? 'De ontluchting loopt door het dak.' : 'De ontluchting door het dak ontbreekt nog.'}">
      <circle cx="345" cy="62" r="22" fill="#FFD76A"/>
      <path d="M-800 372H1200V900H-800z" fill="#E9DFCB"/><path d="M-800 372H1200" stroke="#4FA36F" stroke-width="7"/>
      <path d="M28 142 195 34 362 142z" fill="#F3F6F4" stroke="${INKT}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="52" y="142" width="286" height="230" fill="#fff" stroke="${INKT}" stroke-width="5"/>
      <rect x="55" y="145" width="140" height="106" fill="#CDEEDD"/><rect x="214" y="145" width="121" height="106" fill="#F3F6F4"/>
      <rect x="55" y="258" width="140" height="111" fill="#D9ECFB"/><rect x="214" y="258" width="121" height="111" fill="#FFEFC4"/>
      <path d="M52 254H338" stroke="${INKT}" stroke-width="5"/><path d="M196 142V372M213 142V372" stroke="${INKT}" stroke-width="3"/>
      <rect x="246" y="168" width="58" height="46" rx="3" fill="#fff" stroke="#B9CDC4" stroke-width="3"/><path d="M275 168v46M246 191h58" stroke="#B9CDC4" stroke-width="3"/>
      ${buis('M204.500 186V404L1200 447', 11)}${buis('M172 226H204', 6)}${buis('M110 240L204 244', 6)}${buis('M180 344L204 347', 9)}${buis('M262 338L204 342', 6)}
      ${toestel('bad', 62, 187, 62)}${toestel('wastafel', 142, 174, 52)}${toestel('wc', 136, 304, 62)}${toestel('gootsteen', 236, 298, 62)}
      ${ontluchting}
      <g font-weight="600" fill="${INKT}">${tekst(66, 164, 'Badkamer')}${tekst(224, 236, 'Slaapkamer', 14, 'fill="#587067"')}${tekst(66, 278, 'Toilet')}${tekst(224, 278, 'Keuken')}${tekst(20, 424, 'Naar het riool in de straat', 13)}${tekst(236, 133, 'Ontluchting', 14, `fill="${GROEN}"`)}</g></svg>`;
  },

  // Standleiding met wc en wastafel. vorm: 'dicht', 'open' of 'maten'.
  systeem(vorm) {
    const open = vorm !== 'dicht', maten = vorm === 'maten', spoelt = vorm !== 'maten', top = open ? 2 : 74;
    const sifon = 'M300 112V160a18 18 0 0 1-36 0V150a14 14 0 0 0-14-14H';
    const knop = (regel, x, y, b, inhoud) => `<g class="tikmaat" role="button" tabindex="0" data-regel="${regel}" aria-label="${INHOUD.regels[regel].titel}, tik voor uitleg"><rect x="${x}" y="${y}" width="${b}" height="46" rx="11" fill="#fff" stroke="${GROEN}" stroke-width="2"/>${inhoud}</g>`;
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
        ${knop('bovendak', 68, 6, 92, tekst(78, 24, 'minstens', 13) + tekst(78, 44, INHOUD.regels.bovendak.maat, 19))}
        <path d="M282 146H334M284 168.500H334M328 146V168.500" stroke="${INKT}" stroke-width="1.500"/><path d="M324 153l4-7 4 7zM324 161.500l4 7 4-7z"/>
        ${knop('waterslot', 222, 188, 130, tekst(232, 207, 'minstens ' + INHOUD.regels.waterslot.maat, 14) + tekst(232, 225, 'water (waterslot)', 13, 'font-weight="500"'))}
        <path d="M210 29H222M210 290H226" stroke="${INKT}" stroke-width="1.500"/>
        ${knop('evendik', 222, 6, 124, tekst(232, 25, 'Boven even dik') + tekst(232, 43, 'als beneden'))}${tekst(232, 295, 'Zelfde dikte')}` : ''}</g></svg>`;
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
    const bol = (x, y, l) => `<g class="bol" data-keuze="${l}"><circle cx="${x}" cy="${y}" r="30" fill="transparent"/><circle class="stip" cx="${x}" cy="${y}" r="18" fill="#fff" stroke="${INKT}" stroke-width="2.500"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="${INKT}">${l}</text></g>`;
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
  }
};
