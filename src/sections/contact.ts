import { contacts, github, type Contact } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { cvLinks, display, escape, externalLink, rootOf, sectionHead } from './html.ts';
import { renderOrder } from './order.ts';

const brands: Record<string, string> = { telegram: 'Telegram', whatsapp: 'WhatsApp' };

function renderLine({ id, value, href }: Contact, text: Locale['contact']): string {
  if (!href) return '';
  const label = brands[id] ?? text.email;
  return `
          <li>
            <span>${escape(label)}</span>
            ${externalLink(href, value, 'contact-value')}
            <button class="button" type="button" data-copy="${escape(value)}" data-copied="${escape(text.copied(label))}" data-blocked="${escape(text.blocked(value))}">${escape(text.copy)}<span class="sr-only"> ${escape(label)}</span></button>
          </li>`;
}

export function renderContact(locale: Locale): string {
  const { contact: text, order } = locale;
  return `
    <section class="section" id="contact">
      ${sectionHead(order.title, order.lead)}
      ${renderOrder(locale)}
      <div class="direct">
        <h3>${escape(order.direct)}</h3>
        <ul>${contacts.map((contact) => renderLine(contact, text)).join('')}
        </ul>
      </div>
    </section>`;
}

export function renderFooter(locale: Locale): string {
  const { contact: text, profile, hero } = locale;
  return `
    <footer class="band">
      <div class="band-inner">
        <div class="eyes" aria-hidden="true"><i></i><i></i></div>
        <div>
          <p class="band-line">${display(profile.about.availability)}</p>
          <a class="cta cta-dark" href="#contact"><span>${escape(hero.contact)}</span></a>
        </div>
        <p class="wordmark" aria-hidden="true">Yegor Khokhlov</p>
        <div class="band-links">
          <span>© Yegor Khokhlov, Zeeland</span>
          ${externalLink(github, 'GitHub', 'band-link')}
          ${cvLinks(profile.cv, rootOf(locale.path), 'band-link', true)}
          <a class="band-link" href="#top">${escape(text.top)}</a>
        </div>
      </div>
    </footer>`;
}
