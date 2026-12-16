// The frame around every vertical stickman Short: the hand-drawn-line context, the paper page, the scenes (beats laid
// out on the voice timeline), voice-synced captions, the mixed soundtrack, then paper tooth + static grain on top.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {boilAt, BoilCtx} from '../kit/boil';
import {FilmGrain} from '../kit/Grain';
import {PaperTooth} from '../kit/Paper';
import {C, useFontsReady} from '../kit/theme';
import {VoiceCaptions, type Word} from './VoiceCaptions';

/** A beat on the voice timeline: [from, to) in seconds, drawn by a scene that gets t = frames since the beat began. */
export type ShortBeat = {id: string; from: number; to: number; S: React.FC<{t: number; dur: number}>};

export const ShortShell: React.FC<{slug: string; beats: ShortBeat[]; words: Word[]; hot?: string[]; capHide?: [number, number][]; capY?: number}> = ({
  slug, beats, words, hot, capHide, capY,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ready = useFontsReady();
  return (
    <BoilCtx.Provider value={boilAt(frame)}>
      <AbsoluteFill style={{backgroundColor: C.paper, overflow: 'hidden'}}>
        {ready
          ? beats.map((b) => {
              const from = Math.round(b.from * fps), to = Math.round(b.to * fps);
              return (
                <Sequence key={b.id} from={from} durationInFrames={Math.max(1, to - from)} layout="none">
                  <b.S t={frame - from} dur={to - from} />
                </Sequence>
              );
            })
          : null}
        {ready ? <VoiceCaptions words={words} frame={frame} fps={fps} hot={hot} hide={capHide} y={capY} /> : null}
        <Audio src={staticFile(`${slug}/assets/mix.wav`)} />
        <PaperTooth strength={0.85} />
        <FilmGrain strength={0.42} />
      </AbsoluteFill>
    </BoilCtx.Provider>
  );
};
