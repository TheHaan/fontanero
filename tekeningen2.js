// Tekeningen van les 10 tot en met 19. De hulpjes (lijn, buis, hol, naam, bol, tikmaat) staan in tekeningen.js.
// Vaste kleuren: afvoer okergeel, zink en regenwater grijs, gres roodbruin, gietijzer donkergrijs.
const ZINK = ['#C3CDD2', '#5F6E75'], GRES = ['#B5683F', '#6A351B'], IJZER = ['#7B8285', '#2E3336'], ZAND = '#E9DFCB', GRAS = '#4FA36F';
const kbuis = (d, dikte, [kleur, rand]) => lijn(d, rand, dikte + 4) + lijn(d, kleur, dikte);
const M = id => INHOUD.regels[id].maat;
const vel = (b, h, label, inhoud, groep) => `<svg viewBox="0 0 ${b} ${h}" role="${groep ? 'group' : 'img'}" aria-label="${label}"><rect width="${b}" height="${h}" fill="#EEF7F2"/>${inhoud}</svg>`;
// Een mof: het dikke stuk om een buis. h is de hoek van de buis.
const mof = (x, y, dik, h = 0, [kleur, rand] = [AFVOER, AFVOERRAND], breed = 14) => `<rect x="${-breed / 2}" y="${-dik / 2}" width="${breed}" height="${dik}" rx="2.500" transform="translate(${x} ${y}) rotate(${h})" fill="${kleur}" stroke="${rand}" stroke-width="2.500"/>`;
// Maatlijn met streepjes aan de einden, liggend of staand.
const maatH = (x, y, b) => streep(`M${x} ${y}h${b}M${x} ${y - 6}v12M${x + b} ${y - 6}v12`);
const maatV = (x, y, h) => streep(`M${x} ${y}v${h}M${x - 6} ${y}h12M${x - 6} ${y + h}h12`);
const vloer = (y, b, dik = 8) => `<path d="M0 ${y}H${b}" stroke="${INKT}" stroke-width="${dik}"/>`;
const vakje = (regel, x, y, b, klein) => tikmaat(regel, x, y, b, naam(x + 10, y + 18, klein, 13) + naam(x + 10, y + 38, M(regel), 17));
const midden = 'text-anchor="middle"';

