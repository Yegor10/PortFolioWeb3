import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  PlaneGeometry,
  Points,
  ShaderMaterial,
  type IUniform,
} from 'three';
import { EMBER, NEON } from './palette';

const RADIUS = 1.5;

export interface CoreFrame {
  time: number;
  explode: number;
  dissolve: number;
  pulse: number;
  brightness: number;
  pixelRatio: number;
}

export interface Core {
  group: Group;
  update: (frame: CoreFrame) => void;
}

/** A calm sphere of fine points behind the page. It opens into layers and carries a dim pulsing core. */
export function createCore(count: number): Core {
  const position: number[] = [];
  const layer: number[] = [];
  for (let index = 0; index < count; index += 1) {
    const height = 1 - (2 * (index + 0.5)) / count;
    const angle = index * 2.399963;
    const ring = Math.sqrt(1 - height * height);
    position.push(Math.cos(angle) * ring * RADIUS, height * RADIUS, Math.sin(angle) * ring * RADIUS);
    layer.push((index % 3) / 2);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(position, 3));
  geometry.setAttribute('aLayer', new Float32BufferAttribute(layer, 1));

  const uniforms: Record<string, IUniform> = {
    uExplode: { value: 0 },
    uDissolve: { value: 0 },
    uTime: { value: 0 },
    uBrightness: { value: 1 },
    uPulse: { value: 0 },
    uPixelRatio: { value: 1 },
    uNeon: { value: NEON },
    uEmber: { value: EMBER },
  };
  const flat = { transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false } as const;
  const sphere = new Points(
    geometry,
    new ShaderMaterial({
      ...flat,
      uniforms,
      vertexShader: `
        attribute float aLayer;
        uniform float uExplode;
        uniform float uDissolve;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vFront;
        void main() {
          float side = aLayer - 0.5;
          float angle = side * (uExplode * 1.8 + uTime * 0.05);
          vec3 point = position * (1.0 + uExplode * side * 0.9) * (1.0 + uDissolve * 0.5);
          point.xz = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * point.xz;
          vec4 view = modelViewMatrix * vec4(point, 1.0);
          float center = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
          vFront = smoothstep(-2.0, 2.0, view.z - center);
          gl_PointSize = (1.2 + vFront * 1.2) * uPixelRatio;
          gl_Position = projectionMatrix * view;
        }
      `,
      fragmentShader: `
        uniform vec3 uNeon;
        uniform vec3 uEmber;
        uniform float uBrightness;
        uniform float uDissolve;
        varying float vFront;
        void main() {
          float dot = 1.0 - smoothstep(0.25, 0.5, length(gl_PointCoord - 0.5));
          gl_FragColor = vec4(mix(uEmber, uNeon, vFront * 0.6), dot * uBrightness * (0.15 + 0.85 * vFront) * (1.0 - uDissolve));
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  const heart = new Mesh(
    new PlaneGeometry(1, 1),
    new ShaderMaterial({
      ...flat,
      uniforms,
      vertexShader: `
        varying vec2 vPoint;
        void main() {
          vPoint = position.xy * 2.0;
          vec4 view = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          view.xy += position.xy * 5.0;
          gl_Position = projectionMatrix * view;
        }
      `,
      fragmentShader: `
        uniform vec3 uEmber;
        uniform float uBrightness;
        uniform float uDissolve;
        uniform float uPulse;
        uniform float uTime;
        varying vec2 vPoint;
        void main() {
          float beat = 1.0 + 0.35 * sin(uTime * 1.6) * uPulse;
          float light = pow(max(1.0 - length(vPoint), 0.0), 2.5) * beat * (1.0 - uDissolve) * uBrightness;
          gl_FragColor = vec4(uEmber, light * 0.3);
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  sphere.frustumCulled = false;
  heart.frustumCulled = false;
  const group = new Group();
  group.add(sphere, heart);

  return {
    group,
    update({ time, explode, dissolve, pulse, brightness, pixelRatio }) {
      group.visible = brightness > 0.004 && dissolve < 0.995;
      uniforms.uExplode!.value = explode;
      uniforms.uDissolve!.value = dissolve;
      uniforms.uTime!.value = time;
      uniforms.uBrightness!.value = brightness;
      uniforms.uPulse!.value = pulse;
      uniforms.uPixelRatio!.value = pixelRatio;
    },
  };
}
