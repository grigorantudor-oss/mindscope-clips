# "Why Some People Have 3 Kidneys": kidney transplant, operating-room world. Times from audio/words.json (45.26 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

def NUM(i, anchor, n, col):
    return (f'<div class="num" id="{i}" data-anchor="{anchor}"><div style="background:{col}">{n}</div></div>')

CSS = '''
.cg span .mk{background:#7ee0c3}
.stk .in{background:#7ee0c3}.stk .in.lav{background:#cdb8ff}
#you{background:#cdb8ff}
#leak{background:radial-gradient(ellipse 60% 40% at 50% 0%,rgba(255,255,240,.7),transparent 70%),radial-gradient(ellipse 50% 35% at 90% 90%,rgba(126,224,195,.35),transparent 70%)}
#vig{background:radial-gradient(ellipse 78% 62% at 50% 44%,transparent 62%,rgba(20,70,70,.30) 100%)}
.num{position:absolute;width:0;height:0;opacity:0}
.num div{position:absolute;left:-46px;top:-46px;width:92px;height:92px;border-radius:50%;border:7px solid #2b2140;box-shadow:0 8px 0 #2b2140;font-weight:900;font-size:58px;line-height:78px;text-align:center;color:#2b2140}
.door{position:absolute;top:0;width:560px;height:1920px;background:linear-gradient(90deg,#bfe6dc,#d8f2ea);border:10px solid #2b2140}
.door i{position:absolute;top:520px;width:220px;height:360px;border-radius:110px;background:#e9fbff;border:10px solid #2b2140}
#dl{left:-560px}#dl i{right:90px}#dr{left:1080px}#dr i{left:90px}
#scan{position:absolute;left:0;top:-200px;width:1080px;height:150px;background:linear-gradient(180deg,rgba(126,224,195,0),rgba(126,224,195,.85) 45%,#ffffff 50%,rgba(126,224,195,.85) 55%,rgba(126,224,195,0));mix-blend-mode:screen}
'''

P5 = '''<div class="pan" id="p5" style="left:110px;top:220px"><div class="card" style="width:860px;height:620px;background:#f3fbf8">
<svg width="860" height="620" viewBox="0 0 860 620">
<text x="430" y="105" text-anchor="middle" font-size="70" font-weight="900" fill="#2b2140">TAKE THEM OUT?</text>
<g transform="translate(220 330)"><path d="M-70 -110 C-160 -100 -170 100 -70 115 C10 125 30 60 -5 30 C-30 10 -30 -20 -5 -40 C35 -70 10 -120 -70 -110Z" fill="#9c8aa6" stroke="#2b2140" stroke-width="9"/>
<path d="M-100 -20 q12 -10 24 0 M-60 -20 q12 -10 24 0" class="ink" style="stroke-width:6"/><path d="M-90 30 q15 8 30 0" class="ink" style="stroke-width:6"/></g>
<g transform="translate(590 300)"><path d="M0 -95 L95 70 L-95 70Z" fill="#ffd34d" stroke="#2b2140" stroke-width="9" stroke-linejoin="round"/><text y="48" text-anchor="middle" font-size="110" font-weight="900" fill="#2b2140">!</text></g>
<text x="430" y="510" text-anchor="middle" font-size="46" font-weight="900" fill="#2b2140">ONLY IF THEY</text>
<text x="430" y="568" text-anchor="middle" font-size="46" font-weight="900" fill="#e8573f">CAUSE PROBLEMS</text></svg></div></div>'''

