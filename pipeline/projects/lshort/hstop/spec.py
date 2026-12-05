import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD, HBG, EV
SPEC = dict(slug='ls-hstop', title='Why surgeons stop your heart on purpose', engine='cardio3d.js', bg=HBG, cta1='ALL 4 PROCEDURES IN 3D', cta2='linked right below',
  cues=dict(fix=(1, 'fix'), stop1=(1, 'stop'), completely=(1, 'completely'), purpose=(2, 'purpose'), bypass=(3, 'bypass'), detours=(3, 'detours'), blocked=(3, 'blocked'),
            cut=(4, 'cut'), breastbone=(4, 'breastbone'), spread=(4, 'spread'), born=(5, 'born'), never=(5, 'never'), now=(5, 'now'), stop5=(5, 'stop'),
            solution=(6, 'solution'), cooled=(6, 'cooled'), still=(6, 'still'), alive=(7, 'alive'), machine=(8, 'machine'), oxygen=(8, 'oxygen'), pumps=(8, 'pumps'),
            sews=(9, 'sews'), leg=(9, 'leg'), blockage=(9, 'blockage'), flows=(9, 'flows'), done=(10, 'done'), restarted=(10, 'restarted'), full=(11, 'all'), loopq=(12, None)),
  events=lambda c: EV(c, whoosh=['bypass', 'cut', 'born', 'machine', 'sews'], pops=['purpose', 'blocked', 'breastbone', 'alive', 'leg'], dings=['still', 'oxygen', 'flows'],
      beats=[i * 0.86 for i in range(int(c['stop1'] / 0.86) + 1)] + [c['restarted'] + 0.3 + i * 0.86 for i in range(3)] + [c['never'] + i * 0.86 for i in range(int((c['stop5'] - c['never']) / 0.86))],
      extra=[dict(kind='rise', t=c['stop1'] - 0.1, dur=0.9, gain=0.15), dict(kind='rise', t=c['solution'], dur=1.4, gain=0.12), dict(kind='drill', t=c['cut'], dur=0.9, gain=0.05), dict(kind='snap', t=c['spread'] + 0.2, gain=0.35)]),
  html=Q.format(id='q1') + Q.format(id='q2') + CHIP('c-stop', 'HEART STOPPED · ON PURPOSE', 'hot') + LAB('l-blk', 'block', 'BLOCKED ARTERIES', 'hot') +
    CARD('k-bp', 'BYPASS SURGERY', 'DETOURS AROUND THE BLOCKAGES') + LAB('l-st', 'sternum', 'BREASTBONE', 'gold', 'CUT AND SPREAD OPEN') +
    CHIP('c-cold', 'COLD SOLUTION · THE HEART GOES STILL', 'hot') + LAB('l-hlm', 'hlm', 'HEART-LUNG MACHINE', 'green', 'ADDS OXYGEN · PUMPS BLOOD').replace('lab r ', 'lab l ') +
    LAB('l-gr', 'graft', 'VEIN FROM YOUR LEG', 'gold', 'PAST THE BLOCKAGE').replace('lab r ', 'lab l ') + CHIP('c-re', 'HEART RESTARTED', 'green'),
  keys='''
  const HOV = [0.3, 0.06, 14.85, 0.1, 0.5, 0], HF = [0.35, 0.1, 10.53, 0.2, -0.2, 0.6], CH = [0.05, 0.04, 6.4, 60, 2.2, 0], HG = [0.35, 0.1, 13.23, 0.3, 0.6, 0.5];
  add('cam', [0, HOV], [c.completely + 0.5, [0.35, 0.06, 12.69, 0.1, 0.45, 0], 's'], [c.bypass - 0.12, [0.38, 0.06, 12.42, 0.1, 0.45, 0]]);
  step('cam', c.bypass - 0.1, [0.38, 0.06, 12.42, 0.1, 0.45, 0], [0.3, 0.08, 12.69, 0.15, 0.0, 0.4]);
  add('cam', [c.blocked, HF, 's'], [c.cut - 0.12, [0.4, 0.1, 9.99, 0.2, -0.2, 0.6]]);
  step('cam', c.cut - 0.1, [0.4, 0.1, 9.99, 0.2, -0.2, 0.6], [0.0, 0.04, 7.4, 60, 2.1, 0]);
  add('cam', [c.spread, CH, 's'], [c.born - 0.12, [0.0, 0.04, 6.0, 60, 2.2, 0]]);
  step('cam', c.born - 0.1, [0.0, 0.04, 6.0, 60, 2.2, 0], [0.3, 0.08, 12.96, 0.2, 0.2, 0.4]);
  add('cam', [c.stop5, [0.35, 0.1, 9.99, 0.25, 0.0, 0.6]], [c.machine - 0.12, [0.38, 0.1, 9.72, 0.25, 0.0, 0.6]]);
  step('cam', c.machine - 0.1, [0.38, 0.1, 9.72, 0.25, 0.0, 0.6], [0.25, 0.06, 11.0, 61.0, 1.8, 0]);
  add('cam', [c.pumps, [0.15, 0.05, 11.4, 61.0, 1.8, 0]], [c.sews - 0.12, [0.12, 0.05, 11.5, 61.0, 1.8, 0]]);
  step('cam', c.sews - 0.1, [0.12, 0.05, 11.5, 61.0, 1.8, 0], HG);
  add('cam', [c.flows, [0.55, 0.12, 11.88, 0.3, 0.4, 0.6]], [c.restarted, [0.3, 0.08, 13.77, 0.2, 0.4, 0.4]], [c.full - 0.1, [0.3, 0.06, 14.31, 0.1, 0.5, 0]], [c.loopq - 0.42, [0.32, 0.06, 14.58, 0.1, 0.5, 0]]);
  step('cam', c.loopq - 0.4, [0.32, 0.06, 14.58, 0.1, 0.5, 0], [0.28, 0.06, 15.39, 0.1, 0.5, 0]);
  add('cam', [c.end, HOV, 'l']);
  add('stop', [0, 0], [c.stop1 - 0.05, 0], [c.completely + 0.3, 1, 'o'], [c.bypass - 0.12, 1]); step('stop', c.bypass - 0.1, 1, 0);
  add('stop', [c.stop5 - 0.05, 0], [c.stop5 + 0.6, 1, 'o'], [c.restarted - 0.05, 1]); step('stop', c.restarted, 1, 0);
  add('cold', [0, 0], [c.stop1, 0], [c.completely + 0.6, 1], [c.bypass - 0.12, 1]); step('cold', c.bypass - 0.1, 1, 0); add('cold', [c.solution, 0], [c.still + 0.5, 1], [c.restarted - 0.05, 1], [c.restarted + 2.0, 0]);
  add('coro', [0, 1], [c.blocked - 0.2, 1], [c.blocked + 0.3, 2.0], [c.cut, 1.2], [c.full, 1]);
  add('blocks', [0, 0], [c.blocked - 0.1, 0], [c.blocked + 0.6, 1, 'l'], [c.restarted + 1.0, 1], [c.full - 0.1, 0]);
  add('graft', [0, 0], [c.sews, 0], [c.blockage + 0.3, 1, 's']); add('graftFlow', [0, 0], [c.flows - 0.1, 0], [c.flows + 0.4, 1]);
  step('graft', c.loopq - 0.4, 1, 0); step('graftFlow', c.loopq - 0.4, 1, 0);
  add('cut', [0, 0], [c.cut - 0.05, 0], [c.breastbone + 0.3, 1]); add('sternum', [0, 0], [c.cut, 0], [c.breastbone, 1]); add('spread', [0, 0], [c.spread, 0], [c.spread + 0.8, 1, 'o']);
  add('bheart', [0, 1]); add('hlm', [0, 0], [c.machine - 0.12, 0]); step('hlm', c.machine - 0.1, 0, 1); step('hlm', c.restarted, 1, 0); add('hlmFlow', [0, 0], [c.oxygen - 0.2, 0], [c.oxygen + 0.4, 1]);
  add('arteries', [0, 0.35]); add('veins', [0, 0.3]);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  chip('#c-stop', c.completely - 0.2, c.bypass - 0.15); qmark('#q1', c.purpose - 0.2, c.bypass - 0.15);
  flash(c.bypass - 0.12, 0.8); card('#k-bp', c.detours - 0.3, c.cut - 0.15); lab('#l-blk', c.blocked, c.cut - 0.15);
  flash(c.cut - 0.12, 0.8); lab('#l-st', c.breastbone - 0.2, c.born - 0.15);
  flash(c.born - 0.12, 0.8); red(c.stop5 + 0.1, 0.5); chip('#c-cold', c.solution - 0.1, c.machine - 0.15); qmark('#q2', c.alive - 0.5, c.machine - 0.15);
  flash(c.machine - 0.12, 0.8); lab('#l-hlm', c.machine, c.sews - 0.15);
  flash(c.sews - 0.12, 0.8); lab('#l-gr', c.leg, c.done - 0.1); chip('#c-re', c.restarted - 0.1, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
