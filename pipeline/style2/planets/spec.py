# "What If All the Planets Crashed Together at Once?": an asteroid under a purple nebula, the 8 planets in a ring smash into
# one banded giant, 80 mini Jupiters, a ghost Jupiter, a clamp, a Sun ten times wider. New: arcade music, TV-squash cuts.
# Times from audio/words.json (~28.8 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#c9a6ff}
.stk .in{background:#c9a6ff;color:#1d1640}.stk .in.hot{background:#ffc23b;color:#1d1640}.stk .in.pink{background:#ff6fb5;color:#fff8ec}.stk .in small{display:block;font-size:.36em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#c9a6ff}#nn{background:#ffc23b}
#bgw{background:radial-gradient(ellipse 70% 45% at 30% 30%,#5b2a86 0%,transparent 70%),radial-gradient(ellipse 60% 40% at 80% 70%,#2a3f8f 0%,transparent 70%),linear-gradient(#140a2a,#07051a)}
#bgdots .d{background:#ffffff !important;width:4px !important;height:4px !important;opacity:.6}
#leak{background:radial-gradient(ellipse 60% 40% at 80% 12%,rgba(255,111,181,.3),transparent 70%),radial-gradient(ellipse 50% 35% at 12% 88%,rgba(140,110,255,.3),transparent 70%)}
#vig{background:radial-gradient(ellipse 80% 64% at 50% 44%,transparent 55%,rgba(5,0,15,.6) 100%)}
'''

HTML = '\n'.join([
    STK('s1', 'WHAT IF THE PLANETS<br>ALL CRASHED?', 95, 170, 'pink', 74, 'all at once'),
    STK('s1b', 'WHAT IF THE PLANETS<br>ALL CRASHED?', 95, 170, 'pink', 74, 'all at once'),
    STK('s2', '~1.4 JUPITERS', 190, 230, '', 104, 'all 8 planets together'),
    STK('s3', 'A STAR = ~80', 220, 200, 'hot', 110, 'Jupiters, minimum'),
    STK('s4', 'SAME SIZE', 250, 220, 'hot', 120, 'as Jupiter'),
    STK('s6', '745&times; HEAVIER', 170, 90, 'hot', 96, 'the Sun vs. the new planet'),
    LAB('lgas', 'merged', 'gas compresses', 40, -250),
    LAB('lnew', 'merged', 'the new planet', 150, -30),
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const WIDE_A = [0, 2.2, 12.6, 0, 3.0, 0, 36], WIDE_B = [0, 2.6, 10.6, 0, 3.15, 0, 34];
  const HOST_A = [0.15, 1.0, 3.9, 0, 0.72, 0, 30], HOST_B = [-0.15, 0.95, 3.6, 0, 0.74, 0, 29];
  shot(0, s(2), WIDE_A, WIDE_B, 'o');
  shot(s(2), s(3), [0, 3.5, 6.6, 0, 3.3, 0, 34], [0.2, 3.4, 5.9, 0, 3.3, 0, 33]);
  shot(s(3), s(4), HOST_A, HOST_B, 'o');
  shot(s(4), s(5), [0.3, 3.6, 7.6, 0, 3.3, 0, 34], [-0.2, 3.5, 6.8, 0, 3.3, 0, 33]);
  shot(s(5), s(6), HOST_B, HOST_A, 'o');
  shot(s(6), s(7), [0.5, 3.5, 14.5, 0.5, 3.25, 0, 34], [0.5, 3.45, 13.6, 0.5, 3.25, 0, 34]);
  shot(s(7), s(8), HOST_A, HOST_B, 'o');
  shot(s(8), s(9), [0, 3.4, 9.6, 0, 3.3, 0, 34], [0, 3.4, 9.0, 0, 3.3, 0, 34]);
  shot(s(9), s(10), HOST_B, HOST_A, 'o');
  shot(s(10), s(11), [0, 3.5, 9.0, 0, 3.3, 0, 34], [0, 3.45, 8.2, 0, 3.3, 0, 34]);
  shot(s(11), s(12), HOST_A, HOST_B, 'o');
  shot(s(12), s(13), [0, 3.5, 7.2, 0, 3.3, 0, 34], [0, -1.2, 40, 0, -3.4, -3, 34], 'o');
  shot(s(13), END + 0.004, [0, 2.0, 13.6, 0, 3.0, 0, 37], WIDE_A, 's');
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  const hit = wd(1, 'crashed') + 0.75;
  add('l_wow', [0, 0], [hit - 0.01, 0, 'l'], [hit, 1, 'l'], [s(2) + 0.6, 1, 'l'], [s(2) + 0.61, 0, 'l'], [wd(12, 'seven') - 0.01, 0, 'l'], [wd(12, 'seven'), 1, 'l'], [c.E12 + 0.2, 1, 'l'], [c.E12 + 0.21, 0, 'l']);
  add('l_up', [0, 1], [s(2), 1, 'l'], [s(2) + 0.01, 0, 'l'], [s(13), 0, 'l'], [s(13) + 0.01, 1, 'l']);
  add('a_point', [0, 0], [wd(6, 'eighty') - 0.2, 0, 'l'], [wd(6, 'eighty') + 0.2, 1], [c.E6 + 0.3, 1], [c.E6 + 0.6, 0]);
  add('mx', [0, 0], [s(6) - 0.01, 0, 'l'], [s(6), -1.45, 'l'], [s(8) - 0.01, -1.45, 'l'], [s(8), 0, 'l']);
  add('my', [0, 0], [s(8) - 0.01, 0, 'l'], [s(8), 1.2, 'l'], [s(9) - 0.01, 1.2, 'l'], [s(9), 0, 'l']);
  add('mini', [0, 0], [wd(6, 'About') - 0.05, 0, 'l'], [c.E6 + 0.25, 80, 's'], [s(8) - 0.01, 80, 'l'], [s(8), 0, 'l']);
  add('ghost', [0, 0], [wd(8, 'size') - 0.1, 0, 'l'], [wd(8, 'size') + 0.25, 1, 'b'], [s(9) - 0.01, 1, 'l'], [s(9), 0, 'l']);
  add('clamp', [0, 0], [s(10) - 0.01, 0, 'l'], [s(10) + 0.6, 1, 'o'], [s(11) - 0.01, 1, 'l'], [s(11), 0, 'l']);
  add('squeeze', [0, 0], [wd(10, 'squeeze') - 0.1, 0, 'l'], [wd(10, 'squeeze') + 0.3, 1], [s(11) - 0.01, 1, 'l'], [s(11), 0, 'l']);
  add('sun', [0, 0], [s(12) - 0.01, 0, 'l'], [s(12), 1, 'l'], [s(13) - 0.01, 1, 'l'], [s(13), 0, 'l']);
  add('restore', [0, 0], [s(13) - 0.01, 0, 'l'], [s(13), 1, 'l']);
  add('kick', [0, 0]); add('kick', [hit - 0.001, 0, 'l'], [hit, 1, 'l'], [hit + 0.6, 0, 'o']);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // TV-squash cut: the new shot opens from a thin bright line (old set switching on)
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach(t =>
    tl.fromTo('#w3wrap', { scaleY: 0.04, scaleX: 1.15 }, { scaleY: 1, scaleX: 1, duration: 0.22, ease: 'power3.out', immediateRender: false }, t));
  const hit = wd(1, 'crashed') + 0.75;
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, hit - 0.25);
  shake(hit, 30, 0.5); flash(hit, 0.6); warm(hit + 0.05, 0.6);
  stk('#s1b', END - 1.05, END + 1, -3);
  stk('#s2', wd(4, 'Jupiters') - 0.1, c.L5 - 0.1, -3);
  stk('#s3', wd(6, 'eighty') - 0.05, c.L7 - 0.1, 3);
  stk('#s4', wd(8, 'size') - 0.05, c.L9 - 0.1, -3);
  lab('#lgas', wd(10, 'squeeze') + 0.1, c.L11 - 0.1);
  lab('#lnew', wd(12, 'notice') + 0.1, c.L13 - 0.1);
  stk('#s6', wd(12, 'seven') - 0.05, c.L13 - 0.1, -3);
  tl.set('#w3wrap', { scaleX: 1, scaleY: 1 }, 0);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/planets/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    hit = wd(1, 'crashed') + 0.75
    E = [dict(kind='riser', t=0.15, dur=1.9, gain=0.09), dict(kind='swish', t=wd(1, 'crashed') - 0.05, dur=0.75, gain=0.3)]
    E += [dict(kind='impact', t=hit, gain=0.34), dict(kind='rumble', t=hit, dur=1.8, gain=0.18), dict(kind='crack', t=hit + 0.02, gain=0.15)]
    E += [dict(kind='chime', t=wd(2, 'giant'), gain=0.08), dict(kind='bwoop', t=wd(4, 'close'), gain=0.12), dict(kind='pop2', t=wd(4, 'Jupiters'), gain=0.15)]
    E += [dict(kind='pop2', t=wd(6, 'About') + 0.07 * k, gain=0.05) for k in range(10)] + [dict(kind='coin', t=wd(6, 'eighty') + 0.1, gain=0.12)]
    E += [dict(kind='pop2', t=wd(8, 'size'), gain=0.15), dict(kind='ding', t=wd(8, 'Jupiter'), gain=0.1)]
    E += [dict(kind='ratchet', t=c['L10'] + 0.1, gain=0.18), dict(kind='creak', t=wd(10, 'squeeze') - 0.05, dur=1.2, gain=0.2), dict(kind='stretch', t=wd(10, 'tighter') - 0.05, dur=0.5, gain=0.12)]
    E += [dict(kind='riser', t=c['L12'] - 0.1, dur=2.4, gain=0.1), dict(kind='rumble', t=c['L12'] + 1.6, dur=2.0, gain=0.1), dict(kind='pop2', t=wd(12, 'seven'), gain=0.15), dict(kind='chime', t=wd(12, 'heavier'), gain=0.08)]
    E += [dict(kind='pop2', t=c['end'] - 1.05, gain=0.12)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='scaledown', t=c[k] - 0.06, gain=0.035))
    return E

SPEC = dict(
    slug='s2-planets', title='What If All the Planets Crashed Together?', scene='scene.js',
    hot=['planets', 'crashed', 'giant', 'star', 'close', 'jupiters', 'eighty', 'size', 'jupiter', 'squeeze', 'tighter', 'sun', 'notice', 'seven', 'hundred', 'heavier'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='arcade', bpm=118, seed=73, lufs=-31.0, dips=[(2.15, 2.9)], fx=0.85),
)
