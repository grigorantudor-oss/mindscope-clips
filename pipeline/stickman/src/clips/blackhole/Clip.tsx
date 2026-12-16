// "What happens if you fall into a black hole?" (stickman + real 3D, vertical 9:16, 50 fps, ~36.8 s, loops).
// Leo (plain Steve, right, faces left, voice A) asks; Ava (glasses + bowler, left, faces right, voice B) answers.
// The black hole is REAL 3D: a physically traced Schwarzschild black hole (tools/bh.c: lensed disk, Doppler, star
// field) playing in a round window torn in the paper. A small one stretches Leo into a noodle (a real 3D plate of
// spaghetti pops up on "spaghettification"); a giant one lets him float across the edge, 13 s on a stopwatch, then
// spaghetti anyway. Outside, Ava watches through a telescope: he slows down, reddens and freezes just before the edge.
// "One more question" puts everything back to frame 0 (title, window, poses), so the clip loops.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {ellipse, type P} from '../../stickman/kit/boil';
import {Sheet} from '../../stickman/kit/Camera';
import {Arrow, drawP, Ink} from '../../stickman/kit/Ink';
import {idle, lerpPose, pose, type Pose, track} from '../../stickman/kit/rig';
import {FACE, type Face, type Hand, Shadow, Stick} from '../../stickman/kit/Stick';
import {blinkAt, bump, C, clamp01, EASE, HAND, LW, MARKER, mix, prog} from '../../stickman/kit/theme';
import {Caption, Punch} from '../../stickman/kit/Type';
import {feetOn, sideStand} from '../../stickman/scenes/common';
import {Spaghetti3D} from '../../stickman/three/Spaghetti3D';
import {ShortShell} from '../../stickman/shorts/ShortShell';
import meta from './meta.json';
import talk from './talk.json';
import words from './words.json';

const FPS = 50, f = (s: number) => Math.round(s * FPS);
const W = words as {words: {w: string; start: number; end: number; line: number}[]; lines: {i: number; start: number; end: number}[]};
const ws = (line: number, word: string) => W.words.find((x) => x.line === line && x.w.toLowerCase().startsWith(word.toLowerCase()))!.start;
const LS = (i: number) => W.lines[i - 1].start, LE = (i: number) => W.lines[i - 1].end;
export const DUR_FRAMES = Math.ceil((meta as {dur: number}).dur * FPS);
const END = DUR_FRAMES;

const G = 1560, S = 1.6, LX = 760, AX = 320;
const mouth = (v: number, base: Face): Face => (v > 0.42 ? {...base, mouth: 'open'} : v > 0.16 ? {...base, mouth: 'o'} : base);
const talkAt = (who: 'A' | 'B', t: number) => {
  const a = (talk as {A: number[]; B: number[]})[who];
  return a[Math.max(0, Math.min(a.length - 1, Math.round(t)))] ?? 0;
};
/** eased keyframes of number arrays: [frame, values] (holds when two keys are equal) */
const keys = (t: number, ks: [number, number[]][], e: (x: number) => number = EASE.inOut): number[] => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++)
    if (t <= ks[i][0]) {
      const [a, va] = ks[i - 1], [b, vb] = ks[i], u = e(clamp01((t - a) / Math.max(1, b - a)));
      return va.map((v, k) => mix(v, vb[k], u));
    }
  return ks[ks.length - 1][1];
};
const HText: React.FC<{x: number; y: number; size: number; text: string; color?: string; op?: number; anchor?: 'start' | 'middle' | 'end'; font?: string}> = ({
  x, y, size, text, color = C.ink, op = 1, anchor = 'middle', font = HAND,
}) =>
  op <= 0 ? null : (
    <text x={x} y={y} fontFamily={font} fontSize={size} fill={color} stroke={C.paper} strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke"
      textAnchor={anchor} opacity={op} style={{whiteSpace: 'pre'}}>
      {text}
    </text>
  );
const fade = (t: number, a: number, b: number, len = 8) => clamp01((t - a) / len) * (1 - clamp01((t - b) / len));

