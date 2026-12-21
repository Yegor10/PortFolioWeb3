import {
  CatmullRomCurve3,
  CircleGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  type BufferGeometry,
  type Material,
  type Texture,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createGlow, createReactor, createSurfaces } from './materials';
import type { Mood } from './mood';
import { EMBER, NEON, glow } from './palette';
import { PART, bezel, openingDistance, sculpt, shade, sheet, turned, type Opening, type Squircle } from './shapes';

/** The robot is modelled in a box of this width, centred on the origin. */
export const BOT_WIDTH = 2.62;
/** Half size of the visor glass and its place, used to fly the camera into it. */
export const VISOR: Opening = { x: 0.72, y: 0.4, radius: 0.27 };
export const VISOR_CENTER = new Vector3(0, 0.47, 0.72);

const HEAD_Y = 0.44;
const REST_YAW = -0.2;

export interface BotFrame {
  time: number;
  mood: Mood;
  dive: number;
  /** Studio lights, 0 to 1. */
  power: number;
  /** Turn that keeps the robot facing the camera when it stands off centre. */
  facing: number;
}

export interface Bot {
  group: Group;
  setStudio: (texture: Texture) => void;
  update: (frame: BotFrame) => void;
}

const HEAD_TAPER = 0.07;
const HEAD: Squircle = {
  half: new Vector3(0.95, 0.68, 0.76),
  power: 3,
  shape(point) {
    point.x *= 1 + (HEAD_TAPER * point.y) / 0.68;
  },
};

/** Depth of the face at a point, the inverse of the head form. */
function faceDepth(x: number, y: number): number {
  const straight = x / (1 + (HEAD_TAPER * y) / HEAD.half.y);
  const rest = 1 - Math.abs(straight / HEAD.half.x) ** HEAD.power - Math.abs(y / HEAD.half.y) ** HEAD.power;
  return HEAD.half.z * Math.max(rest, 0) ** (1 / HEAD.power);
}

function smoothProfile(points: [number, number][]): Vector2[] {
  const curve = new CatmullRomCurve3(points.map(([x, y]) => new Vector3(x, y, 0)));
  return curve.getPoints(26).map(({ x, y }) => new Vector2(x, y));
}

function join(geometries: BufferGeometry[], material: Material, occlusion: (point: Vector3) => number): Mesh {
  const merged = mergeGeometries(geometries.map((geometry) => shade(geometry, occlusion)));
  geometries.forEach((geometry) => geometry.dispose());
  return new Mesh(merged, material);
}

const sideways = (geometry: BufferGeometry, side: number): BufferGeometry => geometry.rotateZ((-side * Math.PI) / 2);
const SIDES = [-1, 1] as const;

