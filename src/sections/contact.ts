import { contacts, github, type Contact } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { cvLinks, escape, externalLink, icons, rootOf, sectionHead } from './html.ts';
import { renderOrder } from './order.ts';

const brands: Record<string, string> = { telegram: 'Telegram', whatsapp: 'WhatsApp' };

function renderCard({ id, value, href }: Contact, text: Locale['contact']): string {
  const label = brands[id] ?? (id === 'email' ? text.email : text.name);
  const action = id === 'email' ? text.mail : text.chat;
  const open = href ? externalLink(href, action, 'button button-primary', label) : '';
  const shown = href ? externalLink(href, value, 'contact-value') : `<span class="contact-value">${escape(value)}</span>`;
  return `
    <article class="card contact-card" data-glow>
      <h3>${escape(label)}</h3>
      ${shown}
      <div class="actions">
        ${open}
        <button class="button" type="button" data-copy="${escape(value)}" data-copied="${escape(text.copied(label))}" data-blocked="${escape(text.blocked(value))}">${escape(text.copy)}<span class="sr-only"> ${escape(label)}</span></button>
      </div>
    </article>`;
}

export function renderContact(locale: Locale): string {
  const { contact: text, order, profile, hero } = locale;
  const cards = contacts.filter((contact) => contact.href).map((contact) => renderCard(contact, text)).join('');
  return `
    <section class="section contact" id="contact">
      ${sectionHead(locale.nav.contact, order.title, order.lead)}
      ${renderOrder(locale)}
      <h3 class="direct-title">${escape(order.direct)}</h3>
      <div class="contact-grid" data-stagger>${cards}</div>
      <div class="actions contact-cv">${cvLinks(profile.cv, rootOf(locale.path))}</div>
    </section>
    <section class="band">
      <div class="band-inner">
        <h2>${escape(hero.title.plain)} <em>${escape(hero.title.accent)}</em></h2>
        <a class="cta cta-dark" href="#contact"><span>${escape(hero.contact)}</span><i>${icons.arrow}</i></a>
      </div>
    </section>
    <footer class="footer">
      <p class="wordmark" aria-hidden="true">Yegor Khokhlov</p>
      <span>© Yegor Khokhlov</span>
      <span class="clock" data-clock><i aria-hidden="true"></i>Zeeland, NL<time></time></span>
      ${externalLink(github, 'GitHub', 'link-arrow')}
      <a class="link-arrow" href="#top">${escape(text.top)}</a>
    </footer>`;
}
