// Stickman test (vertical 9:16, 50 fps): "What if the Earth stopped for 5 seconds?" as a dialogue.
// Leo (plain Steve, left, faces right) asks; Ava (glasses + bowler, right, faces left) answers deadpan. The Earth is drawn
// with its spin arrow; on "stopped" a red STOP crosses it; "1,000 MPH" and "EAST" are written on as she explains; on
// "Sideways" Leo is thrown off-frame to the right (arms up, feet off the ground, a few speed lines); he answers from
// off-screen; on "very bad" the camera punches in on Ava.
import React from 'react';
import {ellipse, type P} from '../../stickman/kit/boil';
import {Camera, Sheet} from '../../stickman/kit/Camera';
import {Arrow, drawP, Ink} from '../../stickman/kit/Ink';
import {idle, pose, type Pose, track} from '../../stickman/kit/rig';
import {FACE, type Face, type Hand, Shadow, Stick} from '../../stickman/kit/Stick';
import {blinkAt, bump, C, clamp01, EASE, LW, mix, prog} from '../../stickman/kit/theme';
import {Caption, Punch} from '../../stickman/kit/Type';
import {feetOn, sideStand} from '../../stickman/scenes/common';
import {ShortShell} from '../../stickman/shorts/ShortShell';
import meta from './meta.json';
import talk from './talk.json';
import words from './words.json';

const FPS = 50, f = (s: number) => Math.round(s * FPS);
const W = words as {words: {w: string; start: number; end: number; line: number}[]; lines: {i: number; start: number; end: number}[]};
const ws = (line: number, word: string) => W.words.find((x) => x.line === line && x.w.toLowerCase().startsWith(word.toLowerCase()))!.start;
export const DUR_FRAMES = Math.ceil((meta as {dur: number}).dur * FPS);

const G = 1560, S = 1.6; // ground (ankle line) and figure scale
const LX = 760, AX = 320; // Leo (right, faces left) and Ava (left, faces right): Leo is thrown east = off the right edge
const mouth = (v: number, base: Face): Face => (v > 0.42 ? {...base, mouth: 'open'} : v > 0.16 ? {...base, mouth: 'o'} : base);
const talkAt = (who: 'A' | 'B', t: number) => {
  const a = (talk as {A: number[]; B: number[]})[who];
  return a[Math.max(0, Math.min(a.length - 1, Math.round(t)))] ?? 0;
};

// a little hand-drawn Earth: circle, three continent blobs, the spin arrow around it
const EX = 540, EY = 690, ER = 138;
const continents: P[][] = [
  [[-70, -60], [-20, -85], [10, -55], [-10, -20], [-55, -15], [-85, -35]],
  [[20, 0], [70, -20], [95, 20], [60, 55], [25, 40]],
  [[-60, 40], [-20, 55], [-30, 95], [-70, 80]],
].map((poly) => poly.map(([x, y]) => [EX + x, EY + y] as P));
const spin = (u0: number, u1: number): P[] =>
  Array.from({length: 24}, (_, i) => {
    const a = mix(u0, u1, i / 23);
    return [EX + Math.cos(a) * (ER + 42), EY + Math.sin(a) * (ER + 22) * 0.42 + 0];
  });