Object.assign(TEKENING, {
  /* ---------- les 10 ---------- */
  // Wastafel vóór of na de wc. vorm: 'voor' of 'na'.
  wcvolgorde(vorm) {
    const voor = vorm === 'voor', wc = voor ? 124 : 14, was = voor ? 20 : 178;
    return vel(358, 270, voor ? 'De wastafel zit vóór de wc, het water van de wc stroomt terug de buis van de wastafel in' : 'De wc zit vooraan, de wastafel volgt verderop',
      `<rect y="140" width="358" height="130" fill="#F3F6F4"/>${buis('M328 0V270', 24)}${hol(voor ? 'M54 120V196L320 206' : 'M50 120V196L320 206', 22)}${hol(`M${(voor ? wc : was) + 34} 120V201`, voor ? 22 : 12)}${lijn(voor ? 'M62 204L322 214' : 'M48 201L322 212', WATER, 12)}${voor ? lijn('M54 160V206', WATER, 18) : ''}
      ${vloer(136, 358)}${toestel('wastafelkaal', was, 62, 70)}${toestel('wc', wc, 62, 70)}${voor ? pijl('M150 178H86M98 168l-12 10 12 10', INKT) + naam(18, 250, 'Water komt omhoog', 15) : pijl('M96 178H160M148 168l12 10-12 10') + naam(18, 250, 'Water stroomt rustig weg', 15)}`);
  },
  wcmaten() {
    return vel(358, 330, 'Wc vooraan, met de vrije afstand tot een douche, en van bovenaf een bocht na de wc',
      `<rect y="104" width="358" height="112" fill="#F3F6F4"/>${buis('M332 0V216', 22)}${buis('M50 90V150L326 160', 18)}${buis('M240 90V156', 10)}${vloer(100, 358)}${toestel('wc', 14, 26, 70)}${toestel('douche', 206, 26, 70)}
      ${maatH(50, 184, 190)}${vakje('nawc', 92, 162, 106, 'minimaal')}
      <path d="M0 216H358" stroke="${INKT}" stroke-width="2"/>${naam(14, 236, 'Van bovenaf', 13)}${buis('M50 268H240L300 326', 18)}<circle cx="50" cy="268" r="17" fill="#fff" stroke="${INKT}" stroke-width="3"/>${naam(50, 273, 'wc', 13, midden)}${maatH(50, 300, 190)}${vakje('wcbocht', 92, 278, 106, 'minimaal')}`, 1);
  },
  tweewc() {
    return vel(350, 300, 'Twee wc\'s achter elkaar op één buis naar de standleiding',
      `<rect width="350" height="300" fill="#CDEEDD"/><rect y="176" width="350" height="124" fill="#F3F6F4"/>${buis('M192 160V224', 20)}${buis('M66 160V220L312 230', 20)}${vloer(172, 350)}${buis('M318 0V300', 24)}<path d="M126 40V168" stroke="${INKT}" stroke-width="7"/>${toestel('wc', 26, 82, 84)}${toestel('wc', 152, 82, 84)}${naam(20, 276, 'Eén buis', 16)}`);
  },
  wcbalk() {
    return vel(350, 300, 'Van bovenaf: direct na de wc maakt de buis een bocht om een paal heen',
      `<rect width="350" height="300" fill="#F3F6F4"/>${naam(16, 28, 'Van bovenaf gezien', 15)}<rect x="142" y="128" width="52" height="52" fill="#B9CDC4" stroke="${INKT}" stroke-width="4"/>${naam(168, 159, 'Paal', 14, midden)}
      ${buis('M66 154H92L126 210H350', 20)}<g fill="#fff" stroke="${INKT}" stroke-width="3"><rect x="14" y="122" width="22" height="64" rx="4"/><path d="M36 130h34q22 0 22 24t-22 24H36z"/></g>${naam(52, 159, 'Wc', 15)}${naam(192, 254, 'Naar de standleiding', 14)}`);
  },
  kieswc() {
    return vel(390, 290, 'Wc op een buis van drie meter. A ligt vóór de wc, B vlak na de wc, C twee meter na de wc',
      `<rect y="126" width="390" height="164" fill="#F3F6F4"/>${buis('M34 175.500L110 178', 18)}${buis('M110 110V178L356 188', 18)}${vloer(122, 390)}${buis('M362 0V290', 24)}${toestel('wc', 76, 46, 72)}${naam(200, 84, 'Waar komt', 15)}${naam(200, 104, 'de douche?', 15)}
      ${streep('M46 178v22M150 184v16M290 190v10')}${bol(46, 218, 'A')}${bol(150, 218, 'B')}${bol(290, 218, 'C')}${maatH(110, 258, 180)}${naam(200, 280, 'twee meter', 14, midden)}`);
  },

  /* ---------- les 11 ---------- */
  // Bocht van bovenaf. vorm: '90' of '45'.
  bocht(v) {
    const h = v === '90', d = h ? 'M-10 80H246V280' : 'M-10 80H176L246 150V280';
    return vel(358, 260, h ? 'Haakse bocht: het water botst en de buis staat vol' : 'Twee bochten van 45 graden: het water stroomt door',
      `${hol(d, 58)}${h ? lijn('M110 80H246V130', WATER, 56) + lijn('M-10 92H112M258 128V280', WATER, 26) : lijn('M-10 92H172L234 154V280', WATER, 26)}
      ${h ? pijl('M20 80H70M58 70l12 10-12 10') + pijl('M210 62l20-14M206 84h34M212 100l20 14', INKT) : pijl('M40 74H150M138 64l12 10-12 10') + pijl('M256 172V236M246 224l10 12 10-12')}
      ${naam(16, 28, 'Van bovenaf gezien', 14)}${naam(16, 160, h ? 'Water botst' : 'Twee halve', 16)}${naam(16, 180, h ? 'en stuwt op' : 'bochten', 16)}`);
  },
  // Drie manieren om aan te sluiten. n is 0, 1 of 2.
  tstuk(n) {
    return [
      () => vel(358, 260, 'Van bovenaf: een zijbuis komt schuin met de stroom mee op de liggende buis', `${naam(16, 28, 'Van bovenaf gezien', 14)}${buis('M60 50L190 170', 22)}${buis('M-10 170H370', 30)}${mof(120, 170, 44)}${mof(236, 170, 44)}${mof(140, 124, 34, 43)}${pijl('M20 170H80M68 160l12 10-12 10', '#fff')}${pijl('M84 72l34 32M118 88v16h-16', '#fff')}${pijl('M260 170H330M318 160l12 10-12 10', '#fff')}${naam(176, 100, 'Schuin, met de', 15)}${naam(176, 120, 'stroom mee', 15)}`),
      () => vel(358, 260, 'Een liggende buis komt haaks op de standleiding', `${buis('M230 -10V270', 40)}${buis('M-10 116L224 124', 24)}${mof(204, 123, 38, 2)}${mof(230, 84, 54, 90)}${mof(230, 164, 54, 90)}${pijl('M40 118L110 120M98 110l12 10-12 10', '#fff')}${pijl('M230 190V240M220 228l10 12 10-12', '#fff')}${naam(16, 74, 'Liggende buis', 15)}${naam(262, 30, 'Stand-', 15)}${naam(262, 50, 'leiding', 15)}`),
      () => vel(358, 260, 'Een buis komt schuin van bovenaf op een dikke liggende buis', `${naam(194, 28, 'Van opzij gezien', 14)}${buis('M130 -10V60L206 160', 18)}${buis('M-10 170L370 180', 38)}${mof(134, 174, 52, 1.5)}${mof(256, 177, 52, 1.5)}${mof(176, 122, 32, 53)}${pijl('M130 50V56M120 48l10 12 10-12', '#fff')}${naam(194, 74, 'Alleen als het', 15)}${naam(194, 94, 'niet anders kan', 15)}${naam(16, 236, 'Minimaal ' + M('bovenop'), 15)}`)
    ][n]();
  },
  tmaten() {
    return vel(358, 300, 'Van bovenaf: twee zijbuizen op een verzamelleiding, met de afstand en de hoek',
      `${naam(16, 28, 'Van bovenaf gezien', 14)}${buis('M30 50L110 140', 16)}${buis('M212 230L282 140', 16)}${buis('M-10 140H370', 26)}${mof(74, 140, 38)}${mof(140, 140, 38)}${mof(244, 140, 38)}${mof(312, 140, 38)}${pijl('M160 140H220M208 130l12 10-12 10', '#fff')}
      ${streep('M108 164V286M282 164V286M108 280H282')}${tikmaat('vijfd', 112, 236, 166, naam(122, 254, 'minimaal', 13) + naam(122, 274, M('vijfd'), 17))}
      ${streep('M94 122A34 34 0 0 1 112 106', 3)}${streep('M116 100L150 74')}${tikmaat('bocht45', 152, 46, 120, naam(162, 64, 'maximaal', 13) + naam(162, 84, M('bocht45'), 17))}`, 1);
  },
  tverkeerd() {
    return vel(350, 300, 'Van bovenaf: het T-stuk wijst tegen de stroom in',
      `<rect width="350" height="300" fill="#F3F6F4"/>${naam(16, 28, 'Van bovenaf gezien', 15)}${buis('M288 60L168 190', 20)}${buis('M-10 190H360', 28)}${mof(112, 190, 42)}${mof(226, 190, 42)}${mof(214, 140, 34, 133)}${pijl('M26 190H88M76 180l12 10-12 10', '#fff')}${pijl('M262 88L234 118M236 102l-2 16 16-1', '#fff')}${pijl('M256 190H326M314 180l12 10-12 10', '#fff')}${naam(90, 96, 'Wastafel', 15)}${streep('M160 91L258 82')}${naam(200, 250, 'Naar de', 15)}${naam(200, 270, 'standleiding', 15)}`);
  },
  kiesbocht() {
    const o = 'opacity=".75"';
    return vel(390, 300, 'Van bovenaf: een buis moet de hoek om. A met een haakse bocht, B met twee halve bochten, C met drie haakse bochten',
      `${naam(14, 26, 'Van bovenaf gezien', 14)}${lijn('M50 60H320V282', AFVOER, 12, o)}${lijn('M50 60H204L268 124V282', AFVOER, 12, o)}${lijn('M50 60H130V200H216V282', AFVOER, 12, o)}<circle cx="50" cy="60" r="13" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="3"/>${bol(350, 100, 'A')}${bol(240, 170, 'B')}${bol(98, 170, 'C')}`);
  },

  /* ---------- les 12 ---------- */
  // De voet van de standleiding. vorm: 'haaks' of 'twee'.
  voet(vorm) {
    const h = vorm === 'haaks', d = h ? 'M100 -10V200L370 208' : 'M100 -10V130L170 200L370 206';
    return vel(358, 270, h ? 'Haakse bocht onderaan: het water staat stil en vult de buis' : 'Twee halve bochten onderaan: het water stroomt door',
      `${hol(d, 52)}${h ? lijn('M100 120V200L230 204', WATER, 50) + lijn('M226 218L370 222', WATER, 22) : lijn('M86 -10V136L164 212L370 220', WATER, 20)}${h ? pijl('M100 20V84M90 72l10 12 10-12') + pijl('M100 172V128M90 140l10-12 10 12', INKT) : pijl('M112 20V104M102 92l10 12 10-12') + pijl('M214 194L300 197M288 186l12 11-12 10')}
      ${naam(150, 60, h ? 'Water stuwt op' : 'Water glijdt', 16)}${naam(150, 80, h ? 'Lucht perst omhoog' : 'de bocht door', 16)}`);
  },
  // Aansluiten op de standleiding. n is 0 tot 3.
  standaan(n) {
    const st = buis('M179 -10V300', 34);
    return [
      () => vel(358, 280, 'Een liggende buis haaks op de standleiding, met lucht in het midden', `${hol('M200 -10V300', 60)}${hol('M-10 130L186 136', 34)}${lijn('M168 124V172', BINNEN, 10)}${lijn('M-10 140L172 146', WATER, 14)}${lijn('M178 146V300', WATER, 14)}${lijn('M222 -10V300', WATER, 14)}${pijl('M200 40V110M190 98l10 12 10-12')}${naam(246, 90, 'Lucht in', 15, `style="fill:${GROEN}"`)}${naam(246, 110, 'het midden', 15, `style="fill:${GROEN}"`)}${naam(16, 100, 'Haaks', 16)}`),
      () => vel(358, 280, 'Twee buizen aan weerskanten van de standleiding, op verschillende hoogte', `${st}${buis('M-10 92L172 98', 20)}${buis('M368 178L186 184', 20)}${mof(154, 97, 32, 2)}${mof(206, 183, 32, -2)}${streep('M206 98H262M232 98V172')}${naam(244, 132, M('tegenover') + ' of meer', 16)}${naam(16, 70, 'Badkamer', 15)}${naam(262, 222, 'Keuken', 15)}`),
      () => vel(358, 280, 'Wc direct op de standleiding. Het water in de wc staat hoger dan de onderkant van de aansluiting', `${buis('M276 -10V300', 34)}${buis('M150 172L270 178', 26)}${vloer(236, 358)}<path d="M40 92h120v50q0 30 -30 44v48H78v-40Q40 176 40 92z" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M52 128h96v14q0 14-18 14H76q-20 0-24-28z" fill="${WATER}"/>${streep('M148 128H232M166 188H232M218 128V188')}${naam(40, 74, 'Water in de wc', 15)}${naam(172, 98, M('wcstand'), 16)}${naam(172, 118, 'of meer', 16)}`),
      () => vel(358, 280, 'De standleiding verspringt schuin opzij', `${buis('M110 -10V70L230 190V300', 32)}${mof(110, 62, 46, 90)}${mof(230, 198, 46, 90)}${naam(16, 130, 'Schuin stuk', 15)}${naam(16, 150, 'zo kort mogelijk', 15)}${naam(262, 230, 'Twee halve', 15)}${naam(262, 250, 'bochten', 15)}`)
    ][n]();
  },
  standmaten() {
    return vel(358, 420, 'Standleiding met een versleping, de voet en de vrije stukken onderaan',
      `${buis('M130 -10V40L186 96V310L216 340L370 346', 24)}${mof(130, 34, 36, 90)}${mof(186, 102, 36, 90)}${mof(186, 304, 36, 90)}${mof(222, 341, 36, 2)}
      ${streep('M108 58L156 106M102 64l12-12M150 112l12-12')}${vakje('versleping', 14, 92, 118, 'maximaal')}
      ${maatV(152, 180, 134)}${vakje('vrijezone', 30, 222, 108, 'niets erop')}${streep('M208 306L234 332')}${vakje('voet', 226, 262, 118, 'ertussen min.')}
      ${maatH(226, 376, 124)}${tikmaat('vrijezone', 14, 352, 196, naam(24, 370, 'Hier ook niets aansluiten', 13) + naam(24, 390, M('vrijezone'), 17))}${streep('M210 376H226')}`, 1);
  },
  wastafelvoet() {
    return vel(350, 300, 'Een wastafel op de begane grond sluit vlak boven de voet aan op de standleiding',
      `<rect width="350" height="300" fill="#D9ECFB"/><rect y="220" width="350" height="80" fill="#F3F6F4"/>${buis('M250 -10V236L276 262L360 266', 24)}${buis('M84 130V190L244 196', 12)}${vloer(216, 350)}${toestel('wastafelkaal', 44, 60, 84)}${maatV(224, 200, 56)}${naam(134, 246, 'halve meter', 14)}${naam(110, 150, 'Nieuwe wastafel', 15)}`);
  },
  keurstand() {
    return vel(390, 330, 'Een standleiding met drie plekken. A is de aansluiting van de badkamer, B de sprong opzij, C de bocht onderaan',
      `${buis('M200 -10V120L236 156V290L370 296', 24)}${buis('M40 56L194 61', 16)}${vloer(96, 390, 6)}${vloer(236, 390, 6)}${toestel('wastafelkaal', 24, 0, 56)}${mof(176, 60, 28, 2)}${mof(200, 116, 34, 90)}${mof(236, 162, 34, 90)}${streep('M216 60h28M240 134h26M222 296h-32')}${bol(262, 60, 'A')}${bol(284, 134, 'B')}${bol(172, 296, 'C')}`);
  },

  /* ---------- les 13 ---------- */
  // Lijmen in vijf stappen. n is 0 tot 4.
  lijmen(n) {
    const pijp = (x, extra = '') => `<rect x="-6" y="92" width="${x + 6}" height="72" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="4"/>${extra}`;
    const kom = (x, vulling = BINNEN) => `<path d="M${x} 80H${x + 104}V92H370V164H${x + 104}V176H${x}z" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="4"/><rect x="${x}" y="92" width="88" height="72" fill="${vulling}"/>`;
    const merk = x => `<path d="M${x} 88V168" stroke="${INKT}" stroke-width="4"/>`;
    return [
      () => vel(358, 250, 'De buis is recht afgezaagd en glad gemaakt', `${pijp(220)}${pijl('M250 70q26 58 0 116M240 176l10 12 12-10')}${naam(278, 124, 'Rand', 15)}${naam(278, 144, 'glad', 15)}${naam(16, 60, 'Recht afgezaagd', 15)}`),
      () => vel(358, 250, 'Op de buis staat een streep, even ver als de mof diep is', `${pijp(170, merk(82))}${kom(214)}${maatH(82, 196, 88)}${maatH(214, 196, 88)}${naam(150, 226, 'Even lang', 15)}`),
      () => vel(358, 250, 'De buis en de binnenkant van de mof worden schoongemaakt', `${pijp(150, merk(62))}${kom(214)}<rect x="70" y="58" width="66" height="26" rx="6" fill="#fff" stroke="${INKT}" stroke-width="3"/>${pijl('M82 200H128M94 190l-12 10 12 10M116 190l12 10-12 10')}${pijl('M236 200H284M248 190l-12 10 12 10M272 190l12 10-12 10')}${naam(16, 46, 'Doek met reiniger', 15)}`),
      () => vel(358, 250, 'Dikke laag lijm op de buis, dunne laag in de mof', `${pijp(150, merk(62))}${kom(214)}<path d="M66 87H148M66 169H148" stroke="${GROEN}" stroke-width="13"/><path d="M216 94H300M216 162H300" stroke="${GROEN}" stroke-width="4"/>${naam(72, 62, 'Dik', 18)}${naam(236, 62, 'Dun', 18)}${naam(16, 216, 'Groen is de lijm', 14)}`),
      () => vel(358, 250, 'De buis zit tot de streep in de mof, met een randje lijm', `${kom(180)}${pijp(268)}<path d="M180 80H284V92H180zM180 164H284V176H180z" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="3"/>${merk(176)}<path d="M178 82v10M178 164v10" stroke="${GROEN}" stroke-width="9"/>${pijl('M50 128H130M118 118l12 10-12 10', '#fff')}${naam(104, 60, 'Lijmrand wegvegen', 15)}`)
    ][n]();
  },
  // Lijm of manchet, als de grond zakt.
  zakken(vorm) {
    const l = vorm === 'lijm';
    return vel(358, 260, l ? 'Gelijmde buis breekt als de grond zakt' : 'Buis met een manchet buigt mee als de grond zakt',
      `<rect y="70" width="358" height="190" fill="${ZAND}"/><path d="M0 70H170Q230 70 260 92H358" fill="none" stroke="${GRAS}" stroke-width="6"/><path d="M0 0H70V180H0z" fill="#C9D6D0" stroke="${INKT}" stroke-width="3"/>${naam(14, 36, 'Huis', 15)}${buis('M-10 138H186', 28)}${buis(l ? 'M204 156L370 184' : 'M190 138L370 178', 28)}
      ${l ? `${lijn('M186 120l10 10-8 8 12 10-6 12', INKT, 4)}` : `${mof(190, 139, 44, 6, undefined, 44)}<path d="M178 117v7M178 154v7M200 119v7M202 157v7" stroke="${INKT}" stroke-width="6"/>`}${pijl('M300 30V62M290 50l10 12 10-12', INKT)}${naam(206, 36, 'Grond zakt', 15)}${naam(150, 236, l ? 'De buis breekt' : 'De manchet draait mee', 16)}`);
  },
  beugels() {
    const b = (x, y) => `<path d="M${x} ${y - 44}V${y - 16}" stroke="${INKT}" stroke-width="4"/><rect x="${x - 6}" y="${y - 17}" width="12" height="34" rx="3" fill="#B9CDC4" stroke="${INKT}" stroke-width="2.500"/>`;
    const s = y => `<path d="M318 ${y}h40" stroke="${INKT}" stroke-width="4"/><rect x="283" y="${y - 6}" width="34" height="12" rx="3" fill="#B9CDC4" stroke="${INKT}" stroke-width="2.500"/>`;
    return vel(358, 350, 'Liggende en staande pvc-buis met beugels en een bocht die ruimte heeft',
      `${vloer(26, 270, 10)}<path d="M352 0V350" stroke="${INKT}" stroke-width="12"/>${buis('M-10 70L262 78L300 116V360', 22)}${b(46, 72)}${b(196, 76)}${s(150)}${s(296)}${maatH(46, 112, 150)}${tikmaat('beugel', 34, 126, 188, naam(44, 144, 'Liggend, om de', 13) + naam(44, 164, M('beugel'), 17))}${maatV(264, 150, 146)}${tikmaat('beugelstaand', 34, 196, 222, naam(44, 214, 'Staand, om de', 13) + naam(44, 234, M('beugelstaand'), 17))}${tikmaat('expansie', 34, 280, 222, naam(44, 298, 'Tien meter buis, twintig graden', 13) + naam(44, 318, M('expansie') + ' langer', 17))}`, 1);
  },
  lijmgrond() {
    return vel(350, 300, 'Een pvc-buis in een sleuf in de tuin, met een pot lijm ernaast',
      `<rect width="350" height="110" fill="#DCEFF7"/><rect y="110" width="350" height="190" fill="${ZAND}"/><path d="M60 110H350V230H100z" fill="#D6C7A4"/><path d="M0 110H350" stroke="${GRAS}" stroke-width="7"/><path d="M0 30H46V200H0z" fill="#C9D6D0" stroke="${INKT}" stroke-width="3"/>${naam(6, 64, 'Huis', 14)}${buis('M40 196L360 206', 26)}${mof(150, 199, 40, 2, undefined, 30)}${mof(272, 203, 40, 2, undefined, 30)}
      <path d="M200 60h48v46h-48z" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M204 60v-10h40v10" fill="#B9CDC4" stroke="${INKT}" stroke-width="3"/>${naam(207, 89, 'Lijm', 15)}${naam(110, 268, 'Alles lijmen', 16)}`);
  },
  keurlijm() {
    const rij = (y, l, buisdik, mofdik) => `<rect x="60" y="${y + 22}" width="96" height="38" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="3"/><path d="M204 ${y + 14}H270V${y + 22}H330V${y + 60}H270V${y + 68}H204z" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="3"/><rect x="204" y="${y + 22}" width="54" height="38" fill="${BINNEN}"/><path d="M100 ${y + 14}V${y + 68}" stroke="${INKT}" stroke-width="3"/><path d="M104 ${y + 20}H156M104 ${y + 62}H156" stroke="${GROEN}" stroke-width="${buisdik}"/><path d="M206 ${y + 23 + mofdik / 2}H258M206 ${y + 59 - mofdik / 2}H258" stroke="${GROEN}" stroke-width="${mofdik}"/>${bol(28, y + 41, l)}`;
    return vel(390, 290, 'Drie keer een buis en een mof met lijm. A: buis dun en mof dik. B: buis dik en mof dun. C: allebei dik', `${naam(108, 24, 'Buis', 15, midden)}${naam(236, 24, 'Mof', 15, midden)}${rij(28, 'A', 3, 11)}${rij(112, 'B', 11, 3)}${rij(196, 'C', 11, 11)}`);
  },

  /* ---------- les 14 ---------- */
  // Oud materiaal herkennen. n is 0, 1 of 2.
  oud(n) {
    return [
      () => vel(358, 270, 'Gietijzeren standleiding in huis, met roest', `${tegels(0, 0, 358, 214, 36)}<rect y="214" width="358" height="56" fill="#9FD3BA"/>${kbuis('M180 -10V280', 56, IJZER)}${mof(180, 96, 84, 90, IJZER, 40)}<g fill="#A65A2E"><circle cx="166" cy="42" r="6"/><circle cx="194" cy="150" r="8"/><circle cx="168" cy="186" r="5"/><circle cx="190" cy="236" r="6"/></g><rect x="20" y="18" width="104" height="30" rx="8" fill="#fff" stroke="${INKT}" stroke-width="2"/>${naam(30, 38, 'Gietijzer', 16)}<rect x="230" y="150" width="112" height="30" rx="8" fill="#fff" stroke="${INKT}" stroke-width="2"/>${naam(240, 170, 'Roestplekken', 15)}${streep('M204 152L230 162')}`),
      () => vel(358, 270, 'Gresbuis in een sleuf in de tuin', `<rect width="358" height="60" fill="#DCEFF7"/><rect y="60" width="358" height="210" fill="${ZAND}"/><path d="M0 60H358" stroke="${GRAS}" stroke-width="7"/>${kbuis('M-10 160H370', 54, GRES)}${mof(116, 160, 82, 0, GRES, 36)}${mof(296, 160, 82, 0, GRES, 36)}<path d="M150 146H270" stroke="#E0A27F" stroke-width="5" stroke-linecap="round"/>${naam(16, 100, 'Gres', 17)}${naam(16, 240, 'Gebakken klei, met een kraag', 15)}`),
      () => vel(358, 270, 'Grijze buis die op cement lijkt, met een stopteken', `<rect width="358" height="270" fill="#F3F6F4"/>${kbuis('M120 -10V280', 58, ['#C9CBC8', '#777B78'])}<g stroke="#9A9E9B" stroke-width="3"><path d="M100 30l10 6M134 60l8-8M104 120l12 4M130 170l10 6M102 220l10-6M132 236l8 4"/></g><path d="M222 70h50l35 35v50l-35 35h-50l-35-35v-50z" fill="#fff" stroke="#B3261E" stroke-width="8"/>${naam(247, 138, 'Stop', 24, midden)}${naam(247, 224, 'Lijkt op cement?', 15, midden)}${naam(247, 244, 'Niet zagen', 15, midden)}`)
    ][n]();
  },
  // Van gres naar pvc. vorm: 'los' of 'koppeling'.
  overgang(vorm) {
    const los = vorm === 'los', y = 142;
    return vel(358, 260, los ? 'Een oude dikke buis en een nieuwe dunne buis passen niet op elkaar' : 'Een rubber koppeling met twee klembanden verbindt de oude en de nieuwe buis',
      `${kbuis(`M-10 ${y}H${los ? 148 : 178}`, 84, GRES)}${buis(`M${los ? 206 : 182} ${y + 7}H370`, 66)}${los ? pijl('M160 142H194M172 134l-10 8 10 8M184 134l10 8-10 8', INKT) : `<path d="M104 ${y - 52}H178L200 ${y - 34}H262V${y + 50}H200L178 ${y + 56}H104z" fill="#3B4144" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><g fill="#DCE3E6" stroke="${INKT}" stroke-width="2"><rect x="118" y="${y - 57}" width="16" height="118" rx="3"/><rect x="232" y="${y - 39}" width="16" height="94" rx="3"/><rect x="114" y="${y - 70}" width="24" height="14" rx="3"/><rect x="228" y="${y - 52}" width="24" height="14" rx="3"/></g>`}
      ${naam(14, 40, 'Oude buis', 16)}${naam(262, 40, 'Pvc', 16)}${los ? naam(100, 232, 'De maten verschillen', 16) : naam(82, 236, 'Koppeling met klembanden', 16)}`);
  },
  oudmaten() {
    return vel(358, 360, 'Gietijzeren standleiding met een steun boven de zaagsnede, en daaronder pvc met een koppeling',
      `${tegels(0, 0, 358, 360, 40).replace('#D9ECFB', '#F3F6F4').replace('#9DBCCB', '#DDE8E3')}${kbuis('M110 -10V170', 50, IJZER)}${buis('M110 178V370', 44)}<path d="M0 86H76M144 86H160" stroke="${INKT}" stroke-width="7"/><rect x="74" y="74" width="72" height="24" rx="4" fill="#B9CDC4" stroke="${INKT}" stroke-width="3"/><rect x="74" y="144" width="72" height="64" rx="5" fill="#3B4144" stroke="${INKT}" stroke-width="3"/><g fill="#DCE3E6" stroke="${INKT}" stroke-width="2"><rect x="70" y="150" width="80" height="13" rx="3"/><rect x="70" y="189" width="80" height="13" rx="3"/></g>
      ${streep('M146 86H180M150 176H180M134 286H180')}${tikmaat('ijzersteun', 180, 62, 166, naam(190, 80, 'Eerst steunen, weegt', 13) + naam(190, 100, M('ijzersteun'), 17))}${tikmaat('koppeling', 180, 153, 166, naam(190, 172, 'Koppeling kiezen:', 13) + naam(190, 191, 'meet de buitenkant', 15))}${tikmaat('onderkant', 180, 262, 166, naam(190, 281, 'Bij een liggende buis:') + naam(190, 300, 'onderkant gelijk', 15))}`, 1);
  },
  ijzerzagen() {
    return vel(350, 300, 'Berging met een gietijzeren standleiding door twee verdiepingen. Een zaagsnede halverwege, zonder steun erboven',
      `<rect width="350" height="300" fill="#FFEFC4"/><path d="M0 60H350" stroke="${INKT}" stroke-width="12"/><rect width="350" height="54" fill="#CDEEDD"/>${kbuis('M160 -10V310', 40, IJZER)}${mof(160, 100, 60, 90, IJZER, 24)}<path d="M120 170H200" stroke="#fff" stroke-width="7"/><path d="M96 170H224" stroke="#B3261E" stroke-width="3" stroke-dasharray="8 6"/>${naam(230, 175, 'Hier zagen', 15)}${naam(14, 34, 'Badkamer', 15)}${naam(14, 284, 'Berging', 15)}${naam(230, 138, 'Geen beugel', 15)}${streep('M184 134H224')}`);
  },
  kiesgres() {
    const vak = (x, l, beeld, t) => `<rect x="${x}" y="14" width="116" height="180" rx="12" fill="${ZAND}" stroke="${INKT}" stroke-width="2"/>${kbuis(`M${x + 14} 140H${x + 102}`, 40, GRES)}${beeld}${naam(x + 58, 184, t, 13, midden)}${bol(x + 58, 232, l)}`;
    return vel(390, 270, 'Drie manieren om gres af te korten. A met een slijptol, droog. B met een hamer. C met een buizenkniptang',
      vak(8, 'A', `<g fill="#fff" stroke="${INKT}" stroke-width="3"><circle cx="66" cy="102" r="24"/><rect x="70" y="50" width="44" height="22" rx="6" transform="rotate(20 92 61)"/></g><g fill="#B9A98C"><circle cx="34" cy="92" r="7"/><circle cx="26" cy="72" r="9"/><circle cx="42" cy="58" r="7"/></g>`, 'Droog slijpen')
      + vak(137, 'B', `<g fill="#fff" stroke="${INKT}" stroke-width="3" transform="rotate(-24 195 80)"><rect x="190" y="50" width="10" height="66" rx="3"/><rect x="170" y="36" width="50" height="24" rx="4"/></g>`, 'Hamer')
      + vak(266, 'C', `<path d="M324 116a26 26 0 1 1 1 48" fill="none" stroke="${INKT}" stroke-width="6" stroke-dasharray="6 4"/><path d="M324 116L298 46M324 116L348 46" fill="none" stroke="${INKT}" stroke-width="7" stroke-linecap="round"/>`, 'Kniptang'));
  }
});

