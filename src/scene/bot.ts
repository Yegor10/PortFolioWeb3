import {
  BufferGeometry,
  CylinderGeometry,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PlaneGeometry,
  ShaderMaterial,
  Shape,
  TorusGeometry,
  TorusKnotGeometry,
  Vector2,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { NEON, OBSIDIAN, SOLAR, glow } from './palette';

export const BOT_WIDTH = 2.58;
export const VISOR_HEIGHT = 0.4;

const VISOR = { width: 1.42, height: 0.74 };
const EDGE_ANGLE = 18;

export interface Bot {
  group: Group;
  update: (time: number, tiltX: number, tiltY: number, dive: number) => void;
}

function chamferedBlock(width: number, height: number, depth: number, cut: number, taper = 1): BufferGeometry {
  const x = width / 2;
  const y = height / 2;
  const bottom = x * taper;
  const shape = new Shape([
    new Vector2(-x + cut, y),
    new Vector2(x - cut, y),
    new Vector2(x, y - cut),
    new Vector2(bottom, -y + cut),
    new Vector2(bottom - cut, -y),
    new Vector2(-bottom + cut, -y),
    new Vector2(-bottom, -y + cut),
    new Vector2(-x, y - cut),
  ]);
  const bevel = 0.09;
  return new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSegments: 1, bevelSize: bevel, bevelThickness: bevel })
    .translate(0, 0, -depth / 2);
}

function cylinder(top: number, bottom: number, height: number, sides: number): BufferGeometry {
  return new CylinderGeometry(top, bottom, height, sides).toNonIndexed();
}

