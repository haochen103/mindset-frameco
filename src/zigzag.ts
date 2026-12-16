import {interpolate} from 'remotion';

type K = [number, number][];

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// All values below are x_left positions (px) measured on the reference frames.

/** zigzag 1: 6px/f up to f48, then ~10.15px/f to f102, then an exponential settle around x=-28 */
export const zig1X = (f: number) => {
  if (f <= 48) return 706 - 6 * (f - 18);
  if (f <= 102) return 556 - (548 / 54) * (f - 48);
  return -28 + 36 * Math.exp(-(f - 102) / 14);
};

// zigzag 2: eases in from the right, parks at x=620 around f114, then accelerates away
const Z2_FRAMES = [0, 30, 54, 60, 66, 114, 126, 144, 160];
const Z2_X = [740, 716, 666, 654, 649, 620, 636, 655, 674];
export const zig2X = (f: number) => interpolate(f, Z2_FRAMES, Z2_X, clamp);