// ---------------- the window into space (the traced black hole video) ----------------
const SHADOW = 0.111; // shadow radius as a fraction of the shown video size (b_c = 2.6 r_s seen from 24 r_s, 52 deg FOV)
const BHWindow: React.FC<{cx: number; cy: number; r: number; vs: number}> = ({cx, cy, r, vs}) => (
  <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: '50%', overflow: 'hidden', background: '#000'}}>
    <OffthreadVideo src={staticFile('blackhole/bh.mp4')} muted style={{position: 'absolute', left: r - vs / 2, top: r - vs / 2, width: vs, height: vs}} />
  </div>
);

// ---------------- props drawn in ink ----------------
const Stopwatch: React.FC<{x: number; y: number; r: number; t: number; t0: number; op: number}> = ({x, y, r, t, t0, op}) => {
  if (op <= 0) return null;
  const u = clamp01((t - t0) / f(1.17)), left = Math.max(0, Math.ceil(13 * (1 - u) - 1e-6));
  const a = -Math.PI / 2 + u * Math.PI * 2 * 0.96;
  return (
    <g opacity={op}>
      <Ink pts={[[x - 16, y - r - 30], [x + 16, y - r - 30], [x + 16, y - r - 6], [x - 16, y - r - 6]]} closed seed="sw.c" fill={C.paper} w={LW * 0.8} />
      <Ink pts={ellipse(x, y, r, r, 40)} smooth closed seed="sw" fill={C.paper} w={LW} />
      {Array.from({length: 12}, (_, i) => {
        const b = (i / 12) * Math.PI * 2;
        return <line key={i} x1={x + Math.cos(b) * r * 0.8} y1={y + Math.sin(b) * r * 0.8} x2={x + Math.cos(b) * r * 0.9} y2={y + Math.sin(b) * r * 0.9} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />;
      })}
      <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.72} y2={y + Math.sin(a) * r * 0.72} stroke={C.red} strokeWidth={8} strokeLinecap="round" />
      <text x={x} y={y + r * 0.42} textAnchor="middle" fontFamily={MARKER} fontSize={r * 0.62} fill={C.ink}>{left}</text>
    </g>
  );
};
const Clock: React.FC<{x: number; y: number; r: number; ang: number; op: number}> = ({x, y, r, ang, op}) =>
  op <= 0 ? null : (
    <g opacity={op}>
      <Ink pts={ellipse(x, y, r, r, 32)} smooth closed seed="clk" fill={C.paper} w={LW * 0.7} />
      <line x1={x} y1={y} x2={x + Math.sin(ang) * r * 0.75} y2={y - Math.cos(ang) * r * 0.75} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.sin(ang / 12) * r * 0.5} y2={y - Math.cos(ang / 12) * r * 0.5} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
/** a red dashed ring round the shadow ("the edge") */
const DashRing: React.FC<{cx: number; cy: number; r: number; p: number}> = ({cx, cy, r, p}) => (
  <g>
    {Array.from({length: 18}, (_, i) => {
      const a0 = (i / 18) * Math.PI * 2 - Math.PI / 2, a1 = a0 + (Math.PI * 2) / 18 * 0.55;
      if (i / 18 > p) return null;
      const pts: P[] = Array.from({length: 5}, (_, k) => [cx + Math.cos(mix(a0, a1, k / 4)) * r, cy + Math.sin(mix(a0, a1, k / 4)) * r]);
      return <Ink key={i} pts={pts} smooth seed={`ring${i}`} color={C.red} w={LW * 0.75} step={40} />;
    })}
  </g>
);

// figure filters: a paper halo so the ink reads on the black window, and a "redshift" tint (dark lines -> red)
const Filters: React.FC<{red: number}> = ({red}) => {
  const k = red, L = (a: number, b: number) => `${((1 - k) * a + k * b).toFixed(4)}`;
  // red(L) = red + (paper - red) * L, L = mean(R, G, B); blended with identity by k
  const row = (i: number, c0: number, c1: number) => {
    const s = (c1 - c0) / 3, id = [0, 0, 0];
    id[i] = 1;
    return `${L(id[0], s)} ${L(id[1], s)} ${L(id[2], s)} 0 ${L(0, c0)}`;
  };
  return (
    <defs>
      <style>{'.nss path, .nss ellipse, .nss circle, .nss line { vector-effect: non-scaling-stroke; }'}</style>
      <filter id="halo" x="-40%" y="-40%" width="180%" height="180%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d" />
        <feFlood floodColor={C.paper} result="p" />
        <feComposite in="p" in2="d" operator="in" result="w" />
        <feMerge><feMergeNode in="w" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id="redden" x="-10%" y="-10%" width="120%" height="120%">
        <feColorMatrix type="matrix" values={`${row(0, 0.91, 0.99)}  ${row(1, 0.21, 0.98)}  ${row(2, 0.18, 0.97)}  0 0 0 1 0`} />
      </filter>
    </defs>
  );
};

