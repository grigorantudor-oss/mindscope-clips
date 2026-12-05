import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD, HBG, EV
SPEC = dict(slug='ls-hafib', title='Doctors put scars in your heart on purpose', engine='cardio3d.js', bg=HBG, cta1='ALL 4 PROCEDURES IN 3D', cta2='linked right below',
  cues=dict(chaotic=(1, 'chaotic'), scars=(1, 'scars'), inside=(1, 'inside'), purpose=(1, 'purpose'), scars2=(2, 'scars'), why=(2, 'why'), atrial=(3, 'atrial'), fibrillation=(3, 'fibrillation'),
            upper=(3, 'upper'), quiver=(3, 'quiver'), landmark=(4, 'landmark'), ninety=(4, 'ninety'), percent=(4, 'percent'), triggers=(4, 'triggers'), same=(4, 'same'),
            veins=(5, 'veins'), lungs=(5, 'lungs'), catheter=(6, 'catheter'), leg=(6, 'leg'), heart6=(6, 'heart'), around=(7, 'around'), ring=(7, 'ring'), scar=(7, 'scar'), point=(7, 'point'),
            electricity=(8, 'electricity'), signals=(8, 'signals'), trapped=(8, 'trapped'), burn=(9, 'burn'), heat=(10, 'heat'), cold=(10, 'cold'), newest=(10, 'newest'), bursts=(10, 'bursts'),
            full=(11, 'all'), loopq=(12, None)),
  events=lambda c: EV(c, whoosh=['atrial', 'catheter', 'around'], pops=['scars2', 'quiver', 'veins', 'leg', 'burn'], dings=['percent', 'trapped', 'newest'],
      extra=[dict(kind='tick', t=c['fibrillation'] + i * 0.13, gain=0.06, f=2400 + 300 * (i % 3)) for i in range(int((c['landmark'] - c['fibrillation']) / 0.13))]
        + [dict(kind='tick', t=c['ring'] + i * 0.22, gain=0.1, f=3000) for i in range(8)] + [dict(kind='whoosh', t=c['leg'], dur=1.6, up=True, gain=0.18), dict(kind='snap', t=c['bursts'] + 0.05, gain=0.4)]),
  html=Q.format(id='q1') + Q.format(id='q2') + LAB('l-ring', 'ring', 'RINGS OF SCAR', 'gold', 'MADE ON PURPOSE').replace('lab r ', 'lab l ') + CHIP('c-af', 'ATRIAL FIBRILLATION', 'hot') + CHIP('c-q', 'THE UPPER CHAMBERS QUIVER', 'hot', 390) +
    BIG('b94', 'b94-n', '', '%', 'OF TRIGGERS · ONE PLACE', '#ffe3a8') + LAB('l-pv', 'pv', 'PULMONARY VEINS', 'gold', 'BLOOD BACK FROM THE LUNGS') + LAB('l-leg', 'groin', 'UP A VEIN IN YOUR LEG', 'gold') +
    CHIP('c-pt', 'POINT BY POINT', 'gold') + CHIP('c-trap', 'BAD SIGNALS: TRAPPED', 'green', 390) + CHIP('c-hc', 'HEAT · OR EXTREME COLD', 'gold') +
    CARD('k-pfa', 'NEWEST METHOD · NO HEAT', 'SHORT BURSTS OF ELECTRICITY'),
  keys='''
  const HB = [3.0, 0.2, 9.72, 0.6, 0.9, -0.7], HF = [0.3, 0.12, 10.53, -0.2, 0.9, 0.0];
  add('cam', [0, HB], [c.why, [3.2, 0.2, 9.18, 0.6, 0.9, -0.7]], [c.atrial - 0.42, [3.25, 0.2, 9.05, 0.6, 0.9, -0.7]]);
  step('cam', c.atrial - 0.4, [3.25, 0.2, 9.05, 0.6, 0.9, -0.7], [0.2, 0.08, 12.96, -0.3, 0.6, 0.3]);
  add('cam', [c.upper, HF, 's'], [c.landmark, [0.45, 0.1, 14.04, 0.1, 0.5, 0]], [c.ninety - 0.3, [0.9, 0.12, 14.04, 0.3, 0.6, -0.3]], [c.percent, HB, 's'], [c.catheter - 0.42, [3.05, 0.2, 9.45, 0.6, 0.9, -0.7]]);
  step('cam', c.catheter - 0.4, [3.05, 0.2, 9.45, 0.6, 0.9, -0.7], [0.0, 0.04, 11.5, 60, 0.4, 0]);
  add('cam', [c.heart6, [0.05, 0.04, 8.8, 60, 1.4, 0], 's'], [c.around - 0.42, [0.05, 0.04, 8.6, 60, 1.5, 0]]);
  step('cam', c.around - 0.4, [0.05, 0.04, 8.6, 60, 1.5, 0], [1.4, 0.3, 9.18, 0.3, 0.9, -0.5]);
  add('cam', [c.ring, HB, 's'], [c.trapped, [3.2, 0.22, 8.91, 0.6, 0.9, -0.7]], [c.heat, [3.4, 0.1, 10.8, 0.4, 0.6, -0.6]], [c.bursts, [3.0, 0.2, 8.1, 0.8, 1.0, -0.8]],
      [c.full - 0.1, [3.1, 0.15, 10.26, 0.6, 0.9, -0.7]], [c.loopq - 0.42, [3.1, 0.15, 10.53, 0.6, 0.9, -0.7]]);
  step('cam', c.loopq - 0.4, [3.1, 0.15, 10.53, 0.6, 0.9, -0.7], [3.05, 0.2, 9.45, 0.6, 0.9, -0.7]);
  add('cam', [c.end, HB, 'l']);
  add('elec', [0, 1]);
  add('af', [0, 0], [c.fibrillation - 0.1, 0], [c.fibrillation + 0.6, 1], [c.electricity, 1], [c.trapped + 0.6, 0]);
  add('bpm', [0, 70], [c.fibrillation, 70], [c.fibrillation + 0.8, 120], [c.electricity, 120], [c.trapped + 0.8, 70]);
  add('pv', [0, 1.0], [c.atrial - 0.42, 1.0]); step('pv', c.atrial - 0.4, 1.0, 0.35); add('pv', [c.veins - 0.6, 0.35], [c.veins, 1.2], [c.full, 1.0]);
  add('pvGlow', [0, 0], [c.triggers - 0.1, 0], [c.triggers + 0.3, 1], [c.catheter - 0.42, 1]); step('pvGlow', c.catheter - 0.4, 1, 0);
  add('pvSpark', [0, 1], [c.atrial - 0.42, 1]); step('pvSpark', c.atrial - 0.4, 1, 0); add('pvSpark', [c.triggers - 0.1, 0], [c.triggers + 0.3, 1]);
  add('trap', [0, 1], [c.atrial - 0.42, 1]); step('trap', c.atrial - 0.4, 1, 0); add('trap', [c.electricity, 0], [c.trapped + 0.5, 1]);
  add('heartOp', [0, 0.6], [c.atrial - 0.42, 0.6]); step('heartOp', c.atrial - 0.4, 0.6, 1); add('heartOp', [c.around - 0.42, 1]); step('heartOp', c.around - 0.4, 1, 0.6);
  add('epCath', [0, 0], [c.around - 0.42, 0]); step('epCath', c.around - 0.4, 0, 0.85); add('epCath', [c.ring, 1, 's']); step('epCath', c.loopq - 0.4, 1, 0);
  add('rings', [0, 4], [c.atrial - 0.42, 4]); step('rings', c.atrial - 0.4, 4, 0); add('rings', [c.ring - 0.3, 0], [c.point + 1.6, 4, 'l']);
  add('pfa', [0, 0], [c.bursts, 0], [c.bursts + 0.1, 1], [c.bursts + 0.6, 0.2], [c.full - 0.1, 0]); add('pfaAt', [0, 0], [c.bursts, 0], [c.full - 0.2, 3.99, 'l']);
  add('r_ven', [0, 0], [c.catheter - 0.1, 0], [c.heart6 + 0.5, 1, 's']); add('tipRoute', [0, 2]); add('veins', [0, 0.6]); add('arteries', [0, 0.3]);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  lab('#l-ring', 0.3, c.atrial - 0.45); qmark('#q1', c.scars2 - 0.2, c.atrial - 0.45); flash(c.atrial - 0.42, 0.8);
  chip('#c-af', c.atrial - 0.1, c.landmark - 0.15); chip('#c-q', c.quiver - 0.2, c.landmark - 0.15);
  tl.fromTo('#b94', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.ninety - 0.4); count('b94-n', 0, 94, c.ninety - 0.4, 0.8, v => Math.round(v)); tl.to('#b94', { opacity: 0, duration: 0.2 }, c.veins - 0.15);
  lab('#l-pv', c.veins, c.catheter - 0.45);
  flash(c.catheter - 0.42, 0.8); lab('#l-leg', c.leg - 0.2, c.around - 0.45);
  flash(c.around - 0.42, 0.8); lab('#l-ring', c.ring, c.burn - 0.3); chip('#c-pt', c.point - 0.1, c.electricity - 0.1); chip('#c-trap', c.trapped - 0.2, c.burn - 0.3);
  qmark('#q2', c.burn - 0.3, c.heat - 0.1); chip('#c-hc', c.heat - 0.1, c.newest - 0.15); card('#k-pfa', c.newest - 0.1, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
