// Alle bronnen. "kort" staat op het labeltje, "naam" op het bronblad.
const INHOUD = { bronnen: {}, regels: {}, kaartjes: {}, lessen: {} };

INHOUD.bronnen = {
  W26: {
    kort: 'Wavin 2026',
    naam: 'Wavin, Binnenriolering Afvalwater, 2026',
    link: 'https://mediahub.wavin.com/m/1c6e419a45ddb8c5/original/Technisch-Handboek-Binnenriolering-Afvalwater-260112.pdf'
  },
  BBL: {
    kort: 'Bbl',
    naam: 'Besluit bouwwerken leefomgeving, versie vanaf 2 december 2026',
    link: 'https://wetten.overheid.nl/BWBR0041297/2026-12-02'
  },
  TN: {
    kort: 'Techniek Nederland',
    naam: 'Techniek Nederland, informatieblad over de wijzigingen in NTR 3216 (2018)',
    link: 'https://technieknederland.nl/media/ypkpj2uw/informatieblad-wijzigingen-en-aanvullingen-in-ntr-3216.pdf'
  },
  GM: {
    kort: 'gemeente Geldrop-Mierlo',
    naam: 'Gemeente Geldrop-Mierlo, Veel voorkomende rioolproblemen',
    link: 'https://www.geldrop-mierlo.nl/_flysystem/media/1548944814Veel_voorkomende_rioolproblemen.pdf'
  },
  GEB: {
    kort: 'Geberit',
    naam: 'Geberit, montagehandleiding Duofix voor een hangende wc, 112 cm (Duits, 2012)',
    link: 'https://media.hornbach.at/hb/technicaldatasheet/as.46875981.pdf'
  },
  GEB13: {
    kort: 'Geberit',
    naam: 'Geberit, montagehandleiding Duofix voor een hangende wc, 112 cm, breedte verstelbaar (Duits, 2013)',
    link: 'https://www.4bad.de/WebRoot/Store7/Shops/62996023/5166/D8EF/6426/B0D3/AE8E/C0A8/28BA/A706/W_966.249.00.0_00.pdf'
  },
  INK: {
    kort: 'INK',
    naam: 'INK Badkamermeubelen, montagehandleiding 2026.1',
    link: 'https://inkbadkamermeubelen.nl/wp-content/uploads/INK-Montagehandleiding-2026.1.pdf'
  },
  ELX: {
    kort: 'Electrolux',
    naam: 'Electrolux, gebruiksaanwijzing wasmachine EFI61X84G',
    link: 'https://media.storageservice.be/upload/prod-manual/1749914093-135951170-usermanual-240717eosi.pdf'
  },
  MIE: {
    kort: 'Miele',
    naam: 'Miele, gebruiksaanwijzing wasmachine (nr. 12 984 591)',
    link: 'https://media.miele.com/downloads/90/8f/00_C7F12828F9521FE199C6AE6B8FC7908F.pdf'
  },
  NUV: {
    kort: 'Nuva Keukens',
    naam: 'Nuva Keukens, installatietekening voor een nieuwbouwproject (2023)',
    link: 'https://www.nieuwbouw-nieuwabsbroek.nl/media/dmtb2nvr/keukeninformatie_type_g_i.pdf'
  },
  PMG: {
    kort: 'Dobbit',
    naam: 'Dobbit, Hoe bereid je sanitaire aansluitpunten voor? (Belgisch klusblad, 2026)',
    link: 'https://pmg.pmg.be/nl/dossier/EDBbe2106W01_09'
  },
  SAN: {
    kort: 'Sanitino',
    naam: 'Sanitino (webwinkel), hoogte van afvoeren in de badkamer (2026)',
    link: 'https://www.sanitino.nl/hoe-legt-u-de-afvoeren-in-de-badkamer-aan-en-wat-is-de-juiste-hoogte'
  },
  SANK: {
    kort: 'Sanitino',
    naam: 'Sanitino (webwinkel), hoogte van de afvoer voor de spoelbak (2026)',
    link: 'https://www.sanitino.nl/de-juiste-hoogte-van-de-afvoer-voor-de-spoelbak'
  },
  TD: {
    kort: 'Toilet Direct',
    naam: 'Toilet Direct (webwinkel), fontein voor het toilet (2026)',
    link: 'https://www.toilet-direct.nl/fontein-toilet/'
  },
  BE: {
    kort: 'Badkamereend',
    naam: 'Badkamereend (klussite), toilet plaatsen',
    link: 'https://badkamereend.nl/uitvoeren/toilet-plaatsen/'
  },
  HK: {
    kort: 'Wavin huisaansluiting',
    naam: 'Wavin, Handboek Huis- en kolkaansluitingen (2017)',
    link: 'https://mediahub.wavin.com/m/5ed6f2a320567928/original/Handboek-huis-en-kolkaansluitingen.pdf'
  },
  RW: {
    kort: 'Wavin regenwater',
    naam: 'Wavin, Handboek Regenwaterafvoer',
    link: 'https://mediahub.wavin.com/m/4baa613c4c814cf/original/Handboek-regenwaterafvoer.pdf'
  },
  NZ: {
    kort: 'NedZink',
    naam: 'NedZink, Technisch Adviesboek (2018)',
    link: 'https://www.nedzink.com/wp-content/uploads/2019/04/nz-technisch-adviesboek-nl-2018-lr.pdf'
  },
  FLX: {
    kort: 'Fernco Flex-Seal',
    naam: 'Fernco en Flex-Seal, leveringsprogramma flexibele buiskoppelingen',
    link: 'https://www.plastiekvw.be/Assets/Documents/Producten/Leidingen/4.1-Binnenriolering/4.1.4-Reducties-en-overgangskoppelingen/Doc-reducties-overgangskoppelingen/DOC-Fernco-Flexseal.pdf'
  },
  DUK: {
    kort: 'Düker',
    naam: 'Düker, SML gietijzeren afvoer, planning en montage (Duits)',
    link: 'https://www.dueker.de/fileadmin/download/de/02_Abflusstechnik/GAT_Planungsunterlage_SML.pdf'
  },
  SWE: {
    kort: 'Dyka, gres',
    naam: 'Sweillem Ceramic, verleggingsvoorschriften voor gresbuizen (via Dyka België)',
    link: 'https://cdn.dyka.be/media/documents/Buitenriolering-Gres-riolering-Verwerkingsvoorschrift-BE-nl.pdf'
  },
  VOL: {
    kort: 'Volandis',
    naam: 'Volandis, Veilig werken met kwartsstof, voor werknemers (2026)',
    link: 'https://www.volandis.nl/media/udqm4q3i/260302_kwartsstof-werknemer.pdf'
  },
  IPLO: {
    kort: 'IPLO',
    naam: 'Informatiepunt Leefomgeving, asbestcement in leidingen en buizen',
    link: 'https://iplo.nl/thema/asbest/wat-is-asbest/toepassing-in-nederland/voorbeelden-asbesttoepassingen/overzicht-asbesttoepassingen/asbestcement/leidingen-buizen/'
  },
  RO: {
    kort: 'Rijksoverheid',
    naam: 'Rijksoverheid, Wat moet ik doen als ik graafwerkzaamheden wil uitvoeren?',
    link: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/bodem-en-ondergrond/wat-moet-ik-doen-als-ik-graafwerkzaamheden-wil-uitvoeren'
  },
  ZB: {
    kort: 'gemeente Zaltbommel',
    naam: 'Gemeente Zaltbommel, beleid rioolverstoppingen',
    link: 'https://www.zaltbommel.nl/data/downloadables/1/4/4/1/beleid-rioolverstoppingen.pdf'
  }
};
