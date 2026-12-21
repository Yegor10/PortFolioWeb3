import { mkdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { createServer } from 'vite';

const output = fileURLToPath(new URL('../public/images/projects/', import.meta.url));
const pages = 'https://yegor10.github.io';
const raw = 'https://raw.githubusercontent.com/Yegor10';

const only = process.argv.slice(2);
const wanted = (id) => !only.length || only.includes(id);
const flamingo = pathToFileURL('C:/Users/choch/Documents/Flamingo/site/index.html').href;

const live = [
  { id: 'clientparser', url: 'https://clientparser.com/' },
  // The three own demos are captured from the local copies: run "npm run demos" first, and start Balie on port 8000.
  { id: 'werkbank', url: 'http://localhost:4178/demos/werkbank/index.html#size=240x110x4&shape=oval&wood=walnut&finish=oil&base=trestle&light=evening', ready: 'canvas[data-picture=still]', wide: true },
  { id: 'rooster', url: 'http://localhost:4178/demos/rooster/index.html', wide: true },
  { id: 'balie', url: 'http://localhost:8000/', press: ['Ask a question', 'Can I cancel for free?'] },
  { id: 'zonnevliet', url: 'https://zonnevliet.vercel.app/' },
  { id: 'brunch-club', url: 'https://de-brunch-club.vercel.app/', dismiss: 'Weigeren' },
  { id: 'flamingo', url: flamingo },
  { id: 'mykyivbot', url: `${pages}/docs_site/` },
  { id: 'glow-crm', url: `${pages}/glow-crm/`, dark: true },
  { id: 'barbershop', url: `${pages}/barbershop/en/` },
  { id: 'tresonie', url: 'https://slagerijtresonie.vercel.app/' },
  { id: 'klinket', url: 'https://klinket-demo.vercel.app/' },
  { id: 'raaijmakers', url: 'https://raaijmakers-demo.vercel.app/' },
  { id: 'kyiv-docs', url: `${pages}/docs_site/city-services.html` },
  { id: 'first-portfolio', url: `${pages}/Portfolio/` },
  { id: 'violette', url: `${pages}/MarketPortfolio/` },
  { id: 'neon-odyssey', url: `${pages}/WebMarket/` },
];

const cardStyle = `
  *{box-sizing:border-box;margin:0}
  body{width:1280px;height:720px;background:#030304;color:#f5f5f7;font-family:Consolas,monospace;padding:64px;display:flex;flex-direction:column;justify-content:center}
  .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
  .cell{border:1px solid rgba(255,31,45,.9);background:#0d0d10;padding:24px 26px;font-size:29px;color:#f5f5f7}
  .flow{display:grid;grid-template-columns:1fr 90px 1fr 90px 1fr;align-items:center;row-gap:56px}
  .node{border:2px solid #ff1f2d;background:#0d0d10;height:190px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;box-shadow:0 0 34px rgba(255,31,45,.25)}
  .node b{font-size:34px}.node span{font-size:25px;color:#f5f5f7}
  .line{height:2px;background:#ff1f2d;box-shadow:0 0 12px #ff1f2d}
  .wide{grid-column:1/-1;border:1px solid rgba(255,31,45,.9);background:#0d0d10;padding:30px;font-size:27px;color:#f5f5f7;text-align:center}
`;

const commands = [
  'antispam', 'caps_filter', 'badwords_add', 'ban', 'kick', 'mute', 'unmute', 'warn', 'unwarn', 'clear',
  'lock', 'unlock', 'slowmode', 'user_info', 'guild_info', 'avatar', 'roles', 'nick', 'invites_check', 'help',
];
const node = (title, detail) => `<div class="node"><b>${title}</b><span>${detail}</span></div>`;
const line = '<div class="line"></div>';

const cards = [
  { id: 'lispeed', body: `<div class="grid">${commands.map((name) => `<div class="cell">/${name}</div>`).join('')}</div>` },
  {
    id: 'crm-new',
    body: `<div class="flow">${node('Telegram bot', 'aiogram 3')}${line}${node('API', 'FastAPI')}${line}${node('Dashboard', 'React')}
      <div class="wide">PostgreSQL 16 &nbsp; SQLAlchemy 2.0 &nbsp; Redis 7 &nbsp; Docker Compose</div></div>`,
  },
  {
    id: 'stream-clipper',
    body: `<div class="flow">${node('Video', 'file or URL')}${line}${node('Whisper', 'word timing')}${line}${node('LLM', 'best moments')}
      <div class="wide">1080x1920 clips with word-by-word subtitles</div></div>`,
  },
  { id: 'default', body: `<div class="flow"><div class="wide">github.com/Yegor10</div></div>` },
];

await mkdir(output, { recursive: true });
const local = await createServer({ server: { port: 4178, strictPort: true }, logLevel: 'silent' });
await local.listen();
const browser = await chromium.launch({ args: ['--use-angle=' + (process.platform === 'win32' ? 'd3d11' : 'default'), '--enable-gpu', '--ignore-gpu-blocklist'] });
const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });

