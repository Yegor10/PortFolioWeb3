import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { clients, contacts, github, projects, stack } from '../src/data/content.ts';
import { en } from '../src/i18n/en.ts';
import { nl } from '../src/i18n/nl.ts';
import { escape, tagList } from '../src/sections/html.ts';

const root = new URL('../', import.meta.url);
const site = 'https://yegor10.github.io/PortFolioWeb3/';
const font = (name) => new URL(`node_modules/@fontsource-variable/${name}/index.css`, root).href;
// The pages hold three demo sites and the other projects, so the CV shows a selection.
const cvClients = ['tresonie', 'klinket', 'raaijmakers'].map((id) => clients.find((client) => client.id === id));
// The second page holds six large cards; further featured projects join the list on the third.
const cvFeatured = projects.filter((project) => project.featured).slice(0, 6);
const cvOthers = projects.filter((project) => !cvFeatured.includes(project));
const image = (path) => path.split('/').pop().replace('.webp', '.jpg');
const link = (href, label) => `<a href="${escape(href)}">${escape(label)}</a>`;
const bare = (href) => href.replace(/^https:\/\//, '').replace(/\/$/, '');
const contact = (id) => contacts.find((item) => item.id === id);

const words = {
  en: { role: 'Full-stack web and Python developer', place: 'Zeeland, the Netherlands', profile: 'Profile', results: 'Results', demos: 'Demo sites for local businesses', services: 'Services', skills: 'Skills', featured: 'Featured projects', more: 'Websites and other projects', site: 'Portfolio', live: 'Live', code: 'Code', page: 'Page', tools: 'Design and tools', toolList: ['Responsive design', 'Accessibility', 'UI/UX', 'Git & GitHub', 'Chrome extensions'] },
  nl: { role: 'Full-stack web- en Python-developer', place: 'Zeeland, Nederland', profile: 'Profiel', results: 'Resultaten', demos: 'Demosites voor lokale bedrijven', services: 'Diensten', skills: 'Vaardigheden', featured: 'Uitgelichte projecten', more: 'Websites en andere projecten', site: 'Portfolio', live: 'Bekijk live', code: 'Broncode', page: 'Pagina', tools: 'Design en tools', toolList: ['Responsive design', 'Toegankelijkheid', 'UI/UX', 'Git & GitHub', 'Chrome-extensies'] },
};

const style = `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; }
  body { color: #17171a; font: 400 9.2pt/1.4 'Onest Variable', sans-serif; }
  a { color: #c4111e; text-decoration: none; }
  ul { list-style: none; }
  h1, h2, h3 { font-family: 'Onest Variable', sans-serif; line-height: 1.1; }
  .sheet { display: flex; flex-direction: column; width: 210mm; height: 297mm; overflow: hidden; break-after: page; }
  .sheet:last-child { break-after: auto; }
  header { padding: 9mm 15mm 6.5mm; background: #030304; color: #f5f5f7; border-bottom: 1.2mm solid #ff1f2d; }
  header h1 { font-size: 27pt; font-weight: 800; letter-spacing: -0.03em; }
  header p { margin-top: 2mm; color: #ff5a4f; font-size: 12pt; font-weight: 500; }
  header ul { display: flex; flex-wrap: wrap; gap: 1mm 7mm; margin-top: 4.5mm; font-size: 9.2pt; }
  header a { color: #f5f5f7; }
  .slim { display: flex; justify-content: space-between; align-items: baseline; padding: 6.5mm 15mm 5mm; }
  .slim h2 { margin: 0; color: #f5f5f7; font-size: 17pt; }
  .slim span { color: #ff5a4f; }
  header, footer { flex: none; }
  main { flex: 1; min-height: 0; padding: 6.5mm 15mm 0; }
  .columns { display: grid; grid-template-columns: 1fr 57mm; gap: 11mm; }
  h2 { margin-bottom: 2.4mm; color: #c4111e; font-size: 12.5pt; font-weight: 700; }
  section + section { margin-top: 4.6mm; }
  section p + p { margin-top: 1.8mm; }
  .facts { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5mm; }
  .facts li { padding: 1.8mm 3.2mm; border: 0.3mm solid #f3b3b7; border-radius: 1mm; background: #fdf3f3; }
  .facts b { display: block; font: 600 13pt/1.2 'JetBrains Mono Variable', monospace; color: #c4111e; }
  .rows li + li { margin-top: 2mm; }
  .rows b { font-weight: 600; }
  .pairs li { display: flex; justify-content: space-between; gap: 3mm; padding: 1.3mm 0; }
  .pairs li + li { border-top: 0.2mm solid #e2dfdc; }
  .pairs b { font-weight: 600; }
  .wide span { color: #55555c; text-align: right; }
  .tags { display: flex; flex-wrap: wrap; gap: 1mm; }
  .tags li { padding: 0.4mm 1.7mm; border: 0.2mm solid #dfb4b7; border-radius: 0.7mm; font: 400 7.4pt/1.5 'JetBrains Mono Variable', monospace; }
  .skill + .skill { margin-top: 2.4mm; }
  .skill b { display: block; margin-bottom: 0.8mm; font-weight: 600; font-size: 9pt; }
  .open { padding: 3.4mm; border-radius: 1mm; background: #ff1f2d; color: #030304; font-weight: 600; }
  .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
  .card { display: grid; grid-template-columns: 34mm 1fr; gap: 3.6mm; align-items: start; padding: 3mm; border: 0.3mm solid #e6d3d4; border-radius: 1mm; }
  .card img { width: 100%; aspect-ratio: 34 / 30; object-fit: cover; object-position: left top; border-radius: 0.6mm; background: #030304; }
  .tall { display: block; padding: 0; overflow: hidden; }
  .tall img { aspect-ratio: 16 / 6.2; display: block; border-radius: 0; }
  .tall > div { padding: 3mm 3.6mm 3.4mm; }
  .three img { aspect-ratio: 16 / 6.2; }
  .three h3 { white-space: nowrap; }
  .three { grid-template-columns: repeat(3, 1fr); }
  .card h3 { font-size: 11pt; font-weight: 700; }
  .card p { margin: 1.2mm 0 1.8mm; font-size: 8.3pt; line-height: 1.35; }
  .compact { gap: 3mm; }
  .compact .card { padding: 2.4mm; }
  .compact .card p { font-size: 8pt; line-height: 1.3; }
  .links { display: flex; gap: 4mm; margin-top: 1.8mm; font-size: 8.6pt; font-weight: 600; }
  .slim + main section + section { margin-top: 5mm; }
  footer { display: flex; justify-content: space-between; padding: 4mm 15mm 7mm; color: #55555c; font-size: 8pt; }
`;

function renderCard(project, locale, word, tall) {
  const text = locale.projects.items[project.id];
  const client = locale.profile.clients.items[project.id];
  const title = text?.title ?? project.title;
  const description = client?.text ?? text?.description ?? project.description;
  const liveUrl = text?.liveUrl ?? project.liveUrl;
  const links = [liveUrl && link(liveUrl, word.live), project.repoUrl && link(project.repoUrl, word.code)].filter(Boolean);
  return `
    <article class="card ${tall ? 'tall' : ''}">
      <img src="${image(project.image)}" alt="">
      <div>
        <h3>${escape(title)}</h3>
        <p>${escape(description)}</p>
        ${tagList(project.tags.slice(0, tall ? 5 : 3))}
        ${links.length ? `<div class="links">${links.join('')}</div>` : ''}
      </div>
    </article>`;
}

const pairs = (items, kind = '') =>
  `<ul class="pairs ${kind}">${items.map((item) => `<li><b>${escape(item.name)}</b><span>${escape(item.detail)}</span></li>`).join('')}</ul>`;

function renderCv(locale) {
  const word = words[locale.lang];
  const { profile } = locale;
  const { about } = profile;
  const url = locale.lang === 'nl' ? `${site}nl/` : site;
  const footer = (page) => `<footer><span>Yegor Khokhlov</span>${link(url, bare(url))}<span>${word.page} ${page} / 3</span></footer>`;
  const slim = (title) => `<header class="slim"><h2>${escape(title)}</h2><span>Yegor Khokhlov</span></header>`;
  const demos = cvClients
    .map((client) => `<li><b>${escape(client.title)}</b>: ${escape(profile.clients.items[client.id].kind.toLowerCase())}. ${link(client.liveUrl, bare(client.liveUrl))}</li>`)
    .join('');
  const services = profile.services.items.map((item) => `<li><b>${escape(item.name)}.</b> ${escape(item.text)}</li>`).join('');
  const skills = stack
    .map((group) => `<div class="skill"><b>${escape(locale.stack.groups[group.id])}</b>${tagList(group.tools)}</div>`)
    .join('');
  const facts = profile.facts.map((fact) => `<li><b>${escape(fact.value)}</b>${escape(fact.label)}</li>`).join('');

  return `<!doctype html><html lang="${locale.lang}"><head><meta charset="utf-8"><title>Yegor Khokhlov CV</title>
    ${['onest', 'jetbrains-mono'].map((name) => `<link rel="stylesheet" href="${font(name)}">`).join('')}
    <style>${style}</style></head><body>
    <div class="sheet">
      <header>
        <h1>Yegor Khokhlov</h1>
        <p>${escape(word.role)}</p>
        <ul>
          <li>${escape(word.place)}</li>
          <li>${link(contact('email').href, contact('email').value)}</li>
          <li>${link(contact('whatsapp').href, 'WhatsApp +380 93 503 8216')}</li>
          <li>${link(contact('telegram').href, `Telegram ${contact('telegram').value}`)}</li>
          <li>${link(github, bare(github))}</li>
          <li>${link(url, bare(url))}</li>
        </ul>
      </header>
      <main class="columns">
        <div>
          <section><h2>${word.profile}</h2>${about.paragraphs.map((text) => `<p>${escape(text)}</p>`).join('')}</section>
          <section><h2>${word.results}</h2><ul class="facts">${facts}</ul></section>
          <section><h2>${word.services}</h2><ul class="rows">${services}</ul></section>
          <section><h2>${word.demos}</h2><ul class="rows">${demos}</ul></section>
          <section><h2>${escape(about.educationTitle)}</h2>${pairs(about.education, 'wide')}</section>
        </div>
        <div>
          <section><h2>${word.skills}</h2>${skills}<div class="skill"><b>${word.tools}</b>${tagList(word.toolList)}</div></section>
          <section><h2>${escape(about.languagesTitle)}</h2>${pairs(about.languages)}</section>
          <section class="open">${escape(about.availability)}</section>
        </div>
      </main>
      ${footer(1)}
    </div>
    <div class="sheet">
      ${slim(word.featured)}
      <main><div class="cards">${cvFeatured.map((project) => renderCard(project, locale, word, true)).join('')}</div></main>
      ${footer(2)}
    </div>
    <div class="sheet">
      ${slim(word.more)}
      <main>
        <section><h2>${word.demos}</h2><div class="cards three">${cvClients.map((client) => renderCard(client, locale, word, true)).join('')}</div></section>
        <section><h2>${escape(locale.projects.title)}</h2><div class="cards compact">${cvOthers.map((project) => renderCard(project, locale, word, false)).join('')}</div></section>
      </main>
      ${footer(3)}
    </div>
    </body></html>`;
}

const temp = new URL('.cv-build/', root);
await mkdir(temp, { recursive: true });
await mkdir(new URL('public/cv/', root), { recursive: true });
const browser = await chromium.launch();
try {
  for (const project of [...projects, ...cvClients]) {
    await sharp(fileURLToPath(new URL(`public${project.image}`, root)))
      .resize({ width: 720 })
      .jpeg({ quality: 78 })
      .toFile(fileURLToPath(new URL(image(project.image), temp)));
  }
  for (const locale of [en, nl]) {
    const source = fileURLToPath(new URL(`${locale.lang}.html`, temp));
    await writeFile(source, renderCv(locale));
    const page = await browser.newPage();
    await page.goto(pathToFileURL(source).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: 'print' });
    const overflow = await page.$$eval('.sheet main', (mains) =>
      mains.map((main) => Math.round(Math.max(...[...main.querySelectorAll('*')].map((node) => node.getBoundingClientRect().bottom)) - main.getBoundingClientRect().bottom)),
    );
    if (overflow.some((value) => value > 0)) throw new Error(`${locale.lang}: content overflows its page by ${overflow.join(', ')} px`);
    const file = `public/cv/CV_Yegor_Khokhlov_${locale.lang.toUpperCase()}.pdf`;
    await page.pdf({ path: fileURLToPath(new URL(file, root)), preferCSSPageSize: true, printBackground: true, tagged: true });
    console.log(`Built ${file}`, overflow);
    await page.close();
  }
} finally {
  await browser.close();
  await rm(temp, { recursive: true, force: true });
}
