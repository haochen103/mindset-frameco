import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {HEIGHT, LIST1, LIST2, LIST_LINE, MODE, WIDTH} from './constants';
import {FittedText} from './FittedText';
import {eInOutCubic, eOutCubic, eOutQuart, eOutQuint, mix, prog} from './lib';

const ListItem: React.FC<{f: number; text: string; tx: number; sx: number; baseline: number; start: number}> = ({
  f,
  text,
  tx,
  sx,
  baseline,
  start,
}) => {
  const p = prog(f, start, start + LIST_LINE.dur, eOutCubic);
  if (p <= 0) return null;
  return (
    <g style={{opacity: p, filter: p < 1 ? `blur(${(1 - p) * LIST_LINE.blurMax}px)` : undefined}}>
      <FittedText text={text} tx={tx} baseline={baseline} sx={sx} fontSize={MODE.listSize} fontWeight={500} fontFamily="'Playfair Display', serif" fontStyle="italic" fill="#0d0d0d" />
    </g>
  );
};

const Bullet: React.FC<{f: number; cx: number; cy: number; r: number; start: number}> = ({f, cx, cy, r, start}) => {
  const p = prog(f, start, start + LIST_LINE.dur, eOutCubic);
  if (p <= 0) return null;
  return <circle cx={cx} cy={cy} r={r} fill="#0d0d0d" style={{opacity: p}} />;
};

/**
 * Scene 2 (f126-end): the coral 3D brain rises from the bottom, settles,
 * zooms twice, and two stacked Playfair Display italic lists appear
 * (top-left / bottom-right).
 */
export const ModeScene: React.FC<{f: number}> = ({f}) => {
  const {brainWorld: bw, rise, zoom1, zoom2} = MODE;

  // entry rise: top y(f) = 462 + 682 * exp(-(f-129)/8.37)
  const riseOffset =
    f >= rise.delay ? rise.amp * Math.exp(-(f - rise.delay) / rise.tau) : rise.amp * Math.exp((rise.delay - f) / rise.tau);

  // settle nudge downward (+13px between f174-188)
  const settle = prog(f, MODE.settle[0], MODE.settle[1], eInOutCubic);

  // zoom 1 then zoom 2 (sequential)
  const t1 = prog(f, zoom1.range[0], zoom1.range[1], eOutQuart);
  const t2 = prog(f, zoom2.range[0], zoom2.range[1], eOutQuint);

  const s = mix(mix(1, zoom1.s, t1), zoom2.s, t2);
  const tx = mix(zoom1.tx * t1, zoom2.tx, t2);
  const ty = mix(zoom1.ty * t1, zoom2.ty, t2);

  // rise + settle live in world space (before the zoom transform); the ty targets
  // already include "-13 * s" so the settled brain lands on the measured S1/S2 boxes.
  const wx = riseOffset + MODE.settleDy * settle;
  const screenTy = ty + wx * s;

  const enterOpacity = prog(f, MODE.brainEnter.opacity[0], MODE.brainEnter.opacity[1]);
  const enterBlur = mix(MODE.brainEnter.blurMax, 0, prog(f, MODE.brainEnter.blur[0], MODE.brainEnter.blur[1], eOutCubic));

  const end = MODE.listsEndFade;
  const listsOpacity = interpolate(f, end.frames, end.opacity, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const list1Opacity = 1 - prog(f, MODE.list1FadeOut[0], MODE.list1FadeOut[1]);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* world-space container: translate(tx, ty) scale(s), origin 0 0 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: WIDTH,
          height: HEIGHT,
          transformOrigin: '0 0',
          transform: `translate(${tx}px, ${screenTy}px) scale(${s})`,
        }}
      >
        <Img
          src={staticFile('brain.png')}
          style={{
            position: 'absolute',
            left: bw.left,
            top: bw.top,
            width: bw.width,
            height: bw.height,
            objectFit: 'fill',
            opacity: enterOpacity,
            filter: enterBlur > 0.05 ? `blur(${enterBlur}px)` : undefined,
          }}
        />
      </div>

      {/* lists: screen-space overlay (they never zoom) */}
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0, opacity: listsOpacity}}>
        <g style={{opacity: list1Opacity}}>
          {LIST1.items.map((it) => (
            <g key={it.text}>
              <Bullet f={f} cx={LIST1.bulletX} cy={it.baseline - 33.5} r={LIST1.bulletR} start={it.start} />
              <ListItem f={f} text={it.text} tx={it.tx} sx={it.sx} baseline={it.baseline} start={it.start} />
            </g>
          ))}
        </g>
        {LIST2.items.map((it) => (
          <g key={it.text}>
            <Bullet f={f} cx={LIST2.bulletX} cy={it.baseline - 33.5} r={LIST2.bulletR} start={it.start} />
            <ListItem f={f} text={it.text} tx={it.tx} sx={it.sx} baseline={it.baseline} start={it.start} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};