import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD
SPEC = dict(slug='ls-coffee', title='Coffee does not give you energy, it hides tiredness', engine='sleep3d.js',
  bg='#1a1430 0%,#0c0a1c 45%,#04050c 100%', cta1='FOLLOW MIND SCOPE', cta2='for more',
  cues=dict(energy=(1, 'energy'), hides=(1, 'hides'), tired=(1, 'tired'), what=(2, 'what'), awake=(3, 'awake'), molecule=(3, 'molecule'), adenosine=(3, 'adenosine'), builds=(3, 'builds'),
            docks=(4, 'docks'), receptors=(4, 'receptors'), sleepier=(4, 'sleepier'), caffeine=(5, 'caffeine'), looks=(5, 'looks'), sit=(5, 'sit'), switch=(5, 'switch'),
            blocked=(6, 'blocked'), anywhere=(6, 'anywhere'), wears=(7, 'wears'), half=(8, 'half'), four=(8, 'four'), gone=(8, 'gone'), waiting=(8, 'waiting'),
            every=(9, 'every'), more=(9, 'more'), receptors9=(9, 'receptors'), same=(9, 'same'), full=(10, 'follow'), loopq=(11, None)),
  events=lambda c: [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='snap', t=c['hides'], gain=0.3), dict(kind='pop', t=c['what'] - 0.1, gain=0.35),
      dict(kind='whoosh', t=c['awake'] - 0.4, dur=0.6, gain=0.3), dict(kind='pop', t=c['adenosine'], gain=0.28), dict(kind='rise', t=c['builds'], dur=1.2, gain=0.12),
      dict(kind='ding', t=c['sleepier'], gain=0.16), dict(kind='whoosh', t=c['caffeine'] - 0.2, dur=1.0, up=False, gain=0.22), dict(kind='pop', t=c['sit'], gain=0.28),
      dict(kind='snap', t=c['blocked'], gain=0.3), dict(kind='pop', t=c['wears'] - 0.3, gain=0.3), dict(kind='ding', t=c['four'], gain=0.16), dict(kind='whoosh', t=c['gone'], dur=1.0, up=True, gain=0.2),
      dict(kind='rise', t=c['waiting'] - 0.3, dur=0.8, gain=0.15), dict(kind='pop', t=c['more'], gain=0.28), dict(kind='ding', t=c['same'], gain=0.16),
      dict(kind='whoosh', t=c['full'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['full'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopq'] - 0.1, dur=0.7, up=False, gain=0.25)],
  html=Q.format(id='q1') + Q.format(id='q2') + CHIP('c-hide', 'IT HIDES HOW TIRED YOU ARE', 'hot') + LAB('l-ado', 'adeno', 'ADENOSINE', 'gold', 'BUILDS UP WHILE AWAKE').replace('lab r ', 'lab l ') +
    LAB('l-rec', 'receptor', 'RECEPTOR', '', 'DOCKED = SLEEPIER').replace('lab r ', 'lab l ') + CHIP('c-sleepy', 'MORE DOCKED = SLEEPIER', 'gold') +
    LAB('l-caf', 'caffeine', 'CAFFEINE', 'hot', 'SITS IN THE RECEPTOR') + CHIP('c-block', 'SIGNAL BLOCKED · ADENOSINE STILL THERE', 'hot') +
    CARD('k-half', 'FOR MOST PEOPLE', 'HALF STILL THERE 4–6 H LATER') + CHIP('c-wait', 'CAFFEINE GONE · ADENOSINE DOCKS', 'gold') +
    CARD('k-tol', 'COFFEE EVERY DAY', 'MORE RECEPTORS → MORE COFFEE'),
  keys='''
  const SYN = [0.1, 0.22, 11.5, 120.4, 1.3, 0.0], SYNC = [0.05, 0.2, 9.0, 119.7, 1.1, 0.0];
  add('cam', [0, SYNC], [c.what, [0.2, 0.22, 9.6, 119.8, 1.2, 0.0]], [c.awake - 0.42, [0.22, 0.22, 9.7, 119.8, 1.2, 0.0]]);
  step('cam', c.awake - 0.4, [0.22, 0.22, 9.7, 119.8, 1.2, 0.0], [0.3, 0.3, 13.5, 120.4, 1.6, 0.0]);
  add('cam', [c.builds, SYN, 's'], [c.sleepier, [-0.1, 0.2, 10.5, 120.3, 1.2, 0.0]], [c.caffeine, [-0.05, 0.2, 9.4, 119.8, 1.1, 0.0], 's'], [c.anywhere, [0.15, 0.22, 9.0, 119.7, 1.1, 0.0]],
      [c.half, [0.0, 0.24, 11.0, 120.2, 1.3, 0.0]], [c.waiting, [-0.15, 0.2, 9.6, 119.9, 1.1, 0.0]], [c.full - 0.1, [0.1, 0.24, 11.5, 120.2, 1.3, 0.0]], [c.loopq - 0.42, [0.1, 0.24, 11.6, 120.2, 1.3, 0.0]]);
  step('cam', c.loopq - 0.4, [0.1, 0.24, 11.6, 120.2, 1.3, 0.0], [0.12, 0.2, 9.4, 119.75, 1.15, 0.0]);
  add('cam', [c.end, SYNC, 'l']);
  add('hudOp', [0, 0]);
  add('synA', [0, 1], [c.awake - 0.42, 1]); step('synA', c.awake - 0.4, 1, 0); add('synA', [c.molecule, 0], [c.adenosine + 0.3, 0.4], [c.builds + 0.8, 1]);
  add('caff', [0, 1], [c.awake - 0.42, 1]); step('caff', c.awake - 0.4, 1, 0); add('caff', [c.caffeine, 0], [c.sit + 0.3, 1, 's'], [c.gone - 0.2, 1], [c.gone + 0.8, 0, 's']);
  step('caff', c.loopq - 0.4, 0, 1);
  add('dock', [0, 1], [c.awake - 0.42, 1]); step('dock', c.awake - 0.4, 1, 0); add('dock', [c.docks - 0.2, 0], [c.receptors + 0.3, 1, 'o'], [c.caffeine - 0.1, 1], [c.caffeine + 0.4, 0, 's'],
      [c.blocked - 0.3, 0], [c.blocked + 0.3, 1, 's'], [c.gone + 0.6, 1]);
  add('recGlow', [0, 1], [c.waiting - 0.4, 1], [c.waiting + 0.2, 2.2], [c.full - 0.1, 2.2], [c.full + 0.3, 1]);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  chip('#c-hide', c.hides - 0.1, c.awake - 0.45); lab('#l-caf', 0.3, c.awake - 0.45); qmark('#q1', c.what - 0.2, c.awake - 0.45); flash(c.awake - 0.42, 0.7);
  lab('#l-ado', c.adenosine, c.docks - 0.1); lab('#l-rec', c.docks, c.caffeine - 0.1); chip('#c-sleepy', c.sleepier - 0.2, c.caffeine - 0.1);
  lab('#l-caf', c.sit, c.wears - 0.4); chip('#c-block', c.blocked - 0.1, c.wears - 0.4); qmark('#q2', c.wears - 0.5, c.half - 0.1);
  card('#k-half', c.half - 0.2, c.gone - 0.3); chip('#c-wait', c.gone + 0.2, c.every - 0.2); card('#k-tol', c.every - 0.1, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
