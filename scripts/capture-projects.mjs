import { mkdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { createServer } from 'vite';

const output = fileURLToPath(new URL('../public/images/projects/', import.meta.url));
const pages = 'https://yegor10.github.io';

const only = process.argv.slice(2);
const wanted = (id) => !only.length || only.includes(id);
const flamingo = pathToFileURL('C:/Users/choch/Documents/Flamingo/site/index.html').href;

const live = [
  { id: 'clientparser', url: 'https://clientparser.com/' },
  // The own demo is captured from the local copy: run "npm run demos" first.
  { id: 'werkbank', url: 'http://localhost:4178/demos/werkbank/index.html#size=240x110x4&shape=oval&wood=walnut&finish=oil&base=trestle&light=evening', ready: 'canvas[data-picture=still]', wide: true },
  { id: 'paw-and-meadow', url: 'https://paw-and-meadow.vercel.app/', wide: true },
  { id: 'aurora-post', url: 'https://aurora-post.vercel.app/' },
  { id: 'zonnevliet', url: 'https://zonnevliet.vercel.app/' },
  { id: 'brunch-club', url: 'https://de-brunch-club.vercel.app/', dismiss: 'Weigeren' },
  { id: 'flamingo', url: flamingo },
  { id: 'barbershop', url: `${pages}/barbershop/en/`, ready: 'canvas[data-ready=true]', wide: true },
  { id: 'tresonie', url: 'https://slagerijtresonie.vercel.app/' },
  { id: 'klinket', url: 'https://klinket-demo.vercel.app/' },
  { id: 'raaijmakers', url: 'https://raaijmakers-demo.vercel.app/' },
  { id: 'kyiv-docs', url: `${pages}/docs_site/city-services.html` },
  { id: 'first-portfolio', url: `${pages}/Portfolio/` },
  { id: 'violette', url: 'https://violette-perfumery.vercel.app/', wide: true },
  { id: 'shio-en-klei', url: 'https://shio-en-klei.vercel.app/', ready: 'html.gl-room', wide: true },
  { id: 'neon-odyssey', url: 'https://neon-odyssey-tau.vercel.app/' },
];

const cardStyle = `
  *{box-sizing:border-box;margin:0}
  body{width:1280px;height:720px;background:#030304;color:#f5f5f7;font-family:Consolas,monospace;padding:64px;display:flex;flex-direction:column;justify-content:center}
  .wide{grid-column:1/-1;border:1px solid rgba(255,31,45,.9);background:#0d0d10;padding:30px;font-size:27px;color:#f5f5f7;text-align:center}
`;

const cards = [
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

await browser.close();
await local.close();
