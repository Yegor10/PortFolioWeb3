import type { Detail } from '../i18n/details.en.ts';
import type { Locale } from '../i18n/en.ts';
import { checkList, escape } from './html.ts';

/** Problem, solution and result, then what is inside and how it was checked. Empty when a project has neither. */
export function renderCase({ profile }: Locale, id: string): string {
  const { story, details } = profile;
  const told = story.items[id];
  const items: Record<string, Detail | undefined> = details.items;
  const inside = items[id];
  if (!told && !inside) return '';
  const steps = told
    ? (['problem', 'solution', 'result'] as const).map((key) => `<div><dt>${escape(story[key])}</dt><dd>${escape(told[key])}</dd></div>`).join('')
    : '';
  return `
            <div class="case">
              ${steps ? `<dl class="case-steps">${steps}</dl>` : ''}
              ${inside ? `<div class="case-inside"><h5>${escape(details.open)}</h5>${checkList(inside.parts)}<p><b>${escape(details.checked)}.</b> ${escape(inside.checked)}</p></div>` : ''}
            </div>`;
}
