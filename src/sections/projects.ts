import { github, projects, type Project } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { renderStory } from './profile.ts';
import { asset, escape, externalLink, tagList } from './html.ts';

function renderLinks(project: Project, text: Locale['projects']): string {
  const detail = text.items[project.id];
  const liveUrl = detail?.liveUrl ?? project.liveUrl;
  const live = liveUrl
    ? externalLink(liveUrl, detail?.live ?? text.live, 'button button-primary', project.title)
    : '';
  const repo = project.repoUrl
    ? externalLink(project.repoUrl, detail?.code ?? text.code, 'button', project.title)
    : '';
  return `<div class="actions">${live}${repo}</div>`;
}

function renderShot(project: Project, text: Locale['projects']): string {
  return `<div class="shot"><img src="${asset(project.image)}" width="1280" height="720" loading="lazy" decoding="async" alt="${escape(project.title)} ${escape(text.preview)}"></div>`;
}

function renderFeatured(project: Project, locale: Locale): string {
  const text = locale.projects;
  const highlights = (text.items[project.id]?.highlights ?? []).map((item) => `<li>${escape(item)}</li>`).join('');
  return `
    <article class="project" data-glow>
      ${renderShot(project, text)}
      <div class="project-body">
        <h3>${escape(text.items[project.id]?.title ?? project.title)}</h3>
        <p>${escape(text.items[project.id]?.description ?? project.description)}</p>
        <ul class="highlights">${highlights}</ul>
        ${tagList(project.tags)}
        ${renderStory(locale, project.id)}
        ${renderLinks(project, text)}
      </div>
    </article>`;
}

function renderCompact(project: Project, text: Locale['projects']): string {
  return `
    <article class="compact" data-glow>
      ${renderShot(project, text)}
      <div class="project-body">
        <h3>${escape(text.items[project.id]?.title ?? project.title)}</h3>
        <p>${escape(text.items[project.id]?.description ?? project.description)}</p>
        ${renderLinks(project, text)}
      </div>
    </article>`;
}

export function renderProjects(locale: Locale): string {
  const text = locale.projects;
  const featured = projects.filter((project) => project.featured).map((project) => renderFeatured(project, locale)).join('');
  const others = projects.filter((project) => !project.featured).map((project) => renderCompact(project, text)).join('');
  return `
    <section class="section" id="projects">
      <div class="section-head">
        <h2>${escape(text.title)}</h2>
        ${externalLink(github, text.all, 'text-link')}
      </div>
      <div class="project-grid">${featured}</div>
      <div class="compact-grid" data-stagger>${others}</div>
    </section>`;
}
