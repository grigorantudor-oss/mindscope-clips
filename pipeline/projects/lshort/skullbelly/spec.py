import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD
SPEC = dict(slug='ls-skullbelly', title='Why doctors keep your skull in your belly', engine='neuro3d.js',
  bg='#1a1030 0%,#0b0a1c 45%,#03060c 100%', cta1='FULL SURGERY IN 3D', cta2='linked right below',
  cues=dict(skull=(1, 'skull'), belly=(1, 'belly'), belly2=(2, 'belly'), injury=(3, 'injury'), stroke=(3, 'stroke'), swell=(3, 'swell'), rigid=(4, 'rigid'), nowhere=(4, 'nowhere'),
            pressure=(5, 'pressure'), squeezed=(5, 'squeezed'), remove=(6, 'remove'), large=(6, 'large'), room=(6, 'room'), piece=(7, 'piece'), freeze=(8, 'freeze'), thirty=(8, 'thirty'),
            tuck=(9, 'tuck'), pocket=(9, 'pocket'), belly9=(9, 'belly'), alive=(10, 'alive'), down=(10, 'down'), weeks=(11, 'weeks'), back=(11, 'back'), full=(12, 'full'), loopq=(13, None)),
  events=lambda c: [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='pop', t=c['belly'], gain=0.3), dict(kind='pop', t=c['belly2'] - 0.2, gain=0.35),
      dict(kind='whoosh', t=c['injury'] - 0.4, dur=0.6, gain=0.3), dict(kind='rise', t=c['swell'] - 0.2, dur=0.9, gain=0.18), dict(kind='heartbeat', t=c['pressure'], gain=0.35), dict(kind='heartbeat', t=c['squeezed'], gain=0.45),
      dict(kind='snap', t=c['large'] + 0.1, gain=0.45), dict(kind='pop', t=c['room'], gain=0.25), dict(kind='pop', t=c['piece'] - 0.3, gain=0.3), dict(kind='tick', t=c['freeze'], gain=0.15, f=3000),
      dict(kind='ding', t=c['thirty'], gain=0.15), dict(kind='whoosh', t=c['tuck'] - 0.3, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['tuck'], dur=1.2, up=False, gain=0.2), dict(kind='pop', t=c['belly9'], gain=0.3),
      dict(kind='ding', t=c['alive'], gain=0.18), dict(kind='whoosh', t=c['back'] - 0.3, dur=1.2, up=True, gain=0.2), dict(kind='snap', t=c['back'] + 0.8, gain=0.35),
      dict(kind='whoosh', t=c['full'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['full'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopq'] - 0.1, dur=0.7, up=False, gain=0.25)],
  html=Q.format(id='q1') + Q.format(id='q2') + LAB('l-bone', 'pocket', 'PIECE OF SKULL', 'gold', 'UNDER THE BELLY SKIN') + CHIP('c-inj', 'SEVERE HEAD INJURY / STROKE', 'hot') +
    CHIP('c-rigid', 'THE SKULL CAN\'T STRETCH', 'hot') + CARD('k-dc', 'TO GIVE THE BRAIN ROOM', 'DECOMPRESSIVE CRANIECTOMY') + CARD('k-frz', 'OPTION 1 · FREEZER', 'ABOUT −30 °C') +
    CARD('k-belly', 'OPTION 2', 'A POCKET OF BELLY FAT') + CARD('k-alive', 'THE SURPRISING PART', 'PARTS OF THE BONE STAY ALIVE') + CHIP('c-back', 'WEEKS OR MONTHS LATER: BACK IN PLACE', 'green'),
  keys='''
  const BEL = [0.15, 0.05, 7.8, 59.85, 2.05, 0.3], BODYV = [0.1, 0.04, 13.0, 60, 0.9, 0], HV = [0.35, 0.06, 8.6, -0.05, -0.35, 0];
  add('cam', [0, BEL], [c.belly2, [0.22, 0.05, 7.0, 59.85, 1.8, 0.3]], [c.injury - 0.42, [0.24, 0.05, 6.9, 59.85, 1.75, 0.3]]);
  step('cam', c.injury - 0.4, [0.24, 0.05, 6.9, 59.85, 1.75, 0.3], HV);
  add('cam', [c.pressure, [0.4, 0.06, 7.2, -0.05, -0.15, 0]], [c.large, [0.5, 0.1, 7.0, -0.05, 0.05, 0.1]], [c.room + 0.5, [0.65, 0.12, 7.4, -0.15, 0.25, 0.2], 's'], [c.tuck - 0.12, [0.6, 0.1, 7.8, -0.15, 0.2, 0.2]]);
  step('cam', c.tuck - 0.1, [0.6, 0.1, 7.8, -0.15, 0.2, 0.2], BODYV);
  add('cam', [c.belly9 + 0.6, [0.15, 0.04, 9.0, 59.85, 0.4, 0.2], 's'], [c.weeks, [0.1, 0.04, 12.5, 60, 1.2, 0]], [c.full - 0.1, BODYV], [c.loopq - 0.42, [0.1, 0.04, 12.8, 60, 0.9, 0]]);
  step('cam', c.loopq - 0.4, [0.1, 0.04, 12.8, 60, 0.9, 0], [0.2, 0.05, 7.3, 59.85, 1.9, 0.3]);
  add('cam', [c.end, BEL, 'l']);
  add('skullOp', [0, 0.9], [c.rigid - 0.1, 0.9], [c.rigid + 0.3, 1.5], [c.pressure, 1.0]); add('headOp', [0, 0.8]);
  add('swell', [0, 0], [c.swell - 0.1, 0], [c.swell + 0.8, 0.8, 'o'], [c.squeezed, 1.25], [c.large, 1.25], [c.room + 0.5, 0.9]);
  add('pressure', [0, 0], [c.nowhere, 0], [c.nowhere + 0.3, 1], [c.large, 1], [c.room, 0]);
  hold('flapLOn', 1); add('flapL', [0, 0], [c.large - 0.05, 0], [c.large + 0.7, 0.42, 'o']); add('bulge', [0, 0], [c.room - 0.2, 0], [c.room + 0.8, 1, 'o']);
  add('flapFly', [0, 1], [c.injury - 0.42, 1]); step('flapFly', c.injury - 0.4, 1, -1); add('flapFly', [c.tuck - 0.12, -1]); step('flapFly', c.tuck - 0.1, -1, 0);
  add('flapFly', [c.belly9 + 0.5, 1, 's'], [c.back - 0.2, 1], [c.back + 0.9, 0, 's'], [c.full - 0.1, 0]); step('flapFly', c.loopq - 0.4, 0, 1);
  add('pocket', [0, 0.65], [c.injury - 0.42, 0.65]); step('pocket', c.injury - 0.4, 0.65, 0); add('pocket', [c.belly9, 0], [c.belly9 + 0.5, 0.65], [c.back - 0.2, 0.65], [c.back + 0.3, 0]); step('pocket', c.loopq - 0.4, 0, 0.65);
  add('hole', [0, 1], [c.injury - 0.42, 1]); step('hole', c.injury - 0.4, 1, 0); add('hole', [c.tuck, 0], [c.tuck + 0.3, 1], [c.back + 0.6, 1], [c.back + 0.9, 0]); step('hole', c.loopq - 0.4, 0, 1);
  add('arteries', [0, 0.25]);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  lab('#l-bone', 0.4, c.injury - 0.45); qmark('#q1', c.belly2 - 0.25, c.injury - 0.45);
  flash(c.injury - 0.42, 0.8); chip('#c-inj', c.injury - 0.2, c.rigid - 0.15); chip('#c-rigid', c.rigid - 0.1, c.remove - 0.15); red(c.squeezed, 0.5);
  flash(c.large + 0.05, 0.4); card('#k-dc', c.large - 0.1, c.piece - 0.3); qmark('#q2', c.piece - 0.35, c.freeze - 0.1);
  card('#k-frz', c.freeze - 0.1, c.tuck - 0.15); flash(c.tuck - 0.12, 0.8); card('#k-belly', c.tuck, c.alive - 0.3);
  card('#k-alive', c.alive - 0.3, c.weeks - 0.15); chip('#c-back', c.weeks - 0.1, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
