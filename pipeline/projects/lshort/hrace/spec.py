import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD, HBG, EV
SPEC = dict(slug='ls-hrace', title='Doctors make your heart race to 200 bpm', engine='cardio3d.js', bg=HBG, cta1='ALL 4 PROCEDURES IN 3D', cta2='linked right below',
  cues=dict(valve=(1, 'valve'), race=(1, 'race'), hundred=(1, 'hundred'), minute=(1, 'minute'), why=(2, 'why'), aortic=(3, 'aortic'), stiff=(3, 'stiff'), calcium=(3, 'calcium'), barely=(3, 'barely'),
            valve4=(4, 'valve'), tissue=(4, 'tissue'), frame=(4, 'frame'), crimped=(4, 'crimped'), balloon=(4, 'balloon'), travels=(5, 'travels'), groin=(5, 'groin'), heart5=(5, 'heart'),
            strange=(6, 'strange'), two7=(7, 'two'), pumps=(7, 'pumps'), stops=(7, 'stops'), seconds=(7, 'seconds'), inflates=(8, 'inflates'), opens=(8, 'opens'), old=(8, 'old'),
            pacing=(9, 'pacing'), working=(9, 'working'), immediately=(9, 'immediately'), awake=(10, 'awake'), sedated=(11, 'sedated'), study=(11, 'study'), eighty=(11, 'eighty'), day=(11, 'day'),
            full=(12, 'all'), loopq=(13, None)),
  events=lambda c: EV(c, whoosh=['aortic', 'valve4', 'travels', 'strange'], pops=['why', 'calcium', 'tissue', 'groin', 'opens', 'awake'], dings=['crimped', 'working', 'eighty'],
      beats=[i * 0.86 for i in range(int(c['race'] / 0.86) + 1)],
      extra=[dict(kind='tick', t=c['race'] + 0.4 + i * 0.3, gain=0.12, f=1800) for i in range(int((c['aortic'] - 0.6 - c['race']) / 0.3))]
        + [dict(kind='tick', t=c['two7'] + 0.4 + i * 0.3, gain=0.12, f=1800) for i in range(int((c['pacing'] - c['two7'] - 0.4) / 0.3))]
        + [dict(kind='rise', t=c['inflates'] - 0.2, dur=0.8, gain=0.15), dict(kind='whoosh', t=c['groin'], dur=1.6, up=True, gain=0.18)]),
  html=Q.format(id='q1') + Q.format(id='q2') + BIG('b200', 'b200-n', '', '', 'BEATS PER MINUTE', '#ff8fa8') + BIG('b200b', 'b200b-n', '', '', 'BEATS PER MINUTE', '#ff8fa8') +
    LAB('l-av', 'valve', 'AORTIC VALVE', 'gold', 'STIFF WITH CALCIUM').replace('lab r ', 'lab l ') + LAB('l-tv', 'newvalve', 'NEW VALVE', 'gold', 'ANIMAL TISSUE · METAL FRAME') + CHIP('c-crimp', 'CRIMPED ONTO A BALLOON', 'gold') +
    LAB('l-gr', 'groin', 'IN THROUGH THE GROIN', 'gold') + CHIP('c-flow', 'BLOOD FLOW ALMOST STOPS', 'hot') + CHIP('c-open', 'THE NEW VALVE OPENS INSIDE THE OLD ONE', 'green') +
    CHIP('c-work', 'WORKING IMMEDIATELY', 'green') + CARD('k-sed', 'OFTEN NO FULL ANESTHESIA', 'JUST SEDATION') + BIG('b80', 'b80-n', '', '%', 'WENT HOME THE NEXT DAY · ONE STUDY', '#7dffb8'),
  keys='''
  const HOV = [0.3, 0.06, 14.85, 0.1, 0.5, 0], HVALVE = [0.25, 0.15, 7.29, 0.15, 1.1, 0];
  add('cam', [0, HOV], [c.minute, [0.4, 0.06, 12.96, 0.1, 0.5, 0], 's'], [c.aortic - 0.12, [0.42, 0.06, 12.69, 0.1, 0.5, 0]]);
  step('cam', c.aortic - 0.1, [0.42, 0.06, 12.69, 0.1, 0.5, 0], [0.5, 0.18, 7.83, 0.15, 1.1, 0]);
  add('cam', [c.calcium, [0.3, 0.2, 6.21, 0.15, 0.95, 0]], [c.valve4 - 0.12, [0.28, 0.2, 6.08, 0.15, 0.95, 0]]);
  step('cam', c.valve4 - 0.1, [0.28, 0.2, 6.08, 0.15, 0.95, 0], [-0.45, 0.12, 3.92, -0.5, 2.6, -0.4]);
  add('cam', [c.crimped, [-0.7, 0.15, 4.86, -0.45, 2.62, -0.35]], [c.travels - 0.12, [-0.75, 0.15, 5.0, -0.45, 2.62, -0.35]]);
  step('cam', c.travels - 0.1, [-0.75, 0.15, 5.0, -0.45, 2.62, -0.35], [0.0, 0.04, 11.5, 60, 0.6, 0]);
  add('cam', [c.heart5 + 0.3, [0.05, 0.04, 8.6, 60.05, 1.9, 0], 's'], [c.strange - 0.12, [0.05, 0.04, 8.4, 60.05, 1.9, 0]]);
  step('cam', c.strange - 0.1, [0.05, 0.04, 8.4, 60.05, 1.9, 0], [0.35, 0.15, 8.37, -0.1, 1.6, -0.2]);
  add('cam', [c.two7, HVALVE], [c.inflates, [0.4, 0.18, 5.94, 0.15, 0.95, 0]], [c.working, [0.25, 0.15, 6.48, 0.15, 0.95, 0]], [c.awake - 0.12, [0.25, 0.12, 7.02, 0.15, 0.95, 0]]);
  step('cam', c.awake - 0.1, [0.25, 0.12, 7.02, 0.15, 0.95, 0], [0.1, 0.06, 14.04, 0.3, 0.5, 0]);
  add('cam', [c.full - 0.1, [0.3, 0.06, 14.58, 0.1, 0.5, 0]], [c.loopq - 0.42, [0.32, 0.06, 14.85, 0.1, 0.5, 0]]);
  step('cam', c.loopq - 0.4, [0.32, 0.06, 14.85, 0.1, 0.5, 0], [0.28, 0.06, 15.39, 0.1, 0.5, 0]);
  add('cam', [c.end, HOV, 'l']);
  add('bpm', [0, 70], [c.race - 0.2, 70], [c.race + 0.6, 200, 'o'], [c.aortic - 0.12, 200]); step('bpm', c.aortic - 0.1, 200, 70);
  add('bpm', [c.two7 - 0.2, 70], [c.two7 + 0.6, 200, 'o'], [c.pacing - 0.1, 200], [c.pacing + 1.2, 70]);
  hold('valve', 1); add('calc', [0, 0], [c.stiff, 0], [c.calcium + 0.5, 1]);
  add('heartOp', [0, 1], [c.aortic - 0.12, 1]); step('heartOp', c.aortic - 0.1, 1, 0.25); add('heartOp', [c.valve4 - 0.12, 0.25]); step('heartOp', c.valve4 - 0.1, 0.25, 0.12);
  add('heartOp', [c.travels - 0.12, 0.12]); step('heartOp', c.travels - 0.1, 0.12, 1); add('heartOp', [c.strange - 0.12, 1]); step('heartOp', c.strange - 0.1, 1, 0.25);
  add('heartOp', [c.working + 1.0, 0.25], [c.awake, 0.9], [c.full, 1]);
  add('aortaOp', [0, 1], [c.valve4 - 0.12, 1]); step('aortaOp', c.valve4 - 0.1, 1, 0.25); add('aortaOp', [c.travels - 0.12, 0.25]); step('aortaOp', c.travels - 0.1, 0.25, 1);
  add('tav', [0, 0], [c.valve4 - 0.12, 0]); step('tav', c.valve4 - 0.1, 0, 0.6); add('tav', [c.travels - 0.12, 0.6]); step('tav', c.travels - 0.1, 0.6, 0);
  add('tav', [c.strange - 0.12, 0]); step('tav', c.strange - 0.1, 0, 0.8); add('tav', [c.two7, 1, 's']);
  add('tavCath', [0, 0], [c.strange - 0.12, 0]); step('tavCath', c.strange - 0.1, 0, 0.8); add('tavCath', [c.two7, 1, 's'], [c.working + 0.5, 1], [c.immediately + 1.2, 0]);
  add('tavExp', [0, 1], [c.crimped - 0.1, 1], [c.crimped + 0.8, 0, 's'], [c.inflates - 0.05, 0], [c.inflates + 0.6, 1, 'o']); add('push', [0, 0], [c.inflates - 0.05, 0], [c.inflates + 0.6, 1, 'o']);
  add('tavBal', [0, 0], [c.balloon - 0.3, 0], [c.balloon, 1], [c.pacing, 1], [c.pacing + 0.4, 0]);
  add('tavWork', [0, 0], [c.working - 0.1, 0], [c.working + 0.4, 1]);
  for (const p of ['tav', 'tavWork', 'push', 'calc']) step(p, c.loopq - 0.4, 1, 0);
  add('r_fem', [0, 0], [c.groin - 0.2, 0], [c.heart5 + 0.6, 1, 's']); add('tipRoute', [0, 1]); add('arteries', [0, 0.55]);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  tl.fromTo('#b200', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.race - 0.2); count('b200-n', 70, 200, c.race - 0.2, 1.0, v => Math.round(v)); tl.to('#b200', { opacity: 0, duration: 0.2 }, c.aortic - 0.15);
  qmark('#q1', c.why - 0.15, c.aortic - 0.15);
  flash(c.aortic - 0.12, 0.8); lab('#l-av', c.aortic, c.valve4 - 0.15);
  flash(c.valve4 - 0.12, 0.8); lab('#l-tv', c.tissue - 0.1, c.travels - 0.15); chip('#c-crimp', c.crimped - 0.1, c.travels - 0.15);
  flash(c.travels - 0.12, 0.8); lab('#l-gr', c.groin - 0.2, c.strange - 0.15);
  flash(c.strange - 0.12, 0.8); tl.fromTo('#b200b', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.two7 - 0.2); count('b200b-n', 70, 200, c.two7 - 0.2, 1.0, v => Math.round(v));
  tl.to('#b200b', { opacity: 0, duration: 0.2 }, c.stops - 0.2); chip('#c-flow', c.stops - 0.1, c.inflates - 0.1); red(c.stops, 0.4);
  chip('#c-open', c.opens - 0.1, c.pacing - 0.15); chip('#c-work', c.working - 0.1, c.awake - 0.15);
  qmark('#q2', c.awake - 0.3, c.sedated - 0.1); flash(c.awake - 0.12, 0.8); card('#k-sed', c.sedated - 0.2, c.study - 0.1);
  tl.fromTo('#b80', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.eighty - 0.4); count('b80-n', 0, 80, c.eighty - 0.4, 0.8, v => Math.round(v)); tl.to('#b80', { opacity: 0, duration: 0.2 }, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
