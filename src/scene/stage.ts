import {
  HalfFloatType,
  Material,
  MathUtils,
  Mesh,
  PerspectiveCamera,
  Scene,
  Vector2,
  WebGLRenderTarget,
  WebGLRenderer,
} from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { SceneState } from '../ui/motion';
import { BOT_WIDTH, VISOR, VISOR_CENTER, createBot } from './bot';
import { createCore } from './core';
import { createEmbers } from './embers';
import { createGrade } from './grade';
import { createMood } from './mood';
import { VOID } from './palette';
import { createStudio } from './studio';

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
const HALF_VIEW = Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2));
const SLOW_FRAME = 1 / 45;
const SAMPLE_FRAMES = 60;
/** Share of the visor that is still visible at the end of the flight. */
const DIVE_CROP = 0.66;
/** From here on the visor is pure black and the robot no longer has to be drawn. */
const DIVE_DONE = 0.985;
/** The display is dark by now, so the glow fades out and its passes are skipped. */
const GLOW_END = 0.8;
const GLOW = 0.24;
const QUIET_FRAME = 1 / 30;
const LIGHTS_ON = 1.7;

export function createStage({ canvas, slot, state, reducedMotion }: StageOptions): Stage {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });

  const scene = new Scene();
  scene.background = VOID;
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.05, 60);
  const compact = matchMedia('(max-width: 900px)').matches;
  const core = createCore(compact ? 420 : 900);
  const embers = createEmbers(compact ? 220 : 480);
  const bot = createBot();
  const { mood, update: updateMood } = createMood();
  scene.add(core.group, embers.points, bot.group);
  let studio = createStudio(renderer);
  bot.setStudio(studio.texture);

  let pixelRatio = Math.min(devicePixelRatio, 1.5);
  // Dense screens hide edges well enough with fewer samples.
  const target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: compact || pixelRatio > 1.25 ? 2 : 4 });
  const composer = new EffectComposer(renderer, target);
  const view = new RenderPass(scene, camera);
  const bloom = new UnrealBloomPass(new Vector2(1, 1), GLOW, 0.5, 0.8);
  const grade = createGrade();
  composer.addPass(view);
  composer.addPass(bloom);
  composer.addPass(grade);

  const viewHeight = 2 * CAMERA_DISTANCE * HALF_VIEW;
  const pointer = { x: 0, y: 0, movedAt: -Infinity };
  const layout = { width: 1, height: 1, unit: 1 };
  let time = 0;
  let previous = 0;
  let frameId = 0;
  let samples = 0;
  let sampleTime = 0;
  let quietTime = 0;
  let power = reducedMotion ? 1 : 0;
  let glowAllowed = true;
  let ready = false;
  let disposed = false;
  let drawn = '';

  function resize(): void {
    layout.width = Math.max(canvas.clientWidth, 1);
    layout.height = Math.max(canvas.clientHeight, 1);
    layout.unit = viewHeight / layout.height;
    camera.aspect = layout.width / layout.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(layout.width, layout.height, false);
    composer.setPixelRatio(pixelRatio);
    composer.setSize(layout.width, layout.height);
    // Bloom is blurred anyway: half resolution looks the same and costs a quarter.
    bloom.setSize((layout.width * pixelRatio) / 2, (layout.height * pixelRatio) / 2);
    drawn = '';
    if (reducedMotion) requestFrame();
    else if (ready && !document.hidden) draw(0);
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
    } else {
      glowAllowed = false;
    }
  }

  /** Places the robot in its slot and, while diving, flies its visor towards the camera. */
  function poseBot(bounds: DOMRect, dive: number, delta: number): void {
    const left = bounds.left + bounds.width / 2;
    const top = bounds.top + bounds.height / 2;
    const scale = Math.max((bounds.width * layout.unit) / BOT_WIDTH, 0.01);
    const x = (left - layout.width / 2) * layout.unit;
    const y = (layout.height / 2 - top) * layout.unit;

    // Distance from the camera to the visor shrinks at a constant ratio, which reads as constant speed.
    const from = CAMERA_DISTANCE - VISOR_CENTER.z * scale;
    const until = (Math.min(VISOR.y, VISOR.x / camera.aspect) * DIVE_CROP * scale) / HALF_VIEW;
    const distance = from * (until / from) ** dive;
    const settle = MathUtils.smoothstep(dive, 0, 0.62);
    const reach = (distance / from) * (1 - settle);
    const visorY = y + VISOR_CENTER.y * scale;
    bot.group.scale.setScalar(scale);
    bot.group.position.set(x * reach, visorY * reach - VISOR_CENTER.y * scale, CAMERA_DISTANCE - distance - VISOR_CENTER.z * scale);

    const reachX = Math.max(layout.width * 0.4, 1);
    updateMood(time, delta, {
      x: MathUtils.clamp((pointer.x - left) / reachX, -1, 1),
      y: MathUtils.clamp((top - bounds.height * 0.15 - pointer.y) / (layout.height * 0.5), -1, 1),
      idle: time - pointer.movedAt,
      near:
        Math.abs(pointer.x - left) < bounds.width * 0.38 && Math.abs(pointer.y - (top - bounds.height * 0.15)) < bounds.height * 0.24,
    });
    bot.update({ time, mood, dive, power: MathUtils.smoothstep(power, 0, 1), facing: -Math.atan2(x, from) * (1 - settle) });
  }

  function draw(delta: number): void {
    const { explode, dissolve, pulse, angle, centered } = state;
    const dive = reducedMotion ? 0 : MathUtils.clamp(state.dive, 0, 1);
    const bounds = slot.getBoundingClientRect();
    const showBot = bounds.bottom > 0 && bounds.top < layout.height && dive < DIVE_DONE;
    // The sphere waits until the hero has left the screen.
    const afterHero = MathUtils.clamp(-bounds.bottom / (layout.height * 0.6), 0, 1);
    const brightness = afterHero * (compact ? 0.5 : 0.75);
    const dust = reducedMotion ? 0 : dissolve;

    bot.group.visible = showBot;
    if (showBot) {
      power = Math.min(power + delta / LIGHTS_ON, 1);
      poseBot(bounds, dive, delta);
    } else {
      quietTime += delta;
      const still = reducedMotion || (brightness === 0 && dust < 0.001);
      const signature = `${still} ${still ? brightness : time}`;
      if (signature === drawn || (!still && drawn && quietTime < QUIET_FRAME * 0.9)) return;
      drawn = signature;
      quietTime = 0;
    }

    const swing = showBot ? 0 : Math.sin(angle * Math.PI) * 1.2 * centered;
    camera.position.set(swing, swing * 0.3, CAMERA_DISTANCE);
    camera.lookAt(0, 0, 0);
    core.group.position.set(0, 0, -3.2);
    core.group.scale.setScalar(compact ? 0.8 : 1.45);
    core.group.rotation.set(angle * 0.7, time * 0.03 + angle * 1.4, 0);
    core.update({ time, explode, dissolve: dust, pulse, brightness, pixelRatio });
    embers.points.position.copy(core.group.position);
    embers.update(time, showBot ? 0 : dust, pixelRatio, camera.aspect);

    if (showBot) {
      drawn = '';
      bloom.strength = GLOW * (1 - MathUtils.smoothstep(dive, 0.65, GLOW_END));
      bloom.enabled = glowAllowed && dive < GLOW_END;
      composer.render(delta);
    } else {
      // Without the robot there is nothing to bloom or grade: draw a few points straight to the page.
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    }
  }

  function tick(now: number): void {
    const delta = MathUtils.clamp((now - previous) / 1000, 0, 0.1);
    previous = now;
    time += delta;
    if (bot.group.visible) adaptQuality(delta);
    draw(delta);
    frameId = requestAnimationFrame(tick);
  }

  function requestFrame(): void {
    if (!reducedMotion || !ready || frameId) return;
    frameId = requestAnimationFrame(() => {
      frameId = 0;
      draw(0);
    });
  }

  function start(): void {
    if (!ready) return;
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
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.movedAt = time;
  };
  const onLost = (event: Event): void => {
    event.preventDefault();
    stop();
    studio.dispose();
    document.documentElement.classList.remove('has-scene');
  };
  const onRestored = (): void => {
    // Render targets come back empty, so the reflections have to be rendered again.
    studio = createStudio(renderer);
    bot.setStudio(studio.texture);
    document.documentElement.classList.add('has-scene');
    ready = true;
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
  renderer.setRenderTarget(null);
  renderer.render(new Scene(), camera);
  // Compile for the composer's target without blocking the page, then switch the studio lights on.
  renderer.setRenderTarget(target);
  const compiled = renderer.compileAsync(scene, camera);
  renderer.setRenderTarget(null);
  void compiled.then(() => {
    if (disposed) return;
    ready = true;
    start();
  });

  return {
    requestFrame,
    dispose() {
      disposed = true;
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
      studio.dispose();
      view.dispose();
      bloom.dispose();
      grade.dispose();
      target.dispose();
      composer.dispose();
      renderer.dispose();
    },
  };
}
