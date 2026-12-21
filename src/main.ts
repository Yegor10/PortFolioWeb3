import '@fontsource-variable/onest/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/jetbrains-mono';
import './styles/site.css';
import { setupClips } from './ui/clips';
import { setupCopy } from './ui/copy';
import { setupInteractions } from './ui/interactions';
import { setupLights } from './ui/lights';
import { setupMotion } from './ui/motion';
import { setupOrder } from './ui/order';
import { setupRunner } from './ui/runner';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

setupCopy();
setupLights();
setupOrder();
setupRunner(reducedMotion);
if (!reducedMotion) setupClips();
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