// Een ontstoppingsstuk met deksel, recht omhoog uit een buis op hoogte y.
const DEKSEL = (x, y, h = 34, dik = 20) => `${buis(`M${x} ${y}V${y - h}`, dik)}<rect x="${x - dik / 2 - 7}" y="${y - h - 11}" width="${dik + 14}" height="12" rx="3" fill="#fff" stroke="${INKT}" stroke-width="3"/>`;
const wcje = (x, y, maat) => toestel('wc', x, y, maat);
// Tuin met een stuk huis links en de erfgrens rechts. g is de hoogte van het maaiveld.
const tuin = (b, h, g, grens = b - 40) => `<rect width="${b}" height="${g}" fill="#DCEFF7"/><rect y="${g}" width="${b}" height="${h - g}" fill="${ZAND}"/><path d="M0 ${g}H${b}" stroke="${GRAS}" stroke-width="7"/><path d="M-4 -4H52V${g + 96}H-4z" fill="#fff" stroke="${INKT}" stroke-width="4"/>${grens ? `<path d="M${grens} ${g - 44}V${h}" stroke="${INKT}" stroke-width="3" stroke-dasharray="8 6"/>${naam(grens, g - 52, 'Erfgrens', 14, midden)}` : ''}`;
const zink = (d, dik) => kbuis(d, dik, ZINK);
// Goot van opzij gezien, met uitloop op x + b - 30.
const goot = (x, y, b) => `<path d="M${x} ${y}h${b}v26q0 8-8 8H${x + 8}q-8 0-8-8z" fill="${ZINK[0]}" stroke="${ZINK[1]}" stroke-width="4"/>`;
const VORK = (x, y) => `<rect x="${x - 17}" y="${y}" width="34" height="9" rx="2" fill="#fff" stroke="${INKT}" stroke-width="2.500"/>`;

