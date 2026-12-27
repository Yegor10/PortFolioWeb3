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
    availability: 'Beschikbaar voor freelance website- en botprojecten naast school.',
  },
  services: {
    title: 'Wat ik voor je kan bouwen',
    items: [
      {
        name: 'Websites en webdesign',
        text: 'Snelle, mobielvriendelijke websites waar klanten direct kunnen bestellen, reserveren of een vraag stellen.',
        points: ['Online bestellen met afhaaltijden', 'Reserveringen en dashboards voor personeel', 'Landingspagina’s, webshops en documentatie', 'Nederlandse, Engelse en Oekraïense versies'],
      },
      {
        name: 'Telegram-bots en CRM in de bot',
        text: 'Je klanten blijven in de chat die ze al gebruiken en jij beheert je bedrijf vanuit dezelfde bot.',
        points: ['Afspraken zonder dubbele boekingen', 'Beheerpanelen, statistieken en berichten', 'Abonnementen met Telegram Stars', 'Chat- en Discord-bots'],
      },
      {
        name: 'AI-integraties en Python-automatisering',
        text: 'Scripts en koppelingen die je terugkerend werk uit handen nemen.',
        points: ['LLM- en Gemini-functies in je product', 'Gegevens verzamelen en API’s koppelen', 'Video- en beeldverwerking', 'Chrome-extensies en desktoptools'],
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
      clientparser: {
        problem: 'Freelancers en bureaus zijn uren kwijt aan het zoeken naar bedrijven met een website die beter kan, en schrijven ze daarna aan zonder iets van ze te weten.',
        solution: 'Een FastAPI-backend met PostgreSQL en Redis doorzoekt een stad, controleert elke site met Playwright en laat een LLM het eerste bericht opstellen. De Next.js-frontend toont de resultaten zodra ze binnenkomen.',
        result: 'Een product dat live staat op clientparser.com, met een webapp, een Chrome-extensie en een Telegram-bot, uitgerold met Docker Compose en Caddy.',
      },
      'neon-odyssey': {
        problem: 'Een festivalsite moet de nacht laten voelen voordat iemand een ticket koopt, en toch werken op een zwakke telefoon.',
        solution: 'Gewone HTML, CSS en JavaScript met Three.js voor modellen uit Blender. De 3D-onderdelen laden pas als ze nodig zijn; zonder WebGL of met databesparing staan er afbeeldingen.',
        result: 'Een gepubliceerde site met line-up, programma, kaart, winkel en een demo-ticketbetaling.',
      },
      'kyiv-docs': {
        problem: 'Een bot met dertien menufuncties heeft een plek nodig waar je snel vindt hoe elke functie werkt en waar de gegevens vandaan komen.',
        solution: 'Aparte gidsen volgen wat de gebruiker wil doen, met gedeelde stijlen en één script. Elke gids noemt de bronnen, de updates en de beperkingen.',
        result: 'Een gepubliceerde handleiding waar de bot rechtstreeks naar kan linken.',
      },
      'shio-en-klei': {
        problem: 'Een restaurantsite toont vaak een paar foto’s en een pdf-menu, en dan kan een gast zich de avond niet voorstellen.',
        solution: 'Straat, zaal en gerechten zijn in Blender gemodelleerd, het licht in de zaal is gebakken voor avond en daglicht, en Three.js tekent het geheel. Menu, reserveren, afhalen, openingstijden en adres blijven één tik weg.',
        result: 'Een gepubliceerde site voor een fictieve bar in Oostburg, van het eerste gerecht tot een demoreservering.',
      },
      violette: {
        problem: 'Parfum kun je online niet ruiken, en een platte foto van een fles helpt niet kiezen.',
        solution: 'Elke fles is in Blender gemodelleerd en wordt met Three.js en eigen shaders voor glas en vloeistof getekend. Noten, een geurkaart en het verloop over een dag vervangen de tester.',
        result: 'Een gepubliceerde winkel voor een fictief parfumhuis, van het eerste scherm tot een demobestelling.',
      },
      'aurora-post': {
        problem: 'Een winterkaart bekijk je één keer en sluit je weer: de bezoeker kan er niets in doen.',
        solution: 'Een brief reist door een besneeuwd pooldorp. De modellen komen uit Blender met ingebakken licht, Three.js tekent ze over stilstaande beelden en de tekst van de brief blijft in de browser.',
        result: 'Een gepubliceerde reis die eindigt met je eigen noorderlicht en een kaart om te bewaren.',
      },
      'paw-and-meadow': {
        problem: 'Een dierenwinkel verkoopt honderden zakken die op elkaar lijken, en de klant weet niet welke bij het dier past en wat die echt kost.',
        solution: 'Voer is gesorteerd op leeftijd, rasgrootte en dieet, elke verpakking toont de prijs per kilo en een korte voerwijzer kiest er een en berekent de dagportie. Prijzen komen altijd uit de catalogus.',
        result: 'Een complete winkel voor een fictieve zaak, van de homepage tot een nagebootste betaling.',
      },
      barbershop: {
        problem: 'Een barbershop heeft de hele klantreis nodig: een dienst en barbier kiezen, vrije tijden zien en boeken zonder te bellen.',
        solution: 'Een statische Next.js-export met getypeerde modellen en Zod-schema’s. De boekingslaag simuleert een server en controleert elke tijd opnieuw vóór het opslaan.',
        result: 'Een werkende demo van het hele proces, van de eerste klik tot de afspraak in het dashboard.',
      },
    },
  },
  details: detailsNl,
  process: {
    title: 'Hoe we samenwerken',
    steps: [
      { name: 'De taak begrijpen', text: 'Ik stel vragen en leg vast wat er precies moet werken, en waarom.' },
      { name: 'De oplossing ontwerpen', text: 'We bespreken structuur, gegevens en koppelingen in gewone taal.' },
      { name: 'Bouwen en testen', text: 'Ik schrijf de code, vang fouten af en test de belangrijkste routes.' },
      { name: 'Lanceren en overdragen', text: 'Ik zet het project live, lever documentatie en blijf bereikbaar.' },
    ],
  },
};
