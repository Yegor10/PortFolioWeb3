import { localeList, type Locale } from '../i18n/locales.ts';
import { renderClients } from './clients.ts';
import { renderContact, renderFooter } from './contact.ts';
import { renderHero } from './hero.ts';
import { escape, icons, rootOf } from './html.ts';
import { renderAbout, renderProcess, renderServices } from './profile.ts';
import { renderProjects, renderRunner } from './projects.ts';

const ORIGIN = 'https://yegor10.github.io/PortFolioWeb3';
const NAV = ['projects', 'services', 'about', 'process', 'contact'] as const;

export function renderHead({ meta, path }: Locale): string {
  const url = ORIGIN + path;
  const alternates = localeList
    .map((locale) => `<link rel="alternate" hreflang="${locale.lang}" href="${ORIGIN}${locale.path}">`)
    .join('\n    ');
  return `<title>${escape(meta.title)}</title>
    <meta name="description" content="${escape(meta.description)}">
    <link rel="canonical" href="${url}">
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${ORIGIN}/">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${meta.locale}">
    <meta property="og:title" content="${escape(meta.title)}">
    <meta property="og:description" content="${escape(meta.description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${ORIGIN}/images/share-robot.jpg">
    <meta name="twitter:card" content="summary_large_image">`;
}

function renderLanguages(current: Locale): string {
  const root = rootOf(current.path);
  const items = localeList
    .map((locale) => {
      const active = locale.lang === current.lang ? ' aria-current="page"' : '';
      return `<a href="${root}${locale.path.slice(1)}" lang="${locale.lang}" hreflang="${locale.lang}"${active}><span>${locale.short}</span>${escape(locale.native)}</a>`;
    })
    .join('');
  return `
    <details class="lang-menu">
      <summary aria-label="${escape(current.languageMenu)}: ${escape(current.native)}">${current.short}</summary>
      <div class="lang-list">${items}</div>
    </details>`;
}

function renderLamp({ lights }: Locale): string {
  return `
    <button class="lamp" type="button" aria-pressed="false" title="${escape(lights.lampHint)}" data-off="${escape(lights.safelight)}" data-on="${escape(lights.lightsOn)}">
      <span class="lamp-bulb" aria-hidden="true"></span>
      <span class="sr-only">${escape(lights.lamp)}: </span><span class="lamp-label sr-only">${escape(lights.safelight)}</span>
    </button>`;
}

export function renderPage(locale: Locale): string {
  const { nav } = locale;
  const links = (withIcons: boolean): string =>
    NAV.map((id) => `<a href="#${id}">${withIcons ? icons[id] : ''}<span>${escape(nav[id])}</span></a>`).join('');
  return `
    <a class="skip" href="#main">${escape(locale.skip)}</a>
    <header class="nav">
      <a class="nav-name" href="#top">Yegor<b>Khokhlov</b></a>
      <nav class="pill" aria-label="${escape(locale.menu)}">${links(true)}</nav>
      <div class="nav-end">
        ${renderLamp(locale)}
        ${renderLanguages(locale)}
        <details class="menu">
          <summary>${escape(locale.profile.menuLabel)}</summary>
          <nav aria-label="${escape(locale.menu)}">${links(false)}</nav>
        </details>
      </div>
    </header>
    <main id="main">
      ${renderHero(locale)}
      ${renderProjects(locale)}
      ${renderClients(locale)}
      ${renderServices(locale)}
      ${renderAbout(locale)}
      ${renderProcess(locale)}
      ${renderContact(locale)}
    </main>
    ${renderFooter(locale)}
    ${renderRunner(locale)}
    <div class="toast" role="status" aria-live="polite"></div>`;
}
