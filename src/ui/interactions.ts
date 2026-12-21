import { gsap } from 'gsap';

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
  const closeAll = (except?: Node): void => menus.forEach((menu) => (menu.open = menu === except && menu.open));
  for (const menu of menus) {
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeAll()));
    menu.addEventListener('toggle', () => menu.open && closeAll(menu));
  }
  document.addEventListener('pointerdown', (event) => {
    closeAll(menus.find((menu) => event.target instanceof Node && menu.contains(event.target)));
  });
  document.addEventListener('keydown', (event) => {
    const open = menus.find((menu) => menu.open);
    if (event.key !== 'Escape' || !open) return;
    closeAll();
    open.querySelector('summary')?.focus();
  });
}

/** The robot's eyes in the closing band look at the pointer. */
function setupEyes(): void {
  const band = document.querySelector<HTMLElement>('.band');
  const eyes = band?.querySelector<HTMLElement>('.eyes');
  if (!band || !eyes) return;
  const moveX = gsap.quickTo(eyes, 'x', { duration: 0.5, ease: 'power3.out' });
  const moveY = gsap.quickTo(eyes, 'y', { duration: 0.5, ease: 'power3.out' });
  band.addEventListener('pointermove', (event) => {
    const bounds = band.getBoundingClientRect();
    moveX(((event.clientX - bounds.left) / bounds.width - 0.25) * 60);
    moveY(((event.clientY - bounds.top) / bounds.height - 0.3) * 40);
  });
}

export function setupInteractions(reducedMotion: boolean): void {
  trackSection();
  setupMenus();
  if (reducedMotion || !matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach(attachMagnet);
  setupEyes();
}
