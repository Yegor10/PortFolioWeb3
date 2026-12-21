// Records short silent loops of the own demos for the flagship stages. Needs ffmpeg.
// Usage: npm run demos && npm run clips [-- werkbank rooster]
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { preview } from 'vite';

const size = { width: 1280, height: 720 };
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** What happens on screen. `before` is not recorded. */
const scenes = {
  werkbank: {
    before: (page) => page.waitForSelector('canvas[data-picture=still]', { timeout: 25_000 }),
    async play(page) {
      const drag = async (side, x, y) => {
        const box = await page.locator(`[data-side=${side}]`).boundingBox();
        const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
        await page.mouse.move(from.x, from.y);
        await page.mouse.down();
        for (let i = 1; i <= 40; i += 1) {
          const ease = (1 - Math.cos((i / 40) * Math.PI)) / 2;
          await page.mouse.move(from.x + x * ease, from.y + y * ease);
          await wait(25);
        }
        await page.mouse.up();
        await wait(700);
      };
      await wait(400);
      // Too long for its thickness: the page warns, and one button fixes it.
      await drag('length', 210, 40);
      await page.getByRole('button', { name: 'Use a 5 cm top' }).click();
      await wait(1100);
      await page.locator('input[name=wood][value=walnut]').check({ force: true });
      await wait(1500);
      await page.getByRole('button', { name: 'Evening' }).click();
      await wait(2200);
    },
  },
  rooster: {
    before: () => wait(4000),
    async play(page) {
      await wait(400);
      await page.getByRole('button', { name: 'Plan from scratch' }).click();
      await wait(8000);
    },
  },
};

const wanted = process.argv.slice(2);
const server = await preview({ build: { outDir: 'public' }, preview: { port: 4177, strictPort: true }, logLevel: 'silent' });
const browser = await chromium.launch({ args: ['--use-angle=' + (process.platform === 'win32' ? 'd3d11' : 'default'), '--enable-gpu', '--ignore-gpu-blocklist'] });

for (const [id, scene] of Object.entries(scenes)) {
  if (wanted.length && !wanted.includes(id)) continue;
  const folder = await mkdtemp(join(tmpdir(), `clip-${id}-`));
  // A larger page, scaled down in the clip, keeps the interface in its desktop layout.
  const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
  await page.goto(`http://localhost:4177/demos/${id}/`);
  await scene.before(page);
  const frames = [];
  const writes = [];
  const session = await page.context().newCDPSession(page);
  session.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const file = `${String(frames.length).padStart(5, '0')}.jpg`;
    frames.push({ file, time: metadata.timestamp });
    writes.push(writeFile(join(folder, file), Buffer.from(data, 'base64')));
    void session.send('Page.screencastFrameAck', { sessionId });
  });
  await session.send('Page.startScreencast', { format: 'jpeg', quality: 92 });
  await scene.play(page);
  const end = Date.now() / 1000;
  await session.send('Page.stopScreencast');
  await Promise.all(writes);
  const list = frames.map(({ file, time }, i) => `file '${file}'\nduration ${Math.max((frames[i + 1]?.time ?? end) - time, 0.001).toFixed(4)}`).join('\n');
  await writeFile(join(folder, 'list.txt'), `${list}\nfile '${frames.at(-1).file}'\n`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', join(folder, 'list.txt'), '-vf', `fps=30,scale=${size.width}:${size.height}:flags=lanczos,format=yuv420p`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-movflags', '+faststart', '-an', `public/images/projects/${id}.mp4`]);
  await rm(folder, { recursive: true, force: true });
  await page.close();
  console.log(`Recorded ${id}: ${frames.length} frames`);
}
await browser.close();
await server.close();
process.exit(0);
