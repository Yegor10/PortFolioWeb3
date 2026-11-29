import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export interface SceneState {
  explode: number;
  dissolve: number;
  pulse: number;
  angle: number;
  centered: number;
}

interface Motion {
  state: SceneState;
  onScroll: (callback: () => void) => void;
}

function setupSmoothScroll(): void {
  const lenis = new Lenis({ lerp: 0.12, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function setupSceneTimeline(state: SceneState): void {
  gsap
    .timeline({
      defaults: { ease: 'sine.inOut' },
      scrollTrigger: { trigger: '#main', start: 'top top', end: 'bottom bottom', scrub: 0.6 },
    })
    .to(state, { centered: 1, duration: 0.22 }, 0.04)
    .to(state, { explode: 1, duration: 0.25 }, 0.18)
    .to(state, { pulse: 1, duration: 0.15 }, 0.28)
    .to(state, { angle: 1, duration: 0.42 }, 0.28)
    .to(state, { dissolve: 1, duration: 0.22 }, 0.7)
    .to(state, { pulse: 0, duration: 0.15 }, 0.7)
    .to({}, { duration: 0.08 }, 0.92);
}

function setupEntrances(): void {
  gsap.from('.hero-copy > *', { opacity: 0, y: 24, duration: 0.8, stagger: 0.09, ease: 'power3.out', clearProps: 'opacity,transform' });
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    gsap.from(group.children, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.06,
      ease: 'power2.out',
      clearProps: 'opacity,transform',
      scrollTrigger: { trigger: group, start: 'top 88%', once: true },
    });
  });
}

export function setupMotion(reducedMotion: boolean): Motion {
  gsap.registerPlugin(ScrollTrigger);
  const state: SceneState = { explode: 0, dissolve: 0, pulse: 0, angle: 0, centered: 0 };

  if (!reducedMotion) {
    setupSmoothScroll();
    setupSceneTimeline(state);
    setupEntrances();
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
    document.querySelectorAll('.story').forEach((story) => story.addEventListener('toggle', () => ScrollTrigger.refresh()));
  }

  return {
    state,
    onScroll: (callback) => window.addEventListener('scroll', callback, { passive: true }),
  };
}
