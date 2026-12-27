import { detailsEn } from './details.en.ts';

export const profileEn = {
  menuLabel: 'Menu',
  cv: [
    { lang: 'en', label: 'CV in English', download: 'Download CV in English', file: './cv/CV_Yegor_Khokhlov_EN.pdf' },
    { lang: 'nl', label: 'CV in Dutch', download: 'Download CV in Dutch', file: './cv/CV_Yegor_Khokhlov_NL.pdf' },
  ],
  facts: [
    { value: '$700+', label: 'in completed client orders' },
    { value: 'Winner', label: 'INFOMATRIX 2026, national tech competition' },
    { value: '5 years', label: 'at IT STEP Academy, completed' },
    { value: '4', label: 'languages, English fluent' },
  ],
  about: {
    title: 'A developer who ships',
    statement: 'I turn business ideas into fast, working products.',
    paragraphs: [
      'I’m Yegor, a full-stack web and Python developer from Ukraine, now living in Zeeland, the Netherlands. I build modern, mobile-first websites and the automation behind them.',
      'On the web I work with Next.js, React, TypeScript and Tailwind CSS. In Python I build Telegram bots and small CRM systems.',
      'I like features a business actually uses: online ordering, booking flows and admin panels. I work in English and build sites in Dutch for the local market.',
    ],
    educationTitle: 'Education and awards',
    education: [
      { name: 'INFOMATRIX 2026', detail: 'Winner of the national tech competition' },
      { name: 'IT STEP Academy', detail: 'Completed, 5 years' },
      { name: 'Secondary school', detail: 'Netherlands, current' },
      { name: 'Independent development', detail: 'Web and Python, since 2024' },
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Ukrainian', detail: 'Native' },
      { name: 'Russian', detail: 'Native' },
      { name: 'English', detail: 'Fluent' },
      { name: 'Dutch', detail: 'Beginner' },
    ],
    availability: 'Open to freelance website and bot projects alongside school.',
  },
  services: {
    title: 'What I can build for you',
    items: [
      {
        name: 'Websites and web design',
        text: 'Fast, mobile-first sites that let customers do something: order, book, reserve or ask.',
        points: ['Online ordering with pickup times', 'Booking flows and staff dashboards', 'Landing pages, shops and documentation', 'Dutch, English and Ukrainian versions'],
      },
      {
        name: 'Telegram bots and in-bot CRMs',
        text: 'Your customers stay in the chat they already use, and you run the business from the same bot.',
        points: ['Appointments without double bookings', 'Admin panels, statistics and broadcasts', 'Telegram Stars subscriptions', 'Chat and Discord bots'],
      },
      {
        name: 'AI integrations and Python automation',
        text: 'Scripts and integrations that take repetitive work off your hands.',
        points: ['LLM and Gemini features in your product', 'Data collection and API integrations', 'Video and image processing', 'Chrome extensions and desktop tools'],
      },
    ],
  },
  clients: {
    title: 'Websites for local businesses',
    lead: 'Demo and concept sites, most of them in Dutch. Open them and try the ordering and booking flows.',
    open: 'Open demo',
    items: {
      tresonie: { text: 'Butcher shop with a five-step online order: products first, then a pickup day and time within opening hours.', kind: 'Online ordering' },
      klinket: { text: 'Events and leisure venue on an organic farm: a request form that suggests a room, and a calendar of the season.', kind: 'Venue and reservations' },
      zonnevliet: { text: 'Concept for a mini campsite in Zeeland: availability search on the first screen, a 3D park viewer and booking with seasonal prices, in Dutch, German and English.', kind: 'Camping and booking' },
      'brunch-club': { text: 'Design proposal for a café on the water in Rotterdam: menu, deals, and one form for reservations and questions, with a privacy choice that asks first.', kind: 'Café and reservations' },
      flamingo: { text: 'Two holiday apartments in Playa del Inglés with a direct booking request, in Dutch and English, built without a framework.', kind: 'Holiday rentals' },
      raaijmakers: { text: 'Distribution company with an ordering form that starts on the first screen: service, quantity and field postcode, next to a 3D tractor scene.', kind: 'Order requests' },
    } as Record<string, { text: string; kind: string }>,
  },
  story: {
    open: 'Read the case',
    problem: 'Problem',
    solution: 'Solution',
    result: 'Result',
    items: {
      werkbank: {
        problem: 'A customer who wants a table to size waits days for a quote, and the workshop answers the same questions every time.',
        solution: 'All rules live in one tested module: price, sag, seats and cut list. The Three.js scene and the page only show what that module returns.',
        result: 'A configurator for a fictional workshop that gives a price, a work order and a link to the exact design.',
      },
      clientparser: {
        problem: 'Freelancers and studios lose hours looking for businesses whose website needs work, and then write to them blind.',
        solution: 'A FastAPI backend with PostgreSQL and Redis searches a city, audits every site with Playwright and drafts the first message with an LLM. The Next.js frontend streams results as they arrive.',
        result: 'A live product at clientparser.com with a web app, a Chrome extension and a Telegram bot, shipped with Docker Compose and Caddy.',
      },
      'neon-odyssey': {
        problem: 'A festival site has to make the visitor feel the night before buying a ticket, and still work on a weak phone.',
        solution: 'Plain HTML, CSS and JavaScript with Three.js for models made in Blender. The 3D parts load only when needed, and pictures stand in without WebGL or when data saving is on.',
        result: 'A published site with a lineup, timetable, map, shop and a demo ticket checkout.',
      },
      'kyiv-docs': {
        problem: 'A bot with thirteen menu functions needs a place where people can quickly find how each one works and where its data comes from.',
        solution: 'Separate guides follow what the user wants to do, with shared styles and one script. Each guide states the sources, the updates and the limits.',
        result: 'A published reference that can be linked straight from the bot.',
      },
      'shio-en-klei': {
        problem: 'A restaurant site often offers a few photos and a PDF menu, so a guest cannot picture the evening.',
        solution: 'The street, the room and the dishes are modelled in Blender, the room light is baked for evening and for daylight, and Three.js draws it all. Menu, booking, takeaway, hours and address stay one tap away.',
        result: 'A published site for a fictional bar in Oostburg, from the first dish to a demo booking.',
      },
      violette: {
        problem: 'A perfume cannot be smelled online, and a flat bottle photo gives the buyer nothing to choose by.',
        solution: 'Each bottle is modelled in Blender and drawn with Three.js and custom shaders for glass and liquid. Notes, a scent map and a day-long wear view stand in for the tester.',
        result: 'A published shop for a fictional perfume house, from the first screen to a demo order.',
      },
      'aurora-post': {
        problem: 'A winter card is looked at once and closed: the visitor has nothing to do in it.',
        solution: 'A letter travels through a snowy polar village. Models are built in Blender with baked light, Three.js draws them over still frames, and the text of the letter never leaves the browser.',
        result: 'A published journey that ends with your own northern lights and a postcard to keep.',
      },
      'paw-and-meadow': {
        problem: 'A pet shop sells hundreds of similar packs, and the buyer cannot tell which one suits the animal or what it really costs.',
        solution: 'Food is sorted by age, breed size and diet, every pack shows its price per kilo, and a short food finder picks one and works out the daily portion. Prices are always read from the catalog.',
        result: 'A complete storefront for a fictional shop, from the home page to a simulated payment.',
      },
      barbershop: {
        problem: 'A barbershop needs the whole customer journey: choose a service and a barber, see free times and book without calling.',
        solution: 'A static Next.js export with typed models and Zod schemas. The booking layer simulates a server and rechecks each slot before saving it.',
        result: 'A working demo of the full flow, from the first click to the appointment in the staff dashboard.',
      },
    } as Record<string, { problem: string; solution: string; result: string }>,
  },
  details: detailsEn,
  process: {
    title: 'How we work together',
    steps: [
      { name: 'Understand the task', text: 'I ask questions and write down exactly what has to work, and why.' },
      { name: 'Design the solution', text: 'We agree on structure, data and integrations in plain language.' },
      { name: 'Build and test', text: 'I write the code, handle the errors and test the key paths.' },
      { name: 'Launch and hand over', text: 'I deploy the project, hand over documentation and stay in touch.' },
    ],
  },
};

export type Profile = typeof profileEn;
