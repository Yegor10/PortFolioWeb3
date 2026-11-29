import { contacts, github, type Contact } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { asset, escape, externalLink } from './html.ts';

const brands: Record<string, string> = { telegram: 'Telegram', whatsapp: 'WhatsApp' };

function renderCard({ id, value, href }: Contact, text: Locale['contact']): string {
  const label = brands[id] ?? (id === 'email' ? text.email : text.name);
  const action = id === 'email' ? text.mail : text.chat;
  const open = href ? externalLink(href, action, 'button button-primary', label) : '';
  const shown = href ? externalLink(href, value, 'contact-value') : `<span class="contact-value">${escape(value)}</span>`;
  return `
    <article class="contact-card" data-glow>
      <h3>${escape(label)}</h3>
      ${shown}
      <div class="actions">
        ${open}
        <button class="button" type="button" data-copy="${escape(value)}" data-copied="${escape(text.copied(label))}" data-blocked="${escape(text.blocked(value))}">${escape(text.copy)}<span class="sr-only"> ${escape(label)}</span></button>
      </div>
    </article>`;
}

export function renderContact({ contact: text, profile }: Locale): string {
  return `
    <section class="section contact" id="contact">
      <h2>${escape(text.title)}</h2>
      <p class="contact-lead">${escape(text.lead)}</p>
      <div class="contact-grid" data-stagger>${contacts.map((contact) => renderCard(contact, text)).join('')}</div>
      <a class="button contact-cv" href="${asset(profile.cv.file)}" download>${escape(profile.cv.label)}<span class="file">PDF</span></a>
      <footer class="footer">
        <span>Yegor Khokhlov</span>
        ${externalLink(github, 'GitHub', 'text-link')}
        <a class="text-link" href="#top">${escape(text.top)}</a>
      </footer>
    </section>`;
}
