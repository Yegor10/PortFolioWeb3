import { BoxGeometry, BufferAttribute, BufferGeometry, LatheGeometry, Vector2, Vector3 } from 'three';

/** Panel layouts understood by the shell shader. */
export const PART = { plain: 0, head: 1, torso: 2, arm: 3 } as const;
export type Part = (typeof PART)[keyof typeof PART];

export interface Squircle {
  half: Vector3;
  power: number;
  /** Optional sculpting applied after the base form. */
  shape?: (point: Vector3) => void;
}

/** Point on a superellipsoid in the given direction. */
export function squirclePoint({ half, power, shape }: Squircle, direction: Vector3, out: Vector3): Vector3 {
  const radius =
    (Math.abs(direction.x / half.x) ** power + Math.abs(direction.y / half.y) ** power + Math.abs(direction.z / half.z) ** power) **
    (-1 / power);
  out.copy(direction).multiplyScalar(radius);
  shape?.(out);
  return out;
}

/** Marks a geometry with its panel layout and remembers its coordinates before any transform. */
function tag(geometry: BufferGeometry, part: Part): BufferGeometry {
  const position = geometry.getAttribute('position');
  const local = new Float32Array(position.count * 4);
  for (let index = 0; index < position.count; index += 1) {
    local.set([position.getX(index), position.getY(index), position.getZ(index), part], index * 4);
  }
  geometry.setAttribute('aLocal', new BufferAttribute(local, 4));
  geometry.deleteAttribute('uv');
  geometry.clearGroups();
  return geometry;
}

/** Closed organic volume with exact normals, built on a cube so it has no poles. */
export function sculpt(form: Squircle, segments: number, part: Part = PART.plain): BufferGeometry {
  const geometry = new BoxGeometry(2, 2, 2, segments, segments, segments);
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const direction = new Vector3();
  const side = new Vector3();
  const up = new Vector3();
  const probe = new Vector3();
  const point = new Vector3();
  const alongSide = new Vector3();
  const alongUp = new Vector3();
  const warp = (value: number): number => Math.tan((value * Math.PI) / 4);
  const step = 0.004;
  for (let index = 0; index < position.count; index += 1) {
    direction.set(warp(position.getX(index)), warp(position.getY(index)), warp(position.getZ(index))).normalize();
    side.set(0, 1, 0);
    if (Math.abs(direction.y) > 0.9) side.set(1, 0, 0);
    side.cross(direction).normalize();
    up.crossVectors(direction, side);
    const slope = (axis: Vector3, out: Vector3): void => {
      squirclePoint(form, probe.copy(direction).addScaledVector(axis, step).normalize(), out);
      squirclePoint(form, probe.copy(direction).addScaledVector(axis, -step).normalize(), point);
      out.sub(point);
    };
    slope(side, alongSide);
    slope(up, alongUp);
    alongSide.cross(alongUp).normalize();
    squirclePoint(form, direction, point);
    position.setXYZ(index, point.x, point.y, point.z);
    normal.setXYZ(index, alongSide.x, alongSide.y, alongSide.z);
  }
  return tag(geometry, part);
}

type Corner = [radius: number, height: number, fillet?: number];

/** Turned part around the Y axis. Corners with a fillet are rounded, flats stay flat. */
export function turned(corners: Corner[], segments = 72): BufferGeometry {
  const points: Vector2[] = [];
  corners.forEach(([x, y, fillet = 0], index) => {
    const corner = new Vector2(x, y);
    const before = corners[index - 1];
    const after = corners[index + 1];
    if (!fillet || !before || !after) {
      points.push(corner);
      return;
    }
    const start = new Vector2(before[0], before[1]).sub(corner);
    const end = new Vector2(after[0], after[1]).sub(corner);
    const from = corner.clone().addScaledVector(start.clone().normalize(), Math.min(fillet, start.length() * 0.48));
    const to = corner.clone().addScaledVector(end.clone().normalize(), Math.min(fillet, end.length() * 0.48));
    for (let step = 0; step <= 6; step += 1) {
      const t = step / 6;
      points.push(
        new Vector2(
          (1 - t) ** 2 * from.x + 2 * t * (1 - t) * corner.x + t ** 2 * to.x,
          (1 - t) ** 2 * from.y + 2 * t * (1 - t) * corner.y + t ** 2 * to.y,
        ),
      );
    }
  });
  return tag(new LatheGeometry(points, segments), PART.plain);
}

export interface Opening {
  x: number;
  y: number;
  radius: number;
}

/** Signed distance to a rounded rectangle, the same formula the shaders use. */
export function openingDistance({ x, y, radius }: Opening, px: number, py: number): number {
  const dx = Math.abs(px) - x + radius;
  const dy = Math.abs(py) - y + radius;
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - radius;
}

/** Sweeps a profile around an opening and lays it on a curved front surface. */
export function bezel(opening: Opening, front: (x: number, y: number) => number, profile: Vector2[]): BufferGeometry {
  const contour: { x: number; y: number; nx: number; ny: number }[] = [];
  const corner = 14;
  const edge = 16;
  const ix = opening.x - opening.radius;
  const iy = opening.y - opening.radius;
  const centers = [[ix, iy], [-ix, iy], [-ix, -iy], [ix, -iy]] as const;
  centers.forEach(([cx, cy], quarter) => {
    for (let step = 0; step <= corner; step += 1) {
      const angle = ((quarter + step / corner) * Math.PI) / 2;
      const nx = Math.cos(angle);
      const ny = Math.sin(angle);
      contour.push({ x: cx + nx * opening.radius, y: cy + ny * opening.radius, nx, ny });
    }
    const last = contour[contour.length - 1]!;
    const next = centers[(quarter + 1) % 4]!;
    for (let step = 1; step < edge; step += 1) {
      const t = step / edge;
      contour.push({ x: last.x + (next[0] - cx) * t, y: last.y + (next[1] - cy) * t, nx: last.nx, ny: last.ny });
    }
  });

  const rows = profile.length;
  const position: number[] = [];
  const index: number[] = [];
  contour.forEach(({ x, y, nx, ny }, column) => {
    for (const { x: offset, y: height } of profile) {
      const px = x + nx * offset;
      const py = y + ny * offset;
      position.push(px, py, front(px, py) + height);
    }
    const next = (column + 1) % contour.length;
    for (let row = 0; row < rows - 1; row += 1) {
      const a = column * rows + row;
      const b = next * rows + row;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return tag(geometry, PART.plain);
}

/** Curved sheet that follows the front surface. */
export function sheet(width: number, height: number, front: (x: number, y: number) => number): BufferGeometry {
  const columns = 56;
  const rows = 32;
  const position: number[] = [];
  const index: number[] = [];
  for (let row = 0; row <= rows; row += 1) {
    for (let column = 0; column <= columns; column += 1) {
      const x = (column / columns - 0.5) * width;
      const y = (row / rows - 0.5) * height;
      position.push(x, y, front(x, y));
      if (row === rows || column === columns) continue;
      const a = row * (columns + 1) + column;
      const b = a + columns + 1;
      index.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return tag(geometry, PART.plain);
}

/** Bakes soft contact shading, evaluated in the space of the assembled part. */
export function shade(geometry: BufferGeometry, occlusion: (point: Vector3) => number): BufferGeometry {
  const position = geometry.getAttribute('position');
  const values = new Float32Array(position.count);
  const point = new Vector3();
  for (let index = 0; index < position.count; index += 1) values[index] = occlusion(point.fromBufferAttribute(position, index));
  geometry.setAttribute('aShade', new BufferAttribute(values, 1));
  return geometry;
}
