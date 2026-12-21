import { clients } from '../data/content.ts';
import type { Detail } from '../i18n/details.en.ts';
import type { Locale } from '../i18n/en.ts';
import { checkList, cvLinks, escape, externalLink, rootOf, sectionHead, tagList } from './html.ts';
import { renderShot } from './projects.ts';

interface Entry {
  name: string;
  detail: string;
}

function renderEntries(title: string, entries: Entry[]): string {
  const rows = entries.map((entry) => `<div><dt>${escape(entry.name)}</dt><dd>${escape(entry.detail)}</dd></div>`).join('');
  return `<section class="card panel" data-glow><h3>${escape(title)}</h3><dl class="entries">${rows}</dl></section>`;
}

export function renderAbout(locale: Locale): string {
  const { about, cv } = locale.profile;
  return `
    <section class="section" id="about">
      <div class="about-intro">
        <div>
          <p class="eyebrow">${escape(locale.nav.about)}</p>
          <h2>${escape(about.title)}</h2>
        </div>
        <div class="about-copy">
          ${about.paragraphs.map((text) => `<p>${escape(text)}</p>`).join('')}
          <div class="actions">${cvLinks(cv, rootOf(locale.path))}</div>
        </div>
      </div>
      <div class="about-grid" data-stagger>
        ${renderEntries(about.educationTitle, about.education)}
        ${renderEntries(about.languagesTitle, about.languages)}
        <section class="card panel availability" data-glow>
          <h3>${escape(about.availabilityTitle)}</h3>
          <p>${escape(about.availability)}</p>
          <a class="button button-primary" href="#contact">${escape(locale.hero.contact)}</a>
        </section>
      </div>
    </section>`;
}

export function renderServices(locale: Locale): string {
  const { services } = locale.profile;
  const cards = services.items
    .map(
      (service, index) => `
        <article class="card service" data-glow>
          <span class="count">0${index + 1}</span>
          <h3>${escape(service.name)}</h3>
          <p>${escape(service.text)}</p>
          <div class="inset">${checkList(service.points)}</div>
          ${tagList(service.tags)}
          <a class="link-arrow" href="#contact">${escape(locale.hero.contact)}</a>
        </article>`,
    )
    .join('');
  return `
    <section class="section" id="services">
      ${sectionHead(locale.nav.services, services.title)}
      <div class="service-grid" data-stagger>${cards}</div>
    </section>`;
}

export function renderClients(locale: Locale): string {
  const { clients: text } = locale.profile;
  const cards = clients
    .map((client, index) => {
      const open = client.liveUrl ? externalLink(client.liveUrl, text.open, 'button button-primary', client.title) : '';
      return `
        <article class="card work" data-glow data-print>
          ${renderShot(client, locale, index, locale.darkroom.demo)}
          <div class="work-body">
            <p class="kind">${escape(text.items[client.id]?.kind ?? '')}</p>
            <h3>${escape(client.title)}</h3>
            <p>${escape(text.items[client.id]?.text ?? client.description)}</p>
            ${tagList(client.tags)}
            ${renderDetails(locale, client.id)}
            ${open ? `<div class="actions">${open}</div>` : ''}
          </div>
        </article>`;
    })
    .join('');
  return `
    <section class="section" id="clients">
      ${sectionHead(locale.darkroom.demo, text.title, text.lead)}
      <div class="work-grid work-grid-3">${cards}</div>
    </section>`;
}

export function renderDetails({ profile }: Locale, id: string): string {
  const { details } = profile;
  const items: Record<string, Detail | undefined> = details.items;
  const item = items[id];
  if (!item) return '';
  return `
    <details class="story story-details">
      <summary>${escape(details.open)}</summary>
      ${checkList(item.parts)}
      <p class="checked"><span>${escape(details.checked)}</span>${escape(item.checked)}</p>
    </details>`;
}

export function renderStory({ profile }: Locale, id: string): string {
  const { story } = profile;
  const item = story.items[id];
  if (!item) return '';
  return `
    <details class="story">
      <summary>${escape(story.open)}</summary>
      <ol>
        <li><span>${escape(story.problem)}</span><p>${escape(item.problem)}</p></li>
        <li><span>${escape(story.solution)}</span><p>${escape(item.solution)}</p></li>
        <li><span>${escape(story.result)}</span><p>${escape(item.result)}</p></li>
      </ol>
    </details>`;
}

export function renderProcess(locale: Locale): string {
  const { process } = locale.profile;
  const steps = process.steps
    .map((step, index) => `<li class="card" data-glow><span class="count">0${index + 1}</span><h3>${escape(step.name)}</h3><p>${escape(step.text)}</p></li>`)
    .join('');
  return `
    <section class="section" id="process">
      ${sectionHead(locale.nav.process, process.title)}
      <ol class="steps" data-stagger>${steps}</ol>
    </section>`;
}
