# "What If All 8 Billion of Us Moved to Mars?": a red Mars plain under a butterscotch sky, Leo & Ava in helmets, a silver
# rocket. New: a dust-storm wipe on every cut, the 'desert' music bed, the helmet gag. Times from audio/words.json (~34.5 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#ff9a5c}
.stk .in{background:#fff1e0;color:#3a1a10}.stk .in.red{background:#d9522c;color:#fff4e8}.stk .in.ice{background:#cfe9ff;color:#1d2a40}.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#ff9a5c}#nn{background:#9fe3c6}
#bgw{background:linear-gradient(#c98a5e 0%,#e2b088 45%,#efc9a0 70%,#d9a27a 100%)}
#bgdots .d{background:#fff3e6 !important;opacity:.25}
#leak{background:radial-gradient(ellipse 60% 40% at 80% 10%,rgba(255,220,170,.45),transparent 70%)}
#vig{background:radial-gradient(ellipse 80% 64% at 50% 44%,transparent 55%,rgba(60,20,5,.5) 100%)}
#dust{position:absolute;left:-200px;top:0;width:1480px;height:1920px;opacity:0;pointer-events:none;
  background:radial-gradient(ellipse 30% 20% at 30% 40%,rgba(200,110,60,.95),transparent 70%),radial-gradient(ellipse 35% 25% at 70% 60%,rgba(220,140,80,.95),transparent 70%),linear-gradient(90deg,transparent,rgba(196,110,62,.97) 30%,rgba(214,130,76,.97) 70%,transparent)}
