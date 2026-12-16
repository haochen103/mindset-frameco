import React from 'react';
import {Composition} from 'remotion';
import {Mindset} from './Mindset';
import {DURATION, FPS, HEIGHT, WIDTH} from './constants';
import {loadFonts} from './fonts';

loadFonts();

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Mindset"
      component={Mindset}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};