FIG = lambda x, lbl: f'''<g transform="translate({x} 0)"><circle cx="0" cy="130" r="58" fill="#ffd9b8" stroke="#2b2140" stroke-width="8"/>
<rect x="-95" y="200" width="190" height="300" rx="80" fill="#e9fbff" stroke="#2b2140" stroke-width="8"/>
<text x="0" y="575" text-anchor="middle" font-size="46" font-weight="900" fill="#2b2140">{lbl}</text></g>'''
P9 = f'''<div class="pan" id="p9" style="left:90px;top:200px"><div class="card" style="width:900px;height:640px;background:#fff8ee">
<svg width="900" height="640" viewBox="0 0 900 640">{FIG(220, 'DONOR')}{FIG(680, 'YOU')}
<g id="kd"><ellipse cx="265" cy="330" rx="26" ry="42" fill="#e8506a" stroke="#2b2140" stroke-width="6"/><text x="265" y="410" text-anchor="middle" font-size="28" font-weight="900" fill="#e8573f">LEFT</text></g>
<g id="ky"><ellipse cx="640" cy="430" rx="26" ry="42" fill="#e8506a" stroke="#2b2140" stroke-width="6"/><text x="640" y="510" text-anchor="middle" font-size="28" font-weight="900" fill="#e8573f">RIGHT</text></g>
<path id="p9arr" d="M300 300 Q450 170 610 400" class="ink" style="stroke-width:9;stroke-dasharray:1"/><path id="p9head" d="M585 392 L612 404 L606 375" class="ink" style="stroke-width:9"/>
<text x="450" y="70" text-anchor="middle" font-size="60" font-weight="900" fill="#2b2140">FUN TWIST</text></svg></div></div>'''

HTML = '\n'.join([
    STK('s1', '3 KIDNEYS?', 300, 250, '', 100), STK('s1b', '3 KIDNEYS?', 300, 250, '', 100),
    NUM('n1', 'k1', '1', '#cdb8ff'), NUM('n2', 'k2', '2', '#cdb8ff'), NUM('n3', 'k3', '3', '#ff9fbf'),
    NUM('m1', 'k1', '1', '#cdb8ff'), NUM('m2', 'k2', '2', '#cdb8ff'), NUM('m3', 'k3', '3', '#ff9fbf'),
    STK('s2', '?!', 640, 330, 'white', 130),
    LAB('lo1', 'k1', 'old', -150, -260), LAB('lo2', 'k2', 'old', 150, -260), STK('s3', 'THEY STAY', 300, 1330, 'lav', 84),
    STK('s4', 'MORE SURGERY', 180, 270, 'coral', 86),
    P5,
    LAB('l6a', 'k3', 'new kidney', -120, -330), LAB('l6b', 'leg', 'just above the leg', 120, 260),
    LAB('l7', 'leg', 'to the leg', 140, 250),
    LAB('l8', 'bladder', 'bladder', 140, -260),
    P9,
    STK('s10', '?!', 640, 330, 'white', 130),
    STK('s11a', 'LIVING DONOR', 120, 260, 'lav', 72), STK('s11b', 'RIGHT AWAY', 480, 420, '', 86),
    STK('s12', '3–4 HOURS', 300, 280, 'white', 100),
    LAB('z1', 'k1', 'zzz', -150, -240), LAB('z2', 'k2', 'zzz', 150, -300),
    '<div id="dl" class="door"><i></i></div><div id="dr" class="door"><i></i></div><div id="scan"></div>',
])

