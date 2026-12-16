# "What If All of Earth's History Fit Into One Day?": a giant 24-hour clock on a dark stage, the eras pop up at their hours.
# New: the 'dawn' music bed, a clock-sweep wipe on every cut, clock-time stickers. Times from audio/words.json (~31.5 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#ffb15c}
.stk .in{background:#fff3d6;color:#2b2140}.stk .in.sun{background:#ff8a5c;color:#fff8ec}.stk .in.clk{background:#2b2140;color:#ffe7a0;font-variant-numeric:tabular-nums}.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#5fd3b8}#nn{background:#ff8ab8}
#bgw{background:radial-gradient(ellipse 80% 55% at 50% 40%,#3a2a4a 0%,#1d1428 60%,#0e0a16 100%)}
#bgdots .d{opacity:.25}
#leak{background:radial-gradient(ellipse 60% 40% at 15% 10%,rgba(255,170,90,.35),transparent 70%),radial-gradient(ellipse 50% 35% at 90% 90%,rgba(120,120,255,.25),transparent 70%)}
#vig{background:radial-gradient(ellipse 80% 64% at 50% 44%,transparent 55%,rgba(10,5,20,.6) 100%)}
#wipe{position:absolute;left:0;top:0;width:1080px;height:1920px;background:#1b1430;opacity:0;--a:0deg;
  -webkit-mask:conic-gradient(from 0deg at 50% 50%,transparent var(--a),#000 var(--a));mask:conic-gradient(from 0deg at 50% 50%,transparent var(--a),#000 var(--a))}
'''

CLOCKS = [('c0', '00:00', 'Earth forms', 'midnight'), ('c1', '04:00', 'first life', 'four'), ('c2', '12:00', 'oxygen', 'noon'),
          ('c3', '20:00', 'first animals', 'eight'), ('c4', '22:46', 'dinosaurs arrive', 'quarter'), ('c5', '23:40', 'dinosaurs gone', 'twenty'),
          ('c6', '23:59:54', 'humans', 'six'), ('c7', '23:59:59.9', 'all written history', 'tenth')]

HTML = '\n'.join([
    STK('s1', "WHAT IF EARTH'S HISTORY<br>WAS ONE DAY?", 85, 160, 'sun', 64, '4.5 billion years = 24 hours'),
    STK('s1b', "WHAT IF EARTH'S HISTORY<br>WAS ONE DAY?", 85, 160, 'sun', 64, '4.5 billion years = 24 hours'),
] + [STK(i, tm, 250 if len(tm) < 9 else 170, 200, 'clk', 120 if len(tm) < 9 else 96, lab) for i, tm, lab, _ in CLOCKS] + [
    LAB('lcells', 'cells', 'tiny cells', 160, -170),
    LAB('lhuman', 'human', 'us', 140, -200),
    '<div id="wipe"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const WIDE_A = [0, 8.0, 10.6, 0, -0.2, 0.4, 44], WIDE_B = [0, 7.6, 10.0, 0, -0.2, 0.4, 43];
  const TOP_A = [0, 11.5, 3.6, 0, 0, 0.2, 44], TOP_B = [0, 10.6, 3.2, 0, 0, 0.15, 43];
  const HOST_A = [0.15, 1.6, 10.4, 0, 1.0, 3.35, 30], HOST_B = [-0.15, 1.55, 9.9, 0, 1.0, 3.35, 29];
  shot(0, s(2), WIDE_A, WIDE_B, 'o');
  shot(s(2), s(3), TOP_A, TOP_B);
  shot(s(3), s(4), HOST_A, HOST_B, 'o');
  shot(s(4), s(5), [3.4, 2.6, 0.9, 1.6, 0.1, -1.1, 34], [3.0, 2.3, 0.6, 1.6, 0.1, -1.1, 33]);
  shot(s(5), s(6), HOST_B, HOST_A, 'o');
  shot(s(6), s(7), TOP_A, TOP_B);
  shot(s(7), s(8), HOST_A, HOST_B, 'o');
  shot(s(8), s(9), [-3.4, 2.0, 0.5, -0.42, 0.55, -1.96, 34], [-3.1, 1.85, 0.2, -0.42, 0.55, -1.96, 33]);
  shot(s(9), s(10), HOST_B, HOST_A, 'o');
  shot(s(10), s(11), [0.55, 0.8, -4.1, 0, 0.14, -2.45, 30], [0.4, 0.7, -3.8, 0, 0.14, -2.45, 28]);
  shot(s(11), s(12), HOST_A, HOST_B, 'o');
  shot(s(12), s(13), [0.3, 0.55, -3.5, 0, 0.1, -2.45, 26], [0.18, 0.42, -3.2, 0, 0.08, -2.45, 22]);
  shot(s(13), END + 0.004, [0, 8.6, 11.4, 0, -0.2, 0.4, 45], WIDE_A, 's');
  // the hour hand, line by line; "Run it again" spins it back to midnight
  add('hour', [0, 0], [wd(2, 'midnight') - 0.05, 0, 'l'], [wd(2, 'midnight') + 0.25, 0.12],
      [s(4), 0.12, 'l'], [wd(4, 'four') + 0.35, 3.75],
      [wd(6, 'Around') - 0.1, 3.75, 'l'], [wd(6, 'noon') + 0.25, 12.1], [wd(6, 'animals') - 0.1, 12.1, 'l'], [wd(6, 'eight') + 0.2, 20.3],
      [wd(8, 'About') - 0.05, 20.3, 'l'], [wd(8, 'eleven'), 22.77], [wd(8, 'gone') - 0.2, 22.77, 'l'], [wd(8, 'twenty') + 0.05, 23.67],
      [wd(10, 'Humans') - 0.05, 23.67, 'l'], [wd(10, 'six') + 0.3, 23.9984], [wd(12, 'last') - 0.3, 23.9984, 'l'], [wd(12, 'tenth') + 0.3, 24.0],
      [s(13) + 0.25, 24.0, 'l'], [s(13) + 1.25, 0, 'i'], [END, 0]);
  add('meteor', [0, wd(8, 'twenty') + 0.05], [END, wd(8, 'twenty') + 0.05]);
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('l_wow', [0, 0], [wd(10, 'six') - 0.01, 0, 'l'], [wd(10, 'six'), 1, 'l'], [c.E11 + 0.2, 1, 'l'], [c.E11 + 0.21, 0, 'l']);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // clock-sweep wipe: each cut is revealed by a hand sweeping round the frame
  const wipe = document.getElementById('wipe');
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach(t => {
    const o = { a: 0 };
    tl.set(wipe, { opacity: 1 }, t); tl.set(wipe, { opacity: 0 }, t + 0.34);
    tl.fromTo(o, { a: 0 }, { a: 360, duration: 0.32, ease: 'power2.inOut', immediateRender: false, onUpdate: () => wipe.style.setProperty('--a', o.a + 'deg') }, t);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.12);
  stk('#s1b', END - 1.05, END + 1, -3);
  const CL = [['#c0', wd(2, 'midnight')], ['#c1', wd(4, 'four')], ['#c2', wd(6, 'noon')], ['#c3', wd(6, 'eight')], ['#c4', wd(8, 'quarter')], ['#c5', wd(8, 'twenty')], ['#c6', wd(10, 'six')], ['#c7', wd(12, 'tenth')]];
  CL.forEach(([id, t], i) => { const nxt = i + 1 < CL.length ? Math.min(CL[i + 1][1] - 0.1, t + 3.2) : c.L13 - 0.1; stk(id, t - 0.05, nxt, i % 2 ? 3 : -3); });
  lab('#lcells', wd(4, 'tiny') - 0.05, c.L5 - 0.1);
  lab('#lhuman', wd(10, 'six') + 0.3, c.L11 - 0.1);
  flash(wd(8, 'twenty') + 0.05, 0.45); shake(wd(8, 'twenty') + 0.05, 22, 0.4);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/lifeday/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='chimeclock', t=wd(2, 'midnight'), gain=0.16), dict(kind='rumble', t=wd(2, 'midnight') + 0.1, dur=1.0, gain=0.08)]
    E += [dict(kind='ratchet', t=wd(4, 'four') - 0.4, dur=0.7, gain=0.12), dict(kind='bubble', t=wd(4, 'tiny'), gain=0.14), dict(kind='bubble', t=wd(4, 'cells'), gain=0.12, f0=700)]
    E += [dict(kind='ratchet', t=wd(6, 'noon') - 0.4, dur=0.6, gain=0.12)] + [dict(kind='bubble', t=wd(6, 'noon') + 0.12 * k, gain=0.06, f0=500 + 60 * k) for k in range(5)]
    E += [dict(kind='ratchet', t=wd(6, 'eight') - 0.9, dur=1.0, gain=0.12), dict(kind='splash', t=wd(6, 'eight') + 0.2, gain=0.15)]
    E += [dict(kind='ratchet', t=wd(8, 'quarter') - 0.3, dur=0.6, gain=0.1), dict(kind='roar', t=wd(8, 'eleven'), gain=0.1)]
    E += [dict(kind='swish', t=wd(8, 'twenty') - 0.45, dur=0.5, gain=0.25), dict(kind='impact', t=wd(8, 'twenty') + 0.05, gain=0.3), dict(kind='rumble', t=wd(8, 'twenty') + 0.08, dur=1.4, gain=0.14)]
    E += [dict(kind='tick', t=wd(10, 'six') + 0.2 * k, gain=0.07) for k in range(6)] + [dict(kind='chime', t=wd(10, 'six') + 0.3, gain=0.1)]
    E += [dict(kind='tick', t=wd(12, 'tenth') + 0.1, gain=0.09), dict(kind='chimeclock', t=wd(12, 'second') + 0.1, gain=0.12)]
    E += [dict(kind='ratchet', t=c['L13'] + 0.2, dur=1.1, gain=0.18), dict(kind='pop2', t=c['end'] - 1.05, gain=0.12)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='swish', t=c[k] - 0.05, dur=0.32, gain=0.12))
    return E

SPEC = dict(
    slug='s2-lifeday', title="What If Earth's History Was One Day?", scene='scene.js',
    hot=['history', 'day', 'midnight', 'life', 'four', 'oxygen', 'noon', 'eight', 'dinosaurs', 'eleven', 'twelve', 'six', 'seconds', 'tenth', 'second'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='dawn', bpm=96, seed=81, lufs=-30.0, dips=[(19.62, 20.3)], fx=0.85),
)
