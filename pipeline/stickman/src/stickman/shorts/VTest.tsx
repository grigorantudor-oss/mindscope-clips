// Vertical smoke test: Steve front-on at the bottom, a punch word on top, a voice caption below the middle.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {boilAt, BoilCtx} from '../kit/boil';
import {Camera, Sheet} from '../kit/Camera';
import {FilmGrain} from '../kit/Grain';
import {PaperTooth} from '../kit/Paper';
import {FACE, Shadow, Stick} from '../kit/Stick';
import {blinkAt, C, useFontsReady} from '../kit/theme';
import {Punch} from '../kit/Type';
import {frontIdle, frontStand} from '../scenes/common';
import {VoiceCaptions} from './VoiceCaptions';

export const VTest: React.FC = () => {
  const t = useCurrentFrame(), ready = useFontsReady();
  const G = 1460, s = 2.1, F = frontStand(540, G, s, {}, 22);
  const p = frontIdle(F, t, G, s, 22);
  const words = [{w: 'Your', start: 0, end: 0.2}, {w: 'brain', start: 0.2, end: 0.5}, {w: 'lies.', start: 0.5, end: 0.9}];
  return (
    <BoilCtx.Provider value={boilAt(t)}>
      <AbsoluteFill style={{backgroundColor: C.paper}}>
        {ready ? (
          <>
            <Camera t={t} x={540} y={900}>
              <Sheet>
                <Shadow x={540} ground={G} s={s} />
                <Stick pose={p} s={s} face={FACE.shock} blink={blinkAt(t, 2)} />
                <Punch text="WAIT." x={540} y={330} size={190} t={t} at={0} color={C.red} line={C.ink} />
              </Sheet>
            </Camera>
            <VoiceCaptions words={words} frame={t} fps={50} hot={['brain']} />
          </>
        ) : null}
        <PaperTooth strength={0.85} />
        <FilmGrain strength={0.42} />
      </AbsoluteFill>
    </BoilCtx.Provider>
  );
};
