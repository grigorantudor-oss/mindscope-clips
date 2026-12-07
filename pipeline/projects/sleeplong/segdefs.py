# Per-segment definitions for "What Happens to Your Body When You Don't Sleep, Hour by Hour".
# cues: name -> (line k in segment, word, n-th occurrence). events: SFX. keys: 3D/HUD keys (JS). html/css/tl: overlays.
# HUD (engine-drawn, top-left): hour, clock time, sleep pressure (pres), body clock. Overlays live on the right/centre.
SEG = {}
Q = '<div class="ov" id="{id}"><div style="position:absolute;left:560px;right:0;top:330px;text-align:center;font-weight:900;font-size:200px;color:#ff8fc7;text-shadow:0 0 40px rgba(255,111,179,.8)">?!</div></div>'
CHIP = lambda i, txt, cls='', top=150, left=1080: f'<div class="ov" id="{i}"><div class="chip {cls}" style="left:{left}px;top:{top}px">{txt}</div></div>'
LAB = lambda i, a, txt, cls='', small='', side='r': f'<div class="lab {side} {cls}" id="{i}" data-anchor="{a}"><div class="dot"></div><div class="ln"></div><div class="bx">{txt}{"<small>" + small + "</small>" if small else ""}</div></div>'
CARD = lambda i, k, v, top=140: f'<div class="card2" id="{i}" style="left:50%;top:{top}px;transform:translateX(-50%)"><div class="k">{k}</div><div class="v">{v}</div></div>'
BIG = lambda i, n, pre, suf, unit, col, top=300: (f'<div id="{i}" class="big" style="top:{top}px"><div class="n" style="color:{col};text-shadow:0 0 40px {col}88">{pre}<span id="{n}">0</span>{suf}</div>'
                                                 f'<div class="u">{unit}</div></div>')
BASE_CSS = '''.big{position:absolute;left:1120px;width:720px;text-align:center;opacity:0}
.big .n{font-weight:900;font-size:130px;line-height:1}
.big .u{font-weight:800;font-size:28px;letter-spacing:5px;color:#e6efff;margin-top:8px}
.card2 .k{font-weight:800;font-size:24px;letter-spacing:6px;color:#ffd37a}
.card2 .v{font-weight:900;font-size:50px;color:#fff;margin-top:6px}
#bac{position:absolute;left:1130px;top:600px;width:660px;opacity:0}
#bac .k{font-weight:800;font-size:24px;letter-spacing:5px;color:#ffd9a0}
#bac .v{font-weight:900;font-size:84px;color:#ffb36b;text-shadow:0 0 30px rgba(255,140,60,.6)}
#bac .bar{position:relative;height:22px;margin-top:10px;border-radius:11px;background:rgba(255,255,255,.12);overflow:visible}
#bac .fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:11px;background:linear-gradient(90deg,#ffe08a,#ff5a3b)}
#bac .tick{position:absolute;top:-10px;width:3px;height:42px;background:#fff;opacity:.7}
#bac .tl{position:absolute;top:40px;font-weight:700;font-size:20px;letter-spacing:2px;color:#cfe0ff;white-space:nowrap;transform:translateX(-50%)}'''
BAC_HTML = '''<div id="bac"><div class="k">PERFORMANCE LIKE A BLOOD ALCOHOL OF</div><div class="v"><span id="bac-n">0.00</span>%</div>
  <div class="bar"><div class="fill" id="bac-fill"></div><div class="tick" style="left:50%"></div><div class="tick" style="left:80%"></div>
  <div class="tl" style="left:50%">0.05</div><div class="tl" style="left:80%">0.08</div><div class="tl" style="left:100%">0.10</div></div></div>'''
HELP_JS = '''
  function count(id, a, b, t0, d, fmt) { const o = { v: a }, el = document.getElementById(id);
    tl.fromTo(o, { v: a }, { v: b, duration: d, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v); } }, t0); }
  function big(id, n, a, b, t0, t1, fmt) { tl.fromTo(id, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, t0); count(n, a, b, t0, 0.9, fmt || (v => Math.round(v))); tl.to(id, { opacity: 0, duration: 0.25 }, t1); }
  function bac(t0, a, b, t1) { tl.fromTo('#bac', { opacity: 0 }, { opacity: 1, duration: 0.3 }, t0); count('bac-n', a, b, t0 + 0.1, 1.2, v => v.toFixed(2));
    tl.fromTo('#bac-fill', { width: (a / 0.1 * 100) + '%' }, { width: (b / 0.1 * 100) + '%', duration: 1.2, ease: 'power2.out' }, t0 + 0.1); tl.to('#bac', { opacity: 0, duration: 0.3 }, t1); }
  function blink(t, d) { tl.fromTo('#blink', { opacity: 0 }, { opacity: 1, duration: 0.12 }, t); tl.to('#blink', { opacity: 0, duration: 0.25 }, t + d); }'''

# camera presets (16:9; the HUD sits top-left, so subjects sit right of centre)
HEADV = '[0.35, 0.05, 10.5, -0.95, -0.1, 0]'
BRAIN = '[0.3, 0.08, 5.6, -0.3, 0.45, 0]'
DEEP = '[0.22, 0.04, 4.4, -0.2, 0.25, 0.2]'
SYN = '[0.0, 0.22, 8.6, 119.2, 0.75, 0]'
CELLS = '[0.12, 0.08, 8.4, 149.1, 0, 0]'
BODYF = '[0.0, 0.04, 15.0, 58.9, 0.4, 0]'
TORSO = '[0.08, 0.04, 8.2, 59.1, 2.0, 0]'
E = lambda kind, t, **k: dict(kind=kind, t=t, **k)
def sfx(c, whoosh=(), pops=(), dings=(), extra=()):
    ev = [E('whoosh', max(0.0, c[w] - 0.35), dur=0.6, gain=0.3) for w in whoosh] + [E('pop', c[p], gain=0.26) for p in pops] + [E('ding', c[d], gain=0.16) for d in dings]
    return ev + list(extra)

