# Water intoxication Short, Style 2.0 (kit mode: marathon world). Times from audio/words.json (45.14 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#7fd3ff}
.stk .in{background:#c6f36a}.stk .in.sky{background:#7fd3ff;color:#2b2140}
#you{background:#c6f36a}
#leak{background:radial-gradient(ellipse 60% 40% at 80% 8%,rgba(255,244,180,.6),transparent 70%),radial-gradient(ellipse 50% 35% at 10% 90%,rgba(120,210,255,.35),transparent 70%)}
#vig{background:radial-gradient(ellipse 78% 62% at 50% 44%,transparent 60%,rgba(30,60,110,.32) 100%)}
#wave{position:absolute;left:-40px;top:0;width:1160px;height:2300px;transform:translateY(1920px)}
.glass{fill:#e9f8ff;stroke:#2b2140;stroke-width:8}
'''

WAVE = '''<div id="wave"><svg width="1160" height="2300" viewBox="0 0 1160 2300"><path d="M0 120 Q145 40 290 120 T580 120 T870 120 T1160 120 V2180 Q1015 2260 870 2180 T580 2180 T290 2180 T0 2180Z" fill="#5ec8ff"/>
<path d="M0 170 Q145 90 290 170 T580 170 T870 170 T1160 170" stroke="#d8f4ff" stroke-width="22" fill="none" opacity=".8"/>
<circle cx="200" cy="700" r="40" fill="#bfeaff" opacity=".6"/><circle cx="900" cy="1200" r="60" fill="#bfeaff" opacity=".5"/><circle cx="500" cy="1700" r="30" fill="#bfeaff" opacity=".6"/></svg></div>'''

def salt_dots(cx, n, w, y0, y1, seed):
    import random; r = random.Random(seed); out = ''
    for k in range(n):
        x = cx - w / 2 + 20 + r.random() * (w - 40); y = y0 + 15 + r.random() * (y1 - y0 - 30)
        out += f'<rect x="{x:.0f}" y="{y:.0f}" width="22" height="22" rx="4" fill="#fff" stroke="#2b2140" stroke-width="4" transform="rotate({r.random() * 40:.0f} {x + 11:.0f} {y + 11:.0f})"/>'
    return out

P5 = f'''<div class="pan" id="p5" style="left:90px;top:220px"><div class="card" style="width:900px;height:560px;background:#f2fbff">
<svg width="900" height="560" viewBox="0 0 900 560">
<path d="M110 120 L340 120 L310 450 L140 450Z" class="glass"/><path d="M128 300 L322 300 L310 450 L140 450Z" fill="#7fd3ff"/>{salt_dots(225, 14, 170, 300, 450, 1)}
<path d="M560 120 L790 120 L760 450 L590 450Z" class="glass"/><path d="M566 150 L784 150 L760 450 L590 450Z" fill="#7fd3ff"/>{salt_dots(675, 5, 180, 150, 450, 2)}
<path d="M110 120 L340 120 L310 450 L140 450Z" class="glass" fill="none"/><path d="M560 120 L790 120 L760 450 L590 450Z" class="glass" fill="none"/>
<text x="225" y="515" text-anchor="middle" font-size="44" font-weight="900" fill="#2b2140">SALTY</text>
<text x="675" y="515" text-anchor="middle" font-size="44" font-weight="900" fill="#2b2140">WATERED DOWN</text>
<path id="p5arr" d="M380 280 Q450 230 520 280" class="ink" style="stroke-width:9"/><path d="M500 262 L522 282 L494 292" class="ink" style="stroke-width:9"/></svg></div></div>'''

TICK = lambda i, y: f'<path class="ink tick" id="{i}" d="M560 {y} l26 26 l52 -60" style="stroke:#34b3a4;stroke-width:16"/>'
P9 = f'''<div class="pan" id="p9" style="left:160px;top:230px"><div class="card" style="width:760px;height:560px">
<svg width="760" height="560" viewBox="0 0 760 560">
<text x="80" y="150" font-size="72" font-weight="900" fill="#2b2140">MUSCLE</text>{TICK('t1', 110)}
<text x="80" y="300" font-size="72" font-weight="900" fill="#2b2140">SKIN</text>{TICK('t2', 260)}
<text x="80" y="450" font-size="72" font-weight="900" fill="#e8573f">BRAIN</text>
<g id="q9"><circle cx="600" cy="425" r="58" fill="#ff7a59" stroke="#2b2140" stroke-width="7"/><text x="600" y="452" text-anchor="middle" font-size="80" font-weight="900" fill="#fff">?</text></g>
<path d="M60 200 H700 M60 350 H700" stroke="#2b2140" stroke-width="4" opacity=".15"/></svg></div></div>'''

LOCK = '''<div class="stk" id="s10" style="left:600px;top:300px"><div class="in white" style="font-size:64px;padding:18px 28px">
<svg width="110" height="130" viewBox="0 0 110 130" style="display:block;margin:0 auto 6px"><path d="M28 60 V40 a27 27 0 0 1 54 0 V60" fill="none" stroke="#2b2140" stroke-width="14"/><rect x="10" y="58" width="90" height="66" rx="16" fill="#ffd34d" stroke="#2b2140" stroke-width="8"/><circle cx="55" cy="88" r="9" fill="#2b2140"/></svg>LOCKED IN</div></div>'''

P11 = '''<div class="pan" id="p11" style="left:250px;top:230px"><div class="card" style="width:580px;height:420px">
<svg width="580" height="420" viewBox="0 0 580 420">
<path d="M90 320 A200 200 0 0 1 170 160" stroke="#34b3a4" stroke-width="44" fill="none"/><path d="M170 160 A200 200 0 0 1 410 160" stroke="#ffd34d" stroke-width="44" fill="none"/><path d="M410 160 A200 200 0 0 1 490 320" stroke="#ff7a59" stroke-width="44" fill="none"/>
<path d="M90 320 A200 200 0 0 1 490 320" stroke="#2b2140" stroke-width="6" fill="none" opacity=".4"/>
<g id="ndl"><path d="M290 320 L290 150" class="ink" style="stroke-width:14"/></g><circle cx="290" cy="320" r="22" fill="#2b2140"/>
<text x="290" y="395" text-anchor="middle" font-size="54" font-weight="900" fill="#2b2140">PRESSURE</text></svg></div></div>'''

P14 = '''<div class="pan" id="p14" style="left:90px;top:210px"><div class="card" style="width:900px;height:640px">
<svg width="900" height="640" viewBox="0 0 900 640">
<rect x="60" y="150" width="340" height="360" rx="50" fill="#fff" stroke="#2b2140" stroke-width="9"/><circle cx="230" cy="290" r="100" fill="#f2fbff" stroke="#2b2140" stroke-width="7"/>
<g id="scn"><path d="M230 290 L230 205" class="ink" style="stroke:#e8573f;stroke-width:10"/></g><circle cx="230" cy="290" r="12" fill="#2b2140"/>
<rect x="110" y="420" width="240" height="44" rx="22" fill="#c6f36a" stroke="#2b2140" stroke-width="5"/>
<text x="230" y="600" text-anchor="middle" font-size="46" font-weight="900" fill="#2b2140">GAINED WEIGHT</text>
<g transform="translate(0 0)"><rect id="bar1" x="520" y="130" width="130" height="380" rx="18" fill="#7fd3ff" stroke="#2b2140" stroke-width="7"/>
<rect id="bar2" x="700" y="380" width="130" height="130" rx="18" fill="#ffd34d" stroke="#2b2140" stroke-width="7"/>
<text x="585" y="580" text-anchor="middle" font-size="40" font-weight="900" fill="#2b2140">DRANK</text><text x="765" y="580" text-anchor="middle" font-size="40" font-weight="900" fill="#2b2140">SWEAT</text></g>
<path d="M480 520 H860" stroke="#2b2140" stroke-width="6"/></svg></div></div>'''

HTML = '\n'.join([
    STK('s1', 'TOO MUCH WATER?', 110, 250, 'sky', 84), STK('s1b', 'TOO MUCH WATER?', 110, 250, 'sky', 84),
    STK('s2', '?!', 650, 360, 'white', 130),
    STK('s3', '≈ 1 L / HOUR', 230, 280, 'sky', 96, 'what kidneys can clear'),
    STK('s4a', '+1', 130, 520, '', 110), STK('s4b', '+1', 700, 430, '', 110), STK('s4c', '+1', 380, 300, '', 110),
    STK('s5a', 'MORE WATER', 260, 300, 'sky', 92),
    P5,
    LAB('l6', 'cell', 'salt inside', -160, -300),
    STK('s7', 'WATER BALLOONS', 140, 280, 'pink', 88),
    STK('s8', '?!', 620, 360, 'white', 130),
    P9, LOCK, P11,
    STK('s12a', 'HEADACHE', 70, 240, 'coral', 76), STK('s12b', 'NAUSEA', 640, 330, '', 76), STK('s12c', 'CONFUSION', 90, 860, 'sky', 76), STK('s12d', 'RARE: SEIZURES', 250, 240, 'white', 72),
    LAB('l13', 'hi', '1 in 8', 210, -110), STK('s13', 'BOSTON STUDY', 300, 1330, 'white', 66, '2002 · 488 runners'),
    P14,
    STK('s15', 'DRINK TO THIRST', 140, 280, '', 88),
    WAVE,
])

KEYS = r'''
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const far = (c, k) => [c[3] + (c[0] - c[3]) * k, c[4] + (c[1] - c[4]) * k, c[5] + (c[2] - c[5]) * k, c[3], c[4], c[5], c[6]];
  const HERO_A = far([1.3, 1.85, 3.9, -0.05, 1.5, 0.8, 32], 1.3), HERO_B = far([1.0, 1.8, 3.2, -0.05, 1.55, 0.8, 31], 1.38);
  const FACE1 = far([0.55, 1.85, 3.6, 0, 1.72, 0.85, 30], 1.35), FACE2 = far([-0.9, 1.9, 3.3, 0, 1.72, 0.85, 29], 1.4);
  const STA_A = far([2.3, 2.0, 5.0, -1.0, 1.0, 0.7, 34], 1.25), STA_B = far([1.6, 1.8, 4.6, -0.9, 1.0, 0.7, 34], 1.25);
  const HEAD_A = far([-2.7, 1.95, 1.4, 0, 1.76, 0.8, 30], 1.2), HEAD_B = far([-2.05, 1.88, 1.25, 0, 1.76, 0.8, 28], 1.3);
  shot(0, 3.12, HERO_A, HERO_B, 'o');
  shot(3.12, 4.33, FACE1, far([0.45, 1.82, 3.2, 0, 1.72, 0.85, 29], 1.4), 'o');
  shot(4.33, 7.6, far([-0.6, 1.25, -1.9, 0, 1.05, 0.75, 30], 1.6), far([-0.45, 1.15, -1.5, 0, 1.05, 0.75, 29], 1.75));
  shot(7.6, 9.05, STA_A, STA_B);
  shot(9.05, 13.05, [40, 0, 6, 40, 0, -2, 55], [40.1, 0.05, 3.2, 40, 0, -4, 55], 'l');
  shot(13.05, 16.95, [80.6, 0.6, 7.6, 80, 0, 0, 42], [80.4, 0.4, 6.0, 80, 0, 0, 42]);
  shot(16.95, 19.28, [80.55, 0.35, 2.7, 80, 0.05, 0, 40], [80.9, 0.55, 3.9, 80, 0.1, 0, 42]);
  shot(19.28, 20.27, FACE2, far([-0.75, 1.86, 3.0, 0, 1.72, 0.85, 28], 1.45), 'o');
  shot(20.27, 22.2, [82.8, 3.6, 3.4, 80, 0, -0.5, 44], [84.6, 5.4, 5.4, 80, 0, -0.5, 44], 'o');
  shot(22.2, 27.1, HEAD_A, HEAD_B);
  shot(27.1, 30.55, far([1.6, 1.7, 4.3, 0, 1.35, 0.8, 33], 1.35), far([1.2, 1.65, 3.7, 0, 1.4, 0.8, 32], 1.45));
  shot(30.55, 36.0, [2.7, 2.5, 6.8, -0.2, 1.0, -1.1, 36], [2.2, 2.3, 6.0, -0.3, 1.0, -1.1, 35]);
  shot(36.0, 41.0, STA_B, STA_A);
  shot(41.0, 44.1, far([0.9, 1.4, 4.2, 0, 1.2, 0.8, 33], 1.4), far([0.6, 1.45, 3.7, 0, 1.25, 0.8, 32], 1.5));
  shot(44.1, END + 0.004, far([0.8, 1.75, 2.9, -0.05, 1.5, 0.8, 30], 1.55), HERO_A, 's');
  add('roll', [0, 0], [27.1, 0, 'l'], [27.6, 0.04], [28.4, -0.04], [29.2, 0.04], [30.0, -0.03], [30.54, 0, 'l'], [30.55, 0, 'l']);
  add('kick', [0, 0]); [2.54, 26.0, 29.76].forEach(t => add('kick', [t - 0.001, 0, 'l'], [t, 1, 'l'], [t + 0.35, 0, 'o']));
  const seg = (p, pairs) => { pairs.forEach(([t, v]) => add(p, [t - 0.002, (K[p] && K[p].length ? K[p][K[p].length - 1][1] : 0), 'l'], [t, v, 'l'])); };
  // state per shot (step changes at cuts)
  seg('drink', [[0, 1], [3.12, 0.25], [4.33, 0], [44.1, 1]]); seg('chug', [[0, 1], [3.12, 0], [7.6, 1], [9.05, 0], [44.1, 1]]); seg('bigCup', [[0, 1.5], [3.12, 1], [44.1, 1.5]]);
  add('drink', [7.75, 0, 'l'], [7.95, 1], [8.25, 0.2], [8.45, 1], [8.7, 0.2], [8.9, 1], [9.03, 1], [9.05, 0, 'l']);
  seg('brainOn', [[0, 1], [3.12, 0], [22.2, 1], [27.1, 0], [44.1, 1]]); seg('skull', [[0, 1], [3.12, 0], [22.2, 1], [27.1, 0], [44.1, 1]]);
  add('swell', [0, 0.55], [2.5, 0.55, 'l'], [2.85, 1, 'b'], [3.118, 1, 'l'], [3.12, 0, 'l'], [22.198, 0, 'l'], [22.2, 0.15, 'l'], [24.8, 0.15, 'l'], [26.6, 1, 's'], [27.098, 1, 'l'], [27.1, 0, 'l'], [44.098, 0, 'l'], [44.1, 0.55, 'l']);
  add('press', [0, 0], [2.52, 0, 'l'], [2.7, 1, 'o'], [3.118, 1, 'l'], [3.12, 0, 'l'], [25.95, 0, 'l'], [26.3, 1, 'o'], [27.098, 1, 'l'], [27.1, 0, 'l']);
  seg('wide', [[0, 0], [3.25, 1], [4.33, 0], [19.3, 1], [20.27, 0]]); seg('ooh', [[0, 0], [3.25, 1], [4.33, 0], [19.35, 1], [20.27, 0]]);
  seg('xray', [[0, 0], [4.33, 1], [7.6, 0]]); seg('drip', [[0, 0], [4.33, 1], [7.6, 0]]);
  add('kidGlow', [0, 0], [4.33, 0.4, 'l'], [6.4, 0.4, 'l'], [6.6, 1, 'o'], [7.4, 0.5]); add('bladder', [0, 0], [4.4, 0, 'l'], [7.5, 0.7]);
  seg('joggers', [[0, 0], [7.6, 1], [9.05, 0], [36.0, 1], [44.1, 0]]);
  seg('youOn', [[0, 1], [30.55, 0], [36.0, 1]]); seg('lineOn', [[0, 0], [30.55, 1], [36.0, 0]]);
  add('hi', [0, 0], [33.25, 0, 'l'], [33.6, 1, 'b']);
  add('waterIn', [0, 0], [9.3, 0.15, 'l'], [10.9, 1, 's']); add('dilute', [0, 0], [11.3, 0, 'l'], [12.8, 1, 's']);
  add('inflow', [0, 0], [13.2, 0, 'l'], [13.6, 1], [19.0, 1], [19.3, 0]); add('cellSwell', [0, 0], [13.3, 0, 'l'], [16.9, 0.25], [17.6, 0.3], [19.0, 1, 'b']);
  seg('dizzy', [[0, 0], [27.1, 1], [30.55, 0]]); seg('eyes', [[0, 1], [27.1, 0], [30.55, 1]]);
  seg('youJog', [[0, 0], [41.0, 1], [44.1, 0]]); seg('thumb', [[0, 0], [43.6, 1], [44.1, 0]]);
'''

TL = r'''
  function wave(t) { tl.fromTo('#wave', { y: 1920 }, { y: -190, duration: 0.24, ease: 'power2.in' }, t - 0.24); tl.to('#wave', { y: -2500, duration: 0.32, ease: 'power2.out' }, t); }
  function dive(t) { tl.fromTo('#w3wrap', { scale: 1, filter: 'blur(0px)' }, { scale: 2.6, filter: 'blur(14px)', duration: 0.3, ease: 'power3.in' }, t - 0.3);
    tl.fromTo('#w3wrap', { scale: 0.6, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.45, ease: 'expo.out' }, t); flash(t, 0.35); }
  [3.12, 7.6, 19.28, 22.2, 27.1, 36.0].forEach((t, i) => whip(t, i % 2 ? -1 : 1));
  [4.33, 13.05, 20.27, 30.55, 41.0, 44.1].forEach(wave);
  dive(9.05); punch(16.95, 1.08);
  [2.54, 26.0, 29.76].forEach(t => { shake(t, 20, 0.35); flash(t, 0.25); });
  tl.set('#s1', { opacity: 1, scale: 1, rotation: -4 }, 0); tl.to('#s1', { opacity: 0, scale: 0.6, duration: 0.18 }, 3.0);
  tl.fromTo('#s1', { scale: 1 }, { scale: 1.15, duration: 0.12, yoyo: true, repeat: 1 }, 2.54);
  stk('#s2', 3.3, 4.25, 8); stk('#s8', 19.4, 20.2, -8);
  stk('#s3', 6.45, 7.55, -4);
  stk('#s4a', 7.98, 9.0, -8); stk('#s4b', 8.48, 9.02, 6); stk('#s4c', 8.9, 9.42, -3);
  stk('#s5a', 9.76, 11.2, -5);
  pan('#p5', 11.25, 13.0, { y: 300 }); draw('#p5arr', 12.0, 0.4);
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(9px)', duration: 0.3 }, 11.25); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.1 }, 12.98);
  lab('#l6', 14.95, 16.9);
  stk('#s7', 18.5, 19.25, -6);
  pan('#p9', 20.4, 22.15, { y: 300 }); draw('#t1', 20.85, 0.3); draw('#t2', 21.3, 0.3); tl.fromTo('#q9', { scale: 0, svgOrigin: '600 425' }, { scale: 1, svgOrigin: '600 425', duration: 0.4, ease: 'back.out(3)' }, 21.75);
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(9px)', duration: 0.3 }, 20.3); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.1 }, 22.18);
  stk('#s10', 22.95, 24.35, 5);
  pan('#p11', 25.9, 27.05, { y: -250 }); tl.fromTo('#ndl', { rotation: -75, svgOrigin: '290 320' }, { rotation: 72, svgOrigin: '290 320', duration: 0.9, ease: 'back.out(2)' }, 26.0);
  stk('#s12a', 27.18, 30.5, -8); stk('#s12b', 27.66, 30.5, 7); stk('#s12c', 28.24, 30.5, -4);
  tl.to(['#s12a', '#s12b', '#s12c'], { opacity: 0.35, scale: 0.85, duration: 0.2 }, 29.7); stk('#s12d', 29.76, 30.5, -3);
  stk('#s13', 31.2, 35.95, -4); lab('#l13', 33.6, 35.95);
  pan('#p14', 36.1, 40.95, { y: 300 });
  tl.fromTo('#scn', { rotation: -10, svgOrigin: '230 290' }, { rotation: 55, svgOrigin: '230 290', duration: 0.8, ease: 'elastic.out(1,0.5)' }, 37.7);
  tl.fromTo('#bar1', { scaleY: 0, svgOrigin: '585 510' }, { scaleY: 1, svgOrigin: '585 510', duration: 0.6, ease: 'back.out(1.6)' }, 39.35);
  tl.fromTo('#bar2', { scaleY: 0, svgOrigin: '765 510' }, { scaleY: 1, svgOrigin: '765 510', duration: 0.5, ease: 'back.out(1.6)' }, 40.25);
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(9px)', duration: 0.3 }, 36.1); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.1 }, 40.95);
  stk('#s15', 43.25, 44.05, -5);
  tl.fromTo('#s1b', { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.3, ease: 'back.out(3)' }, 44.45);
'''

def events(c):
    E = []
    for a, b, g in [(0, 3.12, 0.1), (7.6, 9.05, 0.12), (30.55, 36.0, 0.14), (36.0, 41.0, 0.08), (41.0, 44.1, 0.09), (44.1, 45.14, 0.1)]:
        E.append(dict(kind='crowd', t=a, dur=b - a, gain=g))
    E += [dict(kind='pour', t=0.0, dur=0.7, gain=0.22)] + [dict(kind='gulp', t=t, gain=0.4) for t in [0.4, 1.15, 1.9, 7.96, 8.46, 8.91, 44.5]]
    E += [dict(kind='balloon', t=2.45, dur=0.45, gain=0.25), dict(kind='creak', t=2.5, dur=0.6, gain=0.2)]
    E += [dict(kind='boing', t=3.3, gain=0.3), dict(kind='boing', t=19.4, gain=0.3)]
    E += [dict(kind='drip', t=round(4.5 + 0.42 * k, 2), gain=0.2, f=1200 + 300 * (k % 3)) for k in range(7)] + [dict(kind='ding', t=6.45, gain=0.18)]
    E += [dict(kind='whistle', t=7.62, gain=0.12), dict(kind='slosh', t=8.2, gain=0.22)]
    E += [dict(kind='bubble', t=t, gain=0.26, f0=f) for t, f in [(7.98, 500), (8.48, 600), (8.93, 700)]]
    E += [dict(kind='underwater', t=8.6, dur=1.0, gain=0.32), dict(kind='pour', t=9.4, dur=1.4, gain=0.15), dict(kind='bubble', t=9.76, gain=0.28)]
    E += [dict(kind='swish', t=11.15, dur=0.35, gain=0.25), dict(kind='scribble', t=12.0, dur=0.4, gain=0.18)]
    E += [dict(kind='drip', t=round(13.4 + 0.55 * k, 2), gain=0.14, f=900 + 250 * (k % 4)) for k in range(6)] + [dict(kind='scribble', t=14.95, dur=0.35, gain=0.18)]
    E += [dict(kind='balloon', t=t, dur=0.5, gain=0.24) for t in [17.6, 18.15, 18.65]] + [dict(kind='bubble', t=18.5, gain=0.3, f0=420)]
    E += [dict(kind='scribble', t=t, dur=0.3, gain=0.2) for t in [20.85, 21.3]] + [dict(kind='bubble', t=21.75, gain=0.3, f0=380)]
    E += [dict(kind='block', t=22.97, gain=0.35, f=700), dict(kind='impact', t=23.0, gain=0.25)]
    E += [dict(kind='creak', t=24.8, dur=1.6, gain=0.24), dict(kind='riser', t=25.3, dur=0.7, gain=0.16), dict(kind='impact', t=26.0, gain=0.3)]
    E += [dict(kind='heartbeat', t=t, gain=0.35) for t in [26.3, 26.75]]
    E += [dict(kind='bwoop', t=27.1, gain=0.22)] + [dict(kind='bubble', t=t, gain=0.28, f0=f) for t, f in [(27.18, 480), (27.66, 560), (28.24, 640)]] + [dict(kind='impact', t=29.76, gain=0.3)]
    E += [dict(kind='whistle', t=30.7, gain=0.14), dict(kind='bubble', t=31.2, gain=0.24), dict(kind='scribble', t=33.6, dur=0.35, gain=0.18), dict(kind='chime', t=33.62, gain=0.18)]
    E += [dict(kind='swish', t=36.05, dur=0.35, gain=0.25)] + [dict(kind='tick', t=round(37.7 + 0.06 * k, 2), gain=0.1) for k in range(6)] + [dict(kind='ding', t=37.78, gain=0.16)]
    E += [dict(kind='bubble', t=39.35, gain=0.28, f0=520), dict(kind='bubble', t=40.25, gain=0.26, f0=360)]
    E += [dict(kind='thump', t=round(41.0 + k / 3.2, 3), gain=0.1) for k in range(10)] + [dict(kind='bubble', t=43.25, gain=0.28), dict(kind='chime', t=43.65, gain=0.14, notes=(784, 988, 1175))]
    for t in [3.12, 7.6, 19.28, 22.2, 27.1, 36.0]: E.append(dict(kind='swish', t=t - 0.15, dur=0.32, gain=0.3))
    for t in [4.33, 13.05, 20.27, 30.55, 41.0, 44.1]: E += [dict(kind='swish', t=t - 0.24, dur=0.5, up=False, gain=0.22), dict(kind='slosh', t=t - 0.1, gain=0.22)]
    E += [dict(kind='bubble', t=44.45, gain=0.26)]
    return E

SPEC = dict(
    slug='s2-water', title='What Happens If You Drink Too Much Water', scene='scene.js',
    hot=['swell', 'one', 'liter', 'salt', 'balloons', 'skull', 'pressure', 'eight', 'thirsty'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    music=dict(gen='marimba', bpm=120, seed=5, lufs=-28.5, dips=[(22.9, 23.4), (25.9, 27.0)], fx=0.85),
)
