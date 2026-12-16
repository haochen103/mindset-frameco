import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {HEIGHT, INTRO, WIDTH} from './constants';
import {FittedText} from './FittedText';
import {eOutCubic, mix, mixRgb, prog} from './lib';
import {zig1X, zig2X} from './zigzag';

const ZIG_POINTS = '0,9 22,36 38,0 64,28 79,2';

const Zigzag: React.FC<{top: number; x: number}> = ({top, x}) => {
  if (x > WIDTH || x + 80 < 0) return null;
  return (
    <svg width={80} height={37} viewBox="0 0 80 37" style={{position: 'absolute', left: x, top, overflow: 'visible'}}>
      <polyline points={ZIG_POINTS} fill="none" stroke="#3d3d3d" strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

/**
 * Scene 1 (f0-160): "our brains" headline with a small gray brain in the
 * headline, funnel + vertical line, timed subtitle words, and two ECG-like
 * zigzag lines crossing at y=316 and y=1060.
 */
export const IntroScene: React.FC<{f: number}> = ({f}) => {
  const fadeOut = 1 - prog(f, INTRO.fadeOut[0], INTRO.fadeOut[1]);
  if (fadeOut <= 0) return null;

  const tone = prog(f, 0, INTRO.titleFadeEnd, eOutCubic);
  const titleColor = mixRgb([158, 158, 158], [10, 10, 10], tone);
  const grayBrightness = mix(0.61, 0.61, tone); // small brain stays mid-dark gray for the whole intro
  const drawOpacity = mix(0.4, 1, tone);

  // ---- zigzag lines: keyframed x positions measured on the reference ----
  const z1x = zig1X(f);
  const z2x = zig2X(f);

  const sb = INTRO.smallBrain;
  const g = INTRO.glyphs;
  const ig = INTRO.iGlyph;
  const modesP = prog(f, INTRO.modes.start, INTRO.modes.end);

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
        {/* headline: fitted glyphs "b r" + drawn "i" + fitted "n s" */}
        <FittedText text="b" tx={g.b.tx} baseline={INTRO.titleBaseline} sx={g.b.sx} sy={g.b.sy} fontSize={INTRO.titleSize} fill={titleColor} />
        <FittedText text="r" tx={g.r.tx} baseline={INTRO.titleBaseline} sx={g.r.sx} sy={g.r.sy} fontSize={INTRO.titleSize} fill={titleColor} />
        <rect x={ig.stemX} y={ig.stemTop} width={ig.stemW} height={ig.stemH} fill={titleColor} />
        <ellipse cx={ig.dotCx} cy={ig.dotCy} rx={ig.dotRx} ry={ig.dotRy} fill={titleColor} />
        <FittedText text="n" tx={g.n.tx} baseline={INTRO.titleBaseline} sx={g.n.sx} sy={g.n.sy} fontSize={INTRO.titleSize} fill={titleColor} />
        <FittedText text="s" tx={g.s.tx} baseline={INTRO.titleBaseline} sx={g.s.sx} sy={g.s.sy} fontSize={INTRO.titleSize} fill={titleColor} />
        <FittedText text="our" tx={INTRO.ourText.tx} baseline={598.3} sx={INTRO.ourText.sx} fontSize={27} fill={titleColor} />

        {/* subtitle */}
        <g fontFamily="'Inter Tight', sans-serif" fontWeight={700} fontSize={INTRO.subSize} fill="#0d0d0d">
          {INTRO.subWords.map((w) => {
            const p = prog(f, w.start, w.end);
            if (p <= 0) return null;
            return (
              <text key={w.text} x={w.x} y={INTRO.subBaseline} style={{opacity: p}}>
                {w.text}
              </text>
            );
          })}
        </g>
        <text
          x={INTRO.modes.x}
          y={INTRO.modes.baseline}
          fontFamily="'Inter Tight', sans-serif"
          fontWeight={700}
          fontSize={INTRO.modes.size}
          fill="#fc6977"
          style={{opacity: modesP}}
        >
          {INTRO.modes.text}
        </text>
      </svg>

      {/* small gray brain sitting in the "br__ins" hole */}
      <Img
        src={staticFile('brain.png')}
        style={{
          position: 'absolute',
          left: sb.left,
          top: sb.top,
          width: sb.width,
          height: sb.height,
          objectFit: 'fill',
          filter: `grayscale(1) brightness(${grayBrightness})`,
        }}
      />

      {/* funnel + vertical line */}
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0, opacity: drawOpacity}}>
        <polygon
          points={`${INTRO.funnel.topLeft},${INTRO.funnel.topY} ${INTRO.funnel.topRight},${INTRO.funnel.topY} ${INTRO.funnel.apexX},${INTRO.funnel.apexY}`}
          fill="#c9c9c9"
        />
        <rect x={INTRO.line.x} y={INTRO.line.top} width={INTRO.line.width} height={HEIGHT - INTRO.line.top} fill="#a5a5a5" />
      </svg>

      {/* ECG-like zigzag lines */}
      <Zigzag top={INTRO.zig1.top} x={z1x} />
      <Zigzag top={INTRO.zig2.top} x={z2x} />
    </AbsoluteFill>
  );
};