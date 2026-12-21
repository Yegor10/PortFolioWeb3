import { metrics, stack } from '../data/content.ts';
import type { Locale } from '../i18n/en.ts';
import { escape, sectionHead, tagList } from './html.ts';

export function renderStack({ stack: text, nav }: Locale): string {
  const figures = [
    { value: metrics.publicRepos, label: text.figures.repos },
    { value: metrics.liveSites, label: text.figures.sites },
    { value: metrics.slashCommands, label: text.figures.commands },
    { value: metrics.since, label: text.figures.since },
  ];
  const rows = stack
    .map(
      (group) => `
        <article class="card stack-group" data-glow>
          <h3>${escape(text.groups[group.id] ?? group.id)}</h3>
          ${tagList(group.tools)}
          <p>${escape(text.usedIn)} ${escape(group.usedIn)}</p>
        </article>`,
    )
    .join('');
  const facts = figures
    .map((figure) => `<div><dt>${escape(figure.label)}</dt><dd>${figure.value}</dd></div>`)
    .join('');
  return `
    <section class="section" id="stack">
      ${sectionHead(nav.stack, text.title)}
      <div class="stack-grid" data-stagger>${rows}</div>
      <dl class="metrics">${facts}</dl>
    </section>`;
}