const Scene: React.FC<{t: number; dur: number}> = ({t}) => {
  // ---------------- timing (frames) from the voice
  const tEarth = f(ws(1, 'Earth')), tStop = f(ws(1, 'stopped')), tFive = f(ws(1, 'five'));
  const l2 = f(W.lines[1].start), tEast = f(ws(2, 'east')), tThou = f(ws(2, 'thousand'));
  const l3 = f(W.lines[2].start), tFly = f(ws(3, 'fly'));
  const tSide = f(ws(4, 'Sideways')), l5 = f(W.lines[4].start), l6 = f(W.lines[5].start), tVery = f(ws(6, 'very'));

  // ---------------- Leo: asks (arms open a little), worried on "fly?", thrown sideways on "Sideways"
  const L0 = sideStand(LX, G, S, {}, -1);
  const ASK: Pose = {...L0, aS: 28, aE: 40, bS: 18, bE: 34, tilt: 3};
  const FLY: Pose = {...L0, aS: 150, aE: 20, bS: 140, bE: 26, tilt: -6, lean: -8};
  let lp = track(t, [
    {t: 0, p: ASK}, {t: f(1.0), p: ASK}, {t: f(2.6), p: {...L0, aS: 12, aE: 22}}, {t: l3 - 6, p: L0}, {t: l3 + 8, p: {...ASK, aS: 34, aE: 52}},
    {t: tSide - 4, p: {...ASK, aS: 30, aE: 46}}, {t: tSide + 6, p: FLY, e: EASE.snap},
  ]);
  const thrown = clamp01((t - tSide) / 18);
  const dx = 1180 * EASE.in(thrown), lift = 70 * Math.sin(Math.PI * Math.min(1, thrown * 1.2)) * (thrown > 0 ? 1 : 0);
  if (thrown <= 0) lp = feetOn(idle(lp, t, 1, 1.4), [LX - 8 * S, G], [LX + 8 * S, G], S, -1);
  else lp = {...lp, x: lp.x + dx, y: lp.y - lift, aH: 40, aK: 30, bH: -30, bK: 20};
  const leoFace: Face = t >= tSide ? FACE.shock : t >= tFly - 4 ? {...FACE.worry} : FACE.neutral;
  const leoLook = t < l2 ? 0.75 : t < l3 ? 0.75 : t < tSide ? mix(0.75, 0, prog(t, l3, 10)) : 0.75;

  // ---------------- Ava: explains with an open hand, looks after Leo, deadpan to camera at the end
  const A0 = sideStand(AX, G, S, {}, 1);
  const EXPL: Pose = {...A0, aS: 40, aE: 56, tilt: 2};
  let ap = track(t, [
    {t: 0, p: A0}, {t: l2, p: A0}, {t: l2 + 10, p: EXPL}, {t: tThou, p: {...EXPL, aS: 58, aE: 40}}, {t: f(W.lines[1].end) + 4, p: A0},
    {t: tSide - 6, p: A0}, {t: tSide + 2, p: {...A0, aS: 22, aE: 30}}, {t: tSide + 16, p: A0},
  ]);
  ap = feetOn(idle(ap, t, 3, 1.3), [AX + 8 * S, G], [AX - 8 * S, G], S, 1);
  const avaLook = t > tSide + 4 && t < l6 ? 0.75 : t >= l6 ? mix(0.75, 0, prog(t, l6, 8)) : 0.75;
  const avaHands: [Hand, Hand] = t > l2 + 6 && t < f(W.lines[1].end) ? ['open', 'none'] : ['none', 'none'];

  // ---------------- marks
  const arrowP = drawP(t, tEarth - 4, 16);
  const stopK = EASE.out(clamp01((t - tStop) / 8));
  const speed = t >= tSide && t < tSide + 26
    ? [0, 1, 2, 3].map((i) => {
        const y = G - 260 - i * 70, x1 = LX + dx - 40, k = 1 - clamp01((t - tSide - 14) / 12);
        return <Ink key={i} pts={[[x1 - 160 - i * 30, y], [x1 - 20, y]]} seed={`sp${i}`} w={LW * 0.7} opacity={k} step={50} />;
      })
    : null;
  const punchK = t >= tVery ? 1 : 0;

  return (
    <Camera t={t} x={AX} y={G - 420} punches={punchK ? [{at: tVery, to: 1.15, len: 10, x: AX, y: G - 420}] : []}>
      <Sheet>
        {/* title: complete on frame 0, wiped off when Ava starts */}
        <Punch text="WHAT IF EARTH" x={540} y={220} size={80} t={t} at={-30} out={l2 - 10} />
        <Punch text="STOPPED?" x={540} y={385} size={170} t={t} at={-30} out={l2 - 6} color={C.red} line={C.ink} seed="ul.stop" />
        <Caption text="(for 5 seconds)" x={540} y={470} size={60} t={t} at={-30} out={l2 - 6} />
        {/* the Earth */}
        <Ink pts={ellipse(EX, EY, ER, ER, 48)} smooth closed seed="earth" fill={C.paper} />
        {continents.map((c, i) => <Ink key={i} pts={c} smooth closed seed={`ct${i}`} w={LW * 0.75} />)}
        <Arrow a={spin(Math.PI * 0.95, Math.PI * 0.2)[0]} b={spin(Math.PI * 0.95, Math.PI * 0.2)[23]} bend={-60} seed="spin" p={arrowP} />
        {stopK > 0 && t < l2 ? (
          <g opacity={stopK}>
            <Ink pts={[[EX - 110, EY - 110], [EX + 110, EY + 110]]} seed="x1" color={C.red} w={LW * 1.4} p={drawP(t, tStop, 6)} />
            <Ink pts={[[EX + 110, EY - 110], [EX - 110, EY + 110]]} seed="x2" color={C.red} w={LW * 1.4} p={drawP(t, tStop + 4, 6)} />
          </g>
        ) : null}
        <Punch text="5 SEC" x={EX + 300} y={EY - 120} size={84} t={t} at={tFive} out={l2 - 6} color={C.red} />
        {/* her answer */}
        <Punch text="1,000 MPH" x={540} y={330} size={150} t={t} at={tThou - 2} out={l3 + 20} color={C.red} line={C.ink} seed="ul.mph" />
        {t < l3 + 20 ? <Arrow a={[300, 430]} b={[800, 430]} seed="east" p={drawP(t, tEast - 2, 14)} /> : null}
        {t >= tEast - 2 && t < l3 + 20 ? <Caption text="EAST" x={880} y={445} size={56} t={t} at={tEast + 8} out={l3 + 20} /> : null}
        {/* the two of them */}
        <Shadow x={lp.x} ground={G} s={S} lift={lift} />
        <Shadow x={AX} ground={G} s={S} />
        <Ink pts={[[60, G + 14], [1020, G + 14]]} seed="ground" w={LW * 0.8} />
        <Stick pose={lp} f={-1} s={S} face={mouth(talkAt('A', t), leoFace)} look={leoLook} blink={blinkAt(t, 2)} seed="leo"
          sway={t >= tSide ? 14 * bump(t, tSide, 16) : 0} hands={t >= tSide ? ['open', 'open'] : undefined} />
        <Stick pose={ap} f={1} s={S} face={mouth(talkAt('B', t), t >= l6 ? {...FACE.neutral, brows: undefined} : FACE.neutral)} look={avaLook}
          blink={blinkAt(t, 7)} seed="ava" glasses hat hands={avaHands} />
        {speed}
        <Punch text="VERY BAD." x={540} y={360} size={150} t={t} at={tVery + 4} color={C.red} line={C.ink} seed="ul.bad" />
      </Sheet>
    </Camera>
  );
};

export const EarthStopTest: React.FC = () => (
  <ShortShell slug="earthstop-test" beats={[{id: 'all', from: 0, to: DUR_FRAMES / FPS, S: Scene}]} words={W.words}
    hot={['Earth', 'stopped', 'five', 'thousand', 'miles', 'fly', 'Sideways', 'bad']} />
);
