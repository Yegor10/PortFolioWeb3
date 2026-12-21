const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escape = (text: string): string => text.replace(/[&<>"']/g, (char) => entities[char] ?? char);

/** For large type: keeps hyphenated compounds such as “AI-автоматизация” in one piece. */
export const display = (text: string): string => escape(text).replace(/[^\s-]+-[^\s-]+/g, '<span class="whole">$&</span>');

export function externalLink(href: string, label: string, className: string, context = ''): string {
  const hidden = context ? `<span class="sr-only">: ${escape(context)}</span>` : '';
  const target = href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
  return `<a class="${className}" href="${escape(href)}"${target}>${escape(label)}${hidden}</a>`;
}

export const rootOf = (path: string): string => (path === '/' ? './' : '../');

export function cvLinks(files: { lang: string; label: string; download: string; file: string }[], root: string, className = 'button', short = false): string {
  return files
    .map((cv) => {
      const href = root + cv.file.replace(/^(\.\.?\/)+/, '');
      return `<a class="${className}" href="${escape(href)}" hreflang="${cv.lang}" download>${escape(short ? cv.label : cv.download)}</a>`;
    })
    .join('');
}

export function tagList(tags: string[]): string {
  return `<ul class="tags">${tags.map((tag) => `<li>${escape(tag)}</li>`).join('')}</ul>`;
}

const stroke = (paths: string): string =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const icons = {
  about: stroke('<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-4 4-5.6 7.5-5.6S18.5 16 19.5 20"/>'),
  services: stroke('<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>'),
  projects: stroke('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 13h18"/>'),
  process: stroke('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>'),
  contact: stroke('<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>'),
  arrow: stroke('<path d="M7 17 17 7M8.5 7H17v8.5"/>'),
  close: stroke('<path d="M6 6l12 12M18 6 6 18"/>'),
  play: stroke('<path d="M8 5.5v13l10.5-6.5z"/>'),
  check: stroke('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
};

export function sectionHead(title: string, lead = '', aside = ''): string {
  return `
      <div class="section-head">
        <h2>${escape(title)}</h2>
        ${lead ? `<p class="lead">${escape(lead)}</p>` : ''}
        ${aside}
      </div>`;
}

export function checkList(items: string[]): string {
  return `<ul class="checks">${items.map((item) => `<li>${icons.check}<span>${escape(item)}</span></li>`).join('')}</ul>`;
}
