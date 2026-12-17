# "What If a Magnitude 15 Earthquake Hit?": earthquake lab with a giant magnitude dial, seismograph, hologram Earth.
# New: 'tremor' taiko bed, rock-strata halves slamming shut like a fault on each cut, gong / grind SFX.
# Facts: USGS (32x energy per step, 9.5 Chile 1960, no fault long enough for M10); Sumatra 2004 shook the whole planet.
def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

STRATA = ('repeating-linear-gradient(180deg,#8a6a4a 0 70px,#a8804e 70px 150px,#6a4a34 150px 190px,#c09868 190px 260px,#7a5a3e 260px 330px)')
CSS = '''
.cg span .mk{background:#e8352e;color:#fff}
.stk .in{background:#fffaf0;color:#2b2140}.stk .in.rd{background:#e8352e;color:#fff}.stk .in.ylw{background:#ffd34d;color:#2b2140}
.stk .in.dk{background:#2b2140;color:#ffd34d}.stk .in.gn{background:#5fb85a;color:#fff}
.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#e8352e;color:#fff}#nn{background:#5fb85a;color:#fff}
#bgw{background:linear-gradient(180deg,#f6e8d0 0%,#efdcbc 100%)}
#bgdots .d{opacity:.08}
#leak{background:radial-gradient(ellipse 55% 35% at 15% 8%,rgba(255,240,200,.5),transparent 70%)}
#vig{background:radial-gradient(ellipse 85% 70% at 50% 45%,transparent 60%,rgba(60,30,10,.35) 100%)}
#wl,#wr{position:absolute;top:0;width:640px;height:1920px;background:STRATA}
#wl{left:0;transform:translateX(-680px);clip-path:polygon(0 0,100% 0,88% 7%,99% 15%,86% 24%,97% 33%,84% 43%,96% 54%,87% 64%,99% 74%,85% 86%,96% 100%,0 100%)}
#wr{left:440px;transform:translateX(680px);clip-path:polygon(0 0,100% 0,100% 100%,22% 100%,6% 86%,20% 74%,8% 64%,17% 54%,5% 43%,18% 33%,7% 24%,20% 15%,9% 7%,24% 0)}
'''.replace('STRATA', STRATA)

