import type { Locale } from '../i18n/en.ts';
import { stack } from '../data/content.ts';
import { escape, icons } from './html.ts';

const fallback = `
  <svg viewBox="0 0 258 300" fill="none" stroke="#ff1f2d" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
    <path fill="#0d0d10" d="M62 34h134l24 24-8 84-24 24H70l-24-24-8-84zM38 74H20v48h22M220 74h18v48h-22M100 166v22h58v-22M54 188h150l22 24-16 64-20 18H68l-20-18-16-64z"/>
    <path d="M129 34V14"/>
    <rect x="62" y="62" width="134" height="72" rx="12" fill="#030304"/>
    <path fill="#ff5a4f" stroke="none" d="M86 82h22v34H86zM150 82h22v34h-22zM129 226l14 8v16l-14 8-14-8v-16z"/>
    <circle cx="129" cy="10" r="7" fill="#ff5a4f" stroke="none"/>
  </svg>`;

export function renderHero({ hero, profile }: Locale): string {
  const facts = profile.facts
    .map((fact) => `<div><dt>${escape(fact.label)}</dt><dd>${escape(fact.value)}</dd></div>`)
    .join('');
  const ticker = [...new Set(stack.flatMap((group) => group.tools))].map((tool) => `<span>${escape(tool)}</span>`).join('');
  return `
    <section class="hero-track" id="top">
      <div class="hero">
        <div class="hero-copy">
          <p class="status"><i aria-hidden="true"></i>${escape(hero.status)}</p>
          <p class="eyebrow">Yegor Khokhlov · ${escape(hero.role)}</p>
          <h1>${escape(hero.title.plain)} <em>${escape(hero.title.accent)}</em></h1>
          <p class="hero-lead">${escape(hero.lead)}</p>
          <div class="actions">
            <a class="cta" data-magnetic href="#contact"><span>${escape(hero.contact)}</span><i>${icons.arrow}</i></a>
            <a class="link-arrow" href="#projects">${escape(hero.view)}</a>
          </div>
        </div>
        <div class="model" role="img" aria-label="${escape(hero.model)}">
          ${fallback}
          <div class="hero-hud" aria-hidden="true"><span>BOT—01</span><span>ONLINE</span><span>51.35°N 3.55°E</span><span>v2.0</span></div>
        </div>
        <p class="scroll-cue" aria-hidden="true"><span>${escape(hero.scroll)}</span><i></i></p>
        <div class="hero-screen">
          <p class="statement">${escape(profile.about.statement)}</p>
          <dl class="facts">${facts}</dl>
        </div>
      </div>
    </section>
    <div class="ticker" aria-hidden="true"><div class="ticker-row">${ticker}${ticker}</div></div>`;
}
