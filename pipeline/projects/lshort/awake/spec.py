import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD
DOTS = [(-0.2, 0.35, 0.9, 0), (-0.35, 0.25, 0.9, 0), (-0.5, 0.15, 0.85, 0), (-0.15, 0.15, 0.95, 0), (-0.3, 0.05, 0.95, 0), (-0.62, -0.05, 0.78, 1),
        (-0.45, -0.12, 0.88, 0), (-0.2, -0.05, 0.97, 0), (-0.55, 0.3, 0.8, 0), (-0.7, 0.08, 0.72, 1), (-0.05, 0.25, 0.98, 0), (-0.38, -0.25, 0.9, 0)]
SPEC = dict(slug='ls-awake', title='Why brain surgery patients stay awake', engine='neuro3d.js',
  bg='#1a1030 0%,#0b0a1c 45%,#03060c 100%', cta1='FULL SURGERY IN 3D', cta2='linked right below',
  cues=dict(skull=(1, 'skull'), open=(1, 'open'), count=(1, 'count'), ten=(1, 'ten'), awake=(2, 'awake'), talking=(3, 'talking'), hurt=(3, 'hurt'), pain=(3, 'pain'), receptors=(3, 'receptors'),
            scalp=(4, 'scalp'), numbed=(4, 'numbed'), why=(5, 'why'), tumors=(6, 'tumors'), speech=(6, 'speech'), millimeters=(7, 'millimeters'), lose=(7, 'lose'),
            probe=(8, 'probe'), count8=(8, 'count'), name=(8, 'name'), move=(8, 'move'), suddenly=(9, 'suddenly'), word=(9, 'word'), marked=(9, 'marked'), cut=(9, 'cut'),
            point=(10, 'point'), map=(10, 'map'), remove=(10, 'remove'), hundred=(11, 'hundred'), full=(12, 'full'), loopq=(13, None)),
  events=lambda c: [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='pop', t=c['open'], gain=0.25)] + [dict(kind='tick', t=c['count'] + i * 0.28, gain=0.08, f=2400) for i in range(5)] + [
      dict(kind='pop', t=c['awake'] - 0.1, gain=0.35), dict(kind='ding', t=c['receptors'], gain=0.18), dict(kind='whoosh', t=c['scalp'] - 0.2, dur=0.5, gain=0.25), dict(kind='pop', t=c['why'] - 0.1, gain=0.3),
      dict(kind='whoosh', t=c['tumors'] - 0.25, dur=0.5, gain=0.3), dict(kind='ding', t=c['speech'], gain=0.15), dict(kind='heartbeat', t=c['lose'], gain=0.4), dict(kind='whoosh', t=c['probe'] - 0.25, dur=0.5, gain=0.3),
      dict(kind='tick', t=c['count8'], gain=0.15, f=3000), dict(kind='tick', t=c['name'], gain=0.15, f=3000), dict(kind='tick', t=c['move'], gain=0.15, f=3000),
      dict(kind='snap', t=c['word'], gain=0.4), dict(kind='pop', t=c['marked'], gain=0.3), dict(kind='heartbeat', t=c['cut'], gain=0.35)] + [dict(kind='tick', t=c['point'] + i * 0.25, gain=0.07, f=2600) for i in range(8)] + [
      dict(kind='ding', t=c['remove'], gain=0.15), dict(kind='pop', t=c['hundred'], gain=0.3), dict(kind='whoosh', t=c['full'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['full'] + 0.1, gain=0.3),
      dict(kind='whoosh', t=c['loopq'] - 0.1, dur=0.7, up=False, gain=0.25)],
  html=Q.format(id='q1') + Q.format(id='q2') + CHIP('c-count', 'COUNT TO TEN', 'gold') + CARD('k-pain', 'THE BRAIN ITSELF HAS', 'NO PAIN RECEPTORS') + CHIP('c-scalp', 'ONLY THE SCALP IS NUMBED') +
    LAB('l-tumor', 'tumor', 'TUMOR', 'hot') + LAB('l-speech', 'speech', 'SPEECH AREA', 'gold') + CHIP('c-lose', 'A FEW MM TOO MUCH = NO WORDS', 'hot') +
    '<div id="tasks" style="position:absolute;left:0;right:0;top:250px;text-align:center"><div class="it" style="display:inline-block;margin:0 10px;opacity:0;padding:14px 28px;border-radius:20px;background:rgba(6,20,12,.85);border:2.5px solid #5dffa8;color:#d9ffe9;font-weight:900;font-size:44px">COUNT</div>'
    '<div class="it" style="display:inline-block;margin:0 10px;opacity:0;padding:14px 28px;border-radius:20px;background:rgba(6,20,12,.85);border:2.5px solid #5dffa8;color:#d9ffe9;font-weight:900;font-size:44px">NAME</div>'
    '<div class="it" style="display:inline-block;margin:0 10px;opacity:0;padding:14px 28px;border-radius:20px;background:rgba(6,20,12,.85);border:2.5px solid #5dffa8;color:#d9ffe9;font-weight:900;font-size:44px">MOVE</div></div>' +
    LAB('l-probe', 'probe', 'DON\'T CUT HERE', 'hot') + CHIP('c-map', 'A MAP OF WHAT YOU NEED', 'green') + BIG('b100', 'b100-n', '', '+', 'AWAKE SURGERIES A YEAR · ONE CENTER'),
  keys='''
  window.SEG_DOTS = ''' + str([list(d) for d in DOTS]) + ''';
  const HOOK = [0.5, 0.12, 7.6, -0.2, 0.35, 0.3], WIN = [0.55, 0.07, 4.6, -0.22, 0.25, 0.4], FACE = [0.2, 0.04, 5.6, -0.45, -0.25, 0.3], WIDE = [0.35, 0.05, 8.6, 0.0, -0.4, 0];
  add('cam', [0, HOOK], [c.awake, [0.4, 0.06, 5.4, -0.35, -0.05, 0.35]], [c.talking, FACE, 's'], [c.receptors, WIN, 's'], [c.scalp, [0.45, 0.1, 6.4, -0.1, 0.1, 0.2]], [c.tumors - 0.12, [0.4, 0.1, 6.6, -0.1, 0.1, 0.2]]);
  step('cam', c.tumors - 0.1, [0.4, 0.1, 6.6, -0.1, 0.1, 0.2], [0.5, 0.06, 4.2, -0.22, 0.3, 0.45]);
  add('cam', [c.lose, [0.55, 0.06, 3.8, -0.22, 0.32, 0.45]], [c.probe - 0.12, [0.56, 0.06, 3.7, -0.22, 0.32, 0.45]]);
  step('cam', c.probe - 0.1, [0.56, 0.06, 3.7, -0.22, 0.32, 0.45], WIN);
  add('cam', [c.word, [0.6, 0.06, 4.0, -0.25, 0.3, 0.45]], [c.map, WIN, 's'], [c.hundred - 0.12, [0.5, 0.06, 5.0, -0.2, 0.2, 0.35]]);
  step('cam', c.hundred - 0.1, [0.5, 0.06, 5.0, -0.2, 0.2, 0.35], WIDE);
  add('cam', [c.loopq - 0.42, [0.4, 0.05, 8.2, 0.0, -0.35, 0]]);
  step('cam', c.loopq - 0.4, [0.4, 0.05, 8.2, 0.0, -0.35, 0], [0.45, 0.12, 7.8, -0.2, 0.35, 0.3]);
  add('cam', [c.end, HOOK, 'l']);
  hold('flapSOn', 1); add('flapS', [0, 1], [c.hundred - 0.12, 1]); step('flapS', c.hundred - 0.1, 1, 0); step('flapS', c.loopq - 0.4, 0, 1);
  add('skullOp', [0, 0.8], [c.receptors, 0.8], [c.receptors + 0.4, 0.4], [c.scalp, 0.4], [c.scalp + 0.3, 1.0], [c.why, 0.4]);
  add('headOp', [0, 0.85]); add('eye', [0, 1]); add('eyeGlow', [0, 0.6], [c.awake, 0.6], [c.awake + 0.2, 1], [c.hurt + 0.5, 0.4]);
  add('tumor', [0, 0], [c.tumors - 0.2, 0], [c.tumors + 0.4, 1, 'o'], [c.millimeters, 1], [c.millimeters + 0.5, 1.15]); add('remove', [0, 0], [c.remove - 0.1, 0], [c.remove + 1.4, 0.9, 'l']);
  step('tumor', c.hundred - 0.1, 1.15, 0); step('remove', c.hundred - 0.1, 0.9, 0);
  add('speech', [0, 0], [c.speech - 0.1, 0], [c.speech + 0.3, 1], [c.probe, 1], [c.probe + 0.3, 0.6], [c.hundred - 0.12, 0.6]); step('speech', c.hundred - 0.1, 0.6, 0);
  add('probe', [0, -1], [c.probe - 0.12, -1]); step('probe', c.probe - 0.1, -1, 0); add('probe', [c.count8, 1.2], [c.move + 0.4, 4.4, 'l'], [c.word - 0.15, 5.0, 's'], [c.cut + 0.2, 5.0], [c.map + 0.6, 11.0, 'l']);
  step('probe', c.hundred - 0.1, 11, -1);
  add('map', [0, 0], [c.probe, 0], [c.count8, 1.5], [c.move + 0.4, 4.8, 'l'], [c.word, 5.9, 's'], [c.cut + 0.2, 6.0], [c.map + 0.6, 12, 'l'], [c.hundred - 0.12, 12]); step('map', c.hundred - 0.1, 12, 0);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  chip('#c-count', c.count - 0.1, c.awake - 0.1); qmark('#q1', c.awake - 0.15, c.talking - 0.1);
  card('#k-pain', c.pain - 0.3, c.scalp - 0.15); chip('#c-scalp', c.scalp - 0.1, c.why - 0.15); qmark('#q2', c.why - 0.15, c.tumors - 0.15);
  flash(c.tumors - 0.12, 0.8); lab('#l-tumor', c.tumors + 0.2, c.probe - 0.15); lab('#l-speech', c.speech - 0.05, c.probe - 0.15); chip('#c-lose', c.millimeters - 0.1, c.probe - 0.15); red(c.lose, 0.45);
  flash(c.probe - 0.12, 0.8); const its = document.querySelectorAll('#tasks .it');
  [c.count8, c.name, c.move].forEach((t, i) => tl.fromTo(its[i], { opacity: 0, y: -20, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, t - 0.05));
  tl.to('#tasks .it', { opacity: 0, duration: 0.2 }, c.suddenly - 0.1);
  lab('#l-probe', c.word, c.point - 0.1); red(c.word + 0.05, 0.5); chip('#c-map', c.map - 0.2, c.hundred - 0.15);
  flash(c.hundred - 0.12, 0.8); tl.fromTo('#b100', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.hundred - 0.4); count('b100-n', 0, 100, c.hundred - 0.4, 0.8, v => Math.round(v)); tl.to('#b100', { opacity: 0, duration: 0.2 }, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
