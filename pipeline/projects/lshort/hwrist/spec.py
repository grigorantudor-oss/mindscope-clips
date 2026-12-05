import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD, HBG, EV
SPEC = dict(slug='ls-hwrist', title='They fix heart attacks through your wrist', engine='cardio3d.js', bg=HBG, cta1='ALL 4 PROCEDURES IN 3D', cta2='linked right below',
  cues=dict(attack=(1, 'attack'), blocked=(1, 'blocked'), tiny=(1, 'tiny'), wrist=(1, 'wrist'), wrist2=(2, 'wrist'), plaque=(3, 'plaque'), cracks=(3, 'cracks'), clot=(3, 'clot'), closes=(3, 'closes'),
            minute=(3, 'minute'), risk=(3, 'risk'), tube=(4, 'tube'), arm=(4, 'arm'), shoulder=(4, 'shoulder'), arteries=(4, 'arteries'), wire=(5, 'wire'), guitar=(5, 'guitar'), slips=(5, 'slips'),
            balloon=(6, 'balloon'), inflates=(6, 'inflates'), squeezes=(6, 'squeezes'), rushes=(6, 'rushes'), stent=(7, 'stent'), mesh=(7, 'mesh'), stays=(7, 'stays'), holding=(7, 'holding'),
            why=(8, 'why'), close=(9, 'close'), skin=(9, 'skin'), bleeding=(9, 'bleeding'), guidelines=(10, 'guidelines'), default=(10, 'default'), full=(11, 'all'), loopq=(12, None)),
  events=lambda c: EV(c, whoosh=['plaque', 'minute', 'tube', 'wire', 'why', 'guidelines'], pops=['wrist2', 'clot', 'shoulder', 'balloon', 'mesh', 'skin'], dings=['rushes', 'holding', 'default'],
      beats=[c['closes'], c['minute'] + 0.2, c['minute'] + 1.0],
      extra=[dict(kind='whoosh', t=c['arm'], dur=1.6, up=True, gain=0.18), dict(kind='rise', t=c['inflates'] - 0.2, dur=0.8, gain=0.15), dict(kind='snap', t=c['cracks'], gain=0.35)]),
  html=Q.format(id='q1') + Q.format(id='q2') + LAB('l-wr', 'wrist', 'WRIST', 'gold', 'A TINY HOLE') + LAB('l-pl', 'plaque', 'FATTY PLAQUE', 'gold') + LAB('l-cl', 'clot', 'CLOT', 'hot') +
    CHIP('c-min', 'EVERY MINUTE: MORE MUSCLE AT RISK', 'hot') + LAB('l-sh', 'shoulder', 'UP THE ARM, PAST THE SHOULDER', 'gold') + CARD('k-wire', 'A WIRE AS THIN AS', 'A GUITAR STRING') +
    LAB('l-bal', 'balloon', 'BALLOON', 'gold') + CHIP('c-back', 'BLOOD RUSHES BACK IN', 'green') + LAB('l-st', 'stent', 'STENT', 'gold', 'METAL MESH · STAYS BEHIND') +
    CARD('k-skin', 'CLOSE TO THE SKIN', 'BLEEDING IS EASY TO CONTROL') + CHIP('c-def', 'TODAY: THE DEFAULT ROUTE', 'green'),
  keys='''
  const BOD = [0.1, 0.04, 8.6, 59.55, 1.3, 0.1], AV = [0.5, 0.15, 7.13, 120, 0, 0], AVC = [0.35, 0.12, 5.29, 120, 0, 0];
  add('cam', [0, BOD], [c.wrist2, [0.12, 0.04, 8.0, 59.5, 1.25, 0.1]], [c.plaque - 0.42, [0.13, 0.04, 7.9, 59.5, 1.25, 0.1]]);
  step('cam', c.plaque - 0.4, [0.13, 0.04, 7.9, 59.5, 1.25, 0.1], [0.35, 0.12, 8.28, 120, 0, 0]);
  add('cam', [c.cracks, AVC], [c.minute - 0.42, [0.3, 0.12, 5.06, 120, 0, 0]]);
  step('cam', c.minute - 0.4, [0.3, 0.12, 5.06, 120, 0, 0], [0.3, 0.1, 10.53, 0.3, -0.5, 0.6]);
  add('cam', [c.risk, [0.35, 0.08, 8.91, 0.35, -0.8, 0.8]], [c.tube - 0.42, [0.38, 0.08, 8.64, 0.35, -0.8, 0.8]]);
  step('cam', c.tube - 0.4, [0.38, 0.08, 8.64, 0.35, -0.8, 0.8], [0.15, 0.04, 5.0, 58.95, 0.6, 0.1]);
  add('cam', [c.arm, [0.12, 0.04, 7.0, 59.1, 0.9, 0.1]], [c.shoulder, [0.08, 0.04, 7.4, 59.5, 2.3, 0.1], 's'], [c.arteries, [0.05, 0.04, 6.2, 60.05, 2.3, 0.1], 's'], [c.wire - 0.42, [0.05, 0.04, 5.8, 60.1, 2.2, 0.1]]);
  step('cam', c.wire - 0.4, [0.05, 0.04, 5.8, 60.1, 2.2, 0.1], AV);
  add('cam', [c.inflates, AVC], [c.rushes, [0.45, 0.14, 5.98, 120, 0, 0]], [c.stent, [0.4, 0.13, 5.75, 120.1, 0, 0]], [c.holding, [0.6, 0.18, 6.21, 120.2, 0, 0]], [c.why - 0.42, [0.62, 0.18, 6.32, 120.2, 0, 0]]);
  step('cam', c.why - 0.4, [0.62, 0.18, 6.32, 120.2, 0, 0], [0.15, 0.04, 4.8, 58.95, 0.6, 0.1]);
  add('cam', [c.guidelines - 0.42, [0.12, 0.04, 5.6, 59.0, 0.7, 0.1]]);
  step('cam', c.guidelines - 0.4, [0.12, 0.04, 5.6, 59.0, 0.7, 0.1], [0.1, 0.04, 8.2, 59.5, 1.3, 0.1]);
  add('cam', [c.full - 0.1, [0.1, 0.04, 8.6, 59.55, 1.3, 0.1]], [c.loopq - 0.42, [0.1, 0.04, 8.8, 59.55, 1.3, 0.1]]);
  step('cam', c.loopq - 0.4, [0.1, 0.04, 8.8, 59.55, 1.3, 0.1], [0.11, 0.04, 8.3, 59.55, 1.3, 0.1]);
  add('cam', [c.end, BOD, 'l']);
  add('r_rad', [0, 1], [c.tube - 0.42, 1]); step('r_rad', c.tube - 0.4, 1, 0.03); add('r_rad', [c.arm, 0.06], [c.shoulder + 0.2, 0.55, 's'], [c.arteries + 0.6, 1, 's']); add('tipRoute', [0, 0]);
  add('blocks', [0, 0], [c.minute - 0.42, 0]); step('blocks', c.minute - 0.4, 0, 0.34); add('blocks', [c.tube - 0.42, 0.34]); step('blocks', c.tube - 0.4, 0.34, 0);
  add('infarct', [0, 0], [c.minute, 0], [c.risk + 0.8, 1]);
  add('blood', [0, 1]); add('plaque', [0, 0.05], [c.plaque - 0.1, 0.05], [c.cracks + 0.6, 1, 's']);
  add('clot', [0, 0], [c.clot - 0.1, 0], [c.clot + 0.5, 1, 'o'], [c.inflates, 1], [c.inflates + 0.6, 0]);
  add('flow', [0, 1], [c.clot, 1], [c.closes + 0.4, 0.05], [c.rushes - 0.1, 0.05], [c.rushes + 0.6, 1]);
  add('wire', [0, 0], [c.wire - 0.1, 0], [c.slips + 0.6, 1, 'o']);
  add('balOn', [0, 0], [c.balloon - 0.35, 0]); step('balOn', c.balloon - 0.3, 0, 1);
  add('balOut', [0, 1], [c.balloon - 0.3, 1], [c.inflates - 0.1, 0, 'o'], [c.squeezes + 1.0, 0], [c.stent - 0.2, 1, 'i'], [c.stent + 0.3, 1], [c.mesh + 0.3, 0, 'o'], [c.stays - 0.05, 0], [c.stays + 0.9, 1, 'i']);
  add('bal', [0, 0], [c.inflates - 0.05, 0], [c.inflates + 0.5, 1, 'o'], [c.squeezes + 0.9, 1], [c.squeezes + 1.2, 0], [c.mesh - 0.05, 0], [c.mesh + 0.5, 1, 'o'], [c.stays, 1], [c.stays + 0.3, 0]);
  add('open', [0, 0], [c.inflates, 0], [c.inflates + 0.6, 1, 'o']);
  add('stentOn', [0, 0], [c.stent - 0.35, 0]); step('stentOn', c.stent - 0.3, 0, 1); add('stentX', [0, -6], [c.stent - 0.3, -6], [c.mesh - 0.1, 0, 'o']); add('stentR', [0, 0], [c.mesh - 0.05, 0], [c.mesh + 0.5, 1, 'o']);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  lab('#l-wr', 0.3, c.plaque - 0.45); qmark('#q1', c.wrist2 - 0.2, c.plaque - 0.45); flash(c.plaque - 0.42, 0.8); lab('#l-pl', c.plaque, c.clot - 0.1); lab('#l-cl', c.clot, c.minute - 0.45); red(c.closes, 0.45);
  flash(c.minute - 0.42, 0.8); chip('#c-min', c.minute - 0.1, c.tube - 0.45);
  flash(c.tube - 0.42, 0.8); lab('#l-wr', c.tube - 0.3, c.shoulder - 0.2); lab('#l-sh', c.shoulder, c.wire - 0.45);
  flash(c.wire - 0.42, 0.8); card('#k-wire', c.guitar - 0.3, c.balloon - 0.15); lab('#l-bal', c.balloon + 0.1, c.stent - 0.15); chip('#c-back', c.rushes - 0.1, c.stent - 0.15);
  lab('#l-st', c.mesh, c.why - 0.45);
  qmark('#q2', c.why - 0.35, c.close - 0.1); flash(c.why - 0.42, 0.8); card('#k-skin', c.close - 0.2, c.guidelines - 0.45); flash(c.guidelines - 0.42, 0.8); chip('#c-def', c.guidelines, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
