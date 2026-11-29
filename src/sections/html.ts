const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escape = (text: string): string => text.replace(/[&<>"']/g, (char) => entities[char] ?? char);

export const asset = (path: string): string => escape(path);

export function externalLink(href: string, label: string, className: string, context = ''): string {
  const hidden = context ? `<span class="sr-only">: ${escape(context)}</span>` : '';
  const target = href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
  return `<a class="${className}" href="${escape(href)}"${target}>${escape(label)}${hidden}</a>`;
}

export function tagList(tags: string[]): string {
  return `<ul class="tags">${tags.map((tag) => `<li>${escape(tag)}</li>`).join('')}</ul>`;
}