Object.assign(TEKENING, {
  /* ---------- les 15 ---------- */
  // Verstopte buis met een open ontstoppingsstuk. vorm: 'onder' of 'boven'.
  deksel(vorm) {
    const o = vorm === 'onder';
    return vel(358, 270, o ? 'Het deksel zit onder de buis, alles loopt eruit' : 'Het deksel zit boven de buis, het water blijft erin',
      `${hol(o ? 'M150 130V196' : 'M150 130V60', 34)}${hol('M-10 130H370', 44)}${lijn(o ? 'M150 120V198' : 'M150 110V152', o ? WATER : BINNEN, o ? 32 : 0)}${lijn('M-10 130H270', WATER, 42)}<path d="M268 108q34 4 30 22t-30 23q-14-22 0-45z" fill="#8A6A3B" stroke="${INKT}" stroke-width="3"/>
      ${o ? `<path d="M136 200v36M150 200v50M164 200v36" stroke="${WATER}" stroke-width="8" stroke-linecap="round"/><path d="M80 258H220" stroke="${WATER}" stroke-width="12" stroke-linecap="round"/><rect x="196" y="204" width="50" height="13" rx="3" fill="#fff" stroke="${INKT}" stroke-width="3" transform="rotate(20 221 210)"/>` : `<rect x="188" y="52" width="50" height="13" rx="3" fill="#fff" stroke="${INKT}" stroke-width="3" transform="rotate(-20 213 58)"/>`}
      ${naam(230, 92, 'Verstopping', 15)}${naam(16, 36, o ? 'Open aan de onderkant' : 'Open aan de bovenkant', 15)}`);
  },
  ontstopmaten() {
    return vel(358, 340, 'Lange leiding vanuit het huis naar de erfgrens met ontstoppingsstukken',
      `${tuin(358, 340, 130, 318)}<path d="M52 126V230" stroke="${INKT}" stroke-width="0"/>${buis('M-10 188L370 198', 16)}${DEKSEL(24, 188, 34, 14)}${DEKSEL(86, 190, 34, 14)}${DEKSEL(300, 196, 34, 14)}${naam(6, 60, 'Huis', 15)}
      ${maatH(86, 226, 214)}${tikmaat('ontstopgevel', 60, 240, 142, naam(70, 258, 'Bij de gevel vanaf', 13) + naam(70, 278, M('ontstopgevel') + ' tuin', 17))}${tikmaat('ontstopgrens', 212, 240, 136, naam(222, 259, 'Bij de erfgrens') + naam(222, 278, 'altijd', 15))}${streep('M300 206V240')}
      ${tikmaat('ontstoptien', 60, 290, 288, naam(70, 308, 'In een lange liggende buis', 13) + naam(70, 328, 'elke ' + M('ontstoptien'), 17))}`, 1);
  },
  fles() {
    return vel(350, 300, 'Een fles ontstopper bij een gootsteen',
      `<rect width="350" height="300" fill="#FFEFC4"/><path d="M0 236H350V300H0z" fill="#F3F6F4"/><path d="M0 236H350" stroke="${INKT}" stroke-width="6"/>${toestel('gootsteen', 30, 96, 150)}<path d="M236 236V130q0-16 16-20V84h28v26q16 4 16 20v106z" fill="#fff" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/><rect x="248" y="66" width="36" height="20" rx="4" fill="#C8684A" stroke="${INKT}" stroke-width="4"/>${naam(266, 170, 'Ont-', 15, midden)}${naam(266, 190, 'stopper', 14, midden)}${naam(20, 276, 'Elke maand weer verstopt', 16)}`);
  },
  schroefgrond() {
    return vel(350, 300, 'Een ontstoppingsstuk met schroefdeksel wordt in de tuin begraven',
      `${tuin(350, 300, 110, 0)}${naam(6, 60, 'Huis', 14)}${buis('M46 236L360 244', 24)}${buis('M190 238V176', 24)}<rect x="164" y="162" width="52" height="16" rx="3" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M170 162v16M180 162v16M190 162v16M200 162v16M210 162v16" stroke="${INKT}" stroke-width="2"/>${naam(232, 176, 'Schroefdeksel', 15)}${naam(76, 142, 'Hier komt zand op', 15)}`);
  },
  kiesontstop() {
    return vel(390, 320, 'Huis met kruipruimte. A zit achter tegels, B onder de betonvloer van de schuur, C in de kruipruimte vlak voor de gevel',
      `<rect y="180" width="390" height="140" fill="#F3F6F4"/><rect x="0" y="286" width="390" height="34" fill="${ZAND}"/>${buis('M70 40V220L390 232', 18)}${tegels(20, 40, 100, 134)}${vloer(176, 260, 10)}<path d="M246 -4V300" stroke="${INKT}" stroke-width="16"/><path d="M254 176H390V214H254z" fill="#C9D6D0" stroke="${INKT}" stroke-width="3"/>${naam(322, 200, 'Beton', 14, midden)}${streep('M104 128H78M200 206v20M322 246v-20')}${naam(134, 70, 'Badkamer', 14)}${naam(290, 70, 'Schuur', 14)}${naam(16, 270, 'Kruipruimte, met luik', 14)}
      ${bol(104, 120, 'A')}${bol(322, 264, 'B')}${bol(200, 200, 'C')}`);
  },

  /* ---------- les 16 ---------- */
  // De weg van het regenwater. n is 0 tot 3.
  regenweg(n) {
    const vaag = i => i === n ? '' : 'opacity=".28"';
    return vel(358, 330, ['De goot onder het dak', 'De uitloop van de goot in de regenpijp', 'De regenpijp langs de muur', 'De buis onder de grond'][n],
      `<rect width="358" height="270" fill="#DCEFF7"/><rect y="270" width="358" height="60" fill="${ZAND}"/><path d="M0 270H358" stroke="${GRAS}" stroke-width="6"/><path d="M-10 10L200 96H-10z" fill="#C8684A" stroke="${INKT}" stroke-width="4"/><path d="M-10 100H170V290H-10z" fill="#fff" stroke="${INKT}" stroke-width="4"/>
      <g ${vaag(3)}>${kbuis('M246 256V292L370 298', 18, ZINK)}</g><g ${vaag(2)}>${zink('M246 156V262', 14)}<path d="M170 180h66M170 236h66" stroke="${INKT}" stroke-width="4"/></g><g ${vaag(1)}>${zink('M246 124V164', 8)}</g><g ${vaag(0)}><path d="M196 96h70v14q0 20-22 20h-26q-22 0-22-20z" fill="${ZINK[0]}" stroke="${ZINK[1]}" stroke-width="5"/></g>
      ${[['Goot', 280, 116], ['Uitloop', 280, 146], ['Regenpijp', 270, 214], ['Grondleiding', 256, 322]].map(([t, x, y], i) => i === n ? naam(x, y, t, 15) : '').join('')}${[0, 1, 2].map(i => pijl(`M${36 + i * 50} ${8 + i * 20}l24 10M${50 + i * 50} ${22 + i * 20}l10-4-6-9`, '#4E94B3')).join('')}`);
  },
  regenmaten() {
    return vel(358, 390, 'Zinken goot met uitloop en regenpijp, met de maten',
      `<rect width="358" height="390" fill="#DCEFF7"/>${zink('M80 118V400', 40)}${zink('M80 66V150', 26)}<path d="M-10 30L370 22V60q0 8-8 8L-10 76z" fill="${ZINK[0]}" stroke="${ZINK[1]}" stroke-width="4"/><path d="M58 118H102" stroke="${INKT}" stroke-width="3"/><path d="M80 118V150" stroke="${INKT}" stroke-width="2" stroke-dasharray="4 4"/>
      ${pijl('M300 45H210M222 35l-12 10 12 10', '#4E94B3')}${streep('M106 76H144M106 116H144M130 76V116')}${tikmaat('pijpruimte', 144, 76, 200, naam(154, 94, 'Ruimte onder goot, minimaal', 13) + naam(154, 114, M('pijpruimte'), 17))}${streep('M100 150H144')}${tikmaat('tapeind', 144, 130, 200, naam(154, 148, 'Uitloop in pijp, minimaal', 13) + naam(154, 168, M('tapeind'), 17))}
      ${tikmaat('gootafschot', 144, 184, 200, naam(154, 202, 'Goot loopt af', 13) + naam(154, 222, M('gootafschot'), 17))}${tikmaat('pijpbeugel', 144, 238, 200, naam(154, 256, 'Beugels: pvc of zink', 13) + naam(154, 276, M('pijpbeugel'), 17))}<path d="M0 262H52M104 262H144" stroke="${INKT}" stroke-width="5"/><rect x="52" y="254" width="56" height="16" rx="3" fill="#fff" stroke="${INKT}" stroke-width="3"/>
      ${tikmaat('regen80', 144, 292, 200, naam(154, 310, 'Pijp van tachtig, schuin dak', 13) + naam(154, 330, 'tot ' + M('regen80'), 17))}`, 1);
  },
  koperzink() {
    return vel(350, 300, 'Een koperen dakje loost op een zinken goot',
      `<rect width="350" height="300" fill="#DCEFF7"/><path d="M-10 60L232 152" stroke="#C46A34" stroke-width="16"/><path d="M-10 53L232 145" stroke="#E39A66" stroke-width="4"/><path d="M212 166h96v20q0 26-28 26h-40q-28 0-28-26z" fill="${ZINK[0]}" stroke="${ZINK[1]}" stroke-width="5"/>${zink('M260 214V310', 24)}${pijl('M60 66l60 22M106 74l14 14-18 5M226 136q18 4 20 34M236 160l10 12 9-13', '#4E94B3')}${naam(30, 140, 'Koper', 17)}${naam(284, 240, 'Zink', 17)}`);
  },
  kiesregen() {
    return vel(390, 330, 'Huis met een regenpijp aan de gevel. A gaat binnen naar de standleiding, B gaat buiten met een overloop de grond in, C loopt in het putje van de keuken',
      `<rect width="390" height="250" fill="#DCEFF7"/><rect y="250" width="390" height="80" fill="${ZAND}"/><path d="M0 250H390" stroke="${GRAS}" stroke-width="6"/><path d="M10 66L120 6 230 66z" fill="#F3F6F4" stroke="${INKT}" stroke-width="4"/><rect x="26" y="66" width="188" height="186" fill="#fff" stroke="${INKT}" stroke-width="4"/>${buis('M66 20V286L400 300', 14)}${toestel('gootsteen', 116, 184, 54)}${buis('M144 226V288', 7)}
      ${zink('M244 84V150', 12)}<path d="M214 64h50v8q0 14-16 14h-18q-16 0-16-14z" fill="${ZINK[0]}" stroke="${ZINK[1]}" stroke-width="4"/>${lijn('M244 150V120H74', ZINK[1], 7, 'stroke-dasharray="9 6"')}${lijn('M244 150V294', ZINK[1], 7, 'stroke-dasharray="9 6"')}${lijn('M244 150V170H152V186', ZINK[1], 7, 'stroke-dasharray="9 6"')}<path d="M234 214h34l-10 20h-24z" fill="#fff" stroke="${INKT}" stroke-width="3"/>${naam(278, 232, 'Overloop', 14)}${naam(232, 322, 'Eén riool voor alles', 14)}
      ${bol(120, 120, 'A')}${bol(290, 190, 'B')}${bol(190, 170, 'C')}`);
  },

  /* ---------- les 17 ---------- */
  // Riool in de straat. vorm: 'gemengd' of 'gescheiden'.
  riool(vorm) {
    const g = vorm === 'gemengd';
    return vel(358, 290, g ? 'Vuil water en regenwater komen buiten samen en gaan naar één riool' : 'Vuil water en regenwater gaan elk naar een eigen riool',
      `<rect width="358" height="120" fill="#DCEFF7"/><rect y="120" width="358" height="170" fill="${ZAND}"/><path d="M0 120H250" stroke="${GRAS}" stroke-width="7"/><path d="M250 120H358" stroke="#7B8285" stroke-width="12"/><path d="M-10 34L46 4 102 34z" fill="#F3F6F4" stroke="${INKT}" stroke-width="4"/><rect x="-4" y="34" width="96" height="88" fill="#fff" stroke="${INKT}" stroke-width="4"/>${naam(266, 106, 'Straat', 15)}
      ${kbuis('M34 60V172L292 190', 14, GRES)}${zink(g ? 'M112 36V176' : 'M112 36V210L300 222', 12)}${g ? `<circle cx="310" cy="196" r="30" fill="${BINNEN}" stroke="${GRES[1]}" stroke-width="7"/>` : `<circle cx="316" cy="180" r="20" fill="${BINNEN}" stroke="${GRES[1]}" stroke-width="7"/><circle cx="316" cy="232" r="20" fill="${WATER}" stroke="${ZINK[1]}" stroke-width="7"/>`}
      ${g ? `<path d="M100 88h36l-10 18h-26z" fill="#fff" stroke="${INKT}" stroke-width="3"/>${naam(144, 100, 'Overloop', 13)}` : ''}${naam(126, 64, 'Regenwater', 15)}${naam(8, 54, 'Vuil', 13)}${naam(16, 272, g ? 'Eén riool voor alles' : 'Vuil en regen apart', 16)}`);
  },
  sleuf() {
    return vel(358, 370, 'Buis van het huis de tuin in, met de diepte, het stuk uit de fundering en het pendelstuk',
      `<rect width="358" height="70" fill="#DCEFF7"/><rect y="70" width="358" height="300" fill="${ZAND}"/><path d="M0 70H358" stroke="${GRAS}" stroke-width="7"/><path d="M-4 -4H62V232H-4z" fill="#C9D6D0" stroke="${INKT}" stroke-width="4"/>${naam(12, 40, 'Huis', 15)}${buis('M-10 190L92 192', 20)}${buis('M92 192L190 200', 20)}${buis('M190 200L370 208', 20)}${mof(92, 192, 34, 3, undefined, 26)}${mof(190, 200, 34, 3, undefined, 26)}
      ${maatV(286, 74, 118)}${tikmaat('dekking', 152, 104, 122, naam(162, 122, 'Grond, minimaal', 13) + naam(162, 142, M('dekking'), 17))}
      ${maatH(62, 232, 26)}${streep('M75 238V262')}${tikmaat('gevelsteek', 10, 262, 144, naam(20, 280, 'Uit fundering, max.', 13) + naam(20, 300, M('gevelsteek'), 17))}
      ${maatH(100, 226, 82)}${streep('M170 226V262')}${tikmaat('pendel', 164, 262, 184, naam(174, 280, 'Pendelstuk vangt op', 13) + naam(174, 300, M('pendel') + ' zakken', 17))}${naam(12, 344, 'Vraag de dikte van de buis aan de gemeente.', 14)}`, 1);
  },
  // Zoeken en repareren. n is 0 tot 3.
  tuinwerk(n) {
    const put = (vol) => `${hol('M300 192V96', 30)}${hol('M40 190L370 200', 30)}${lijn('M300 184V206', BINNEN, 30)}${vol ? lijn('M44 190L330 199', WATER, 28) + lijn('M300 120V200', WATER, 28) : ''}<rect x="318" y="62" width="40" height="12" rx="3" fill="#fff" stroke="${INKT}" stroke-width="3" transform="rotate(-18 338 68)"/>`;
    const kluit = x => `<ellipse cx="${x}" cy="194" rx="15" ry="14" fill="#8A6A3B" stroke="${INKT}" stroke-width="3"/>`;
    const grond = `<rect width="358" height="84" fill="#DCEFF7"/><rect y="84" width="358" height="200" fill="${ZAND}"/><path d="M0 84H276M324 84H358" stroke="${GRAS}" stroke-width="7"/><path d="M-4 -4H46V210H-4z" fill="#fff" stroke="${INKT}" stroke-width="4"/>${naam(6, 40, 'Huis', 14)}${naam(190, 50, 'Erfgrens', 14)}${streep('M252 46H292')}`;
    return [
      () => vel(358, 270, 'Het ontstoppingsstuk bij de erfgrens is droog, de verstopping zit ervoor', `${grond}${put(false)}${lijn('M44 190L150 193', WATER, 28)}${kluit(160)}${naam(60, 250, 'Droog: eigen terrein', 16)}`),
      () => vel(358, 270, 'Het ontstoppingsstuk bij de erfgrens staat vol, de verstopping zit in de straat', `${grond}${put(true)}${kluit(340)}${naam(60, 250, 'Vol: deel van de gemeente', 16)}`),
      () => vel(358, 270, 'Het kapotte stuk buis is eruit gezaagd', `<rect width="358" height="270" fill="${ZAND}"/>${kbuis('M-10 110H84', 48, GRES)}${kbuis('M274 110H370', 48, GRES)}${buis('M90 200H268', 44)}${maatH(84, 60, 190)}${naam(179, 44, 'Gat: ' + M('reparatie') + ' langer', 15, midden)}${naam(179, 206, 'Nieuw stuk', 15, midden)}${pijl('M179 168V130M169 142l10-12 10 12')}`),
      () => vel(358, 270, 'Het nieuwe stuk zit met twee koppelingen vast', `<rect width="358" height="270" fill="${ZAND}"/>${kbuis('M-10 120H84', 48, GRES)}${kbuis('M274 120H370', 48, GRES)}${buis('M88 120H270', 44)}${[86, 272].map(x => `<rect x="${x - 34}" y="88" width="68" height="64" rx="5" fill="#3B4144" stroke="${INKT}" stroke-width="3"/><rect x="${x - 28}" y="83" width="12" height="74" rx="3" fill="#DCE3E6" stroke="${INKT}" stroke-width="2"/><rect x="${x + 16}" y="83" width="12" height="74" rx="3" fill="#DCE3E6" stroke="${INKT}" stroke-width="2"/>`).join('')}${naam(179, 200, 'Koppeling midden op de naad', 15, midden)}${naam(179, 56, 'Klembanden vast', 15, midden)}`)
    ][n]();
  },
  graven() {
    return vel(350, 300, 'Kleine graafmachine in de tuin, met een onbekende leiding in de grond',
      `<rect width="350" height="170" fill="#DCEFF7"/><rect y="170" width="350" height="130" fill="${ZAND}"/><path d="M0 170H80M190 170H350" stroke="${GRAS}" stroke-width="7"/><path d="M84 168q50 70 104 0" fill="#D6C7A4" stroke="${INKT}" stroke-width="2"/><path d="M-10 236H360" stroke="#B3261E" stroke-width="7" stroke-dasharray="12 7"/>${naam(210, 268, 'Kabel? Gas?', 15)}
      <g fill="#FFD76A" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"><path d="M226 74h62v62h-74V98z"/><path d="M214 106L160 66 128 130l12 6 28-46 40 34z"/></g><path d="M236 84h40v24h-48z" fill="#9CCFE6" stroke="${INKT}" stroke-width="3"/><path d="M120 128h32l-4 30q-24 8-32-10z" fill="#B9CDC4" stroke="${INKT}" stroke-width="4"/><rect x="206" y="138" width="96" height="28" rx="14" fill="#7B8285" stroke="${INKT}" stroke-width="4"/>`);
  },
  hwagrond() {
    return vel(350, 300, 'Een overgebleven regenpijp ligt plat in een sleuf',
      `${tuin(350, 300, 110, 0)}<path d="M52 114H350V250H80z" fill="#D6C7A4"/>${zink('M88 -6V96', 16)}${kbuis('M56 214L360 222', 20, ZINK)}${naam(110, 60, 'Regenpijp aan de muur', 15)}${naam(84, 180, 'Zelfde pijp in de grond', 15)}`);
  },
  keurtuin() {
    return vel(390, 300, 'Buitenleiding van het huis naar de erfgrens. A is het stuk bij de gevel, B het midden waar de buis lager ligt dan het eind, C het ontstoppingsstuk bij de erfgrens',
      `${tuin(390, 300, 90, 340)}${naam(8, 50, 'Huis', 14)}${buis('M-10 172L84 174L200 206L400 188', 18)}${mof(84, 174, 30, 8, undefined, 22)}${mof(128, 186, 30, 15, undefined, 22)}${DEKSEL(318, 195, 36, 14)}${streep('M106 194v34M212 218v18M298 160h-16')}${bol(106, 246, 'A')}${bol(212, 254, 'B')}${bol(264, 160, 'C')}`);
  },

  /* ---------- les 18 ---------- */
  // De badkamer die je zelf ontwerpt. stap is 1 tot 5 of 'klaar'. Steeds blijft staan wat je al koos.
  ontwerp(stap) {
    const vl = 130, muur = buis(stap === '2' ? 'M352 -10V212' : stap === 'klaar' ? 'M340 -10V214' : 'M352 -10V400', 20);
    const plan = (b, h, label, extra, buisje, groep) => vel(b, h, label, `<rect y="${vl}" width="${b}" height="${h - vl}" fill="#F3F6F4"/>${buisje}${muur}${vloer(vl, b)}${extra}`, groep);
    const rij = toestel('wc', 14, 62, 64) + toestel('douche', 140, 62, 64) + toestel('wastafelkaal', 246, 62, 64);
    if (stap === '1') return plan(390, 270, 'Lege badkamer met drie plekken voor de wc. A is vlak bij de standleiding, B in het midden, C het verst weg',
      `<g opacity=".45">${toestel('wc', 256, 62, 64)}${toestel('wc', 142, 62, 64)}${toestel('wc', 26, 62, 64)}</g>${bol(288, 34, 'A')}${bol(174, 34, 'B')}${bol(58, 34, 'C')}${naam(16, 236, 'Er komen ook een douche en wastafel', 14)}`, lijn('M48 176L346 188', AFVOER, 12, 'stroke-dasharray="10 7"'));
    if (stap === '2') { const ring = (x, id) => { const r = parseInt(M(id)) * .32; return `<circle cx="${x}" cy="258" r="${r}" fill="${BINNEN}" stroke="${AFVOERRAND}" stroke-width="7"/><circle cx="${x}" cy="258" r="${r}" fill="none" stroke="${AFVOER}" stroke-width="3.500"/>`; };
      return plan(390, 390, 'Badkamer met wc, douche en wastafel. Drie keuzes voor de dikte van de buis', `${rij}${ring(62, 'verz75')}${ring(164, 'verzwc')}${ring(258, 'verzwc')}${pijl('M292 258H306M300 250l8 8-8 8')}<g transform="translate(76 0)">${ring(260, 'verz75')}</g>${naam(62, 318, M('verz75'), 14, midden)}${naam(164, 318, M('verzwc'), 14, midden)}${naam(298, 318, 'eerst dik, dan dun', 13, midden)}${bol(62, 352, 'A')}${bol(164, 352, 'B')}${bol(298, 352, 'C')}`, lijn('M44 176L346 188', AFVOER, 12, 'stroke-dasharray="10 7"')); }
    if (stap === '3') return plan(390, 310, 'Drie hoogtes voor het eind van de buis: A even hoog, B iets lager, C veel lager',
      `${rij}<circle cx="46" cy="170" r="12" fill="${AFVOER}" stroke="${AFVOERRAND}" stroke-width="3"/>${bol(366, 162, 'A')}${bol(366, 212, 'B')}${bol(366, 284, 'C')}${naam(16, 256, 'De buis is drie meter lang', 14)}${naam(16, 276, 'Niet op schaal getekend', 13)}`, `${lijn('M46 170H340', AFVOER, 11, 'opacity=".6"')}${lijn('M46 170L340 206', AFVOER, 11, 'opacity=".6"')}${lijn('M46 170L340 280', AFVOER, 11, 'opacity=".6"')}`);
    if (stap === '4') { const s = (x, zij, l) => `${buis(`M${x} 40V230`, 18)}${zij}${bol(x, 262, l)}`;
      return vel(390, 300, 'De standleiding met links de oude badkamer en rechts de nieuwe. A sluit schuin aan, B heeft een dubbel haaks T-stuk, C heeft twee losse gaten recht tegenover elkaar',
        `${s(66, buis('M4 118H58', 12) + buis('M128 70L74 122', 12) + mof(48, 118, 24), 'A')}${s(195, buis('M134 126H186', 12) + buis('M256 126H204', 12) + mof(195, 126, 34, 0, undefined, 46) + mof(195, 96, 34, 90) + mof(195, 156, 34, 90), 'B')}${s(324, buis('M264 126H316', 12) + buis('M386 126H332', 12), 'C')}<path d="M130 40V240M260 40V240" stroke="#BCD3C8" stroke-width="2"/>${naam(14, 24, 'Links de oude badkamer, rechts de nieuwe', 14)}`); }
    if (stap === '5') return vel(390, 300, 'Drie manieren voor lucht. A door de zijgevel, B alleen een beluchter op zolder, C open door het dak',
      `<rect width="390" height="300" fill="#DCEFF7"/><path d="M40 130L195 30 350 130V300H40z" fill="#fff"/><path d="M28 138L195 30 362 138" fill="none" stroke="${INKT}" stroke-width="8"/><path d="M40 130V300M350 130V300M40 210H350" stroke="${INKT}" stroke-width="5"/>${naam(56, 236, 'Badkamer 1', 14)}${naam(250, 236, 'Badkamer 2', 14)}${buis('M195 190V300', 18)}${lijn('M195 182V160H46', AFVOER, 9, 'stroke-dasharray="9 6"')}${lijn('M195 182L250 170V146', AFVOER, 9, 'stroke-dasharray="9 6"')}<g transform="translate(250 146) scale(.7)">${BELUCHTER(0, 0)}</g>${lijn('M195 182V24', AFVOER, 9, 'stroke-dasharray="9 6"')}${KAP(195, 22, 17)}${bol(24, 162, 'A')}${bol(300, 160, 'B')}${bol(238, 26, 'C')}`);
    return plan(358, 330, 'Jouw badkamer: wc vooraan, dan de douche en de wastafel, met de maten',
      `${toestel('wc', 6, 62, 64)}${toestel('douche', 132, 62, 64)}${toestel('wastafelkaal', 238, 62, 64)}${maatH(36, 216, 128)}${tikmaat('nawc', 36, 230, 146, naam(46, 248, 'Wc tot douche, min.', 13) + naam(46, 268, M('nawc'), 17))}${tikmaat('verzwc', 196, 230, 130, naam(206, 248, 'Hele buis, min.', 13) + naam(206, 268, M('verzwc'), 17))}${streep('M260 196V230')}${tikmaat('afschot', 36, 280, 290, naam(46, 298, 'Afschot', 13) + naam(46, 318, M('afschot'), 17))}`,
      `${buis('M164 120V178', 9)}${buis('M268 120V182', 9)}${buis('M36 120V174L330 186', 16)}`, 1);
  },

  /* ---------- les 19 ---------- */
  // Een heel huis om te keuren. vorm: 'binnen' of 'buiten'.
  keuring(vorm) {
    const plek = (x, y, n) => `<g class="bol" data-plek="${n}"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/><circle class="stip" cx="${x}" cy="${y}" r="16" fill="#fff" stroke="${INKT}" stroke-width="2.500"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="${INKT}">${n}</text></g>`;
    if (vorm === 'binnen') return vel(390, 420, 'Doorsnede van een huis met zeven genummerde plekken',
      `<rect width="390" height="376" fill="#DCEFF7"/><rect y="376" width="390" height="44" fill="${ZAND}"/><path d="M8 100L195 14 382 100z" fill="#F3F6F4" stroke="${INKT}" stroke-width="4"/><rect x="22" y="100" width="346" height="276" fill="#fff" stroke="${INKT}" stroke-width="5"/>${vloer(226, 0)}<path d="M22 210H368M22 330H368" stroke="${INKT}" stroke-width="6"/>
      ${buis('M250 12V362H400', 14)}${KAP(250, 12, 18)}${buis('M58 196V228L244 236', 10)}${buis('M128 200V230', 10)}${buis('M208 196V233', 6)}${buis('M150 288V318L244 302', 7)}<rect x="290" y="343" width="24" height="12" rx="3" fill="#fff" stroke="${INKT}" stroke-width="3"/>
      ${toestel('wastafelkaal', 32, 144, 58)}${toestel('wc', 100, 146, 58)}${toestel('bad', 178, 146, 58)}${toestel('gootsteen', 121, 236, 58)}${naam(32, 124, 'Badkamer', 13)}${naam(32, 300, 'Keuken', 13)}${naam(290, 300, 'Kamer', 13)}
      ${streep('M88 240v-10M182 250l-14-14M258 236h10M210 330V312M236 384l10-16')}${plek(290, 40, 1)}${plek(88, 254, 2)}${plek(282, 236, 3)}${plek(196, 258, 4)}${plek(228, 394, 5)}${plek(326, 394, 6)}${plek(210, 344, 7)}${streep('M320 380l-14-22')}`);
    return vel(390, 400, 'Buitenkant van hetzelfde huis met zes genummerde plekken',
      `<rect width="390" height="230" fill="#DCEFF7"/><rect y="230" width="390" height="170" fill="${ZAND}"/><path d="M0 230H390" stroke="${GRAS}" stroke-width="6"/><path d="M-10 6L92 62H-10z" fill="#F3F6F4"/><path d="M-10 6L94 62" stroke="#C46A34" stroke-width="13"/><path d="M-4 62H74V322H-4z" fill="#fff" stroke="${INKT}" stroke-width="4"/>${naam(6, 100, 'Koper', 14)}
      <path d="M76 66h54v10q0 16-18 16H94q-18 0-18-16z" fill="${ZINK[0]}" stroke="${ZINK[1]}" stroke-width="4"/>${naam(138, 84, 'Zink', 14)}${zink('M104 92V116', 7)}${zink('M104 106V214', 12)}<path d="M94 176h38l-12 22H94z" fill="#fff" stroke="${INKT}" stroke-width="3"/>${buis('M104 216V226L160 258', 11)}
      ${buis('M-10 262H92M116 262H400', 16)}${buis('M88 262H120', 16)}${mof(88, 262, 28, 0, undefined, 16)}${mof(122, 262, 28, 0, undefined, 16)}<path d="M340 186V400" stroke="${INKT}" stroke-width="3" stroke-dasharray="8 6"/>${naam(340, 178, 'Erfgrens', 14, midden)}${buis('M300 262V250', 12)}<rect x="282" y="238" width="36" height="12" rx="2" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M288 238v12M294 238v12M300 238v12M306 238v12M312 238v12" stroke="${INKT}" stroke-width="1.500"/>${naam(236, 218, 'Schroefdeksel', 13)}${streep('M206 233V253M200 233h12M200 253h12')}${naam(152, 290, 'tien centimeter diep', 13)}
      ${plek(160, 40, 1)}${plek(136, 136, 2)}${plek(160, 190, 3)}${plek(106, 304, 4)}${plek(206, 316, 5)}${plek(300, 296, 6)}${streep('M128 60L148 50M106 280V286M206 294V298M300 272V278')}`);
  }
});