const Scene: React.FC<{t: number; dur: number}> = ({t}) => {
  // ---------------- timing (frames) from the voice
  const l2 = f(LS(2)), tSize = f(ws(2, 'size')), l3 = f(LS(3)), l4 = f(LS(4)), tFeet = f(ws(4, 'feet')), tPull = f(ws(4, 'pulled'));
  const tStr = f(ws(4, 'stretched')), l5 = f(LS(5)), l6 = f(LS(6)), tSpag = f(ws(6, 'spaghett')), l7 = f(LS(7)), tGiant = f(ws(7, 'giant'));
  const l8 = f(LS(8)), tEdge = f(ws(8, 'edge')), tThing = f(ws(8, 'thing')), l9 = f(LS(9)), l10 = f(LS(10)), t13 = f(ws(10, 'thirteen'));
  const l11 = f(LS(11)), tSpag2 = f(ws(11, 'spaghetti')), l12 = f(LS(12)), l13 = f(LS(13)), tSlow = f(ws(13, 'slow')), tFreeze = f(ws(13, 'freeze'));
  const l14 = f(LS(14)), l15 = f(LS(15)), tFrozen = f(ws(15, 'frozen')), l16 = f(LS(16)), tOne = f(ws(16, 'One'));

  // ---------------- the window: hook -> small -> giant -> outside view -> hook again
  const HOOK = [540, 700, 300, 760], SMALL = [540, 560, 190, 520], GIANT = [540, 610, 452, 1520], OUT = [540, 640, 330, 830];
  const [wx, wy, wr, wv] = keys(t, [
    [0, HOOK], [l3 - 2, HOOK], [l3 + 16, SMALL], [tGiant - 4, SMALL], [tGiant + 22, GIANT], [l12 - 1, GIANT], [l12, OUT], [l16 - 1, OUT], [l16, HOOK],
  ]);
  const shadowR = SHADOW * wv;

  // ---------------- Leo
  const L0 = sideStand(LX, G, S, {}, -1);
  const ASK: Pose = {...L0, aS: 28, aE: 40, bS: 18, bE: 34, tilt: 3};
  const ONE: Pose = {...L0, aS: 70, aE: 95, bS: 10, bE: 22, tilt: 4};
  const standLeo = (p: Pose) => feetOn(idle(p, t, 1, 1.3), [LX - 8 * S, G], [LX + 8 * S, G], S, -1);
  const lpStand = standLeo(track(t, [
    {t: 0, p: ASK}, {t: l2 - 6, p: ASK}, {t: l2 + 8, p: {...L0, aS: 10, aE: 20}}, {t: l3 - 4, p: L0}, {t: l3 + 8, p: {...ASK, aS: 34, aE: 50}},
    {t: l7 - 2, p: {...ASK, aS: 34, aE: 50}}, {t: l7 + 14, p: ASK}, {t: l8, p: ASK},
    {t: l16, p: L0}, {t: tOne - 6, p: L0}, {t: tOne + 8, p: ONE}, {t: END - 22, p: ONE}, {t: END - 2, p: ASK},
  ]));
  // local (hip at 0,0) poses for floating
  const LOC = (p: Pose): Pose => ({...p, x: 0, y: 0});
  const FLOAT: Pose = pose({x: 0, y: 0, aS: 62, aE: 28, bS: -48, bE: 30, aH: 22, aK: 38, bH: -16, bK: 26, tilt: 0});
  const CALM: Pose = pose({x: 0, y: 0, aS: 40, aE: 70, bS: -30, bE: 60, aH: 30, aK: 70, bH: 10, bK: 60, tilt: 8, lean: -6});
  const FALL: Pose = pose({x: 0, y: 0, aS: 150, aE: 25, bS: 125, bE: 40, aH: 28, aK: 45, bH: -18, bK: 30, tilt: -6});
  const hipY = L0.y;
  type Fl = {cx: number; cy: number; rot: number; sx: number; sy: number; s: number; p: Pose; face: Face; red: number; op: number; hands?: [Hand, Hand]; mouthOK: boolean};
  let fl: Fl | null = null;
  const wob = (a: number) => a * Math.sin(t * 0.22);
  if (t >= tFeet - 4 && t < l7 + 12) {
    // the small black hole: lifted feet-first, pulled up to the window, stretched into a noodle; snaps back on "giant"
    const lift = prog(t, tFeet - 4, f(0.95));
    const back = prog(t, l7, 12, EASE.in);
    const st = prog(t, tStr - 4, f(0.55), EASE.out) * (1 - back);
    const [cx, cy, sc] = keys(t, [[tFeet - 4, [LX, hipY, S]], [tFeet - 4 + f(0.95), [665, 905, 1.1]], [tStr + f(0.6), [615, 805, 1.1]], [l7 - 1, [605, 795, 1.1]], [l7 + 12, [LX, hipY, S]]]);
    const rot = mix(0, 180, lift) + mix(0, 180, back) + wob(5) * st;
    fl = {cx, cy, rot, sx: mix(1, 0.55, st), sy: mix(1, 2.1, st), s: sc, p: lerpPose(LOC(ASK), FLOAT, lift * (1 - back)),
      face: st > 0.2 || back > 0 ? {...FACE.shock, look: 0} : t > tPull ? FACE.worry : FACE.neutral, red: 0, op: 1, hands: st > 0.2 ? ['open', 'open'] : undefined, mouthOK: true};
  } else if (t >= l8 - 2 && t < l12) {
    // the giant one: floats up, calmly across the edge, into the dark; 13 s later, spaghetti anyway
    const path = keys(t, [[l8 - 2, [LX, hipY, S, 0]], [tEdge + 6, [735, 820, 1.08, -12]], [tThing + 4, [575, 655, 0.82, 6]], [l12, [548, 640, 0.78, 10]]]);
    const lift = prog(t, l8 - 2, 20);
    const st = prog(t, tSpag2 - 3, 18, EASE.out);
    const drift = 1 - prog(t, l9, 40);
    fl = {cx: path[0] + 10 * Math.sin(t * 0.05) * (1 - drift), cy: path[1] + 8 * Math.cos(t * 0.045) * (1 - drift), rot: path[3] + wob(4), sx: mix(1, 0.5, st), sy: mix(1, 2.8, st),
      s: path[2], p: lerpPose(LOC(ASK), CALM, lift), red: 0, op: 1, mouthOK: true,
      face: st > 0.2 ? {...FACE.shock, look: 0} : t >= t13 + 20 ? {...FACE.worry, look: 0} : t >= l9 - 2 ? {...FACE.joy, look: 0} : {...FACE.smug, look: 0.3},
      hands: st > 0.2 ? ['open', 'open'] : ['none', 'none']};
  } else if (t >= l12 && t < l16) {
    // outside view: he falls toward the edge at a steady pace, then (for Ava) slows, reddens and freezes just shy of it
    const ux = Math.cos(-0.7), uy = Math.sin(-0.7);
    const v = 55 / FPS, tau = 30, dMin = shadowR + 100, dS = dMin + v * tau, d0 = dS + v * (tSlow - l12);
    const d = t < tSlow ? d0 - v * (t - l12) : dMin + (dS - dMin) * Math.exp(-(t - tSlow) / tau);
    const lt = t < tSlow ? t : tSlow + tau * (1 - Math.exp(-(t - tSlow) / tau)); // his own clock, as Ava sees it
    const red = 0.92 * prog(t, tSlow, f(1.6), EASE.soft);
    const flail = (a: number, b: number) => 12 * Math.sin(lt * 0.35 + a) * b;
    fl = {cx: wx + ux * d, cy: wy + uy * d, rot: 50 + 4 * Math.sin(lt * 0.12), sx: 1, sy: 1, s: 0.52,
      p: {...FALL, aS: FALL.aS + flail(0, 1), bS: FALL.bS + flail(1.7, 1), aK: FALL.aK + flail(0.6, 0.8), bK: FALL.bK + flail(2.2, 0.8)},
      face: {...FACE.shock, look: 0}, red, op: 1 - 0.12 * red, hands: ['open', 'open'], mouthOK: t < tSlow};
  }
  const home = t < l2 || t >= END - 16;
  const leoFace = home ? {...FACE.neutral, lookY: -0.35} : t >= l16 ? FACE.happy : FACE.neutral;
  const leoLook = home ? 0.2 : t < l3 ? 0.75 : t >= l16 ? 0.6 : 0.4;

  // ---------------- Ava
  const A0 = sideStand(AX, G, S, {}, 1);
  const EXPL: Pose = {...A0, aS: 40, aE: 56, tilt: 2};
  const UP: Pose = {...A0, aS: 140, aE: 18, tilt: -4};
  const SCOPE: Pose = {...A0, aS: 118, aE: 6, bS: 100, bE: 30, tilt: -8, lean: -3};
  const ap = feetOn(idle(track(t, [
    {t: 0, p: A0}, {t: l2, p: A0}, {t: l2 + 8, p: EXPL}, {t: tSize - 4, p: UP}, {t: l3 - 2, p: UP}, {t: l3 + 10, p: A0},
    {t: l4, p: A0}, {t: l4 + 10, p: EXPL}, {t: LE(4) * FPS, p: A0}, {t: l6, p: A0}, {t: tSpag - 6, p: {...EXPL, aS: 70, aE: 30}}, {t: LE(6) * FPS, p: A0},
    {t: l8, p: A0}, {t: l8 + 10, p: EXPL}, {t: l9, p: A0}, {t: l10, p: A0}, {t: t13, p: UP}, {t: l11 + 10, p: EXPL}, {t: l12 - 1, p: A0},
    {t: l12 + 6, p: SCOPE}, {t: l16 - 1, p: SCOPE}, {t: l16 + 6, p: A0},
  ]), t, 3, 1.3), [AX + 8 * S, G], [AX - 8 * S, G], S, 1);
  const scoping = t >= l12 + 4 && t < l16;
  const avaFace: Face = scoping ? {...FACE.focus, lookY: -0.4} : t >= l4 && t < l7 ? {...FACE.neutral, lookY: -0.45} : FACE.neutral;
  const avaHands: [Hand, Hand] = scoping ? ['fist', 'fist'] : t >= tSize - 4 && t < l3 + 4 ? ['point', 'none'] : t >= t13 && t < l11 + 8 ? ['open', 'none'] : t > l2 + 6 && t < LE(2) * FPS ? ['open', 'none'] : ['none', 'none'];

  // ---------------- marks
  const titleOut = l2 - 8, retitle = END - f(1.02);
  const zoom = 1 + 0.06 * bump(t, tSpag, 22) + 0.05 * bump(t, t13, 20) + 0.05 * bump(t, tFrozen, 22);
  const red = fl?.red ?? 0;
  const ringP = t >= tEdge - 8 && t < l12 ? drawP(t, tEdge - 8, 18) : 0;
  const clockAng = (() => {
    const tau = 0.45 * FPS, w0 = 0.16;
    return t < tSlow ? w0 * (t - l12) : w0 * (tSlow - l12) + w0 * tau * (1 - Math.exp(-(t - tSlow) / tau));
  })();

  const leoFig = () => {
    if (!fl)
      return (
        <g filter="url(#halo)">
          <Stick pose={lpStand} f={-1} s={S} face={mouth(talkAt('A', t), leoFace)} look={leoLook} blink={blinkAt(t, 2)} seed="leo"
            hands={t >= tOne - 4 && t < END - 14 ? ['point', 'none'] : undefined} />
        </g>
      );
    return (
      <g filter="url(#halo)">
        <g filter={red > 0.01 ? 'url(#redden)' : undefined} opacity={fl.op}>
          <g className="nss" transform={`translate(${fl.cx.toFixed(2)} ${fl.cy.toFixed(2)}) rotate(${fl.rot.toFixed(2)}) scale(${fl.sx.toFixed(4)} ${fl.sy.toFixed(4)})`}>
            <Stick pose={fl.p} f={-1} s={fl.s} face={fl.mouthOK ? mouth(talkAt('A', t), fl.face) : fl.face} blink={fl.mouthOK ? blinkAt(t, 2) : 0} seed="leo" hands={fl.hands} />
          </g>
        </g>
      </g>
    );
  };
  const scope = (j: {hA: P; eA: P}) => {
    if (!scoping) return null;
    const dx = j.hA[0] - j.eA[0], dy = j.hA[1] - j.eA[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const a: P = [j.hA[0] - ux * 30, j.hA[1] - uy * 30], b: P = [j.hA[0] + ux * 120, j.hA[1] + uy * 120];
    const w0 = 13, w1 = 22;
    return (
      <Ink pts={[[a[0] + nx * w0, a[1] + ny * w0], [b[0] + nx * w1, b[1] + ny * w1], [b[0] - nx * w1, b[1] - ny * w1], [a[0] - nx * w0, a[1] - ny * w0]]}
        closed seed="scope" fill={C.paper} w={LW * 0.8} />
    );
  };
  const outLeo = fl && t >= l12 ? fl : null;

  return (
    <AbsoluteFill style={{transformOrigin: '540px 700px', transform: `scale(${zoom.toFixed(4)})`}}>
      <BHWindow cx={wx} cy={wy} r={wr} vs={wv} />
      <Spaghetti3D t={t} at={tSpag + 14} out={l7 - 6} x={850} y={1110} size={400} />
      <Spaghetti3D t={t} at={tSpag2 + 6} out={l12 - 8} x={860} y={1020} size={340} />
      <Sheet>
        <Filters red={red} />
        <Ink pts={ellipse(wx, wy, wr + 5, wr + 5, 64)} smooth closed seed="win" w={LW * 0.95} />
        {/* title: complete on frame 0; written back on at the end so the last frame matches the first */}
        <Punch text="WHAT IF YOU FALL INTO" x={540} y={170} size={66} t={t} at={-30} out={titleOut} />
        <Punch text="A BLACK HOLE?" x={540} y={312} size={118} t={t} at={-30} out={titleOut + 4} color={C.red} line={C.ink} seed="ul.bh" />
        <Punch text="WHAT IF YOU FALL INTO" x={540} y={170} size={66} t={t} at={retitle} />
        <Punch text="A BLACK HOLE?" x={540} y={312} size={118} t={t} at={retitle + 14} color={C.red} line={C.ink} seed="ul.bh" />
        {/* "depends on the size": a small one and a giant one */}
        {t >= tSize - 8 && t < l3 + 18 ? (
          <g opacity={1 - clamp01((t - l3 - 8) / 10)}>
            <Ink pts={ellipse(330, 250, 34, 34, 24)} smooth closed seed="c.s" fill={C.ink} p={drawP(t, tSize - 8, 10)} />
            <Ink pts={ellipse(720, 230, 92, 92, 40)} smooth closed seed="c.b" fill={C.ink} p={drawP(t, tSize - 2, 12)} />
            <Caption text="small" x={330} y={340} size={52} t={t} at={tSize - 2} />
            <Caption text="*GIANT*" x={720} y={372} size={60} t={t} at={tSize + 6} />
          </g>
        ) : null}
        {/* the small one */}
        <Caption text="a *small* one: up to ~30 Suns" x={540} y={300} size={54} t={t} at={l3 + 14} out={tSpag - 30} />
        {t >= tPull - 4 && t < tStr + 30 && fl ? (
          <g opacity={1 - clamp01((t - tStr - 20) / 10)}>
            <Arrow a={[fl.cx - 40, fl.cy - 60]} b={[wx + 30, wy + wr - 40]} seed="pull.f" color={C.red} w={LW} p={drawP(t, tPull - 4, 14)} head={30} />
            <Arrow a={[fl.cx + 30, fl.cy + 240]} b={[fl.cx + 50, fl.cy + 180]} seed="pull.h" w={LW * 0.7} p={drawP(t, tPull + 8, 10)} head={18} />
            <HText x={fl.cx - 215} y={fl.cy - 70} size={46} text="feet: BIG pull" color={C.red} op={clamp01((t - tPull - 6) / 6)} />
            <HText x={fl.cx + 150} y={fl.cy + 250} size={42} text="head: small pull" op={clamp01((t - tPull - 14) / 6)} />
          </g>
        ) : null}
        <Caption text="astronomers call it" x={540} y={150} size={50} t={t} at={tSpag - 8} out={l7 - 6} />
        <Punch text="SPAGHETTIFICATION" x={540} y={262} size={86} t={t} at={tSpag - 2} out={l7 - 6} color={C.red} line={C.ink} seed="ul.sp" len={22} />
        {/* the giant one */}
        <HText x={540} y={108} size={58} text="4.3 million Suns" color={C.red} op={fade(t, tGiant + 10, l9 - 10)} font={MARKER} />
        <HText x={540} y={156} size={38} text="(NASA's simulated black hole, like our galaxy's)" op={fade(t, tGiant + 18, l9 - 10)} />
        {ringP > 0 ? <DashRing cx={wx} cy={wy} r={shadowR + 8} p={ringP} /> : null}
        <HText x={wx + shadowR + 30} y={wy - shadowR - 14} size={46} text="THE EDGE" color={C.red} op={fade(t, tEdge, l9 + 10)} anchor="start" font={MARKER} />
        <HText x={wx - 150} y={wy + shadowR + 90} size={46} text="...nothing. yet." op={fade(t, tThing - 2, l9 + 20)} />
        <Stopwatch x={880} y={250} r={96} t={t} t0={t13} op={fade(t, t13 - 6, l12 - 6, 6)} />
        <HText x={880} y={410} size={44} text="12.8 s" color={C.red} op={fade(t, t13 + 4, l12 - 6)} font={MARKER} />
        <HText x={880} y={452} size={32} text="(NASA simulation)" op={fade(t, t13 + 10, l12 - 6)} />
        {/* the outside view */}
        {outLeo ? <Clock x={outLeo.cx + Math.cos(-0.7) * 150} y={outLeo.cy + Math.sin(-0.7) * 150} r={34} ang={clockAng} op={fade(t, l12 + 4, l16 - 4)} /> : null}
        <HText x={850} y={1020} size={46} text="slower..." op={fade(t, tSlow + 2, tFreeze + 4)} />
        <HText x={850} y={1020} size={46} text="redder, dimmer..." color={C.red} op={fade(t, tFreeze + 4, l15 - 6)} />
        <Punch text="FROZEN" x={540} y={240} size={120} t={t} at={tFreeze} out={tFrozen - 12} />
        <Punch text="FROZEN STARS" x={540} y={240} size={112} t={t} at={tFrozen - 4} out={l16 - 4} color={C.red} line={C.ink} seed="ul.fs" />
        <Caption text="(the old name for black holes)" x={540} y={1000} size={46} t={t} at={tFrozen + 14} out={l16 - 4} />
        {/* the two of them */}
        {!fl ? <Shadow x={lpStand.x} ground={G} s={S} /> : null}
        <Shadow x={AX} ground={G} s={S} />
        <Ink pts={[[60, G + 14], [1020, G + 14]]} seed="ground" w={LW * 0.8} />
        <g filter="url(#halo)">
          <Stick pose={ap} f={1} s={S} face={mouth(talkAt('B', t), avaFace)} look={scoping ? 0.6 : 0.75} blink={blinkAt(t, 7)} seed="ava" glasses hat hands={avaHands}
            front={scope} />
        </g>
        {leoFig()}
      </Sheet>
    </AbsoluteFill>
  );
};

export const BlackHole: React.FC = () => (
  <ShortShell slug="blackhole" beats={[{id: 'all', from: 0, to: DUR_FRAMES / FPS, S: Scene}]} words={W.words}
    hot={['black', 'hole', 'size', 'small', 'noodle', 'spaghettification', 'giant', 'galaxy', 'edge', 'thirteen', 'spaghetti', 'freeze', 'forever', 'frozen', 'stars']} />
);