# ------------------------------------------------------------------ S0: cold open
SEG['S0'] = dict(
  cues=dict(now=(1, 'now'), awake=(1, 'awake'), chemical=(1, 'chemical'), building=(1, 'building'), hour=(2, 'hour'), more=(2, 'more'), sleep=(2, 'sleep'), clears=(2, 'clears'),
            one=(3, 'one'), drunk=(3, 'drunk'), two=(4, 'two'), strange=(4, 'strange'), how=(5, 'how'), third=(6, 'third'), see=(6, 'see'), there=(6, 'there'),
            happens=(7, 'happens'), body=(7, 'body'), hour7=(7, 'hour'), hour72=(7, 'hour', 2)),
  events=lambda c: sfx(c, whoosh=['one', 'two', 'third', 'happens'], pops=['chemical', 'how'], dings=['clears'],
      extra=[E('rise', c['building'] - 0.2, dur=1.4, gain=0.14), E('whoosh', c['clears'], dur=1.4, up=False, gain=0.2), E('snap', c['drunk'], gain=0.25),
             E('rise', c['strange'] - 0.3, dur=1.0, gain=0.15), E('whoosh', c['see'], dur=1.2, up=True, gain=0.18), E('ding', c['hour72'], gain=0.2), E('rise', c['happens'] - 0.2, dur=1.0, gain=0.14)]
      + [E('tick', c['hour'] + i * 0.12, gain=0.06, f=2400) for i in range(int((c['clears'] - c['hour']) / 0.12))]),
  css=BASE_CSS + '#ttl{position:absolute;left:0;right:0;top:200px;text-align:center;opacity:0}#ttl .a{font-weight:800;font-size:40px;letter-spacing:10px;color:#9fe9ff}#ttl .b{font-weight:900;font-size:120px;color:#fff;text-shadow:0 0 50px rgba(127,227,255,.6)}',
  html=Q.format(id='q1') + LAB('l-ad', 'aden', 'A CHEMICAL BUILDS UP', 'gold') + CHIP('c-1', '1 NIGHT · A LITTLE DRUNK', 'gold') + CHIP('c-2', '2 NIGHTS · THE WORLD LOOKS STRANGE', 'hot', 240) +
    CHIP('c-3', '3 NIGHTS · THINGS THAT AREN\'T THERE', 'hot', 330) + '<div id="ttl"><div class="a">WHAT HAPPENS WHEN YOU DON\'T SLEEP</div><div class="b">HOUR BY HOUR</div></div>',
  keys='''
  add('cam', [0, [0.15, 0.06, 4.6, -0.4, 0.45, 0]], [c.hour, ''' + BRAIN + ''', 's'], [c.one - 0.12, [0.4, 0.08, 6.4, -0.6, 0.4, 0]]);
  step('cam', c.one - 0.1, [0.4, 0.08, 6.4, -0.6, 0.4, 0], ''' + HEADV + ''');
  add('cam', [c.third, [0.6, 0.05, 11.5, -1.0, -0.1, 0]], [c.happens - 0.12, [0.75, 0.05, 12.0, -1.0, -0.1, 0]]);
  step('cam', c.happens - 0.1, [0.75, 0.05, 12.0, -1.0, -0.1, 0], [0.1, 0.05, 6.5, 0.0, 0.3, 0]);
  add('cam', [c.end, [-0.15, 0.05, 6.0, 0.0, 0.3, 0], 'l']);
  add('aden', [0, 0.04], [c.chemical, 0.06], [c.clears - 0.2, 0.75, 'l'], [c.clears + 0.9, 0.05, 'o'], [c.one, 0.08], [c.drunk + 0.3, 0.6], [c.two + 0.3, 0.85], [c.third + 0.3, 1], [c.happens - 0.12, 1]);
  step('aden', c.happens - 0.1, 1, 0.1);
  add('glym', [0, 0], [c.sleep - 0.1, 0], [c.clears, 1], [c.clears + 1.4, 1], [c.one, 0]);
  add('hudOp', [0, 0], [c.hour - 0.1, 0], [c.hour + 0.3, 1], [c.happens - 0.12, 1]); step('hudOp', c.happens - 0.1, 1, 0);
  add('hour', [0, 0], [c.hour, 0], [c.clears - 0.1, 16, 'l'], [c.one - 0.1, 16], [c.one + 0.5, 24, 'o'], [c.two, 24], [c.two + 0.5, 48, 'o'], [c.third, 48], [c.third + 0.5, 72, 'o']);
  add('pres', [0, 0], [c.hour, 0], [c.clears - 0.2, 0.55, 'l'], [c.clears + 0.9, 0.08, 'o'], [c.one, 0.1], [c.one + 0.5, 0.7], [c.two + 0.5, 0.9], [c.third + 0.5, 1]);
  add('warp', [0, 0], [c.drunk, 0], [c.drunk + 0.6, 0.35], [c.two + 0.5, 0.8], [c.happens - 0.12, 1]); step('warp', c.happens - 0.1, 1, 0);
  add('ghost', [0, 0], [c.third, 0], [c.see + 0.3, 1], [c.happens - 0.12, 1]); step('ghost', c.happens - 0.1, 1, 0);
  add('dim', [0, 0], [c.one, 0], [c.two + 0.5, 0.4]); step('dim', c.happens - 0.1, 0.4, 0);
  add('headOp', [0, 0.55]); add('nightOn', [0, 1]);
  add('glOp', [0, 1], [c.happens - 0.12, 1]); step('glOp', c.happens - 0.1, 1, 0.35);''',
  tl='''
  lab('#l-ad', c.chemical, c.clears - 0.2); flash(c.one - 0.12, 0.6); chip('#c-1', c.one, c.happens - 0.15); chip('#c-2', c.two, c.happens - 0.15); chip('#c-3', c.third, c.happens - 0.15);
  qmark('#q1', c.how - 0.1, c.third - 0.1); flash(c.happens - 0.12, 0.8);
  tl.fromTo('#ttl', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.happens);
  tl.fromTo('#ttl .b', { scale: 1.15, filter: 'blur(10px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, c.hour7 - 0.1);
  tl.to('#ttl', { opacity: 0, duration: 0.4 }, c.end - 0.4);''')

# ------------------------------------------------------------------ S1: hour 0 -> 16
SEG['S1'] = dict(chapter='1', title='HOUR 0–16',
  cues=dict(zero=(1, 'zero'), wake=(1, 'wake'), fresh=(1, 'fresh'), thought=(2, 'thought'), move=(2, 'move'), burns=(2, 'burns'), cells=(2, 'cells'),
            molecule=(3, 'molecule'), adenosine=(3, 'adenosine'), builds=(3, 'builds'), spaces=(3, 'spaces'), neurons=(3, 'neurons'), stronger=(4, 'stronger'), pressure=(4, 'pressure'),
            tired=(5, 'tired'), partly=(6, 'partly'), second=(6, 'second'), clock=(6, 'clock'), day=(6, 'day'), alerting=(6, 'alerting'), going=(6, 'going'),
            sixteen=(7, 'sixteen'), evening=(7, 'evening'), fades=(7, 'fades'), wins=(7, 'wins'), normally=(7, 'normally'), asleep=(7, 'asleep'),
            coffee=(8, 'coffee'), remove=(8, 'remove'), blocks=(8, 'blocks'), receptors=(8, 'receptors'), feel=(8, 'feel'), still=(8, 'still'), waiting=(8, 'waiting'),
            lingers=(9, 'lingers'), half=(9, 'half'), four=(9, 'four'), later=(9, 'later')),
  events=lambda c: sfx(c, whoosh=['molecule', 'tired', 'coffee'], pops=['adenosine', 'tired', 'clock', 'blocks', 'still'], dings=['wake', 'pressure', 'wins', 'half'],
      extra=[E('rise', c['thought'] - 0.1, dur=0.8, gain=0.12), E('rise', c['builds'], dur=1.4, gain=0.12), E('whoosh', c['fades'], dur=1.4, up=False, gain=0.2)]
      + [E('tick', c['day'] + i * 0.16, gain=0.05, f=2200) for i in range(int((c['sixteen'] - c['day']) / 0.16))]),
  css=BASE_CSS,
  html=Q.format(id='q1') + LAB('l-fresh', 'brain', 'FRESH BRAIN', 'green') + LAB('l-ado', 'adeno', 'ADENOSINE', 'gold', 'BUILDS UP WHILE YOU\'RE AWAKE') +
    LAB('l-rec', 'receptor', 'RECEPTOR', '', 'ADENOSINE DOCKS HERE') + CHIP('c-press', 'MORE ADENOSINE = MORE SLEEP PRESSURE', 'gold', 150) +
    CHIP('c-clock', 'SYSTEM 2: YOUR BODY CLOCK', '', 150) + CHIP('c-alert', 'DAYTIME: AN ALERTING SIGNAL', '', 240) + CHIP('c-wins', 'CLOCK SIGNAL FADES · PRESSURE WINS', 'gold', 150) +
    LAB('l-caf', 'caffeine', 'CAFFEINE', 'hot', 'BLOCKS THE RECEPTOR') + CHIP('c-still', 'THE ADENOSINE IS STILL THERE', 'gold', 150) + CARD('k-half', 'FOR MOST PEOPLE', 'HALF THE CAFFEINE: STILL THERE 4–6 HOURS LATER'),
  keys='''
  add('cam', [0, [0.25, 0.06, 7.4, -0.7, 0.2, 0]], [c.burns, ''' + BRAIN + ''', 's'], [c.molecule - 0.12, [0.35, 0.1, 5.2, -0.5, 0.45, 0]]);
  step('cam', c.molecule - 0.1, [0.35, 0.1, 5.2, -0.5, 0.45, 0], [0.25, 0.3, 9.5, 119.2, 0.9, 0]);
  add('cam', [c.spaces, ''' + SYN + ''', 's'], [c.pressure + 0.5, [-0.15, 0.2, 7.8, 119.3, 0.6, 0]], [c.tired - 0.42, [-0.2, 0.2, 7.6, 119.3, 0.6, 0]]);
  step('cam', c.tired - 0.4, [-0.2, 0.2, 7.6, 119.3, 0.6, 0], ''' + HEADV + ''');
  add('cam', [c.sixteen, [0.5, 0.05, 9.6, -0.9, 0.0, 0]], [c.coffee - 0.42, [0.55, 0.05, 9.4, -0.9, 0.0, 0]]);
  step('cam', c.coffee - 0.4, [0.55, 0.05, 9.4, -0.9, 0.0, 0], ''' + SYN + ''');
  add('cam', [c.blocks, [0.15, 0.25, 7.0, 119.0, 0.6, 0]], [c.lingers, [-0.1, 0.22, 7.8, 119.2, 0.7, 0]], [c.end, [-0.3, 0.2, 8.6, 119.2, 0.75, 0], 'l']);
  add('eye', [0, 0], [c.wake - 0.1, 0], [c.wake + 0.4, 1, 'o'], [c.normally, 1], [c.asleep, 0.35], [c.coffee - 0.4, 0.35], [c.coffee, 1]);
  add('hudOp', [0, 0], [c.zero - 0.2, 0], [c.zero + 0.2, 1]);
  add('hour', [0, 0], [c.day, 0], [c.sixteen - 0.1, 16, 'l']);
  add('pres', [0, 0.02], [c.day, 0.12], [c.sixteen - 0.1, 0.6, 'l']);
  add('aden', [0, 0.02], [c.thought, 0.04], [c.neurons, 0.18], [c.day, 0.22], [c.sixteen, 0.65], [c.end, 0.66]);
  add('pfc', [0, 0], [c.thought - 0.1, 0], [c.thought + 0.2, 0.7], [c.move + 0.4, 0.2], [c.cells, 0]);
  add('brainOp', [0, 1], [c.thought, 1.25], [c.cells, 1]);
  add('synA', [0, 0], [c.molecule, 0], [c.adenosine + 0.3, 0.35], [c.builds + 0.6, 0.8], [c.neurons, 1]);
  add('dock', [0, 0], [c.stronger - 0.2, 0], [c.pressure + 0.4, 1, 'o']);
  add('caff', [0, 0], [c.blocks - 0.3, 0], [c.receptors + 0.3, 1, 's']);
  step('dock', c.coffee - 0.4, 1, 0); add('dock', [c.blocks - 0.3, 0], [c.receptors + 0.3, 1, 's']);
  add('headOp', [0, 0.7]); add('nightOn', [0, 1]);''',
  tl='''
  lab('#l-fresh', c.fresh - 0.3, c.molecule - 0.15); flash(c.molecule - 0.12, 0.6); lab('#l-ado', c.adenosine, c.stronger - 0.1); lab('#l-rec', c.stronger, c.tired - 0.45); chip('#c-press', c.pressure, c.tired - 0.45);
  qmark('#q1', c.tired - 0.3, c.partly + 0.2); flash(c.tired - 0.42, 0.6); chip('#c-clock', c.clock - 0.2, c.sixteen - 0.2); chip('#c-alert', c.alerting - 0.2, c.sixteen - 0.2);
  chip('#c-wins', c.fades, c.coffee - 0.45); flash(c.coffee - 0.42, 0.6); lab('#l-caf', c.blocks, c.still - 0.2); chip('#c-still', c.still, c.lingers - 0.2); card('#k-half', c.half - 0.2, c.end - 0.5);''')

