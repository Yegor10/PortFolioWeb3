import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial } from 'three';
import { NEON, SOLAR } from './palette';

export interface Embers {
  points: Points;
  update: (time: number, amount: number, pixelRatio: number, aspect: number) => void;
}

export function createEmbers(count: number): Embers {
  const shell: number[] = [];
  const field: number[] = [];
  const seeds: number[] = [];
  for (let index = 0; index < count; index += 1) {
    const height = 1 - (2 * (index + 0.5)) / count;
    const angle = index * 2.399963;
    const ring = Math.sqrt(1 - height * height);
    shell.push(Math.cos(angle) * ring * 2, height * 2, Math.sin(angle) * ring * 2);
    field.push((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 5 - 1);
    seeds.push(Math.random());
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(shell, 3));
  geometry.setAttribute('aField', new Float32BufferAttribute(field, 3));
  geometry.setAttribute('aSeed', new Float32BufferAttribute(seeds, 1));

  const uniforms = {
    uTime: { value: 0 },
    uAmount: { value: 0 },
    uPixelRatio: { value: 1 },
    uAspect: { value: 1 },
    uNeon: { value: NEON },
    uSolar: { value: SOLAR },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: `
      attribute vec3 aField;
      attribute float aSeed;
      uniform float uTime;
      uniform float uAmount;
      uniform float uPixelRatio;
      uniform float uAspect;
      varying float vSeed;
      varying float vAlpha;
      void main() {
        float progress = smoothstep(aSeed * 0.5, 0.5 + aSeed * 0.5, uAmount);
        vec3 target = aField * vec3(uAspect, 1.0, 1.0);
        target.y = mod(target.y + 4.5 + uTime * (0.08 + aSeed * 0.16), 9.0) - 4.5;
        target.x += sin(uTime * 0.4 + aSeed * 30.0) * 0.25;
        vec4 view = viewMatrix * vec4(mix((modelMatrix * vec4(position, 1.0)).xyz, target, progress), 1.0);
        float edge = 1.0 - smoothstep(3.0, 4.5, abs(target.y)) * progress;
        vSeed = aSeed;
        vAlpha = smoothstep(0.0, 0.3, uAmount) * edge * (0.35 + 0.65 * abs(sin(uTime * 0.7 + aSeed * 40.0)));
        gl_PointSize = (1.6 + aSeed * aSeed * 5.0) * uPixelRatio * (10.0 / -view.z);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      uniform vec3 uNeon;
      uniform vec3 uSolar;
      varying float vSeed;
      varying float vAlpha;
      void main() {
        float falloff = 1.0 - smoothstep(0.0, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(mix(uNeon, uSolar, vSeed) * 1.5, falloff * vAlpha);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;

  return {
    points,
    update(time, amount, pixelRatio, aspect) {
      points.visible = amount > 0.001;
      uniforms.uTime.value = time;
      uniforms.uAmount.value = amount;
      uniforms.uPixelRatio.value = pixelRatio;
      uniforms.uAspect.value = aspect;
    },
  };
}
