const LAMP_KEY = 'lamp';

function readLamp(): boolean {
  try {
    return localStorage.getItem(LAMP_KEY) === 'on';
  } catch {
    return false;
  }
}

function storeLamp(on: boolean): void {
  try {
    localStorage.setItem(LAMP_KEY, on ? 'on' : 'off');
  } catch {
    /* private mode: the choice lasts for this page only */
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

function setupPrints(): void {
  const prints = [...document.querySelectorAll<HTMLElement>('[data-print]')];
  for (const print of prints) {
    print.querySelector('[data-shot]')?.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) return;
      print.classList.toggle('is-exposed');
    });
  }
  if (!('IntersectionObserver' in window)) {
    prints.forEach((print) => print.classList.add('is-developed'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-developed');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  prints.forEach((print) => observer.observe(print));
}

export function setupDarkroom(): void {
  const root = document.documentElement;
  root.classList.add('js-darkroom');
  setupLamp(root);
  setupPrints();
}
