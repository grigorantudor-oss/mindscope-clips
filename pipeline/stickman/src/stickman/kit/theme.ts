// Stickman theme: palette, line weight, fonts, easing and the font-ready gate.
// Fonts are loaded from local files (public/fonts, copied from @fontsource) instead of Google Fonts: this workspace
// cannot reach fonts.googleapis.com. Patrick Hand carries latin-ext (Romanian ș ț ă î â); Permanent Marker is latin only.
import {loadFont} from '@remotion/fonts';
import {useEffect, useState} from 'react';
import {continueRender, delayRender, Easing, staticFile} from 'remotion';

export const MARKER = 'Permanent Marker'; // big punch words (black or red)
export const HAND = 'Patrick Hand'; // captions, labels, speech
const marker = {waitUntilDone: () => loadFont({family: MARKER, url: staticFile('fonts/PermanentMarker.woff2'), weight: '400'})};
const hand = {waitUntilDone: () => Promise.all([
  loadFont({family: HAND, url: staticFile('fonts/PatrickHand-latin.woff2'), weight: '400', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'}),
  loadFont({family: HAND, url: staticFile('fonts/PatrickHand-latin-ext.woff2'), weight: '400', unicodeRange: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF'}),
])};

// paper = white with an invisible warm tint, ink = every line, red = the ONE accent, blue = at most one prop per scene
export const C = {paper: '#FCFBF8', ink: '#141414', red: '#E8352E', blue: '#2D7FF9'};
export const LW = 9; // line weight at scale 1 (round caps, round joins)

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
/**
 * Every move is eased (slow in, slow out); nothing is linear, nothing overshoots.
 * inOut = a pose-to-pose glide, out = an arrival (fast start, long soft landing), in = a departure / a fall,
 * soft = a gentle sway, snap = a fast move that still lands softly (a zoom punch, arms flying up).
 */
export const EASE = {
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  soft: Easing.bezier(0.45, 0, 0.55, 1),
  snap: Easing.bezier(0.2, 0.9, 0.25, 1),
};
/** 0..1 progress of the window [from, from + len] (frames), eased */
export const prog = (t: number, from: number, len: number, ease: (x: number) => number = EASE.inOut) => ease(clamp01((t - from) / Math.max(1, len)));
/** A 0 -> 1 -> 0 bump over [from, from + len] (smooth both ways): blinks, nods, a gulp. */
export const bump = (t: number, from: number, len: number) => {
  const u = clamp01((t - from) / Math.max(1, len));
  return Math.sin(Math.PI * u) ** 2;
};
/** Seeded blink: 0 open .. 1 shut, a 9-frame close-and-open about every `period` frames (never on a fixed beat). */
export const blinkAt = (t: number, seed: number, period = 170) => {
  const p = period + (seed % 7) * 11, ph = (((t + seed * 53) % p) + p) % p;
  return ph < 9 ? Math.sin((Math.PI * ph) / 9) ** 1.5 : 0;
};

let isReady = false;
const ready = Promise.all([marker.waitUntilDone(), hand.waitUntilDone()]).then(() => void (isReady = true));
/** Mount text only once the fonts are in: a measurement taken earlier is cached with the fallback font. */
export const useFontsReady = () => {
  const [handle] = useState(() => (isReady ? null : delayRender('stickman fonts')));
  const [ok, setOk] = useState(isReady);
  useEffect(() => void (ok || ready.then(() => setOk(true))), [ok]);
  useEffect(() => void (ok && handle !== null && continueRender(handle)), [ok, handle]);
  return ok;
};
