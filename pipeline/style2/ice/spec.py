# "What Happens If You Fall Through Ice": frozen lake world, winter music (pad + glass bells), frost-burst transitions. Times from audio/words.json (37.7 s).
import math
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#7fd6ff}
.stk .in{background:#bfe9ff}.stk .in.red{background:#ff6b6b;color:#fff}.stk .in.snow{background:#ffffff}.stk .in.sun{background:#ffd36b}
#you{background:#ffd36b}
#bgw{background:radial-gradient(ellipse 85% 60% at 50% 38%,#ffffff 0%,#d8ecff 50%,#8fb2d8 100%)}
#leak{background:radial-gradient(ellipse 60% 40% at 85% 6%,rgba(220,240,255,.55),transparent 70%),radial-gradient(ellipse 50% 35% at 10% 92%,rgba(150,200,255,.35),transparent 70%)}
#vig{background:radial-gradient(ellipse 78% 62% at 50% 44%,transparent 58%,rgba(20,50,90,.45) 100%)}
#fw{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible;opacity:0}
#coldtint{position:absolute;inset:0;background:radial-gradient(ellipse 70% 55% at 50% 50%,transparent 40%,rgba(120,190,255,.45) 100%);opacity:0}
'''

def frost_svg():
    g = []
    for k in range(9):
        cx, cy = 540 + 380 * math.cos(k * 2.4), 960 + 700 * math.sin(k * 1.7)
        for a in range(6):
            ang = a * math.pi / 3 + k * 0.3; L = 260 + 60 * (k % 3)
            x2, y2 = cx + L * math.cos(ang), cy + L * math.sin(ang)
            g.append(f'<line x1="{cx:.0f}" y1="{cy:.0f}" x2="{x2:.0f}" y2="{y2:.0f}" stroke="#ffffff" stroke-width="16" stroke-linecap="round"/>')
            for s in (0.45, 0.7):
                bx, by = cx + L * s * math.cos(ang), cy + L * s * math.sin(ang)
                for d in (-0.6, 0.6):
                    g.append(f'<line x1="{bx:.0f}" y1="{by:.0f}" x2="{bx + 90 * math.cos(ang + d):.0f}" y2="{by + 90 * math.sin(ang + d):.0f}" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>')
    return ('<svg id="fw" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#e8f6ff" id="fwbg" opacity="0"/>'
            '<g id="fwg" style="transform-origin:540px 960px">' + ''.join(g) + '</g></svg>')

BREATH = '''<div class="pan" id="bpan" style="left:110px;top:210px"><div class="card" style="width:860px;height:380px;background:#ffffff">
<svg width="860" height="380" viewBox="0 0 860 380">
<text x="430" y="66" text-anchor="middle" font-size="50" font-weight="900" fill="#2b2140">BREATHING</text>
<path id="bz" d="M50 230 L90 130 L130 300 L170 120 L210 310 L250 125 L290 305 L330 130 L370 300 L410 120 L450 310 L490 125 L530 305 L570 130 L610 300 L650 120 L690 310 L730 130 L770 300 L810 140" fill="none" stroke="#ff6b6b" stroke-width="12" stroke-linejoin="round"/>
<text x="430" y="360" text-anchor="middle" font-size="36" font-weight="900" fill="#2b2140"><tspan id="bsec">0</tspan> SECONDS</text></svg></div></div>'''

ONE = '''<div class="pan" id="one" style="left:80px;top:250px"><div class="card" style="width:920px;height:560px;background:#ffffff">
<svg width="920" height="560" viewBox="0 0 920 560">
<text x="460" y="80" text-anchor="middle" font-size="52" font-weight="900" fill="#2b2140">IN ICY WATER</text>
<g font-weight="900" text-anchor="middle">
<rect x="40" y="130" width="260" height="300" rx="30" fill="#ff6b6b" stroke="#2b2140" stroke-width="8"/><text x="170" y="250" font-size="92" fill="#fff">1</text><text x="170" y="305" font-size="36" fill="#fff">MINUTE</text><text x="170" y="390" font-size="30" fill="#fff">GASPING</text>
<rect x="330" y="130" width="260" height="300" rx="30" fill="#ffd36b" stroke="#2b2140" stroke-width="8"/><text x="460" y="250" font-size="92" fill="#2b2140">~10</text><text x="460" y="305" font-size="36" fill="#2b2140">MINUTES</text><text x="460" y="390" font-size="30" fill="#2b2140">TO GET OUT</text>
<rect x="620" y="130" width="260" height="300" rx="30" fill="#7fd6ff" stroke="#2b2140" stroke-width="8"/><text x="750" y="250" font-size="92" fill="#2b2140">~1</text><text x="750" y="305" font-size="36" fill="#2b2140">HOUR</text><text x="750" y="390" font-size="30" fill="#2b2140">PASSING OUT</text></g>
<text x="460" y="510" text-anchor="middle" font-size="32" font-weight="900" fill="#5a6a8a">rough times, not a countdown</text></svg></div></div>'''

ARROW = '''<svg id="arr" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;opacity:0">
<path id="arrp" d="M780 980 C810 1130 840 1300 860 1480" fill="none" stroke="#2b2140" stroke-width="22" stroke-linecap="round"/>
<path id="arrh" d="M810 1440 L862 1490 L905 1420" fill="none" stroke="#2b2140" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></svg>'''

HTML = '\n'.join([
    '<div id="coldtint"></div>',
    STK('s1', 'FELL THROUGH ICE?', 90, 250, 'snow', 80, 'the cold isn\'t what gets you first'), STK('s1b', 'FELL THROUGH ICE?', 90, 250, 'snow', 80, 'the cold isn\'t what gets you first'),
    STK('s2', '?!', 640, 330, 'sun', 130),
    LAB('llung', 'lungs', 'your breathing', 170, -260),
    STK('sg', 'GASP!', 560, 330, 'red', 120),
    BREATH,
    LAB('lwat', 'lungs', 'water in', 170, -220),
    STK('s7', 'SWIM?', 600, 330, 'sun', 110),
    STK('s8a', 'NOT YET', 120, 300, 'red', 84), STK('s8b', '1. HEAD UP', 120, 440, 'snow', 70), STK('s8c', '2. SLOW BREATHS', 120, 560, 'snow', 70),
    STK('s9', '<span id="xx">1</span>× FASTER', 330, 300, 'sun', 92, 'than air'),
    STK('s10', '~10 MIN', 600, 300, 'snow', 92), LAB('larm', 'arm', 'arms', -170, -200), LAB('lleg', 'leg', 'legs', 170, 160),
    STK('s11', 'THE WAY YOU CAME', 160, 300, 'snow', 78), ARROW, STK('s11b', 'KICK!', 620, 520, 'red', 100),
    STK('s12', 'SLIDE OUT FLAT', 180, 300, 'snow', 78), STK('s12b', "DON'T STAND UP", 170, 440, 'red', 78),
    ONE,
    frost_svg(),
])

KEYS = r'''
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const HOOK_A = [1.1, 0.95, -3.1, 0, 0.2, 0, 34], HOOK_B = [0.9, 0.85, -2.7, 0, 0.22, 0, 33];
  shot(0, 3.3, HOOK_A, HOOK_B, 'o');
  shot(3.3, 4.65, [-0.8, 0.7, -2.6, 0, 0.32, 0, 30], [-0.7, 0.68, -2.35, 0, 0.33, 0, 29], 'o');
  shot(4.65, 5.95, [0.7, 0.05, -2.9, 0, -0.3, 0, 38], [0.6, 0.05, -2.6, 0, -0.28, 0, 37]);
  shot(5.95, 9.7, [3.0, 0.15, -1.2, 0, -0.25, 0, 38], [2.7, 0.1, -1.0, 0, -0.22, 0, 37]);
  shot(9.7, 12.45, [1.2, 0.9, -2.9, 0, 0.1, 0, 36], [1.0, 0.8, -2.6, 0, 0.12, 0, 35]);
  shot(12.45, 15.35, [2.8, -0.15, -1.5, 0, -0.45, 0, 40], [2.5, -0.2, -1.3, 0, -0.45, 0, 39]);
  shot(15.35, 16.7, [-1.2, 1.0, -2.9, 0, 0.25, 0, 35], [-1.0, 0.95, -2.6, 0, 0.25, 0, 34], 'o');
  shot(16.7, 19.7, [0.6, 0.7, -2.6, 0, 0.3, 0, 32], [0.45, 0.62, -2.2, 0, 0.3, 0, 31]);
  shot(19.7, 23.5, [3.0, -0.4, -2.0, 0, -0.55, 0, 42], [2.7, -0.45, -1.7, 0, -0.55, 0, 41]);
  shot(23.5, 27.05, [-2.8, -0.3, -1.8, 0, -0.55, 0, 42], [-2.5, -0.35, -1.5, 0, -0.55, 0, 41]);
  shot(27.05, 30.4, [1.0, 1.35, 3.6, 0, 0.15, 0.4, 36], [0.8, 1.2, 3.2, 0, 0.15, 0.4, 35]);
  shot(30.4, 33.45, [3.0, 3.2, 3.9, -0.2, 0, 0.7, 40], [2.0, 3.0, 3.7, -1.1, 0, 0.9, 39]);
  shot(33.45, 36.7, [3.8, 2.8, 5.4, -0.6, 0.2, 0.6, 42], [3.5, 2.6, 5.0, -0.6, 0.2, 0.6, 41]);
  shot(36.7, END + 0.004, [0.75, 0.8, -2.4, 0, 0.24, 0, 32], HOOK_A, 's');
  const PI = Math.PI;
  add('face', [0, PI, 'l'], [27.2, PI, 'l'], [27.9, 0, 's'], [36.698, 0, 'l'], [36.7, PI, 'l']);
  add('gasp', [0, 0.8, 'l'], [3.298, 0.8, 'l'], [3.3, 0, 'l'], [6.9, 0, 'l'], [7.05, 1, 'o'], [9.0, 1], [9.6, 0.35], [12.4, 0.35, 'l'], [13.8, 0.35, 'l'], [13.95, 1, 'o'], [15.2, 1, 'l'], [15.35, 0, 'l'], [36.698, 0, 'l'], [36.7, 0.8, 'l']);
  add('worry', [0, 0], [3.3, 0, 'l'], [3.35, 1, 'l'], [4.6, 1, 'l'], [4.65, 0, 'l'], [15.35, 0, 'l'], [15.4, 1, 'l'], [16.65, 1, 'l'], [16.7, 0, 'l']);
  add('flail', [0, 0], [9.65, 0, 'l'], [9.7, 0.35, 'l'], [12.4, 0.35, 'l'], [12.45, 0, 'l'], [15.3, 0, 'l'], [15.4, 1, 'o'], [16.65, 1, 'l'], [16.7, 0, 'l']);
  add('brate', [0, 1.4, 'l'], [4.6, 1.4, 'l'], [4.65, 0.9, 'l'], [6.9, 0.9, 'l'], [7.1, 3.0, 'o'], [16.7, 3.0, 'l'], [19.4, 0.8, 's'], [36.698, 0.8, 'l'], [36.7, 1.4, 'l']);
  add('calm', [0, 0], [16.7, 0, 'l'], [17.6, 1, 's'], [19.65, 1, 'l'], [19.7, 0, 'l']);
  add('xray', [0, 0], [4.648, 0, 'l'], [4.65, 1, 'l'], [15.348, 1, 'l'], [15.35, 0, 'l']);
  add('xsec', [0, 0], [4.648, 0, 'l'], [4.65, 1, 'l'], [15.348, 1, 'l'], [15.35, 0, 'l'], [19.698, 0, 'l'], [19.7, 1, 'l'], [27.048, 1, 'l'], [27.05, 0, 'l']);
  add('dunk', [0, 0], [13.0, 0, 'l'], [13.35, 1, 'i'], [14.85, 1, 'l'], [15.2, 0, 'o']);
  add('flood', [0, 0], [13.9, 0, 'l'], [14.1, 1], [15.2, 1, 'l'], [15.35, 0, 'l']);
  add('heat', [0, 0], [19.698, 0, 'l'], [19.7, 0.6, 'l'], [20.5, 1, 'o'], [23.448, 1, 'l'], [23.5, 0, 'l']);
  add('heatflow', [0, 0], [20.4, 0, 'l'], [20.8, 1], [23.448, 1, 'l'], [23.5, 0, 'l']);
  add('cold', [0, 0], [24.1, 0, 'l'], [26.0, 1, 's'], [36.698, 1, 'l'], [36.7, 0, 'l']);
  add('arms', [0, 0], [28.7, 0, 'l'], [29.25, 1, 's'], [30.398, 1, 'l'], [30.4, 0, 'l']);
  add('kickL', [0, 0], [29.8, 0, 'l'], [29.95, 1], [31.45, 1, 'l'], [31.6, 0]);
  add('prone', [0, 0, 'l'], [30.398, 0, 'l'], [30.4, 1, 'l'], [36.698, 1, 'l'], [36.7, 0, 'l']);
  add('slide', [0, 0], [30.55, 0, 'l'], [31.45, 1, 's']);
  add('rollB', [0, 0], [31.5, 0, 'l'], [32.4, 1, 's']);
'''

TL = r'''
  // frost-burst transition, computed from time so seeking is exact
  const FW = [5.95, 12.45, 19.7, 27.05, 33.45], fw = document.getElementById('fw'), fwg = document.getElementById('fwg'), fwbg = document.getElementById('fwbg'), fp = { v: 0 };
  function frostAt(tt) { let o = 0, sc = 0.3, bg = 0;
    FW.forEach(w => { const u = (tt - (w - 0.22)) / 0.5; if (u > 0 && u < 1) { o = u < 0.44 ? u / 0.44 : 1 - (u - 0.44) / 0.56; sc = 0.3 + 2.4 * u; bg = u < 0.44 ? u / 0.44 * 0.85 : 0.85 * (1 - (u - 0.44) / 0.56); } });
    fw.style.opacity = o; fwg.style.transform = `rotate(${sc * 20}deg) scale(${sc})`; fwbg.setAttribute('opacity', bg.toFixed(3)); }
  tl.fromTo(fp, { v: 0 }, { v: END, duration: END, ease: 'none', onUpdate: () => frostAt(fp.v) }, 0);
  [3.3, 4.65, 9.7, 15.35, 16.7, 23.5, 30.4, 36.7].forEach((t, i) => whip(t, i % 2 ? -1 : 1));
  // hook
  tl.set('#s1', { opacity: 1, scale: 1, rotation: -3 }, 0); tl.fromTo('#s1', { scale: 1 }, { scale: 1.1, duration: 0.12, yoyo: true, repeat: 1 }, 1.42); tl.to('#s1', { opacity: 0, scale: 0.6, duration: 0.18 }, 3.12);
  shake(0.02, 10, 0.35);
  stk('#s2', 3.45, 4.6, 8);
  lab('#llung', 4.85, 5.9);
  stk('#sg', 7.0, 9.55, -6); flash(7.0, 0.3); shake(7.0, 14, 0.4); punch(7.0);
  pan('#bpan', 9.85, 12.4, { y: -200 }); draw('#bz', 10.1, 1.6); count('bsec', 0, 60, 10.2, 1.9, v => Math.round(v));
  lab('#lwat', 14.6, 15.25);
  tl.fromTo('#coldtint', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, 13.3); tl.to('#coldtint', { opacity: 0, duration: 0.2 }, 15.2);
  stk('#s7', 15.5, 16.6, -8);
  stk('#s8a', 16.85, 19.6, -4); stk('#s8b', 17.95, 19.6, 3); stk('#s8c', 18.4, 19.6, -2);
  stk('#s9', 21.55, 23.4, -4); count('xx', 1, 25, 21.6, 0.9, v => Math.round(v));
  stk('#s10', 24.1, 26.95, 5); lab('#larm', 25.1, 26.95); lab('#lleg', 25.55, 26.95);
  tl.fromTo('#coldtint', { opacity: 0 }, { opacity: 0.8, duration: 1.2, immediateRender: false }, 24.4); tl.to('#coldtint', { opacity: 0, duration: 0.2 }, 27.0);
  stk('#s11', 27.85, 30.3, -3);
  tl.fromTo('#arr', { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, 27.95); draw('#arrp', 27.95, 0.5); tl.to('#arr', { opacity: 0, duration: 0.15 }, 28.8);
  stk('#s11b', 29.88, 30.3, 6);
  stk('#s12', 30.55, 33.35, -3); stk('#s12b', 32.42, 33.35, 4);
  pan('#one', 33.6, 36.6, { y: 260 });
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(7px)', duration: 0.3, immediateRender: false }, 33.6); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.15 }, 36.6);
  tl.fromTo('#s1b', { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: -3, duration: 0.3, ease: 'back.out(3)', immediateRender: false }, 36.9);
'''

def events(c):
    E = [dict(kind='wind', t=t, dur=d, gain=0.1) for t, d in [(0.0, 6.2), (9.7, 3.0), (15.3, 4.6), (27.0, 6.6), (33.4, 4.4)]]
    E += [dict(kind='underwater', t=t, dur=d, gain=0.16) for t, d in [(4.65, 1.4), (5.95, 3.8), (12.45, 3.0), (19.7, 7.4)]]
    E += [dict(kind='icecrack', t=0.0, gain=0.3), dict(kind='splash', t=0.05, gain=0.26), dict(kind='gasp', t=0.25, gain=0.25), dict(kind='pant', t=0.9, dur=2.2, rate=2.4, gain=0.12)]
    E += [dict(kind='boing', t=3.45, gain=0.22), dict(kind='scribble', t=4.85, dur=0.3, gain=0.14), dict(kind='heartbeat', t=4.8, gain=0.2)]
    E += [dict(kind='gasp', t=6.98, dur=0.6, gain=0.42), dict(kind='impact', t=7.0, gain=0.25), dict(kind='pant', t=7.7, dur=4.6, rate=3.2, gain=0.18)]
    E += [dict(kind='scribble', t=10.1, dur=1.6, gain=0.1)] + [dict(kind='tick', t=round(10.2 + 0.2 * k, 2), gain=0.06) for k in range(10)]
    E += [dict(kind='bubble', t=13.1 + 0.18 * k, gain=0.14, f0=500 + 50 * k) for k in range(8)] + [dict(kind='gasp', t=13.92, dur=0.5, gain=0.2), dict(kind='gulp', t=14.2, gain=0.25)]
    E += [dict(kind='splash', t=15.4, gain=0.22), dict(kind='kick', t=15.8, gain=0.2), dict(kind='kick', t=16.2, gain=0.2), dict(kind='boing', t=15.5, gain=0.2)]
    E += [dict(kind='chime', t=16.85, gain=0.14), dict(kind='bubble', t=17.95, gain=0.18, f0=700), dict(kind='bubble', t=18.4, gain=0.18, f0=820), dict(kind='pant', t=17.0, dur=2.6, rate=1.1, gain=0.12)]
    E += [dict(kind='riser', t=20.3, dur=1.2, gain=0.12), dict(kind='ding', t=22.5, gain=0.15)] + [dict(kind='tick', t=round(21.6 + 0.037 * k, 3), gain=0.05) for k in range(24)]
    E += [dict(kind='creak', t=24.2, dur=1.2, gain=0.12), dict(kind='scribble', t=25.1, dur=0.3, gain=0.12), dict(kind='scribble', t=25.55, dur=0.3, gain=0.12), dict(kind='heartbeat', t=25.8, gain=0.18)]
    E += [dict(kind='swish', t=27.3, dur=0.5, gain=0.18), dict(kind='scribble', t=27.95, dur=0.5, gain=0.12), dict(kind='kick', t=29.9, gain=0.28), dict(kind='kick', t=30.15, gain=0.25)]
    E += [dict(kind='scrape', t=30.6, dur=0.9, gain=0.22), dict(kind='scrape', t=31.5, dur=0.9, gain=0.16), dict(kind='bubble', t=32.45, gain=0.2)]
    E += [dict(kind='swish', t=33.5, dur=0.35, gain=0.2), dict(kind='ding', t=33.8, gain=0.12), dict(kind='ding', t=34.4, gain=0.12), dict(kind='ding', t=35.1, gain=0.12)]
    E += [dict(kind='icecrack', t=36.72, gain=0.22), dict(kind='bubble', t=36.9, gain=0.2)]
    for t in [5.95, 12.45, 19.7, 27.05, 33.45]: E += [dict(kind='chime', t=t - 0.2, gain=0.12), dict(kind='swish', t=t - 0.2, dur=0.4, gain=0.2)]
    for t in [3.3, 4.65, 9.7, 15.35, 16.7, 23.5, 30.4, 36.7]: E.append(dict(kind='swish', t=t - 0.15, dur=0.32, gain=0.24))
    return E

SPEC = dict(
    slug='s2-ice', title='What Happens If You Fall Through Ice', scene='scene.js',
    hot=['ice', 'breathing', 'gasp', 'fast', 'minute', 'water', 'head', 'slow', 'twenty-', 'five', 'ten', 'kick', 'roll', 'stand', 'longer'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    music=dict(gen='frost', bpm=72, seed=17, lufs=-29.0, dips=[(6.9, 7.4), (13.9, 14.3)], fx=0.85),
)
