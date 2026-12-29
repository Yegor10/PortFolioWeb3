import { stack } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { checkList, cvLinks, escape, rootOf, sectionHead } from './html.ts';

interface Entry {
  name: string;
  detail: string;
}

function renderEntries(title: string, entries: Entry[]): string {
  const rows = entries.map((entry) => `<div><dt>${escape(entry.name)}</dt><dd>${escape(entry.detail)}</dd></div>`).join('');
  return `<div><h3>${escape(title)}</h3><dl class="entries">${rows}</dl></div>`;
}

export function renderServices(locale: Locale): string {
  const { services } = locale.profile;
  const columns = services.items
    .map(
      (service) => `
        <article>
          <h3>${escape(service.name)}</h3>
          <p>${escape(service.text)}</p>
          ${checkList(service.points)}
        </article>`,
    )
    .join('');
  return `
    <section class="section" id="services">
      ${sectionHead(services.title)}
      <div class="services">${columns}</div>
    </section>`;
}

function renderStack({ stack: text }: Locale): string {
  const rows = stack
    .map(
      (group) => `
          <div>
            <dt>${escape(text.groups[group.id] ?? group.id)}</dt>
            <dd>${escape(group.tools.join(', '))}${group.usedIn ? `<small>${escape(text.usedIn)} ${escape(group.usedIn)}</small>` : ''}</dd>
          </div>`,
    )
    .join('');
  return `<h3 class="stack-title">${escape(text.title)}</h3><dl class="stack">${rows}</dl>`;
}

export function renderAbout(locale: Locale): string {
  const { about, cv } = locale.profile;
  const [first = '', ...rest] = about.paragraphs;
  return `
    <section class="section" id="about">
      ${sectionHead(about.title)}
      <div class="about">
        <div class="about-copy">
          <p class="about-first">${escape(first)}</p>
          ${rest.map((text) => `<p>${escape(text)}</p>`).join('')}
          <div class="actions">${cvLinks(cv, rootOf(locale.path))}</div>
        </div>
        <div class="about-facts">
          ${renderEntries(about.educationTitle, about.education)}
          ${renderEntries(about.languagesTitle, about.languages)}
        </div>
      </div>
      ${renderStack(locale)}
    </section>`;
}

export function renderProcess(locale: Locale): string {
  const { process } = locale.profile;
  const steps = process.steps.map((step) => `<li><h3>${escape(step.name)}</h3><p>${escape(step.text)}</p></li>`).join('');
  return `
    <section class="section" id="process">
      ${sectionHead(process.title)}
      <ol class="steps">${steps}</ol>
    </section>`;
}
