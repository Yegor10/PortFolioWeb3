import {
  BackSide,
  Color,
  Mesh,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  type WebGLRenderer,
  type WebGLRenderTarget,
} from 'three';
import { EMBER, NEON, SOFTBOX, VOID, glow } from './palette';

interface Lamp {
  at: [number, number, number];
  size: [number, number];
  color: Color;
  /** Share of the panel that fades out towards its border. */
  feather: number;
}

const LAMPS: Lamp[] = [
  // Tall key softbox on the left and its narrow counterpart on the right.
  { at: [-6, 2.2, 3.6], size: [2.6, 7], color: glow(SOFTBOX, 10), feather: 0.35 },
  { at: [6.4, 1.4, 2.6], size: [0.8, 7.5], color: glow(SOFTBOX, 9), feather: 0.4 },
  // Overhead bank, slightly behind the robot, draws the line along the top of the head.
  { at: [0, 7, -0.6], size: [9, 2.6], color: glow(SOFTBOX, 11), feather: 0.4 },
  // Low intensity card above the camera, seen only as a gradient in the visor glass.
  { at: [-1.5, 5.4, 7], size: [7, 1.6], color: glow(SOFTBOX, 1.6), feather: 0.6 },
  // Red rims from behind.
  { at: [-6, 0.4, -4.4], size: [1.8, 8], color: glow(NEON, 6), feather: 0.4 },
  { at: [6, 0, -3.6], size: [2.4, 8], color: glow(NEON, 7), feather: 0.4 },
  { at: [0, -6.5, 1], size: [8, 4], color: glow(EMBER, 1.4), feather: 0.8 },
];

/** Renders a small light scene into a prefiltered reflection map. The caller owns the target. */
export function createStudio(renderer: WebGLRenderer): WebGLRenderTarget {
  const scene = new Scene();
  const room = new Mesh(
    new SphereGeometry(12, 32, 16),
    new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      uniforms: { uFloor: { value: VOID }, uCeiling: { value: glow(SOFTBOX, 0.12) } },
      vertexShader: `
        varying float vHeight;
        void main() {
          vHeight = normalize(position).y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uFloor;
        uniform vec3 uCeiling;
        varying float vHeight;
        void main() {
          gl_FragColor = vec4(mix(uFloor, uCeiling, smoothstep(-0.3, 1.0, vHeight)), 1.0);
        }
      `,
    }),
  );
  scene.add(room);

  const panel = new PlaneGeometry(1, 1);
  const materials = LAMPS.map(({ at, size, color, feather }) => {
    const material = new ShaderMaterial({
      uniforms: { uColor: { value: color }, uFeather: { value: feather } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uFeather;
        varying vec2 vUv;
        void main() {
          vec2 border = smoothstep(0.0, uFeather * 0.5, 0.5 - abs(vUv - 0.5));
          gl_FragColor = vec4(uColor, border.x * border.y);
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    const lamp = new Mesh(panel, material);
    lamp.position.set(...at);
    lamp.scale.set(...size, 1);
    lamp.lookAt(new Vector3());
    scene.add(lamp);
    return material;
  });

  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(scene, 0.012, 0.1, 30);
  generator.dispose();
  panel.dispose();
  materials.forEach((material) => material.dispose());
  room.geometry.dispose();
  room.material.dispose();
  return target;
}
