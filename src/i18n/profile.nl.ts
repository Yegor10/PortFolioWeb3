import { detailsNl } from './details.nl.ts';
import type { Profile } from './profile.en.ts';

export const profileNl: Profile = {
  menuLabel: 'Menu',
  cv: [
    { lang: 'nl', label: 'Cv Nederlands', download: 'Download cv in het Nederlands', file: '../cv/CV_Yegor_Khokhlov_NL.pdf' },
    { lang: 'en', label: 'Cv Engels', download: 'Download cv in het Engels', file: '../cv/CV_Yegor_Khokhlov_EN.pdf' },
  ],
  facts: [
    { value: '$700+', label: 'aan afgeronde klantopdrachten' },
    { value: 'Winnaar', label: 'INFOMATRIX 2026, nationale techwedstrijd' },
    { value: '5 jaar', label: 'IT STEP Academy, afgerond' },
    { value: '4', label: 'talen, vloeiend Engels' },
  ],
  about: {
    title: 'Een developer die oplevert',
    statement: 'Ik maak van zakelijke ideeën snelle, werkende producten.',
    paragraphs: [
      'Ik ben Yegor, full-stack web- en Python-developer uit Oekraïne, en ik woon nu in Zeeland. Ik bouw snelle, moderne en mobielvriendelijke websites en praktische automatisering.',
      'Voor het web werk ik met Next.js, React, TypeScript en Tailwind CSS en zet ik sites live op Vercel. Daarnaast bouw ik Telegram-bots en kleine CRM-systemen in Python.',
      'Ik lever graag functies die een onderneming echt helpen: online bestellen, reserveren en beheerpanelen. Ik werk in het Engels en bouw websites in het Nederlands voor de lokale markt.',
    ],
    educationTitle: 'Opleiding en prijzen',
    education: [
      { name: 'INFOMATRIX 2026', detail: 'Winnaar van de nationale techwedstrijd' },
      { name: 'IT STEP Academy', detail: 'Afgerond, 5 jaar' },
      { name: 'Middelbare school', detail: 'Nederland, heden' },
      { name: 'Zelfstudie webontwikkeling', detail: 'Web en Python, sinds 2024' },
    ],
    languagesTitle: 'Talen',
    languages: [
      { name: 'Oekraïens', detail: 'Moedertaal' },
      { name: 'Russisch', detail: 'Moedertaal' },
      { name: 'Engels', detail: 'Vloeiend' },
      { name: 'Nederlands', detail: 'Beginner' },
    ],
    availabilityTitle: 'Beschikbaarheid',
    availability: 'Beschikbaar voor freelance website- en botprojecten naast school.',
  },
  services: {
    title: 'Wat ik voor je kan bouwen',
    items: [
      {
        name: 'Websites en webdesign',
        text: 'Snelle, mobielvriendelijke websites waar klanten direct kunnen bestellen, reserveren of een vraag stellen.',
        points: ['Online bestellen met afhaaltijden', 'Reserveringen en dashboards voor personeel', 'Landingspagina’s, webshops en documentatie', 'Nederlandse, Engelse en Oekraïense versies'],
        tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      },
      {
        name: 'Telegram-bots en CRM in de bot',
        text: 'Je klanten blijven in de chat die ze al gebruiken en jij beheert je bedrijf vanuit dezelfde bot.',
        points: ['Afspraken zonder dubbele boekingen', 'Beheerpanelen, statistieken en berichten', 'Abonnementen met Telegram Stars', 'Chat- en Discord-bots'],
        tags: ['Python', 'aiogram 3.x', 'SQLAlchemy', 'PostgreSQL'],
      },
      {
        name: 'AI-integraties en Python-automatisering',
        text: 'Scripts en koppelingen die je terugkerend werk uit handen nemen.',
        points: ['LLM- en Gemini-functies in je product', 'Gegevens verzamelen en API’s koppelen', 'Video- en beeldverwerking', 'Chrome-extensies en desktoptools'],
        tags: ['Python', 'LLM APIs', 'ffmpeg', 'OpenCV', 'Google APIs'],
      },
    ],
  },
  clients: {
    title: 'Websites voor lokale bedrijven',
    lead: 'Demo’s en conceptsites, de meeste in het Nederlands. Open ze en probeer zelf te bestellen of te reserveren.',
    open: 'Open demo',
    items: {
      tresonie: { text: 'Slagerij met online bestellen en afhalen in vijf stappen: producten, daarna een dag en tijd binnen de openingstijden.', kind: 'Online bestellen' },
      klinket: { text: 'Feest- en ontspanningslocatie op een biologische boerderij: feesten, vergaderingen, activiteiten, een maandkalender en datumaanvragen.', kind: 'Locatie en reserveringen' },
      zonnevliet: { text: 'Concept voor een minicamping in Zeeland: beschikbaarheid zoeken op het eerste scherm, tarieven, een plattegrond en fietsroutes, in het Nederlands, Duits en Engels.', kind: 'Camping en boeken' },
      'brunch-club': { text: 'Ontwerpvoorstel voor een café aan het water in Rotterdam: menukaart, acties en één formulier voor reserveringen en vragen, met een privacykeuze die eerst om toestemming vraagt.', kind: 'Café en reserveringen' },
      flamingo: { text: 'Twee vakantieappartementen in Playa del Inglés met een rechtstreekse boekingsaanvraag, in het Nederlands en Engels, gebouwd zonder framework.', kind: 'Vakantieverhuur' },
      raaijmakers: { text: 'Distributiebedrijf met een bestelformulier op het eerste scherm: dienst, hoeveelheid en postcode van het perceel.', kind: 'Bestelaanvragen' },
    },
  },
  story: {
    open: 'Lees de case',
    problem: 'Probleem',
    solution: 'Oplossing',
    result: 'Resultaat',
    items: {
      werkbank: {
        problem: 'Wie een tafel op maat wil, wacht dagen op een offerte, en de werkplaats beantwoordt steeds dezelfde vragen.',
        solution: 'Alle regels staan in één geteste module: prijs, doorbuiging, zitplaatsen en zaaglijst. De Three.js-scène en de pagina tonen alleen wat die module teruggeeft.',
        result: 'Een configurator voor een fictieve werkplaats die een prijs, een werkbon en een link naar het exacte ontwerp geeft.',
      },
      rooster: {
        problem: 'Een weekrooster kost een avond werk, en één ziekmelding in de ochtend kan het omgooien.',
        solution: 'De regels bepalen wie een dienst mag werken en een algoritme op de achtergrond zoekt de beste week. Na een ziekmelding verandert het zo weinig mogelijk diensten.',
        result: 'Een werkende planner voor een fictief café, op computer en telefoon, met exports voor de eigenaar en het team.',
      },
      balie: {
        problem: 'Kleine winkels beantwoorden de hele dag dezelfde vragen aan de telefoon, en een gewone chatbot verzint prijzen en beloften.',
        solution: 'De dienst zoekt eerst in de documenten van de winkel. Hij antwoordt alleen uit wat hij vindt, toont de passage en vraagt anders om contactgegevens.',
        result: 'Een complete dienst met chatwidget, eigenaarspagina en Docker-image, getoond met een fictieve fietsverhuur.',
      },
      clientparser: {
        problem: 'Freelancers en bureaus zijn uren kwijt aan het zoeken naar bedrijven met een website die beter kan, en schrijven ze daarna aan zonder iets van ze te weten.',
        solution: 'Een FastAPI-backend met PostgreSQL en Redis doorzoekt een stad, controleert elke site met Playwright en laat een LLM het eerste bericht opstellen. De Next.js-frontend toont de resultaten zodra ze binnenkomen.',
        result: 'Een product dat live staat op clientparser.com, met een webapp, een Chrome-extensie en een Telegram-bot, uitgerold met Docker Compose en Caddy.',
      },
      'neon-odyssey': {
        problem: 'Een festivalsite moet de sfeer overbrengen met beweging en licht, en toch snel laden.',
        solution: 'Alleen HTML, CSS en JavaScript. Canvas 2D tekent het deeltjesnetwerk, Intersection Observer toont de secties en het ticketformulier valideert invoer en simuleert de betaling.',
        result: 'Een gepubliceerde landingspagina waarin elke animatie met de hand is geschreven.',
      },
      'kyiv-docs': {
        problem: 'Een bot met dertien menufuncties heeft een plek nodig waar je snel vindt hoe elke functie werkt en waar de gegevens vandaan komen.',
        solution: 'Aparte gidsen volgen wat de gebruiker wil doen, met gedeelde stijlen en één script. Elke gids noemt de bronnen, de updates en de beperkingen.',
        result: 'Een gepubliceerde handleiding waar de bot rechtstreeks naar kan linken.',
      },
      mykyivbot: {
        problem: 'Belangrijke stadsinformatie staat verspreid over kanalen, websites en apps. Op een kritiek moment moet je op meerdere plekken zoeken.',
        solution: 'Modulaire aiogram-handlers voor veiligheid, infrastructuur en vrije tijd. Nieuws komt van de openbare pagina’s van Telegram-kanalen en andere externe bronnen leveren alarmen, stroomuitval en weer.',
        result: 'Eén bot vervangt meerdere bronnen, in het Oekraïens en Engels, met eigen openbare documentatie.',
      },
      barbershop: {
        problem: 'Een barbershop heeft de hele klantreis nodig: een dienst en barbier kiezen, vrije tijden zien en boeken zonder te bellen.',
        solution: 'Een statische Next.js-export met getypeerde modellen en Zod-schema’s. De boekingslaag simuleert een server en controleert elke tijd opnieuw vóór het opslaan.',
        result: 'Een werkende demo van het hele proces, van de eerste klik tot de afspraak in het dashboard.',
      },
      penify: {
        problem: 'Gewone letters op een afbeelding zien er meteen nep uit: rechte regels, identieke letters en tekst die het papier negeert.',
        solution: 'Een lokale renderer met Pillow, OpenCV en NumPy bootst de hand, het schrift en de camera na. Computer vision vindt pagina’s, marges en de kromming van elke regel in een eigen foto.',
        result: 'Een compleet product met Telegram Stars-abonnementen, verwijzingen, een beheerpaneel en automatische tests.',
      },
      'glow-crm': {
        problem: 'Boeken via privéberichten leidt tot dubbele afspraken en het rooster moet met de hand worden bijgehouden.',
        solution: 'Klanten kiezen een dienst, datum en vrije tijd. De bot controleert de tijd opnieuw en beheerders regelen afspraken, inkomsten, rooster en berichten.',
        result: 'Klanten en eigenaar werken in één Telegram-bot, zonder aparte website.',
      },
      'crm-new': {
        problem: 'Kleine bedrijven verliezen aanvragen die in chats binnenkomen en aan niemand worden toegewezen.',
        solution: 'Een Telegram-bot stuurt aanvragen naar een FastAPI-backend met PostgreSQL en Redis. Managers volgen elke lead in een React-dashboard.',
        result: 'Eén pipeline van het eerste bericht tot de laatste status.',
      },
      studenthelper: {
        problem: 'Roosters, huiswerk, leslinks en bestanden staan op verschillende plekken, waardoor deadlines worden gemist.',
        solution: 'Een Chrome-extensie en een CustomTkinter-desktopapp brengen de week, het huiswerk en Google Classroom samen. Uitleg van Gemini is optioneel.',
        result: 'Gepubliceerde code, documentatie, automatische tests en een buildscript voor het Windows-installatieprogramma.',
      },
      lispeed: {
        problem: 'Een Discord-community met de hand modereren vraagt voortdurend aandacht.',
        solution: 'Elke functie is een aparte disnake-cog: filters voor spam, hoofdletters en woorden, waarschuwingen, levels, uitnodigingen en een auditlog.',
        result: 'Moderatie, serverinformatie en entertainment in één bot.',
      },
      'stream-clipper': {
        problem: 'De beste momenten in urenlange video vinden, bijsnijden en ondertitelen kost meer tijd dan de montage zelf.',
        solution: 'Vijf modules voor downloaden, transcriptie, analyse, rendering en publicatie. faster-whisper bepaalt de timing van elk woord en een LLM kiest de momenten.',
        result: 'Met één opdracht van video of URL naar kant-en-klare clips voor TikTok en YouTube Shorts.',
      },
    },
  },
  details: detailsNl,
  process: {
    title: 'Hoe we samenwerken',
    steps: [
      { bath: 'Belichten', name: 'De taak begrijpen', text: 'Ik stel vragen en leg vast wat er precies moet werken, en waarom.' },
      { bath: 'Ontwikkelen', name: 'De oplossing ontwerpen', text: 'We bespreken structuur, gegevens en koppelingen in gewone taal.' },
      { bath: 'Stoppen', name: 'Bouwen en testen', text: 'Ik schrijf de code, vang fouten af en test de belangrijkste routes.' },
      { bath: 'Fixeren', name: 'Lanceren en overdragen', text: 'Ik zet het project live, lever documentatie en blijf bereikbaar.' },
    ],
  },
};
