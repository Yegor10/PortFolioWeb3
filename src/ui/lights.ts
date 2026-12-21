const KEY = 'lamp';

function readLamp(): boolean {
  try {
    return localStorage.getItem(KEY) === 'on';
  } catch {
    return false;
  }
}

function storeLamp(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    // Private mode: the choice lasts for this page only.
  }
}

function setupLamp(root: HTMLElement): void {
  const lamp = document.querySelector<HTMLButtonElement>('.lamp');
  const label = lamp?.querySelector<HTMLElement>('.lamp-label');
  let on = readLamp();
  const apply = (): void => {
    root.dataset.lamp = on ? 'on' : 'off';
    lamp?.setAttribute('aria-pressed', String(on));
    if (lamp && label) label.textContent = (on ? lamp.dataset.on : lamp.dataset.off) ?? '';
  };
  apply();
  lamp?.addEventListener('click', () => {
    on = !on;
    apply();
    storeLamp(on);
  });
}

/** `is-developed`: seen once, so the preview is no longer black. `is-lit`: in the middle of the screen, in full colour. */
function setupPrints(): void {
  const prints = [...document.querySelectorAll<HTMLElement>('[data-print]')];
  if (!('IntersectionObserver' in window)) {
    prints.forEach((print) => print.classList.add('is-developed', 'is-lit'));
    return;
  }
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-developed');
        seen.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  const centred = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle('is-lit', entry.isIntersecting)),
    { rootMargin: '-42% 0px -42% 0px' },
  );
  for (const print of prints) {
    seen.observe(print);
    centred.observe(print);
  }
}

export function setupLights(): void {
  const root = document.documentElement;
  root.classList.add('js-lights');
  setupLamp(root);
  setupPrints();
}