# ------------------------------------------------------------------ S2: hour 17
SEG['S2'] = dict(chapter='2', title='HOUR 17',
  cues=dict(seventeen=(1, 'seventeen'), stay=(1, 'stay'), study=(2, 'study'), seventeen2=(2, 'seventeen'), nineteen=(2, 'nineteen'), badly=(2, 'badly'), alcohol=(2, 'alcohol'), five=(2, 'five'),
            ten=(3, 'ten'), morning=(3, 'morning'), reaction=(4, 'reaction'), slows=(4, 'slows'), attention=(4, 'attention'), drifts=(4, 'drifts'), fine=(5, 'fine'),
            problem=(6, 'problem'), crashes=(6, 'crashes'), half=(6, 'half'), warning=(6, 'warning'), asleep=(6, 'asleep')),
  events=lambda c: sfx(c, whoosh=['reaction', 'crashes'], pops=['alcohol', 'fine', 'warning'], dings=['five', 'half'],
      extra=[E('rise', c['badly'], dur=1.2, gain=0.12), E('whoosh', c['drifts'], dur=1.4, up=False, gain=0.18), E('snap', c['crashes'] + 0.2, gain=0.3)]
      + [E('tick', c['seventeen2'] + i * 0.2, gain=0.05, f=2200) for i in range(int((c['nineteen'] + 0.6 - c['seventeen2']) / 0.2))]),
  css=BASE_CSS + '#rt{position:absolute;left:1180px;top:300px;width:560px;opacity:0}#rt .k{font-weight:800;font-size:26px;letter-spacing:5px;color:#9fe9ff}#rt .row{position:relative;height:30px;margin-top:22px;border-radius:15px;background:rgba(255,255,255,.1)}#rt .dot{position:absolute;top:-6px;width:42px;height:42px;margin-left:-21px;border-radius:50%;background:#7fe3ff;box-shadow:0 0 20px #7fe3ff}',
  html=Q.format(id='q1') + BAC_HTML + CARD('k-study', 'ONE STUDY · 17–19 HOURS AWAKE', 'ABOUT 10:30 PM – 1 AM') +
    '<div id="rt"><div class="k">REACTION TIME</div><div class="row"><div class="dot" id="rt-dot" style="left:20%"></div></div></div>' +
    CHIP('c-drift', 'ATTENTION DRIFTS', '', 520) + BIG('b-half', 'b-half-n', '>', '%', 'OF DRIVERS IN FATIGUE CRASHES: NO WARNING SIGNS', '#ff8f6b'),
  keys='''
  add('cam', [0, [0.35, 0.05, 10.5, 0.15, -0.1, 0.0]], [c.stay, [0.45, 0.05, 9.8, 0.2, 0.0, 0.0]], [c.reaction - 0.42, [0.5, 0.06, 9.0, 0.3, 0.1, 0.0]]);
  step('cam', c.reaction - 0.4, [0.5, 0.06, 9.0, 0.3, 0.1, 0.0], [0.3, 0.08, 5.8, 0.45, 0.45, 0.0]);
  add('cam', [c.drifts, [0.15, 0.1, 6.0, 0.5, 0.5, 0.0]], [c.crashes - 0.42, [0.0, 0.12, 6.4, 0.5, 0.5, 0.0]]);
  step('cam', c.crashes - 0.4, [0.0, 0.12, 6.4, 0.5, 0.5, 0.0], [0.4, 0.04, 11.0, 0.1, -0.2, 0.0]);
  add('cam', [c.end, [0.6, 0.04, 11.5, 0.1, -0.2, 0.0], 'l']);
  add('hudOp', [0, 1]); add('hour', [0, 16], [c.seventeen - 0.3, 16], [c.seventeen + 0.4, 17, 'o'], [c.seventeen2, 17], [c.nineteen + 0.6, 19, 'l']);
  add('pres', [0, 0.6], [c.seventeen + 0.4, 0.62], [c.nineteen + 0.6, 0.68]);
  add('aden', [0, 0.66], [c.nineteen + 0.6, 0.72]); add('eye', [0, 1], [c.drifts, 0.75], [c.fine, 1]);
  add('dim', [0, 0], [c.slows, 0], [c.slows + 0.5, 0.25]); add('warp', [0, 0], [c.drifts - 0.2, 0], [c.drifts + 0.5, 0.25], [c.problem, 0.15]);
  add('headOp', [0, 0.7]); add('nightOn', [0, 1]);''',
  tl='''
  card('#k-study', c.study - 0.1, c.reaction - 0.45); bac(c.alcohol - 0.3, 0, 0.05, c.reaction - 0.45);
  flash(c.reaction - 0.42, 0.6); tl.fromTo('#rt', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.reaction); tl.fromTo('#rt-dot', { left: '20%' }, { left: '78%', duration: 1.4, ease: 'power2.inOut' }, c.slows - 0.2);
  tl.to('#rt', { opacity: 0, duration: 0.3 }, c.fine - 0.3); chip('#c-drift', c.attention, c.fine - 0.3); qmark('#q1', c.fine - 0.2, c.problem);
  flash(c.crashes - 0.42, 0.6); big('#b-half', 'b-half-n', 0, 50, c.half - 0.4, c.end - 0.4);''')

