import {interpolate} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Ease = (t: number) => number;

export const eOutCubic: Ease = (t) => 1 - Math.pow(1 - t, 3);
export const eOutQuart: Ease = (t) => 1 - Math.pow(1 - t, 4);
export const eOutQuint: Ease = (t) => 1 - Math.pow(1 - t, 5);
export const eInOutCubic: Ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** 0 -> 1 progress within [a, b], clamped. */
export const prog = (f: number, a: number, b: number, easing?: Ease) =>
  interpolate(f, [a, b], [0, 1], {...clamp, easing});

/** Linear mix. */
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Interpolate between two rgb colors, returns css rgb(). */
export const mixRgb = (c1: [number, number, number], c2: [number, number, number], t: number) => {
  const c = c1.map((v, i) => Math.round(mix(v, c2[i], t)));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
};