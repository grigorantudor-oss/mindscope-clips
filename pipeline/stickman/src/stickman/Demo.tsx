// Demo of the installed Stickman kit: the skill's two example beats (Open + Punch) wired with the skeleton from SKILL.md.
import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {boilAt, BoilCtx} from './kit/boil';
import {FilmGrain} from './kit/Grain';
import {getLayout} from './kit/layout';
import {PaperTooth} from './kit/Paper';
import {C, useFontsReady} from './kit/theme';
import {makeTimeline} from './kit/timeline';
import {type SceneProps} from './scenes/common';
import {Open} from './scenes/Open';
import {Punch} from './scenes/Punch';

export const DEMO_BEATS = [{id: 'open', sec: 4.5}, {id: 'punch', sec: 3}];
export const demoFrames = (fps: number) => makeTimeline(DEMO_BEATS, fps).total;

export const Demo: React.FC<{webcam?: boolean}> = ({webcam = false}) => {
  const frame = useCurrentFrame();
  const ready = useFontsReady();
  const {cx} = getLayout(webcam);
  const T = useMemo(() => makeTimeline(DEMO_BEATS, 50), []);
  const scenes: Record<string, React.FC<SceneProps>> = {open: Open, punch: Punch};
  return (
    <BoilCtx.Provider value={boilAt(frame)}>
      <AbsoluteFill style={{backgroundColor: C.paper, overflow: 'hidden'}}>
        {ready
          ? DEMO_BEATS.map((b) => {
              const S = scenes[b.id];
              return (
                <Sequence key={b.id} from={T.start(b.id)} durationInFrames={T.dur(b.id)} layout="none">
                  <S t={frame - T.start(b.id)} dur={T.dur(b.id)} cx={cx} webcam={webcam} />
                </Sequence>
              );
            })
          : null}
        <PaperTooth strength={0.85} />
        <FilmGrain strength={0.42} />
      </AbsoluteFill>
    </BoilCtx.Provider>
  );
};