# ------------------------------------------------------------------ S3: hour 24
SEG['S3'] = dict(chapter='3', title='HOUR 24',
  cues=dict(twenty=(1, 'twenty'), full=(1, 'full'), middle=(2, 'middle'), lowest=(2, 'lowest'), piling=(2, 'piling'), switching=(3, 'switching'), seconds=(3, 'seconds'),
            microsleeps=(3, 'microsleeps'), eyes=(3, 'eyes'), open=(3, 'open'), four=(4, 'four'), eleven=(4, 'eleven'), crash=(4, 'crash'), seven=(4, 'seven'),
            performance=(5, 'performance'), sank=(5, 'sank'), one=(5, 'one'), legal=(5, 'legal'), everywhere=(5, 'everywhere'), brain6=(6, 'brain'),
            scanner=(7, 'scanner'), amygdala=(7, 'amygdala'), alarm=(7, 'alarm'), sixty=(7, 'sixty'), upsetting=(7, 'upsetting'),
            prefrontal=(8, 'prefrontal'), calms=(8, 'calms'), less=(8, 'less'), connected=(8, 'connected'), small=(9, 'small'), huge=(9, 'huge'),
            memory=(10, 'memory'), forty=(10, 'forty'), forming=(10, 'forming'), hippocampus=(10, 'hippocampus'), inbox=(10, 'inbox'), active=(10, 'active')),
  events=lambda c: sfx(c, whoosh=['four', 'brain6', 'memory'], pops=['lowest', 'brain6', 'amygdala', 'prefrontal', 'hippocampus'], dings=['eleven', 'one', 'sixty', 'forty'],
      extra=[E('whoosh', c['switching'] + 0.2, dur=0.5, up=False, gain=0.25), E('whoosh', c['microsleeps'] - 0.05, dur=0.5, up=False, gain=0.3), E('heartbeat', c['alarm'], gain=0.35),
             E('heartbeat', c['sixty'] + 0.3, gain=0.45), E('snap', c['less'] + 0.2, gain=0.25), E('rise', c['huge'] - 0.3, dur=0.8, gain=0.15)]
      + [E('tick', c['twenty'] + i * 0.15, gain=0.05, f=2200) for i in range(10)]),
  css=BASE_CSS + '''#crash{position:absolute;left:1120px;top:300px;width:700px;opacity:0}
#crash .k{font-weight:800;font-size:24px;letter-spacing:5px;color:#ffd9a0;margin-bottom:16px}
#crash .r{position:relative;height:64px;margin-top:16px}
#crash .lbl{position:absolute;left:0;top:0;width:230px;font-weight:700;font-size:24px;line-height:28px;color:#e6efff}
#crash .b{position:absolute;left:240px;top:8px;height:44px;width:0;border-radius:10px}
#crash .x{position:absolute;top:6px;font-weight:900;font-size:40px;color:#fff}''',
  html=Q.format(id='q1') + BAC_HTML + CHIP('c-low', 'BODY CLOCK: LOWEST POINT', '', 150) + CHIP('c-micro', 'MICROSLEEP · A FEW SECONDS OFF', 'hot', 150) + CHIP('c-eyes', 'EYES CAN STAY OPEN', 'hot', 240) +
    '''<div id="crash"><div class="k">CRASH RATE · BY SLEEP IN THE PAST 24 H</div>
      <div class="r"><div class="lbl">7+ HOURS</div><div class="b" id="cb1" style="background:#7fe3ff"></div><div class="x" id="cx1" style="left:300px">1×</div></div>
      <div class="r"><div class="lbl">UNDER 4 HOURS</div><div class="b" id="cb2" style="background:linear-gradient(90deg,#ff8f6b,#ff3b5a)"></div><div class="x" id="cx2" style="left:600px">≈11.5×</div></div></div>''' +
    LAB('l-amy', 'amyg', 'AMYGDALA', 'hot', 'YOUR EMOTIONAL ALARM') + BIG('b60', 'b60-n', '+', '%', 'AMYGDALA REACTION · AFTER ONE NIGHT', '#ff6b7d', 740) +
    LAB('l-pfc', 'pfc', 'PREFRONTAL CORTEX', '', 'CALMS THE ALARM', 'l') + CHIP('c-link', 'LESS CONNECTED', 'hot', 150) + CHIP('c-huge', 'SMALL THINGS FEEL HUGE', 'hot', 150) +
    LAB('l-hip', 'hippo', 'HIPPOCAMPUS', 'green', 'MEMORY INBOX') + BIG('b40', 'b40-n', '−', '%', 'NEW MEMORIES · AFTER ONE NIGHT', '#7dffb8', 610),
  keys='''
  add('cam', [0, [0.4, 0.05, 10.2, -0.95, -0.1, 0]], [c.piling, [0.25, 0.06, 7.0, -0.7, 0.3, 0]], [c.switching, [0.2, 0.06, 6.4, -0.7, 0.35, 0]], [c.four - 0.42, [0.15, 0.06, 6.0, -0.7, 0.35, 0]]);
  step('cam', c.four - 0.4, [0.15, 0.06, 6.0, -0.7, 0.35, 0], [0.55, 0.04, 13.0, 0.3, -0.3, 0]);
  add('cam', [c.brain6 - 0.42, [0.7, 0.04, 13.5, 0.3, -0.3, 0]]);
  step('cam', c.brain6 - 0.4, [0.7, 0.04, 13.5, 0.3, -0.3, 0], [0.3, 0.06, 5.8, -0.25, 0.35, 0.1]);
  add('cam', [c.amygdala, ''' + DEEP + ''', 's'], [c.prefrontal, [0.05, 0.06, 4.8, -0.25, 0.35, 0.2], 's'], [c.small, [0.15, 0.05, 4.6, -0.2, 0.3, 0.2]], [c.memory - 0.42, [0.2, 0.05, 4.6, -0.2, 0.3, 0.2]]);
  step('cam', c.memory - 0.4, [0.2, 0.05, 4.6, -0.2, 0.3, 0.2], [0.45, 0.0, 4.8, -0.1, 0.15, 0.2]);
  add('cam', [c.hippocampus, [0.3, -0.02, 4.1, -0.1, 0.15, 0.2], 's'], [c.end, [0.15, 0.0, 4.6, -0.15, 0.2, 0.2], 'l']);
  add('hudOp', [0, 1]); add('hour', [0, 19], [c.twenty - 0.2, 19], [c.twenty + 1.0, 24, 'o']); add('pres', [0, 0.68], [c.twenty + 1.0, 0.8], [c.piling + 0.5, 0.85]);
  add('aden', [0, 0.72], [c.piling + 0.5, 0.9]);
  add('blink', [0, 0], [c.switching + 0.2, 0], [c.switching + 0.3, 1], [c.switching + 0.9, 1], [c.switching + 1.1, 0], [c.microsleeps - 0.05, 0], [c.microsleeps + 0.05, 1], [c.microsleeps + 0.7, 1], [c.microsleeps + 0.9, 0],
      [c.open - 0.1, 0], [c.open, 0.85], [c.open + 0.5, 0.85], [c.open + 0.7, 0]);
  add('eye', [0, 1]); add('dim', [0, 0.3], [c.switching, 0.3], [c.switching + 0.3, 0.9], [c.switching + 1.1, 0.3], [c.four, 0.3]);
  add('warp', [0, 0.15], [c.four, 0.15], [c.brain6, 0]);
  add('headOp', [0, 0.7], [c.brain6 - 0.42, 0.7]); step('headOp', c.brain6 - 0.4, 0.7, 0.25);
  add('brainOp', [0, 1], [c.brain6 - 0.42, 1]); step('brainOp', c.brain6 - 0.4, 1, 0.45);
  add('adenOp', [0, 1], [c.brain6 - 0.42, 1]); step('adenOp', c.brain6 - 0.4, 1, 0.25);
  add('amyg', [0, 0], [c.amygdala - 0.1, 0], [c.amygdala + 0.3, 0.7], [c.sixty - 0.2, 0.7], [c.sixty + 0.5, 1.6, 'o'], [c.huge + 0.5, 1.6], [c.memory - 0.42, 1.6]); step('amyg', c.memory - 0.4, 1.6, 0.3);
  add('pfc', [0, 0], [c.prefrontal - 0.1, 0], [c.prefrontal + 0.3, 0.8], [c.memory - 0.42, 0.6]); step('pfc', c.memory - 0.4, 0.6, 0);
  add('link', [0, 0], [c.prefrontal + 0.2, 0], [c.calms, 1], [c.memory - 0.42, 1]); step('link', c.memory - 0.4, 1, 0); add('linkWeak', [0, 0], [c.less - 0.1, 0], [c.connected + 0.3, 1]);
  add('hippo', [0, 0], [c.memory - 0.42, 0]); step('hippo', c.memory - 0.4, 0, 0.9); add('hipWeak', [0, 0], [c.forty, 0], [c.forming + 0.4, 1]);
  add('mem', [0, 0], [c.memory - 0.42, 0]); step('mem', c.memory - 0.4, 0, 1); add('memFail', [0, 0], [c.forty - 0.1, 0], [c.forming + 0.3, 1]);
  add('nightOn', [0, 1]);''',
  tl='''
  chip('#c-low', c.lowest - 0.2, c.switching - 0.1); chip('#c-micro', c.microsleeps, c.four - 0.45); chip('#c-eyes', c.eyes, c.four - 0.45);
  flash(c.four - 0.42, 0.6); tl.fromTo('#crash', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.four);
  tl.fromTo('#cb1', { width: 0 }, { width: 40, duration: 0.6, ease: 'power2.out' }, c.four + 0.4); tl.fromTo('#cx1', { opacity: 0 }, { opacity: 1, duration: 0.2 }, c.four + 0.8);
  tl.fromTo('#cb2', { width: 0 }, { width: 340, duration: 1.0, ease: 'power2.out' }, c.eleven - 0.3); tl.fromTo('#cx2', { opacity: 0 }, { opacity: 1, duration: 0.2 }, c.eleven + 0.5);
  tl.to('#crash', { opacity: 0, duration: 0.3 }, c.performance - 0.2); bac(c.performance, 0.05, 0.10, c.brain6 - 0.45);
  qmark('#q1', c.brain6 - 0.3, c.scanner); flash(c.brain6 - 0.42, 0.6); lab('#l-amy', c.amygdala, c.prefrontal - 0.15); big('#b60', 'b60-n', 0, 60, c.sixty - 0.4, c.prefrontal - 0.2);
  lab('#l-pfc', c.prefrontal, c.memory - 0.45); chip('#c-link', c.less, c.small - 0.15); chip('#c-huge', c.small, c.memory - 0.45);
  flash(c.memory - 0.42, 0.6); big('#b40', 'b40-n', 0, 40, c.forty - 0.4, c.hippocampus - 0.2); lab('#l-hip', c.hippocampus, c.end - 0.3);''')

