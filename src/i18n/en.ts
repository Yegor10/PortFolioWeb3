import { profileEn } from './profile.en.ts';
import { metrics } from '../data/content.ts';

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
    lead: 'Previews start in red and turn to full colour in the middle of your screen. Werkbank and Rooster run right here, on this page.',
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
      rooster: {
        highlights: [
          'Fills 44 shifts for 12 people within the working rules',
          'Says for every shift who can work it, who cannot, and why',
          'Repairs the week after an illness and leaves the rest alone',
        ],
      },
      balie: {
        highlights: [
          'Every answer shows the passage it comes from',
          'Says so when it does not know, and passes the question to a person',
          'Works without an API key, or with Claude and citations',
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
      penify: { highlights: ['Six handwriting fonts, six pens, three levels of neatness', 'Finds lines and margins on your own notebook photo', 'Telegram Stars subscriptions and an admin panel'], live: 'Open the bot' },
      'stream-clipper': { highlights: ['Transcripts cached, so a second run skips recognition', 'Center crop or split webcam and gameplay', 'One failed clip never stops the run'] },
      'neon-odyssey': {
        highlights: ['Interactive particle network drawn with Canvas 2D', 'Three-day schedule and a simulated ticket checkout', 'No animation libraries, reduced motion respected'],
      },
      'kyiv-docs': {
        highlights: ['Five guides: safety, city services, leisure, operations, admin', 'Data sources and limits described for every feature', 'Static pages without a build step'],
        live: 'Open the docs',
      },
      mykyivbot: {
        highlights: [
          'Separate handler module for each city service',
          'News from 50 public channels, collected hourly without duplicates',
          'Admin panel and systemd units for the VPS deployment',
        ],
        live: 'Open the bot',
        code: 'Docs source',
      },
      'glow-crm': {
        highlights: [
          'Free slots are rechecked before every booking is saved',
          'FSM dialogs for clients, a separate panel for admins',
          'SQLite in WAL mode, shipped with Docker Compose',
        ],
        live: 'Read the docs',
      },
      'crm-new': {
        highlights: [
          'Layered backend: API, domain and infrastructure',
          'JWT auth, Alembic migrations, async SQLAlchemy',
          'Five services in one Docker Compose file',
        ],
      },
      studenthelper: {
        highlights: [
          'Work is turned in only after explicit confirmation',
          'Separate OAuth clients for extension and desktop',
          'Build script for the Windows installer included',
        ],
        live: 'Read the docs',
      },
      lispeed: {
        highlights: [
          `${metrics.slashCommands} slash commands across modular cogs`,
          'Spam filter mutes after five messages in five seconds',
          'Settings kept per server',
        ],
      },
      barbershop: {
        highlights: [
          'Slot availability rechecked before a booking is stored',
          'New bookings reach the staff dashboard across tabs',
          'Static export deployed by GitHub Actions',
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
