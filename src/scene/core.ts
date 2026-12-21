import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  ShaderMaterial,
  type IUniform,
} from 'three';
import { NEON, SOLAR, glow } from './palette';

const RADIUS = 1.5;
const SEGMENTS = 56;
const PARALLELS = 9;
const MERIDIANS = 8;

type Point = [number, number, number];

function buildGlobe(): BufferGeometry {
  const position: number[] = [];
  const seed: number[] = [];
  const kind: number[] = [];
  const loop = (at: (angle: number) => Point, loopSeed: number, loopKind: number): void => {
    for (let step = 0; step < SEGMENTS; step += 1) {
      for (const offset of [0, 1]) {
        position.push(...at(((step + offset) / SEGMENTS) * Math.PI * 2));
        seed.push(loopSeed);
        kind.push(loopKind);
      }
    }
  };

  for (let index = 0; index < PARALLELS; index += 1) {
    const latitude = ((index + 1) / (PARALLELS + 1) - 0.5) * Math.PI;
    const y = Math.sin(latitude) * RADIUS;
    const ring = Math.cos(latitude) * RADIUS;
    loop((angle) => [Math.cos(angle) * ring, y, Math.sin(angle) * ring], index / (PARALLELS - 1), 0);
  }
  for (let index = 0; index < MERIDIANS; index += 1) {
    const turn = (index / MERIDIANS) * Math.PI;
    loop(
      (angle) => [Math.sin(angle) * Math.cos(turn) * RADIUS, Math.cos(angle) * RADIUS, Math.sin(angle) * Math.sin(turn) * RADIUS],
      index / (MERIDIANS - 1),
      1,
    );
  }
  for (const [index, tilt] of [0.5, -0.9].entries()) {
    const orbit = RADIUS * (1.32 + index * 0.2);
    loop(
      (angle) => [Math.cos(angle) * orbit, Math.sin(angle) * Math.sin(tilt) * orbit, Math.sin(angle) * Math.cos(tilt) * orbit],
      index,
      2,
    );
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(position, 3));
  geometry.setAttribute('aSeed', new Float32BufferAttribute(seed, 1));
  geometry.setAttribute('aKind', new Float32BufferAttribute(kind, 1));
  return geometry;
}

export interface CoreFrame {
  time: number;
  explode: number;
  dissolve: number;
  pulse: number;
  brightness: number;
}

export interface Core {
  group: Group;
  update: (frame: CoreFrame) => void;
}

export function createCore(): Core {
  const group = new Group();
  const uniforms: Record<string, IUniform> = {
    uExplode: { value: 0 },
    uDissolve: { value: 0 },
    uTime: { value: 0 },
    uBrightness: { value: 1 },
    uNeon: { value: NEON },
  };

  const globeMaterial = new ShaderMaterial({
    uniforms,
    vertexShader: `
      attribute float aSeed;
      attribute float aKind;
      uniform float uExplode;
      uniform float uDissolve;
      uniform float uTime;
      varying float vFront;
      vec2 turn(vec2 point, float angle) {
        float s = sin(angle);
        float c = cos(angle);
        return vec2(c * point.x - s * point.y, s * point.x + c * point.y);
      }
      void main() {
        vec3 point = position;
        float side = aSeed - 0.5;
        if (aKind < 0.5) {
          point.xz = turn(point.xz, side * (uExplode * 2.6 + uTime * 0.22));
          point.xz *= 1.0 + uExplode * 0.3;
          point.y *= 1.0 + uExplode * 0.9;
        } else if (aKind < 1.5) {
          point.xz = turn(point.xz, side * uExplode * 0.8 - uTime * 0.05);
          point *= 1.0 - uExplode * 0.42;
        } else {
          point.xy = turn(point.xy, uTime * 0.12 * (1.0 - aSeed * 2.0));
          point *= 1.0 + uExplode * 0.35;
        }
        point *= 1.0 - uDissolve;
        vec4 view = modelViewMatrix * vec4(point, 1.0);
        vec4 origin = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(modelViewMatrix[0].xyz) * ${RADIUS.toFixed(1)};
        vFront = smoothstep(-1.2, 1.2, (view.z - origin.z) / size);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      uniform vec3 uNeon;
      uniform float uBrightness;
      uniform float uDissolve;
      varying float vFront;
      void main() {
        float light = mix(0.16, 1.0, vFront) * (1.0 - uDissolve);
        gl_FragColor = vec4(uNeon * 1.5 * uBrightness * light, 1.0);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });

  const heartColor = glow(SOLAR, 1.5);
  const heartMaterial = new MeshBasicMaterial({ color: heartColor, toneMapped: false });
  const heart = new Mesh(new OctahedronGeometry(0.36, 0), heartMaterial);
  const globe = new LineSegments(buildGlobe(), globeMaterial);
  globe.frustumCulled = false;
  group.add(globe, heart);

  return {
    group,
    update({ time, explode, dissolve, pulse, brightness }) {
      group.visible = brightness > 0.004 && dissolve < 0.995;
      if (!group.visible) return;
      uniforms.uExplode!.value = explode;
      uniforms.uDissolve!.value = dissolve;
      uniforms.uTime!.value = time;
      uniforms.uBrightness!.value = brightness;
      const beat = 1 + Math.sin(time * 2.2) * 0.12 * pulse;
      heart.scale.setScalar(beat * Math.max(1 - dissolve, 0.0001));
      heart.rotation.set(time * 0.4, time * 0.6, 0);
      heartMaterial.color.copy(heartColor).multiplyScalar(brightness);
    },
  };
}
