import { AdditiveBlending, Color, MeshPhysicalMaterial, ShaderMaterial, Vector2, type IUniform } from 'three';
import { EMBER, GRAPHITE, NEON, OBSIDIAN, RUBBER, SOLAR, STEEL, VOID } from './palette';
import type { Opening } from './shapes';

export interface Surfaces {
  shell: MeshPhysicalMaterial;
  trim: MeshPhysicalMaterial;
  rubber: MeshPhysicalMaterial;
  glass: MeshPhysicalMaterial;
  visor: {
    uLook: IUniform<Vector2>;
    uOpen: IUniform<number>;
    uJoy: IUniform<number>;
    uDive: IUniform<number>;
    uTime: IUniform<number>;
    uPower: IUniform<number>;
  };
}

const ROUNDED = `
  float roundedBox(vec2 point, vec2 size, float radius) {
    vec2 edge = abs(point) - size + radius;
    return length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0) - radius;
  }
`;

/** Adds panel seams and baked contact shading to a standard surface. */
function detail(material: MeshPhysicalMaterial, opening: Opening): MeshPhysicalMaterial {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aLocal;
        attribute float aShade;
        varying vec4 vLocal;
        varying float vShade;`,
      )
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocal = aLocal;\nvShade = aShade;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec4 vLocal;
        varying float vShade;
        ${ROUNDED}
        float groove(float distance, float width) {
          float pixel = fwidth(distance);
          // Never thinner than a pixel, and paler instead, so seams stay smooth at any size.
          float reach = max(width, pixel);
          float line = 1.0 - smoothstep(reach * 0.3, reach + pixel * 0.5, abs(distance));
          return 1.0 - line * min(width / pixel, 1.0);
        }
        float seams(vec3 point, float part) {
          float height = 1.0;
          if (part > 0.5 && part < 1.5) {
            float mask = roundedBox(point.xy, vec2(${opening.x.toFixed(3)}, ${opening.y.toFixed(3)}), ${opening.radius.toFixed(3)}) - 0.15;
            float rear = point.z + 0.06 + point.y * 0.12;
            if (rear > 0.02) height = min(height, groove(mask, 0.009));
            height = min(height, groove(rear, 0.011));
            if (point.y > 0.3 && (rear < 0.0 || mask > 0.0)) height = min(height, groove(abs(point.x) - 0.2, 0.008));
          } else if (part > 1.5 && part < 2.5) {
            float plate = roundedBox(point.xy - vec2(0.0, 0.03), vec2(0.36, 0.33), 0.16);
            if (point.z > 0.0) height = min(height, groove(plate, 0.008));
            if (point.z < 0.0 || plate > 0.0) height = min(height, groove(point.y - 0.03, 0.008));
          } else if (part > 2.5) {
            height = min(height, groove(point.y + 0.13, 0.009));
          }
          return height;
        }`,
      )
      .replace('#include <opaque_fragment>', `float seam = seams(vLocal.xyz, vLocal.w);
        outgoingLight *= vShade * mix(0.05, 1.0, seam);
        #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => 'shell-detail';
  return material;
}

function createGlass(uniforms: Surfaces['visor']): MeshPhysicalMaterial {
  const material = new MeshPhysicalMaterial({ color: VOID, roughness: 0.06, metalness: 0, ior: 1.75 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, { uNeon: { value: NEON }, uSolar: { value: SOLAR }, uEmber: { value: EMBER }, uVoid: { value: VOID } });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vPlace;\nvarying vec3 vRay;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vPlace = position;
        vRay = transpose(mat3(modelViewMatrix)) * (modelViewMatrix * vec4(position, 1.0)).xyz;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec2 uLook;
        uniform float uOpen;
        uniform float uJoy;
        uniform float uDive;
        uniform float uTime;
        uniform float uPower;
        uniform vec3 uNeon;
        uniform vec3 uSolar;
        uniform vec3 uEmber;
        uniform vec3 uVoid;
        varying vec3 vPlace;
        varying vec3 vRay;
        ${ROUNDED}
        float speck(vec2 cell) {
          return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
        }
        float eyes(vec2 point) {
          vec2 eye = vec2(abs(point.x) - 0.29, point.y);
          float open = max(uOpen, 0.09);
          float shape = roundedBox(eye, vec2(0.1, 0.165 * open), min(0.1, 0.165 * open));
          // A smile: the upper half of a ring with round ends.
          vec2 bow = vec2(abs(eye.x), eye.y + 0.05);
          float arch = (bow.y > 0.0 ? abs(length(bow) - 0.095) : length(bow - vec2(0.095, 0.0))) - 0.036 * max(uOpen, 0.4);
          return mix(shape, arch, uJoy);
        }
        vec3 display() {
          // The picture sits a little behind the glass, so it shifts against the bezel.
          vec2 point = vPlace.xy + vRay.xy / max(-vRay.z, 0.2) * 0.07;
          float burst = smoothstep(0.26, 0.92, uDive);
          vec2 grid = point / 0.0155;
          vec2 cell = floor(grid);
          float close = 1.0 - smoothstep(0.12, 0.4, fwidth(grid.x));
          float dots = mix(0.8, 1.35 * smoothstep(0.5, 0.3, length(fract(grid) - 0.5)), close);
          vec2 snapped = mix(point, (cell + 0.5) * 0.0155, close);
          float shape = eyes(point - uLook);
          float field = eyes(snapped - uLook * (1.0 - burst));
          float noise = speck(cell);

          float solid = 1.0 - smoothstep(-0.007, 0.007, shape);
          float core = smoothstep(0.0, -0.09, shape);
          float stay = 1.0 - smoothstep(noise * 0.5, noise * 0.5 + 0.25, burst);
          vec3 color = mix(uNeon, uSolar, core * 0.5) * (1.9 + core * 1.3) * solid * dots * stay;
          color += uNeon * exp(-max(shape, 0.0) * 13.0) * 0.16 * mix(1.0 - solid, 1.0, burst) * (1.0 - burst);

          // The eyes break into pixels and travel outwards as a wave of light.
          float wave = field - burst * 0.8 + noise * 0.12;
          float ring = exp(-wave * wave * 170.0) * smoothstep(0.02, 0.2, burst) * (1.0 - smoothstep(0.7, 0.95, burst));
          float trail = smoothstep(0.0, -0.5, wave) * smoothstep(0.05, 0.3, burst) * (1.0 - smoothstep(0.45, 0.95, burst));
          float twinkle = 0.45 + 0.55 * sin(noise * 60.0 + uTime * 5.0);
          color += mix(uNeon, uSolar, ring * 0.35) * ring * dots * (0.35 + noise) * 1.05;
          color += uEmber * trail * dots * twinkle * noise * 0.7;
          return color * uPower;
        }`,
      )
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += display();')
      .replace(
        '#include <opaque_fragment>',
        `outgoingLight = mix(outgoingLight, uVoid, smoothstep(0.78, 0.92, uDive));
        #include <opaque_fragment>`,
      );
  };
  material.customProgramCacheKey = () => 'visor-glass';
  return material;
}

