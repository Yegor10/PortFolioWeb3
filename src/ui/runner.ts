const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)';

/** The demo grows out of its preview, the way the page grows out of the visor. */
function openingFrom(source: Element | null | undefined): string {
  if (!source) return 'inset(12% round 28px)';
  const { top, right, bottom, left } = source.getBoundingClientRect();
  const side = (value: number): string => `${Math.max(value, 0)}px`;
  return `inset(${side(top)} ${side(innerWidth - right)} ${side(innerHeight - bottom)} ${side(left)} round 24px)`;
}

export function setupRunner(reducedMotion: boolean): void {
  const runner = document.querySelector<HTMLDialogElement>('.runner');
  const frame = runner?.querySelector('iframe');
  const title = runner?.querySelector('h2');
  const tab = runner?.querySelector<HTMLAnchorElement>('a');
  if (!runner || !frame || !title || !tab || typeof runner.showModal !== 'function') return;

  document.querySelectorAll<HTMLAnchorElement>('[data-run]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      title.textContent = link.dataset.title ?? '';
      frame.title = link.dataset.title ?? '';
      tab.href = link.href;
      frame.src = link.dataset.run ?? link.href;
      const start = openingFrom(link.closest('[data-print]')?.querySelector('[data-shot]'));
      document.documentElement.classList.add('is-running');
      runner.showModal();
      if (!reducedMotion) runner.animate({ clipPath: [start, 'inset(0 round 0)'] }, { duration: 700, easing: EASE });
    });
  });

  runner.querySelector('[data-close]')?.addEventListener('click', () => runner.close());
  runner.addEventListener('close', () => {
    document.documentElement.classList.remove('is-running');
    // Unloading the page stops its 3D scene and its worker.
    frame.src = 'about:blank';
  });
}