# ------------------------------------------------------------------ S4: the cleaning crew
SEG['S4'] = dict(chapter='4', title='THE NIGHT SHIFT',
  cues=dict(feel=(1, 'feel'), wash=(2, 'wash'), mice=(2, 'mice'), space=(2, 'space'), sixty=(2, 'sixty'), fluid=(2, 'fluid'), flushed=(2, 'flushed'), protein=(2, 'protein'), amyloid=(2, 'amyloid'),
            clumps=(3, 'clumps'), alz=(3, "alzheimer's"), small=(4, 'small'), human=(4, 'human'), raised=(4, 'raised'), two=(4, 'two'), five=(4, 'five'),
            alz2=(5, "alzheimer's"), no=(6, 'no'), show=(6, 'show'), suggest=(6, 'suggest'), trash=(6, 'trash')),
  events=lambda c: sfx(c, whoosh=['mice', 'clumps', 'no'], pops=['mice', 'amyloid', 'two', 'alz2'], dings=['sixty', 'five', 'trash'],
      extra=[E('whoosh', c['wash'], dur=1.6, up=False, gain=0.18), E('whoosh', c['flushed'], dur=1.6, up=True, gain=0.2), E('rise', c['raised'], dur=1.0, gain=0.12), E('whoosh', c['trash'] - 0.2, dur=1.4, up=False, gain=0.2)]),
  css=BASE_CSS,
  html=Q.format(id='q1') + CHIP('c-wash', 'DURING SLEEP: THE BRAIN WASHES ITSELF', '', 150) + CHIP('c-mice', 'IN MICE', 'gold', 150) + BIG('b60s', 'b60s-n', '+', '%', 'SPACE BETWEEN BRAIN CELLS · DURING SLEEP', '#6fd6ff', 260) +
    LAB('l-flu', 'fluid', 'FLUID', '', 'FLUSHES WASTE OUT') + LAB('l-ab', 'amyloid', 'BETA-AMYLOID', 'hot', 'WASTE PROTEIN', 'l') + CARD('k-alz', 'BETA-AMYLOID', 'CLUMPS TOGETHER IN ALZHEIMER\'S') +
    LAB('l-hip', 'hippo', 'HIPPOCAMPUS', 'hot') + LAB('l-thal', 'thal', 'THALAMUS', 'hot', '', 'l') + BIG('b5', 'b5-n', '+', '%', 'BETA-AMYLOID · AFTER ONE NIGHT · SMALL STUDY', '#ff6b7d', 610) +
    CHIP('c-no', 'NOT SHOWN: ONE NIGHT ≠ ALZHEIMER\'S', 'green', 150) + CHIP('c-trash', 'SLEEP HELPS TAKE OUT THE TRASH', 'green', 240),
  keys='''
  add('cam', [0, ''' + BRAIN + '''], [c.wash, [0.5, 0.15, 5.4, -0.5, 0.5, 0]], [c.mice - 0.42, [0.6, 0.15, 5.3, -0.5, 0.5, 0]]);
  step('cam', c.mice - 0.4, [0.6, 0.15, 5.3, -0.5, 0.5, 0], [0.2, 0.1, 9.6, 149.1, 0, 0]);
  add('cam', [c.sixty, ''' + CELLS + ''', 's'], [c.flushed, [-0.1, 0.06, 7.6, 149.2, 0, 0]], [c.clumps - 0.42, [-0.15, 0.06, 7.4, 149.2, 0, 0]]);
  step('cam', c.clumps - 0.4, [-0.15, 0.06, 7.4, 149.2, 0, 0], ''' + DEEP + ''');
  add('cam', [c.raised, [0.35, 0.04, 4.2, -0.15, 0.25, 0.2]], [c.no - 0.42, [0.4, 0.04, 4.2, -0.15, 0.25, 0.2]]);
  step('cam', c.no - 0.4, [0.4, 0.04, 4.2, -0.15, 0.25, 0.2], ''' + BRAIN + ''');
  add('cam', [c.end, [0.55, 0.12, 6.2, -0.5, 0.45, 0], 'l']);
  add('hudOp', [0, 1], [c.mice - 0.42, 1]); step('hudOp', c.mice - 0.4, 1, 0); step('hudOp', c.no - 0.4, 0, 1); add('hour', [0, 24]); add('pres', [0, 0.85]);
  add('aden', [0, 0.9]); add('adenOp', [0, 0.5]);
  add('glym', [0, 0], [c.wash - 0.2, 0], [c.wash + 0.4, 1], [c.mice - 0.42, 1]); step('glym', c.mice - 0.4, 1, 0); add('glym', [c.trash - 0.3, 0], [c.trash + 0.3, 1]);
  add('gap', [0, 0], [c.space, 0], [c.sixty + 0.6, 1, 'o']); add('flow', [0, 0], [c.fluid - 0.2, 0], [c.fluid + 0.4, 1]);
  add('camy', [0, 1]); add('cwash', [0, 0], [c.flushed - 0.1, 0], [c.amyloid + 1.5, 1, 'i']); step('cwash', c.amyloid + 2.2, 1, 0); add('cwash', [c.amyloid + 2.4, 0], [c.clumps - 0.4, 0.6]);
  add('headOp', [0, 0.6], [c.clumps - 0.42, 0.6]); step('headOp', c.clumps - 0.4, 0.6, 0.25); step('headOp', c.no - 0.4, 0.25, 0.6);
  add('brainOp', [0, 1], [c.clumps - 0.42, 1]); step('brainOp', c.clumps - 0.4, 1, 0.45); step('brainOp', c.no - 0.4, 0.45, 1);
  add('amy', [0, 0], [c.clumps - 0.42, 0]); step('amy', c.clumps - 0.4, 0, 0.5); add('amy', [c.raised, 0.5], [c.five + 0.5, 1]); add('amyOut', [0, 0], [c.trash - 0.3, 0], [c.trash + 1.5, 1]);
  add('hippo', [0, 0], [c.two - 0.2, 0], [c.two + 0.3, 0.6], [c.no - 0.42, 0.6]); step('hippo', c.no - 0.4, 0.6, 0);
  add('thal', [0, 0], [c.two - 0.2, 0], [c.two + 0.3, 0.8], [c.no - 0.42, 0.8]); step('thal', c.no - 0.4, 0.8, 0);
  add('nightOn', [0, 1]);''',
  tl='''
  chip('#c-wash', c.wash - 0.1, c.mice - 0.45); flash(c.mice - 0.42, 0.6); chip('#c-mice', c.mice, c.clumps - 0.45); big('#b60s', 'b60s-n', 0, 60, c.sixty - 0.4, c.fluid - 0.1);
  lab('#l-flu', c.fluid, c.clumps - 0.45); lab('#l-ab', c.amyloid, c.clumps - 0.45); flash(c.clumps - 0.42, 0.6); card('#k-alz', c.clumps - 0.2, c.small - 0.2);
  lab('#l-hip', c.two, c.alz2 - 0.3); lab('#l-thal', c.two + 0.2, c.alz2 - 0.3); big('#b5', 'b5-n', 0, 5, c.five - 0.4, c.alz2 - 0.3);
  qmark('#q1', c.alz2 - 0.6, c.no - 0.1); flash(c.no - 0.42, 0.6); chip('#c-no', c.no, c.end - 0.4); chip('#c-trash', c.suggest, c.end - 0.4);''')

