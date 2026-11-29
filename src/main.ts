import '@fontsource-variable/syne';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './styles/main.css';
import { setupCopy } from './ui/copy';
import { setupInteractions } from './ui/interactions';
import { setupMotion } from './ui/motion';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

setupCopy();
setupInteractions(reducedMotion);
const { state, onScroll } = setupMotion(reducedMotion);

async function startScene(): Promise<void> {
  const canvas = document.querySelector<HTMLCanvasElement>('#scene');
  const slot = document.querySelector<HTMLElement>('.portrait');
  const photoUrl = slot?.querySelector('img')?.src;
  if (!canvas || !slot || !photoUrl) return;
  try {
    const { createStage } = await import('./scene/stage');
    const stage = await createStage({ canvas, slot, photoUrl, state, reducedMotion });
    onScroll(stage.requestFrame);
    document.documentElement.classList.add('has-scene');
    import.meta.hot?.dispose(stage.dispose);
  } catch {
    canvas.remove();
    document.documentElement.classList.remove('has-scene');
  }
}

void startScene();