KEYS = r'''
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const far = (c, k) => [c[3] + (c[0] - c[3]) * k, c[4] + (c[1] - c[4]) * k, c[5] + (c[2] - c[5]) * k, c[3], c[4], c[5], c[6]];
  const HERO_A = [0.05, 3.7, 0.55, -0.03, 1.15, 0.06, 30], HERO_B = [0.04, 3.3, 0.45, -0.03, 1.15, 0.06, 29];
  const FACE_A = [0.35, 3.9, 0.8, 0, 1.28, -0.72, 30], FACE_B = [0.3, 3.6, 0.6, 0, 1.28, -0.72, 29];
  const OLD_A = far([0.7, 2.6, 0.9, 0, 1.06, -0.03, 30], 1.45), OLD_B = far([0.55, 2.3, 0.75, 0, 1.06, -0.03, 28], 1.45);
  const WIDE_A = [1.7, 5.0, 4.6, 0, 1.0, -0.1, 38], WIDE_B = [1.2, 4.6, 4.2, 0, 1.0, -0.1, 37];
  const PEL = (dx, dy, dz, f) => far([-0.06 + dx, 1.18 + dy, 0.18 + dz, -0.06, 1.18, 0.18, f], 1.35);
  shot(0, 3.4, HERO_A, HERO_B, 'o');
  shot(3.4, 5.3, FACE_A, FACE_B, 'o');
  shot(5.3, 8.3, OLD_A, OLD_B);
  shot(8.3, 13.55, WIDE_A, WIDE_B);
  shot(13.55, 17.95, [1.0, 3.2, 5.2, -1.1, 1.1, 0.4, 36], [0.4, 3.6, 3.4, -0.2, 1.2, 0.15, 33]);
  shot(17.95, 21.85, PEL(0.3, 1.2, 0.85, 30), PEL(0.22, 1.05, 0.7, 28));
  shot(21.85, 24.1, PEL(-0.35, 1.1, 0.8, 29), PEL(-0.25, 0.95, 0.7, 27));
  shot(24.1, 27.65, WIDE_B, WIDE_A);
  shot(27.65, 29.0, FACE_B, FACE_A, 'o');
  shot(29.0, 34.6, PEL(0.05, 1.3, 0.75, 31), PEL(0.1, 1.0, 0.6, 27));
  shot(34.6, 37.45, [0.9, 2.7, 4.2, -0.8, 2.0, -2.5, 40], [0.7, 2.6, 3.8, -0.9, 2.1, -2.6, 39]);
  shot(37.45, 41.05, OLD_B, far([0.45, 2.1, 0.62, 0, 1.06, -0.03, 26], 1.45));
  shot(41.05, END + 0.004, [0.03, 3.0, 0.35, -0.03, 1.15, 0.06, 28], HERO_A, 's');
  const seg = (p, pairs) => { pairs.forEach(([t, v]) => add(p, [t - 0.002, (K[p] && K[p].length ? K[p][K[p].length - 1][1] : 0), 'l'], [t, v, 'l'])); };
  seg('xray', [[0, 1], [3.4, 0], [5.3, 1], [8.3, 0], [15.7, 1], [24.1, 0], [29.0, 1], [34.6, 0], [37.45, 1]]);
  add('xray', [15.6, 0, 'l'], [15.85, 1]);
  seg('vess', [[0, 0.6], [17.95, 1], [37.45, 0.3], [41.05, 0.6]]);
  seg('surgOn', [[0, 0], [8.3, 1], [17.95, 0], [24.1, 1], [27.65, 0], [34.6, 1], [37.45, 0]]);
  seg('wake', [[0, 0], [3.6, 1], [5.3, 0], [27.75, 1], [29.0, 0]]); seg('ooh', [[0, 0], [3.6, 1], [5.3, 0], [27.75, 1], [29.0, 0]]);
  // new kidney: present at the start (hook), hidden while the story rewinds, then flown in from the cooler
  seg('newOn', [[0, 1], [3.4, 0], [14.85, 1]]); add('fly', [0, 1], [14.79, 1, 'l'], [14.8, 0, 'l'], [14.85, 0, 'l'], [15.75, 1, 'i'], [END, 1]);
  add('kpop', [0, 0], [15.74, 0, 'l'], [15.8, 1, 'l'], [16.2, 0, 'o']); add('kGlow', [0, 0.6], [15.7, 0.6, 'l'], [15.9, 1, 'o'], [17.0, 0.4], [19.69, 0.4, 'l'], [20.1, 1, 'o'], [21.0, 0.5], [33.3, 0.5, 'l'], [33.6, 1, 'o'], [36, 0.6]);
  add('connA', [0, 1], [3.4, 1, 'l'], [3.402, 0, 'l'], [18.6, 0, 'l'], [19.45, 1, 's'], [END, 1]);
  add('connU', [0, 1], [3.4, 1, 'l'], [3.402, 0, 'l'], [22.2, 0, 'l'], [23.35, 1, 's'], [END, 1]);
  add('stitch', [0, 0], [18.6, 0, 'l'], [18.8, 1], [19.5, 1], [19.8, 0]);
  add('flow', [0, 0.7], [3.4, 0.7, 'l'], [3.402, 0, 'l'], [19.6, 0, 'l'], [19.9, 1], [END, 0.8]);
  add('urine', [0, 0.5], [3.4, 0.5, 'l'], [3.402, 0, 'l'], [33.3, 0, 'l'], [33.6, 1], [37.4, 1], [37.45, 0, 'l'], [41.05, 0, 'l'], [41.1, 0.5, 'l']);
  add('fill', [0, 0.3], [3.4, 0.3, 'l'], [3.402, 0, 'l'], [33.4, 0, 'l'], [34.6, 0.8], [41.05, 0.8, 'l'], [41.1, 0.3, 'l']);
  seg('dimOld', [[0, 0], [37.45, 1], [41.05, 0]]);
  add('nurse', [0, 0], [13.55, 0, 'l'], [14.6, 1, 's'], [END, 1]); seg('nurseOn', [[0, 0], [13.55, 1], [17.95, 0]]);
  add('lid', [0, 0], [14.6, 0, 'l'], [14.8, 1, 'b']);
  add('work', [0, 0.3], [8.3, 1, 'l'], [13.55, 1, 'l'], [13.56, 0.3, 'l']); add('timelapse', [0, 0], [34.6, 0, 'l'], [34.7, 1, 'l'], [37.4, 1, 'l'], [37.45, 0, 'l']);
  add('clock', [0, 0], [34.6, 0, 'l'], [37.4, 1, 's'], [END, 1]);
  add('kick', [0, 0]); [15.75, 2.36].forEach(t => add('kick', [t - 0.001, 0, 'l'], [t, 0.7, 'l'], [t + 0.3, 0, 'o']));
'''