export function createSurfaces(opening: Opening): Surfaces {
  const visor: Surfaces['visor'] = {
    uLook: { value: new Vector2() },
    uOpen: { value: 1 },
    uJoy: { value: 0 },
    uDive: { value: 0 },
    uTime: { value: 0 },
    uPower: { value: 1 },
  };
  return {
    shell: detail(
      new MeshPhysicalMaterial({ color: GRAPHITE, metalness: 0.55, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.09 }),
      opening,
    ),
    trim: detail(new MeshPhysicalMaterial({ color: STEEL, metalness: 1, roughness: 0.24, clearcoat: 0.01 }), opening),
    rubber: detail(new MeshPhysicalMaterial({ color: RUBBER, metalness: 0.1, roughness: 0.55, clearcoat: 0.01 }), opening),
    glass: createGlass(visor),
    visor,
  };
}

/** Radial light on a flat card: the backlight behind the robot and the reactor lens. */
export function createGlow(color: Color, strength: number, falloff: number): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { uColor: { value: color }, uStrength: { value: strength }, uFalloff: { value: falloff } },
    vertexShader: `
      varying vec2 vPoint;
      void main() {
        vPoint = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uStrength;
      uniform float uFalloff;
      varying vec2 vPoint;
      void main() {
        float light = pow(max(1.0 - length(vPoint), 0.0), uFalloff);
        gl_FragColor = vec4(uColor * uStrength * light, 1.0);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  });
}

/** Turbine-like lens of the chest reactor. */
export function createReactor(): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPower: { value: 1 }, uNeon: { value: NEON }, uSolar: { value: SOLAR }, uBase: { value: OBSIDIAN } },
    vertexShader: `
      varying vec2 vPoint;
      void main() {
        vPoint = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uPower;
      uniform vec3 uNeon;
      uniform vec3 uSolar;
      uniform vec3 uBase;
      varying vec2 vPoint;
      void main() {
        float radius = length(vPoint);
        float pixel = fwidth(radius) * 1.5;
        float angle = atan(vPoint.y, vPoint.x);
        float blades = smoothstep(-0.25, 0.35, sin(angle * 12.0 + radius * 5.0 - uTime * 0.5));
        float beat = 0.82 + 0.18 * sin(uTime * 1.6);
        float core = 1.0 - smoothstep(0.26 - pixel, 0.26 + pixel, radius);
        float ring = smoothstep(0.4 - pixel, 0.4 + pixel, radius) * (1.0 - smoothstep(0.78 - pixel, 0.78 + pixel, radius));
        float halo = exp(-max(radius - 0.26, 0.0) * 6.0);
        vec3 color = uBase + mix(uNeon, uSolar, 0.6) * core * 3.0 * beat;
        color += uNeon * (ring * blades * 0.55 + halo * 0.35) * beat;
        gl_FragColor = vec4(mix(uBase, color, uPower), 1.0);
        #include <colorspace_fragment>
      }
    `,
    toneMapped: false,
  });
}
