import React from 'react';
import {AbsoluteFill} from 'remotion';

/** Fixed radial gradient: bright center (~#fbfbfb) falling off to ~#e6e6e6 at the corners. */
export const Background: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 68% 50% at 50% 46%, #fbfbfb 0%, #f8f8f8 30%, #f2f2f2 58%, #e9e9e9 82%, #e5e5e5 100%)',
      }}
    />
  );
};