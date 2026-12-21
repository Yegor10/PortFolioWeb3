import { buildLinks, buildMessage, type OrderLinks, type OrderText } from '../order/message';
import { copyWithToast } from './copy';

export function setupOrder(): void {
  const form = document.querySelector<HTMLFormElement>('[data-order]');
  const preview = form?.querySelector<HTMLElement>('.order-preview');
  if (!form || !preview) return;
  const text = JSON.parse(form.dataset.text ?? '{}') as OrderText;
  const senders = [...form.querySelectorAll<HTMLAnchorElement>('[data-send]')];

  const update = (): void => {
    const data = new FormData(form);
    const value = (name: string): string => String(data.get(name) ?? '');
    const message = buildMessage(
      { what: data.getAll('what').map(String), budget: value('budget'), deadline: value('deadline'), details: value('details'), name: value('name') },
      text,
    );
    const links = buildLinks(message, text.subject);
    preview.textContent = message;
    for (const sender of senders) sender.href = links[sender.dataset.send as keyof OrderLinks] ?? sender.href;
  };

  form.addEventListener('input', update);
  form.querySelector('[data-order-copy]')?.addEventListener('click', () => {
    void copyWithToast(preview.textContent ?? '', form.dataset.copied ?? '', form.dataset.blocked ?? '');
  });
  update();
}
