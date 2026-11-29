import type { Locale } from '../i18n/en.ts';
import { renderContact } from './contact.ts';
import { renderHero } from './hero.ts';
import { escape } from './html.ts';
import { renderAbout, renderClients, renderProcess, renderServices } from './profile.ts';
import { renderProjects } from './projects.ts';
import { renderStack } from './stack.ts';

const ORIGIN = 'https://yegor10.github.io/PortFolioWeb3';

export function renderHead({ meta, path, lang, otherLang, otherPath }: Locale): string {
  const url = ORIGIN + path;
  return `<title>${escape(meta.title)}</title>
    <meta name="description" content="${escape(meta.description)}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="${lang}" href="${url}">
    <link rel="alternate" hreflang="${otherLang}" href="${ORIGIN}${otherPath}">
    <link rel="alternate" hreflang="x-default" href="${ORIGIN}/">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${meta.locale}">
    <meta property="og:title" content="${escape(meta.title)}">
    <meta property="og:description" content="${escape(meta.description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${ORIGIN}/images/share-robot.jpg">
    <meta name="twitter:card" content="summary_large_image">`;
}

export function renderPage(locale: Locale): string {
  const { nav, otherLang, switchHint, switchLabel } = locale;
  const links = (['about', 'services', 'projects', 'stack', 'contact'] as const)
    .map((id) => `<a href="#${id}">${escape(nav[id])}</a>`)
    .join('');
  const otherHref = otherLang === 'en' ? '../' : './nl/';
  return `
    <a class="skip" href="#main">${escape(locale.skip)}</a>
    <header class="nav">
      <a class="nav-name" href="#top"><span class="nav-full">Yegor Khokhlov</span><span class="nav-short" aria-hidden="true">YK</span></a>
      <div class="nav-end">
        <nav class="nav-links" aria-label="${escape(locale.menu)}">${links}</nav>
        <details class="menu">
          <summary>${escape(locale.profile.menuLabel)}</summary>
          <nav aria-label="${escape(locale.menu)}">${links}</nav>
        </details>
        <a class="lang" href="${otherHref}" lang="${otherLang}" hreflang="${otherLang}" aria-label="${switchLabel}: ${escape(switchHint)}">${switchLabel}</a>
      </div>
    </header>
    <main id="main">
      ${renderHero(locale)}
      ${renderAbout(locale)}
      ${renderServices(locale)}
      ${renderClients(locale)}
      ${renderProjects(locale)}
      ${renderStack(locale)}
      ${renderProcess(locale)}
      ${renderContact(locale)}
    </main>
    <div class="toast" role="status" aria-live="polite"></div>`;
}
