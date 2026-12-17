# "If Every Human Vanished, When Would the Last Light Go Out?": night hilltop above a city. New: 'nocturne' bed,
# light-switch blackout + flicker transition, crickets / power-down / switch / hum SFX, a "time since" readout.
# Based on xkcd's What If? (2024). Times from audio/words.json (~38.4 s).
def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

TIMES = ['NOW', '+6 HOURS', '+1 MONTH', '+10 YEARS', '+100 YEARS', '+300 YEARS']

CSS = '''
.cg span .mk{background:#3fb0ff;color:#fff}
.stk .in{background:#fff4dc;color:#1a2140}.stk .in.bl{background:#3fb0ff;color:#fff}.stk .in.am{background:#ffb84a;color:#1a2140}
.stk .in.dk{background:#1a2140;color:#ffd34d}
.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#ff9a4a}#nn{background:#3fb0ff;color:#fff}
#bgw{background:linear-gradient(180deg,#05081c 0%,#0e1636 45%,#1c2a55 75%,#2a3566 100%)}
#bgdots .d{opacity:.5;background:#fff}
#leak{background:radial-gradient(ellipse 50% 30% at 20% 12%,rgba(255,246,220,.18),transparent 70%)}
#vig{background:radial-gradient(ellipse 85% 70% at 50% 45%,transparent 55%,rgba(0,0,10,.6) 100%)}
#tc{position:absolute;left:660px;top:372px;width:360px;height:130px;border-radius:22px;background:#1a2140;border:6px solid #ffb84a;box-shadow:0 0 28px rgba(255,184,74,.45);transform:rotate(2deg)}
#tc .k{position:absolute;left:22px;top:12px;font:800 22px Rubik,Arial;color:#ffb84a;letter-spacing:3px}
#tc .v{position:absolute;right:22px;top:44px;font:900 60px Rubik,Arial;color:#fff4dc;opacity:0;white-space:nowrap}
#tc #v0{opacity:1}
#wipe{position:absolute;left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0}
'''