async function save(page, id) {
  await sharp(await page.screenshot()).resize(1280, 720).webp({ quality: 80 }).toFile(`${output}${id}.webp`);
  await page.close();
  console.log(`Captured ${id}`);
}

for (const site of live.filter((item) => wanted(item.id))) {
  const page = await context.newPage();
  // The own demos are captured at laptop width and scaled down, like their clips.
  if (site.wide) await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto(site.url, { waitUntil: 'load' });
  if (site.dark) await page.evaluate(() => document.body.setAttribute('data-md-color-scheme', 'slate'));
  if (site.dismiss) await page.getByRole('button', { name: site.dismiss }).click({ timeout: 8000 }).catch(() => {});
  for (const name of site.press ?? []) await page.getByRole('button', { name }).click();
  await page.waitForTimeout(3500);
  if (site.ready) await page.waitForSelector(site.ready, { timeout: 25_000 });
  await save(page, site.id);
}

for (const card of cards.filter((item) => wanted(item.id))) {
  const page = await context.newPage();
  await page.setContent(`<style>${cardStyle}</style>${card.body}`);
  await save(page, card.id);
}

if (wanted('studenthelper')) {
  const extension = await context.newPage();
  await extension.addInitScript(() => {
    const titles = ['Фізика і астрономія', 'Українська література', 'Біологія і екологія'];
    const lessons = titles.map((title) => ({ title, duration_minutes: 80, break_minutes: 5, meeting_url: '' }));
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const weekdays = Object.fromEntries(days.map((day) => [day, { start_time: '08:00', lessons }]));
    const schedule = { version: 1, weekdays };
    window.chrome = {
      runtime: {
        sendMessage: ({ type }, reply) => reply({ ok: true, data: type === 'GET_SCHEDULE' ? { schedule } : { connected: false } }),
      },
      storage: { local: { get: (keys, reply) => reply({}) }, onChanged: { addListener() {} } },
    };
  });
  await extension.route('http://studenthelper.local/**', async (route) => {
    const name = new URL(route.request().url()).pathname.slice(1);
    const response = await fetch(`${raw}/StudentHelper/main/extension/chrome/${name}`);
    const types = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
    const type = types[name.split('.').pop()] ?? 'application/octet-stream';
    await route.fulfill({
      status: response.status,
      contentType: `${type}; charset=utf-8`,
      body: Buffer.from(await response.arrayBuffer()),
    });
  });
  await extension.goto('http://studenthelper.local/dashboard.html');
  await extension.waitForTimeout(1500);
  await save(extension, 'studenthelper');
}

const notebook = fileURLToPath(new URL('../.assets-src/captures/penify.jpg', import.meta.url));
if (wanted('penify') && existsSync(notebook)) {
  await sharp(notebook).resize(1280, 720, { fit: 'cover', position: 'top' }).webp({ quality: 82 }).toFile(`${output}penify.webp`);
}

await browser.close();
await local.close();
