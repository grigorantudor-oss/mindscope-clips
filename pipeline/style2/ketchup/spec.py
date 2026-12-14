# "Ketchup Was Once Sold as Medicine": 1830s apothecary world, ragtime piano, newspaper-page transitions, rubber-stamp hits. Times from audio/words.json (~33.7 s).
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
.cg span .mk{background:#ffcf5a}
.stk .in{background:#ffcf5a;color:#3a1a10}.stk .in.red{background:#d9362b;color:#fff4e0}.stk .in.cream{background:#f5e6c0}.stk .in.grn{background:#8fd47a}
#you{background:#ffcf5a}
#bgw{background:radial-gradient(ellipse 85% 60% at 50% 38%,#fff0d0 0%,#e0b070 50%,#7a4a2a 100%)}
#leak{background:radial-gradient(ellipse 60% 40% at 12% 8%,rgba(255,190,90,.5),transparent 70%),radial-gradient(ellipse 50% 35% at 90% 92%,rgba(217,54,43,.3),transparent 70%)}
#vig{background:radial-gradient(ellipse 78% 62% at 50% 44%,transparent 55%,rgba(50,25,10,.55) 100%)}
.stamp{position:absolute;left:0;right:0;text-align:center;opacity:0}
.stamp .sx{display:inline-block;font-weight:900;color:#d9362b;border:14px solid #d9362b;border-radius:26px;padding:6px 40px;letter-spacing:4px;background:rgba(255,244,224,.55);
  text-shadow:0 0 1px #d9362b;mix-blend-mode:multiply;font-family:Rubik,sans-serif}
#pp{position:absolute;left:-300px;top:-300px;width:1700px;height:2600px;opacity:0;pointer-events:none;
  background:repeating-linear-gradient(0deg,#f1e2bf 0 46px,#e8d6ac 46px 50px),#f1e2bf;box-shadow:0 0 80px 20px rgba(60,30,10,.5);transform-origin:50% 50%}
#pp .hd{position:absolute;left:300px;right:300px;top:1050px;text-align:center;font-family:Georgia,serif;font-weight:900;font-size:210px;color:#2a1a10;letter-spacing:6px}
#pp .rl{position:absolute;left:340px;right:340px;height:10px;background:#2a1a10}
.news{width:440px;height:560px;background:#f1e2bf;border:6px solid #2a1a10;border-radius:6px;box-shadow:0 20px 40px rgba(40,20,10,.4);font-family:Georgia,serif;color:#2a1a10;text-align:center;overflow:hidden}
.news .mast{font-size:40px;font-weight:900;padding:16px 8px 6px;border-bottom:5px double #2a1a10}
.news .h{font-size:62px;font-weight:900;line-height:1.02;padding:22px 14px 10px}
.news .ln{height:14px;margin:14px 30px;background:#cdb88a;border-radius:4px}
'''

CURES = '''<div class="pan" id="cures" style="left:150px;top:240px"><div class="card" style="width:780px;height:470px;background:#f5e6c0">
<svg width="780" height="470" viewBox="0 0 780 470">
<text x="390" y="70" text-anchor="middle" font-size="48" font-weight="900" fill="#3a1a10">HE CLAIMED TOMATOES TREAT:</text>
<g transform="translate(130 260)"><circle r="92" fill="#e0352b"/><ellipse cx="-30" cy="-34" rx="26" ry="16" fill="#ff8a7a" opacity=".7"/>
<path d="M0 -92 l-34 -26 M0 -92 l34 -26 M0 -92 l0 -36 M0 -92 l-50 -6 M0 -92 l50 -6" stroke="#3f8a3a" stroke-width="16" stroke-linecap="round"/></g>
<g font-size="58" font-weight="900" fill="#3a1a10"><text x="270" y="220">DIARRHEA</text><text x="270" y="330">INDIGESTION</text></g>
<g font-size="64" font-weight="900" fill="#d9362b"><text x="700" y="222" id="q1">?</text><text x="700" y="332" id="q2">?</text></g>
<text x="390" y="430" text-anchor="middle" font-size="34" font-weight="800" fill="#7a4a2a">Ohio, 1834</text></svg></div></div>'''

MAP = '''<div class="pan" id="map" style="left:190px;top:230px"><div class="card" style="width:700px;height:760px;background:#f5e6c0">
<svg width="700" height="760" viewBox="0 0 700 760">
<text x="350" y="74" text-anchor="middle" font-size="54" font-weight="900" fill="#3a1a10">BY 1837</text>
<text x="350" y="120" text-anchor="middle" font-size="34" font-weight="800" fill="#7a4a2a">tomato pills were sold...</text>
<path d="M170 210 C260 190 420 200 520 215 L540 300 C520 400 560 470 520 560 C470 600 420 590 360 640 C300 620 230 610 180 570 C150 470 190 380 150 300 Z" fill="#e8cf9a" stroke="#7a4a2a" stroke-width="6"/>
<rect x="250" y="170" width="200" height="56" rx="12" fill="#d9362b"/><text x="350" y="210" text-anchor="middle" font-size="36" font-weight="900" fill="#fff4e0">CANADA</text>
<rect x="210" y="650" width="280" height="56" rx="12" fill="#2f6fb8"/><text x="350" y="690" text-anchor="middle" font-size="34" font-weight="900" fill="#fff4e0">GULF COAST</text>
<path id="arr" d="M350 630 C330 520 380 420 350 250" fill="none" stroke="#3a1a10" stroke-width="12" stroke-linecap="round" stroke-dasharray="1"/>
<g id="ah"><path d="M325 280 L350 240 L375 280" fill="none" stroke="#3a1a10" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
<g id="pdots" fill="#c8402e">''' + ''.join(f'<circle cx="{x}" cy="{y}" r="13"/>' for x, y in [(240, 300), (420, 330), (300, 420), (460, 470), (230, 520), (400, 560), (320, 350), (470, 260)]) + '''</g></svg></div></div>'''

NEWS = ('<div class="pan" id="newsL" style="left:60px;top:260px"><div class="news"><div class="mast">THE DAILY GAZETTE</div><div class="h">OUR PILLS ARE THE REAL ONES!</div>'
        + '<div class="ln"></div>' * 5 + '</div></div>'
        + '<div class="pan" id="newsR" style="left:580px;top:330px"><div class="news" style="transform:rotate(3deg)"><div class="mast">THE MORNING STAR</div><div class="h">NO! THEIRS ARE FAKE!</div>'
        + '<div class="ln"></div>' * 5 + '</div></div>')

HTML = '\n'.join([
    STK('s1', 'MEDICINE?!', 150, 250, 'red', 104, 'ketchup, in the 1830s'),
    STK('s2', '?!', 650, 330, 'cream', 130),
    STK('s3', '1834', 360, 250, '', 110, 'an Ohio doctor'),
    CURES,
    STK('s4', 'KETCHUP = CURE?', 110, 260, 'red', 84),
    STAMP('st1', 'NO PROOF', 560, 140, -10),
    STK('s6', 'PILL SELLERS', 160, 260, '', 90, 'jumped in'),
    MAP,
    STK('s8', '?', 700, 330, 'cream', 150),
    LAB('lpill', 'pill', 'tested', 170, -230),
    STAMP('st2', '0% TOMATO', 520, 128, -8),
    NEWS,
    STK('s11', 'THE CRAZE FADED', 120, 300, 'cream', 80),
    STK('s12', 'PILLS: GONE', 170, 250, 'red', 88), STK('s12b', 'SAUCE: STAYED', 150, 420, 'grn', 88),
    LAB('lfries', 'fries', 'on your fries', 170, -200),
    '<div id="pp"><div class="rl" style="top:960px"></div><div class="hd">EXTRA!</div><div class="rl" style="top:1330px"></div></div>',
])

KEYS = r'''
  const far = (c) => { const d = Math.hypot(c[0] - c[3], c[1] - c[4], c[2] - c[5]), k = d < 3.6 ? 1.75 : d < 5 ? 1.45 : 1.08;
    return [c[3] + (c[0] - c[3]) * k, c[4] + (c[1] - c[4]) * k, c[5] + (c[2] - c[5]) * k, c[3], c[4], c[5], c[6]]; };
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, far(a), 'l'], [t1 - 0.004, far(b), e]);
  const HERO_A = [-0.55, 1.62, 4.6, -0.22, 1.36, 0.3, 34], HERO_B = [-0.45, 1.6, 4.1, -0.2, 1.38, 0.3, 33];
  const CLOSE_A = [0.4, 1.72, 3.3, 0, 1.45, 0.3, 30], CLOSE_B = [0.32, 1.7, 3.0, 0, 1.46, 0.3, 29];
  shot(0, 2.28, HERO_A, HERO_B, 'o');
  shot(2.28, 3.5, CLOSE_A, CLOSE_B, 'o');
  shot(3.5, 9.28, [1.6, 2.6, 6.2, -0.5, 1.7, -0.6, 44], [1.1, 2.3, 5.4, -0.5, 1.6, -0.6, 42]);
  shot(9.28, 11.74, [-0.5, 1.85, 4.4, -0.25, 1.5, 0.3, 34], [-0.4, 1.82, 4.0, -0.25, 1.52, 0.3, 33], 'o');
  shot(11.74, 13.37, [0.6, 1.6, 4.0, 0, 1.3, 0.3, 32], [0.5, 1.6, 3.6, 0, 1.32, 0.3, 31]);
  shot(13.37, 15.08, [-0.6, 1.75, 2.4, -1.15, 1.3, 0.5, 34], [-0.75, 1.7, 2.0, -1.15, 1.32, 0.5, 33]);
  shot(15.08, 19.88, [-0.3, 3.05, 2.6, -0.5, 2.9, -2.3, 40], [-0.5, 3.1, 2.1, -0.5, 3.0, -2.3, 38]);
  shot(19.88, 20.87, CLOSE_B, CLOSE_A, 'o');
  shot(20.87, 24.35, [-0.55, 1.68, 2.9, -0.15, 1.5, 0.5, 32], [-0.5, 1.66, 2.55, -0.15, 1.52, 0.5, 30]);
  shot(24.35, 27.92, [1.4, 2.3, 5.6, -0.5, 1.5, -0.4, 42], [1.0, 2.1, 4.9, -0.5, 1.5, -0.4, 40]);
  shot(27.92, 31.41, [0.1, 1.7, 4.0, -0.5, 1.3, 0.35, 36], [0.0, 1.66, 3.5, -0.45, 1.32, 0.35, 34]);
  shot(31.41, END + 0.004, [-0.95, 1.66, 4.9, -0.45, 1.38, 0.3, 36], HERO_A, 's');
  // Milo: props, poses, faces
  add('prop', [0, 1, 'l'], [3.498, 1, 'l'], [3.5, 0, 'l'], [9.278, 0, 'l'], [9.28, 2, 'l'], [11.738, 2, 'l'], [11.74, 0, 'l'], [19.878, 0, 'l'], [19.88, 3, 'l'], [20.868, 3, 'l'], [20.87, 4, 'l'], [24.348, 4, 'l'], [24.35, 0, 'l'], [31.408, 0, 'l'], [31.41, 1, 'l']);
  add('raise', [0, 0, 'l'], [9.278, 0, 'l'], [9.28, 0.3, 'l'], [10.35, 1, 'b'], [11.738, 1, 'l'], [11.74, 0, 'l']);
  add('hold', [0, 1, 'l'], [2.278, 1, 'l'], [2.28, 0.6, 'l'], [3.498, 0.6, 'l'], [3.5, 0, 'l'], [19.878, 0, 'l'], [19.88, 1, 'l'], [20.868, 1, 'l'], [20.87, 0, 'l'], [31.41, 0, 'l'], [31.9, 1, 'o']);
  add('peer', [0, 0], [20.868, 0, 'l'], [20.87, 1, 'l'], [24.348, 1, 'l'], [24.35, 0, 'l']);
  add('shrug', [0, 0], [11.9, 0, 'l'], [12.3, 1, 'b'], [13.3, 1], [13.37, 0, 'l'], [26.6, 0, 'l'], [27.0, 0.8, 'b'], [27.85, 0.8], [27.92, 0, 'l']);
  add('cheer', [0, 0], [14.2, 0, 'l'], [14.5, 1, 'b'], [15.0, 1], [15.08, 0, 'l']);
  add('point', [0, 0], [6.2, 0, 'l'], [6.5, 1, 'o'], [9.2, 1], [9.28, 0, 'l']);
  add('eat', [0, 0], [30.2, 0, 'l'], [30.5, 1, 's'], [31.35, 1], [31.41, 0, 'l']);
  add('hat', [0, 0, 'l'], [3.498, 0, 'l'], [3.5, 1, 'l'], [11.738, 1, 'l'], [11.74, 0, 'l']);
  add('look', [0, 0], [20.87, 0, 'l'], [20.9, 0.18, 'l'], [24.3, 0.18], [24.35, 0, 'l']);
  add('turn', [0, 0], [3.5, 0, 'l'], [6.3, 0, 'l'], [6.7, -0.35, 's'], [9.2, -0.35], [9.28, 0, 'l']);
  add('tilt', [0, 0], [19.9, 0, 'l'], [20.2, 0.15, 'b'], [20.8, 0.15], [20.87, 0, 'l']);
  // faces: 0 grin, 1 smile, 2 scared, 3 shout
  add('face', [0, 0, 'l'], [2.278, 0, 'l'], [2.28, 3, 'l'], [3.498, 3, 'l'], [3.5, 1, 'l'], [11.738, 1, 'l'], [11.74, 2, 'l'], [13.368, 2, 'l'], [13.37, 0, 'l'], [19.878, 0, 'l'], [19.88, 2, 'l'], [22.29, 2, 'l'], [22.3, 3, 'l'], [24.348, 3, 'l'], [24.35, 2, 'l'], [29.3, 2, 'l'], [29.31, 0, 'l']);
  add('wide', [0, 0.4, 'l'], [2.278, 0.4, 'l'], [2.28, 1, 'l'], [3.5, 0, 'l'], [22.29, 0, 'l'], [22.3, 1, 'b'], [24.3, 1], [24.35, 0, 'l'], [33.0, 0, 'l'], [33.6, 0.4, 's']);
  // world
  add('tomBounce', [0, 0], [6.2, 0, 'l'], [6.4, 1, 'l'], [8.9, 1, 'l'], [9.2, 0, 'l']);
  add('jarFill', [0, 0.05, 'l'], [13.5, 0.05, 'l'], [15.0, 1, 'o'], [26.4, 1, 'l'], [27.6, 0.15, 's'], [28.33, 0.15, 'l'], [28.4, 0.05, 'l']);
  add('pillRain', [0, 0], [13.5, 0, 'l'], [13.6, 1, 'l'], [14.95, 1, 'l'], [15.08, 0, 'l']);
  add('boxes', [0, 0, 'l'], [15.08, 0, 'l'], [16.6, 0.3, 'l'], [17.6, 1, 'o'], [26.4, 1, 'l'], [27.8, 0, 's']);
  add('jarVis', [0, 1, 'l'], [28.3, 1, 'l'], [28.6, 0, 'i'], [33.3, 0, 'l'], [33.6, 1, 'o']);
  add('fries', [0, 0, 'l'], [29.2, 0, 'l'], [29.55, 1, 'b'], [33.1, 1, 'l'], [33.6, 0, 'i']);
  add('noTom', [0, 0], [22.29, 0, 'l'], [22.35, 1, 'l'], [24.3, 1], [24.35, 0, 'l']);
  add('squirt', [0, 0]);
  add('kick', [0, 0]); [1.41, 12.57, 22.3].forEach(t => add('kick', [t - 0.001, 0, 'l'], [t, 0.6, 'l'], [t + 0.3, 0, 'o']));
'''

TL = r'''
  // newspaper-page transition: a printed sheet sweeps across with a headline, computed from time so seeking is exact
  const PP = [3.5, 13.37, 20.87, 24.35, 27.92], pp = document.getElementById('pp'), ppt = pp.querySelector('.hd'), pq = { v: 0 }, HEAD = ['1834', 'PILLS!', 'TESTED', 'EXTRA!', 'TODAY'];
  function paperAt(tt) { let on = false;
    PP.forEach((w, k) => { const u = (tt - (w - 0.28)) / 0.56; if (u > 0 && u < 1) { on = true; ppt.textContent = HEAD[k];
      const e = u < 0.5 ? 1 - Math.pow(1 - u * 2, 3) : Math.pow((u - 0.5) * 2, 3);
      const x = u < 0.5 ? 1500 * (1 - e) : -1600 * e, y = u < 0.5 ? 900 * (1 - e) : -900 * e, r = u < 0.5 ? 14 * (1 - e) : -10 * e;
      pp.style.transform = `translate(${x}px,${y}px) rotate(${r}deg)`; } });
    pp.style.opacity = on ? 1 : 0; }
  tl.fromTo(pq, { v: 0 }, { v: END, duration: END, ease: 'none', onUpdate: () => paperAt(pq.v) }, 0);
  [2.28, 9.28, 11.74, 15.08, 19.88, 31.41].forEach((t, i) => whip(t, i % 2 ? -1 : 1));
  function slam(id, t0, t1) { tl.fromTo(id, { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 0.14, ease: 'power3.in' }, t0); tl.to(id, { opacity: 0, duration: 0.2 }, t1); shake(t0 + 0.14, 18, 0.3); }
  tl.set('#s1', { opacity: 1, scale: 1, rotation: -4 }, 0); tl.fromTo('#s1', { scale: 1 }, { scale: 1.1, duration: 0.12, yoyo: true, repeat: 1 }, 1.41); tl.to('#s1', { opacity: 0, scale: 0.6, duration: 0.18 }, 2.1);
  shake(1.41, 10, 0.3);
  stk('#s2', 2.6, 3.35, 8);
  stk('#s3', 3.62, 6.0, -4);
  pan('#cures', 6.1, 9.0, { y: 240 }); tl.fromTo('#q1', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, 7.4); tl.fromTo('#q2', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, 8.35);
  stk('#s4', 10.35, 11.6, -3); warm(10.35, 0.5);
  slam('#st1', 12.5, 13.25);
  stk('#s6', 14.2, 15.0, 4);
  pan('#map', 15.25, 19.6, { y: 240 }); draw('#arr', 18.2, 0.9); tl.fromTo('#ah', { opacity: 0 }, { opacity: 1, duration: 0.15 }, 19.0);
  tl.fromTo('#pdots circle', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.25, ease: 'back.out(3)', stagger: 0.12 }, 17.1);
  stk('#s8', 20.0, 20.8, 8);
  lab('#lpill', 21.5, 22.25);
  slam('#st2', 22.3, 24.2); flash(22.3, 0.35);
  pan('#newsL', 24.6, 26.4, { x: -700, y: 0 }); pan('#newsR', 25.2, 26.4, { x: 700, y: 0 }); shake(25.25, 14, 0.25);
  stk('#s11', 26.5, 27.8, -3);
  stk('#s12', 28.33, 29.25, -4); stk('#s12b', 29.31, 31.3, 3);
  lab('#lfries', 30.5, 31.3);
'''

def events(c):
    E = [dict(kind='cork', t=0.05, gain=0.22), dict(kind='impact', t=1.41, gain=0.2), dict(kind='register', t=1.45, gain=0.14)]
    E += [dict(kind='boing', t=2.6, gain=0.22)]
    E += [dict(kind='stamp', t=3.65, gain=0.18), dict(kind='scribble', t=6.2, dur=0.4, gain=0.12), dict(kind='bubble', t=7.4, gain=0.18), dict(kind='bubble', t=8.35, gain=0.18, f0=520)]
    E += [dict(kind='cork', t=9.6, gain=0.2), dict(kind='chime', t=10.35, gain=0.14)]
    E += [dict(kind='stamp', t=12.6, gain=0.32), dict(kind='impact', t=12.62, gain=0.14)]
    E += [dict(kind='rattle', t=13.55, dur=1.4, gain=0.2), dict(kind='plop', t=14.0, gain=0.12), dict(kind='plop', t=14.4, gain=0.12)]
    E += [dict(kind='pop2', t=16.6 + 0.14 * k, gain=0.1) for k in range(7)] + [dict(kind='bubble', t=17.1 + 0.12 * k, gain=0.07, f0=600 + 50 * k) for k in range(8)]
    E += [dict(kind='scribble', t=18.2, dur=0.9, gain=0.12), dict(kind='ding', t=19.05, gain=0.14)]
    E += [dict(kind='rattle', t=19.95, dur=0.4, gain=0.14), dict(kind='boing', t=20.0, gain=0.18)]
    E += [dict(kind='riser', t=21.0, dur=1.2, gain=0.1), dict(kind='scribble', t=21.5, dur=0.3, gain=0.1)]
    E += [dict(kind='stamp', t=22.35, gain=0.34), dict(kind='beep', t=22.4, gain=0.14), dict(kind='beep', t=22.65, gain=0.14)]
    E += [dict(kind='paperflap', t=24.6, gain=0.18), dict(kind='paperflap', t=25.2, gain=0.18), dict(kind='impact', t=25.25, gain=0.14), dict(kind='bwoop', t=26.9, gain=0.18)]
    E += [dict(kind='pop2', t=28.33, gain=0.16), dict(kind='bwoop', t=28.4, gain=0.12), dict(kind='plop', t=29.31, gain=0.18), dict(kind='crunch', t=30.6, gain=0.22), dict(kind='scribble', t=30.5, dur=0.3, gain=0.1)]
    E += [dict(kind='cork', t=32.5, gain=0.16), dict(kind='register', t=33.3, gain=0.1)]
    for t in [3.5, 13.37, 20.87, 24.35, 27.92]: E.append(dict(kind='paperflap', t=t - 0.28, dur=0.56, gain=0.22))
    for t in [2.28, 9.28, 11.74, 15.08, 19.88, 31.41]: E.append(dict(kind='swish', t=t - 0.15, dur=0.32, gain=0.22))
    return E

SPEC = dict(
    slug='s2-ketchup', title='Ketchup Was Once Sold as Medicine', scene='scene.js',
    hot=['ketchup', 'medicine', '1834', 'tomatoes', 'cure', 'proof', 'pill', '1837', 'canada', 'tested', 'tomato', 'newspapers', 'fries'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='MILO',
    music=dict(gen='ragtime', bpm=104, seed=31, lufs=-30.0, dips=[(12.5, 13.0), (22.25, 22.8)], fx=0.85),
)
