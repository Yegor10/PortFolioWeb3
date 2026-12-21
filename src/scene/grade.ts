import { ShaderMaterial } from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

/** Final pass: soft highlight shoulder that keeps red red, display colour space and dithering against banding. */
export function createGrade(): ShaderPass {
  return new ShaderPass(
    new ShaderMaterial({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        float noise(vec2 point) {
          return fract(52.9829189 * fract(dot(point, vec2(0.06711056, 0.00583715))));
        }
        void main() {
          vec3 color = max(texture2D(tDiffuse, vUv).rgb, 0.0);
          float peak = max(max(color.r, color.g), color.b);
          float start = 0.72;
          if (peak > start) {
            float range = 1.0 - start;
            float soft = 1.0 - range * range / (peak + range - start);
            color *= soft / peak;
            color = mix(color, vec3(soft), 0.15 * (1.0 - 1.0 / (0.12 * (peak - soft) + 1.0)));
          }
          gl_FragColor = vec4(color, 1.0);
          #include <colorspace_fragment>
          gl_FragColor.rgb += (noise(gl_FragCoord.xy) - 0.5) / 255.0;
        }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    }),
  );
}
