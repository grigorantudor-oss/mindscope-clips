import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD
GLASS = '''<div id="glass" style="position:absolute;left:0;right:0;top:250px;text-align:center;opacity:0"><svg width="180" height="240" viewBox="0 0 150 200"><defs><clipPath id="gl"><path d="M25 20 L125 20 L110 185 L40 185 Z"/></clipPath></defs>
<rect id="pinkfill" x="0" y="200" width="150" height="200" fill="#ff6fd0" opacity=".85" clip-path="url(#gl)"/><path d="M25 20 L125 20 L110 185 L40 185 Z" fill="none" stroke="#ffd6f0" stroke-width="5" stroke-linejoin="round"/></svg>
<div style="font-weight:900;font-size:44px;letter-spacing:4px;color:#ffd6f0;margin-top:10px">THE PINK DRINK · 5-ALA</div></div>'''
SPEC = dict(slug='ls-glow', title='This brain tumor glows pink', engine='neuro3d.js',
  bg='#1a1030 0%,#0b0a1c 45%,#03060c 100%', cta1='FULL SURGERY IN 3D', cta2='linked right below',
  cues=dict(tumor=(1, 'tumor'), glowing=(1, 'glowing'), filter=(1, 'filter'), what=(2, 'what'), gliomas=(3, 'gliomas'), finger=(3, 'finger'), healthy=(3, 'healthy'), normal=(4, 'normal'), same=(4, 'same'),
            stop=(5, 'stop'), hours=(6, 'hours'), drinks=(6, 'drinks'), five=(6, 'five'), blood=(7, 'blood'), builds=(7, 'builds'), healthy7=(7, 'healthy'),
            microscope=(8, 'microscope'), blue=(8, 'blue'), glows=(9, 'glows'), hidden=(9, 'hidden'), trial=(10, 'trial'), completely=(10, 'completely'), catch=(11, 'catch'), harder=(11, 'harder'),
            full=(12, 'full'), loopq=(13, None)),
  events=lambda c: [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='ding', t=c['glowing'], gain=0.18), dict(kind='pop', t=c['what'] - 0.1, gain=0.3),
      dict(kind='whoosh', t=c['gliomas'] - 0.3, dur=0.5, gain=0.3), dict(kind='rise', t=c['finger'] - 0.2, dur=0.8, gain=0.15), dict(kind='pop', t=c['stop'] - 0.5, gain=0.3),
      dict(kind='pop', t=c['drinks'], gain=0.25), dict(kind='rise', t=c['drinks'], dur=1.0, gain=0.12), dict(kind='ding', t=c['five'], gain=0.15), dict(kind='whoosh', t=c['blood'], dur=1.5, up=True, gain=0.2),
      dict(kind='whoosh', t=c['blue'] - 0.2, dur=0.5, gain=0.3), dict(kind='snap', t=c['blue'], gain=0.3), dict(kind='ding', t=c['glows'], gain=0.22), dict(kind='rise', t=c['glows'] - 0.4, dur=0.6, gain=0.18),
      dict(kind='ding', t=c['completely'], gain=0.15), dict(kind='pop', t=c['catch'], gain=0.25), dict(kind='whoosh', t=c['full'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['full'] + 0.1, gain=0.3),
      dict(kind='whoosh', t=c['loopq'] - 0.1, dur=0.7, up=False, gain=0.25)],
  html='<div id="bluewash" style="position:absolute;inset:0;background:radial-gradient(circle at 50% 38%,rgba(40,80,255,.4),rgba(10,20,120,.18) 60%,rgba(0,0,0,0));mix-blend-mode:screen;opacity:0"></div>' + Q.format(id='q1') + Q.format(id='q2') + CHIP('c-nof', 'NOT A FILTER', 'hot') + LAB('l-gl', 'tumor', 'GLIOMA', 'hot', 'FINGER-LIKE EDGES') + CHIP('c-white', 'UNDER NORMAL LIGHT') +
    GLASS + CHIP('c-healthy', 'HEALTHY BRAIN: BARELY ANY') + CHIP('c-blue', 'BLUE LIGHT ON') + LAB('l-glow', 'tumor', 'TUMOR CELLS GLOW', 'hot').replace('lab r hot', 'lab l hot') +
    CHIP('c-comp', 'MORE COMPLETE REMOVAL', 'green') + CHIP('c-catch', 'CATCH: ANATOMY HARDER TO SEE', 'hot'),
  keys='''
  const TUV = [0.5, 0.06, 3.9, -0.25, 0.3, 0.45], BRV = [0.35, 0.05, 6.4, -0.05, 0.05, 0], HOOK = [0.55, 0.06, 4.4, -0.25, 0.32, 0.45];
  add('cam', [0, HOOK], [c.what, TUV, 's'], [c.gliomas, [0.45, 0.06, 4.6, -0.2, 0.3, 0.4]], [c.stop, BRV, 's'], [c.drinks, [0.25, 0.05, 9.0, 0.05, -1.0, 0], 's'],
      [c.builds, BRV, 's'], [c.microscope, [0.45, 0.06, 5.0, -0.2, 0.25, 0.35]], [c.glows + 0.3, TUV, 's'], [c.hidden + 0.4, [0.6, 0.06, 3.4, -0.25, 0.32, 0.5]],
      [c.trial, [0.45, 0.05, 5.6, -0.1, 0.15, 0.2]], [c.catch, [0.3, 0.05, 6.8, 0, 0.1, 0]], [c.loopq - 0.42, [0.32, 0.05, 6.9, 0, 0.1, 0]]);
  step('cam', c.loopq - 0.4, [0.32, 0.05, 6.9, 0, 0.1, 0], [0.5, 0.06, 4.6, -0.25, 0.32, 0.45]);
  add('cam', [c.end, HOOK, 'l']);
  hold('skullOp', 0.2); hold('headOp', 0.65); add('tumor', [0, 1]); add('fingers', [0, 1]);
  add('glow', [0, 1], [c.gliomas - 0.12, 1]); step('glow', c.gliomas - 0.1, 1, 0); add('glow', [c.builds, 0], [c.healthy7, 0.22], [c.glows - 0.1, 0.22], [c.glows + 0.35, 1, 'o'], [c.trial, 1], [c.catch, 0.6]);
  step('glow', c.loopq - 0.4, 0.6, 1);
  add('blue', [0, 1], [c.gliomas - 0.12, 1]); step('blue', c.gliomas - 0.1, 1, 0); add('blue', [c.blue - 0.1, 0], [c.blue + 0.25, 1]);
  add('brainOp', [0, 0.75], [c.gliomas - 0.12, 0.75]); step('brainOp', c.gliomas - 0.1, 0.75, 1); add('brainOp', [c.glows, 1], [c.glows + 0.5, 0.75], [c.harder - 0.2, 0.75], [c.harder + 0.5, 0.45]); step('brainOp', c.loopq - 0.4, 0.45, 0.75);
  add('drink', [0, 0], [c.blood - 0.2, 0], [c.blood + 0.3, 1], [c.healthy7, 1], [c.healthy7 + 0.5, 0]);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  chip('#c-nof', c.filter - 0.3, c.what - 0.1); qmark('#q1', c.what - 0.15, c.gliomas - 0.2);
  flash(c.gliomas - 0.12, 0.8); lab('#l-gl', c.gliomas, c.stop - 0.5); chip('#c-white', c.normal - 0.1, c.stop - 0.5); qmark('#q2', c.stop - 0.6, c.hours - 0.1);
  tl.fromTo('#glass', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35 }, c.drinks - 0.2); tl.to('#glass', { opacity: 0, duration: 0.25 }, c.blood - 0.2);
  tl.fromTo('#pinkfill', { attr: { y: 200 } }, { attr: { y: 60 }, duration: 1.2, ease: 'power2.out' }, c.drinks);
  chip('#c-healthy', c.healthy7 - 0.1, c.microscope - 0.2);
  flash(c.blue - 0.05, 0.4); tl.fromTo('#bluewash', { opacity: 0 }, { opacity: 0.6, duration: 0.3 }, c.blue - 0.05); tl.to('#bluewash', { opacity: 0.85, duration: 0.5 }, c.harder - 0.2); tl.to('#bluewash', { opacity: 0, duration: 0.3 }, c.full - 0.1);
  chip('#c-blue', c.blue, c.glows - 0.2); lab('#l-glow', c.glows + 0.1, c.trial - 0.1);
  chip('#c-comp', c.completely - 0.4, c.catch - 0.15); chip('#c-catch', c.catch - 0.1, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
