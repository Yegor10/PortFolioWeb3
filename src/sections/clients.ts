import { clients } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { escape, externalLink, sectionHead, tagList } from './html.ts';
import { renderCaseToggle, renderShot } from './projects.ts';

export function renderClients(locale: Locale): string {
  const { clients: text, details } = locale.profile;
  const cards = clients
    .map(
      (client) => `
        <article class="card" data-print>
          ${renderShot(client, locale)}
          <div class="card-body">
            <p class="kind">${escape(text.items[client.id]?.kind ?? '')}</p>
            <h3>${escape(client.title)}</h3>
            <p>${escape(text.items[client.id]?.text ?? client.description)}</p>
            ${tagList(client.tags)}
            ${renderCaseToggle(locale, client.id, details.open)}
            ${client.liveUrl ? `<div class="actions">${externalLink(client.liveUrl, text.open, 'button button-primary', client.title)}</div>` : ''}
          </div>
        </article>`,
    )
    .join('');
  return `
    <section class="section" id="clients">
      ${sectionHead(text.title, text.lead)}
      <div class="cards cards-3">${cards}
      </div>
    </section>`;
}
