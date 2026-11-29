import type { Locale } from '../i18n/en.ts';
import { escape } from './html.ts';

export function renderHero({ hero }: Locale): string {
  return `
    <section class="hero" id="top">
      <div class="hero-copy">
        <h1><span>Yegor</span> <span>Khokhlov</span></h1>
        <p class="hero-role">${escape(hero.role)}</p>
        <p class="hero-lead">${escape(hero.lead)}</p>
        <div class="actions">
          <a class="button button-primary" data-magnetic href="#projects">${escape(hero.view)}</a>
          <a class="button" data-magnetic href="#contact">${escape(hero.contact)}</a>
        </div>
      </div>
      <div class="portrait">
        <img src="/images/profile.webp" width="918" height="944" alt="${escape(hero.portrait)}" fetchpriority="high">
      </div>
    </section>`;
}
