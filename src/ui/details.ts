import { gsap } from 'gsap';

function setupProgress(): void {
  const bar = document.querySelector<HTMLElement>('.progress i');
  if (!bar) return;
  let queued = false;
  const update = (): void => {
    queued = false;
    const range = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${range > 0 ? Math.min(Math.max(scrollY / range, 0), 1) : 0})`;
  };
  const request = (): void => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  update();
}

function setupClock(): void {
  const time = document.querySelector<HTMLElement>('[data-clock] time');
  if (!time) return;
  const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', hour: '2-digit', minute: '2-digit' });
  const update = (): void => {
    time.textContent = format.format(new Date());
  };
  update();
  window.setInterval(update, 30_000);
}

function setupCounters(): void {
  const targets = [...document.querySelectorAll<HTMLElement>('.metrics dd')];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const node = entry.target as HTMLElement;
        const match = /^(\D*)(\d+)(\D*)$/.exec(node.textContent ?? '');
        if (!match) continue;
        const [, before = '', digits = '0', after = ''] = match;
        const end = Number(digits);
        const counter = { value: end > 1000 ? end - 12 : 0 };
        gsap.to(counter, {
          value: end,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => {
            node.textContent = `${before}${Math.round(counter.value)}${after}`;
          },
        });
      }
    },
    { threshold: 0.6 },
  );
  targets.forEach((target) => observer.observe(target));
}

function setupCursor(): void {
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.append(cursor);
  const moveX = gsap.quickTo(cursor, 'x', { duration: 0.28, ease: 'power3.out' });
  const moveY = gsap.quickTo(cursor, 'y', { duration: 0.28, ease: 'power3.out' });
  window.addEventListener(
    'pointermove',
    (event) => {
      cursor.classList.add('is-on');
      moveX(event.clientX);
      moveY(event.clientY);
      const target = event.target instanceof Element ? event.target : null;
      cursor.classList.toggle('is-active', Boolean(target?.closest('a, button, summary, label, [data-shot], input, textarea')));
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
}

export function setupDetails(reducedMotion: boolean): void {
  setupProgress();
  setupClock();
  if (reducedMotion) return;
  setupCounters();
  if (matchMedia('(pointer: fine)').matches) setupCursor();
}
