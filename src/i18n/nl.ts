import { profileNl } from './profile.nl.ts';
import { metrics } from '../data/content.ts';
import type { Locale } from './en.ts';

export const nl: Locale = {
  lang: 'nl',
  path: '/nl/',
  switchLabel: 'EN',
  switchHint: 'View this page in English',
  otherLang: 'en',
  otherPath: '/',
  meta: {
    title: 'Yegor Khokhlov | Web- en Python-developer',
    description: 'Yegor Khokhlov, full-stack web- en Python-developer in Zeeland. Websites met Next.js, Telegram-bots met CRM en automatisering met AI.',
    locale: 'nl_NL',
  },
  profile: profileNl,
  skip: 'Naar de inhoud',
  menu: 'Hoofdmenu',
  nav: { about: 'Over mij', services: 'Diensten', stack: 'Stack', projects: 'Projecten', contact: 'Contact' },
  hero: {
    role: 'Full-stack web- en Python-developer',
    lead: 'Ik maak van zakelijke ideeën snelle, werkende producten: moderne websites, Telegram-bots met CRM en automatisering met AI.',
    view: 'Bekijk projecten',
    contact: 'Contact',
    model: '3D-robot met gloeiende oranje contouren',
  },
  stack: {
    title: 'Waar ik mee werk',
    usedIn: 'Gebruikt in',
    groups: { bots: 'Bots', backend: 'Backend', web: 'Web', data: 'Data', servers: 'Servers', ai: 'AI' },
    figures: {
      repos: 'openbare repository’s',
      sites: 'sites live op GitHub Pages',
      commands: 'slash-commando’s in Lispeed',
      since: 'op GitHub sinds',
    },
  },
  projects: {
    title: 'Projecten',
    all: 'Alle repository’s op GitHub',
    live: 'Bekijk live demo',
    code: 'Bekijk code',
    preview: 'voorbeeld',
    items: {
      penify: { description: 'Een Telegram-bot die getypte tekst omzet in foto’s van handgeschreven schriftpagina’s, lokaal getekend zonder externe AI-dienst.', highlights: ['Zes handschriften, zes pennen, drie niveaus van netheid', 'Vindt regels en marges op je eigen schriftfoto', 'Abonnementen met Telegram Stars en een beheerpaneel'], live: 'Open de bot' },
      'stream-clipper': { description: 'Een commandlinetool die lange streams in verticale clips knipt, met geanimeerde ondertitels per woord.', highlights: ['Transcripties in cache, een tweede run slaat herkenning over', 'Uitsnede in het midden of webcam en gameplay gesplitst', 'Eén mislukte clip stopt de run niet'] },
      'first-portfolio': { title: 'Mijn eerste portfolio', description: 'Een eerdere persoonlijke site over webontwikkeling en Telegram-bots, met de hand gebouwd zonder framework.' },
      'neon-odyssey': {
        description: 'Landingspagina voor een fictief cyberartfestival, geanimeerd met zelfgeschreven CSS en Canvas 2D.',
        highlights: ['Interactief deeltjesnetwerk, getekend met Canvas 2D', 'Programma voor twee dagen en gesimuleerde ticketverkoop', 'Geen animatiebibliotheken, houdt rekening met minder beweging'],
      },
      'kyiv-docs': {
        title: 'MyKyivBot-docs',
        description: 'Documentatie met meerdere pagina’s voor de stadsbot: veiligheid, stadsdiensten, vrije tijd en beheer.',
        highlights: ['Vier gidsen: veiligheid, stadsdiensten, vrije tijd, beheer', 'Bronnen en beperkingen beschreven bij elke functie', 'Statische pagina’s zonder buildstap'],
        live: 'Open de docs',
      },
      mykyivbot: {
        description: 'Een stadsassistent voor Kyiv in Telegram. Luchtalarm, schema’s van stroomuitval, nieuws, weer, luchtkwaliteit, metroroutes en uitgaanstips in één chat.',
        highlights: [
          'Aparte handlermodule voor elke stadsdienst',
          'Telethon-client leest nieuwskanalen naast de bot',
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
          'Windows-installatieprogramma gebouwd in GitHub Actions',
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
    title: 'Vertel me wat je wilt automatiseren',
    lead: 'Een paar zinnen over de taak en het gewenste resultaat zijn genoeg om te beginnen.',
    chat: 'Open chat',
    mail: 'Mail mij',
    name: 'Naam',
    email: 'E-mail',
    copy: 'Kopieer',
    copied: (label) => `${label} gekopieerd`,
    blocked: (value) => `De browser blokkeert kopiëren. Selecteer ${value} handmatig.`,
    top: 'Naar boven',
  },
};