export function createBot(): Bot {
  const surfaces = createSurfaces(VISOR);
  const lamp = new MeshBasicMaterial({ color: glow(NEON, 2.4), toneMapped: false });
  const beaconMaterial = new MeshBasicMaterial({ color: glow(NEON, 3.2), toneMapped: false });
  const beaconColor = beaconMaterial.color.clone();
  const lampColor = lamp.color.clone();
  const { smoothstep } = MathUtils;

  // Head: shell with a real opening for the visor.
  const skull = sculpt(HEAD, 64, PART.head);
  const position = skull.getAttribute('position');
  for (let index = 0; index < position.count; index += 1) {
    const z = position.getZ(index);
    if (z > 0 && openingDistance(VISOR, position.getX(index), position.getY(index)) < 0.02) position.setZ(index, z - 0.3);
  }
  const headShade = (point: Vector3): number =>
    MathUtils.lerp(0.35, 1, smoothstep(point.y, -0.72, -0.3)) * MathUtils.lerp(0.6, 1, smoothstep(Math.abs(Math.abs(point.x) - 0.97), 0, 0.08)) *
    (Math.abs(point.x) > 1.08 && Math.hypot(point.y, point.z) < 0.215 ? 0.35 : 1);

  const headShell = join(
    [
      skull,
      ...SIDES.map((side) =>
        sideways(turned([[0, 0.17], [0.09, 0.165, 0.03], [0.12, 0.13, 0.02], [0.175, 0.13, 0.02], [0.2, 0.17, 0.02], [0.225, 0.165, 0.02], [0.27, 0.165, 0.03], [0.33, 0.09, 0.05], [0.33, -0.1]].reverse() as [number, number, number?][]), side)
          .translate(side * 1.0, 0, 0),
      ),
      turned([[0.15, 0], [0.15, 0.05, 0.03], [0.06, 0.09, 0.03], [0, 0.09]]).translate(0, 0.655, 0),
    ],
    surfaces.shell,
    headShade,
  );
  const headTrim = join(
    [
      bezel(
        VISOR,
        faceDepth,
        smoothProfile([[0.085, -0.03], [0.08, 0.008], [0.062, 0.03], [0.036, 0.034], [0.016, 0.02], [0.004, -0.02], [-0.004, -0.07], [-0.012, -0.13]]),
      ),
      turned([[0.018, 0], [0.013, 0.25]], 20).translate(0, 0.72, 0),
      ...SIDES.map((side) => sideways(turned([[0.3, -0.1], [0.355, -0.08, 0.02], [0.355, -0.02, 0.02], [0.3, 0]]), side).translate(side * 0.99, 0, 0)),
    ],
    surfaces.trim,
    (point) => (point.z > 0.2 ? 0.8 : 1),
  );
  const glass = new Mesh(sheet(VISOR.x * 2 + 0.02, VISOR.y * 2 + 0.02, (x, y) => faceDepth(x, y) - 0.055), surfaces.glass);
  const headLamps = new Mesh(
    mergeGeometries(SIDES.map((side) => new TorusGeometry(0.212, 0.007, 8, 64).rotateY(Math.PI / 2).translate(side * 1.172, 0, 0))),
    lamp,
  );
  const beacon = new Mesh(new SphereGeometry(0.042, 24, 16), beaconMaterial);
  beacon.position.y = 0.99;
  const head = new Group();
  head.add(headShell, headTrim, glass, headLamps, beacon);

  // Body: torso, floating collar, shoulders and short arms.
  const torso: Squircle = {
    half: new Vector3(0.72, 0.54, 0.46),
    power: 2.7,
    shape(point) {
      const height = point.y / 0.54;
      point.x *= 1 + 0.2 * height - 0.06 * height * height;
      point.z *= 1 + 0.12 * height;
    },
  };
  const arm: Squircle = {
    half: new Vector3(0.22, 0.46, 0.26),
    power: 2.5,
    shape(point) {
      const taper = 1 + 0.16 * (point.y / 0.46);
      point.x *= taper;
      point.z *= taper;
    },
  };
  const bodyShade = (point: Vector3): number => {
    const underHead = MathUtils.lerp(0.3, 1, smoothstep(Math.hypot(point.x, point.z * 1.1) - (point.y + 0.62) * -1.2, 0.2, 0.62));
    const gap = MathUtils.lerp(0.35, 1, smoothstep(Math.abs(Math.abs(point.x) - 0.85), 0, 0.14));
    const floor = MathUtils.lerp(0.45, 1, smoothstep(point.y, -1.6, -1.0));
    return underHead * gap * floor;
  };
  const chest = sculpt(torso, 44, PART.torso);
  const chestPosition = chest.getAttribute('position');
  for (let index = 0; index < chestPosition.count; index += 1) {
    const z = chestPosition.getZ(index);
    if (z > 0 && Math.hypot(chestPosition.getX(index), chestPosition.getY(index) - 0.03) < 0.225) chestPosition.setZ(index, z - 0.12);
  }
  const bodyShell = join(
    [
      chest.translate(0, -1.0, 0),
      ...SIDES.map((side) => sculpt(arm, 24, PART.arm).rotateZ(side * 0.1).translate(side * 1.03, -1.0, 0)),
    ],
    surfaces.shell,
    bodyShade,
  );
  const bodyTrim = join(
    [
      turned([[0.3, -0.05], [0.42, -0.03, 0.03], [0.4, 0.05, 0.03], [0.3, 0.06]]).translate(0, -0.5, 0),
      turned([[0.255, -0.04], [0.255, 0.035, 0.02], [0.2, 0.035, 0.02], [0.185, -0.03]]).rotateX(Math.PI / 2).translate(0, -0.97, 0.475),
    ],
    surfaces.trim,
    (point) => (point.y > -0.6 ? 0.55 : 1),
  );
  const ribs = Array.from({ length: 5 }, (_, index): [number, number, number][] => [
    [0.27, index * 0.06, 0.02],
    [0.235, index * 0.06 + 0.03, 0.02],
  ]).flat();
  const bodyRubber = join(
    [
      turned(ribs).translate(0, -0.45, 0),
      ...SIDES.map((side) => sideways(turned(ribs, 40).scale(0.66, 1, 0.66), side).translate(side * 0.68, -0.84, 0)),
    ],
    surfaces.rubber,
    () => 0.7,
  );
  const reactorMaterial = createReactor();
  const reactor = new Mesh(new CircleGeometry(0.2, 64), reactorMaterial);
  reactor.position.set(0, -0.97, 0.468);
  const body = new Group();
  body.add(bodyShell, bodyTrim, bodyRubber, reactor);

  // Soft light on the wall behind the robot.
  const backlight = createGlow(EMBER, 0.34, 2);
  const wall = new Mesh(new PlaneGeometry(4.6, 4.6), backlight);
  wall.position.set(0.15, 0.1, -1.6);

  const group = new Group();
  group.add(wall, body, head);
  const lit = [surfaces.shell, surfaces.trim, surfaces.rubber, surfaces.glass];

  return {
    group,
    setStudio(texture) {
      for (const material of lit) {
        material.envMap = texture;
        material.needsUpdate = true;
      }
    },
    update({ time, mood, dive, power, facing }) {
      const calm = 1 - smoothstep(dive, 0, 0.55);
      const breath = Math.sin(time * 1.3);
      const rest = REST_YAW * calm + facing;
      head.position.y = HEAD_Y + (Math.sin(time * 1.3 - 0.5) * 0.016 + mood.joy * 0.02) * calm;
      head.rotation.set(-mood.pitch * 0.26 * calm, rest + mood.yaw * 0.46 * calm, mood.roll * calm, 'YXZ');
      body.position.y = breath * 0.01 * calm;
      body.rotation.set(-mood.pitch * 0.04 * calm, rest * 1.25 + mood.yaw * 0.12 * calm, 0);
      body.scale.set(1 + breath * 0.004 * calm, 1, 1 + breath * 0.008 * calm);

      const studio = power * (1 - smoothstep(dive, 0.45, 0.85));
      surfaces.shell.envMapIntensity = studio;
      surfaces.trim.envMapIntensity = studio * 0.8;
      surfaces.rubber.envMapIntensity = studio;
      surfaces.glass.envMapIntensity = studio * 0.42;
      // The lights drift slightly against the robot, so highlights keep moving on the shell.
      for (const material of lit) material.envMapRotation.y = Math.sin(time * 0.35) * 0.12 - mood.yaw * 0.15;

      const eyes = smoothstep(power, 0.45, 0.9);
      const { visor } = surfaces;
      visor.uLook.value.set(mood.eyeX * 0.11 * calm, mood.eyeY * 0.07 * calm);
      visor.uOpen.value = mood.open * eyes;
      visor.uJoy.value = mood.joy * calm;
      visor.uTime.value = time;
      visor.uDive.value = dive;
      visor.uPower.value = eyes;
      reactorMaterial.uniforms.uTime!.value = time;
      reactorMaterial.uniforms.uPower!.value = eyes;
      lamp.color.copy(lampColor).multiplyScalar(eyes);
      beaconMaterial.color.copy(beaconColor).multiplyScalar(eyes * (0.55 + 0.45 * Math.sin(time * 2.2) ** 2));
      wall.visible = dive < 0.6;
      backlight.uniforms.uStrength!.value = 0.34 * power * (1 - smoothstep(dive, 0.1, 0.6));
    },
  };
}