HTML = '\n'.join([
    STK('s1', "WHAT IF A MAGNITUDE 15<br>EARTHQUAKE HIT EARTH?", 60, 160, 'rd', 62, 'the scale goes way past 10'),
    STK('s1b', "WHAT IF A MAGNITUDE 15<br>EARTHQUAKE HIT EARTH?", 60, 160, 'rd', 62, 'the scale goes way past 10'),
    STK('st1', '9.5', 330, 230, 'ylw', 170, 'Chile, 1960: biggest ever'),
    STK('st2', 'x32', 320, 230, 'rd', 170, 'more energy every step'),
    STK('st3', '200 MILLION x', 90, 230, 'dk', 104, 'the Chile quake'),
    STK('st4', '1,000s x', 230, 230, 'rd', 140, 'the dinosaur asteroid'),
    STK('st5', 'WHOLE PLANET', 130, 230, 'ylw', 112, 'shook in 2004 (Sumatra)'),
    STK('st6', 'NO FAULT', 230, 230, 'dk', 130, 'is long enough for a 10'),
    STK('st7', 'RARE', 340, 230, 'gn', 150, 'only a handful of 9s since 1900'),
    LAB('lchile', 'chile', 'Chile', 160, -110),
    LAB('lsum', 'sumatra', 'Sumatra', 160, -120),
    LAB('last', 'ast', 'dinosaur asteroid', 150, 150),
    '<div id="wl"></div><div id="wr"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const HOOK_A = [0, 2.45, 6.9, 0, 2.4, -1, 46], HOOK_B = [0.15, 2.4, 6.5, 0, 2.38, -1, 45];
  const HOST_A = [0.15, 1.6, 5.5, 0, 1.2, 0.35, 34], HOST_B = [-0.15, 1.55, 5.2, 0, 1.2, 0.35, 33];
  const LEO_A = [-1.5, 1.55, 3.9, -0.5, 1.2, 0.35, 34], LEO_B = [-1.4, 1.52, 3.6, -0.5, 1.2, 0.35, 33];
  const GLB_A = [1.5, 2.15, 2.9, 2.3, 1.75, -0.9, 40], GLB_B = [1.55, 2.1, 2.6, 2.3, 1.75, -0.9, 39];
  shot(0, s(2), HOOK_A, HOOK_B, 'o');
  shot(s(2), wd(2, 'Chile') - 0.25, [0.6, 3.3, 3.6, 0.8, 3.3, -2.5, 46], [0.75, 3.3, 3.3, 0.9, 3.3, -2.5, 45]);
  shot(wd(2, 'Chile') - 0.25, s(3), GLB_A, GLB_B);
  shot(s(3), s(4), LEO_A, LEO_B, 'o');
  shot(s(4), s(5), [0.6, 0.9, 4.4, 1.5, 0.45, 2.0, 46], [-0.2, 2.4, 6.8, 3.6, 1.2, 1.6, 52], 'i');
  shot(s(5), s(6), LEO_B, LEO_A, 'o');
  shot(s(6), s(7), [0.2, 2.3, 7.4, 4.0, 1.6, 1.6, 50], [0.4, 2.3, 7.0, 4.0, 1.7, 1.6, 48]);
  shot(s(7), s(8), LEO_A, LEO_B, 'o');
  shot(s(8), s(9), GLB_A, GLB_B);
  shot(s(9), s(10), HOST_A, HOST_B, 'o');
  shot(s(10), wd(10, 'Even'), GLB_B, GLB_A);
  shot(wd(10, 'Even'), s(11), [0.5, 3.4, 4.4, 0.5, 3.4, -2.5, 44], [0.55, 3.4, 4.1, 0.55, 3.4, -2.5, 43]);
  shot(s(11), s(12), LEO_B, LEO_A, 'o');
  shot(s(12), s(13), [0, 2.6, 5.4, 0, 2.6, -1.5, 44], [0.1, 2.55, 5.0, 0, 2.6, -1.5, 43]);
  shot(s(13), END + 0.004, [0, 2.2, 5.0, 0, 2.2, -1, 42], HOOK_A, 's');
  const R = s(13), IM = wd(13, 'imagine');
  add('mag', [0, 15], [s(2), 15, 'l'], [wd(2, 'nine') + 0.3, 9.5, 's'], [wd(4, 'Fifteen') - 0.1, 9.5, 'l'], [wd(4, 'Fifteen') + 0.6, 15, 'o'],
      [wd(10, 'ten') - 0.1, 15, 'l'], [wd(10, 'ten') + 0.4, 10, 's'], [wd(12, 'Nines') - 0.1, 10, 'l'], [wd(12, 'Nines') + 0.4, 9, 's'], [IM - 0.1, 9, 'l'], [IM + 0.6, 15, 'o'], [END, 15]);
  add('shake', [0, 1], [s(2) - 0.1, 1], [s(2) + 0.2, 0], [wd(4, 'Fifteen') - 0.05, 0, 'l'], [wd(4, 'Fifteen') + 0.1, 0.8], [s(5) + 0.4, 0.8], [s(6), 0],
      [wd(8, 'vibrate') - 0.1, 0, 'l'], [wd(8, 'vibrate') + 0.2, 0.45], [s(9), 0.45], [s(9) + 0.3, 0], [IM - 0.1, 0, 'l'], [IM + 0.3, 1], [END, 1]);
  add('trace', [0, 1], [s(2) - 0.1, 1], [s(2) + 0.2, 0.12], [wd(4, 'Fifteen') - 0.05, 0.12, 'l'], [wd(4, 'Fifteen') + 0.1, 0.9], [s(6), 0.15],
      [wd(8, 'vibrate'), 0.15, 'l'], [wd(8, 'vibrate') + 0.2, 0.6], [s(9) + 0.3, 0.12], [IM - 0.1, 0.12, 'l'], [IM + 0.3, 1], [END, 1]);
  add('pchile', [0, 0], [wd(2, 'Chile') - 0.15, 0, 'l'], [wd(2, 'Chile') + 0.3, 1, 'b'], [s(8) - 0.01, 1, 'l'], [s(8), 0, 'l'], [END, 0]);
  add('psum', [0, 0], [wd(8, 'Sumatra') - 0.15, 0, 'l'], [wd(8, 'Sumatra') + 0.3, 1, 'b'], [s(10) - 0.01, 1, 'l'], [s(10), 0, 'l'], [END, 0]);
  add('vib', [0, 0], [wd(8, 'vibrate') - 0.1, 0, 'l'], [wd(8, 'vibrate') + 0.3, 1], [s(9) + 0.2, 1], [s(9) + 0.8, 0], [END, 0]);
  add('erot', [0, 0.6], [s(2), 0.6, 'l'], [wd(2, 'Chile') - 0.25, -0.46, 's'], [s(8), -0.46, 'l'], [wd(8, 'Sumatra'), 2.69, 's'], [R, 2.69, 'l'], [R + 1.0, 0.6], [END, 0.6]);
  add('fault', [0, 0], [wd(10, 'fault') - 0.1, 0, 'l'], [wd(10, 'enough') + 0.3, 1, 's'], [s(11), 1], [s(11) + 0.01, 0, 'l'], [END, 0]);
  add('xmark', [0, 0], [wd(10, 'ten') + 0.25, 0, 'l'], [wd(10, 'ten') + 0.6, 1, 'b'], [R - 0.01, 1, 'l'], [R, 0, 'l'], [END, 0]);
  add('blocks', [0, 0], [wd(4, 'step') - 0.1, 0, 'l'], [wd(4, 'Chile') + 0.2, 1, 'l'], [s(7) - 0.01, 1, 'l'], [s(7), 0, 'l'], [END, 0]);
  add('ast', [0, 0], [wd(6, 'asteroid') - 0.2, 0, 'l'], [wd(6, 'asteroid') + 0.3, 1, 'b'], [s(7) - 0.01, 1, 'l'], [s(7), 0, 'l'], [END, 0]);
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('a_point', [0, 0], [wd(2, 'Chile') - 0.3, 0], [wd(2, 'Chile'), 1], [c.E2, 1], [c.E2 + 0.3, 0], [wd(8, 'Sumatra') - 0.3, 0], [wd(8, 'Sumatra'), 1], [c.E8, 1], [c.E8 + 0.3, 0], [END, 0]);
  add('a_wall', [0, 0], [wd(12, 'Nines') - 0.3, 0], [wd(12, 'Nines'), 1], [c.E12, 1], [c.E12 + 0.3, 0], [END, 0]);
  add('l_wow', [0, 0], [s(5) - 0.01, 0, 'l'], [s(5), 1, 'l'], [c.E5 + 0.2, 1, 'l'], [c.E5 + 0.21, 0, 'l'], [END, 0]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // fault-slam transition: two halves of layered rock slam shut over the cut, then grind back open
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, wd(10, 'Even'), c.L11, c.L12, c.L13].forEach(t => {
    tl.fromTo('#wl', { x: -680 }, { x: 0, duration: 0.16, ease: 'power3.in', immediateRender: false }, t - 0.19);
    tl.fromTo('#wr', { x: 680 }, { x: 0, duration: 0.16, ease: 'power3.in', immediateRender: false }, t - 0.19);
    tl.to('#wl', { x: -680, duration: 0.22, ease: 'power2.out' }, t + 0.04);
    tl.to('#wr', { x: 680, duration: 0.22, ease: 'power2.out' }, t + 0.04);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.3);
  stk('#s1b', END - 1.05, END + 1, -3);
  stk('#st1', wd(2, 'nine') - 0.05, c.L3 - 0.1, -3);
  lab('#lchile', wd(2, 'Chile') + 0.2, c.L3 - 0.15);
  stk('#st2', wd(4, 'thirty') - 0.05, wd(4, 'Fifteen') - 0.1, 3);
  stk('#st3', wd(4, 'hundred') - 0.05, c.L5 + 0.7, -3);
  lab('#last', wd(6, 'asteroid') + 0.2, c.L7 - 0.15);
  stk('#st4', wd(6, 'Thousands') - 0.05, c.L7 - 0.1, 3);
  lab('#lsum', wd(8, 'Sumatra') + 0.2, wd(8, 'vibrate') - 0.1);
  stk('#st5', wd(8, 'vibrate') - 0.05, c.L9 - 0.1, -3);
  stk('#st6', wd(10, 'fault') - 0.05, wd(10, 'Even') - 0.12, 3);
  stk('#st7', wd(12, 'rarely') - 0.05, c.L13 - 0.1, -4);
  shake(0.3, 10, 0.6); shake(wd(4, 'Fifteen'), 18, 0.6); shake(wd(8, 'vibrate'), 10, 0.5); shake(wd(13, 'imagine'), 16, 0.6);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/quake/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='rumble', t=0, dur=2.6, gain=0.18), dict(kind='scribble', t=0.1, gain=0.08)]
    E += [dict(kind='tick', t=wd(2, 'nine') + 0.1 * k, gain=0.06) for k in range(4)] + [dict(kind='bubble', t=wd(2, 'Chile'), gain=0.12)]
    E += [dict(kind='block', t=wd(4, 'step') + 0.5 * k, gain=0.12, f=700 + 120 * k) for k in range(6)]
    E += [dict(kind='rumble', t=wd(4, 'Fifteen'), dur=2.4, gain=0.22), dict(kind='crack', t=wd(4, 'Fifteen') + 0.05, gain=0.2)]
    E += [dict(kind='impact', t=wd(6, 'asteroid'), gain=0.26), dict(kind='whistle', t=wd(6, 'asteroid') - 0.5, gain=0.08)]
    E += [dict(kind='gong', t=wd(8, 'vibrate'), dur=2.6, gain=0.22)]
    E += [dict(kind='grind', t=wd(10, 'fault') - 0.1, dur=1.4, gain=0.16), dict(kind='stamp', t=wd(10, 'ten') + 0.3, gain=0.22)]
    E += [dict(kind='chime', t=wd(12, 'rarely'), gain=0.08), dict(kind='rumble', t=wd(13, 'imagine'), dur=1.6, gain=0.2), dict(kind='pop2', t=c['end'] - 1.05, gain=0.1)]
    for t in (c['L2'], c['L3'], c['L4'], c['L5'], c['L6'], c['L7'], c['L8'], c['L9'], c['L10'], wd(10, 'Even'), c['L11'], c['L12'], c['L13']):
        E.append(dict(kind='thump', t=t - 0.04, gain=0.12)); E.append(dict(kind='grind', t=t + 0.04, dur=0.25, gain=0.07))
    return E

SPEC = dict(
    slug='s2-quake', title="What If a Magnitude 15 Earthquake Hit?", scene='scene.js',
    hot=['magnitude', 'fifteen', 'nine', 'five', 'chile', 'thirty-', 'energy', 'hundred', 'million', 'thousands', 'asteroid', 'sumatra', 'vibrate', 'fault', 'ten', 'nines', 'rarely'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='tremor', bpm=100, seed=404, lufs=-30.0, dips=[], fx=0.85),
)
