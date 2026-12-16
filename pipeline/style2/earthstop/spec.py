# "What If the Earth Stopped Spinning for 5 Seconds?": a tiny real Earth (NASA Blue Marble) in deep space, Leo & Ava on the
# North Pole ice cap, a little equator town that gets flung east. New for this clip: the orbit music, a spin-in transition on
# every cut, a record-scratch stop. Times from audio/words.json (~32.3 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

def STAMP(i, txt, y, size=130, rot=-12):
    return f'<div class="stamp" id="{i}" style="top:{y}px"><div class="sx" style="font-size:{size}px;transform:rotate({rot}deg)">{txt}</div></div>'

CSS = '''
.cg span .mk{background:#ffd34d}
.stk .in{background:#ffd34d;color:#1d1640}.stk .in.red{background:#ff5a4f;color:#fff8ec}.stk .in.ice{background:#cfe9ff}.stk .in small{display:block;font-size:.36em;font-weight:800;margin-top:10px;letter-spacing:1px}
#you{background:#ffd34d}#nn{background:#ff9f7a}
#bgw{background:radial-gradient(ellipse 90% 60% at 50% 42%,#26306a 0%,#111637 48%,#05060f 100%)}
#bgdots .d{background:#ffffff !important;width:5px !important;height:5px !important;opacity:.55}
#leak{background:radial-gradient(ellipse 60% 40% at 85% 10%,rgba(120,170,255,.35),transparent 70%),radial-gradient(ellipse 50% 35% at 10% 92%,rgba(255,140,90,.22),transparent 70%)}
#vig{background:radial-gradient(ellipse 80% 64% at 50% 44%,transparent 55%,rgba(0,0,10,.6) 100%)}
#s1{opacity:1;transform:rotate(-3deg)}
.stamp{position:absolute;left:0;right:0;text-align:center;opacity:0}
.stamp .sx{display:inline-block;font-weight:900;color:#ff5a4f;border:14px solid #ff5a4f;border-radius:26px;padding:6px 40px;letter-spacing:4px;background:rgba(10,12,30,.55);font-family:Rubik,sans-serif}
'''

