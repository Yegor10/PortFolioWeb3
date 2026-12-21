// Browser checks for all four languages. Usage: npm run build && npm run verify
import { preview } from 'vite';
import { chromium } from 'playwright';

const server = await preview({ preview: { port: 4179, strictPort: true }, logLevel: 'silent' });
const base = 'http://localhost:4179';
const paths = ['/', '/uk/', '/ru/', '/nl/'];
const sizes = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];
const failures = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);
// The 3D scene needs the graphics card; without one Chromium falls back to slow software drawing.
const browser = await chromium.launch({ args: ['--use-angle=' + (process.platform === 'win32' ? 'd3d11' : 'default'), '--enable-gpu', '--ignore-gpu-blocklist'] });

// Two pages at a time: more of them starve each other of frames.
const queue = sizes.flatMap((size) => paths.map((path) => ({ size, path })));
const worker = async () => {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const { size, path } = job;
    const where = `${path} @${size.width}`;
    const context = await browser.newContext({ viewport: size });
    const page = await context.newPage();
    page.on('console', (message) => message.type() === 'error' && fail(where, `console: ${message.text()}`));
    page.on('pageerror', (error) => fail(where, `error: ${error.message}`));
    page.on('requestfailed', (request) => fail(where, `request failed: ${request.url()}`));
    await page.goto(base + path, { waitUntil: 'networkidle' });
    // Everything that can be opened is opened: long translations must fit there too.
    await page.evaluate(() => document.querySelectorAll('main details').forEach((item) => { item.removeAttribute('name'); item.open = true; }));
    const result = await page.evaluate(async () => {
      const height = document.documentElement.scrollHeight;
      for (let y = 0; y < height; y += 600) {
        scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 120));
        // Observers report once per frame, so a slow machine has to draw this position before the next step.
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }
      scrollTo(0, height);
      await new Promise((resolve) => setTimeout(resolve, 800));
      const form = document.querySelector('[data-order]');
      const emptyMessage = form.querySelector('.order-preview').textContent;
      form.querySelector('input[name=what]').click();
      form.querySelector('input[name=budget]').click();
      const details = form.querySelector('textarea');
      details.value = 'a & b #1\n+ 😀';
      details.dispatchEvent(new Event('input', { bubbles: true }));
      const message = form.querySelector('.order-preview').textContent;
      const href = (name) => form.querySelector(`[data-send=${name}]`).href;
      const lamp = document.querySelector('.lamp');
      lamp.click();
      const lampOn = document.documentElement.dataset.lamp;
      lamp.click();
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        broken: [...document.images].filter((image) => !image.naturalWidth).map((image) => image.src),
        undeveloped: document.querySelectorAll('[data-print]:not(.is-developed)').length,
        emptyMessage,
        whatsapp: href('whatsapp').startsWith('https://wa.me/380935038216?text=') && decodeURIComponent(href('whatsapp').split('text=')[1]) === message,
        telegram: href('telegram').startsWith('https://t.me/hi_juliet?text=') && decodeURIComponent(href('telegram').split('text=')[1]) === message,
        email: href('email').startsWith('mailto:yehor.student@gmail.com?subject=') && decodeURIComponent(href('email').split('body=')[1]).replaceAll('\r\n', '\n') === message,
        lampOn,
        leaked: document.body.innerText.match(/undefined|\[object|export function|=>|\$\{/g),
        languages: [...document.querySelectorAll('.lang-list a')].length,
        current: document.querySelectorAll('.lang-list a[aria-current]').length,
      };
    });
    if (result.overflow > 0) fail(where, `horizontal overflow ${result.overflow}px`);
    if (result.broken.length) fail(where, `broken images ${result.broken.join(', ')}`);
    if (result.undeveloped) fail(where, `${result.undeveloped} prints never developed`);
    if (result.emptyMessage.trim().split(' ').length < 4) fail(where, `empty message too short: ${result.emptyMessage}`);
    for (const key of ['whatsapp', 'telegram', 'email']) if (!result[key]) fail(where, `${key} link does not carry the message`);
    if (result.leaked) fail(where, `code in the text: ${result.leaked.join(', ')}`);
    if (result.lampOn !== 'on') fail(where, 'lamp switch did not turn on');
    if (result.languages !== 4 || result.current !== 1) fail(where, 'language menu is wrong');
    await context.close();
    console.log(`checked ${where}`);
  }
};
await Promise.all([worker(), worker()]);

const demos = await browser.newContext({ viewport: sizes[1] });
for (const id of ['werkbank', 'rooster']) {
  const demo = await demos.newPage();
  demo.on('console', (message) => message.type() === 'error' && fail(id, `console: ${message.text()}`));
  demo.on('pageerror', (error) => fail(id, `error: ${error.message}`));
  demo.on('requestfailed', (request) => fail(id, `request failed: ${request.url()}`));
  await demo.goto(`${base}/demos/${id}/`, { waitUntil: 'networkidle' });
  if (!(await demo.locator('h1').count())) fail(id, 'the demo did not render');
}

const host = await (await browser.newContext({ viewport: sizes[0] })).newPage();
await host.goto(`${base}/nl/`, { waitUntil: 'networkidle' });
for (const id of ['werkbank', 'rooster']) {
  await host.locator(`#${id} [data-run]`).click();
  const inside = host.frameLocator('.runner iframe');
  await inside.locator('h1').waitFor({ timeout: 10_000 }).catch(() => fail(id, 'the demo did not open inside the page'));
  if ((await inside.locator('html').getAttribute('lang')) !== 'nl') fail(id, 'the demo did not follow the page language');
  await host.locator('[data-close]').click();
  if (await host.locator('.runner').evaluate((dialog) => dialog.open)) fail(id, 'the demo did not close');
}
console.log('checked demos');

const plain = await browser.newContext({ javaScriptEnabled: false, viewport: sizes[0] });
const page = await plain.newPage();
await page.goto(base + '/');
const brightness = await page.locator('[data-print] img').first().evaluate((image) => getComputedStyle(image).filter);
if (brightness.includes('brightness(0)')) fail('no JavaScript', 'prints are black');
const chat = await page.locator('[data-send=whatsapp]').getAttribute('href');
if (chat !== 'https://wa.me/380935038216') fail('no JavaScript', `whatsapp link is ${chat}`);
console.log('checked no JavaScript');

const calm = await browser.newContext({ reducedMotion: 'reduce', viewport: sizes[0] });
const still = await calm.newPage();
await still.goto(base + '/', { waitUntil: 'networkidle' });
if (await still.locator('.shot video.is-playing').count()) fail('reduced motion', 'a clip plays');
const hidden = await still.evaluate(() => [...document.querySelectorAll('main *')].filter((node) => getComputedStyle(node).opacity === '0' && !node.closest('.model') && !node.matches('.shot video') && !node.matches('.chip input')).length);
if (hidden) fail('reduced motion', `${hidden} hidden elements`);
console.log('checked reduced motion');

await browser.close();
await new Promise((resolve) => server.httpServer.close(resolve));
if (failures.length) {
  console.error(`\n${failures.length} failure(s):\n${failures.join('\n')}`);
  process.exit(1);
}
console.log('\nAll browser checks passed.');
