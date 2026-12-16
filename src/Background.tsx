import React from 'react';
import {AbsoluteFill} from 'remotion';

/**
 * Fixed soft radial glow behind everything. Fitted to the reference frames:
 *   v(x, y) = C - A * (1 - exp(-u)),  u = ((x-360)/rx)^2 + ((y-cy)/ry)^2
 * with C=249.76, A=23.33, rx=379.7px, ry=714.0px, cy=601.5px (RMSE 0.45 grey levels).
 * CSS radial-gradient interpolates linearly between stops, so the exponential is
 * sampled at 41 stops along the (slightly enlarged) ellipse radius.
 */
const C = 249.76;
const A = 23.33;
const RX = 379.687;
const RY = 713.953;
const CY = 601.478;
const MAX_U = 1.95; // covers the four corners
const SCALE = Math.sqrt(MAX_U);

const STOPS: string[] = [];
for (let i = 0; i <= 40; i++) {
  const s = i / 40;
  const u = MAX_U * s * s;
  const v = Math.round(C - A * (1 - Math.exp(-u)));
  STOPS.push(`rgb(${v},${v},${v}) ${(s * 100).toFixed(2)}%`);
}

export const Background: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse ${(RX * SCALE).toFixed(1)}px ${(RY * SCALE).toFixed(1)}px at 50% ${CY.toFixed(1)}px, ${STOPS.join(', ')})`,
      }}
    />
  );
};