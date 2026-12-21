import { profileNl } from './profile.nl.ts';
import { metrics } from '../data/content.ts';
import type { Locale } from './en.ts';

export const nl: Locale = {
  lang: 'nl',
  path: '/nl/',
  short: 'NL',
  native: 'Nederlands',
  languageMenu: 'Taal',
  meta: {
    title: 'Yegor Khokhlov | Web- en Python-developer',
    description: 'Yegor Khokhlov, full-stack web- en Python-developer in Zeeland. Websites met Next.js, Telegram-bots met CRM en automatisering met AI.',
    locale: 'nl_NL',
  },
  profile: profileNl,
  skip: 'Naar de inhoud',
  menu: 'Hoofdmenu',
  nav: { about: 'Over mij', services: 'Diensten', stack: 'Stack', projects: 'Werk', contact: 'Opdracht', process: 'Werkwijze' },
  hero: {
    title: { plain: 'Websites, bots en AI-automatisering', accent: 'die het werk doen' },
    role: 'Full-stack web- en Python-developer',
    lead: 'Ik maak van zakelijke ideeën snelle, werkende producten: moderne websites, Telegram-bots met CRM en automatisering met AI.',
    view: 'Bekijk het werk',
    contact: 'Stel je opdracht op',
    model: 'Glanzende zwarte 3D-robot met gloeiende rode ogen',
  },
  lights: {
    lamp: 'Licht',
    safelight: 'Dokalicht',
    lightsOn: 'Licht aan',
    lampHint: 'Wissel tussen dokalicht en volle kleur',
  },
  order: {
    title: 'Vertel me wat ik moet ontwikkelen',
    lead: 'Kies wat je nodig hebt. Het bericht schrijft zichzelf, jij hoeft alleen nog op verzenden te drukken.',
    what: {
      label: 'Wat heb je nodig?',
      options: ['Website', 'Webshop', 'Telegram-bot', 'CRM of beheerpaneel', 'Automatisering met AI', 'Parser of datatool', 'Iets anders'],
    },
    budget: { label: 'Budget', options: ['tot €300', '€300–800', '€800–2000', '€2000+', 'weet ik nog niet'] },
    deadline: { label: 'Termijn', options: ['deze week', '2–4 weken', '1–2 maanden', 'flexibel'] },
    details: { label: 'Een paar woorden over de opdracht', placeholder: 'Bijvoorbeeld: een site voor mijn bakkerij met online bestellen en afhaaltijden.' },
    name: { label: 'Je naam', placeholder: 'Niet verplicht' },
    preview: 'Je bericht',
    send: { whatsapp: 'Stuur via WhatsApp', telegram: 'Stuur via Telegram', email: 'Stuur per e-mail' },
    copy: 'Kopieer bericht',
    copied: 'Bericht gekopieerd',
    blocked: 'De browser blokkeert kopiëren. Selecteer het bericht handmatig.',
    note: 'Deze pagina verstuurt niets. De knop opent je eigen app met de tekst al ingevuld.',
    direct: 'Of schrijf me rechtstreeks',
    text: {
      greeting: 'Hoi Yegor!',
      fallback: 'Ik wil graag een project met je bespreken.',
      what: 'Ik zoek',
      budget: 'Budget',
      deadline: 'Termijn',
      details: 'Toelichting',
      signature: 'Naam',
      subject: 'Projectaanvraag via je portfolio',
    },
  },
  stack: {
    title: 'Waar ik mee werk',
    usedIn: 'Gebruikt in',
    groups: { bots: 'Bots', backend: 'Backend', web: 'Web', data: 'Data', servers: 'Servers', ai: 'AI' },
  },
  projects: {
    title: 'Geselecteerd werk',
    lead: 'Voorbeelden beginnen in rood en krijgen kleur in het midden van je scherm. Werkbank en Rooster draaien gewoon hier, op deze pagina.',
    more: 'Meer werk',
    moreLead: 'Kleinere projecten en vroege sites.',
    run: 'Start hier',
    newTab: 'Open in een nieuw tabblad',
    close: 'Sluiten',
    all: 'Alle repository’s op GitHub',
    live: 'Bekijk live demo',
    code: 'Bekijk code',
    preview: 'voorbeeld',
    items: {
      werkbank: {
        description: 'Een 3D-tafelconfigurator voor een meubelmakerij. Versleep de randen van de tafel en de prijs, de doorbuiging van het blad en de zaaglijst veranderen direct mee.',
        highlights: [
          'Versleep de tafelranden in 3D of gebruik het toetsenbord',
          'Waarschuwt als het blad doorbuigt en noemt de juiste dikte',
          'Directe prijs, zaaglijst en een printbare werkbon',
        ],
      },
      rooster: {
        description: 'Een personeelsplanner die de week van een café met één klik vult en vervanging vindt bij ziekte, zonder de werkregels te breken.',
        highlights: [
          'Verdeelt 44 diensten over 12 mensen binnen de regels',
          'Laat per dienst zien wie kan werken, wie niet en waarom',
          'Herstelt de week na een ziekmelding en laat de rest staan',
        ],
      },
      balie: {
        description: 'Een AI-balie voor de website van een kleine winkel. Antwoordt uit de documenten van de winkel, toont de bron en geeft de vraag door aan een mens als het antwoord ontbreekt.',
        highlights: [
          'Elk antwoord toont de passage waar het vandaan komt',
          'Zegt eerlijk als het iets niet weet en geeft de vraag door',
          'Werkt zonder API-sleutel, of met Claude en bronvermelding',
        ],
      },
      clientparser: {
        description: 'Een SaaS-dienst waarmee webbureaus en freelancers klanten vinden. Hij doorzoekt een stad op lokale bedrijven, controleert elke website en zet op een rij wie het meest waarschijnlijk reageert.',
        highlights: [
          'Bedrijven gevonden via OpenStreetMap en Google Places, live gestreamd',
          'Playwright controleert elke site: Core Web Vitals en een ontwerpscore',
          'Webapp, Chrome-extensie voor Google Maps en een Telegram-bot',
        ],
        live: 'Open de site',
      },
      penify: { description: 'Een Telegram-bot die getypte tekst omzet in foto’s van handgeschreven schriftpagina’s, lokaal getekend zonder externe AI-dienst.', highlights: ['Zes handschriften, zes pennen, drie niveaus van netheid', 'Vindt regels en marges op je eigen schriftfoto', 'Abonnementen met Telegram Stars en een beheerpaneel'], live: 'Open de bot' },
      'stream-clipper': { description: 'Een commandlinetool die lange streams in verticale clips knipt, met geanimeerde ondertitels per woord.', highlights: ['Transcripties in cache, een tweede run slaat herkenning over', 'Uitsnede in het midden of webcam en gameplay gesplitst', 'Eén mislukte clip stopt de run niet'] },
      'first-portfolio': { title: 'Mijn eerste portfolio', description: 'Een eerdere persoonlijke site over webontwikkeling en Telegram-bots, met de hand gebouwd zonder framework.' },
      'neon-odyssey': {
        description: 'Landingspagina voor een fictief cyberartfestival, geanimeerd met zelfgeschreven CSS en Canvas 2D.',
        highlights: ['Interactief deeltjesnetwerk, getekend met Canvas 2D', 'Programma voor drie dagen en gesimuleerde ticketverkoop', 'Geen animatiebibliotheken, houdt rekening met minder beweging'],
      },
      'kyiv-docs': {
        title: 'MyKyivBot-docs',
        description: 'Documentatie met meerdere pagina’s voor de stadsbot: veiligheid, stadsdiensten, vrije tijd en beheer.',
        highlights: ['Vijf gidsen: veiligheid, stadsdiensten, vrije tijd, beheer, beheerpaneel', 'Bronnen en beperkingen beschreven bij elke functie', 'Statische pagina’s zonder buildstap'],
        live: 'Open de docs',
      },
      mykyivbot: {
        description: 'Een stadsassistent voor Kyiv in Telegram. Luchtalarm, schema’s van stroomuitval, nieuws, weer, luchtkwaliteit, metroroutes en uitgaanstips in één chat.',
        highlights: [
          'Aparte handlermodule voor elke stadsdienst',
          'Nieuws uit 50 openbare kanalen, elk uur en zonder dubbele berichten',
          'Beheerpaneel en systemd-units voor de VPS',
        ],
        live: 'Open de bot',
        code: 'Broncode docs',
      },
      'glow-crm': {
        description: 'Boekings- en beheersysteem voor een make-upstudio dat volledig in Telegram draait. Klanten boeken in drie stappen en de eigenaar beheert de studio vanuit dezelfde bot.',
        highlights: [
          'Vrije tijden worden vóór elke boeking opnieuw gecontroleerd',
          'FSM-dialogen voor klanten, een apart paneel voor beheerders',
          'SQLite in WAL-modus, geleverd met Docker Compose',
        ],
        live: 'Lees de docs',
      },
      'crm-new': {
        description: 'Leadbeheer voor kleine bedrijven. Een Telegram-bot verzamelt aanvragen, een FastAPI-backend slaat ze op en wijst ze toe, en een React-dashboard volgt de pipeline.',
        highlights: [
          'Gelaagde backend: API, domein en infrastructuur',
          'JWT-authenticatie, Alembic-migraties, async SQLAlchemy',
          'Vijf services in één Docker Compose-bestand',
        ],
      },
      studenthelper: {
        description: 'Een studieplanner in twee vormen: een Chrome-extensie en een Windows-app, met Google Classroom-synchronisatie en uitleg door Gemini.',
        highlights: [
          'Werk wordt pas na uitdrukkelijke bevestiging ingeleverd',
          'Aparte OAuth-clients voor extensie en desktop',
          'Buildscript voor het Windows-installatieprogramma inbegrepen',
        ],
        live: 'Lees de docs',
      },
      lispeed: {
        description: 'Een moderatiebot voor Discord, gebouwd met disnake, met spam- en hoofdletterfilters, waarschuwingen, levels, het bijhouden van uitnodigingen en een auditlog.',
        highlights: [
          `${metrics.slashCommands} slash-commando’s in modulaire cogs`,
          'Spamfilter dempt na vijf berichten in vijf seconden',
          'Instellingen per server bewaard',
        ],
      },
      barbershop: {
        description: 'Demo van een barbershop met online boeken in vijf stappen en een dashboard voor het personeel, in het Nederlands en Engels. De zaak en alle gegevens zijn fictief.',
        highlights: [
          'Beschikbaarheid opnieuw gecontroleerd vóór het opslaan',
          'Nieuwe boekingen verschijnen ook in andere tabbladen',
          'Statische export, gepubliceerd met GitHub Actions',
        ],
        liveUrl: 'https://yegor10.github.io/barbershop/',
      },
      violette: {
        description: 'Ontwerp van een parfumwinkel met catalogusfilters, productpagina’s, winkelwagen en kortingscodes, gebouwd zonder framework.',
      },
    },
  },
  contact: {
    email: 'E-mail',
    copy: 'Kopieer',
    copied: (label) => `${label} gekopieerd`,
    blocked: (value) => `De browser blokkeert kopiëren. Selecteer ${value} handmatig.`,
    top: 'Naar boven',
  },
};