TL = r'''
  function doors(t) { tl.fromTo('#dl', { x: 0 }, { x: 560, duration: 0.22, ease: 'power2.in' }, t - 0.22); tl.fromTo('#dr', { x: 0 }, { x: -560, duration: 0.22, ease: 'power2.in' }, t - 0.22);
    tl.to('#dl', { x: 0, duration: 0.3, ease: 'power2.out' }, t + 0.06); tl.to('#dr', { x: 0, duration: 0.3, ease: 'power2.out' }, t + 0.06); }
  function scan(t) { tl.fromTo('#scan', { y: 0 }, { y: 2300, duration: 0.5, ease: 'none' }, t - 0.25); flash(t, 0.3); }
  function num(id, t0, t1) { tl.fromTo(id, { opacity: 0 }, { opacity: 1, duration: 0.05 }, t0); tl.fromTo(id + ' div', { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.35, ease: 'back.out(3)' }, t0); tl.to(id, { opacity: 0, duration: 0.15 }, t1); }
  [3.4, 8.3, 27.65, 37.45].forEach(doors);
  [5.3, 17.95, 21.85, 29.0, 41.05].forEach(scan);
  [24.1, 34.6].forEach((t, i) => whip(t, i ? -1 : 1));
  punch(13.55, 1.05); punch(15.75, 1.06);
  tl.set('#s1', { opacity: 1, scale: 1, rotation: -4 }, 0); tl.to('#s1', { opacity: 0, scale: 0.6, duration: 0.18 }, 3.25);
  num('#n1', 2.36, 3.3); num('#n2', 2.48, 3.3); num('#n3', 2.6, 3.3);
  stk('#s2', 3.62, 5.2, 8); stk('#s10', 27.8, 28.95, -8);
  lab('#lo1', 6.7, 8.2); lab('#lo2', 6.85, 8.2); stk('#s3', 7.28, 8.2, -4);
  stk('#s4', 9.85, 10.75, -5);
  pan('#p5', 10.85, 13.45, { y: 300 });
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(9px)', duration: 0.3 }, 10.85); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.1 }, 13.45);
  lab('#l6a', 16.15, 17.9); lab('#l6b', 16.95, 17.9);
  lab('#l7', 20.8, 21.8); lab('#l8', 23.4, 24.05);
  pan('#p9', 24.2, 27.55, { y: 300 }); draw('#p9arr', 25.45, 0.5); draw('#p9head', 25.9, 0.2);
  tl.fromTo('#ky', { opacity: 0, scale: 0.3, svgOrigin: '640 430' }, { opacity: 1, scale: 1, svgOrigin: '640 430', duration: 0.4, ease: 'back.out(3)' }, 26.8);
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(9px)', duration: 0.3 }, 24.2); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.1 }, 27.55);
  stk('#s11a', 31.35, 34.5, -6); stk('#s11b', 33.75, 34.5, 5);
  stk('#s12', 36.1, 37.4, -4);
  lab('#z1', 39.65, 41.0); lab('#z2', 39.9, 41.0);
  num('#m1', 42.33, 44.3); num('#m2', 42.45, 44.3); num('#m3', 42.58, 44.3);
  tl.fromTo('#s1b', { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.3, ease: 'back.out(3)' }, 44.45);
'''

