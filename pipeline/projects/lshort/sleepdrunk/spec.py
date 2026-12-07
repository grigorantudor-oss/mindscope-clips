import sys; sys.path.insert(0, '/home/claude/mindscope/lshort')
from common import Q, CHIP, LAB, BIG, CARD
SPEC = dict(slug='ls-sleepdrunk', title='No sleep makes your brain work like it is drunk', engine='sleep3d.js',
  bg='#141a3a 0%,#0a0c1e 45%,#03050c 100%', cta1='FULL VIDEO · HOUR BY HOUR', cta2='linked right below',
  css='''#hud{position:absolute;left:40px;top:230px;transform:scale(1.15);transform-origin:left top}
#blink{position:absolute;inset:0;background:#000;opacity:0}
#bac{position:absolute;left:90px;right:90px;top:1265px;opacity:0;text-align:center}
#bac .k{font-weight:800;font-size:30px;letter-spacing:4px;color:#ffd9a0}
#bac .v{font-weight:900;font-size:96px;color:#ffb36b;text-shadow:0 0 30px rgba(255,140,60,.6)}
#bac .bar{position:relative;height:26px;margin-top:10px;border-radius:13px;background:rgba(255,255,255,.12)}
#bac .fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:13px;background:linear-gradient(90deg,#ffe08a,#ff5a3b)}
#bac .tick{position:absolute;top:-10px;width:3px;height:46px;background:#fff;opacity:.7}
#bac .tl{position:absolute;top:44px;font-weight:700;font-size:24px;color:#cfe0ff;transform:translateX(-50%)}''',
  cues=dict(full=(10, 'full'), loopq=(11, None), day=(1, 'day'), drunk=(1, 'drunk'), actually=(2, 'actually'), drunk2=(2, 'drunk'), study=(3, 'study'), seventeen=(3, 'seventeen'),
            nineteen=(3, 'nineteen'), badly=(3, 'badly'), five=(3, 'five'), alcohol=(3, 'alcohol'), more=(4, 'more'), sank=(4, 'sank'), one=(4, 'one'), legal=(4, 'legal'),
            why=(5, 'why'), molecule=(5, 'molecule'), adenosine=(5, 'adenosine'), builds=(5, 'builds'), neurons=(5, 'neurons'), stronger=(6, 'stronger'), pressure=(6, 'pressure'),
            night=(7, 'night'), alarm=(7, 'alarm'), sixty=(7, 'sixty'), upsetting=(7, 'upsetting'), coffee=(8, 'coffee'), caffeine=(9, 'caffeine'), blocks=(9, 'blocks'),
            receptors=(9, 'receptors'), still=(9, 'still')),
  events=lambda c: [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='snap', t=c['drunk'], gain=0.3), dict(kind='pop', t=c['drunk2'] - 0.1, gain=0.35),
      dict(kind='whoosh', t=c['study'] - 0.35, dur=0.6, gain=0.3), dict(kind='rise', t=c['badly'], dur=1.0, gain=0.14), dict(kind='ding', t=c['five'], gain=0.16), dict(kind='ding', t=c['one'], gain=0.2),
      dict(kind='whoosh', t=c['why'] - 0.35, dur=0.6, gain=0.3), dict(kind='pop', t=c['adenosine'], gain=0.28), dict(kind='rise', t=c['builds'], dur=1.2, gain=0.12), dict(kind='ding', t=c['pressure'], gain=0.16),
      dict(kind='whoosh', t=c['night'] - 0.35, dur=0.6, gain=0.3), dict(kind='heartbeat', t=c['alarm'], gain=0.35), dict(kind='heartbeat', t=c['sixty'] + 0.3, gain=0.45),
      dict(kind='whoosh', t=c['coffee'] - 0.6, dur=0.6, gain=0.3), dict(kind='pop', t=c['coffee'] - 0.1, gain=0.3), dict(kind='pop', t=c['blocks'], gain=0.28), dict(kind='ding', t=c['still'], gain=0.16),
      dict(kind='whoosh', t=c['full'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['full'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopq'] - 0.1, dur=0.7, up=False, gain=0.25)]
      + [dict(kind='tick', t=c['seventeen'] + i * 0.15, gain=0.05, f=2200) for i in range(6)],
  html=Q.format(id='q1') + Q.format(id='q2') + '<canvas id="hud" width="460" height="400"></canvas><div id="blink"></div>' + CHIP('c-drunk', 'LIKE IT\'S DRUNK', 'hot', 720) +
    '''<div id="bac"><div class="k">PERFORMANCE LIKE A BLOOD ALCOHOL OF</div><div class="v"><span id="bac-n">0.00</span>%</div>
      <div class="bar"><div class="fill" id="bac-fill"></div><div class="tick" style="left:50%"></div><div class="tick" style="left:80%"></div>
      <div class="tl" style="left:50%">0.05</div><div class="tl" style="left:80%">0.08</div><div class="tl" style="left:100%">0.10</div></div></div>''' +
    LAB('l-ado', 'adeno', 'ADENOSINE', 'gold', 'BUILDS UP WHILE AWAKE').replace('lab r ', 'lab l ') + CHIP('c-press', 'MORE ADENOSINE = MORE SLEEP PRESSURE', 'gold') +
    LAB('l-amy', 'amyg', 'AMYGDALA', 'hot', 'EMOTIONAL ALARM') + BIG('b60', 'b60-n', '+', '%', 'AFTER ONE NIGHT · UPSETTING IMAGES', '#ff6b7d') +
    LAB('l-caf', 'caffeine', 'CAFFEINE', 'hot', 'BLOCKS THE RECEPTOR') + CHIP('c-still', 'THE ADENOSINE IS STILL THERE', 'gold'),
  keys='''
  const HOOK = [0.35, 0.05, 12.0, -0.05, 0.6, 0], SYN = [0.1, 0.22, 11.5, 120.4, 0.7, 0], DEEP = [0.22, 0.04, 5.0, 0.0, 0.3, 0.2];
  add('cam', [0, HOOK], [c.drunk2, [0.45, 0.05, 11.4, -0.05, 0.6, 0]], [c.study - 0.42, [0.5, 0.05, 11.3, -0.05, 0.6, 0]]);
  step('cam', c.study - 0.4, [0.5, 0.05, 11.3, -0.05, 0.6, 0], [0.3, 0.06, 7.6, 0.15, 0.6, 0]);
  add('cam', [c.legal, [0.15, 0.06, 7.0, 0.15, 0.6, 0]], [c.why - 0.42, [0.1, 0.06, 6.9, 0.15, 0.6, 0]]);
  step('cam', c.why - 0.4, [0.1, 0.06, 6.9, 0.15, 0.6, 0], [0.3, 0.3, 13.0, 120.4, 0.9, 0]);
  add('cam', [c.neurons, SYN, 's'], [c.night - 0.42, [-0.15, 0.2, 10.5, 120.5, 0.6, 0]]);
  step('cam', c.night - 0.4, [-0.15, 0.2, 10.5, 120.5, 0.6, 0], [0.3, 0.06, 6.2, 0.05, 0.35, 0.1]);
  add('cam', [c.alarm, DEEP, 's'], [c.coffee - 0.62, [0.1, 0.04, 4.8, 0.0, 0.3, 0.2]]);
  step('cam', c.coffee - 0.6, [0.1, 0.04, 4.8, 0.0, 0.3, 0.2], [0.2, 0.25, 9.0, 119.6, 0.6, 0]);
  add('cam', [c.blocks, [0.05, 0.22, 8.0, 119.5, 0.5, 0]], [c.full - 0.1, [-0.1, 0.22, 9.0, 119.6, 0.6, 0]], [c.loopq - 0.42, [-0.15, 0.22, 9.2, 119.6, 0.6, 0]]);
  step('cam', c.loopq - 0.4, [-0.15, 0.22, 9.2, 119.6, 0.6, 0], [0.3, 0.05, 11.6, -0.05, 0.6, 0]);
  add('cam', [c.end, HOOK, 'l']);
  add('hudOp', [0, 1], [c.why - 0.42, 1]); step('hudOp', c.why - 0.4, 1, 0); step('hudOp', c.loopq - 0.4, 0, 1);
  add('hour', [0, 24], [c.study - 0.42, 24]); step('hour', c.study - 0.4, 24, 17); add('hour', [c.seventeen, 17], [c.nineteen + 0.6, 19, 'l'], [c.more, 19], [c.sank, 24, 'o']);
  add('pres', [0, 0.85], [c.study - 0.42, 0.85]); step('pres', c.study - 0.4, 0.85, 0.66); add('pres', [c.sank, 0.85]); add('nightOn', [0, 0]);
  add('aden', [0, 0.9]); add('warp', [0, 0.35], [c.study - 0.42, 0.35]); step('warp', c.study - 0.4, 0.35, 0.15); add('warp', [c.sank, 0.3]); step('warp', c.loopq - 0.4, 0.3, 0.35);
  add('dim', [0, 0.3]); add('headOp', [0, 0.75]); add('eye', [0, 0.85]);
  add('blink', [0, 0], [c.drunk + 0.2, 0], [c.drunk + 0.3, 0.9], [c.drunk + 0.6, 0.9], [c.drunk + 0.75, 0]);
  add('synA', [0, 0], [c.molecule, 0], [c.adenosine + 0.3, 0.4], [c.neurons, 1]); add('dock', [0, 0], [c.stronger - 0.2, 0], [c.pressure + 0.4, 1, 'o']);
  step('dock', c.coffee - 0.6, 1, 0); add('dock', [c.blocks - 0.3, 0], [c.receptors + 0.3, 1, 's']); add('caff', [0, 0], [c.blocks - 0.3, 0], [c.receptors + 0.3, 1, 's']);
  add('headOp', [c.night - 0.42, 0.75]); step('headOp', c.night - 0.4, 0.75, 0.25); step('headOp', c.loopq - 0.4, 0.25, 0.75);
  add('brainOp', [0, 1], [c.night - 0.42, 1]); step('brainOp', c.night - 0.4, 1, 0.45); step('brainOp', c.loopq - 0.4, 0.45, 1);
  add('adenOp', [0, 1], [c.night - 0.42, 1]); step('adenOp', c.night - 0.4, 1, 0.25); step('adenOp', c.loopq - 0.4, 0.25, 1);
  add('amyg', [0, 0], [c.alarm - 0.1, 0], [c.alarm + 0.3, 0.7], [c.sixty - 0.2, 0.7], [c.sixty + 0.5, 1.6, 'o'], [c.coffee - 0.62, 1.6]); step('amyg', c.coffee - 0.6, 1.6, 0);
  add('glOp', [0, 1], [c.full - 0.1, 1], [c.full + 0.25, 0.15, 'i'], [c.loopq - 0.45, 0.15], [c.loopq + 0.1, 1, 'o']);''',
  tl='''
  chip('#c-drunk', c.drunk - 0.2, c.study - 0.45); qmark('#q1', c.actually - 0.2, c.study - 0.45); flash(c.study - 0.42, 0.7);
  tl.fromTo('#bac', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.badly - 0.3); count('bac-n', 0, 0.05, c.badly - 0.2, 1.2, v => v.toFixed(2));
  tl.fromTo('#bac-fill', { width: '0%' }, { width: '50%', duration: 1.2, ease: 'power2.out' }, c.badly - 0.2);
  count('bac-n', 0.05, 0.10, c.sank - 0.1, 1.2, v => v.toFixed(2)); tl.fromTo('#bac-fill', { width: '50%' }, { width: '100%', duration: 1.2, ease: 'power2.out' }, c.sank - 0.1); tl.to('#bac', { opacity: 0, duration: 0.3 }, c.why - 0.45);
  flash(c.why - 0.42, 0.7); lab('#l-ado', c.adenosine, c.stronger - 0.1); chip('#c-press', c.pressure - 0.2, c.night - 0.45);
  flash(c.night - 0.42, 0.7); lab('#l-amy', c.alarm, c.coffee - 0.65);
  tl.fromTo('#b60', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.sixty - 0.4); count('b60-n', 0, 60, c.sixty - 0.4, 0.9, v => Math.round(v)); tl.to('#b60', { opacity: 0, duration: 0.2 }, c.coffee - 0.65);
  qmark('#q2', c.coffee - 0.5, c.caffeine); flash(c.coffee - 0.62, 0.7); lab('#l-caf', c.blocks, c.still - 0.2); chip('#c-still', c.still - 0.1, c.full - 0.15);
  cta(c.full - 0.1, c.loopq - 0.45); flash(c.loopq - 0.42, 0.7);''')
