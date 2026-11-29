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

export function setupCopy(): void {
  const toast = document.querySelector<HTMLElement>('.toast');
  let timer = 0;

  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy ?? '';
      const copied = await writeText(value);
      button.focus();
      if (!toast) return;
      toast.textContent = (copied ? button.dataset.copied : button.dataset.blocked) ?? '';
      toast.classList.add('is-visible');
      clearTimeout(timer);
      timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
    });
  });
}
