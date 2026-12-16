import React from 'react';
import {HEIGHT, HANDLE, WIDTH} from './constants';
import {FittedText} from './FittedText';

/** Constant top-layer "@frameco" handle, fixed for the whole clip. */
export const Handle: React.FC = () => {
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      <FittedText text={HANDLE.text} tx={HANDLE.tx} baseline={HANDLE.baseline} sx={HANDLE.sx} sy={HANDLE.sy} fontSize={HANDLE.size} fill="#0a0a0a" />
    </svg>
  );
};