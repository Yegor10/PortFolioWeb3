import { gsap } from 'gsap';

function trackGlow(card: HTMLElement): void {
  card.addEventListener('pointermove', (event) => {
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--y', `${event.clientY - bounds.top}px`);
  });
}

function attachMagnet(element: HTMLElement): void {
  const moveX = gsap.quickTo(element, 'x', { duration: 0.35, ease: 'power3.out' });
  const moveY = gsap.quickTo(element, 'y', { duration: 0.35, ease: 'power3.out' });
  element.addEventListener('pointermove', (event) => {
    const bounds = element.getBoundingClientRect();
    moveX((event.clientX - bounds.left - bounds.width / 2) * 0.25);
    moveY((event.clientY - bounds.top - bounds.height / 2) * 0.3);
  });
  element.addEventListener('pointerleave', () => {
    moveX(0);
    moveY(0);
  });
}

function trackSection(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav nav a')];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        for (const link of links.filter((item) => item.hash === `#${entry.target.id}`)) {
          if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  document.querySelectorAll('main > section').forEach((section) => observer.observe(section));
}

function setupMenus(): void {
  const menus = [...document.querySelectorAll<HTMLDetailsElement>('.menu, .lang-menu')];
  for (const menu of menus) {
    const close = (): void => {
      menu.open = false;
    };
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
    menu.addEventListener('toggle', () => {
      if (menu.open) menus.filter((other) => other !== menu).forEach((other) => (other.open = false));
    });
    document.addEventListener('pointerdown', (event) => {
      if (event.target instanceof Node && !menu.contains(event.target)) close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !menu.open) return;
      close();
      menu.querySelector('summary')?.focus();
    });
  }
}

export function setupInteractions(reducedMotion: boolean): void {
  trackSection();
  setupMenus();
  if (!matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-glow]').forEach(trackGlow);
  if (!reducedMotion) document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach(attachMagnet);
}
