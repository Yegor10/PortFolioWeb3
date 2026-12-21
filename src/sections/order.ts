import type { Locale } from '../i18n/en.ts';
import { EMAIL, TELEGRAM, WHATSAPP, buildMessage } from '../order/message.ts';
import { escape } from './html.ts';

function chips(name: string, type: 'checkbox' | 'radio', label: string, options: string[]): string {
  const items = options
    .map((option) => `<label class="chip"><input type="${type}" name="${name}" value="${escape(option)}"><span>${escape(option)}</span></label>`)
    .join('');
  return `<fieldset><legend>${escape(label)}</legend><div class="chips">${items}</div></fieldset>`;
}

export function renderOrder({ order }: Locale): string {
  const empty = buildMessage({ what: [], budget: '', deadline: '', details: '', name: '' }, order.text);
  return `
      <form class="order" data-order data-text="${escape(JSON.stringify(order.text))}" data-copied="${escape(order.copied)}" data-blocked="${escape(order.blocked)}" onsubmit="return false">
        <div class="order-fields">
          ${chips('what', 'checkbox', order.what.label, order.what.options)}
          ${chips('budget', 'radio', order.budget.label, order.budget.options)}
          ${chips('deadline', 'radio', order.deadline.label, order.deadline.options)}
          <label class="field">
            <span>${escape(order.details.label)}</span>
            <textarea name="details" rows="3" maxlength="2000" placeholder="${escape(order.details.placeholder)}"></textarea>
          </label>
          <label class="field">
            <span>${escape(order.name.label)}</span>
            <input type="text" name="name" maxlength="80" autocomplete="name" placeholder="${escape(order.name.placeholder)}">
          </label>
        </div>
        <div class="chat">
          <h3>${escape(order.preview)}</h3>
          <div class="chat-thread"><output class="order-preview" aria-live="polite">${escape(empty)}</output></div>
          <div class="chat-send">
            <a class="button button-primary" data-send="whatsapp" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">${escape(order.send.whatsapp)}</a>
            <a class="button button-primary" data-send="telegram" href="https://t.me/${TELEGRAM}" target="_blank" rel="noopener">${escape(order.send.telegram)}</a>
            <a class="button" data-send="email" href="mailto:${EMAIL}">${escape(order.send.email)}</a>
            <button class="button" type="button" data-order-copy>${escape(order.copy)}</button>
          </div>
          <p class="chat-note">${escape(order.note)}</p>
        </div>
      </form>`;
}
