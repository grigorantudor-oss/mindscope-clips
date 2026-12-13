# "What Happens When Your Throat Swells Shut" (anaphylaxis): retro diner world, boogie shuffle, neon-flicker transitions. Times from audio/words.json (32.5 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#ff7ab8}
.stk .in{background:#ff7ab8;color:#2b2140}.stk .in.mint{background:#7fe8d8}.stk .in.cream{background:#fff4e0}.stk .in.org{background:#ff9a3c}.stk .in.grn{background:#6fffa8}
#you{background:#7fe8d8}
#bgw{background:radial-gradient(ellipse 85% 60% at 50% 38%,#fff4e0 0%,#7fd8cf 50%,#2a7f78 100%)}
#leak{background:radial-gradient(ellipse 60% 40% at 15% 8%,rgba(255,95,162,.45),transparent 70%),radial-gradient(ellipse 50% 35% at 90% 92%,rgba(95,224,255,.35),transparent 70%)}
#vig{background:radial-gradient(ellipse 78% 62% at 50% 44%,transparent 58%,rgba(30,10,40,.5) 100%)}
#nv{position:absolute;inset:0;background:#24123a;opacity:0}
#nv .fr{position:absolute;left:70px;top:150px;right:70px;bottom:150px;border:14px solid #ffd1e6;border-radius:60px;box-shadow:0 0 40px 12px #ff5fa2,inset 0 0 40px 8px #ff5fa2}
#nv .tx{position:absolute;left:0;right:0;top:880px;text-align:center;font-weight:900;font-size:150px;color:#ffd1e6;text-shadow:0 0 30px #ff5fa2,0 0 60px #ff5fa2;letter-spacing:8px}
'''

BP = '''<div class="pan" id="bp" style="left:150px;top:230px"><div class="card" style="width:780px;height:420px;background:#fff4e0">
<svg width="780" height="420" viewBox="0 0 780 420">
<text x="390" y="66" text-anchor="middle" font-size="50" font-weight="900" fill="#2b2140">BLOOD PRESSURE</text>
<path d="M150 360 A240 240 0 0 1 630 360" fill="none" stroke="#ff5f6a" stroke-width="44"/>
<path d="M150 360 A240 240 0 0 1 250 165" fill="none" stroke="#ffd36b" stroke-width="44"/>
<path d="M530 165 A240 240 0 0 1 630 360" fill="none" stroke="#7fe8d8" stroke-width="44"/>
<text x="160" y="410" text-anchor="middle" font-size="30" font-weight="900" fill="#c02a3a">LOW</text><text x="620" y="410" text-anchor="middle" font-size="30" font-weight="900" fill="#2a8a7f">NORMAL</text>
<g id="bpn"><line x1="390" y1="360" x2="390" y2="160" stroke="#2b2140" stroke-width="14" stroke-linecap="round"/></g><circle cx="390" cy="360" r="24" fill="#2b2140"/></svg></div></div>'''

WAVE = '''<div class="pan" id="wave" style="left:90px;top:230px"><div class="card" style="width:900px;height:470px;background:#fff4e0">
<svg width="900" height="470" viewBox="0 0 900 470">
<text x="450" y="70" text-anchor="middle" font-size="50" font-weight="900" fill="#2b2140">IT CAN COME BACK</text>
<line x1="60" y1="370" x2="850" y2="370" class="ink" style="stroke-width:6"/>
<path id="wv" d="M60 370 C110 370 130 140 190 140 C250 140 260 360 330 365 L560 365 C620 365 640 190 700 190 C760 190 780 368 850 370" fill="none" stroke="#ff5f6a" stroke-width="14" stroke-linecap="round"/>
<text x="190" y="120" text-anchor="middle" font-size="34" font-weight="900" fill="#2b2140">WAVE 1</text>
<text x="700" y="170" text-anchor="middle" font-size="34" font-weight="900" fill="#c02a3a">WAVE 2</text>
<text x="445" y="430" text-anchor="middle" font-size="36" font-weight="900" fill="#5a4a6a">HOURS LATER</text>
<path d="M350 330 L540 330" class="ink" style="stroke-width:6" stroke-dasharray="14 12"/><path d="M520 315 L545 330 L520 345" class="ink" style="stroke-width:6"/></svg></div></div>'''

HTML = '\n'.join([
    STK('s1', 'ONE BITE?', 110, 250, '', 96, 'your throat can swell shut'), STK('s1b', 'ONE BITE?', 110, 250, '', 96, 'your throat can swell shut'),
    STK('s2', '?!', 640, 330, 'mint', 130),
    STK('s3', '5–30 MIN', 450, 320, 'cream', 92, 'usually'),
    STK('s4', 'FALSE ALARM!', 150, 300, 'org', 88),
    LAB('lhis', 'body', 'histamine', 180, -320),
    LAB('lves', 'vessel', 'leaking', 160, -260), LAB('lsw', 'face', 'swelling', 170, -220), LAB('lthr', 'throat', 'airway narrows', 170, 200),
    BP,
    STK('s8', '?!', 640, 330, 'mint', 130),
    STK('s9', 'AUTO-INJECTOR', 150, 140, 'org', 80), LAB('lthi', 'thigh', 'outer thigh', -180, -200),
    STK('s10', 'EPINEPHRINE', 170, 300, 'grn', 84, 'can work in minutes'),
    STK('s11', 'CALL 911 / 112', 170, 300, 'org', 84, 'emergency services'), STK('s11b', 'EVEN IF YOU FEEL BETTER', 90, 470, 'cream', 58),
    WAVE,
    '<div id="nv"><div class="fr"></div><div class="tx">OPEN</div></div>',
])

KEYS = r'''
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const far = (c, k) => [c[3] + (c[0] - c[3]) * k, c[4] + (c[1] - c[4]) * k, c[5] + (c[2] - c[5]) * k, c[3], c[4], c[5], c[6]];
  const HERO_A = far([-0.7, 1.5, 2.5, 0, 1.3, 0.08, 30], 1.45), HERO_B = far([-0.55, 1.47, 2.1, 0, 1.32, 0.08, 29], 1.5);
  const TOR_A = far([-0.45, 1.3, 2.1, 0, 1.05, 0.06, 30], 2.0), TOR_B = far([-0.35, 1.28, 1.85, 0, 1.05, 0.06, 29], 2.1);
  shot(0, 2.75, HERO_A, HERO_B, 'o');
  shot(2.75, 3.95, far([0.35, 1.45, 1.9, 0, 1.36, 0.08, 30], 1.9), far([0.28, 1.43, 1.7, 0, 1.36, 0.08, 29], 2.0), 'o');
  shot(3.95, 7.65, [2.4, 2.3, 5.0, 0, 1.1, -0.5, 40], [2.0, 2.1, 4.4, 0, 1.1, -0.5, 39]);
  shot(7.65, 10.65, TOR_A, TOR_B);
  shot(10.65, 12.6, far([0.5, 1.4, 2.4, 0, 1.1, 0.05, 32], 1.8), far([0.4, 1.38, 2.2, 0, 1.1, 0.05, 31], 1.85), 'o');
  shot(12.6, 15.75, far([-0.3, 1.2, 2.0, 0, 1.0, 0.06, 30], 1.9), far([-0.2, 1.45, 1.6, 0, 1.36, 0.06, 28], 1.8));
  shot(15.75, 17.95, far([0.8, 1.5, 2.8, 0, 1.1, 0.1, 34], 1.5), far([0.7, 1.45, 2.5, 0, 1.1, 0.1, 33], 1.55));
  shot(17.95, 19.05, far([-0.35, 1.45, 1.9, 0, 1.36, 0.08, 30], 1.8), far([-0.3, 1.43, 1.7, 0, 1.36, 0.08, 29], 1.9), 'o');
  shot(19.05, 22.9, [-3.3, 1.0, 1.9, -0.2, 0.78, 0.2, 34], [-3.0, 0.95, 1.7, -0.2, 0.75, 0.2, 33]);
  shot(22.9, 25.75, TOR_B, TOR_A);
  shot(25.75, 29.3, far([0.7, 1.45, 2.3, 0, 1.3, 0.05, 30], 1.6), far([0.6, 1.42, 2.0, 0, 1.3, 0.05, 29], 1.65));
  shot(29.3, 31.45, [2.2, 2.0, 4.6, 0, 1.1, -0.4, 40], [2.0, 1.9, 4.2, 0, 1.1, -0.4, 39]);
  shot(31.45, END + 0.004, far([-0.55, 1.45, 1.9, 0, 1.32, 0.08, 28], 1.45), HERO_A, 's');
  // hook state: neck x-ray, swollen airway, hands at throat, panicked
  const H = (k, v, segs) => add(k, [0, v, 'l'], ...segs);
  H('xrayH', 1, [[2.748, 1, 'l'], [2.75, 0, 'l'], [31.448, 0, 'l'], [31.45, 1, 'l']]);
  H('swell', 0.85, [[2.748, 0.85, 'l'], [2.75, 0, 'l'], [13.9, 0, 'l'], [15.4, 1, 's'], [22.9, 1, 'l'], [25.5, 0.25, 's'], [31.448, 0.25, 'l'], [31.45, 0.85, 'l']]);
  H('throatH', 1, [[2.748, 1, 'l'], [2.75, 0, 'l'], [17.95, 0, 'l'], [18.3, 1, 'o'], [19.0, 1, 'l'], [19.05, 0, 'l'], [31.448, 0, 'l'], [31.45, 1, 'l']]);
  H('panic', 1, [[2.748, 1, 'l'], [2.75, 0, 'l'], [3.1, 0.7, 'o'], [3.9, 0.7, 'l'], [3.95, 0, 'l'], [14.2, 0, 'l'], [15.3, 0.8], [19.0, 1, 'l'], [19.05, 0.6, 'l'], [22.9, 0.6, 'l'], [25.5, 0.1], [31.448, 0.1, 'l'], [31.45, 1, 'l']]);
  add('bite', [0, 0], [2.75, 0, 'l'], [2.76, 0.55, 'l'], [3.948, 0.55, 'l'], [3.95, 0, 'l']);
  add('xray', [0, 0], [7.648, 0, 'l'], [7.65, 1, 'l'], [12.6, 1, 'l'], [14.0, 0.2, 's'], [15.748, 0.2, 'l'], [15.75, 0, 'l'], [22.898, 0, 'l'], [22.9, 1, 'l'], [25.748, 1, 'l'], [25.75, 0, 'l']);
  add('nuts', [0, 0], [7.9, 0, 'l'], [8.3, 1], [10.6, 1], [10.65, 0, 'l']);
  add('hist', [0, 0], [11.0, 0, 'l'], [11.3, 1, 'o'], [12.55, 1], [13.4, 0]);
  add('leak', [0, 0], [13.2, 0, 'l'], [13.5, 1], [14.6, 1], [15.2, 0]);
  add('slump', [0, 0], [16.8, 0, 'l'], [17.4, 1, 's'], [19.0, 1, 'l'], [19.05, 0.4, 'l'], [22.9, 0.4, 'l'], [25.5, 0, 's']);
  add('penOn', [0, 0, 'l'], [19.05, 0, 'l'], [19.06, 1, 'l'], [22.89, 1, 'l'], [22.9, 0, 'l']);
  add('inject', [0, 0], [19.05, 0, 'l'], [19.06, 0.35, 'l'], [20.7, 0.35, 'l'], [21.15, 1, 'i'], [22.6, 1, 'l'], [22.9, 0, 'l']);
  add('epi', [0, 0], [22.9, 0, 'l'], [23.2, 1], [25.6, 1], [25.75, 0, 'l']);
  add('call', [0, 0], [25.9, 0, 'l'], [26.4, 1, 's'], [29.25, 1, 'l'], [29.3, 0, 'l']);
  add('kick', [0, 0]); [2.09, 21.15].forEach(t => add('kick', [t - 0.001, 0, 'l'], [t, 0.6, 'l'], [t + 0.3, 0, 'o']));
'''

TL = r'''
  // neon-flicker transition, computed from time so seeking is exact
  const NV = [3.95, 7.65, 15.75, 19.05, 25.75, 29.3], nv = document.getElementById('nv'), nvt = nv.querySelector('.tx'), np = { v: 0 }, WORDS = ['OPEN', 'MENU', 'TODAY', 'HELP', 'CALL', 'LATER'];
  function neonAt(tt) { let o = 0, w0 = -1;
    NV.forEach((w, k) => { const u = tt - (w - 0.2); if (u > 0 && u < 0.5) { w0 = k; const fl = [1, 0.2, 1, 0.5, 1, 1, 0.3, 1][Math.floor(u / 0.0625) % 8]; o = (u < 0.1 ? u / 0.1 : u > 0.35 ? (0.5 - u) / 0.15 : 1) * fl; } });
    nv.style.opacity = o; if (w0 >= 0) nvt.textContent = WORDS[w0]; }
  tl.fromTo(np, { v: 0 }, { v: END, duration: END, ease: 'none', onUpdate: () => neonAt(np.v) }, 0);
  [2.75, 10.65, 12.6, 17.95, 22.9, 31.45].forEach((t, i) => whip(t, i % 2 ? -1 : 1));
  tl.set('#s1', { opacity: 1, scale: 1, rotation: -4 }, 0); tl.fromTo('#s1', { scale: 1 }, { scale: 1.1, duration: 0.12, yoyo: true, repeat: 1 }, 1.83); tl.to('#s1', { opacity: 0, scale: 0.6, duration: 0.18 }, 2.55);
  shake(1.83, 10, 0.3);
  stk('#s2', 2.9, 3.9, 8);
  stk('#s3', 6.6, 7.55, -5);
  stk('#s4', 9.0, 10.55, -4); flash(9.02, 0.3);
  lab('#lhis', 11.9, 12.5); warm(11.3, 0.5);
  lab('#lves', 13.3, 14.0); lab('#lsw', 14.15, 15.7); lab('#lthr', 14.9, 15.7);
  pan('#bp', 15.95, 17.85, { y: -200 }); tl.set('#bpn', { rotation: 55, svgOrigin: '390 360' }, 0); tl.to('#bpn', { rotation: -62, svgOrigin: '390 360', duration: 0.7, ease: 'power2.in' }, 16.9);
  stk('#s8', 18.1, 18.95, 8);
  stk('#s9', 19.65, 22.8, -4); lab('#lthi', 22.15, 22.85); flash(21.15, 0.3); punch(21.15);
  stk('#s10', 23.3, 25.65, 3);
  stk('#s11', 26.3, 29.2, -3); stk('#s11b', 28.0, 29.2, 2);
  pan('#wave', 29.45, 31.35, { y: 260 }); draw('#wv', 29.6, 1.1);
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(7px)', duration: 0.3, immediateRender: false }, 29.45); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.15 }, 31.35);
  tl.fromTo('#s1b', { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.3, ease: 'back.out(3)', immediateRender: false }, 31.7);
'''

def events(c):
    E = [dict(kind='crunch', t=0.0, gain=0.3), dict(kind='wheeze', t=0.4, dur=1.4, gain=0.16), dict(kind='impact', t=1.83, gain=0.2), dict(kind='heartbeat', t=0.2, gain=0.18)]
    E += [dict(kind='crunch', t=2.8, gain=0.25), dict(kind='boing', t=2.9, gain=0.22)]
    E += [dict(kind='tick', t=round(4.1 + 0.35 * k, 2), gain=0.07) for k in range(7)] + [dict(kind='bubble', t=6.6, gain=0.22)]
    E += [dict(kind='bubble', t=7.9 + 0.22 * k, gain=0.1, f0=400 + 40 * k) for k in range(5)] + [dict(kind='beep', t=9.0, gain=0.16), dict(kind='beep', t=9.25, gain=0.16), dict(kind='beep', t=9.5, gain=0.16)]
    E += [dict(kind='fizz', t=11.0, dur=1.6, gain=0.22), dict(kind='riser', t=10.7, dur=0.6, gain=0.1), dict(kind='scribble', t=11.9, dur=0.3, gain=0.12)]
    E += [dict(kind='drip', t=13.4, gain=0.16), dict(kind='drip', t=13.7, gain=0.14, f=1100), dict(kind='creak', t=14.2, dur=1.2, gain=0.14), dict(kind='wheeze', t=14.8, dur=1.0, gain=0.14)]
    E += [dict(kind='bwoop', t=16.9, gain=0.22), dict(kind='heartbeat', t=16.2, gain=0.2), dict(kind='heartbeat', t=17.1, gain=0.18)]
    E += [dict(kind='wheeze', t=18.0, dur=1.0, gain=0.18), dict(kind='boing', t=18.1, gain=0.2)]
    E += [dict(kind='swish', t=19.6, dur=0.3, gain=0.18), dict(kind='bubble', t=19.7, gain=0.2), dict(kind='injector', t=21.15, gain=0.34), dict(kind='impact', t=21.16, gain=0.18), dict(kind='scribble', t=22.15, dur=0.3, gain=0.12)]
    E += [dict(kind='riser', t=23.0, dur=1.6, gain=0.12), dict(kind='chime', t=23.3, gain=0.16), dict(kind='ding', t=25.1, gain=0.14)]
    E += [dict(kind='phone', t=26.3, gain=0.18), dict(kind='bubble', t=28.0, gain=0.2)]
    E += [dict(kind='scribble', t=29.6, dur=1.1, gain=0.12), dict(kind='bwoop', t=30.5, gain=0.18)]
    E += [dict(kind='bubble', t=31.7, gain=0.22), dict(kind='wheeze', t=31.6, dur=0.9, gain=0.12)]
    for t in [3.95, 7.65, 15.75, 19.05, 25.75, 29.3]: E.append(dict(kind='neon', t=t - 0.2, dur=0.5, gain=0.12))
    for t in [2.75, 10.65, 12.6, 17.95, 22.9, 31.45]: E.append(dict(kind='swish', t=t - 0.15, dur=0.32, gain=0.24))
    return E

SPEC = dict(
    slug='s2-allergy', title='What Happens When Your Throat Swells Shut', scene='scene.js',
    hot=['throat', 'food', 'minutes', 'attack', 'histamine', 'leak', 'swell', 'drop', 'thigh', 'epinephrine', 'emergency', 'better', 'hours'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    music=dict(gen='boogie', bpm=128, seed=21, lufs=-30.0, dips=[(1.8, 2.3), (21.1, 21.5)], fx=0.85),
)
