import { profileEn } from './profile.en.ts';
import { metrics } from '../data/content.ts';

export const en = {
  lang: 'en',
  path: '/',
  switchLabel: 'NL',
  switchHint: 'Bekijk deze pagina in het Nederlands',
  otherLang: 'nl',
  otherPath: '/nl/',
  meta: {
    title: 'Yegor Khokhlov | Web and Python developer',
    description: 'Yegor Khokhlov, full-stack web and Python developer in Zeeland, the Netherlands. Next.js websites, Telegram bots with a CRM, and AI automation.',
    locale: 'en_GB',
  },
  profile: profileEn,
  skip: 'Skip to content',
  menu: 'Main',
  nav: { about: 'About', services: 'Services', stack: 'Stack', projects: 'Projects', contact: 'Contact' },
  hero: {
    role: 'Full-stack web and Python developer',
    lead: 'I turn business ideas into fast, working products: modern websites, Telegram bots with a built-in CRM, and AI automation.',
    view: 'View Projects',
    contact: 'Contact Me',
    model: '3D robot with glowing orange outlines',
  },
  stack: {
    title: 'What I work with',
    usedIn: 'Used in',
    groups: { bots: 'Bots', backend: 'Backend', web: 'Web', data: 'Data', servers: 'Servers', ai: 'AI' } as Record<string, string>,
    figures: {
      repos: 'public repositories',
      sites: 'sites live on GitHub Pages',
      commands: 'slash commands in Lispeed',
      since: 'on GitHub since',
    },
  },
  projects: {
    title: 'Projects',
    all: 'All repositories on GitHub',
    live: 'Open live demo',
    code: 'View code',
    preview: 'preview',
    items: {
      penify: { highlights: ['Six handwriting fonts, six pens, three levels of neatness', 'Finds lines and margins on your own notebook photo', 'Telegram Stars subscriptions and an admin panel'], live: 'Open the bot' },
      'stream-clipper': { highlights: ['Transcripts cached, so a second run skips recognition', 'Center crop or split webcam and gameplay', 'One failed clip never stops the run'] },
      'neon-odyssey': {
        highlights: ['Interactive particle network drawn with Canvas 2D', 'Two-day schedule and a simulated ticket checkout', 'No animation libraries, reduced motion respected'],
      },
      'kyiv-docs': {
        highlights: ['Four guides: safety, city services, leisure, operations', 'Data sources and limits described for every feature', 'Static pages without a build step'],
        live: 'Open the docs',
      },
      mykyivbot: {
        highlights: [
          'Separate handler module for each city service',
          'Telethon client reads news channels alongside the bot',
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
          'Windows installer built in GitHub Actions',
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
    title: 'Tell me what you want to automate',
    lead: 'A few sentences about the task and the result you need are enough to start.',
    chat: 'Open chat',
    mail: 'Write email',
    name: 'Name',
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
