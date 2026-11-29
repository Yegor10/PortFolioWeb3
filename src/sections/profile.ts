import { clients } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { asset, escape, externalLink, tagList } from './html.ts';

interface Entry {
  name: string;
  detail: string;
}

function renderEntries(title: string, entries: Entry[]): string {
  const rows = entries.map((entry) => `<div><dt>${escape(entry.name)}</dt><dd>${escape(entry.detail)}</dd></div>`).join('');
  return `<section class="panel" data-glow><h3>${escape(title)}</h3><dl class="entries">${rows}</dl></section>`;
}

export function renderFacts({ profile }: Locale): string {
  const facts = profile.facts
    .map((fact) => `<div><dt>${escape(fact.label)}</dt><dd>${escape(fact.value)}</dd></div>`)
    .join('');
  return `<dl class="metrics facts">${facts}</dl>`;
}

export function renderAbout(locale: Locale): string {
  const { about, cv } = locale.profile;
  return `
    <section class="section" id="about">
      ${renderFacts(locale)}
      <div class="about-intro">
        <h2>${escape(about.title)}</h2>
        <div class="about-copy">
          <p class="statement">${escape(about.statement)}</p>
          ${about.paragraphs.map((text) => `<p>${escape(text)}</p>`).join('')}
          <a class="button" href="${asset(cv.file)}" download>${escape(cv.label)}<span class="file">PDF</span></a>
        </div>
      </div>
      <div class="about-grid" data-stagger>
        ${renderEntries(about.educationTitle, about.education)}
        ${renderEntries(about.languagesTitle, about.languages)}
        <section class="panel availability" data-glow>
          <h3>${escape(about.availabilityTitle)}</h3>
          <p>${escape(about.availability)}</p>
          <a class="button button-primary" href="#contact">${escape(locale.hero.contact)}</a>
        </section>
      </div>
    </section>`;
}

export function renderServices({ profile }: Locale): string {
  const rows = profile.services.items
    .map(
      (service) => `
        <article class="service">
          <h3>${escape(service.name)}</h3>
          <div>
            <p>${escape(service.text)}</p>
            ${tagList(service.tags)}
          </div>
          <ul class="highlights">${service.points.map((point) => `<li>${escape(point)}</li>`).join('')}</ul>
        </article>`,
    )
    .join('');
  return `
    <section class="section" id="services">
      <h2>${escape(profile.services.title)}</h2>
      <div class="service-list" data-glow>${rows}</div>
    </section>`;
}

export function renderClients({ profile, projects }: Locale): string {
  const { clients: text } = profile;
  const cards = clients
    .map(
      (client) => `
        <article class="client" data-glow>
          <div class="shot"><img src="${asset(client.image)}" width="1280" height="720" loading="lazy" decoding="async" alt="${escape(client.title)} ${escape(projects.preview)}"></div>
          <div class="project-body">
            <h3>${escape(client.title)}</h3>
            <p class="client-kind">${escape(text.items[client.id]?.kind ?? '')}</p>
            <p>${escape(text.items[client.id]?.text ?? client.description)}</p>
            ${tagList(client.tags)}
            <div class="actions">${client.liveUrl ? externalLink(client.liveUrl, text.open, 'button button-primary', client.title) : ''}</div>
          </div>
        </article>`,
    )
    .join('');
  return `
    <section class="section" id="clients">
      <h2>${escape(text.title)}</h2>
      <p class="contact-lead">${escape(text.lead)}</p>
      <div class="client-grid" data-stagger>${cards}</div>
    </section>`;
}

export function renderStory({ profile }: Locale, id: string): string {
  const { story } = profile;
  const item = story.items[id];
  if (!item) return '';
  return `
    <details class="story">
      <summary>${escape(story.open)}</summary>
      <dl>
        <dt>${escape(story.problem)}</dt><dd>${escape(item.problem)}</dd>
        <dt>${escape(story.solution)}</dt><dd>${escape(item.solution)}</dd>
        <dt>${escape(story.result)}</dt><dd>${escape(item.result)}</dd>
      </dl>
    </details>`;
}

export function renderProcess({ profile }: Locale): string {
  const steps = profile.process.steps
    .map((step) => `<li><h3>${escape(step.name)}</h3><p>${escape(step.text)}</p></li>`)
    .join('');
  return `
    <section class="section" id="process">
      <h2>${escape(profile.process.title)}</h2>
      <ol class="steps" data-glow>${steps}</ol>
    </section>`;
}
