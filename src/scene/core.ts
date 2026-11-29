import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  ShaderMaterial,
  Vector3,
  type IUniform,
} from 'three';
import { NEON, OBSIDIAN, SOLAR, glow } from './palette';

const shardTransform = `
  attribute vec3 aCenter;
  attribute float aSeed;
  uniform float uExplode;
  uniform float uDissolve;
  uniform float uTime;
  mat3 axisRotation(vec3 axis, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    vec3 t = (1.0 - c) * axis;
    return mat3(
      t.x * axis.x + c, t.x * axis.y + s * axis.z, t.x * axis.z - s * axis.y,
      t.x * axis.y - s * axis.z, t.y * axis.y + c, t.y * axis.z + s * axis.x,
      t.x * axis.z + s * axis.y, t.y * axis.z - s * axis.x, t.z * axis.z + c
    );
  }
  vec3 shard(vec3 point) {
    vec3 direction = normalize(aCenter);
    vec3 axis = normalize(direction.yzx + vec3(aSeed, 0.3, -aSeed));
    float angle = uExplode * (0.5 + aSeed * 1.4) + uDissolve * 3.0;
    vec3 local = axisRotation(axis, angle) * (point - aCenter) * (1.0 - uDissolve);
    float travel = uExplode * (0.5 + aSeed * 0.85) + uDissolve * 2.6;
    travel += sin(uTime * 0.6 + aSeed * 20.0) * 0.06 * uExplode;
    return aCenter + direction * travel + local;
  }
`;

interface ShellGeometry {
  faces: BufferGeometry;
  edges: BufferGeometry;
}

function buildShell(radius: number, depth: number): ShellGeometry {
  const source = new IcosahedronGeometry(radius, 1);
  const positions = source.getAttribute('position');
  const faces = { position: [] as number[], center: [] as number[], seed: [] as number[] };
  const edges = { position: [] as number[], center: [] as number[], seed: [] as number[] };

  for (let face = 0; face < positions.count; face += 3) {
    const outer = [0, 1, 2].map((corner) => new Vector3().fromBufferAttribute(positions, face + corner));
    const inner = outer.map((point) => point.clone().multiplyScalar(1 - depth));
    const [a, b, c] = outer as [Vector3, Vector3, Vector3];
    const [d, e, f] = inner as [Vector3, Vector3, Vector3];
    const center = new Vector3().add(a).add(b).add(c).divideScalar(3);
    const seed = (Math.sin(face * 12.9898) * 43758.5453) % 1;
    const push = (target: typeof faces, points: Vector3[]): void => {
      for (const point of points) {
        target.position.push(point.x, point.y, point.z);
        target.center.push(center.x, center.y, center.z);
        target.seed.push(Math.abs(seed));
      }
    };
    push(faces, [a, b, c, d, f, e, a, d, b, b, d, e, b, e, c, c, e, f, c, f, a, a, f, d]);
    push(edges, [a, b, b, c, c, a, a, d, b, e, c, f]);
  }
  source.dispose();

  const toGeometry = (data: typeof faces): BufferGeometry => {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(data.position, 3));
    geometry.setAttribute('aCenter', new Float32BufferAttribute(data.center, 3));
    geometry.setAttribute('aSeed', new Float32BufferAttribute(data.seed, 1));
    return geometry;
  };
  return { faces: toGeometry(faces), edges: toGeometry(edges) };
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
  const shell = buildShell(1.5, 0.16);
  const uniforms: Record<string, IUniform> = {
    uExplode: { value: 0 },
    uDissolve: { value: 0 },
    uTime: { value: 0 },
    uBrightness: { value: 1 },
    uBase: { value: OBSIDIAN },
    uNeon: { value: NEON },
  };

  const faceMaterial = new ShaderMaterial({
    uniforms,
    vertexShader: `
      ${shardTransform}
      varying vec3 vView;
      void main() {
        vec4 view = modelViewMatrix * vec4(shard(position), 1.0);
        vView = view.xyz;
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      uniform vec3 uBase;
      uniform vec3 uNeon;
      uniform float uBrightness;
      varying vec3 vView;
      void main() {
        vec3 normal = normalize(cross(dFdx(vView), dFdy(vView)));
        float facing = abs(dot(normal, normalize(-vView)));
        float key = pow(max(dot(normal, normalize(vec3(0.5, 0.8, 0.6))), 0.0), 3.0);
        vec3 color = uBase + uNeon * (pow(1.0 - facing, 4.0) * 0.1 + key * 0.035) * uBrightness;
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
    toneMapped: false,
  });
  faceMaterial.side = 2;

  const edgeMaterial = new ShaderMaterial({
    uniforms,
    vertexShader: `
      ${shardTransform}
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(shard(position * 1.003), 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uNeon;
      uniform float uBrightness;
      void main() {
        gl_FragColor = vec4(uNeon * 2.4 * uBrightness, 1.0);
        #include <colorspace_fragment>
      }
    `,
    toneMapped: false,
  });

  const heartColor = glow(SOLAR, 1.5);
  const heartMaterial = new MeshBasicMaterial({ color: heartColor, toneMapped: false });
  const heart = new Mesh(new IcosahedronGeometry(0.42, 1), heartMaterial);
  const cageMaterial = new MeshBasicMaterial({
    color: glow(NEON, 1.4),
    wireframe: true,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const cage = new Mesh(new IcosahedronGeometry(0.72, 1), cageMaterial);

  group.add(new Mesh(shell.faces, faceMaterial), new LineSegments(shell.edges, edgeMaterial), heart, cage);
  group.children.forEach((child) => {
    child.frustumCulled = false;
  });

  return {
    group,
    update({ time, explode, dissolve, pulse, brightness }) {
      uniforms.uExplode!.value = explode;
      uniforms.uDissolve!.value = dissolve;
      uniforms.uTime!.value = time;
      uniforms.uBrightness!.value = brightness;
      const beat = 1 + Math.sin(time * 2.2) * 0.09 * pulse;
      const remaining = Math.max(1 - dissolve, 0.0001);
      heart.scale.setScalar(beat * remaining);
      cage.scale.setScalar((2 - beat) * remaining);
      cage.rotation.set(time * 0.2, -time * 0.3, 0);
      heartMaterial.color.copy(heartColor).multiplyScalar(brightness);
      cageMaterial.opacity = 0.7 * brightness;
    },
  };
}
