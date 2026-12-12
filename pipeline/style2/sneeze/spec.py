# "Holding In a Sneeze Tore His Throat": night-library world. Times from audio/words.json (36.6 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#ffc46b}
.stk .in{background:#ffc46b}.stk .in.green{background:#5fd39a}.stk .in.cream{background:#fff1d6}
#you{background:#ffc46b}
#leak{background:radial-gradient(ellipse 55% 40% at 70% 40%,rgba(255,190,110,.45),transparent 70%),radial-gradient(ellipse 50% 35% at 10% 10%,rgba(120,150,255,.3),transparent 70%)}
#vig{background:radial-gradient(ellipse 76% 60% at 50% 44%,transparent 55%,rgba(10,15,40,.55) 100%)}
#page{position:absolute;left:0;top:0;width:1080px;height:1920px;background:repeating-linear-gradient(180deg,#fbf3e2 0 58px,#e9dcc2 58px 61px);border-right:10px solid #c8b48e;box-shadow:inset -60px 0 90px rgba(80,50,20,.25)}
#page b{position:absolute;left:90px;top:0;bottom:0;width:6px;background:#ff9fbf;opacity:.6}
.burst{position:absolute;opacity:0}
'''

POP = '''<div class="burst" id="pop" style="left:560px;top:250px"><svg width="440" height="380" viewBox="-220 -190 440 380">
<polygon points="0,-180 40,-70 150,-140 90,-30 210,0 90,40 150,140 30,80 0,185 -40,80 -150,150 -90,40 -215,0 -90,-35 -150,-140 -40,-70" fill="#ffd34d" stroke="#2b2140" stroke-width="10" stroke-linejoin="round"/>
<text x="0" y="34" text-anchor="middle" font-size="112" font-weight="900" fill="#e8573f" stroke="#2b2140" stroke-width="5" font-family="Rubik">POP!</text></svg></div>'''

CAL = '''<div class="pan" id="cal" style="left:280px;top:220px"><div class="card" style="width:520px;height:600px;background:#fff">
<svg width="520" height="600" viewBox="0 0 520 600"><rect x="0" y="0" width="520" height="150" fill="#e8573f"/>
<circle cx="130" cy="20" r="16" fill="#2b2140"/><circle cx="390" cy="20" r="16" fill="#2b2140"/>
<text x="260" y="108" text-anchor="middle" font-size="64" font-weight="900" fill="#fff">FED BY TUBE</text>
<text x="260" y="420" text-anchor="middle" font-size="260" font-weight="900" fill="#2b2140"><tspan id="calN">1</tspan></text>
<text x="260" y="530" text-anchor="middle" font-size="60" font-weight="900" fill="#e8573f">DAYS</text></svg></div></div>'''

P11 = '''<div class="pan" id="p11" style="left:130px;top:200px"><div class="card" style="width:820px;height:660px;background:#fff8ee">
<svg width="820" height="660" viewBox="0 0 820 660">
<text x="410" y="96" text-anchor="middle" font-size="62" font-weight="900" fill="#2b2140">DON'T BLOCK BOTH</text>
<circle cx="410" cy="360" r="190" fill="#ffd9a8" stroke="#2b2140" stroke-width="10"/>
<path d="M330 300 q22 -18 44 0 M446 300 q22 -18 44 0" class="ink" style="stroke-width:10"/>
<rect x="370" y="330" width="80" height="60" rx="28" fill="#d8a27a" stroke="#2b2140" stroke-width="8"/><text x="410" y="372" text-anchor="middle" font-size="30" font-weight="900" fill="#2b2140">NOSE</text>
<rect x="330" y="420" width="160" height="64" rx="30" fill="#d8a27a" stroke="#2b2140" stroke-width="8"/><text x="410" y="463" text-anchor="middle" font-size="30" font-weight="900" fill="#2b2140">MOUTH</text>
<g id="bigx"><path d="M230 180 L590 540 M590 180 L230 540" stroke="#2b2140" stroke-width="58" stroke-linecap="round"/><path d="M230 180 L590 540 M590 180 L230 540" stroke="#ff4a3d" stroke-width="38" stroke-linecap="round"/></g></svg></div></div>'''

HTML = '\n'.join([
    STK('s1', 'HELD-IN SNEEZE', 140, 250, '', 84, 'tore his throat'), STK('s1b', 'HELD-IN SNEEZE', 140, 250, '', 84, 'tore his throat'),
    STK('s2', '?!', 600, 330, 'cream', 130), STK('s9', '?!', 600, 330, 'cream', 130),
    LAB('lnose', 'nose', 'nose', 160, -260), LAB('lmouth', 'mouth', 'mouth', 170, 220),
    LAB('lpress', 'throat', 'pressure', 150, -300),
    POP,
    LAB('ltear', 'tear', 'back of the throat', 130, -360),
    STK('c1', 'crackle', 640, 520, 'cream', 52), STK('c2', 'crackle', 110, 760, 'cream', 52), STK('c3', 'crackle', 600, 1000, 'cream', 52),
    LAB('lribs', 'chest', 'down to the ribs', 120, 300),
    CAL,
    STK('s11', 'VERY RARE', 330, 250, 'green', 88), P11,
    STK('s12', 'INTO YOUR ELBOW', 120, 260, 'green', 84),
    '<div id="page"><b></b></div>',
])

KEYS = r'''
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const far = (c, k) => [c[3] + (c[0] - c[3]) * k, c[4] + (c[1] - c[4]) * k, c[5] + (c[2] - c[5]) * k, c[3], c[4], c[5], c[6]];
  const HERO_A = far([-0.75, 1.5, 2.6, 0, 1.33, 0.08, 30], 1.4), HERO_B = far([-0.6, 1.47, 2.2, 0, 1.35, 0.08, 29], 1.45);
  const XF_A = far([-0.45, 1.35, 2.5, 0, 1.22, 0.08, 30], 1.45), XF_B = far([-0.38, 1.32, 2.2, 0, 1.22, 0.08, 29], 1.5);
  const XS_A = far([-2.3, 1.5, 0.55, 0, 1.33, 0.02, 26], 1.4), XS_B = far([-2.0, 1.45, 0.45, 0, 1.33, 0.02, 25], 1.45);
  const MED_A = far([-1.0, 1.55, 3.0, 0, 1.22, 0.15, 32], 1.2), MED_B = far([-0.85, 1.5, 2.6, 0, 1.24, 0.15, 31], 1.25);
  shot(0, 3.2, HERO_A, HERO_B, 'o');
  shot(3.2, 4.5, far([0.55, 1.55, -0.95, 1.15, 1.42, 1.25, 30], 1.5), far([0.65, 1.52, -0.6, 1.15, 1.42, 1.25, 29], 1.6), 'o');
  shot(4.5, 7.8, MED_A, MED_B);
  shot(7.8, 12.1, XF_A, XF_B);
  shot(12.1, 14.5, XS_A, XS_B);
  shot(14.5, 16.15, far([-1.6, 1.42, 1.35, 0, 1.3, 0.05, 27], 1.4), far([-1.45, 1.4, 1.2, 0, 1.3, 0.05, 25], 1.45), 'o');
  shot(16.15, 18.2, XS_B, far([-1.8, 1.42, 0.2, 0, 1.3, 0.0, 24], 1.45));
  shot(18.2, 23.35, far([-0.5, 1.45, 2.6, 0, 1.15, 0.06, 30], 1.4), far([-0.42, 1.25, 2.3, 0, 1.08, 0.06, 30], 1.45));
  shot(23.35, 24.45, far([2.4, 1.65, -0.2, 1.15, 1.42, 1.25, 29], 1.5), far([2.25, 1.6, -0.05, 1.15, 1.42, 1.25, 28], 1.55), 'o');
  shot(24.45, 27.3, XS_A, far([-2.1, 1.35, 0.9, 0, 1.2, 0.05, 30], 1.3));
  shot(27.3, 32.3, [2.8, 2.4, 4.4, -0.2, 1.1, -0.3, 38], [2.3, 2.2, 3.9, -0.3, 1.1, -0.4, 37]);
  shot(32.3, 35.8, MED_B, MED_A);
  shot(35.8, END + 0.004, far([-0.55, 1.45, 2.0, 0, 1.35, 0.08, 28], 1.4), HERO_A, 's');
  const seg = (p, pairs) => { pairs.forEach(([t, v]) => add(p, [t - 0.002, (K[p] && K[p].length ? K[p][K[p].length - 1][1] : 0), 'l'], [t, v, 'l'])); };
  // hook state (frame 0 and the loop end): nose pinched, mouth covered, cheeks puffed, throat x-ray with pressure
  const HOOK = [['pinch', 1], ['pinchM', 1], ['puff', 1], ['pre', 1], ['xrayH', 1], ['press', 0.8], ['blocked', 1], ['tear', 0.3]];
  HOOK.forEach(([p, v]) => seg(p, [[0, v], [3.2, 0], [35.8, v]]));
  add('tear', [1.77, 0.3, 'l'], [1.85, 1, 'o'], [3.19, 1, 'l']);
  pulse('tflash', 1.79, 0.4);
  // build-up (S3)
  add('pre', [4.6, 0, 'l'], [5.1, 1, 's'], [7.79, 1, 'l']); add('pinch', [5.2, 0, 'l'], [5.45, 1, 'o'], [7.79, 1, 'l']);
  add('pinchM', [6.38, 0, 'l'], [6.62, 1, 'o'], [7.79, 1, 'l']); add('puff', [6.6, 0, 'l'], [7.4, 1, 'o'], [7.79, 1, 'l']);
  add('blocked', [7.15, 0, 'l'], [7.4, 1, 'b'], [14.49, 1, 'l'], [14.5, 0, 'l']);
  // x-ray front: lungs burst, air rushes up, gets stuck
  seg('xray', [[0, 0], [7.8, 1], [23.35, 0], [24.45, 1], [27.3, 0]]);
  add('xrayH', [12.098, 0, 'l'], [12.1, 1, 'l'], [18.198, 1, 'l'], [18.2, 0, 'l'], [24.448, 0, 'l'], [24.45, 1, 'l'], [27.298, 1, 'l'], [27.3, 0, 'l']);
  add('burst', [0, 0], [8.6, 0, 'l'], [8.75, 1, 'o'], [9.6, 0.6], [12.1, 0.6], [12.102, 0, 'l']);
  add('airflow', [0, 0], [8.9, 0, 'l'], [9.1, 1], [12.09, 1, 'l'], [12.1, 0, 'l']); seg('crowd', [[0, 0], [11.15, 1], [12.1, 0]]);
  add('press', [12.298, 0, 'l'], [12.3, 0.3, 'l'], [14.2, 1, 's'], [16.14, 1, 'l'], [16.15, 0.5, 'l'], [18.2, 0.3], [18.202, 0, 'l']);
  add('pinch', [8.0, 1], [14.49, 1, 'l']); add('pinchM', [8.0, 1], [14.49, 1, 'l']); add('puff', [8.0, 1], [14.49, 1, 'l']); add('pre', [8.0, 1], [14.49, 1, 'l']);
  add('pinch', [14.5, 1, 'l'], [15.1, 1, 'l'], [15.4, 0, 's']); add('pinchM', [14.5, 1, 'l'], [15.1, 1, 'l'], [15.4, 0, 's']); add('puff', [14.5, 1, 'l'], [15.0, 0, 'o']); add('pre', [14.5, 1, 'l'], [15.3, 0, 's']);
  add('jolt', [0, 0], [14.95, 0, 'l'], [15.05, 1, 'o'], [15.5, 0, 's']); pulse('tflash', 14.97, 0.45);
  add('tear', [14.96, 0, 'l'], [14.98, 1, 'l'], [24.44, 1, 'l'], [24.45, 1, 'l']);
  add('leak', [0, 0], [18.4, 0, 'l'], [22.8, 1, 's'], [24.44, 1, 'l'], [24.45, 0.4, 'l'], [27.3, 0.2], [27.302, 0, 'l']);
  add('ftube', [0, 0], [24.9, 0, 'l'], [25.6, 1, 's'], [27.29, 1, 'l'], [27.3, 0, 'l']); add('heal', [0, 0], [25.8, 0, 'l'], [27.2, 1, 's'], [35.79, 1, 'l'], [35.8, 0, 'l']);
  seg('gWide', [[0, 0], [3.3, 1], [4.5, 0], [23.4, 1], [24.45, 0]]);
  add('shh', [0, 0], [28.4, 0, 'l'], [28.7, 1, 'o'], [29.5, 1], [29.9, 0]);
  add('pre', [32.6, 0, 'l'], [33.5, 1, 's'], [34.5, 1, 'l'], [34.9, 0, 's']); add('elbow', [0, 0], [34.1, 0, 'l'], [34.45, 1, 'o'], [35.4, 1], [35.79, 0.2, 'l'], [35.8, 0, 'l']);
  add('jolt', [34.55, 0, 'l'], [34.65, 1, 'o'], [35.1, 0, 's']); add('spray', [0, 0], [34.6, 0, 'l'], [35.3, 1, 'l'], [35.31, 0, 'l']);
  add('mOpen', [0, 0], [33.3, 0, 'l'], [33.4, 1, 'l'], [34.55, 1, 'l'], [34.6, 0, 'l']);
  add('kick', [0, 0]); [1.79, 14.97, 34.6].forEach(t => add('kick', [t - 0.001, 0, 'l'], [t, 1, 'l'], [t + 0.35, 0, 'o']));
'''

TL = r'''
  function flip(t) { tl.fromTo('#page', { rotationY: 100, transformPerspective: 2600, transformOrigin: '0% 50%' }, { rotationY: 0, duration: 0.22, ease: 'power2.in' }, t - 0.22);
    tl.to('#page', { rotationY: -100, duration: 0.3, ease: 'power2.out' }, t + 0.03); }
  [4.5, 12.1, 18.2, 24.45, 27.3, 35.8].forEach(flip);
  [3.2, 7.8, 14.5, 16.15, 23.35, 32.3].forEach((t, i) => whip(t, i % 2 ? -1 : 1));
  [1.79, 14.97].forEach(t => { shake(t, 24, 0.38); flash(t, 0.35); warm(t, 0.7); }); shake(34.6, 12, 0.3);
  tl.set('#s1', { opacity: 1, scale: 1, rotation: -4 }, 0); tl.fromTo('#s1', { scale: 1 }, { scale: 1.15, duration: 0.12, yoyo: true, repeat: 1 }, 1.79); tl.to('#s1', { opacity: 0, scale: 0.6, duration: 0.18 }, 3.05);
  stk('#s2', 3.4, 4.45, 8); stk('#s9', 23.45, 24.4, -8);
  lab('#lnose', 5.3, 7.75); lab('#lmouth', 6.45, 7.75);
  lab('#lpress', 12.45, 14.45);
  tl.fromTo('#pop', { opacity: 0, scale: 0.2, rotation: -30 }, { opacity: 1, scale: 1, rotation: 6, duration: 0.3, ease: 'back.out(3)' }, 14.97); tl.to('#pop', { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1 }, 15.27); tl.to('#pop', { opacity: 0, scale: 0.6, duration: 0.18 }, 16.05);
  lab('#ltear', 16.3, 18.15);
  stk('#c1', 20.86, 23.3, -8); stk('#c2', 21.1, 23.3, 6); stk('#c3', 21.35, 23.3, -4); lab('#lribs', 22.7, 23.3);
  pan('#cal', 25.2, 27.2, { y: -260 }); count('calN', 1, 7, 25.6, 1.0, v => Math.round(v));
  stk('#s11', 27.85, 29.2, -5);
  pan('#p11', 29.3, 32.2, { y: 300 }); tl.fromTo('#bigx', { scale: 0, svgOrigin: '410 360' }, { scale: 1, svgOrigin: '410 360', duration: 0.35, ease: 'back.out(3)' }, 29.78);
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(9px)', duration: 0.3 }, 29.3); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.1 }, 32.2);
  stk('#s12', 34.95, 35.75, -5);
  tl.fromTo('#s1b', { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.3, ease: 'back.out(3)' }, 36.0);
'''

def events(c):
    E = []
    E += [dict(kind='page', t=t, gain=0.05) for t in [2.5, 9.7, 20.1, 30.6]]          # distant readers
    E += [dict(kind='impact', t=0.0, gain=0.25), dict(kind='muffled', t=0.25, gain=0.4), dict(kind='rip', t=1.79, gain=0.3), dict(kind='impact', t=1.8, gain=0.3)]
    E += [dict(kind='boing', t=3.4, gain=0.28), dict(kind='boing', t=23.45, gain=0.28)]
    E += [dict(kind='inhale', t=4.6, dur=0.9, gain=0.2), dict(kind='block', t=5.25, gain=0.2, f=600), dict(kind='block', t=6.42, gain=0.2, f=500), dict(kind='bubble', t=7.18, gain=0.22, f0=380)]
    E += [dict(kind='scribble', t=t, dur=0.3, gain=0.16) for t in [5.3, 6.45, 12.45, 16.3, 22.7]]
    E += [dict(kind='swish', t=8.6, dur=0.5, gain=0.3), dict(kind='swish', t=9.0, dur=0.8, gain=0.2), dict(kind='bwoop', t=11.15, gain=0.2)]
    E += [dict(kind='creak', t=12.4, dur=1.8, gain=0.24), dict(kind='riser', t=13.5, dur=0.75, gain=0.16)]
    E += [dict(kind='muffled', t=14.9, gain=0.45), dict(kind='pop2', t=14.97, gain=0.38), dict(kind='impact', t=14.98, gain=0.35)]
    E += [dict(kind='crackle', t=19.0, dur=1.2, gain=0.12), dict(kind='crackle', t=20.6, dur=1.6, gain=0.2), dict(kind='crackle', t=22.2, dur=1.0, gain=0.14)]
    E += [dict(kind='bubble', t=t, gain=0.22, f0=f) for t, f in [(20.86, 520), (21.1, 600), (21.35, 680)]]
    E += [dict(kind='swish', t=25.1, dur=0.35, gain=0.22)] + [dict(kind='flick', t=round(25.6 + k / 7, 3), gain=0.14) for k in range(7)]
    E += [dict(kind='bubble', t=27.85, gain=0.26), dict(kind='shh', t=28.5, gain=0.16), dict(kind='swish', t=29.25, dur=0.35, gain=0.22), dict(kind='impact', t=29.8, gain=0.28)]
    E += [dict(kind='inhale', t=32.6, dur=1.0, gain=0.2), dict(kind='achoo', t=34.35, gain=0.4), dict(kind='bubble', t=34.95, gain=0.26), dict(kind='chime', t=35.0, gain=0.14, notes=(784, 988, 1175))]
    E += [dict(kind='bubble', t=36.0, gain=0.22)]
    for t in [4.5, 12.1, 18.2, 24.45, 27.3, 35.8]: E.append(dict(kind='page', t=t - 0.2, gain=0.22))
    for t in [3.2, 7.8, 14.5, 16.15, 23.35, 32.3]: E.append(dict(kind='swish', t=t - 0.15, dur=0.32, gain=0.28))
    return E

SPEC = dict(
    slug='s2-sneeze', title='Holding In a Sneeze Tore His Throat', scene='scene.js',
    hot=['sneeze', 'tore', 'nose', 'mouth', 'pressure', 'pop', 'crackle', 'ribs', 'week', 'rare', 'elbow'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    music=dict(gen='jazz', bpm=88, seed=11, lufs=-29.0, dips=[(1.7, 2.1), (14.85, 15.4)], fx=0.85),
)