function createShell(): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { uBase: { value: OBSIDIAN }, uNeon: { value: NEON }, uSolar: { value: SOLAR } },
    vertexShader: `
      varying vec3 vView;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vView = view.xyz;
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      uniform vec3 uBase;
      uniform vec3 uNeon;
      uniform vec3 uSolar;
      varying vec3 vView;
      void main() {
        vec3 normal = normalize(cross(dFdx(vView), dFdy(vView)));
        float facing = max(dot(normal, normalize(-vView)), 0.0);
        float key = pow(max(dot(normal, normalize(vec3(-0.5, 0.8, 0.55))), 0.0), 2.0);
        float rim = max(dot(normal, normalize(vec3(0.95, 0.1, 0.1))), 0.0);
        vec3 color = uBase + vec3(0.003) * facing;
        color += uSolar * key * 0.016 + uNeon * rim * 0.07 + uNeon * pow(1.0 - facing, 3.0) * 0.03;
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
    toneMapped: false,
  });
}

function createVisor(): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: {
      uSize: { value: new Vector2(VISOR.width, VISOR.height) },
      uLook: { value: new Vector2() },
      uOpen: { value: 1 },
      uDive: { value: 0 },
      uTime: { value: 0 },
      uNeon: { value: NEON },
      uSolar: { value: SOLAR },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec2 uSize;
      uniform vec2 uLook;
      uniform float uOpen;
      uniform float uDive;
      uniform float uTime;
      uniform vec3 uNeon;
      uniform vec3 uSolar;
      varying vec2 vUv;
      float box(vec2 point, vec2 size, float radius) {
        vec2 edge = abs(point) - size + radius;
        return length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0) - radius;
      }
      void main() {
        vec2 point = (vUv - 0.5) * uSize;
        float screen = box(point, uSize * 0.5 - 0.01, 0.12);
        if (screen > 0.0) discard;
        vec2 eye = vec2(abs(point.x - uLook.x) - 0.32, point.y - uLook.y - 0.02);
        float distance = box(eye, vec2(0.115, max(0.17 * uOpen, 0.018)), 0.018 + 0.05 * uOpen);
        float lit = 1.0 - smoothstep(-0.008, 0.008, distance);
        float halo = exp(-max(distance, 0.0) * 11.0);
        float scan = 0.82 + 0.18 * sin(point.y * 150.0 - uTime * 3.0);
        float border = 1.0 - smoothstep(0.006, 0.016, abs(screen + 0.012));
        float calm = 1.0 - smoothstep(0.45, 0.8, uDive);
        float sheen = smoothstep(0.02, 0.0, abs(point.x + point.y * 0.6 + 0.5)) * 0.05 * calm;
        vec3 color = vec3(0.003, 0.002, 0.002) + uNeon * (halo * 0.1 * calm + sheen);
        color += mix(uNeon, uSolar, 0.6) * lit * scan * 1.35 * calm;
        color += uNeon * border * 1.3;
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
    toneMapped: false,
  });
}

function part(geometries: BufferGeometry[], shell: ShaderMaterial, line: LineBasicMaterial): Group {
  const group = new Group();
  const edges = geometries.map((geometry) => new EdgesGeometry(geometry, EDGE_ANGLE));
  group.add(new Mesh(mergeGeometries(geometries), shell), new LineSegments(mergeGeometries(edges), line));
  [...geometries, ...edges].forEach((geometry) => geometry.dispose());
  return group;
}

function wireframe(geometry: BufferGeometry, strength: number): Mesh {
  return new Mesh(geometry, new MeshBasicMaterial({ color: glow(NEON, strength), wireframe: true, toneMapped: false }));
}

export function createBot(): Bot {
  const shell = createShell();
  const line = new LineBasicMaterial({ color: glow(NEON, 2.6), toneMapped: false });
  const ear = (side: number): BufferGeometry[] => [
    cylinder(0.3, 0.36, 0.16, 8).rotateZ((-side * Math.PI) / 2).translate(side * 1.08, 0, 0),
    cylinder(0.14, 0.2, 0.14, 8).rotateZ((-side * Math.PI) / 2).translate(side * 1.22, 0, 0),
  ];

  const head = part(
    [
      chamferedBlock(1.72, 1.24, 0.95, 0.26, 0.9),
      chamferedBlock(0.62, 0.1, 0.4, 0.04).translate(0, 0.78, 0),
      cylinder(0.025, 0.04, 0.34, 6).translate(0, 1.02, 0),
      ...ear(-1),
      ...ear(1),
    ],
    shell,
    line,
  );
  head.position.y = 0.36;

  const visorMaterial = createVisor();
  const visor = new Mesh(new PlaneGeometry(VISOR.width, VISOR.height), visorMaterial);
  visor.position.set(0, 0.04, 0.58);
  const beaconMaterial = new MeshBasicMaterial({ color: glow(SOLAR, 1.2), toneMapped: false });
  const beaconColor = beaconMaterial.color.clone();
  const beacon = new Mesh(new IcosahedronGeometry(0.085, 1), beaconMaterial);
  beacon.position.y = 1.26;
  head.add(visor, beacon);

  const body = part(
    [
      cylinder(0.3, 0.36, 0.16, 10).translate(0, -0.48, 0),
      cylinder(0.4, 0.46, 0.12, 10).translate(0, -0.63, 0),
      chamferedBlock(1.9, 0.72, 0.66, 0.24, 0.74).translate(0, -1.14, 0),
      chamferedBlock(0.28, 0.5, 0.42, 0.1).translate(-1.26, -1.1, 0),
      chamferedBlock(0.28, 0.5, 0.42, 0.1).translate(1.26, -1.1, 0),
    ],
    shell,
    line,
  );
  const reactor = new Mesh(new CylinderGeometry(0.15, 0.15, 0.04, 6), new MeshBasicMaterial({ color: glow(SOLAR, 0.95), toneMapped: false }));
  reactor.rotation.x = Math.PI / 2;
  reactor.position.set(0, -1.12, 0.43);
  const reactorCage = wireframe(new TorusGeometry(0.25, 0.025, 4, 12), 1.6);
  reactorCage.position.copy(reactor.position);
  body.add(reactor, reactorCage);

  const orbiters = [
    { mesh: wireframe(new IcosahedronGeometry(0.22, 0), 2.2), radius: 1.75, height: 1.2, speed: 0.34, phase: 0.4 },
    { mesh: wireframe(new TorusKnotGeometry(0.14, 0.04, 36, 3), 1.2), radius: 1.7, height: -0.2, speed: -0.28, phase: 3.4 },
    { mesh: wireframe(new OctahedronGeometry(0.15, 0), 2.2), radius: 1.85, height: 0.5, speed: 0.42, phase: 4.4 },
  ];

  const group = new Group();
  group.add(head, body, ...orbiters.map((orbiter) => orbiter.mesh));

  return {
    group,
    update(time, tiltX, tiltY, dive) {
      const bob = Math.sin(time * 1.1) * 0.035 * (1 - dive);
      head.position.y = 0.36 + bob;
      head.rotation.set(-tiltY * 0.32, tiltX * 0.55, tiltX * -0.04);
      body.rotation.set(-tiltY * 0.06, tiltX * 0.2, 0);
      reactorCage.rotation.z = time * 0.5;

      const blink = (time % 4.2) - 3.9;
      visorMaterial.uniforms.uOpen!.value = blink > 0 ? Math.abs(Math.cos((blink / 0.3) * Math.PI)) : 1;
      visorMaterial.uniforms.uLook!.value.set(tiltX * 0.16, tiltY * 0.09);
      visorMaterial.uniforms.uTime!.value = time;
      visorMaterial.uniforms.uDive!.value = dive;
      beaconMaterial.color.copy(beaconColor).multiplyScalar(0.65 + 0.35 * Math.sin(time * 2.4));

      for (const { mesh, radius, height, speed, phase } of orbiters) {
        const angle = time * speed + phase;
        mesh.position.set(
          Math.cos(angle) * radius + tiltX * 0.2,
          height + Math.sin(angle * 1.3) * 0.2,
          Math.sin(angle) * 0.5 - 1.1,
        );
        mesh.rotation.set(time * 0.5 + phase, time * 0.4, 0);
        mesh.scale.setScalar(Math.max(1 - dive * 2, 0.0001));
      }
    },
  };
}
