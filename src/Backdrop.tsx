import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HEIGHT, INTRO, MODE, WIDTH} from './constants';
import {eOutQuint, mix, prog} from './lib';

type Pt = {x: number; y: number};
const rad = (deg: number) => (deg * Math.PI) / 180;
const onCircle = (cx: number, cy: number, r: number, deg: number): Pt => ({x: cx + r * Math.cos(rad(deg)), y: cy + r * Math.sin(rad(deg))});
const fmt = (v: number) => v.toFixed(2);

/**
 * Backdrop for the mode scene: one big "S"-shaped band (two circular arcs,
 * stroke 100, flat #e3e3e3) and a 26x19 dot grid that fades in from the left.
 * Both appear during f141-164 and slide during the second zoom; the dot
 * columns also cross-fade from their state-A ramp to a centred state-B ramp.
 */
export const Backdrop: React.FC<{f: number}> = ({f}) => {
  const fadeIn = prog(f, INTRO.arcsFadeIn[0], INTRO.arcsFadeIn[1]);
  if (fadeIn <= 0) return null;

  const p2 = prog(f, MODE.zoom2.range[0], MODE.zoom2.range[1], eOutQuint);
  const {a, b, crossing, color, shift} = MODE.arcs;
  const gx = shift * p2;

  // --- arc geometry: circle A (top) from off-screen down to the crossing, then circle B down past the bottom edge
  const thetaAEnd = (Math.atan2(crossing.y - a.cy, crossing.x - a.cx) * 180) / Math.PI;
  const thetaBStart = (Math.atan2(crossing.y - b.cy, crossing.x - b.cx) * 180) / Math.PI;

  const ptsA: Pt[] = [];
  const NA = 80;
  for (let i = 0; i <= NA; i++) ptsA.push(onCircle(a.cx, a.cy, a.r, mix(a.startDeg, thetaAEnd, i / NA)));
  const pathA = ptsA.map((p, i) => `${i === 0 ? 'M' : 'L'} ${fmt(p.x)} ${fmt(p.y)}`).join(' ');

  const ptsB: Pt[] = [];
  const NB = 60;
  for (let i = 0; i <= NB; i++) ptsB.push(onCircle(b.cx, b.cy, b.r, mix(thetaBStart, b.endDeg, i / NB)));
  const pathB = ptsB.map((p, i) => `${i === 0 ? 'M' : 'L'} ${fmt(p.x)} ${fmt(p.y)}`).join(' ');

  // --- dots
  const {col0, colPitch, cols, row0, rowPitch, rows, radius, alpha, rampStart, stateB} = MODE.dots;
  const dots = [];
  for (let c = 0; c < cols; c++) {
    const cx = col0 + c * colPitch;
    const fa = Math.min(1, Math.max(0, (cx - rampStart) / 423));
    const xb = cx + stateB.tx;
    const fb = Math.min(1, Math.max(0, (xb + 220) / 385)) * Math.min(1, Math.max(0, (590 - xb) / 425));
    const op = alpha * mix(fa, fb, p2);
    for (let r = 0; r < rows; r++) {
      dots.push(<circle key={`${c}-${r}`} cx={cx} cy={row0 + r * rowPitch} r={radius} fill="#000" opacity={op} />);
    }
  }

  return (
    <AbsoluteFill style={{opacity: fadeIn}}>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${gx}, 0)`}>
          <path d={pathA} fill="none" stroke={color} strokeWidth={a.stroke} strokeLinecap="round" strokeLinejoin="round" />
          <path d={pathB} fill="none" stroke={color} strokeWidth={b.stroke} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform={`translate(${stateB.tx * p2}, ${stateB.ty * p2})`}>{dots}</g>
      </svg>
    </AbsoluteFill>
  );
};