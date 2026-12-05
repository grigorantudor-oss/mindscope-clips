import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD
SPEC = dict(slug='ls-dbs', title='Why some people have a battery wired to their brain', engine='neuro3d.js',
  bg='#1a1030 0%,#0b0a1c 45%,#03060c 100%', cta1='FULL SURGERY IN 3D', cta2='linked right below',
  cues=dict(battery=(1, 'battery'), skin=(1, 'skin'), wired=(1, 'wired'), brain=(1, 'brain'), why=(2, 'why'), shaking=(3, 'shaking'), stiffness=(3, 'stiffness'), slow=(3, 'slow'),
            deep=(4, 'deep'), circuits=(4, 'circuits'), disorganized=(4, 'disorganized'), wires=(5, 'wires'), electrodes=(5, 'electrodes'), targets=(5, 'targets'),
            scalp=(6, 'scalp'), neck=(6, 'neck'), battery6=(6, 'battery'), collarbone=(6, 'collarbone'), pacemaker=(7, 'pacemaker'), pulses=(7, 'pulses'), override=(7, 'override'),
            cures=(8, 'cures'), no=(9, 'no'), ease=(9, 'ease'), trial=(10, 'trial'), five=(10, 'five'), control=(10, 'control'), full=(11, 'full'), loopq=(12, None)),
  events=lambda c: [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='tick', t=c['battery'], gain=0.15, f=2000), dict(kind='tick', t=c['battery'] + 0.2, gain=0.12, f=2000),
      dict(kind='rise', t=c['wired'] - 0.1, dur=0.7, gain=0.15), dict(kind='pop', t=c['why'] - 0.1, gain=0.35), dict(kind='whoosh', t=c['shaking'] - 0.35, dur=0.6, gain=0.3),
      dict(kind='pop', t=c['shaking'], gain=0.2), dict(kind='pop', t=c['stiffness'], gain=0.2), dict(kind='pop', t=c['slow'], gain=0.2), dict(kind='whoosh', t=c['deep'] - 0.35, dur=0.6, gain=0.3),
      dict(kind='drill', t=c['electrodes'], dur=1.2, gain=0.05), dict(kind='whoosh', t=c['scalp'] - 0.35, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['scalp'], dur=1.6, up=False, gain=0.15),
      dict(kind='tick', t=c['battery6'], gain=0.15, f=2000), dict(kind='ding', t=c['pacemaker'], gain=0.15), dict(kind='whoosh', t=c['pulses'] - 0.35, dur=0.6, gain=0.3),
      dict(kind='rise', t=c['override'] - 0.3, dur=0.7, gain=0.15), dict(kind='ding', t=c['override'] + 0.4, gain=0.18), dict(kind='pop', t=c['cures'] - 0.4, gain=0.3),
      dict(kind='whoosh', t=c['no'] - 0.3, dur=0.5, gain=0.3), dict(kind='ding', t=c['ease'], gain=0.15), dict(kind='ding', t=c['five'], gain=0.18),
      dict(kind='whoosh', t=c['full'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['full'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopq'] - 0.1, dur=0.7, up=False, gain=0.25)]
      + [dict(kind='tick', t=c['override'] + 0.5 + i * 0.5, gain=0.04, f=1500) for i in range(int(max(0, c['cures'] - 0.8 - c['override']) / 0.5))],
  html=Q.format(id='q1') + Q.format(id='q2') + LAB('l-batt', 'battery', 'BATTERY PACK', 'gold', 'UNDER THE SKIN') + CHIP('c-pd', "PARKINSON'S DISEASE", 'hot') +
    CHIP('c-s1', 'SHAKING', 'hot', 390) + CHIP('c-s2', 'STIFFNESS', 'hot', 480) + CHIP('c-s3', 'SLOW MOVEMENT', 'hot', 570) + LAB('l-circ', 'target', 'MOVEMENT CIRCUITS', 'hot') +
    LAB('l-elec', 'target', 'ELECTRODES', 'gold') + CARD('k-pace', 'WORKS A LOT LIKE', 'A PACEMAKER FOR THE BRAIN') + CHIP('c-calm', 'FAULTY SIGNALS OVERRIDDEN', 'green') +
    CHIP('c-not', "NOT A CURE", 'hot') + BIG('b5', 'b5-n', '~', '', 'MORE HOURS A DAY OF GOOD CONTROL', '#7dffb8'),
  keys='''
  const HOOK = [0.15, 0.04, 6.0, 60.45, 3.15, 0], ARMV = [0.15, 0.04, 8.6, 59.1, 1.1, 0], HB = [0.4, 0.06, 7.4, 0.5, 0.35, 0.05];
  add('cam', [0, HOOK], [c.why, [0.2, 0.04, 5.6, 60.4, 3.25, 0]], [c.shaking - 0.42, [0.22, 0.04, 5.5, 60.4, 3.25, 0]]);
  step('cam', c.shaking - 0.4, [0.22, 0.04, 5.5, 60.4, 3.25, 0], ARMV);
  add('cam', [c.deep - 0.42, [0.12, 0.04, 9.0, 59.15, 1.1, 0]]);
  step('cam', c.deep - 0.4, [0.12, 0.04, 9.0, 59.15, 1.1, 0], [0.3, 0.06, 8.0, 0, 0.3, 0]);
  add('cam', [c.circuits + 0.4, HB, 's'], [c.electrodes, [0.5, 0.1, 6.6, 0.6, 0.55, 0.05]], [c.scalp - 0.42, [0.55, 0.12, 6.4, 0.6, 0.6, 0.05]]);
  step('cam', c.scalp - 0.4, [0.55, 0.12, 6.4, 0.6, 0.6, 0.05], [0.12, 0.04, 6.4, 60.2, 3.5, 0]);
  add('cam', [c.battery6, HOOK, 's'], [c.pulses - 0.42, [0.22, 0.04, 6.0, 60.4, 3.15, 0]]);
  step('cam', c.pulses - 0.4, [0.22, 0.04, 6.0, 60.4, 3.15, 0], [0.45, 0.08, 7.0, 0.55, 0.5, 0.05]);
  add('cam', [c.cures, [0.35, 0.06, 7.2, 0.2, 0.4, 0.05]], [c.no - 0.32, [0.33, 0.06, 7.3, 0.2, 0.4, 0.05]]);
  step('cam', c.no - 0.3, [0.33, 0.06, 7.3, 0.2, 0.4, 0.05], ARMV);
  add('cam', [c.full - 0.12, [0.14, 0.04, 9.2, 59.3, 1.3, 0]]);
  step('cam', c.full - 0.1, [0.14, 0.04, 9.2, 59.3, 1.3, 0], [0.15, 0.04, 6.6, 60.35, 3.05, 0]);
  add('cam', [c.loopq - 0.42, [0.15, 0.04, 6.4, 60.4, 3.15, 0]]); step('cam', c.loopq - 0.4, [0.15, 0.04, 6.4, 60.4, 3.15, 0], [0.18, 0.04, 5.8, 60.45, 3.15, 0]);
  add('cam', [c.end, HOOK, 'l']);
  add('bodyOp', [0, 1]); add('arteries', [0, 0.15]); add('skullOp', [0, 0.35]); add('headOp', [0, 0.6]); add('brainOp', [0, 0.75]);
  add('tremor', [0, 0.12], [c.shaking - 0.42, 0.12]); step('tremor', c.shaking - 0.4, 0.12, 1); add('tremor', [c.no, 1], [c.ease + 0.6, 0.12, 's']);
  add('chaos', [0, 0], [c.deep, 0], [c.deep + 0.3, 1], [c.override - 0.2, 1], [c.override + 0.6, 0]);
  for (const p of ['elec', 'targets', 'pulse', 'wire', 'batt', 'wirePulse']) { add(p, [0, 1], [c.shaking - 0.42, 1]); step(p, c.shaking - 0.4, 1, 0); }
  add('elec', [c.electrodes - 0.3, 0], [c.targets + 0.4, 1, 's']); add('targets', [c.targets - 0.3, 0], [c.targets + 0.2, 1]);
  add('wire', [c.scalp - 0.1, 0], [c.collarbone, 1, 's']); add('batt', [c.battery6 - 0.15, 0], [c.battery6 + 0.25, 1]);
  add('wirePulse', [c.pacemaker - 0.2, 0], [c.pacemaker + 0.3, 1]); add('pulse', [c.pulses - 0.1, 0], [c.pulses + 0.3, 1]);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  lab('#l-batt', 0.3, c.shaking - 0.45); qmark('#q1', c.why - 0.15, c.shaking - 0.45); flash(c.shaking - 0.42, 0.8);
  chip('#c-pd', c.shaking - 0.3, c.deep - 0.45); chip('#c-s1', c.shaking - 0.05, c.deep - 0.45); chip('#c-s2', c.stiffness - 0.05, c.deep - 0.45); chip('#c-s3', c.slow - 0.05, c.deep - 0.45);
  flash(c.deep - 0.42, 0.8); lab('#l-circ', c.circuits, c.electrodes - 0.2); lab('#l-elec', c.electrodes, c.scalp - 0.45);
  flash(c.scalp - 0.42, 0.8); lab('#l-batt', c.battery6, c.pulses - 0.45); card('#k-pace', c.pacemaker - 0.3, c.pulses - 0.45);
  flash(c.pulses - 0.42, 0.8); chip('#c-calm', c.override, c.cures - 0.2); qmark('#q2', c.cures - 0.3, c.no - 0.35);
  flash(c.no - 0.32, 0.8); chip('#c-not', c.no - 0.1, c.trial - 0.15);
  tl.fromTo('#b5', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.five - 0.4); count('b5-n', 0, 5, c.five - 0.4, 0.7, v => Math.round(v)); tl.to('#b5', { opacity: 0, duration: 0.2 }, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
