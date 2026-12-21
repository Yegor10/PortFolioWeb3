function selectFallback(text: string): boolean {
  const field = document.createElement('textarea');
  field.value = text;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  return copied;
}

async function writeText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return selectFallback(text);
  }
}

let timer = 0;

export async function copyWithToast(value: string, copied: string, blocked: string): Promise<void> {
  const done = await writeText(value);
  const toast = document.querySelector<HTMLElement>('.toast');
  if (!toast) return;
  toast.textContent = done ? copied : blocked;
  toast.classList.add('is-visible');
  clearTimeout(timer);
  timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

export function setupCopy(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      await copyWithToast(button.dataset.copy ?? '', button.dataset.copied ?? '', button.dataset.blocked ?? '');
      button.focus();
    });
  });
}
