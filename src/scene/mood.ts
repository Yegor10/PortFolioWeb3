import { MathUtils } from 'three';

/** Where the robot looks and how it feels. Positions are in the range -1 to 1. */
export interface Mood {
  yaw: number;
  pitch: number;
  roll: number;
  eyeX: number;
  eyeY: number;
  open: number;
  joy: number;
}

export interface Attention {
  x: number;
  y: number;
  /** Seconds since the pointer last moved. */
  idle: number;
  /** The pointer is over the robot. */
  near: boolean;
}

const GLANCES = [
  { x: -0.75, y: -0.05, roll: 0.05 },
  { x: 0, y: 0, roll: 0 },
  { x: -0.5, y: -0.55, roll: -0.04 },
  { x: 0.55, y: 0.2, roll: -0.09 },
  { x: 0.05, y: 0.05, roll: 0.1 },
  { x: -0.35, y: 0.5, roll: 0.06 },
] as const;

const PATIENCE = 2.6;

class Spring {
  value = 0;
  private speed = 0;

  constructor(
    private readonly stiffness: number,
    private readonly damping: number,
  ) {}

  follow(target: number, delta: number): number {
    this.speed += ((target - this.value) * this.stiffness - this.speed * this.damping) * delta;
    this.value += this.speed * delta;
    return this.value;
  }
}

export function createMood(): { mood: Mood; update: (time: number, delta: number, attention: Attention) => void } {
  const mood: Mood = { yaw: 0, pitch: 0, roll: 0, eyeX: 0, eyeY: 0, open: 1, joy: 0 };
  // The eyes arrive first, the heavy head follows with a slight overshoot.
  const head = { x: new Spring(38, 9), y: new Spring(38, 9), roll: new Spring(22, 7) };
  const eyes = { x: new Spring(260, 30), y: new Spring(260, 30) };
  let glance = 0;
  let nextGlance = 3;
  let blinkAt = 2.4;
  let twice = false;

  return {
    mood,
    update(time, delta, attention) {
      const step = Math.min(delta, 0.05);
      if (step === 0) return;
      if (time > nextGlance) {
        glance = (glance + 1 + Math.floor(Math.random() * (GLANCES.length - 1))) % GLANCES.length;
        nextGlance = time + 1.8 + Math.random() * 2.6;
        if (Math.random() < 0.4) blinkAt = time;
      }
      const wander = GLANCES[glance]!;
      const watching = attention.idle < PATIENCE;
      const x = watching ? attention.x : wander.x;
      const y = watching ? attention.y : wander.y;
      const lean = watching ? attention.x * -0.05 + (attention.near ? 0.09 : 0) : wander.roll;
      mood.yaw = head.x.follow(x, step);
      mood.pitch = head.y.follow(y, step);
      mood.roll = head.roll.follow(lean, step);
      mood.eyeX = eyes.x.follow(x, step);
      mood.eyeY = eyes.y.follow(y, step);
      mood.joy = MathUtils.damp(mood.joy, watching && attention.near ? 1 : 0, 9, step);

      const phase = (time - blinkAt) / 0.2;
      mood.open = phase > 0 && phase < 1 ? Math.abs(Math.cos(phase * Math.PI)) : 1;
      if (phase >= 1) {
        blinkAt = time + (twice ? 0.06 : 2.2 + Math.random() * 3.4);
        twice = !twice && Math.random() < 0.25;
      }
    },
  };
}