# ------------------------------------------------------------------ S5: hour 26 -> 36
SEG['S5'] = dict(chapter='5', title='HOUR 26–36',
  cues=dict(twenty=(1, 'twenty'), morning=(1, 'morning'), weird=(1, 'weird'), better=(1, 'better'), second=(2, 'second'), clock=(2, 'clock'), alerting=(2, 'alerting'), schedule=(2, 'schedule'), never=(2, 'never'),
            loan=(3, 'loan'), refund=(3, 'refund'), still=(3, 'still'), appetite=(4, 'appetite'), young=(4, 'young'), ten=(4, 'ten'), ghrelin=(4, 'ghrelin'), rose=(4, 'rose'), leptin=(4, 'leptin'),
            fullness=(4, 'fullness'), fell=(4, 'fell'), eighteen=(4, 'eighteen'), quarter=(5, 'quarter'), sweets=(5, 'sweets'), salty=(5, 'salty'), starchy=(5, 'starchy'),
            immune=(6, 'immune'), study=(6, 'study'), six=(6, 'six'), less=(6, 'less'), antibodies=(6, 'antibodies'), vaccine=(6, 'vaccine'), thirty=(7, 'thirty'), fades=(7, 'fades')),
  events=lambda c: sfx(c, whoosh=['appetite', 'immune', 'thirty'], pops=['loan', 'ghrelin', 'leptin', 'sweets', 'salty', 'starchy'], dings=['better', 'rose', 'quarter', 'less'],
      extra=[E('rise', c['second'] - 0.2, dur=1.2, gain=0.14), E('whoosh', c['fell'], dur=1.0, up=False, gain=0.2), E('whoosh', c['fades'], dur=1.4, up=False, gain=0.2)]
      + [E('tick', c['twenty'] + i * 0.2, gain=0.05, f=2200) for i in range(6)] + [E('tick', c['thirty'] + i * 0.12, gain=0.05, f=2200) for i in range(9)]),
  css=BASE_CSS,
  html=CHIP('c-wind', 'A "SECOND WIND"', 'gold', 150) + CHIP('c-alert', 'MORNING ALERT SIGNAL · ON SCHEDULE', '', 240) + CARD('k-loan', 'BUT IT\'S', 'A LOAN, NOT A REFUND') +
    CHIP('k-men', '2 NIGHTS · 4 HOURS (INSTEAD OF 10)', 'gold', 150, 1040) + LAB('l-gh', 'stomach', 'GHRELIN · HUNGER', 'gold', '↑ ABOUT 28%') + LAB('l-lp', 'fat', 'LEPTIN · FULLNESS', 'gold', '↓ ABOUT 18%', 'l') +
    BIG('b25', 'b25-n', '+', '%', 'HUNGRIER', '#ffb36b') + CHIP('c-s1', 'SWEETS', 'gold', 300, 160) + CHIP('c-s2', 'SALTY SNACKS', 'gold', 390, 160) + CHIP('c-s3', 'STARCHY FOOD', 'gold', 480, 160) +
    CHIP('k-flu', 'FLU VACCINE ANTIBODIES: LESS THAN HALF', 'hot', 240, 1080) + CHIP('k-flu0', 'ONE STUDY · 4 HOURS A NIGHT · 6 DAYS', 'gold', 150, 1080),
  keys='''
  add('cam', [0, ''' + HEADV + '''], [c.better, [0.25, 0.06, 9.0, -0.8, 0.1, 0]], [c.loan, [0.2, 0.06, 7.6, -0.7, 0.3, 0]], [c.appetite - 0.42, [0.15, 0.06, 7.2, -0.7, 0.35, 0]]);
  step('cam', c.appetite - 0.4, [0.15, 0.06, 7.2, -0.7, 0.35, 0], ''' + BODYF + ''');
  add('cam', [c.ghrelin, ''' + TORSO + ''', 's'], [c.quarter, [0.15, 0.05, 8.6, 59.1, 2.0, 0]], [c.immune - 0.42, [0.2, 0.05, 8.8, 59.1, 2.0, 0]]);
  step('cam', c.immune - 0.4, [0.2, 0.05, 8.8, 59.1, 2.0, 0], [0.0, 0.04, 11.5, 58.9, 1.5, 0]);
  add('cam', [c.thirty - 0.42, [-0.2, 0.04, 11.0, 58.9, 1.5, 0]]);
  step('cam', c.thirty - 0.4, [-0.2, 0.04, 11.0, 58.9, 1.5, 0], [0.45, 0.05, 9.6, -0.9, 0.0, 0]);
  add('cam', [c.end, ''' + HEADV + ''', 'l']);
  add('hudOp', [0, 1], [c.appetite - 0.42, 1]); step('hudOp', c.appetite - 0.4, 1, 0.0); step('hudOp', c.thirty - 0.4, 0, 1);
  add('hour', [0, 24], [c.twenty - 0.2, 24], [c.twenty + 0.9, 26, 'o'], [c.thirty, 26], [c.thirty + 1.1, 36, 'o']);
  add('pres', [0, 0.85], [c.twenty + 0.9, 0.86], [c.thirty + 1.1, 0.92]); add('aden', [0, 0.9]);
  add('eye', [0, 0.7], [c.better, 1]); add('dim', [0, 0.35], [c.better, 0.05], [c.thirty + 0.5, 0.05], [c.fades + 0.6, 0.45]);
  add('brainOp', [0, 0.9], [c.better, 1.2], [c.loan, 1]);
  add('ghrelin', [0, 0], [c.ghrelin - 0.2, 0], [c.rose + 0.5, 1.3]); add('stomach', [0, 0], [c.appetite, 0], [c.ghrelin, 1]);
  add('leptin', [0, 0], [c.leptin - 0.3, 0], [c.leptin + 0.3, 1], [c.fell, 1], [c.eighteen + 0.4, 0.45]); add('fat', [0, 0], [c.leptin - 0.3, 0], [c.leptin + 0.2, 1]);
  add('bbrain', [0, 0], [c.ghrelin, 0], [c.rose, 1], [c.immune - 0.42, 1]); step('bbrain', c.immune - 0.4, 1, 0);
  add('hormOp', [0, 1], [c.immune - 0.42, 1]); step('hormOp', c.immune - 0.4, 1, 0); step('stomach', c.immune - 0.4, 1, 0); step('fat', c.immune - 0.4, 1, 0);
  add('abody', [0, 1], [c.less - 0.2, 1], [c.antibodies + 0.4, 0.42]); add('abOp', [0, 0], [c.immune - 0.42, 0]); step('abOp', c.immune - 0.4, 0, 1); step('abOp', c.thirty - 0.4, 1, 0);
  add('headOp', [0, 0.7]); add('nightOn', [0, 1]);''',
  tl='''
  chip('#c-wind', c.second - 0.1, c.loan - 0.2); chip('#c-alert', c.alerting - 0.2, c.loan - 0.2); card('#k-loan', c.loan - 0.1, c.appetite - 0.45);
  flash(c.appetite - 0.42, 0.6); chip('#k-men', c.young - 0.2, c.ghrelin - 0.3); lab('#l-gh', c.ghrelin, c.immune - 0.45); lab('#l-lp', c.leptin, c.immune - 0.45);
  big('#b25', 'b25-n', 0, 24, c.quarter - 0.4, c.immune - 0.45); chip('#c-s1', c.sweets - 0.1, c.immune - 0.45); chip('#c-s2', c.salty - 0.1, c.immune - 0.45); chip('#c-s3', c.starchy - 0.1, c.immune - 0.45);
  flash(c.immune - 0.42, 0.6); chip('#k-flu0', c.study - 0.2, c.thirty - 0.45); chip('#k-flu', c.less - 0.2, c.thirty - 0.45); flash(c.thirty - 0.42, 0.6);''')

