// The shot camera. Shots change with HARD CUTS. A hold is perfectly STILL (a slow drift makes lines and text shimmer);
// the camera only moves on purpose: an eased creep (moves) or a comedic zoom punch (x1.15 in 10 frames, a fast start
// and a soft landing, no overshoot), and it stays in until the next cut.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {clamp01, EASE} from './theme';

export type ZoomPunch = {at: number; to?: number; len?: number; x?: number; y?: number};
export const punchScale = (t: number, p: ZoomPunch) => 1 + ((p.to ?? 1.15) - 1) * EASE.snap(clamp01((t - p.at) / (p.len ?? 10)));
/** A deliberate camera move: from frame `at`, over `len` frames, scale by `to` (eased in and out), then hold. */
export type CamMove = {at: number; len: number; to: number; x?: number; y?: number};
export const moveScale = (t: number, m: CamMove) => 1 + (m.to - 1) * EASE.inOut(clamp01((t - m.at) / Math.max(1, m.len)));

/** t = frames since the shot began; (x, y) = what moves and punches close in on. */
export const Camera: React.FC<{t: number; dur?: number; x: number; y: number; moves?: CamMove[]; punches?: ZoomPunch[]; children: React.ReactNode}> = ({
  t, x, y, moves = [], punches = [], children,
}) => {
  const layers = [...moves.map((m) => ({k: moveScale(t, m), x: m.x ?? x, y: m.y ?? y})), ...punches.map((p) => ({k: punchScale(t, p), x: p.x ?? x, y: p.y ?? y}))];
  return layers.reduceRight<React.ReactNode>(
    (acc, l, i) => (
      <AbsoluteFill key={i} style={{transformOrigin: `${l.x}px ${l.y}px`, transform: `scale(${l.k.toFixed(5)})`}}>
        {acc}
      </AbsoluteFill>
    ),
    <AbsoluteFill>{children}</AbsoluteFill>,
  ) as React.ReactElement;
};

/** A full-frame SVG drawing surface (user units = pixels of the composition: 1920 x 1080, or 1080 x 1920 for Shorts). */
export const Sheet: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {width, height} = useVideoConfig();
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {children}
    </svg>
  );
};