HTML = '\n'.join([
    STK('s1', 'WHAT IF EARTH<br>STOPPED?', 150, 190, 'red', 100, 'for 5 seconds'),
    STK('s1b', 'WHAT IF EARTH<br>STOPPED?', 150, 190, 'red', 100, 'for 5 seconds'),
    STK('s2', '1,000 MPH', 230, 230, '', 120, 'at the equator'),
    STK('s3', 'FLYING EAST', 250, 260, 'red', 96),
    STK('s4', '~5&times; FASTER', 170, 230, '', 104, 'than Hurricane Patricia (215 mph)'),
    STAMP('st1', '2ND HIT', 300, 120, -9),
    STK('s6', 'THE POLES', 250, 220, 'ice', 110, 'the only safe place'),
    LAB('lpole', 'pole', '~0 mph here', -300, -160),
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const WIDE_A = [0, 2.5, 11.6, 0, 2.0, 0, 34], WIDE_B = [0.35, 2.45, 10.9, 0, 1.95, 0, 33];
  const TOWN_A = [0.8, 1.35, 5.5, 0, 0.12, 2.0, 32], TOWN_B = [0.6, 1.25, 5.0, 0, 0.12, 2.0, 31];
  const HOST_A = [0.2, 3.0, 4.3, 0, 2.68, 0, 30], HOST_B = [-0.18, 2.95, 4.0, 0, 2.7, 0, 29];
  shot(0, s(2), WIDE_A, WIDE_B, 'o');
  shot(s(2), s(3), TOWN_A, TOWN_B);
  shot(s(3), s(4), HOST_A, HOST_B, 'o');
  shot(s(4), wd(4, 'So'), [0, 0.6, 8.4, 0, -0.4, 0, 34], [0.2, 0.55, 7.6, 0, -0.35, 0, 33]);
  shot(wd(4, 'So'), s(5), [2.7, 1.1, 4.5, 0.4, 0.2, 1.6, 34], [2.2, 1.0, 4.1, 0.5, 0.2, 1.6, 33]);
  shot(s(5), s(6), HOST_B, HOST_A, 'o');
  shot(s(6), s(7), [0, 0.9, 8.8, 0, -0.5, 0, 36], [-0.4, 0.8, 7.8, 0, -0.45, 0, 34]);
  shot(s(7), s(8), HOST_A, HOST_B, 'o');
  shot(s(8), s(9), [0.9, 3.4, 6.4, 0, 0.35, 1.2, 34], [0.6, 3.1, 5.8, 0, 0.35, 1.2, 33]);
  shot(s(9), s(10), HOST_B, HOST_A, 'o');
  shot(s(10), s(11), TOWN_A, TOWN_B);
  shot(s(11), s(12), HOST_A, HOST_B, 'o');
  shot(s(12), s(13), [0.0, 5.2, 3.9, 0, 2.7, 0, 34], [0.25, 4.6, 3.5, 0, 2.75, 0, 32]);
  shot(s(13), END + 0.004, [0.6, 2.4, 11.6, 0, 1.3, 0, 35], WIDE_A, 's');
  // Leo asks on his lines (open hands), a "wow" on the big moments; Ava explains, then points down at the pole
  [1, 3, 5, 7, 9, 11].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12, 13].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('l_wow', [0, 0], [wd(2, 'stop') - 0.01, 0, 'l'], [wd(2, 'stop'), 1, 'l'], [s(3) + 0.9, 1, 'l'], [s(3) + 0.91, 0, 'l'], [wd(10, 'hit') - 0.01, 0, 'l'], [wd(10, 'hit'), 1, 'l'], [s(11) + 0.6, 1, 'l'], [s(11) + 0.61, 0, 'l']);
  add('a_point', [0, 0], [wd(12, 'poles') - 0.2, 0, 'l'], [wd(12, 'poles') + 0.2, 1], [c.E12, 1], [c.E12 + 0.4, 0]);
  add('l_tilt', [0, 0], [s(11), 0, 'l'], [s(11) + 0.3, -0.12], [c.E11 + 0.2, 0]);
  add('a_look', [0, 0], [wd(12, 'poles') - 0.2, 0, 'l'], [wd(12, 'poles') + 0.2, 0.35], [c.E12, 0.35], [c.E12 + 0.4, 0]);
  // world
  add('equator', [0, 0], [wd(4, 'equator') - 0.05, 0, 'l'], [wd(4, 'equator') + 0.35, 1], [c.E4, 1], [c.E4 + 0.3, 0]);
  add('wind', [0, 0], [s(6) - 0.1, 0, 'l'], [s(6) + 0.5, 1], [c.E6, 1], [c.E6 + 0.4, 0]);
  add('waves', [0, 0], [wd(8, 'slam') - 0.1, 0, 'l'], [wd(8, 'coasts') + 0.2, 1, 'o'], [s(9) - 0.01, 1, 'l'], [s(9), 0, 'l']);
  add('crash', [0, 0], [wd(8, 'waves') - 0.2, 0, 'l'], [wd(8, 'waves') + 0.3, 1, 'i'], [s(9) - 0.01, 1, 'l'], [s(9), 0, 'l']);
  add('respawn', [0, 0], [wd(12, 'barely') - 0.01, 0, 'l'], [wd(12, 'barely'), 1, 'l']);
  add('respawnT', [0, 0], [wd(12, 'barely'), 0, 'l'], [wd(12, 'barely') + 0.7, 1, 'o']);
  add('kick', [0, 0]); [wd(2, 'stop'), wd(10, 'hit')].forEach(t => add('kick', [t - 0.001, 0, 'l'], [t, 1, 'l'], [t + 0.5, 0, 'o']));
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // spin-in transition: every cut lands with a quick twist (the planet theme), alternating direction
  const CUTS = [c.L2, c.L3, c.L4, wd(4, 'So'), c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13];
  CUTS.forEach((t, i) => tl.fromTo('#w3wrap', { rotation: i % 2 ? 16 : -16, scale: 1.12 }, { rotation: 0, scale: 1, duration: 0.32, ease: 'power3.out', immediateRender: false }, t));
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.12);
  stk('#s1b', END - 1.05, END + 1, -3);
  shake(wd(2, 'stop'), 26, 0.4); flash(wd(2, 'stop'), 0.35);
  stk('#s2', wd(4, 'thousand') - 0.05, wd(4, 'So') - 0.1, -4);
  stk('#s3', wd(4, 'east') - 0.1, c.L5 - 0.05, 3);
  stk('#s4', wd(6, 'five') - 0.05, c.L7 - 0.1, -3);
  tl.fromTo('#st1', { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 0.14, ease: 'power3.in' }, wd(10, 'hit') + 0.05); tl.to('#st1', { opacity: 0, duration: 0.2 }, c.L11 - 0.1);
  shake(wd(10, 'hit'), 30, 0.45); flash(wd(10, 'hit'), 0.3);
  stk('#s6', wd(12, 'poles') - 0.05, wd(12, 'barely') - 0.1, -3);
  lab('#lpole', wd(12, 'barely') - 0.05, c.E12 + 0.3);
  tl.set('#w3wrap', { rotation: 0 }, 0);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/earthstop/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='rumble', t=0.0, dur=2.6, gain=0.07)]
    E += [dict(kind='scratch', t=wd(2, 'stop') - 0.08, gain=0.3), dict(kind='impact', t=wd(2, 'stop'), gain=0.26)]
    E += [dict(kind='swish', t=wd(2, 'You') - 0.1, dur=0.45, gain=0.26), dict(kind='boing', t=wd(2, 'You') + 0.1, gain=0.08)]
    E += [dict(kind='scribble', t=wd(4, 'equator') - 0.05, dur=0.5, gain=0.07), dict(kind='pop2', t=wd(4, 'thousand'), gain=0.16)]
    E += [dict(kind='swish', t=wd(4, 'keep'), dur=0.55, gain=0.3), dict(kind='pop2', t=wd(4, 'east'), gain=0.12)]
    E += [dict(kind='wind', t=c['L6'] - 0.1, dur=6.4, gain=0.17), dict(kind='pop2', t=wd(6, 'five'), gain=0.15)]
    E += [dict(kind='wave', t=wd(8, 'slam') - 0.2, dur=2.0, gain=0.3), dict(kind='splash', t=wd(8, 'waves') + 0.1, gain=0.25)]
    E += [dict(kind='impact', t=wd(10, 'hit'), gain=0.3), dict(kind='crack', t=wd(10, 'hit') + 0.03, gain=0.18), dict(kind='rattle', t=wd(10, 'hit'), dur=0.8, gain=0.14),
          dict(kind='stamp', t=wd(10, 'second'), gain=0.3)]
    E += [dict(kind='chime', t=wd(12, 'poles'), gain=0.12), dict(kind='pop2', t=wd(12, 'barely'), gain=0.08)]
    E += [dict(kind='riser', t=c['L13'] - 0.1, dur=1.5, gain=0.07), dict(kind='pop2', t=c['end'] - 1.05, gain=0.12)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='swish', t=c[k] - 0.16, dur=0.3, gain=0.15))
    E.append(dict(kind='swish', t=wd(4, 'So') - 0.16, dur=0.3, gain=0.15))
    return E

SPEC = dict(
    slug='s2-earthstop', title='What If the Earth Stopped Spinning for 5 Seconds?', scene='scene.js',
    hot=['earth', 'stopped', 'five', 'stop', 'equator', 'thousand', 'east', 'air', 'wind', 'hurricane', 'oceans', 'waves', 'again', 'second', 'safe', 'poles'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='orbit', bpm=100, seed=51, lufs=-30.0, dips=[(3.62, 4.5), (24.95, 25.6)], fx=0.85),
)