# ------------------------------------------------------------------ S6: hour 48
SEG['S6'] = dict(chapter='6', title='HOUR 48',
  cues=dict(forty=(1, 'forty'), two=(1, 'two'), microsleeps=(2, 'microsleeps'), often=(2, 'often'), stop=(2, 'stop'), world=(3, 'world'), off=(3, 'off'), within=(3, 'within'),
            distorted=(3, 'distorted'), anxiety=(3, 'anxiety'), irritability=(3, 'irritability'), losing=(3, 'losing'), time=(3, 'time'), shape=(4, 'shape'), size=(4, 'size'),
            scary=(5, 'scary'), stranger=(6, 'stranger')),
  events=lambda c: sfx(c, pops=['distorted', 'anxiety', 'irritability', 'losing', 'scary'], dings=['two'],
      extra=[E('whoosh', c['microsleeps'] + 0.1, dur=0.5, up=False, gain=0.28), E('whoosh', c['often'] + 0.3, dur=0.5, up=False, gain=0.28), E('whoosh', c['stop'] + 0.2, dur=0.5, up=False, gain=0.28),
             E('rise', c['off'] - 0.2, dur=1.6, gain=0.14), E('whoosh', c['shape'], dur=1.2, up=True, gain=0.2), E('rise', c['stranger'] - 0.3, dur=1.4, gain=0.18)]
      + [E('tick', c['forty'] + i * 0.12, gain=0.05, f=2200) for i in range(10)]),
  css=BASE_CSS,
  html=Q.format(id='q1') + CHIP('c-micro', 'MICROSLEEPS · MORE OFTEN', 'hot', 150) + CARD('k-24', 'WITHIN 24–48 HOURS, PEOPLE REPORTED', '') +
    CHIP('c-a', 'DISTORTED VISION', 'hot', 300) + CHIP('c-b', 'ANXIETY', 'hot', 390) + CHIP('c-c', 'IRRITABILITY', 'hot', 480) + CHIP('c-d', 'LOSING TRACK OF TIME', 'hot', 570) +
    CHIP('c-shape', 'THINGS SEEM TO CHANGE SHAPE OR SIZE', 'hot', 150),
  keys='''
  add('cam', [0, [0.5, 0.05, 9.6, 0.3, 0.0, 0.0]], [c.world, [0.3, 0.06, 8.0, 0.4, 0.2, 0.0]], [c.shape, [0.1, 0.08, 6.6, 0.6, 0.35, 0.0]], [c.end, [-0.2, 0.08, 6.4, 0.6, 0.35, 0.0], 'l']);
  add('hudOp', [0, 1]); add('hour', [0, 36], [c.forty - 0.2, 36], [c.forty + 1.2, 48, 'o']); add('pres', [0, 0.92], [c.forty + 1.2, 0.97]); add('aden', [0, 0.95]);
  add('blink', [0, 0], [c.microsleeps + 0.1, 0], [c.microsleeps + 0.2, 1], [c.microsleeps + 0.6, 1], [c.microsleeps + 0.8, 0], [c.often + 0.3, 0], [c.often + 0.4, 1], [c.often + 0.8, 1], [c.often + 1.0, 0],
      [c.stop + 0.2, 0], [c.stop + 0.3, 1], [c.stop + 0.9, 1], [c.stop + 1.1, 0]);
  add('eye', [0, 0.8]); add('dim', [0, 0.45], [c.microsleeps, 0.45], [c.stop + 1.1, 0.55]);
  add('warp', [0, 0.2], [c.off - 0.2, 0.2], [c.off + 0.8, 0.7], [c.shape - 0.1, 0.7], [c.shape + 0.4, 1.6], [c.size + 0.6, 1.2], [c.end, 1.0]);
  add('ghost', [0, 0], [c.stranger - 0.2, 0], [c.stranger + 0.8, 0.5]); add('headOp', [0, 0.7]); add('nightOn', [0, 1]);''',
  tl='''
  chip('#c-micro', c.microsleeps - 0.1, c.world - 0.2); card('#k-24', c.within - 0.2, c.shape - 0.2);
  chip('#c-a', c.distorted - 0.1, c.shape - 0.2); chip('#c-b', c.anxiety - 0.1, c.shape - 0.2); chip('#c-c', c.irritability - 0.1, c.shape - 0.2); chip('#c-d', c.losing - 0.1, c.shape - 0.2);
  chip('#c-shape', c.shape - 0.1, c.scary - 0.2); qmark('#q1', c.scary - 0.2, c.stranger);''')

# ------------------------------------------------------------------ S7: hour 72 and beyond
SEG['S7'] = dict(chapter='7', title='HOUR 72+',
  cues=dict(seventy=(1, 'seventy'), three=(1, 'three'), forty=(2, 'forty'), complex=(2, 'complex'), hallucinations=(2, 'hallucinations'), seventy2=(2, 'seventy'), delusions=(2, 'delusions'),
            third=(3, 'third'), sight=(3, 'sight'), sound=(3, 'sound'), touch=(3, 'touch'), researchers=(3, 'researchers'), psychosis=(3, 'psychosis'),
            today=(4, 'today'), unethical=(4, 'unethical'), older=(4, 'older'), famous=(5, 'famous'), december=(5, 'december'), randy=(5, 'randy'), two=(5, 'two'), eleven=(5, 'eleven'),
            third6=(6, 'third'), nauseous=(6, 'nauseous'), remembering=(6, 'remembering'), over=(7, 'over'), fifteen=(7, 'fifteen'),
            guinness=(8, 'guinness'), stopped=(8, 'stopped'), safety=(8, 'safety'), please=(8, 'please')),
  events=lambda c: sfx(c, whoosh=['today', 'famous'], pops=['sight', 'sound', 'touch', 'randy', 'nauseous', 'please'], dings=['complex', 'delusions', 'eleven', 'fifteen', 'guinness'],
      extra=[E('rise', c['seventy'] - 0.2, dur=1.4, gain=0.16), E('rise', c['psychosis'] - 0.3, dur=1.0, gain=0.15), E('whoosh', c['today'] + 0.3, dur=1.4, up=False, gain=0.2)]
      + [E('tick', c['seventy'] + i * 0.12, gain=0.05, f=2200) for i in range(10)] + [E('tick', c['two'] + i * 0.16, gain=0.05, f=2600) for i in range(int((c['eleven'] + 0.4 - c['two']) / 0.16))]),
  css=BASE_CSS + '''#cal{position:absolute;left:640px;top:600px;width:1180px;opacity:0}
#cal .k{font-weight:800;font-size:26px;letter-spacing:5px;color:#ffd37a;margin-bottom:14px}
#cal .d{display:inline-block;width:92px;height:92px;margin-right:12px;border-radius:14px;border:2.5px solid rgba(127,227,255,.5);text-align:center;font-weight:900;font-size:40px;line-height:92px;color:#e9fbff;background:rgba(6,16,30,.6)}''',
  html=CHIP('c-48', '48+ HOURS · COMPLEX HALLUCINATIONS', 'hot', 150) + CHIP('c-72', '72+ HOURS · DELUSIONS', 'hot', 240) + CHIP('c-sight', 'SIGHT', 'hot', 360) + CHIP('c-sound', 'SOUND', 'hot', 450) +
    CHIP('c-touch', 'TOUCH', 'hot', 540) + CARD('k-psy', 'RESEARCHERS COMPARED IT TO', 'ACUTE PSYCHOSIS') + CARD('k-eth', 'TODAY', 'MORE THAN 48 HOURS IN A STUDY = UNETHICAL') +
    CARD('k-rg', 'DEC 1963 · RANDY GARDNER, 17', '264 HOURS AWAKE') + '<div id="cal"><div class="k">11 DAYS</div>' + ''.join(f'<div class="d" id="cd{i}">{i}</div>' for i in range(1, 12)) + '</div>' +
    CHIP('c-nau', 'FROM ~DAY 3: NAUSEA · MEMORY PROBLEMS', 'gold', 150) + CARD('k-15', 'AFTERWARDS', 'HE SLEPT ~15 HOURS') + CARD('k-gu', 'GUINNESS WORLD RECORDS · 1997', 'STOPPED ACCEPTING ATTEMPTS') +
    CHIP('c-dont', 'PLEASE DON\'T TRY IT', 'hot', 330, 760),
  keys='''
  add('cam', [0, [0.1, 0.06, 7.0, -0.65, 0.3, 0]], [c.hallucinations, [0.45, 0.05, 9.0, -0.8, 0.1, 0]], [c.psychosis, [0.7, 0.05, 10.5, -0.95, -0.1, 0]], [c.today - 0.42, [0.8, 0.05, 10.8, -0.95, -0.1, 0]]);
  step('cam', c.today - 0.4, [0.8, 0.05, 10.8, -0.95, -0.1, 0], [0.35, 0.05, 12.5, -0.5, 0.2, 0]);
  add('cam', [c.over, [0.2, 0.05, 11.0, -0.6, 0.2, 0]], [c.guinness, [0.3, 0.05, 11.5, -0.6, 0.1, 0]], [c.end, [0.45, 0.05, 12.0, -0.6, 0.1, 0], 'l']);
  add('hudOp', [0, 1], [c.please + 0.5, 1], [c.please + 1.0, 0]); add('hour', [0, 48], [c.seventy - 0.2, 48], [c.seventy + 1.2, 72, 'o'], [c.two, 72], [c.eleven + 0.4, 264, 'l']);
  add('pres', [0, 0.97], [c.seventy + 1.2, 1]); add('aden', [0, 0.97], [c.seventy + 1.2, 1]);
  add('warp', [0, 1.0], [c.hallucinations, 1.4], [c.psychosis + 0.5, 1.6], [c.today - 0.42, 1.6]); step('warp', c.today - 0.4, 1.6, 0);
  add('ghost', [0, 0.5], [c.hallucinations, 1.1], [c.sight, 1.4], [c.today - 0.42, 1.4]); step('ghost', c.today - 0.4, 1.4, 0);
  add('dim', [0, 0.5], [c.today - 0.42, 0.5]); step('dim', c.today - 0.4, 0.5, 0.2);
  add('blink', [0, 0], [c.three + 0.3, 0], [c.three + 0.4, 1], [c.three + 0.8, 1], [c.three + 1.0, 0]);
  add('eye', [0, 0.8]); add('headOp', [0, 0.7]); add('nightOn', [0, 1]);''',
  tl='''
  chip('#c-48', c.complex - 0.3, c.third - 0.2); chip('#c-72', c.delusions - 0.3, c.third - 0.2); chip('#c-sight', c.sight - 0.1, c.today - 0.45); chip('#c-sound', c.sound - 0.1, c.today - 0.45); chip('#c-touch', c.touch - 0.1, c.today - 0.45);
  card('#k-psy', c.researchers, c.today - 0.45); flash(c.today - 0.42, 0.7); card('#k-eth', c.unethical - 0.4, c.famous - 0.2);
  card('#k-rg', c.randy - 0.2, c.third6 - 0.2); tl.fromTo('#cal', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.two - 0.3);
  for (let i = 1; i <= 11; i++) tl.fromTo('#cd' + i, { background: 'rgba(6,16,30,.6)', borderColor: 'rgba(127,227,255,.5)' }, { background: 'rgba(255,170,60,.55)', borderColor: '#ffd37a', duration: 0.15 }, c.two + (c.eleven + 0.3 - c.two) * (i - 1) / 10);
  tl.to('#cal', { opacity: 0, duration: 0.3 }, c.over - 0.2); chip('#c-nau', c.nauseous - 0.3, c.over - 0.2); card('#k-15', c.fifteen - 0.4, c.guinness - 0.3);
  card('#k-gu', c.guinness - 0.1, c.end - 0.3); chip('#c-dont', c.please - 0.1, c.end - 0.3);''')

