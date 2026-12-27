import { profileEn } from './profile.en.ts';

export const en = {
  lang: 'en',
  path: '/',
  short: 'EN',
  native: 'English',
  languageMenu: 'Language',
  meta: {
    title: 'Yegor Khokhlov | Web and Python developer',
    description: 'Yegor Khokhlov, full-stack web and Python developer in Zeeland, the Netherlands. Next.js websites, Telegram bots with a CRM, and AI automation.',
    locale: 'en_GB',
  },
  profile: profileEn,
  skip: 'Skip to content',
  menu: 'Main',
  nav: { about: 'About', services: 'Services', stack: 'Stack', projects: 'Work', contact: 'Order', process: 'Process' },
  hero: {
    title: { plain: 'Websites, bots and AI automation', accent: 'that do the work' },
    role: 'Full-stack web and Python developer',
    lead: 'I turn business ideas into fast, working products: modern websites, Telegram bots with a built-in CRM, and AI automation.',
    view: 'See the work',
    contact: 'Compose an order',
    model: 'Glossy black 3D robot with glowing red eyes',
  },
  lights: {
    lamp: 'Lights',
    safelight: 'Safelight',
    lightsOn: 'Lights on',
    lampHint: 'Switch between safelight and full colour',
  },
  order: {
    title: 'Tell me what to develop',
    lead: 'Pick what you need. The message writes itself, and you only press send.',
    what: {
      label: 'What do you need?',
      options: ['Website', 'Online shop', 'Telegram bot', 'CRM or admin panel', 'AI automation', 'Parser or data tool', 'Something else'],
    },
    budget: { label: 'Budget', options: ['up to €300', '€300–800', '€800–2000', '€2000+', 'not sure yet'] },
    deadline: { label: 'Deadline', options: ['this week', '2–4 weeks', '1–2 months', 'flexible'] },
    details: { label: 'A few words about the task', placeholder: 'For example: a site for my bakery with online orders and pickup times.' },
    name: { label: 'Your name', placeholder: 'Optional' },
    preview: 'Your message',
    send: { whatsapp: 'Send on WhatsApp', telegram: 'Send on Telegram', email: 'Send by email' },
    copy: 'Copy message',
    copied: 'Message copied',
    blocked: 'Copy blocked by the browser. Select the message manually.',
    note: 'Nothing is sent from this page. The button opens your own app with the text already in place.',
    direct: 'Or write to me directly',
    text: {
      greeting: 'Hi Yegor!',
      fallback: 'I would like to discuss a project with you.',
      what: 'I need',
      budget: 'Budget',
      deadline: 'Deadline',
      details: 'Details',
      signature: 'Name',
      subject: 'Project request from your portfolio',
    },
  },
  stack: {
    title: 'What I work with',
    usedIn: 'Used in',
    groups: { bots: 'Bots', backend: 'Backend', web: 'Web', data: 'Data', servers: 'Servers', ai: 'AI' } as Record<string, string>,
  },
  projects: {
    title: 'Selected work',
    lead: 'Previews start in red and turn to full colour in the middle of your screen. Werkbank runs right here, on this page.',
    more: 'More work',
    moreLead: 'Smaller projects and early sites.',
    run: 'Run it here',
    newTab: 'Open in a new tab',
    close: 'Close',
    all: 'All repositories on GitHub',
    live: 'Open live demo',
    code: 'View code',
    preview: 'preview',
    items: {
      werkbank: {
        highlights: [
          'Drag the table edges in the 3D view, or use the keyboard',
          'Warns when the top would sag and names the thickness that fixes it',
          'Live price, cut list and a printable work order',
        ],
      },
      clientparser: {
        highlights: [
          'Businesses found through OpenStreetMap and Google Places, streamed live',
          'Playwright audits each site: Core Web Vitals and a design score',
          'Web app, Chrome extension for Google Maps and a Telegram bot',
        ],
        live: 'Open the site',
      },
      'neon-odyssey': {
        highlights: ['Scrolling runs the first night from 16:00 to 03:00, and the sky changes with the hour', '3D district map whose zones link to the timetable', 'Merch in 3D: four finishes and an exploded view'],
      },
      'kyiv-docs': {
        highlights: ['Five guides: safety, city services, leisure, operations, admin', 'Data sources and limits described for every feature', 'Static pages without a build step'],
        live: 'Open the docs',
      },
      'shio-en-klei': {
        highlights: ['Scrolling takes you from the street through the door, past the counter and to your table', 'The menu book turns its pages, and the dish you pick appears on the plate beside it', 'Seat booking, takeaway orders and a wooden box with your name on the band'],
      },
      violette: {
        highlights: ['Twelve flacons that turn, spray and come apart in 3D', 'The scent changes over a day on skin, and your initials appear on the glass', 'Catalog filters, comparison, a bag and a demo checkout'],
      },
      'aurora-post': {
        highlights: ['Five stops in one scroll: village, post office, seal workshop, square and sky', 'The chosen wax seal decides the colour and shape of the aurora', 'The finished sky saves as a postcard drawn in the browser'],
      },
      'paw-and-meadow': {
        highlights: ['A 3D house on the home page: scrolling moves the day from morning to night, each room with its own products', '39 products with prices per kg, filtered by animal, age and diet', 'Autoship saves 10%, and a box you fill yourself saves up to 12%'],
      },
      barbershop: {
        highlights: [
          'Slot availability rechecked before a booking is stored',
          'New bookings reach the staff dashboard across tabs',
          'The fade a visitor builds in 3D arrives with the booking',
        ],
      },
    } as Record<string, ProjectText>,
  },
  contact: {
    email: 'Email',
    copy: 'Copy',
    copied: (label: string): string => `${label} copied`,
    blocked: (value: string): string => `Copy blocked by the browser. Select ${value} manually.`,
    top: 'Back to top',
  },
};

export interface ProjectText {
  title?: string;
  description?: string;
  highlights?: string[];
  live?: string;
  code?: string;
  liveUrl?: string;
}

export type Locale = typeof en;
