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

export const stack: StackGroup[] = [
  { id: 'bots', tools: ['Python', 'aiogram 3.x', 'Telethon', 'disnake', 'asyncio'], usedIn: 'MyKyivBot, GlowCRM, Penify, BotLead, Lispeed' },
  { id: 'backend', tools: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'Alembic', 'Playwright', 'REST APIs'], usedIn: 'ClientParser, BotLead, GlowCRM' },
  { id: 'web', tools: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML/CSS', 'Tailwind CSS', 'shadcn/ui', 'Three.js', 'Canvas'], usedIn: 'ClientParser, Tresonie, Zonnevliet, Strop & Steel' },
  { id: 'data', tools: ['PostgreSQL', 'SQLite', 'Redis'], usedIn: 'ClientParser, BotLead, GlowCRM' },
  { id: 'servers', tools: ['Linux/VPS', 'Docker', 'Nginx', 'systemd', 'GitHub Actions', 'Vercel'], usedIn: 'ClientParser, MyKyivBot, StudentHelper' },
  { id: 'ai', tools: ['LLM APIs', 'Gemini API', 'faster-whisper', 'OpenCV', 'Google APIs'], usedIn: 'StudentHelper, Stream Clipper, Penify' },
];

export const contacts: Contact[] = [
  { id: 'telegram', value: '@hi_juliet', href: 'https://t.me/hi_juliet' },
  { id: 'email', value: 'yehor.student@gmail.com', href: 'mailto:yehor.student@gmail.com' },
  { id: 'whatsapp', value: '+380935038216', href: 'https://wa.me/380935038216' },
  { id: 'name', value: 'Yegor Khokhlov', href: null },
];

export const github = 'https://github.com/Yegor10';
