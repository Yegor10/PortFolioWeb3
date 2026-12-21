import '@fontsource-variable/onest/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/jetbrains-mono';
import './styles/site.css';
import { setupCopy } from './ui/copy';
import { setupDarkroom } from './ui/darkroom';
import { setupDetails } from './ui/details';
import { setupInteractions } from './ui/interactions';
import { setupMotion } from './ui/motion';
import { setupOrder } from './ui/order';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

setupCopy();
setupDarkroom();
setupOrder();
setupDetails(reducedMotion);
setupInteractions(reducedMotion);
const { state, onScroll } = setupMotion(reducedMotion);

async function startScene(): Promise<void> {
  const canvas = document.querySelector<HTMLCanvasElement>('#scene');
  const slot = document.querySelector<HTMLElement>('.model');
  if (!canvas || !slot) return;
  try {
    const { createStage } = await import('./scene/stage');
    const stage = createStage({ canvas, slot, state, reducedMotion });
    onScroll(stage.requestFrame);
    document.documentElement.classList.add('has-scene');
    import.meta.hot?.dispose(stage.dispose);
  } catch {
    canvas.remove();
    document.documentElement.classList.remove('has-scene');
  }
}

void startScene();
