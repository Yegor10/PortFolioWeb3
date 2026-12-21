export interface OrderInput {
  what: string[];
  budget: string;
  deadline: string;
  details: string;
  name: string;
}

export interface OrderText {
  greeting: string;
  fallback: string;
  what: string;
  budget: string;
  deadline: string;
  details: string;
  signature: string;
  subject: string;
}

export interface OrderLinks {
  whatsapp: string;
  telegram: string;
  email: string;
}

export const MAX_MESSAGE = 1200;
export const WHATSAPP = '380935038216';
export const TELEGRAM = 'hi_juliet';
export const EMAIL = 'yehor.student@gmail.com';

const ELLIPSIS = '…';

function clip(value: string, room: number): string {
  const symbols = Array.from(value);
  let kept = '';
  for (const symbol of symbols) {
    if (kept.length + symbol.length + ELLIPSIS.length > room) return kept.trimEnd() + ELLIPSIS;
    kept += symbol;
  }
  return kept;
}

export function buildMessage(input: OrderInput, text: OrderText): string {
  const details = input.details.trim();
  const fields: [string, string][] = [
    [text.what, input.what.map((item) => item.trim()).filter(Boolean).join(', ')],
    [text.budget, input.budget.trim()],
    [text.deadline, input.deadline.trim()],
    [text.details, details],
    [text.signature, clip(input.name.trim(), 80)],
  ];
  const filled = fields.filter(([, value]) => value);
  if (!filled.length) return `${text.greeting} ${text.fallback}`;

  const compose = (shown: string): string =>
    [text.greeting, ...filled.map(([label, value]) => `${label}: ${label === text.details ? shown : value}`)].join('\n');

  const full = compose(details);
  if (full.length <= MAX_MESSAGE) return full;
  const room = Math.max(MAX_MESSAGE - compose('').length, ELLIPSIS.length);
  return compose(clip(details, room));
}

export function buildLinks(message: string, subject: string): OrderLinks {
  const encoded = encodeURIComponent(message);
  const body = encodeURIComponent(message.replace(/\r?\n/g, '\r\n'));
  return {
    whatsapp: `https://wa.me/${WHATSAPP}?text=${encoded}`,
    telegram: `https://t.me/${TELEGRAM}?text=${encoded}`,
    email: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`,
  };
}
