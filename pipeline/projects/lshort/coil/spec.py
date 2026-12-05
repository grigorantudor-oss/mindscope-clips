import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD
SPEC = dict(slug='ls-coil', title='Doctors fix brain aneurysms through your leg', engine='neuro3d.js',
  bg='#1a1030 0%,#0b0a1c 45%,#03060c 100%', cta1='FULL SURGERY IN 3D', cta2='linked right below',
  cues=dict(bulge=(1, 'bulge'), brain1=(1, 'brain'), leg=(1, 'leg'), leg2=(2, 'leg'), aneurysm=(3, 'aneurysm'), weak=(3, 'weak'), pushes=(3, 'pushes'), balloon=(3, 'balloon'),
            bursts=(4, 'bursts'), bleeding=(4, 'bleeding'), tube=(5, 'tube'), groin=(5, 'groin'), guided=(6, 'guided'), threaded=(6, 'threaded'), brain6=(6, 'brain'),
            coil=(7, 'coil'), platinum=(7, 'platinum'), spring=(7, 'spring'), curls=(8, 'curls'), an1=(8, 'another', 1), an2=(8, 'another', 2),
            tangle=(9, 'tangle'), clots=(9, 'clots'), sealed=(9, 'sealed'), cut=(10, 'cut'), none=(11, 'none'), day=(11, 'day'), full=(12, 'full'), loopq=(13, None)),
  events=lambda c: [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='whoosh', t=c['brain1'] - 0.2, dur=1.2, up=True, gain=0.18), dict(kind='pop', t=c['leg'], gain=0.3),
      dict(kind='pop', t=c['leg2'] - 0.2, gain=0.35), dict(kind='whoosh', t=c['aneurysm'] - 0.4, dur=0.6, gain=0.3), dict(kind='heartbeat', t=c['pushes'], gain=0.3), dict(kind='heartbeat', t=c['pushes'] + 0.7, gain=0.25),
      dict(kind='pop', t=c['balloon'], gain=0.25), dict(kind='heartbeat', t=c['bursts'], gain=0.45), dict(kind='whoosh', t=c['tube'] - 0.35, dur=0.6, gain=0.3), dict(kind='pop', t=c['groin'], gain=0.25),
      dict(kind='tick', t=c['guided'], gain=0.15, f=3200), dict(kind='whoosh', t=c['threaded'], dur=2.0, up=True, gain=0.22), dict(kind='whoosh', t=c['coil'] - 0.35, dur=0.6, gain=0.3),
      dict(kind='ding', t=c['platinum'], gain=0.15), dict(kind='pop', t=c['curls'], gain=0.25), dict(kind='pop', t=c['an1'], gain=0.3), dict(kind='pop', t=c['an2'], gain=0.35),
      dict(kind='rise', t=c['tangle'] - 0.2, dur=0.9, gain=0.12), dict(kind='ding', t=c['sealed'], gain=0.2), dict(kind='whoosh', t=c['cut'] - 0.6, dur=0.6, gain=0.3), dict(kind='ding', t=c['day'], gain=0.18),
      dict(kind='whoosh', t=c['full'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['full'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopq'] - 0.1, dur=0.7, up=False, gain=0.25)]
      + [dict(kind='tick', t=c['coil'] + i * 0.18, gain=0.05, f=2600) for i in range(int(max(0, c['sealed'] - c['coil']) / 0.18))],
  html=Q.format(id='q1') + Q.format(id='q2') + LAB('l-groin', 'groin', 'IN THROUGH THE GROIN', 'gold') + LAB('l-an', 'aneurysm', 'ANEURYSM', 'hot', 'A WEAK SPOT THAT BULGES').replace('lab r ', 'lab l ') +
    CHIP('c-burst', 'IF IT BURSTS: BLEEDING IN THE BRAIN', 'hot') + CHIP('c-xr', 'GUIDED BY LIVE X-RAY', 'gold') +
    CARD('k-coil', 'SOFT PLATINUM', 'SHAPED LIKE A SPRING') + CHIP('c-n1', 'COIL 1', 'gold') + CHIP('c-n2', 'COIL 2', 'gold', 390) + CHIP('c-n3', 'COIL 3', 'gold', 480) +
    CHIP('c-seal', 'BLOOD CLOTS · ANEURYSM SEALED', 'green') + CHIP('c-nocut', 'NO CUT IN THE SKULL', 'green') + CARD('k-day', 'MANY PATIENTS', 'HOME AFTER ~1 DAY'),
  keys='''
  const BOD = [0.08, 0.04, 10.5, 60, 1.6, 0], AV = [0.25, 0.1, 7.6, 120.3, 0.75, 0], AC = [0.35, 0.12, 4.8, 120.35, 0.85, 0], GROIN = [0.1, 0.04, 7.0, 59.75, -0.3, 0], HV = [0.35, 0.06, 8.6, -0.05, -0.35, 0];
  add('cam', [0, BOD], [c.leg2, [0.1, 0.04, 9.6, 60, 1.3, 0]], [c.aneurysm - 0.42, [0.1, 0.04, 9.4, 60, 1.2, 0]]);
  step('cam', c.aneurysm - 0.4, [0.1, 0.04, 9.4, 60, 1.2, 0], AV);
  add('cam', [c.bursts, [0.3, 0.1, 6.4, 120.3, 0.8, 0]], [c.tube - 0.12, [0.35, 0.1, 6.2, 120.3, 0.8, 0]]);
  step('cam', c.tube - 0.1, [0.35, 0.1, 6.2, 120.3, 0.8, 0], GROIN);
  add('cam', [c.guided, [0.05, 0.04, 11.0, 60, 0.8, 0]], [c.brain6 + 0.6, [0.08, 0.04, 8.2, 60, 2.7, 0], 's'], [c.coil - 0.12, [0.1, 0.04, 7.8, 60, 3.0, 0]]);
  step('cam', c.coil - 0.1, [0.1, 0.04, 7.8, 60, 3.0, 0], [0.1, 0.08, 7.8, 119.7, 0.25, 0]);
  add('cam', [c.coil + 0.4, AV, 's'], [c.platinum + 0.5, AC, 's'], [c.curls, [0.45, 0.14, 5.0, 120.35, 0.85, 0]], [c.an2, AC], [c.tangle, [0.3, 0.1, 5.2, 120.35, 0.85, 0]], [c.cut - 0.62, [0.25, 0.08, 6.6, 120.3, 0.75, 0]]);
  step('cam', c.cut - 0.6, [0.25, 0.08, 6.6, 120.3, 0.75, 0], HV);
  add('cam', [c.day, [0.45, 0.06, 8.0, -0.05, -0.25, 0]], [c.full - 0.12, [0.5, 0.06, 7.8, -0.05, -0.25, 0]]);
  step('cam', c.full - 0.1, [0.5, 0.06, 7.8, -0.05, -0.25, 0], [0.1, 0.04, 10.2, 60, 1.6, 0]);
  add('cam', [c.loopq - 0.42, [0.1, 0.04, 10.4, 60, 1.6, 0]]);
  step('cam', c.loopq - 0.4, [0.1, 0.04, 10.4, 60, 1.6, 0], [0.1, 0.04, 9.8, 60, 1.5, 0]);
  add('cam', [c.end, BOD, 'l']);
  add('bloodOn', [0, 1]); add('arteries', [0, 0.85]); add('bodyOp', [0, 1]); add('skullOp', [0, 0.9]); add('headOp', [0, 0.8]);
  add('cath', [0, 1], [c.tube - 0.12, 1]); step('cath', c.tube - 0.1, 1, 0); add('cath', [c.groin, 0.05], [c.guided, 0.05], [c.brain6 + 0.6, 1, 's']);
  add('acath', [0, 0], [c.coil - 0.12, 0]); step('acath', c.coil - 0.1, 0, 0.25); add('acath', [c.coil + 0.5, 1, 'o']);
  add('coil', [c.coil, 0], [c.platinum, 0.08], [c.spring, 0.15], [c.curls, 0.35], [c.an1 - 0.1, 0.42], [c.an1 + 0.4, 0.62, 'o'], [c.an2 - 0.1, 0.66], [c.an2 + 0.4, 0.86, 'o'], [c.tangle, 1, 'o']);
  add('clot', [0, 0], [c.tangle - 0.2, 0], [c.clots + 0.4, 1, 's']);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  qmark('#q1', c.leg2 - 0.25, c.aneurysm - 0.45); flash(c.aneurysm - 0.42, 0.8); lab('#l-an', c.aneurysm, c.bursts - 0.1); red(c.bursts, 0.55); chip('#c-burst', c.bursts - 0.05, c.tube - 0.15);
  flash(c.tube - 0.12, 0.8); lab('#l-groin', c.groin - 0.1, c.guided - 0.1); chip('#c-xr', c.guided - 0.05, c.coil - 0.15);
  flash(c.coil - 0.12, 0.8); card('#k-coil', c.platinum - 0.15, c.curls - 0.15);
  chip('#c-n1', c.curls, c.tangle - 0.15); chip('#c-n2', c.an1, c.tangle - 0.15); chip('#c-n3', c.an2, c.tangle - 0.15); chip('#c-seal', c.tangle - 0.05, c.cut - 0.65);
  qmark('#q2', c.cut - 0.55, c.none - 0.1); flash(c.cut - 0.62, 0.8); chip('#c-nocut', c.cut - 0.2, c.none + 0.1); card('#k-day', c.none + 0.1, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
