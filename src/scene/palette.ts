import { Color } from 'three';

export const VOID = new Color('#030304');
export const NEON = new Color('#FF5500');
export const SOLAR = new Color('#FF8800');
export const EMBER = new Color('#CC2900');
export const OBSIDIAN = new Color('#08080A');

export const glow = (color: Color, strength: number): Color => color.clone().multiplyScalar(strength);
