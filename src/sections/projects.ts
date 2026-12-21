import { demoPath, github, projects, type Project } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { renderCase } from './case.ts';
import { checkList, escape, externalLink, icons, rootOf, sectionHead, tagList } from './html.ts';

/** Previews that are drawn cards, not screenshots: they are shown whole. */
const DIAGRAMS = new Set(['lispeed', 'crm-new', 'stream-clipper']);

interface ProjectView {
  title: string;
  description: string;
  highlights: string[];
  liveUrl: string | null;
  live: string;
  code: string;
}

/** Project data with the translation of the current page laid over it. */
export function viewOf(project: Project, { projects: text }: Locale): ProjectView {
  const own = text.items[project.id] ?? {};
  return {
    title: own.title ?? project.title,
    description: own.description ?? project.description,
    highlights: own.highlights ?? [],
    liveUrl: own.liveUrl ?? project.liveUrl,
    live: own.live ?? text.live,
    code: own.code ?? text.code,
  };
}

/** The address in the window bar of a card. */
function hostOf(project: Project, url: string | null): string {
  if (!url) return project.title.toLowerCase();
  const { host, pathname } = new URL(url);
  const path = /^(github\.com|t\.me)$|github\.io$/.test(host) ? pathname.replace(/\/$/, '') : '';
  return (host + path).replace(/^www\./, '');
}

export function renderShot(project: Project, locale: Locale, clip = ''): string {
  const fit = DIAGRAMS.has(project.id) ? ' shot-fit' : '';
  const host = hostOf(project, viewOf(project, locale).liveUrl ?? project.repoUrl);
  return `<div class="window"><div class="chrome" aria-hidden="true"><i></i><i></i><i></i><b>${escape(host)}</b></div><div class="shot${fit}" data-shot><img src="${escape(project.image)}" width="1280" height="720" loading="lazy" decoding="async" alt="${escape(project.title)} ${escape(locale.projects.preview)}">${clip}</div></div>`;
}

function renderLinks(project: Project, locale: Locale): string {
  const { projects: text } = locale;
  const view = viewOf(project, locale);
  const demo = demoPath(project);
  const local = demo ? rootOf(locale.path) + demo + (locale.lang === 'nl' ? '?lang=nl' : '') : '';
  // Without JavaScript this is an ordinary link to the published demo.
  const run = demo
    ? `<a class="button button-primary" href="${escape(view.liveUrl ?? local)}" data-run="${escape(local)}" data-title="${escape(view.title)}">${icons.play}${escape(text.run)}</a>`
    : '';
  const live = view.liveUrl && !demo ? externalLink(view.liveUrl, view.live, 'button button-primary', view.title) : '';
  const code = project.repoUrl ? externalLink(project.repoUrl, view.code, 'button', view.title) : '';
  return run + live + code;
}

/** Own demos show themselves at work. The clip loads and plays only while its card is on screen (src/ui/clips.ts). */
const renderClip = (project: Project): string =>
  demoPath(project) ? `<video src="${escape(project.image.replace('.webp', '.mp4'))}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>` : '';

export function renderCaseToggle(locale: Locale, id: string, label: string): string {
  const story = renderCase(locale, id);
  return story ? `<details class="case-toggle"><summary>${escape(label)}</summary>${story}</details>` : '';
}

/** Featured cards run two in a row; every fifth one takes the whole row, with the preview on alternating sides. */
function renderCard(project: Project, locale: Locale, index: number): string {
  const view = viewOf(project, locale);
  const links = renderLinks(project, locale);
  const wide = project.featured && index % 5 === 0 ? ' card-wide' : '';
  const flip = project.featured && index % 10 === 5 ? ' card-flip' : '';
  return `
        <article class="card${wide}${flip}" id="${escape(project.id)}" data-print>
          ${renderShot(project, locale, renderClip(project))}
          <div class="card-body">
            <h3>${escape(view.title)}</h3>
            <p>${escape(view.description)}</p>
            ${project.featured ? checkList(view.highlights) + tagList(project.tags) : ''}
            ${renderCaseToggle(locale, project.id, locale.profile.story.open)}
            ${links ? `<div class="actions">${links}</div>` : ''}
          </div>
        </article>`;
}

export function renderProjects(locale: Locale): string {
  const { projects: text } = locale;
  const cards = (featured: boolean): string =>
    projects
      .filter((project) => project.featured === featured)
      .map((project, index) => renderCard(project, locale, index))
      .join('');
  return `
    <section class="section" id="projects">
      ${sectionHead(text.title, text.lead, externalLink(github, text.all, 'link-arrow'))}
      <div class="cards">${cards(true)}
      </div>
      <div class="sub-head">
        <h3>${escape(text.more)}</h3>
        <p>${escape(text.moreLead)}</p>
      </div>
      <div class="cards cards-3">${cards(false)}
      </div>
    </section>`;
}

export function renderRunner({ projects: text }: Locale): string {
  return `
    <dialog class="runner" aria-labelledby="runner-title" data-lenis-prevent>
      <div class="runner-bar">
        <h2 id="runner-title"></h2>
        <a class="link-arrow" target="_blank" rel="noopener">${escape(text.newTab)}</a>
        <button class="button" type="button" data-close>${icons.close}${escape(text.close)}</button>
      </div>
      <iframe title="" loading="lazy"></iframe>
    </dialog>`;
}