'''

HTML = '\n'.join([
    STK('s1', 'WHAT IF ALL OF US<br>MOVED TO MARS?', 150, 170, 'red', 84, 'all 8 billion people'),
    STK('s1b', 'WHAT IF ALL OF US<br>MOVED TO MARS?', 150, 170, 'red', 84, 'all 8 billion people'),
    STK('s2', '80,000,000', 210, 220, '', 124, 'rocket launches (100 people each)'),
    STK('s3', '7 MONTHS', 260, 230, '', 120, 'one way, windows every 26 months'),
    STK('s4', '38% GRAVITY', 200, 220, '', 112, 'jump higher, land slower'),
    STK('s5', 'AIR: &lt;1%', 260, 230, 'red', 124, 'as thick as on Earth'),
    STK('s6', 'BOILING', 280, 230, 'red', 130, 'saliva &amp; tears, no pressure suit'),
    STK('s7', '&minus;60&deg;C', 300, 220, 'ice', 140, 'an average day'),
    LAB('lrocket', 'rocket', '100 people per rocket', -80, -160),
    '<div id="dust"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const WIDE_A = [0.4, 1.7, 7.4, 0.5, 1.75, -0.6, 36], WIDE_B = [0.3, 1.6, 6.7, 0.5, 1.7, -0.6, 35];
  const HOST_A = [0.15, 1.6, 4.4, 0, 1.45, 0.2, 30], HOST_B = [-0.15, 1.55, 4.1, 0, 1.45, 0.2, 29];
  const LEO_C = [-0.15, 1.75, 2.3, -0.38, 1.62, 0.2, 30];
  shot(0, s(2), WIDE_A, WIDE_B, 'o');
  shot(s(2), s(3), [0, 2.4, 9.5, 0, 1.4, -14, 36], [0, 2.2, 8.0, 0, 1.3, -14, 34]);
  shot(s(3), s(4), HOST_A, HOST_B, 'o');
  shot(s(4), s(5), [0, 1.0, 6.5, 0, 3.6, -9, 42], [0.3, 1.0, 6.0, 0, 3.8, -9, 40]);
  shot(s(5), s(6), HOST_B, HOST_A, 'o');
  shot(s(6), s(7), [0.2, 1.8, 5.6, -0.3, 1.9, 0.2, 36], [0.1, 1.9, 5.2, -0.3, 2.1, 0.2, 35]);
  shot(s(7), s(8), HOST_A, HOST_B, 'o');
  shot(s(8), s(9), [0.3, 1.9, 3.6, -0.3, 1.8, 0.2, 32], LEO_C);
  shot(s(9), s(10), HOST_B, HOST_A, 'o');
  shot(s(10), s(11), LEO_C, [-0.25, 1.72, 2.0, -0.38, 1.62, 0.2, 28]);
  shot(s(11), s(12), HOST_A, HOST_B, 'o');
  shot(s(12), s(13), [-0.6, 1.6, 3.4, -0.75, 1.55, 0.3, 32], [-0.5, 1.6, 3.0, -0.7, 1.55, 0.3, 30]);
  shot(s(13), END + 0.004, [0.5, 1.9, 8.2, 0.5, 1.8, -0.6, 37], WIDE_A, 's');
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('a_point', [0, 0], [wd(8, 'helmet') - 0.3, 0, 'l'], [wd(8, 'helmet'), 1], [wd(8, 'The') - 0.2, 1], [wd(8, 'The'), 0]);
  add('fleet', [0, 0], [s(2) - 0.01, 0, 'l'], [wd(2, 'eighty') + 0.3, 1, 's'], [s(3) - 0.01, 1, 'l'], [s(3), 0, 'l']);
  add('fly', [0, -1], [s(4) - 0.01, -1, 'l'], [s(4), 0, 'l'], [c.E4 + 0.2, 1, 's'], [c.E4 + 0.21, -1, 'l']);
  add('jump', [0, 0], [wd(6, 'bit') - 0.01, 0, 'l'], [wd(6, 'bit'), 0.001, 'l'], [wd(6, 'bit') + 2.2, 1, 'l'], [wd(6, 'bit') + 2.21, 0, 'l']);
  add('l_hold', [0, 0], [wd(8, 'take') - 0.25, 0, 'l'], [wd(8, 'take'), 1, 'l'], [wd(8, 'helmet') + 0.5, 1, 'l'], [wd(8, 'helmet') + 0.51, 0, 'l'],
      [c.E10 - 0.4, 0, 'l'], [c.E10 - 0.39, 1, 'l'], [c.E10 + 0.3, 1, 'l'], [c.E10 + 0.31, 0, 'l']);
  add('helmOff', [0, 0], [wd(8, 'helmet') - 0.05, 0, 'l'], [wd(8, 'helmet') + 0.5, 1, 'o'], [c.E10 - 0.3, 1, 'l'], [c.E10 + 0.2, 0, 'i']);
  add('boil', [0, 0], [wd(10, 'water') - 0.1, 0, 'l'], [wd(10, 'tongue'), 1], [c.E10 - 0.3, 1, 'l'], [c.E10, 0]);
  add('l_wow', [0, 0], [wd(9, 'breathe') - 0.3, 0, 'l'], [wd(9, 'breathe') - 0.29, 1, 'l'], [c.E9 + 0.2, 1, 'l'], [c.E9 + 0.21, 0, 'l']);
  add('frost', [0, 0], [wd(12, 'minus') - 0.1, 0, 'l'], [wd(12, 'sixty') + 0.4, 1], [s(13) - 0.01, 1, 'l'], [s(13), 0, 'l']);
  add('thermo', [0, 0], [s(12) - 0.01, 0, 'l'], [s(12) + 0.35, 1, 'b'], [s(13) - 0.01, 1, 'l'], [s(13), 0, 'l']);
  add('cold', [0, 0], [wd(12, 'minus') - 0.1, 0, 'l'], [wd(12, 'sixty') + 0.6, 1, 'o'], [s(13) - 0.01, 1, 'l'], [s(13), 0, 'l']);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // dust-storm wipe: a red dust front sweeps across each cut
  const D = document.getElementById('dust');
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach((t, i) => {
    const dir = i % 2 ? -1 : 1;
    tl.fromTo(D, { x: dir * 1500, opacity: 1 }, { x: -dir * 1500, duration: 0.5, ease: 'power1.inOut', immediateRender: false }, t - 0.25);
    tl.set(D, { opacity: 0 }, t + 0.26);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.12);
  stk('#s1b', END - 1.05, END + 1, -3);
  stk('#s2', wd(2, 'eighty') - 0.05, c.L3 - 0.1, -3);
  lab('#lrocket', wd(2, 'hundred') - 0.1, wd(2, 'eighty') - 0.2);
  stk('#s3', wd(4, 'seven') - 0.05, c.L5 - 0.1, 3);
  stk('#s4', wd(6, 'third') - 0.05, c.L7 - 0.1, -3);
  stk('#s5', wd(8, 'percent') - 0.05, c.L9 - 0.1, 3);
  stk('#s6', wd(10, 'boil') - 0.05, c.L11 - 0.1, -4);
  stk('#s7', wd(12, 'sixty') - 0.05, c.L13 - 0.1, 3);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/mars/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='wind', t=0.0, dur=3.0, gain=0.06)]
    E += [dict(kind='pop2', t=wd(2, 'eighty') + 0.03 * k, gain=0.04) for k in range(12)] + [dict(kind='register', t=wd(2, 'launches'), gain=0.12)]
    E += [dict(kind='roar', t=c['L4'] + 0.1, gain=0.12), dict(kind='rumble', t=c['L4'] + 0.2, dur=2.5, gain=0.1), dict(kind='pop2', t=wd(4, 'seven'), gain=0.12)]
    E += [dict(kind='boing', t=wd(6, 'bit') + 0.05, gain=0.14), dict(kind='whistle', t=wd(6, 'third') - 0.1, gain=0.08), dict(kind='thump', t=wd(6, 'bit') + 2.2, gain=0.2)]
    E += [dict(kind='fizz', t=wd(8, 'helmet') + 0.05, gain=0.12), dict(kind='pop2', t=wd(8, 'percent'), gain=0.12)]
    E += [dict(kind='bubble', t=wd(10, 'water') + 0.1 * k, gain=0.07, f0=420 + 40 * k) for k in range(12)] + [dict(kind='crackle', t=wd(10, 'boil'), dur=0.8, gain=0.16)]
    E += [dict(kind='icecrack', t=wd(12, 'sixty'), gain=0.16), dict(kind='wind', t=c['L12'], dur=3.0, gain=0.1)]
    E += [dict(kind='pop2', t=c['end'] - 1.05, gain=0.12)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='wind', t=c[k] - 0.3, dur=0.6, gain=0.1))
    return [e for e in E if e]

SPEC = dict(
    slug='s2-mars', title='What If All of Us Moved to Mars?', scene='scene.js',
    hot=['mars', 'eighty', 'million', 'launches', 'seven', 'months', 'third', 'helmet', 'percent', 'boil', 'minus', 'sixty', 'celsius'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='desert', bpm=88, seed=97, lufs=-30.0, dips=[], fx=0.85),
)
