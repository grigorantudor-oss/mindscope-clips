import React from 'react';
import {Composition} from 'remotion';
import {Demo, demoFrames} from './stickman/Demo';
import {VTest} from './stickman/shorts/VTest';
import {DUR_FRAMES as ES_DUR, EarthStopTest} from './clips/earthstop-test/Clip';
import {DUR_FRAMES as ES2_DUR, EarthStopTest2} from './clips/earthstop-test2/Clip';
import {DUR_FRAMES as BH_DUR, BlackHole} from './clips/blackhole/Clip';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StickmanDemo" component={Demo} durationInFrames={demoFrames(50)} fps={50} width={1920} height={1080} defaultProps={{webcam: false}} />
    <Composition id="EarthStopTest" component={EarthStopTest} durationInFrames={ES_DUR} fps={50} width={1080} height={1920} />
    <Composition id="EarthStopTest2" component={EarthStopTest2} durationInFrames={ES2_DUR} fps={50} width={1080} height={1920} />
    <Composition id="BlackHole" component={BlackHole} durationInFrames={BH_DUR} fps={50} width={1080} height={1920} />
    <Composition id="VTest" component={VTest} durationInFrames={100} fps={50} width={1080} height={1920} />
  </>
);
