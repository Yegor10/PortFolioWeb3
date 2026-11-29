import {
  BoxGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PlaneGeometry,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  TorusKnotGeometry,
  type BufferGeometry,
  type Texture,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { NEON, OBSIDIAN, SOLAR, glow } from './palette';

export const CARD_WIDTH = 2.58;
export const CARD_HEIGHT = 3;
const PHOTO_ASPECT = 918 / 944;

export interface PhotoCard {
  group: Group;
  update: (time: number, tiltX: number, tiltY: number) => void;
}

function bar(width: number, height: number, x: number, y: number): BufferGeometry {
  return new BoxGeometry(width, height, 0.02).translate(x, y, 0);
}

function buildFrame(width: number, height: number, thickness: number): BufferGeometry {
  return mergeGeometries([
    bar(width, thickness, 0, height / 2),
    bar(width, thickness, 0, -height / 2),
    bar(thickness, height, -width / 2, 0),
    bar(thickness, height, width / 2, 0),
  ]);
}

function buildBrackets(width: number, height: number, arm: number, thickness: number): BufferGeometry {
  const corners = [-1, 1].flatMap((x) => [-1, 1].map((y) => [x, y] as const));
  return mergeGeometries(
    corners.flatMap(([x, y]) => [
      bar(arm, thickness, x * (width / 2 - arm / 2), (y * height) / 2),
      bar(thickness, arm, (x * width) / 2, y * (height / 2 - arm / 2)),
    ]),
  );
}

function createBackdrop(): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { uBase: { value: OBSIDIAN }, uNeon: { value: NEON } },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uBase;
      uniform vec3 uNeon;
      varying vec2 vUv;
      void main() {
        vec2 cell = abs(fract(vUv * vec2(12.0, 14.0) - 0.5) - 0.5) / fwidth(vUv * vec2(12.0, 14.0));
        float line = 1.0 - min(min(cell.x, cell.y), 1.0);
        float halo = exp(-dot(vUv - vec2(0.5, 0.48), vUv - vec2(0.5, 0.48)) * 7.0);
        gl_FragColor = vec4(uBase + uNeon * (halo * 0.16 + line * 0.06), 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}

function createPortrait(map: Texture): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uTime: { value: 0 },
      uNeon: { value: NEON },
      uSolar: { value: SOLAR },
      uTilt: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec2 head = (uv - vec2(0.49, 0.52)) / vec2(0.42, 0.46);
        vec2 face = (uv - vec2(0.48, 0.45)) / vec2(0.2, 0.28);
        float depth = exp(-dot(head, head) * 1.4) * 0.34 + exp(-dot(face, face) * 1.2) * 0.16;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0.0, 0.0, depth), 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uNeon;
      uniform vec3 uSolar;
      uniform float uTime;
      uniform float uTilt;
      varying vec2 vUv;
      void main() {
        vec4 photo = texture2D(uMap, vUv);
        float luma = dot(photo.rgb, vec3(0.2126, 0.7152, 0.0722));
        vec3 warm = photo.rgb * vec3(1.32, 1.0, 0.8);
        vec3 duotone = mix(vec3(0.004, 0.003, 0.004), uSolar, pow(luma, 0.85)) + luma * luma * 0.35;
        vec3 color = mix(warm, duotone, 0.3) * 1.25;
        float side = texture2D(uMap, vUv + vec2(0.016, 0.004)).a;
        float other = texture2D(uMap, vUv - vec2(0.016, -0.004)).a;
        float rimRight = photo.a * (1.0 - side) * (0.55 + uTilt * 0.45);
        float rimLeft = photo.a * (1.0 - other) * (0.55 - uTilt * 0.45);
        color += uNeon * (rimRight + rimLeft) * 0.7;
        float sweep = fract(uTime * 0.12) * 1.6 - 0.3;
        color += uNeon * smoothstep(0.012, 0.0, abs(vUv.y - sweep)) * 0.16 * photo.a;
        color = min(color, vec3(0.78, 0.6, 0.5));
        float base = smoothstep(0.0, 0.16, vUv.y);
        gl_FragColor = vec4(color * mix(0.25, 1.0, base), photo.a);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
}

function wireframe(geometry: BufferGeometry, strength: number): Mesh {
  return new Mesh(geometry, new MeshBasicMaterial({ color: glow(NEON, strength), wireframe: true, toneMapped: false }));
}

export async function createPhotoCard(photoUrl: string): Promise<PhotoCard> {
  const map = await new TextureLoader().loadAsync(photoUrl);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;

  const group = new Group();
  const panel = new Group();
  const backdrop = new Mesh(new PlaneGeometry(CARD_WIDTH, CARD_HEIGHT), createBackdrop());
  backdrop.position.z = -0.22;

  const portraitMaterial = createPortrait(map);
  const portraitHeight = CARD_WIDTH / PHOTO_ASPECT;
  const portrait = new Mesh(new PlaneGeometry(CARD_WIDTH, portraitHeight, 48, 48), portraitMaterial);
  portrait.position.y = (portraitHeight - CARD_HEIGHT) / 2;
  portrait.renderOrder = 2;

  const frame = new Mesh(
    buildFrame(CARD_WIDTH, CARD_HEIGHT, 0.014),
    new MeshBasicMaterial({ color: glow(NEON, 2.6), toneMapped: false }),
  );
  frame.position.z = 0.05;

  const brackets = new Mesh(
    buildBrackets(CARD_WIDTH + 0.22, CARD_HEIGHT + 0.22, 0.36, 0.022),
    new MeshBasicMaterial({ color: glow(SOLAR, 1.15), toneMapped: false }),
  );
  brackets.position.z = 0.3;
  panel.add(backdrop, portrait, frame, brackets);

  const orbiters = [
    { mesh: wireframe(new IcosahedronGeometry(0.26, 0), 2.2), radius: 1.95, height: 1.45, speed: 0.34, phase: 0.4 },
    { mesh: wireframe(new TorusKnotGeometry(0.17, 0.05, 36, 3), 1.2), radius: 1.75, height: -1.5, speed: -0.28, phase: 2.6 },
    { mesh: wireframe(new OctahedronGeometry(0.15, 0), 2.2), radius: 2.05, height: 0.1, speed: 0.42, phase: 4.4 },
  ];
  group.add(panel, ...orbiters.map((orbiter) => orbiter.mesh));

  return {
    group,
    update(time, tiltX, tiltY) {
      panel.rotation.set(-tiltY * 0.2, tiltX * 0.34, 0);
      portraitMaterial.uniforms.uTime!.value = time;
      portraitMaterial.uniforms.uTilt!.value = tiltX;
      for (const { mesh, radius, height, speed, phase } of orbiters) {
        const angle = time * speed + phase;
        mesh.position.set(
          Math.cos(angle) * radius + tiltX * 0.25,
          height + Math.sin(angle * 1.3) * 0.22 + tiltY * 0.2,
          Math.sin(angle) * 0.4 - 0.75,
        );
        mesh.rotation.set(time * 0.5 + phase, time * 0.4, 0);
      }
    },
  };
}