# ------------------------------------------------------------------ S8: recovery + end screen
SEG['S8'] = dict(chapter='8', title='RECOVERY',
  cues=dict(sleep=(1, 'sleep'), catches=(2, 'catches'), longer=(2, 'longer'), deeper=(2, 'deeper'), pay=(2, 'pay'), hour=(2, 'hour'), normal=(3, 'normal'), away=(3, 'away'), all=(3, 'all'),
            tonight=(4, 'tonight'), pressure=(4, 'pressure'), win=(4, 'win'), surgeons=(5, 'surgeons'), next=(5, 'next'), thanks=(6, 'thanks'), scope=(6, 'scope')),
  events=lambda c: sfx(c, pops=['sleep', 'pay'], dings=['deeper', 'win', 'thanks'],
      extra=[E('whoosh', c['catches'], dur=2.0, up=False, gain=0.18), E('whoosh', c['tonight'] - 0.2, dur=1.4, up=False, gain=0.18), E('rise', c['next'] - 0.6, dur=0.8, gain=0.15), E('whoosh', c['E6'] + 0.3, dur=1.0, up=False, gain=0.2)]),
  css=BASE_CSS + '''#endsc{position:absolute;inset:0;opacity:0}
#endsc .logo{position:absolute;left:0;right:0;top:120px;text-align:center;font-weight:900;font-size:96px;letter-spacing:18px;color:#e9fbff;text-shadow:0 0 40px rgba(127,227,255,.7)}
#endsc .sub{position:absolute;left:0;right:0;top:250px;text-align:center;font-weight:800;font-size:30px;letter-spacing:10px;color:#9fe9ff}
#endsc .box{position:absolute;left:250px;top:400px;width:800px;height:450px;border-radius:24px;border:3px dashed rgba(127,227,255,.55);background:rgba(6,16,30,.35)}
#endsc .box .t{position:absolute;left:0;right:0;bottom:-58px;text-align:center;font-weight:800;font-size:28px;letter-spacing:8px;color:#9fe9ff}
#endsc .sub2{position:absolute;left:1240px;top:470px;width:320px;height:320px;border-radius:50%;border:3px dashed rgba(255,194,75,.6);background:rgba(30,20,6,.3)}
#endsc .sub2 .t{position:absolute;left:-40px;right:-40px;bottom:-58px;text-align:center;font-weight:800;font-size:28px;letter-spacing:8px;color:#ffd9a0}''',
  html=CHIP('c-deep', 'RECOVERY SLEEP: LONGER AND DEEPER', 'green', 150) + CHIP('c-pay', 'NO NEED TO REPAY EVERY LOST HOUR', 'green', 240) + CARD('k-norm', 'IN THOSE STUDIES, NORMAL SLEEP', 'MADE HALLUCINATIONS GO AWAY FOR MANY') +
    CARD('k-win', 'TONIGHT', 'LET THE PRESSURE WIN') +
    '<div id="endsc"><div class="logo">MIND SCOPE</div><div class="sub">SEE INSIDE YOUR BODY</div><div class="box"><div class="t">WATCH NEXT</div></div><div class="sub2"><div class="t">SUBSCRIBE</div></div></div>',
  keys='''
  add('cam', [0, [0.3, 0.06, 7.4, -0.7, 0.3, 0]], [c.catches, ''' + BRAIN + ''', 's'], [c.tonight, [0.45, 0.1, 6.0, -0.5, 0.45, 0]], [c.E6, [0.6, 0.06, 9.5, 0.0, 0.2, 0]], [c.end, [1.6, 0.06, 9.5, 0.0, 0.2, 0], 'l']);
  add('hudOp', [0, 1], [c.tonight, 1], [c.win, 0]); add('hour', [0, 72]); add('nightOn', [0, 1]);
  add('pres', [0, 1], [c.catches, 1], [c.hour + 0.5, 0.25], [c.win, 0.02]);
  add('aden', [0, 1], [c.catches, 1], [c.hour + 0.5, 0.3], [c.win, 0.02]); add('glym', [0, 0], [c.catches - 0.2, 0], [c.catches + 0.5, 1], [c.win + 1, 1], [c.E6, 0.4]);
  add('eye', [0, 1], [c.sleep, 1], [c.sleep + 0.8, 0]); add('dim', [0, 0.3], [c.deeper, 0.6], [c.away, 0.1]);
  add('warp', [0, 0]); add('headOp', [0, 0.6]);
  add('glOp', [0, 1], [c.E6 + 0.2, 1], [c.E6 + 1.4, 0.32]);''',
  tl='''
  chip('#c-deep', c.longer - 0.2, c.normal - 0.2); chip('#c-pay', c.pay - 0.2, c.normal - 0.2); card('#k-norm', c.normal - 0.1, c.tonight - 0.2); card('#k-win', c.tonight, c.surgeons - 0.3);
  tl.fromTo('#endsc', { opacity: 0 }, { opacity: 1, duration: 0.8 }, c.E6 + 0.3);
  tl.fromTo('#endsc .logo', { scale: 1.1, filter: 'blur(8px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, c.E6 + 0.3);''')

for k in SEG:
    SEG[k]['tl'] = HELP_JS + SEG[k]['tl']
