import React from 'react';

/**
 * Fitted SVG text: rendered at local (0,0) and placed with
 * translate(tx, baseline) scale(sx, sy) so the measured ink box matches the reference.
 */
export const FittedText: React.FC<{
  text: string;
  tx: number;
  baseline: number;
  sx?: number;
  sy?: number;
  fontSize: number;
  fontWeight?: number;
  fontFamily?: string;
  fontStyle?: 'normal' | 'italic';
  fill: string;
  letterSpacing?: number;
  opacity?: number;
}> = ({text, tx, baseline, sx = 1, sy = 1, fontSize, fontWeight = 800, fontFamily = "'Inter Tight', sans-serif", fontStyle = 'normal', fill, letterSpacing, opacity}) => {
  return (
    <g transform={`translate(${tx}, ${baseline}) scale(${sx}, ${sy})`} style={{opacity}}>
      <text
        x={0}
        y={0}
        fontFamily={fontFamily}
        fontStyle={fontStyle}
        fontWeight={fontWeight}
        fontSize={fontSize}
        fill={fill}
        letterSpacing={letterSpacing}
      >
        {text}
      </text>
    </g>
  );
};