HTML = '\n'.join([
    STK('s1', "IF EVERY HUMAN VANISHED,<br>WHEN WOULD THE LAST<br>LIGHT GO OUT?", 60, 140, 'am', 58),
    STK('s1b', "IF EVERY HUMAN VANISHED,<br>WHEN WOULD THE LAST<br>LIGHT GO OUT?", 60, 140, 'am', 58),
    '<div id="tc"><div class="k">TIME SINCE</div>' + ''.join(f'<div class="v" id="v{i}">{v}</div>' for i, v in enumerate(TIMES)) + '</div>',
    STK('st1', 'LIGHTS OUT', 180, 560, 'dk', 120, 'within hours'),
    STK('st2', 'FUEL GONE', 200, 560, 'am', 120, 'backup generators stop'),
    STK('st3', 'GEARS WORN', 170, 560, 'dk', 120, 'the turbines stop'),
    STK('st4', '~100 YEARS', 170, 560, 'am', 120, 'solar lights'),
    STK('st5', 'BLUE GLOW', 200, 560, 'bl', 130, 'used nuclear fuel'),
    STK('st6', 'CENTURIES', 190, 560, 'bl', 130, 'with no one left to see it'),
    LAB('lhosp', 'hosp', 'hospital generator', -170, -130),
    LAB('lwind', 'wind', 'wind turbines', -170, -120),
    LAB('llamp', 'lamp', 'solar lamp', 160, -120),
    LAB('lpool', 'pool', 'spent fuel pool', -160, -150),
    '<div id="wipe"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const HOOK_A = [0, 1.55, 5.6, 0, 0.5, -6, 44], HOOK_B = [0.2, 1.5, 5.2, 0, 0.5, -6, 43];
  const HOST_A = [0.2, 1.55, 4.3, 0, 1.25, 0.2, 34], HOST_B = [-0.2, 1.5, 4.0, 0, 1.25, 0.2, 33];
  const LEO_A = [-0.9, 1.45, 2.9, -0.35, 1.3, 0.2, 30], LEO_B = [-0.8, 1.42, 2.65, -0.35, 1.3, 0.2, 29];
  shot(0, s(2), HOOK_A, HOOK_B, 'o');
  shot(s(2), s(3), [0.9, 2.0, -0.7, 1.2, -1.8, -14, 50], [1.0, 1.8, -1.4, 1.2, -1.9, -14, 48]);
  shot(s(3), s(4), LEO_A, LEO_B, 'o');
  shot(s(4), s(5), [-2.0, -0.7, -3.2, -4.5, -2.2, -10.8, 40], [-2.2, -0.9, -3.9, -4.5, -2.2, -10.8, 38]);
  shot(s(5), s(6), HOST_A, HOST_B, 'o');
  shot(s(6), s(7), [3.2, 1.3, 1.2, 11, 0.9, -12, 44], [3.6, 1.2, 0.4, 11, 0.9, -12, 42]);
  shot(s(7), s(8), LEO_B, LEO_A, 'o');
  shot(s(8), s(9), [-6.0, -0.4, -2.4, -8.4, -0.7, -6, 40], [-6.4, -0.55, -3.0, -8.4, -0.7, -6, 38]);
  shot(s(9), s(10), HOST_B, HOST_A, 'o');
  shot(s(10), s(11), [2.4, 0.2, -1.2, 5.0, -2.3, -7.6, 42], [2.9, -0.2, -2.2, 5.0, -2.3, -7.6, 40]);
  shot(s(11), s(12), LEO_A, LEO_B, 'o');
  shot(s(12), s(13), [3.3, -1.15, -3.9, 5.0, -2.95, -7.3, 44], [3.6, -1.35, -4.5, 5.0, -2.95, -7.3, 42]);
  shot(s(13), END + 0.004, [0, 1.3, 3.6, 0, 0.8, -6, 40], HOOK_A, 's');
  const R = s(13), ON = wd(13, 'Lights') + 0.05;
  add('lit', [0, 1], [wd(2, 'die') - 0.1, 1, 'l'], [wd(2, 'hours') + 0.9, 0.05, 'l'], [s(6), 0.0, 'l'], [ON - 0.01, 0, 'l'], [ON + 0.5, 1, 'l'], [END, 1]);
  add('gen', [0, 1], [wd(4, 'gone') - 0.01, 1, 'l'], [wd(4, 'gone'), 0, 'l'], [ON, 0, 'l'], [ON + 0.01, 1, 'l'], [END, 1]);
  add('puff', [0, 0], [s(4) - 0.1, 0, 'l'], [s(4) + 0.3, 1], [wd(4, 'gone'), 1, 'l'], [wd(4, 'gone') + 0.5, 0], [END, 0]);
  const W0 = wd(6, 'wear'), W1 = wd(6, 'out') + 0.5;
  add('wdist', [0, 0], [W0, 1.4 * W0, 'l'], [W1, 1.4 * W0 + 0.8, 'o'], [R, 1.4 * W0 + 0.8, 'l'], [END, 1.4 * W0 + 0.8 + 1.4 * (END - R), 'i']);
  add('spin', [0, 1], [wd(6, 'out') - 0.01, 1, 'l'], [wd(6, 'out'), 0, 'l'], [ON, 0, 'l'], [ON + 0.01, 1, 'l'], [END, 1]);
  add('vines', [0, 0], [wd(8, 'shine') - 0.1, 0, 'l'], [wd(8, 'century') + 0.5, 1, 's'], [R, 1, 'l'], [R + 0.8, 0], [END, 0]);
  add('lamp', [0, 1], [s(10) + 0.3, 1, 'l'], [s(10) + 0.31, 0, 'l'], [ON, 0, 'l'], [ON + 0.01, 1, 'l'], [END, 1]);
  add('glow', [0, 0.25], [wd(10, 'glow') - 0.1, 0.25, 'l'], [wd(10, 'glow') + 0.5, 1, 's'], [R + 0.4, 1, 'l'], [R + 1.2, 0.25], [END, 0.25]);
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('l_wow', [0, 0], [ON - 0.01, 0, 'l'], [ON, 1, 'l'], [ON + 0.85, 1, 'l'], [ON + 0.86, 0, 'l'], [END, 0]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // light-switch transition: click to black just before the cut, then the new shot flickers on
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach(t => {
    tl.fromTo('#wipe', { opacity: 0 }, { opacity: 1, duration: 0.05, immediateRender: false }, t - 0.1);
    tl.to('#wipe', { keyframes: [{ opacity: 0.2, duration: 0.05 }, { opacity: 0.75, duration: 0.05 }, { opacity: 0, duration: 0.14 }] }, t + 0.03);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.3);
  stk('#s1b', END - 1.05, END + 1, -3);
  let pv = 0;
  [[wd(2, 'hours'), 1], [wd(4, 'gone'), 2], [wd(6, 'years'), 3], [wd(8, 'century'), 4], [wd(12, 'centuries'), 5], [c.L13 + 0.4, 0]].forEach(([t, v]) => {
    tl.to('#v' + pv, { opacity: 0, duration: 0.08 }, t);
    tl.fromTo('#v' + v, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.28, ease: 'back.out(3)', immediateRender: false }, t);
    tl.fromTo('#tc', { scale: 1.1 }, { scale: 1, duration: 0.3, ease: 'back.out(3)', immediateRender: false }, t); pv = v; });
  stk('#st1', wd(2, 'hours') + 0.1, c.L3 - 0.1, -3);
  lab('#lhosp', c.L4 + 0.3, wd(4, 'gone') - 0.1);
  stk('#st2', wd(4, 'gone') - 0.03, c.L5 - 0.1, 3);
  lab('#lwind', c.L6 + 0.3, wd(6, 'out') - 0.1);
  stk('#st3', wd(6, 'out') - 0.05, c.L7 - 0.1, -3);
  lab('#llamp', c.L8 + 0.3, wd(8, 'century') - 0.1);
  stk('#st4', wd(8, 'century') - 0.05, c.L9 - 0.1, 3);
  lab('#lpool', c.L12 + 0.25, wd(12, 'blue') - 0.1);
  stk('#st5', wd(12, 'blue') - 0.05, wd(12, 'centuries') - 0.1, -3);
  stk('#st6', wd(12, 'centuries') - 0.05, c.L13 - 0.1, 3);
  flash(wd(13, 'Lights'), 0.3);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/lastlight/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='crickets', t=0, dur=c['end'], gain=0.04)]
    E += [dict(kind='powerdown', t=wd(2, 'die'), dur=1.6, gain=0.22)]
    E += [dict(kind='fridge', t=c['L4'], dur=wd(4, 'gone') - c['L4'], gain=0.1), dict(kind='powerdown', t=wd(4, 'gone'), dur=0.8, gain=0.16)]
    E += [dict(kind='wind', t=c['L6'], dur=c['L7'] - c['L6'], gain=0.1), dict(kind='tapestop', t=wd(6, 'wear'), dur=1.0, gain=0.14), dict(kind='creak', t=wd(6, 'out'), dur=0.7, gain=0.12)]
    E += [dict(kind='chime', t=wd(8, 'century'), gain=0.08)]
    E += [dict(kind='hum', t=wd(10, 'glow') - 0.1, dur=c['L11'] - wd(10, 'glow') + 0.2, gain=0.08), dict(kind='hum', t=c['L12'], dur=c['L13'] - c['L12'], gain=0.1), dict(kind='neon', t=wd(12, 'blue'), gain=0.08)]
    E += [dict(kind='switch', t=wd(13, 'Lights'), gain=0.32), dict(kind='chime', t=wd(13, 'Lights') + 0.1, gain=0.1), dict(kind='pop2', t=c['end'] - 1.05, gain=0.1)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='switch', t=c[k] - 0.1, gain=0.16))
    return E

SPEC = dict(
    slug='s2-lastlight', title="If Every Human Vanished, When Would the Last Light Go Out?", scene='scene.js',
    hot=['vanished', 'last', 'light', 'hours', 'fuel', 'gone', 'turbines', 'years', 'solar', 'century', 'glow', 'nuclear', 'waste', 'blue', 'centuries'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='nocturne', bpm=70, seed=19, lufs=-30.0, dips=[], fx=0.85),
)
