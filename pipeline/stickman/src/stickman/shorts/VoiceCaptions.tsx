// Voice-synced captions for vertical Shorts, the stickman way: Patrick Hand, ink on paper, 1-3 words at a time just below
// the middle; each word fades in on its own (6 frames) as it is spoken, key words in the ONE red. A paper-coloured halo
// (stroke under the fill) keeps them readable over drawings. Chunks swap 2 frames early and are laid out once (no shift).
import React from 'react';
import {C, clamp01, EASE, HAND} from '../kit/theme';

export type Word = {w: string; start: number; end: number};
type Chunk = {words: Word[]; start: number; end: number};

const PUNCT = /[.,!?;:…]$/;
export const chunkWords = (ws: Word[], maxWords = 3, maxChars = 18): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) out.push({words: cur, start: cur[0].start, end: cur[cur.length - 1].end});
    cur = [];
  };
  for (const w of ws) {
    const len = cur.reduce((a, x) => a + x.w.length + 1, 0) + w.w.length;
    const gap = cur.length ? w.start - cur[cur.length - 1].end : 0;
    if (cur.length && (cur.length >= maxWords || len > maxChars || gap > 0.35)) flush();
    cur.push(w);
    if (PUNCT.test(w.w)) flush();
  }
  flush();
  return out;
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%°'-]/g, '');

export const VoiceCaptions: React.FC<{
  words: Word[]; frame: number; fps: number; x?: number; y?: number; size?: number; hot?: string[]; hide?: [number, number][];
}> = ({words, frame, fps, x = 540, y = 1330, size = 86, hot = [], hide = []}) => {
  const chunks = React.useMemo(() => chunkWords(words), [words]);
  const t = frame / fps + 2 / fps; // swap 2 frames early
  if (hide.some(([a, b]) => frame / fps >= a && frame / fps < b)) return null;
  let k = -1;
  for (let i = 0; i < chunks.length; i++) if (chunks[i].start <= t) k = i;
  if (k < 0) return null;
  const ch = chunks[k], next = chunks[k + 1];
  const holdEnd = next ? Math.min(next.start, ch.end + 0.7) : ch.end + 0.7;
  if (t > holdEnd) return null;
  const hotSet = new Set(hot.map(norm));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <text x={x} y={y} textAnchor="middle" fontFamily={HAND} fontSize={size} fill={C.ink} stroke={C.paper} strokeWidth={size * 0.16}
        strokeLinejoin="round" paintOrder="stroke" textRendering="geometricPrecision" style={{whiteSpace: 'pre'}}>
        {ch.words.map((w, i) => (
          <tspan key={i} fill={hotSet.has(norm(w.w)) ? C.red : undefined} fillOpacity={EASE.out(clamp01(((t - w.start) * fps) / 6))}
            strokeOpacity={EASE.out(clamp01(((t - w.start) * fps) / 6))}>
            {w.w + (i < ch.words.length - 1 ? ' ' : '')}
          </tspan>
        ))}
      </text>
    </svg>
  );
};
