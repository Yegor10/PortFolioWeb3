import type { Locale } from '../i18n/en.ts';
import { asset, escape } from './html.ts';

const fallback = `
  <svg viewBox="0 0 258 300" fill="none" stroke="#ff5500" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
    <path fill="#0d0d10" d="M62 34h134l24 24-8 84-24 24H70l-24-24-8-84zM38 74H20v48h22M220 74h18v48h-22M100 166v22h58v-22M54 188h150l22 24-16 64-20 18H68l-20-18-16-64z"/>
    <path d="M129 34V14"/>
    <rect x="62" y="62" width="134" height="72" rx="12" fill="#030304"/>
    <path fill="#ff8800" stroke="none" d="M86 82h22v34H86zM150 82h22v34h-22zM129 226l14 8v16l-14 8-14-8v-16z"/>
    <circle cx="129" cy="10" r="7" fill="#ff8800" stroke="none"/>
  </svg>`;

export function renderHero({ hero, profile }: Locale): string {
  return `
    <section class="hero" id="top">
      <div class="hero-copy">
        <h1><span>Yegor</span> <span>Khokhlov</span></h1>
        <p class="hero-role">${escape(hero.role)}</p>
        <p class="hero-lead">${escape(hero.lead)}</p>
        <div class="actions">
          <a class="button button-primary" data-magnetic href="#projects">${escape(hero.view)}</a>
          <a class="button" data-magnetic href="#contact">${escape(hero.contact)}</a>
          <a class="button" data-magnetic href="${asset(profile.cv.file)}" download>${escape(profile.cv.label)}</a>
        </div>
      </div>
      <div class="model" role="img" aria-label="${escape(hero.model)}">${fallback}</div>
    </section>`;
}
