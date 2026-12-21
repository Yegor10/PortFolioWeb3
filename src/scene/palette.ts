import { Color } from 'three';

export const VOID = new Color('#030304');
export const NEON = new Color('#FF1F2D');
export const SOLAR = new Color('#FF5A4F');
export const EMBER = new Color('#8C0A14');
export const OBSIDIAN = new Color('#08080A');

export const glow = (color: Color, strength: number): Color => color.clone().multiplyScalar(strength);
