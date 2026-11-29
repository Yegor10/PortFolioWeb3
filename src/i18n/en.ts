import { metrics } from '../data/content.ts';

export const en = {
  lang: 'en',
  path: '/',
  switchLabel: 'NL',
  switchHint: 'Bekijk deze pagina in het Nederlands',
  otherLang: 'nl',
  otherPath: '/nl/',
  meta: {
    title: 'Yegor Khokhlov | Python and web developer',
    description: 'Full-stack Python and web developer building Telegram and Discord bots, FastAPI backends, AI integrations and modern websites.',
    locale: 'en_GB',
  },
  skip: 'Skip to content',
  menu: 'Main',
  nav: { stack: 'Stack', projects: 'Projects', contact: 'Contact' },
  hero: {
    role: 'Full-stack Python and web developer',
    lead: 'I build Telegram and Discord bots, FastAPI backends, AI integrations and the websites that go with them.',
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
  description?: string;
  highlights?: string[];
  live?: string;
  code?: string;
  liveUrl?: string;
}

export type Locale = typeof en;