def events(c):
    E = []
    for k in range(int(45 / 0.83)):  # monitor beeps (louder in the room shots)
        t = round(0.2 + 0.83 * k, 3)
        room = any(a <= t < b for a, b in [(8.3, 13.55), (13.55, 17.95), (24.1, 27.65), (34.6, 37.45)])
        E.append(dict(kind='beep', t=t, gain=0.05 if room else 0.025))
    E += [dict(kind='impact', t=0.0, gain=0.25), dict(kind='scanbeep', t=0.05, gain=0.12)]
    E += [dict(kind='bubble', t=t, gain=0.28, f0=f) for t, f in [(2.36, 500), (2.48, 600), (2.6, 760)]]
    E += [dict(kind='boing', t=3.62, gain=0.3), dict(kind='boing', t=27.8, gain=0.3)]
    E += [dict(kind='scribble', t=t, dur=0.3, gain=0.18) for t in [6.7, 6.85]] + [dict(kind='bubble', t=7.28, gain=0.28, f0=420)]
    E += [dict(kind='glove', t=8.45, gain=0.25), dict(kind='clink', t=8.8, gain=0.2), dict(kind='clink', t=9.35, gain=0.16), dict(kind='bubble', t=9.85, gain=0.28)]
    E += [dict(kind='swish', t=10.75, dur=0.35, gain=0.25), dict(kind='scribble', t=11.2, dur=0.4, gain=0.15)]
    E += [dict(kind='thump', t=round(13.6 + 0.31 * k, 3), gain=0.08) for k in range(4)] + [dict(kind='block', t=14.62, gain=0.25, f=900)]
    E += [dict(kind='swish', t=14.85, dur=0.9, gain=0.3), dict(kind='plop', t=15.75, gain=0.4), dict(kind='chime', t=15.8, gain=0.16)]
    E += [dict(kind='scribble', t=t, dur=0.3, gain=0.18) for t in [16.15, 16.95, 20.8, 23.4]]
    E += [dict(kind='stitch', t=t, gain=0.22) for t in [18.65, 18.9, 19.15, 19.4]] + [dict(kind='heartbeat', t=19.7, gain=0.35)]
    E += [dict(kind='riser', t=22.2, dur=1.0, gain=0.12), dict(kind='drip', t=23.44, gain=0.2, f=1100), dict(kind='bubble', t=23.5, gain=0.2)]
    E += [dict(kind='ding', t=24.3, gain=0.18), dict(kind='scribble', t=25.45, dur=0.5, gain=0.18), dict(kind='bubble', t=26.8, gain=0.3, f0=600)]
    E += [dict(kind='bubble', t=31.35, gain=0.26), dict(kind='trickle', t=33.3, dur=1.3, gain=0.14), dict(kind='bubble', t=33.75, gain=0.28, f0=700), dict(kind='chime', t=33.8, gain=0.14)]
    E += [dict(kind='tick', t=round(34.7 + 0.09 * k, 3), gain=0.08, f=2400 + 300 * (k % 2)) for k in range(30)] + [dict(kind='swish', t=34.55, dur=0.6, gain=0.2), dict(kind='bubble', t=36.1, gain=0.28)]
    E += [dict(kind='bwoop', t=37.5, gain=0.14), dict(kind='snore', t=39.65, gain=0.16), dict(kind='snore', t=40.3, gain=0.12)]
    E += [dict(kind='bubble', t=t, gain=0.28, f0=f) for t, f in [(42.33, 500), (42.45, 600), (42.58, 760)]] + [dict(kind='bubble', t=44.45, gain=0.26)]
    for t in [3.4, 8.3, 27.65, 37.45]: E.append(dict(kind='doors', t=t - 0.22, gain=0.25))
    for t in [5.3, 17.95, 21.85, 29.0, 41.05]: E.append(dict(kind='scanbeep', t=t - 0.25, gain=0.13))
    for t in [24.1, 34.6]: E.append(dict(kind='swish', t=t - 0.15, dur=0.32, gain=0.3))
    return E

SPEC = dict(
    slug='s2-kidney', title='Why Some People Have 3 Kidneys', scene='scene.js',
    hot=['three', 'stay', 'surgery', 'problems', 'belly', 'leg', 'bladder', 'right', 'urine', 'hours'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    music=dict(gen='pizz', bpm=100, seed=7, lufs=-28.5, dips=[(15.6, 16.1)], fx=0.85),
)
