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
    availabilityTitle: 'Availability',
    availability: 'Open to freelance website and bot projects alongside school.',
  },
  services: {
    title: 'What I can build for you',
    items: [
      {
        name: 'Websites and web design',
        text: 'Fast, mobile-first sites that let customers do something: order, book, reserve or ask.',
        points: ['Online ordering with pickup times', 'Booking flows and staff dashboards', 'Landing pages, shops and documentation', 'Dutch, English and Ukrainian versions'],
        tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      },
      {
        name: 'Telegram bots and in-bot CRMs',
        text: 'Your customers stay in the chat they already use, and you run the business from the same bot.',
        points: ['Appointments without double bookings', 'Admin panels, statistics and broadcasts', 'Telegram Stars subscriptions', 'Chat and Discord bots'],
        tags: ['Python', 'aiogram 3.x', 'SQLAlchemy', 'PostgreSQL'],
      },
      {
        name: 'AI integrations and Python automation',
        text: 'Scripts and integrations that take repetitive work off your hands.',
        points: ['LLM and Gemini features in your product', 'Data collection and API integrations', 'Video and image processing', 'Chrome extensions and desktop tools'],
        tags: ['Python', 'LLM APIs', 'ffmpeg', 'OpenCV', 'Google APIs'],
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
      rooster: {
        problem: 'A weekly rota takes an evening to make, and one person calling in ill can undo it in the morning.',
        solution: 'The rules decide who may work a shift and a solver in the background searches for the best week. After an illness it changes as few shifts as possible.',
        result: 'A working planner for a fictional café, on desktop and phone, with exports for the owner and the staff.',
      },
      balie: {
        problem: 'Small shops answer the same questions by phone all day, and an ordinary chatbot invents prices and promises.',
        solution: 'The service searches the shop’s own documents first. It answers only from what it finds, shows the passage, and otherwise asks for contact details.',
        result: 'A finished service with a chat widget, an owner page and a Docker image, shown with a fictional bike rental.',
      },
      clientparser: {
        problem: 'Freelancers and studios lose hours looking for businesses whose website needs work, and then write to them blind.',
        solution: 'A FastAPI backend with PostgreSQL and Redis searches a city, audits every site with Playwright and drafts the first message with an LLM. The Next.js frontend streams results as they arrive.',
        result: 'A live product at clientparser.com with a web app, a Chrome extension and a Telegram bot, shipped with Docker Compose and Caddy.',
      },
      'neon-odyssey': {
        problem: 'A festival site has to carry the mood of the event through motion and light, and still load fast.',
        solution: 'Plain HTML, CSS and JavaScript. Canvas 2D draws the particle network, Intersection Observer reveals sections, and the ticket form validates input and simulates payment.',
        result: 'A published landing page where every animation is written by hand.',
      },
      'kyiv-docs': {
        problem: 'A bot with thirteen menu functions needs a place where people can quickly find how each one works and where its data comes from.',
        solution: 'Separate guides follow what the user wants to do, with shared styles and one script. Each guide states the sources, the updates and the limits.',
        result: 'A published reference that can be linked straight from the bot.',
      },
      mykyivbot: {
        problem: 'Important city information is scattered across channels, websites and apps. In a critical moment you have to look in several places.',
        solution: 'Modular aiogram handlers cover safety, infrastructure and leisure. News comes from the public pages of Telegram channels, and other external sources supply alerts, outages and weather.',
        result: 'One bot replaces several sources, in Ukrainian and English, with its own public documentation.',
      },
      barbershop: {
        problem: 'A barbershop needs the whole customer journey: choose a service and a barber, see free times and book without calling.',
        solution: 'A static Next.js export with typed models and Zod schemas. The booking layer simulates a server and rechecks each slot before saving it.',
        result: 'A working demo of the full flow, from the first click to the appointment in the staff dashboard.',
      },
      penify: {
        problem: 'Ordinary type on an image looks fake at once: straight lines, identical letters, and text that ignores the paper.',
        solution: 'A local renderer built with Pillow, OpenCV and NumPy models the hand, the notebook and the camera. Computer vision finds pages, margins and the curve of every line in a user’s own photo.',
        result: 'A complete product with Telegram Stars subscriptions, referrals, an admin panel and automated tests.',
      },
      'glow-crm': {
        problem: 'Booking through private messages leads to double bookings, and the schedule has to be kept by hand.',
        solution: 'Clients choose a service, a date and a free slot. The bot checks the slot again before saving, and admins manage orders, income, schedule and broadcasts.',
        result: 'Clients and the owner work in one Telegram bot, without a separate website.',
      },
      'crm-new': {
        problem: 'Small businesses lose requests when they arrive in chats and nobody is assigned to them.',
        solution: 'A Telegram bot feeds a FastAPI backend with PostgreSQL and Redis. Managers follow each lead in a React dashboard.',
        result: 'One pipeline from the first message to the final status.',
      },
      studenthelper: {
        problem: 'Timetables, homework, lesson links and files live in different places, so deadlines get missed.',
        solution: 'A Chrome extension and a CustomTkinter desktop app bring the week, homework diary and Google Classroom together. Gemini explanations are optional.',
        result: 'Published code, documentation, automated tests and a build script for the Windows installer.',
      },
      lispeed: {
        problem: 'Moderating a Discord community by hand takes constant attention.',
        solution: 'Each feature is a separate disnake cog: spam, caps and word filters, warnings, levels, invites and audit logging.',
        result: 'Moderation, server information and entertainment in one bot.',
      },
      'stream-clipper': {
        problem: 'Finding the best moments in hours of video, cropping them and adding subtitles takes longer than the edit itself.',
        solution: 'Five modules handle download, transcription, analysis, rendering and publishing. faster-whisper times every word and an LLM picks the moments.',
        result: 'One command goes from a video or URL to finished clips for TikTok and YouTube Shorts.',
      },
    } as Record<string, { problem: string; solution: string; result: string }>,
  },
  details: detailsEn,
  process: {
    title: 'How we work together',
    steps: [
      { bath: 'Expose', name: 'Understand the task', text: 'I ask questions and write down exactly what has to work, and why.' },
      { bath: 'Develop', name: 'Design the solution', text: 'We agree on structure, data and integrations in plain language.' },
      { bath: 'Stop', name: 'Build and test', text: 'I write the code, handle the errors and test the key paths.' },
      { bath: 'Fix', name: 'Launch and hand over', text: 'I deploy the project, hand over documentation and stay in touch.' },
    ],
  },
};

export type Profile = typeof profileEn;
