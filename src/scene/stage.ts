import { HalfFloatType, Material, Mesh, MathUtils, PerspectiveCamera, Scene, Vector2, WebGLRenderTarget, WebGLRenderer } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { SceneState } from '../ui/motion';
import { createCore } from './core';
import { createEmbers } from './embers';
import { VOID } from './palette';
import { BOT_WIDTH, VISOR_HEIGHT, createBot } from './bot';

interface StageOptions {
  canvas: HTMLCanvasElement;
  slot: HTMLElement;
  state: SceneState;
  reducedMotion: boolean;
}

export interface Stage {
  requestFrame: () => void;
  dispose: () => void;
}

const CAMERA_DISTANCE = 10;
const FIELD_OF_VIEW = 35;
const SLOW_FRAME = 1 / 45;
const SAMPLE_FRAMES = 60;
const DIVE_SCALE = 7.4;

export function createStage({ canvas, slot, state, reducedMotion }: StageOptions): Stage {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });

  const scene = new Scene();
  scene.background = VOID;
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 60);
  const compact = matchMedia('(max-width: 900px)').matches;
  const core = createCore();
  const embers = createEmbers(compact ? 300 : 600);
  const bot = createBot();
  const reading = document.querySelector<HTMLElement>('#about');
  scene.add(core.group, embers.points, bot.group);

  const target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: compact ? 2 : 4 });
  const composer = new EffectComposer(renderer, target);
  const bloom = new UnrealBloomPass(new Vector2(1, 1), 0.42, 0.4, 0.62);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const viewHeight = 2 * CAMERA_DISTANCE * Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2));
  const pointer = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };
  const layout = { width: 1, height: 1, unit: 1 };
  let pixelRatio = Math.min(devicePixelRatio, 1.5);
  let time = 0;
  let previous = 0;
  let frameId = 0;
  let samples = 0;
  let sampleTime = 0;

  function resize(): void {
    layout.width = canvas.clientWidth;
    layout.height = canvas.clientHeight;
    layout.unit = viewHeight / layout.height;
    camera.aspect = layout.width / layout.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(layout.width, layout.height, false);
    composer.setPixelRatio(pixelRatio);
    composer.setSize(layout.width, layout.height);
    requestFrame();
  }

  function adaptQuality(delta: number): void {
    samples += 1;
    sampleTime += delta;
    if (samples < SAMPLE_FRAMES) return;
    const average = sampleTime / samples;
    samples = 0;
    sampleTime = 0;
    if (average < SLOW_FRAME) return;
    if (pixelRatio > 1) {
      pixelRatio = 1;
      resize();
    } else if (bloom.enabled) {
      bloom.enabled = false;
    }
  }

  function draw(delta: number): void {
    const { explode, dissolve, pulse, angle, centered } = state;
    const ease = 1 - Math.exp(-delta * 5);
    const idle = reducedMotion ? 0 : Math.sin(time * 0.5) * 0.16;
    tilt.x += (pointer.x + idle - tilt.x) * ease;
    tilt.y += (pointer.y + idle * 0.5 - tilt.y) * ease;

    const bounds = slot.getBoundingClientRect();
    const x = (bounds.left + bounds.width / 2 - layout.width / 2) * layout.unit;
    const y = (layout.height / 2 - bounds.top - bounds.height / 2) * layout.unit;
    const scale = Math.max((bounds.width * layout.unit) / BOT_WIDTH, 0.01);
    const dive = reducedMotion ? 0 : state.dive;
    const zoom = scale * Math.pow(DIVE_SCALE / scale, dive);
    const calm = 1 - dive;
    bot.group.visible = bounds.bottom > 0 && bounds.top < layout.height;
    bot.group.position.set(x * calm, MathUtils.lerp(y, -VISOR_HEIGHT * zoom, dive), 0);
    bot.group.scale.setScalar(zoom);
    if (bot.group.visible) bot.update(time, tilt.x * calm, tilt.y * calm, dive);
    const afterHero = MathUtils.clamp(-bounds.bottom / (layout.height * 0.6), 0, 1);
    const text = reading?.getBoundingClientRect();
    const overText = text ? MathUtils.clamp((Math.min(text.bottom, layout.height) - Math.max(text.top, 0)) / (layout.height * 0.6), 0, 1) : 0;
    const coreLight = MathUtils.lerp(1, afterHero, dive) * MathUtils.lerp(1, 0.3, overText);

    const fade = reducedMotion ? MathUtils.clamp(scrollY / layout.height, 0, 1) : centered;
    const drift = reducedMotion ? 0 : centered;
    const depth = scale * 3.4 + 1;
    const perspective = (CAMERA_DISTANCE + depth) / CAMERA_DISTANCE;
    core.group.position.set(
      MathUtils.lerp(x * perspective, 0, drift),
      MathUtils.lerp(y * perspective, 0, drift),
      MathUtils.lerp(-depth, -3.2, drift),
    );
    core.group.scale.setScalar(MathUtils.lerp(scale * perspective * 1.12, compact ? 0.8 : 1.45, drift));
    core.group.rotation.set(time * 0.06 + angle * 0.7, time * 0.1 + angle * 1.4, 0);
    core.update({ time, explode, dissolve, pulse, brightness: MathUtils.lerp(0.6, compact ? 0.2 : 0.27, fade) * coreLight });

    embers.points.position.copy(core.group.position);
    embers.update(time, dissolve, pixelRatio, camera.aspect);

    const swing = Math.sin(angle * Math.PI) * 1.6 * centered;
    camera.position.set(swing, swing * 0.35, CAMERA_DISTANCE);
    camera.lookAt(0, 0, 0);
    composer.render(delta);
  }

  function tick(now: number): void {
    const delta = MathUtils.clamp((now - previous) / 1000, 0, 0.1);
    previous = now;
    time += delta;
    adaptQuality(delta);
    draw(delta);
    frameId = requestAnimationFrame(tick);
  }

  function requestFrame(): void {
    if (!reducedMotion || frameId) return;
    frameId = requestAnimationFrame(() => {
      frameId = 0;
      draw(0);
    });
  }

  function start(): void {
    if (reducedMotion) {
      requestFrame();
      return;
    }
    if (frameId || document.hidden) return;
    previous = performance.now();
    samples = 0;
    sampleTime = 0;
    frameId = requestAnimationFrame(tick);
  }

  function stop(): void {
    cancelAnimationFrame(frameId);
    frameId = 0;
  }

  const onVisibility = (): void => (document.hidden ? stop() : start());
  const onPointer = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;
    pointer.x = (event.clientX / layout.width) * 2 - 1;
    pointer.y = 1 - (event.clientY / layout.height) * 2;
  };
  const onLost = (event: Event): void => {
    event.preventDefault();
    stop();
    document.documentElement.classList.remove('has-scene');
  };
  const onRestored = (): void => {
    document.documentElement.classList.add('has-scene');
    resize();
    start();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(slot);
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);
  if (!reducedMotion) window.addEventListener('pointermove', onPointer, { passive: true });

  resize();
  draw(0);
  start();

  return {
    requestFrame,
    dispose() {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      scene.traverse((object) => {
        if (!('geometry' in object) || !('material' in object)) return;
        const { geometry, material } = object as Mesh;
        geometry.dispose();
        for (const item of [material].flat() as Material[]) {
          item.dispose();
        }
      });
      bloom.dispose();
      target.dispose();
      composer.dispose();
      renderer.dispose();
    },
  };
}
