import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Backdrop} from './Backdrop';
import {Background} from './Background';
import {Handle} from './Handle';
import {IntroScene} from './IntroScene';
import {ModeScene} from './ModeScene';

/**
 * "Mindset · FrameCo" — 720x1280, 60fps, 592 frames.
 * Layer order: gradient bg -> arcs & dots -> intro -> coral brain & lists -> handle.
 */
export const Mindset: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#f3f3f3', overflow: 'hidden'}}>
      <Background />
      <Backdrop f={f} />
      <IntroScene f={f} />
      <ModeScene f={f} />
      <Handle />
    </AbsoluteFill>
  );
};