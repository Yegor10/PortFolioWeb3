import clientsJson from './clients.json' with { type: 'json' };
import metricsJson from './metrics.json' with { type: 'json' };
import projectsJson from './projects.json' with { type: 'json' };

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  image: string;
  featured: boolean;
}

export interface StackGroup {
  id: string;
  tools: string[];
  usedIn: string;
}

export interface Contact {
  id: string;
  value: string;
  href: string | null;
}

export const projects: Project[] = projectsJson;
export const clients: Project[] = clientsJson;
export const metrics = metricsJson;

const DEMOS = 'https://yegor10.github.io/PortFolioWeb3/';

/** Own demos are published with this site, so they can run inside it. Returns the path from the site root. */
export const demoPath = ({ liveUrl }: Project): string | null => (liveUrl?.startsWith(`${DEMOS}demos/`) ? liveUrl.slice(DEMOS.length) : null);

export const stack: StackGroup[] = [
  { id: 'bots', tools: ['Python', 'aiogram 3.x', 'disnake', 'asyncio'], usedIn: 'MyKyivBot, GlowCRM, Penify, BotLead, Lispeed' },
  { id: 'backend', tools: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'Alembic', 'Playwright', 'REST APIs'], usedIn: 'ClientParser, BotLead, Balie' },
  { id: 'web', tools: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML/CSS', 'Tailwind CSS', 'shadcn/ui', 'Three.js', 'Canvas'], usedIn: 'ClientParser, Werkbank, Rooster, Strop & Steel' },
  { id: 'data', tools: ['PostgreSQL', 'SQLite', 'Redis'], usedIn: 'ClientParser, BotLead, GlowCRM' },
  { id: 'servers', tools: ['Linux/VPS', 'Docker', 'Nginx', 'systemd', 'GitHub Actions', 'Vercel'], usedIn: 'ClientParser, MyKyivBot, StudentHelper' },
  { id: 'ai', tools: ['Claude API', 'LLM APIs', 'Gemini API', 'faster-whisper', 'OpenCV', 'Google APIs'], usedIn: 'Balie, StudentHelper, Stream Clipper, Penify' },
];

export const contacts: Contact[] = [
  { id: 'telegram', value: '@hi_juliet', href: 'https://t.me/hi_juliet' },
  { id: 'email', value: 'yehor.student@gmail.com', href: 'mailto:yehor.student@gmail.com' },
  { id: 'whatsapp', value: '+380935038216', href: 'https://wa.me/380935038216' },
  { id: 'name', value: 'Yegor Khokhlov', href: null },
];

export const github = 'https://github.com/Yegor10';
