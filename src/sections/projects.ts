import { github, projects, type Project } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { renderDetails, renderStory } from './profile.ts';
import { asset, checkList, escape, externalLink, frameNumber, sectionHead, tagList } from './html.ts';

const DIAGRAMS = new Set(['lispeed', 'crm-new', 'stream-clipper']);

function renderLinks(project: Project, text: Locale['projects']): string {
  const detail = text.items[project.id];
  const liveUrl = detail?.liveUrl ?? project.liveUrl;
  const live = liveUrl
    ? externalLink(liveUrl, detail?.live ?? text.live, 'button button-primary', project.title)
    : '';
  const repo = project.repoUrl
    ? externalLink(project.repoUrl, detail?.code ?? text.code, 'button', project.title)
    : '';
  return live || repo ? `<div class="actions">${live}${repo}</div>` : '';
}

function hostOf(project: Project, locale: Locale): string {
  const url = locale.projects.items[project.id]?.liveUrl ?? project.liveUrl ?? project.repoUrl;
  if (!url) return project.title.toLowerCase();
  const { host, pathname } = new URL(url);
  const path = pathname.replace(/\/$/, '');
  return (host + (host === 'github.com' || host === 't.me' || host.endsWith('github.io') ? path : '')).replace(/^www\./, '');
}

export function renderShot(project: Project, locale: Locale, index: number, badge = ''): string {
  const fit = DIAGRAMS.has(project.id) ? ' shot-fit' : '';
  const detail = locale.projects.items[project.id];
  const liveUrl = detail?.liveUrl ?? project.liveUrl;
  const open = liveUrl
    ? `<a class="shot-open" href="${escape(liveUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(detail?.live ?? locale.projects.live)}: ${escape(project.title)}"><span>${escape(detail?.live ?? locale.projects.live)}</span></a>`
    : '';
  return `<div class="shot${fit}" data-shot>
        <div class="chrome" aria-hidden="true"><i></i><i></i><i></i><b>${escape(hostOf(project, locale))}</b>${liveUrl ? '<span class="live">LIVE</span>' : ''}<em>${frameNumber(index)}</em></div>
        <div class="shot-view">
          <img src="${asset(project.image)}" width="1280" height="720" loading="lazy" decoding="async" alt="${escape(project.title)} ${escape(locale.projects.preview)}">
          ${badge ? `<span class="badge">${escape(badge)}</span>` : ''}
          ${open}
        </div>
      </div>`;
}

function renderFeatured(project: Project, locale: Locale, index: number): string {
  const text = locale.projects;
  const highlights = text.items[project.id]?.highlights ?? [];
  const wide = index % 5 === 0 ? ' work-wide' : '';
  const flip = index % 10 === 5 ? ' work-flip' : '';
  return `
    <article class="card work${wide}${flip}" data-glow data-print>
      ${renderShot(project, locale, index)}
      <div class="work-body">
        <h3>${escape(text.items[project.id]?.title ?? project.title)}</h3>
        <p>${escape(text.items[project.id]?.description ?? project.description)}</p>
        ${highlights.length ? `<div class="inset">${checkList(highlights)}</div>` : ''}
        ${tagList(project.tags)}
        ${renderStory(locale, project.id)}
        ${renderDetails(locale, project.id)}
        ${renderLinks(project, text)}
      </div>
    </article>`;
}

function renderSmall(project: Project, locale: Locale, index: number): string {
  const text = locale.projects;
  return `
    <article class="card work work-small" data-glow data-print>
      ${renderShot(project, locale, index)}
      <div class="work-body">
        <h3>${escape(text.items[project.id]?.title ?? project.title)}</h3>
        <p>${escape(text.items[project.id]?.description ?? project.description)}</p>
        ${renderStory(locale, project.id)}
        ${renderLinks(project, text)}
      </div>
    </article>`;
}

export function renderProjects(locale: Locale): string {
  const { projects: text, darkroom } = locale;
  const main = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);
  const featured = main.map((project, index) => renderFeatured(project, locale, index)).join('');
  const small = rest.map((project, index) => renderSmall(project, locale, main.length + index)).join('');
  return `
    <section class="section" id="projects">
      ${sectionHead(locale.nav.projects, text.title, darkroom.tap, externalLink(github, text.all, 'link-arrow'))}
      <div class="work-grid">${featured}</div>
      <div class="more">
        <h3>${escape(darkroom.sheetTitle)}</h3>
        <p>${escape(darkroom.sheetLead)}</p>
      </div>
      <div class="work-grid work-grid-3">${small}</div>
    </section>`;
}
